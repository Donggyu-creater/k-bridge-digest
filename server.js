import express from 'express';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { initializeApp, getApps } from 'firebase-admin/app';
import { getAuth as getAdminAuth } from 'firebase-admin/auth';
import { getFirestore as getAdminFirestore } from 'firebase-admin/firestore';
import { SEED_OPPORTUNITIES, SEED_REPORTS } from './server/seedData.js';
import { buildWeeklyNewsletterHtml, dispatchNewsletterViaResend } from './server/newsletterTemplate.js';
import { fetchHackerNewsLive, fetchGitHubLive, scoreLocalizationDraft } from './server/feedCollector.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const firebaseConfig = JSON.parse(
  fs.readFileSync(path.join(__dirname, 'firebase-applet-config.json'), 'utf8')
);

const adminApp = getApps().length
  ? getApps()[0]
  : initializeApp({ projectId: firebaseConfig.projectId });

const adminAuth = getAdminAuth(adminApp);
const adminDb = getAdminFirestore(adminApp, firebaseConfig.firestoreDatabaseId);

const DEFAULT_ADMIN_EMAILS = ['jsa2455@gmail.com'];
const ADMIN_EMAILS = new Set(
  [
    ...DEFAULT_ADMIN_EMAILS,
    ...(process.env.ADMIN_EMAILS || '')
      .split(',')
      .map((e) => e.trim().toLowerCase())
      .filter(Boolean),
  ].map((e) => e.toLowerCase())
);

const PROMO_CODES = new Set(
  [
    'KBRIDGE2026',
    'GEEKNEWS',
    'EARLYBIRD',
    'PRO-DEMO',
    ...(process.env.PRO_PROMO_CODES || '')
      .split(',')
      .map((c) => c.trim().toUpperCase())
      .filter(Boolean),
  ]
);

function isAdminEmail(email) {
  return Boolean(email && ADMIN_EMAILS.has(String(email).toLowerCase()));
}

function sanitizeEmailId(email) {
  return String(email || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9@._+-]/g, '')
    .replace(/\//g, '_');
}

function stripProFields(opp) {
  return {
    id: opp.id,
    slug: opp.slug,
    name: opp.name,
    globalReference: opp.globalReference,
    globalUrl: opp.globalUrl,
    category: opp.category,
    oneLiner: opp.oneLiner,
    globalMrrUsd: opp.globalMrrUsd,
    globalMrrLabel: opp.globalMrrLabel,
    opportunityScore: opp.opportunityScore,
    trendVelocity: opp.trendVelocity,
    painClarity: opp.painClarity,
    soloFeasibility: opp.soloFeasibility,
    krFitScore: opp.krFitScore,
    difficulty: opp.difficulty,
    buildTime: opp.buildTime,
    competitionLevel: opp.competitionLevel,
    monetizationModel: opp.monetizationModel,
    estKrMrrMinKrw: opp.estKrMrrMinKrw,
    estKrMrrMaxKrw: opp.estKrMrrMaxKrw,
    krMonthlySearchVolume: opp.krMonthlySearchVolume,
    isFeaturedFree: Boolean(opp.isFeaturedFree),
    sourceChannel: opp.sourceChannel,
    publishedAt: opp.publishedAt,
    tags: opp.tags || [],
    defaultPriceKrw: opp.defaultPriceKrw || 29000,
    defaultTargetUsers: opp.defaultTargetUsers || 150,
    locked: true,
  };
}

let seedPromise = null;
async function ensureSeeded() {
  if (seedPromise) return seedPromise;
  seedPromise = (async () => {
    try {
      const oppSnap = await adminDb.collection('opportunities').limit(1).get();
      if (oppSnap.empty) {
        const batch = adminDb.batch();
        for (const opp of SEED_OPPORTUNITIES) {
          batch.set(adminDb.collection('opportunities').doc(opp.id), opp);
        }
        await batch.commit();
        console.log(`[seed] Seeded ${SEED_OPPORTUNITIES.length} opportunities into Firestore`);
      }

      const repSnap = await adminDb.collection('reports').limit(1).get();
      if (repSnap.empty) {
        const batch = adminDb.batch();
        for (const rep of SEED_REPORTS) {
          batch.set(adminDb.collection('reports').doc(rep.id), rep);
        }
        await batch.commit();
        console.log(`[seed] Seeded ${SEED_REPORTS.length} reports into Firestore`);
      }
    } catch (err) {
      console.error('[seed] Failed to seed Firestore:', err.message);
      seedPromise = null;
      throw err;
    }
  })();
  return seedPromise;
}

async function resolveCaller(req) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return { user: null, profile: null, isPro: false, isAdmin: false };
  }
  const token = authHeader.slice(7).trim();
  if (!token) {
    return { user: null, profile: null, isPro: false, isAdmin: false };
  }
  try {
    const decoded = await adminAuth.verifyIdToken(token);
    const email = (decoded.email || '').toLowerCase();
    const isAdmin = isAdminEmail(email);
    const userRef = adminDb.collection('users').doc(decoded.uid);
    const snap = await userRef.get();
    const profile = snap.exists ? snap.data() : null;
    const isPro = isAdmin || profile?.plan === 'pro';
    return { user: decoded, profile, isPro, isAdmin };
  } catch {
    return { user: null, profile: null, isPro: false, isAdmin: false };
  }
}

async function requireAuth(req, res, next) {
  const caller = await resolveCaller(req);
  if (!caller.user) {
    return res.status(401).json({ error: '로그인이 필요합니다.' });
  }
  req.caller = caller;
  return next();
}

async function requireAdmin(req, res, next) {
  const caller = await resolveCaller(req);
  if (!caller.user) {
    return res.status(401).json({ error: '관리자 로그인이 필요합니다.' });
  }
  if (!caller.isAdmin) {
    return res.status(403).json({ error: '관리자 권한이 없습니다.' });
  }
  req.caller = caller;
  return next();
}

const app = express();
app.use(express.json({ limit: '1mb' }));

// Health & adapter status
app.get('/api/health', async (_req, res) => {
  try {
    await ensureSeeded();
    res.json({
      ok: true,
      adapters: {
        resend: Boolean(process.env.RESEND_API_KEY),
        tossPayments: Boolean(process.env.TOSS_SECRET_KEY && process.env.TOSS_CLIENT_KEY),
        lemonSqueezy: Boolean(process.env.LEMONSQUEEZY_API_KEY && process.env.LEMONSQUEEZY_CHECKOUT_URL),
        geminiLlm: Boolean(process.env.GEMINI_API_KEY),
        naverSearchAd: Boolean(process.env.NAVER_SEARCH_AD_KEY),
        productHunt: Boolean(process.env.PRODUCT_HUNT_TOKEN),
      },
    });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// Sync verified user profile (creates free profile on first sign-in; never downgrades existing Pro)
app.post('/api/auth/sync', requireAuth, async (req, res) => {
  try {
    const { user, isAdmin } = req.caller;
    const now = new Date().toISOString();
    const ref = adminDb.collection('users').doc(user.uid);
    const snap = await ref.get();
    const existing = snap.exists ? snap.data() : null;

    const payload = {
      uid: user.uid,
      email: (user.email || '').toLowerCase(),
      displayName: user.name || existing?.displayName || (user.email || '').split('@')[0] || '멤버',
      photoURL: user.picture || existing?.photoURL || '',
      plan: existing?.plan === 'pro' || isAdmin ? 'pro' : 'free',
      proSource: existing?.proSource || (isAdmin ? 'admin' : ''),
      proActivatedAt: existing?.proActivatedAt || (isAdmin ? now : ''),
      createdAt: existing?.createdAt || now,
      updatedAt: now,
    };

    await ref.set(payload, { merge: true });
    res.json({
      ...payload,
      isAdmin,
      isPro: payload.plan === 'pro' || isAdmin,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Opportunities catalog (Pro fields stripped server-side unless featured free or verified Pro)
app.get('/api/opportunities', async (req, res) => {
  try {
    await ensureSeeded();
    const caller = await resolveCaller(req);
    const snap = await adminDb.collection('opportunities').orderBy('opportunityScore', 'desc').get();
    const items = snap.docs.map((d) => {
      const data = { id: d.id, ...d.data() };
      if (data.isFeaturedFree || caller.isPro) {
        return { ...data, locked: false };
      }
      return stripProFields(data);
    });

    res.json({
      items,
      isPro: caller.isPro,
      isAdmin: caller.isAdmin,
      totalCount: items.length,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// CSV export (verified Pro or Admin only)
app.get('/api/opportunities/export/csv', requireAuth, async (req, res) => {
  try {
    if (!req.caller.isPro) {
      return res.status(403).json({ error: 'CSV 내보내기는 Pro 멤버십 전용 기능입니다.' });
    }
    await ensureSeeded();
    const snap = await adminDb.collection('opportunities').orderBy('opportunityScore', 'desc').get();
    const rows = snap.docs.map((d) => d.data());

    const headers = [
      '아이템명',
      '카테고리',
      '글로벌 레퍼런스',
      '글로벌 MRR(USD)',
      '기회 점수',
      '트렌드 속도',
      '페인 명확성',
      '1인 실행성',
      '한국 적합도',
      '국내 경쟁 강도',
      '월간 한국 검색량',
      '예상 한국 MRR 최소(KRW)',
      '예상 한국 MRR 최대(KRW)',
      '제작 난이도',
      '수익화 모델',
      '국내 경쟁 공백',
      '추천 결제 전략',
    ];

    const escapeCsv = (val) => `"${String(val ?? '').replace(/"/g, '""')}"`;
    const csvLines = [
      headers.map(escapeCsv).join(','),
      ...rows.map((r) =>
        [
          r.name,
          r.category,
          r.globalReference,
          r.globalMrrUsd,
          r.opportunityScore,
          r.trendVelocity,
          r.painClarity,
          r.soloFeasibility,
          r.krFitScore,
          r.competitionLevel,
          r.krMonthlySearchVolume,
          r.estKrMrrMinKrw,
          r.estKrMrrMaxKrw,
          r.difficulty,
          r.monetizationModel,
          r.krCompetitionGap?.gapSummary || '',
          r.krPaymentStrategy?.recommendedPg || '',
        ]
          .map(escapeCsv)
          .join(',')
      ),
    ];

    res.setHeader('Content-Type', 'text/csv; charset=utf-8');
    res.setHeader('Content-Disposition', 'attachment; filename="k-bridge-digest-opportunities.csv"');
    res.send(`\uFEFF${csvLines.join('\n')}`);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Single opportunity detail
app.get('/api/opportunities/:id', async (req, res) => {
  try {
    await ensureSeeded();
    const caller = await resolveCaller(req);
    const docSnap = await adminDb.collection('opportunities').doc(req.params.id).get();
    if (!docSnap.exists) {
      return res.status(404).json({ error: '해당 기회 아이템을 찾을 수 없습니다.' });
    }
    const data = { id: docSnap.id, ...docSnap.data() };
    if (data.isFeaturedFree || caller.isPro) {
      return res.json({ item: { ...data, locked: false }, isPro: caller.isPro });
    }
    return res.json({ item: stripProFields(data), isPro: false });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Weekly reports
app.get('/api/reports', async (req, res) => {
  try {
    await ensureSeeded();
    const caller = await resolveCaller(req);
    const snap = await adminDb.collection('reports').orderBy('issueNumber', 'desc').get();
    const items = snap.docs.map((d) => {
      const r = { id: d.id, ...d.data() };
      const unlocked = Boolean(r.isFreePublic) || caller.isPro;
      if (unlocked) return { ...r, locked: false };
      return {
        id: r.id,
        issueNumber: r.issueNumber,
        slug: r.slug,
        title: r.title,
        subtitle: r.subtitle,
        publishedDate: r.publishedDate,
        readTimeMinutes: r.readTimeMinutes,
        isFreePublic: false,
        featuredOpportunityIds: r.featuredOpportunityIds || [],
        locked: true,
      };
    });
    res.json({ items, isPro: caller.isPro });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/reports/:slug', async (req, res) => {
  try {
    await ensureSeeded();
    const caller = await resolveCaller(req);
    const docSnap = await adminDb.collection('reports').doc(req.params.slug).get();
    if (!docSnap.exists) {
      return res.status(404).json({ error: '리포트를 찾을 수 없습니다.' });
    }
    const report = { id: docSnap.id, ...docSnap.data() };
    const unlocked = Boolean(report.isFreePublic) || caller.isPro;
    if (!unlocked) {
      return res.status(403).json({ error: 'Pro 멤버십 전용 아카이브 리포트입니다.', locked: true, report: { id: report.id, issueNumber: report.issueNumber, title: report.title, subtitle: report.subtitle, publishedDate: report.publishedDate } });
    }

    const oppIds = report.featuredOpportunityIds || [];
    const featuredOpportunities = [];
    for (const id of oppIds) {
      const os = await adminDb.collection('opportunities').doc(id).get();
      if (os.exists) {
        const od = { id: os.id, ...os.data() };
        featuredOpportunities.push(od.isFeaturedFree || caller.isPro ? { ...od, locked: false } : stripProFields(od));
      }
    }

    res.json({ report: { ...report, locked: false }, featuredOpportunities });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Public newsletter signup
app.post('/api/subscribers', async (req, res) => {
  try {
    const emailRaw = String(req.body?.email || '').trim().toLowerCase();
    const role = String(req.body?.role || '1인 개발자/창업자').trim().slice(0, 60);
    const source = String(req.body?.source || 'landing').trim().slice(0, 60);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailRaw) || emailRaw.length > 254) {
      return res.status(400).json({ error: '올바른 이메일 주소를 입력해 주세요.' });
    }

    const id = sanitizeEmailId(emailRaw);
    const ref = adminDb.collection('subscribers').doc(id);
    const existing = await ref.get();
    const now = new Date().toISOString();

    await ref.set(
      {
        email: emailRaw,
        role,
        status: 'active',
        source,
        createdAt: existing.exists ? existing.data().createdAt : now,
        updatedAt: now,
      },
      { merge: true }
    );

    res.json({
      ok: true,
      alreadySubscribed: existing.exists,
      message: existing.exists
        ? '이미 구독 중인 이메일입니다. 매주 월요일 오전 리포트를 받아보실 수 있습니다.'
        : '무료 주간 브리핑 구독이 완료되었습니다! 매주 월요일 오전 7시에 발송됩니다.',
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Public B2B tech sponsorship inquiry
app.post('/api/sponsors', async (req, res) => {
  try {
    const companyName = String(req.body?.companyName || '').trim().slice(0, 120);
    const contactName = String(req.body?.contactName || '').trim().slice(0, 80);
    const contactEmail = String(req.body?.contactEmail || '').trim().toLowerCase().slice(0, 254);
    const slotType = String(req.body?.slotType || '주간 뉴스레터 메인 스폰서').trim().slice(0, 80);
    const budgetRange = String(req.body?.budgetRange || '₩50만 ~ ₩150만').trim().slice(0, 60);
    const message = String(req.body?.message || '').trim().slice(0, 1500);

    if (!companyName || !contactName || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contactEmail)) {
      return res.status(400).json({ error: '회사명, 담당자명, 올바른 이메일을 모두 입력해 주세요.' });
    }

    const now = new Date().toISOString();
    const ref = await adminDb.collection('sponsorInquiries').add({
      companyName,
      contactName,
      contactEmail,
      slotType,
      budgetRange,
      message,
      status: 'new',
      createdAt: now,
    });

    res.json({
      ok: true,
      id: ref.id,
      message: 'B2B 스폰서십 문의가 접수되었습니다. 영업일 1일 이내에 미디어킷과 가능 일정을 회신드리겠습니다.',
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Billing adapter status
app.get('/api/billing/status', (_req, res) => {
  const tossLive = Boolean(process.env.TOSS_SECRET_KEY && process.env.TOSS_CLIENT_KEY);
  const lemonLive = Boolean(process.env.LEMONSQUEEZY_API_KEY && process.env.LEMONSQUEEZY_CHECKOUT_URL);
  res.json({
    priceKrw: 19000,
    currency: 'KRW',
    interval: 'monthly',
    providers: {
      tossPayments: {
        mode: tossLive ? 'live' : 'sandbox_adapter',
        clientKeyConfigured: Boolean(process.env.TOSS_CLIENT_KEY),
      },
      lemonSqueezy: {
        mode: lemonLive ? 'live' : 'sandbox_adapter',
        checkoutUrl: lemonLive ? process.env.LEMONSQUEEZY_CHECKOUT_URL : null,
      },
    },
    demoPromoHint: 'KBRIDGE2026',
  });
});

// Test checkout (when live PG keys are not yet attached) — verified auth user unlocks Pro cleanly
app.post('/api/billing/test-checkout', requireAuth, async (req, res) => {
  try {
    const provider = req.body?.provider === 'lemonsqueezy' ? 'lemonsqueezy_test' : 'tosspayments_test';
    const { user } = req.caller;
    const now = new Date().toISOString();

    await adminDb.collection('users').doc(user.uid).set(
      {
        uid: user.uid,
        email: (user.email || '').toLowerCase(),
        displayName: user.name || (user.email || '').split('@')[0] || '멤버',
        plan: 'pro',
        proSource: provider,
        proActivatedAt: now,
        updatedAt: now,
        createdAt: req.caller.profile?.createdAt || now,
      },
      { merge: true }
    );

    await adminDb.collection('billingEvents').add({
      uid: user.uid,
      email: (user.email || '').toLowerCase(),
      provider,
      eventType: 'test_checkout_pro_unlocked',
      amountKrw: 19000,
      status: 'completed',
      createdAt: now,
    });

    res.json({
      ok: true,
      plan: 'pro',
      provider,
      message: '테스트 결제가 승인되어 Pro DB 멤버십이 즉시 잠금 해제되었습니다.',
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Promo code redemption — verified auth user
app.post('/api/billing/activate-promo', requireAuth, async (req, res) => {
  try {
    const code = String(req.body?.code || '').trim().toUpperCase();
    if (!PROMO_CODES.has(code)) {
      return res.status(400).json({ error: '유효하지 않은 프로모션 코드입니다. (체험 코드: KBRIDGE2026)' });
    }
    const { user } = req.caller;
    const now = new Date().toISOString();

    await adminDb.collection('users').doc(user.uid).set(
      {
        uid: user.uid,
        email: (user.email || '').toLowerCase(),
        displayName: user.name || (user.email || '').split('@')[0] || '멤버',
        plan: 'pro',
        proSource: `promo:${code}`,
        proActivatedAt: now,
        updatedAt: now,
        createdAt: req.caller.profile?.createdAt || now,
      },
      { merge: true }
    );

    await adminDb.collection('billingEvents').add({
      uid: user.uid,
      email: (user.email || '').toLowerCase(),
      provider: 'promo_code',
      eventType: `promo_redeemed:${code}`,
      amountKrw: 0,
      status: 'completed',
      createdAt: now,
    });

    res.json({
      ok: true,
      plan: 'pro',
      message: `프로모션 코드(${code})가 적용되어 Pro DB 멤버십이 활성화되었습니다.`,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Early-bird live billing waitlist
app.post('/api/billing/waitlist', async (req, res) => {
  try {
    const email = String(req.body?.email || '').trim().toLowerCase().slice(0, 254);
    const preferredProvider = String(req.body?.preferredProvider || 'tosspayments').slice(0, 40);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return res.status(400).json({ error: '올바른 이메일 주소를 입력해 주세요.' });
    }
    const now = new Date().toISOString();
    await adminDb.collection('billingEvents').add({
      uid: '',
      email,
      provider: preferredProvider,
      eventType: 'earlybird_billing_waitlist',
      amountKrw: 19000,
      status: 'waitlist',
      createdAt: now,
    });
    res.json({
      ok: true,
      message: '실결제 오픈 알림(얼리버드 30% 할인) 신청이 등록되었습니다.',
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Payment provider webhook scaffold (TossPayments / LemonSqueezy)
app.post('/api/billing/webhook/:provider', async (req, res) => {
  const provider = req.params.provider;
  const expectedSecret =
    provider === 'tosspayments'
      ? process.env.TOSS_WEBHOOK_SECRET
      : process.env.LEMONSQUEEZY_WEBHOOK_SECRET;

  if (!expectedSecret) {
    return res.status(501).json({
      error: `${provider} webhook secret이 설정되지 않았습니다. 환경변수 설정 후 활성화됩니다.`,
    });
  }
  const provided = req.headers['x-webhook-secret'] || req.headers['x-signature'];
  if (provided !== expectedSecret) {
    return res.status(401).json({ error: 'Invalid webhook signature' });
  }

  const email = String(req.body?.email || req.body?.data?.attributes?.user_email || '').toLowerCase();
  const uid = String(req.body?.uid || req.body?.meta?.custom_data?.uid || '');
  const now = new Date().toISOString();
  if (uid) {
    await adminDb.collection('users').doc(uid).set(
      { plan: 'pro', proSource: `${provider}_webhook`, proActivatedAt: now, updatedAt: now },
      { merge: true }
    );
  }
  await adminDb.collection('billingEvents').add({
    uid,
    email: email || 'webhook@provider',
    provider,
    eventType: 'live_webhook_received',
    amountKrw: Number(req.body?.amountKrw || 19000),
    status: 'completed',
    createdAt: now,
  });
  res.json({ ok: true });
});

// ================= ADMIN ROUTES =================

app.get('/api/admin/overview', requireAdmin, async (_req, res) => {
  try {
    await ensureSeeded();
    const [subsSnap, sponsorsSnap, dispatchesSnap, billingSnap, usersSnap, oppsSnap] = await Promise.all([
      adminDb.collection('subscribers').orderBy('createdAt', 'desc').limit(100).get(),
      adminDb.collection('sponsorInquiries').orderBy('createdAt', 'desc').limit(100).get(),
      adminDb.collection('newsletterDispatches').orderBy('createdAt', 'desc').limit(20).get(),
      adminDb.collection('billingEvents').orderBy('createdAt', 'desc').limit(50).get(),
      adminDb.collection('users').limit(200).get(),
      adminDb.collection('opportunities').get(),
    ]);

    const users = usersSnap.docs.map((d) => d.data());
    const proUsersCount = users.filter((u) => u.plan === 'pro').length;

    res.json({
      stats: {
        opportunitiesCount: oppsSnap.size,
        subscribersCount: subsSnap.size,
        proUsersCount,
        totalUsersCount: users.length,
        sponsorInquiriesCount: sponsorsSnap.size,
        dispatchesCount: dispatchesSnap.size,
      },
      subscribers: subsSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
      sponsorInquiries: sponsorsSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
      dispatches: dispatchesSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
      billingEvents: billingSnap.docs.map((d) => ({ id: d.id, ...d.data() })),
      adapters: {
        resend: Boolean(process.env.RESEND_API_KEY),
        tossPayments: Boolean(process.env.TOSS_SECRET_KEY && process.env.TOSS_CLIENT_KEY),
        lemonSqueezy: Boolean(process.env.LEMONSQUEEZY_API_KEY),
        geminiLlm: Boolean(process.env.GEMINI_API_KEY),
        cronSecret: Boolean(process.env.CRON_SECRET),
      },
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.get('/api/admin/feeds', requireAdmin, async (req, res) => {
  try {
    const query = String(req.query.q || 'saas OR micro-saas OR devtools').slice(0, 80);
    const [hnRes, ghRes] = await Promise.all([
      fetchHackerNewsLive(10),
      fetchGitHubLive(query, 8),
    ]);
    res.json({
      hackerNews: Array.isArray(hnRes) ? hnRes : [],
      hackerNewsError: Array.isArray(hnRes) ? null : hnRes.error,
      github: Array.isArray(ghRes) ? ghRes : [],
      githubError: Array.isArray(ghRes) ? null : ghRes.error,
      fetchedAt: new Date().toISOString(),
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/admin/score-draft', requireAdmin, async (req, res) => {
  try {
    const result = await scoreLocalizationDraft({
      title: String(req.body?.title || '').slice(0, 140),
      summary: String(req.body?.summary || '').slice(0, 400),
      url: String(req.body?.url || '').slice(0, 400),
      category: String(req.body?.category || 'B2B SaaS').slice(0, 60),
      globalMrrUsd: Number(req.body?.globalMrrUsd || 20000),
      source: String(req.body?.source || 'Hacker News').slice(0, 60),
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/admin/opportunities', requireAdmin, async (req, res) => {
  try {
    const b = req.body || {};
    const name = String(b.name || '').trim().slice(0, 140);
    if (!name) return res.status(400).json({ error: '기회 아이템명을 입력해 주세요.' });

    const slugBase = String(b.slug || name)
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-|-$/g, '')
      .slice(0, 50);
    const id = `${slugBase || 'opp'}-${Date.now().toString(36).slice(-4)}`;

    const trendVelocity = Math.min(100, Math.max(1, Number(b.trendVelocity || 85)));
    const painClarity = Math.min(100, Math.max(1, Number(b.painClarity || 85)));
    const soloFeasibility = Math.min(100, Math.max(1, Number(b.soloFeasibility || 88)));
    const krFitScore = Math.min(100, Math.max(1, Number(b.krFitScore || 88)));
    const opportunityScore = Math.round(
      (trendVelocity + painClarity + soloFeasibility + krFitScore) / 4
    );
    const globalMrrUsd = Math.max(1000, Number(b.globalMrrUsd || 20000));
    const now = new Date().toISOString();

    const doc = {
      id,
      slug: id,
      name,
      globalReference: String(b.globalReference || 'Global SaaS').slice(0, 140),
      globalUrl: String(b.globalUrl || 'https://news.ycombinator.com').slice(0, 500),
      category: String(b.category || 'B2B SaaS').slice(0, 60),
      oneLiner: String(b.oneLiner || '').slice(0, 260),
      globalMrrUsd,
      globalMrrLabel: `$${Math.round(globalMrrUsd / 1000)}K/mo`,
      opportunityScore,
      trendVelocity,
      painClarity,
      soloFeasibility,
      krFitScore,
      difficulty: String(b.difficulty || '솔로 개발 2주').slice(0, 40),
      buildTime: String(b.buildTime || '2주').slice(0, 40),
      competitionLevel: String(b.competitionLevel || '낮음').slice(0, 40),
      monetizationModel: String(b.monetizationModel || '월 구독 (₩19,000~₩49,000)').slice(0, 60),
      estKrMrrMinKrw: Number(b.estKrMrrMinKrw || 2000000),
      estKrMrrMaxKrw: Number(b.estKrMrrMaxKrw || 6500000),
      krMonthlySearchVolume: Number(b.krMonthlySearchVolume || 8500),
      isFeaturedFree: Boolean(b.isFeaturedFree),
      sourceChannel: String(b.sourceChannel || 'Admin Live Feed').slice(0, 60),
      publishedAt: now,
      tags: Array.isArray(b.tags) && b.tags.length ? b.tags.slice(0, 6) : ['한국현지화', '마이크로SaaS'],
      defaultPriceKrw: Number(b.defaultPriceKrw || 29000),
      defaultTargetUsers: Number(b.defaultTargetUsers || 150),
      whyNow: String(b.whyNow || b.oneLiner || '실시간 글로벌 피드 시그널 포착'),
      globalProof: String(b.globalProof || `${b.globalReference || '해외 유사 모델'}에서 월 $${Math.round(globalMrrUsd / 1000)}K 규모로 수익화 검증`),
      targetIcp: String(b.targetIcp || '한국 1인 창업자, SMB 운영팀, 개발자'),
      krKeywords: [
        { keyword: `${name.split(' ')[0]} 자동화`, monthlyVolume: Number(b.krMonthlySearchVolume || 8500), competition: String(b.competitionLevel || '낮음'), cpcKrw: 720 },
      ],
      krCompetitionGap: {
        existingPlayers: ['해외 영문 툴(국내 결제·언어 미지원)'],
        gapSummary: String(b.krGapSummary || '한국어 UI, 국내 PG 정기결제, 카카오 알림톡 연동에 특화된 경량 도구가 비어 있습니다.'),
        unfairAdvantage: '한국어 네이티브 UX + 2주 빠른 MVP 출시 + 국내 커뮤니티 직접 배포',
      },
      krPaymentStrategy: {
        recommendedPg: String(b.recommendedPg || '토스페이먼츠 정기결제(빌링키) + 전자세금계산서'),
        pricingTiers: ['Starter ₩19,000/월', 'Pro ₩49,000/월'],
        billingNotes: '무료 체험 또는 미니 진단 도구로 리드를 확보한 뒤 월 정기결제로 전환합니다.',
      },
      krRegulationCheck: {
        riskLevel: String(b.regulationRisk || '낮음'),
        laws: ['개인정보보호법(최소 수집 원칙)', '전자상거래법(청약철회 및 정기결제 고지)'],
        actionItems: ['이용약관·개인정보처리방침 호스팅 페이지 연결', '정기결제 갱신 전 이메일/알림톡 사전 고지'],
      },
      checklist14d: [
        { id: `${id}-1`, week: 1, category: '검증', title: '타겟 한국 고객 5명 페인포인트 인터뷰', detail: '현재 수작업 워크플로우와 지불 의사를 확인합니다.' },
        { id: `${id}-2`, week: 1, category: '개발', title: '핵심 한국어 MVP 기능 1개 집중 구현', detail: '해외 원본의 핵심 가치 20%로 문제의 80%를 해결합니다.' },
        { id: `${id}-3`, week: 1, category: '결제/법령', title: '토스페이먼츠/포트원 결제 & 약관 세팅', detail: '국내 카드 및 간편결제 흐름을 연결합니다.' },
        { id: `${id}-4`, week: 2, category: '런칭', title: 'GeekNews·디스콰이엇·링크드인 런칭 포스트 발행', detail: '초기 베타 테스터 50명과 첫 유료 고객 5명을 확보합니다.' },
      ],
      launchChannels: ['GeekNews', '디스콰이엇', 'LinkedIn 코리아'],
    };

    await adminDb.collection('opportunities').doc(id).set(doc);
    res.json({ ok: true, item: doc });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.patch('/api/admin/sponsors/:id', requireAdmin, async (req, res) => {
  try {
    const status = req.body?.status;
    if (!['new', 'reviewing', 'booked'].includes(status)) {
      return res.status(400).json({ error: '유효하지 않은 상태 값입니다.' });
    }
    await adminDb.collection('sponsorInquiries').doc(req.params.id).update({ status });
    res.json({ ok: true, id: req.params.id, status });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

async function assembleTopOpportunities(opportunityIds = []) {
  await ensureSeeded();
  if (Array.isArray(opportunityIds) && opportunityIds.length > 0) {
    const docs = await Promise.all(
      opportunityIds.slice(0, 3).map((id) => adminDb.collection('opportunities').doc(id).get())
    );
    const found = docs.filter((d) => d.exists).map((d) => ({ id: d.id, ...d.data() }));
    if (found.length) return found;
  }
  const snap = await adminDb.collection('opportunities').orderBy('opportunityScore', 'desc').limit(3).get();
  return snap.docs.map((d) => ({ id: d.id, ...d.data() }));
}

app.post('/api/admin/newsletter/preview', requireAdmin, async (req, res) => {
  try {
    const { subject, introNote, opportunityIds } = req.body || {};
    const opps = await assembleTopOpportunities(opportunityIds);
    const finalSubject =
      String(subject || '').trim() ||
      `[K-Bridge Digest] 이번 주 한국 현지화 기회 TOP 3 — ${opps[0]?.name || '주간 리포트'}`;
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const html = buildWeeklyNewsletterHtml({
      subject: finalSubject,
      introNote,
      opportunities: opps,
      baseUrl,
    });
    res.json({ subject: finalSubject, html, opportunityIds: opps.map((o) => o.id) });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.post('/api/admin/newsletter/send', requireAdmin, async (req, res) => {
  try {
    const { subject, introNote, opportunityIds } = req.body || {};
    const opps = await assembleTopOpportunities(opportunityIds);
    const finalSubject =
      String(subject || '').trim() ||
      `[K-Bridge Digest] 이번 주 한국 현지화 기회 TOP 3 — ${opps[0]?.name || '주간 리포트'}`;
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const html = buildWeeklyNewsletterHtml({
      subject: finalSubject,
      introNote,
      opportunities: opps,
      baseUrl,
    });

    const subsSnap = await adminDb.collection('subscribers').where('status', '==', 'active').get();
    const recipients = subsSnap.docs.map((d) => d.data().email).filter(Boolean);

    const dispatchResult = await dispatchNewsletterViaResend({
      recipients,
      subject: finalSubject,
      html,
    });

    const now = new Date().toISOString();
    const logRef = await adminDb.collection('newsletterDispatches').add({
      subject: finalSubject,
      opportunityIds: opps.map((o) => o.id),
      recipientCount: recipients.length,
      sentCount: dispatchResult.sentCount,
      deliveryMode: dispatchResult.deliveryMode,
      note: dispatchResult.note,
      htmlPreview: html.slice(0, 60000),
      triggeredBy: req.caller.user.email || 'admin',
      createdAt: now,
    });

    res.json({
      ok: true,
      id: logRef.id,
      recipientCount: recipients.length,
      ...dispatchResult,
      html,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// External Cron webhook (e.g., GitHub Actions Monday 07:00 KST)
app.post('/api/cron/weekly-digest', async (req, res) => {
  try {
    const secret = process.env.CRON_SECRET;
    if (!secret) {
      return res.status(501).json({
        error: 'CRON_SECRET 환경변수가 설정되지 않았습니다. Cloud Run 환경변수에 CRON_SECRET을 등록하면 외부 스케줄러 발송이 활성화됩니다.',
      });
    }
    if (req.headers['x-cron-secret'] !== secret) {
      return res.status(401).json({ error: 'Unauthorized cron token' });
    }

    const opps = await assembleTopOpportunities([]);
    const finalSubject = `[K-Bridge Digest] 월요일 주간 브리핑 TOP 3 — ${opps[0]?.name || '핵심 기회'}`;
    const baseUrl = `${req.protocol}://${req.get('host')}`;
    const html = buildWeeklyNewsletterHtml({ subject: finalSubject, opportunities: opps, baseUrl });
    const subsSnap = await adminDb.collection('subscribers').where('status', '==', 'active').get();
    const recipients = subsSnap.docs.map((d) => d.data().email).filter(Boolean);
    const dispatchResult = await dispatchNewsletterViaResend({ recipients, subject: finalSubject, html });

    const now = new Date().toISOString();
    await adminDb.collection('newsletterDispatches').add({
      subject: finalSubject,
      opportunityIds: opps.map((o) => o.id),
      recipientCount: recipients.length,
      sentCount: dispatchResult.sentCount,
      deliveryMode: dispatchResult.deliveryMode,
      note: dispatchResult.note,
      htmlPreview: html.slice(0, 60000),
      triggeredBy: 'cron_webhook',
      createdAt: now,
    });

    res.json({ ok: true, recipientCount: recipients.length, ...dispatchResult });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Serve built Vite frontend
const distDir = path.join(__dirname, 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api/')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

const port = Number(process.env.PORT || 8080);
const host = process.env.K_SERVICE ? '0.0.0.0' : '127.0.0.1';
app.listen(port, host, () => {
  console.log(`K-Bridge Digest listening on http://localhost:${port}`);
});
