import React, { useEffect, useState, useCallback } from 'react';
import {
  RefreshCw,
  Sparkles,
  Send,
  Users,
  PlusCircle,
  ExternalLink,
  Copy,
  Check,
  Download,
  ShieldAlert,
  Terminal,
  Mail,
  Megaphone,
} from 'lucide-react';
import { apiFetch } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import type { AdminOverview, FeedItem, Opportunity } from '../types';

interface AdminPageProps {
  opportunities: Opportunity[];
  onOpportunitiesUpdated: () => Promise<void>;
}

export function AdminPage({ opportunities, onOpportunitiesUpdated }: AdminPageProps) {
  const { user, isAdmin, signInWithGoogle } = useAuth();
  const [tab, setTab] = useState<'feeds' | 'scorer' | 'newsletter' | 'crm'>('feeds');
  const [overview, setOverview] = useState<AdminOverview | null>(null);

  // Live feed state
  const [feedQuery, setFeedQuery] = useState('saas OR micro-saas OR devtools');
  const [hnItems, setHnItems] = useState<FeedItem[]>([]);
  const [ghItems, setGhItems] = useState<FeedItem[]>([]);
  const [feedLoading, setFeedLoading] = useState(false);
  const [feedFetchedAt, setFeedFetchedAt] = useState<string | null>(null);

  // Scorer & publisher form
  const [draft, setDraft] = useState({
    name: '',
    globalReference: '',
    globalUrl: '',
    category: 'B2B SaaS',
    oneLiner: '',
    globalMrrUsd: 25000,
    trendVelocity: 88,
    painClarity: 86,
    soloFeasibility: 90,
    krFitScore: 89,
    difficulty: '솔로 개발 2주',
    buildTime: '2주',
    competitionLevel: '낮음',
    estKrMrrMinKrw: 2500000,
    estKrMrrMaxKrw: 7500000,
    krMonthlySearchVolume: 9200,
    sourceChannel: 'Hacker News · Live Feed',
    isFeaturedFree: false,
    krGapSummary: '',
    recommendedPg: '토스페이먼츠 정기결제 + 전자세금계산서',
    regulationRisk: '낮음',
  });
  const [scoringModeNote, setScoringModeNote] = useState<string | null>(null);
  const [scoringBusy, setScoringBusy] = useState(false);
  const [publishBusy, setPublishBusy] = useState(false);
  const [publishMsg, setPublishMsg] = useState<string | null>(null);

  // Newsletter composer state
  const [selectedOppIds, setSelectedOppIds] = useState<string[]>([]);
  const [nlSubject, setNlSubject] = useState('');
  const [nlIntro, setNlIntro] = useState('');
  const [nlPreviewHtml, setNlPreviewHtml] = useState('');
  const [nlBusy, setNlBusy] = useState(false);
  const [nlSendResult, setNlSendResult] = useState<string | null>(null);
  const [copiedHtml, setCopiedHtml] = useState(false);

  const loadOverview = useCallback(async () => {
    if (!isAdmin) return;
    try {
      const data = await apiFetch<AdminOverview>('/api/admin/overview');
      setOverview(data);
    } catch (err) {
      console.error('Admin overview failed:', err);
    }
  }, [isAdmin]);

  useEffect(() => {
    loadOverview();
  }, [loadOverview]);

  useEffect(() => {
    if (selectedOppIds.length === 0 && opportunities.length >= 3) {
      setSelectedOppIds(opportunities.slice(0, 3).map((o) => o.id));
    }
  }, [opportunities, selectedOppIds.length]);

  const fetchLiveFeeds = async () => {
    setFeedLoading(true);
    try {
      const res = await apiFetch<{
        hackerNews: FeedItem[];
        github: FeedItem[];
        fetchedAt: string;
      }>(`/api/admin/feeds?q=${encodeURIComponent(feedQuery)}`);
      setHnItems(res.hackerNews || []);
      setGhItems(res.github || []);
      setFeedFetchedAt(res.fetchedAt);
    } catch (err) {
      console.error(err);
    } finally {
      setFeedLoading(false);
    }
  };

  const importFeedItemToScorer = async (item: FeedItem) => {
    setTab('scorer');
    setScoringBusy(true);
    setPublishMsg(null);
    setDraft((prev) => ({
      ...prev,
      name: `${item.title} 한국 현지화 버전`,
      globalReference: item.title,
      globalUrl: item.url,
      oneLiner: item.summary,
      sourceChannel: item.source,
    }));
    try {
      const scored = await apiFetch<any>('/api/admin/score-draft', {
        method: 'POST',
        body: JSON.stringify({
          title: item.title,
          summary: item.summary,
          url: item.url,
          category: draft.category,
          globalMrrUsd: draft.globalMrrUsd,
          source: item.source,
        }),
      });
      setDraft((prev) => ({
        ...prev,
        name: scored.krName || prev.name,
        oneLiner: scored.oneLiner || prev.oneLiner,
        trendVelocity: scored.trendVelocity || prev.trendVelocity,
        painClarity: scored.painClarity || prev.painClarity,
        soloFeasibility: scored.soloFeasibility || prev.soloFeasibility,
        krFitScore: scored.krFitScore || prev.krFitScore,
        competitionLevel: scored.competitionLevel || prev.competitionLevel,
        krGapSummary: scored.krGapSummary || prev.krGapSummary,
        recommendedPg: scored.recommendedPg || prev.recommendedPg,
        regulationRisk: scored.regulationRisk || prev.regulationRisk,
      }));
      setScoringModeNote(
        scored.mode === 'gemini_llm'
          ? 'Gemini LLM 자동 현지화 평가가 적용되었습니다.'
          : scored.note || '체크리스트 규칙 기반 자동 스코어링이 적용되었습니다.'
      );
    } catch (err: any) {
      setScoringModeNote(err?.message || '자동 스코어링 실패');
    } finally {
      setScoringBusy(false);
    }
  };

  const handlePublishOpportunity = async (e: React.FormEvent) => {
    e.preventDefault();
    setPublishBusy(true);
    setPublishMsg(null);
    try {
      const res = await apiFetch<{ item: Opportunity }>('/api/admin/opportunities', {
        method: 'POST',
        body: JSON.stringify(draft),
      });
      await onOpportunitiesUpdated();
      await loadOverview();
      setPublishMsg(`"${res.item.name}" (${res.item.opportunityScore}점)이 검증 기회 DB에 발행되었습니다.`);
    } catch (err: any) {
      setPublishMsg(`발행 실패: ${err?.message}`);
    } finally {
      setPublishBusy(false);
    }
  };

  const toggleNlOpp = (id: string) => {
    setSelectedOppIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleBuildPreview = async () => {
    setNlBusy(true);
    setNlSendResult(null);
    try {
      const res = await apiFetch<{ subject: string; html: string }>('/api/admin/newsletter/preview', {
        method: 'POST',
        body: JSON.stringify({
          subject: nlSubject,
          introNote: nlIntro,
          opportunityIds: selectedOppIds,
        }),
      });
      if (!nlSubject) setNlSubject(res.subject);
      setNlPreviewHtml(res.html);
    } catch (err: any) {
      setNlSendResult(err?.message || '미리보기 생성 실패');
    } finally {
      setNlBusy(false);
    }
  };

  const handleSendNewsletter = async () => {
    setNlBusy(true);
    setNlSendResult(null);
    try {
      const res = await apiFetch<{
        recipientCount: number;
        deliveryMode: string;
        note: string;
        html: string;
      }>('/api/admin/newsletter/send', {
        method: 'POST',
        body: JSON.stringify({
          subject: nlSubject,
          introNote: nlIntro,
          opportunityIds: selectedOppIds,
        }),
      });
      setNlPreviewHtml(res.html);
      setNlSendResult(
        `[${res.deliveryMode === 'resend_live' ? '실발송 완료' : '로그/미리보기 기록'}] 대상 구독자 ${res.recipientCount}명 — ${res.note}`
      );
      await loadOverview();
    } catch (err: any) {
      setNlSendResult(`발송 오류: ${err?.message}`);
    } finally {
      setNlBusy(false);
    }
  };

  const updateSponsorStatus = async (id: string, status: 'new' | 'reviewing' | 'booked') => {
    await apiFetch(`/api/admin/sponsors/${id}`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    });
    await loadOverview();
  };

  const exportSubscribersCsv = () => {
    if (!overview?.subscribers?.length) return;
    const lines = [
      'email,role,status,source,createdAt',
      ...overview.subscribers.map(
        (s) => `"${s.email}","${s.role || ''}","${s.status}","${s.source || ''}","${s.createdAt}"`
      ),
    ];
    const blob = new Blob([`\uFEFF${lines.join('\n')}`], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'k-bridge-subscribers.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  if (!user) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-white border-2 border-[#141413] p-8">
          <ShieldAlert className="w-8 h-8 text-[#C84B31] mx-auto mb-3" />
          <h1 className="font-serif-editorial text-2xl font-bold mb-2">관리자 로그인 필요</h1>
          <p className="text-sm text-[#4A4945] mb-5">
            어드민 대시보드는 지정된 운영자 Google 계정으로만 접근할 수 있습니다.
          </p>
          <button
            onClick={signInWithGoogle}
            className="bg-[#141413] text-white text-sm font-semibold px-6 py-2.5 cursor-pointer"
          >
            관리자 Google 로그인
          </button>
        </div>
      </div>
    );
  }

  if (!isAdmin) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-16 text-center">
        <div className="bg-white border border-[#C84B31] p-8">
          <ShieldAlert className="w-8 h-8 text-[#C84B31] mx-auto mb-3" />
          <h1 className="font-serif-editorial text-2xl font-bold mb-2">접근 권한이 없습니다</h1>
          <p className="text-sm text-[#4A4945]">
            현재 로그인된 계정(<span className="font-mono-data">{user.email}</span>)은 관리자 목록에 등록되어 있지 않습니다.
          </p>
        </div>
      </div>
    );
  }

  const computedScore = Math.round(
    (draft.trendVelocity + draft.painClarity + draft.soloFeasibility + draft.krFitScore) / 4
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="border-b-2 border-[#141413] pb-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <div className="font-mono-data text-xs font-bold text-[#C84B31] uppercase tracking-wider mb-1">
            EDITORIAL OPERATIONS CONSOLE · {user.email}
          </div>
          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#141413]">
            K-Bridge Digest 운영 어드민
          </h1>
        </div>
        {overview && (
          <div className="flex flex-wrap gap-3 font-mono-data text-xs">
            <span className="px-2.5 py-1 bg-white border border-[#E2DBD0]">
              DB 기회 <strong>{overview.stats.opportunitiesCount}</strong>
            </span>
            <span className="px-2.5 py-1 bg-white border border-[#E2DBD0]">
              구독자 <strong>{overview.stats.subscribersCount}</strong>
            </span>
            <span className="px-2.5 py-1 bg-[#E6F4EF] border border-[#0E6B4E]/30 text-[#0E6B4E]">
              Pro 멤버 <strong>{overview.stats.proUsersCount}</strong>
            </span>
            <span className="px-2.5 py-1 bg-white border border-[#E2DBD0]">
              스폰서 문의 <strong>{overview.stats.sponsorInquiriesCount}</strong>
            </span>
          </div>
        )}
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#E2DBD0] pb-3">
        {[
          { id: 'feeds', label: '1. 실시간 HN·GitHub 피드 수집', icon: RefreshCw },
          { id: 'scorer', label: '2. 현지화 스코어러 & DB 발행', icon: PlusCircle },
          { id: 'newsletter', label: '3. 주간 TOP 3 뉴스레터 조립·발송', icon: Send },
          { id: 'crm', label: '4. 구독자 · 스폰서 · 결제 현황', icon: Users },
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setTab(t.id as any)}
              className={`inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2 border transition-colors cursor-pointer ${
                tab === t.id
                  ? 'bg-[#141413] text-white border-[#141413]'
                  : 'bg-white text-[#4A4945] border-[#E2DBD0] hover:border-[#141413]'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              {t.label}
            </button>
          );
        })}
      </div>

      {/* TAB 1: Live Feeds */}
      {tab === 'feeds' && (
        <div className="space-y-5">
          <div className="bg-white border border-[#E2DBD0] p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center justify-between">
            <div className="flex-1 flex gap-2">
              <input
                value={feedQuery}
                onChange={(e) => setFeedQuery(e.target.value)}
                placeholder="GitHub 검색 키워드 (예: saas OR devtools OR invoice)"
                className="flex-1 bg-[#FAF7F2] border border-[#E2DBD0] px-3 py-2 text-sm focus:outline-none focus:border-[#141413]"
              />
              <button
                onClick={fetchLiveFeeds}
                disabled={feedLoading}
                className="inline-flex items-center gap-1.5 bg-[#0E6B4E] hover:bg-[#0A523B] text-white text-xs font-semibold px-4 py-2 cursor-pointer disabled:opacity-50"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${feedLoading ? 'animate-spin' : ''}`} />
                {feedLoading ? '실시간 수집 중...' : 'HN + GitHub 실시간 피드 수집'}
              </button>
            </div>
            {feedFetchedAt && (
              <span className="font-mono-data text-[11px] text-[#7A766E]">
                최근 수집: {new Date(feedFetchedAt).toLocaleTimeString('ko-KR')}
              </span>
            )}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* HN Column */}
            <div className="bg-white border border-[#E2DBD0] p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[#E2DBD0] pb-2">
                <h2 className="font-serif-editorial font-bold text-lg text-[#141413]">
                  Hacker News (Show HN 실시간)
                </h2>
                <span className="font-mono-data text-xs text-[#7A766E]">{hnItems.length}건</span>
              </div>
              {hnItems.length === 0 ? (
                <p className="text-xs text-[#7A766E] py-8 text-center">
                  상단 &ldquo;HN + GitHub 실시간 피드 수집&rdquo; 버튼을 눌러 최신 Show HN 제품을 불러오세요.
                </p>
              ) : (
                <div className="divide-y divide-[#E2DBD0]">
                  {hnItems.map((item) => (
                    <div key={item.externalId} className="py-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-sm text-[#141413] hover:text-[#0E6B4E] inline-flex items-center gap-1"
                        >
                          {item.title}
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                        <div className="font-mono-data text-[11px] text-[#7A766E] mt-0.5">
                          ▲ {item.score} · 댓글 {item.comments} · by {item.author}
                        </div>
                      </div>
                      <button
                        onClick={() => importFeedItemToScorer(item)}
                        className="shrink-0 text-xs font-semibold bg-[#FAF7F2] border border-[#141413] hover:bg-[#141413] hover:text-white px-2.5 py-1.5 cursor-pointer"
                      >
                        평가 가져오기
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* GitHub Column */}
            <div className="bg-white border border-[#E2DBD0] p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[#E2DBD0] pb-2">
                <h2 className="font-serif-editorial font-bold text-lg text-[#141413]">
                  GitHub 인기 SaaS/도구 리포지토리
                </h2>
                <span className="font-mono-data text-xs text-[#7A766E]">{ghItems.length}건</span>
              </div>
              {ghItems.length === 0 ? (
                <p className="text-xs text-[#7A766E] py-8 text-center">
                  실시간 수집 버튼을 누르면 최신 인기 오픈소스·마이크로 SaaS 후보를 가져옵니다.
                </p>
              ) : (
                <div className="divide-y divide-[#E2DBD0]">
                  {ghItems.map((item) => (
                    <div key={item.externalId} className="py-3 flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <a
                          href={item.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-sm text-[#141413] hover:text-[#0E6B4E] inline-flex items-center gap-1"
                        >
                          {item.title}
                          <ExternalLink className="w-3 h-3 shrink-0" />
                        </a>
                        <p className="text-xs text-[#4A4945] line-clamp-2 mt-0.5">{item.summary}</p>
                        <div className="font-mono-data text-[11px] text-[#7A766E] mt-0.5">
                          ★ {item.score.toLocaleString()}
                        </div>
                      </div>
                      <button
                        onClick={() => importFeedItemToScorer(item)}
                        className="shrink-0 text-xs font-semibold bg-[#FAF7F2] border border-[#141413] hover:bg-[#141413] hover:text-white px-2.5 py-1.5 cursor-pointer"
                      >
                        평가 가져오기
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* TAB 2: Scorer & Publisher */}
      {tab === 'scorer' && (
        <form
          onSubmit={handlePublishOpportunity}
          className="bg-white border border-[#E2DBD0] p-6 space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2DBD0] pb-4">
            <div>
              <h2 className="font-serif-editorial text-xl font-bold text-[#141413]">
                한국 현지화 체크리스트 스코어러 &amp; 기회 DB 발행
              </h2>
              <p className="text-xs text-[#7A766E]">
                피드에서 가져오거나 직접 입력한 해외 SaaS를 한국 시장 기준으로 채점해 즉시 DB에 발행합니다.
              </p>
            </div>
            <div className="flex items-center gap-3">
              <div className="text-right">
                <div className="text-[10px] text-[#7A766E]">산출 기회 점수</div>
                <div className="font-mono-data text-2xl font-bold text-[#0E6B4E]">
                  {computedScore}/100
                </div>
              </div>
              <button
                type="button"
                disabled={scoringBusy || !draft.globalReference}
                onClick={() =>
                  importFeedItemToScorer({
                    externalId: 'manual',
                    source: draft.sourceChannel,
                    title: draft.globalReference,
                    url: draft.globalUrl,
                    discussionUrl: draft.globalUrl,
                    score: 100,
                    comments: 20,
                    author: 'editor',
                    publishedAt: new Date().toISOString(),
                    summary: draft.oneLiner,
                  })
                }
                className="inline-flex items-center gap-1.5 text-xs font-semibold bg-[#F3EEE6] border border-[#141413] px-3 py-2 cursor-pointer disabled:opacity-40"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#0E6B4E]" />
                {scoringBusy ? '평가 중...' : '자동 스코어링 실행'}
              </button>
            </div>
          </div>

          {scoringModeNote && (
            <div className="text-xs bg-[#FAF7F2] border border-[#E2DBD0] px-3.5 py-2.5 text-[#4A4945]">
              {scoringModeNote}
            </div>
          )}

          {publishMsg && (
            <div className="text-sm bg-[#E6F4EF] border border-[#0E6B4E] px-4 py-3 text-[#141413] font-medium">
              {publishMsg}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">한국 현지화 제품명 *</label>
              <input
                required
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                placeholder="예: 한국어 API 에러 카톡 실시간 모니터링 봇"
                className="w-full bg-[#FAF7F2] border border-[#E2DBD0] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">글로벌 레퍼런스 제품명 *</label>
              <input
                required
                value={draft.globalReference}
                onChange={(e) => setDraft({ ...draft, globalReference: e.target.value })}
                placeholder="예: BetterStack / LogSnag"
                className="w-full bg-[#FAF7F2] border border-[#E2DBD0] px-3 py-2 text-sm"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">글로벌 원문 URL</label>
              <input
                value={draft.globalUrl}
                onChange={(e) => setDraft({ ...draft, globalUrl: e.target.value })}
                placeholder="https://..."
                className="w-full bg-[#FAF7F2] border border-[#E2DBD0] px-3 py-2 text-sm"
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className="block text-xs font-semibold mb-1">카테고리</label>
                <select
                  value={draft.category}
                  onChange={(e) => setDraft({ ...draft, category: e.target.value })}
                  className="w-full bg-[#FAF7F2] border border-[#E2DBD0] px-3 py-2 text-sm"
                >
                  <option>B2B SaaS</option>
                  <option>DevTools</option>
                  <option>AI 워크플로우</option>
                  <option>커머스/크리에이터</option>
                  <option>운영/컴플라이언스</option>
                  <option>마테크/세일즈</option>
                </select>
              </div>
              <div>
                <label className="block text-xs font-semibold mb-1">글로벌 MRR (USD)</label>
                <input
                  type="number"
                  value={draft.globalMrrUsd}
                  onChange={(e) => setDraft({ ...draft, globalMrrUsd: Number(e.target.value) })}
                  className="w-full bg-[#FAF7F2] border border-[#E2DBD0] px-3 py-2 text-sm font-mono-data"
                />
              </div>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold mb-1">핵심 한 줄 요약 *</label>
            <input
              required
              value={draft.oneLiner}
              onChange={(e) => setDraft({ ...draft, oneLiner: e.target.value })}
              placeholder="한국 타겟 고객의 어떤 문제를 어떻게 현지화해 해결하는지 요약"
              className="w-full bg-[#FAF7F2] border border-[#E2DBD0] px-3 py-2 text-sm"
            />
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-[#FAF7F2] border border-[#E2DBD0] p-4">
            {[
              { key: 'trendVelocity', label: '트렌드 속도' },
              { key: 'painClarity', label: '페인 명확성' },
              { key: 'soloFeasibility', label: '1인 실행성' },
              { key: 'krFitScore', label: '한국 시장 적합도' },
            ].map((s) => (
              <div key={s.key}>
                <div className="flex justify-between text-xs mb-1">
                  <span>{s.label}</span>
                  <strong className="font-mono-data">{(draft as any)[s.key]}</strong>
                </div>
                <input
                  type="range"
                  min={40}
                  max={100}
                  value={(draft as any)[s.key]}
                  onChange={(e) => setDraft({ ...draft, [s.key]: Number(e.target.value) })}
                  className="editorial-slider w-full"
                />
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold mb-1">국내 경쟁 공백 요약</label>
              <textarea
                rows={2}
                value={draft.krGapSummary}
                onChange={(e) => setDraft({ ...draft, krGapSummary: e.target.value })}
                className="w-full bg-[#FAF7F2] border border-[#E2DBD0] px-3 py-2 text-xs"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold mb-1">국내 결제 전략</label>
              <textarea
                rows={2}
                value={draft.recommendedPg}
                onChange={(e) => setDraft({ ...draft, recommendedPg: e.target.value })}
                className="w-full bg-[#FAF7F2] border border-[#E2DBD0] px-3 py-2 text-xs"
              />
            </div>
            <div className="space-y-2">
              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-xs font-semibold mb-1">국내 경쟁</label>
                  <select
                    value={draft.competitionLevel}
                    onChange={(e) => setDraft({ ...draft, competitionLevel: e.target.value })}
                    className="w-full bg-[#FAF7F2] border border-[#E2DBD0] px-2 py-1.5 text-xs"
                  >
                    <option>공백</option>
                    <option>낮음</option>
                    <option>보통</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold mb-1">월 한국 검색량</label>
                  <input
                    type="number"
                    value={draft.krMonthlySearchVolume}
                    onChange={(e) =>
                      setDraft({ ...draft, krMonthlySearchVolume: Number(e.target.value) })
                    }
                    className="w-full bg-[#FAF7F2] border border-[#E2DBD0] px-2 py-1.5 text-xs font-mono-data"
                  />
                </div>
              </div>
              <label className="inline-flex items-center gap-2 text-xs font-medium cursor-pointer pt-1">
                <input
                  type="checkbox"
                  checked={draft.isFeaturedFree}
                  onChange={(e) => setDraft({ ...draft, isFeaturedFree: e.target.checked })}
                  className="accent-[#0E6B4E]"
                />
                무료 대표 스코어카드로 공개 (체크 해제 시 Pro 전용)
              </label>
            </div>
          </div>

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={publishBusy}
              className="bg-[#0E6B4E] hover:bg-[#0A523B] text-white text-sm font-semibold px-6 py-2.5 cursor-pointer disabled:opacity-50"
            >
              {publishBusy ? '발행 중...' : '검증 기회 DB에 즉시 발행'}
            </button>
          </div>
        </form>
      )}

      {/* TAB 3: Weekly Newsletter Composer & Dispatch */}
      {tab === 'newsletter' && (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-5 bg-white border border-[#E2DBD0] p-5 space-y-4">
            <h2 className="font-serif-editorial text-lg font-bold text-[#141413]">
              주간 TOP 3 뉴스레터 조립
            </h2>

            <div>
              <label className="block text-xs font-semibold mb-1">이메일 제목</label>
              <input
                value={nlSubject}
                onChange={(e) => setNlSubject(e.target.value)}
                placeholder="[K-Bridge Digest] 이번 주 한국 현지화 기회 TOP 3"
                className="w-full bg-[#FAF7F2] border border-[#E2DBD0] px-3 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold mb-1">에디터 인트로 코멘트</label>
              <textarea
                rows={3}
                value={nlIntro}
                onChange={(e) => setNlIntro(e.target.value)}
                placeholder="이번 주 글로벌 트렌드와 한국 시장 핵심 포인트를 짧게 적어주세요."
                className="w-full bg-[#FAF7F2] border border-[#E2DBD0] px-3 py-2 text-xs"
              />
            </div>

            <div>
              <div className="text-xs font-semibold mb-1.5">
                포함할 TOP 3 기회 선택 ({selectedOppIds.length}/3)
              </div>
              <div className="max-h-56 overflow-y-auto border border-[#E2DBD0] divide-y divide-[#E2DBD0]">
                {opportunities.map((opp) => {
                  const active = selectedOppIds.includes(opp.id);
                  return (
                    <label
                      key={opp.id}
                      className={`flex items-center justify-between gap-2 px-3 py-2 text-xs cursor-pointer ${
                        active ? 'bg-[#E6F4EF]/60' : 'hover:bg-[#FAF7F2]'
                      }`}
                    >
                      <span className="flex items-center gap-2 truncate">
                        <input
                          type="checkbox"
                          checked={active}
                          onChange={() => toggleNlOpp(opp.id)}
                          className="accent-[#0E6B4E]"
                        />
                        <span className="truncate font-medium">{opp.name}</span>
                      </span>
                      <span className="font-mono-data text-[#0E6B4E] font-bold shrink-0">
                        {opp.opportunityScore}점
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={handleBuildPreview}
                disabled={nlBusy}
                className="flex-1 border border-[#141413] bg-white hover:bg-[#F3EEE6] text-[#141413] text-xs font-semibold py-2.5 cursor-pointer"
              >
                HTML 미리보기 생성
              </button>
              <button
                onClick={handleSendNewsletter}
                disabled={nlBusy}
                className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#0E6B4E] hover:bg-[#0A523B] text-white text-xs font-semibold py-2.5 cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
                {nlBusy ? '처리 중...' : '구독자 전체 발송'}
              </button>
            </div>

            {nlSendResult && (
              <div className="text-xs bg-[#E6F4EF] border border-[#0E6B4E] p-3 text-[#141413]">
                {nlSendResult}
              </div>
            )}

            <div className="bg-[#FAF7F2] border border-[#E2DBD0] p-3.5 text-xs space-y-1.5">
              <div className="font-mono-data font-bold text-[#141413] flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-[#0E6B4E]" />
                매주 월요일 자동 발송 외부 Cron 웹훅
              </div>
              <p className="text-[#4A4945] leading-relaxed">
                GitHub Actions 등 외부 스케줄러에서 매주 월요일 07:00 KST에 아래 엔드포인트를 호출하면 자동 조립·발송됩니다.
              </p>
              <code className="block font-mono-data text-[11px] bg-white border border-[#E2DBD0] p-2 overflow-x-auto">
                POST /api/cron/weekly-digest (Header: x-cron-secret)
              </code>
            </div>
          </div>

          <div className="lg:col-span-7 bg-white border border-[#E2DBD0] p-5 space-y-3">
            <div className="flex items-center justify-between border-b border-[#E2DBD0] pb-2">
              <h3 className="font-serif-editorial font-bold text-base text-[#141413]">
                이메일 HTML 실시간 미리보기
              </h3>
              {nlPreviewHtml && (
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      navigator.clipboard?.writeText(nlPreviewHtml);
                      setCopiedHtml(true);
                      setTimeout(() => setCopiedHtml(false), 2000);
                    }}
                    className="inline-flex items-center gap-1 text-xs border border-[#E2DBD0] px-2.5 py-1 hover:border-[#141413] cursor-pointer"
                  >
                    {copiedHtml ? <Check className="w-3 h-3 text-[#0E6B4E]" /> : <Copy className="w-3 h-3" />}
                    HTML 복사
                  </button>
                  <button
                    onClick={() => {
                      const blob = new Blob([nlPreviewHtml], { type: 'text/html;charset=utf-8' });
                      const url = URL.createObjectURL(blob);
                      const a = document.createElement('a');
                      a.href = url;
                      a.download = 'k-bridge-weekly-digest.html';
                      a.click();
                      URL.revokeObjectURL(url);
                    }}
                    className="inline-flex items-center gap-1 text-xs border border-[#E2DBD0] px-2.5 py-1 hover:border-[#141413] cursor-pointer"
                  >
                    <Download className="w-3 h-3" />
                    .html 다운로드
                  </button>
                </div>
              )}
            </div>

            {nlPreviewHtml ? (
              <iframe
                title="Newsletter HTML Preview"
                srcDoc={nlPreviewHtml}
                className="w-full h-[540px] border border-[#E2DBD0] bg-[#FAF7F2]"
              />
            ) : (
              <div className="h-[420px] flex items-center justify-center text-xs text-[#7A766E] bg-[#FAF7F2] border border-dashed border-[#E2DBD0]">
                좌측에서 TOP 3 기회를 선택하고 &ldquo;HTML 미리보기 생성&rdquo;을 클릭하세요.
              </div>
            )}

            {overview && overview.dispatches.length > 0 && (
              <div className="pt-4 border-t border-[#E2DBD0]">
                <div className="text-xs font-bold text-[#141413] mb-2">최근 발송 이력</div>
                <div className="space-y-1.5 text-xs">
                  {overview.dispatches.slice(0, 5).map((d) => (
                    <div
                      key={d.id}
                      className="flex items-center justify-between bg-[#FAF7F2] px-3 py-2 border border-[#E2DBD0]"
                    >
                      <span className="truncate font-medium mr-2">{d.subject}</span>
                      <span className="font-mono-data text-[11px] text-[#7A766E] shrink-0">
                        {d.deliveryMode} · {d.recipientCount}명 ·{' '}
                        {new Date(d.createdAt).toLocaleDateString('ko-KR')}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* TAB 4: CRM (Subscribers, Sponsors, Billing & Adapters) */}
      {tab === 'crm' && overview && (
        <div className="space-y-6">
          {/* Adapter Readiness */}
          <div className="bg-white border border-[#E2DBD0] p-5">
            <h2 className="font-serif-editorial font-bold text-base text-[#141413] mb-3">
              외부 어댑터 연동 상태 (환경변수 연결 시 즉시 라이브 전환)
            </h2>
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 text-xs">
              {[
                { label: 'Resend 실발송', env: 'RESEND_API_KEY', on: overview.adapters.resend },
                { label: '토스페이먼츠', env: 'TOSS_SECRET_KEY', on: overview.adapters.tossPayments },
                { label: 'LemonSqueezy', env: 'LEMONSQUEEZY_API_KEY', on: overview.adapters.lemonSqueezy },
                { label: 'Gemini 자동평가', env: 'GEMINI_API_KEY', on: overview.adapters.geminiLlm },
                { label: '외부 Cron 웹훅', env: 'CRON_SECRET', on: overview.adapters.cronSecret },
              ].map((a) => (
                <div key={a.label} className="border border-[#E2DBD0] p-3 bg-[#FAF7F2]">
                  <div className="font-semibold text-[#141413]">{a.label}</div>
                  <div
                    className={`font-mono-data text-[11px] font-bold mt-1 ${
                      a.on ? 'text-[#0E6B4E]' : 'text-[#7A766E]'
                    }`}
                  >
                    {a.on ? '● LIVE 연결됨' : '○ 어댑터 대기'}
                  </div>
                  <div className="font-mono-data text-[10px] text-[#7A766E] mt-0.5 truncate">
                    {a.env}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Subscribers */}
            <div className="bg-white border border-[#E2DBD0] p-5 space-y-3">
              <div className="flex items-center justify-between border-b border-[#E2DBD0] pb-2">
                <div className="flex items-center gap-1.5 font-serif-editorial font-bold text-base">
                  <Mail className="w-4 h-4 text-[#0E6B4E]" />
                  뉴스레터 구독자 ({overview.subscribers.length})
                </div>
                <button
                  onClick={exportSubscribersCsv}
                  className="inline-flex items-center gap-1 text-xs border border-[#E2DBD0] px-2.5 py-1 hover:border-[#141413] cursor-pointer"
                >
                  <Download className="w-3 h-3" />
                  CSV
                </button>
              </div>
              {overview.subscribers.length === 0 ? (
                <p className="text-xs text-[#7A766E] py-6 text-center">아직 등록된 구독자가 없습니다.</p>
              ) : (
                <div className="max-h-72 overflow-y-auto divide-y divide-[#E2DBD0] text-xs">
                  {overview.subscribers.map((s) => (
                    <div key={s.id} className="py-2.5 flex items-center justify-between gap-2">
                      <div>
                        <div className="font-mono-data font-semibold text-[#141413]">{s.email}</div>
                        <div className="text-[#7A766E]">
                          {s.role} · 유입: {s.source}
                        </div>
                      </div>
                      <span className="font-mono-data text-[11px] text-[#7A766E]">
                        {new Date(s.createdAt).toLocaleDateString('ko-KR')}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Sponsor Inquiries */}
            <div className="bg-white border border-[#E2DBD0] p-5 space-y-3">
              <div className="flex items-center gap-1.5 font-serif-editorial font-bold text-base border-b border-[#E2DBD0] pb-2">
                <Megaphone className="w-4 h-4 text-[#C84B31]" />
                B2B 스폰서십 문의 ({overview.sponsorInquiries.length})
              </div>
              {overview.sponsorInquiries.length === 0 ? (
                <p className="text-xs text-[#7A766E] py-6 text-center">아직 접수된 스폰서 문의가 없습니다.</p>
              ) : (
                <div className="max-h-72 overflow-y-auto divide-y divide-[#E2DBD0] text-xs">
                  {overview.sponsorInquiries.map((sp) => (
                    <div key={sp.id} className="py-3 space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="font-bold text-[#141413]">
                          {sp.companyName}{' '}
                          <span className="font-normal text-[#7A766E]">
                            ({sp.contactName} · {sp.contactEmail})
                          </span>
                        </div>
                        <select
                          value={sp.status}
                          onChange={(e) => updateSponsorStatus(sp.id, e.target.value as any)}
                          className="border border-[#E2DBD0] bg-[#FAF7F2] px-2 py-0.5 text-[11px]"
                        >
                          <option value="new">신규</option>
                          <option value="reviewing">검토중</option>
                          <option value="booked">확정</option>
                        </select>
                      </div>
                      <div className="text-[#0E6B4E] font-medium">
                        {sp.slotType} · {sp.budgetRange}
                      </div>
                      {sp.message && <p className="text-[#4A4945]">{sp.message}</p>}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Billing & Waitlist Events */}
          <div className="bg-white border border-[#E2DBD0] p-5">
            <h3 className="font-serif-editorial font-bold text-base mb-3">
              Pro 결제 · 프로모션 · 얼리버드 대기 이벤트 ({overview.billingEvents.length})
            </h3>
            {overview.billingEvents.length === 0 ? (
              <p className="text-xs text-[#7A766E] py-4">기록된 결제/대기 이벤트가 없습니다.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-xs border-collapse">
                  <thead>
                    <tr className="border-b border-[#141413] font-mono-data text-[#7A766E]">
                      <th className="py-2 text-left">이메일</th>
                      <th className="py-2 text-left">이벤트</th>
                      <th className="py-2 text-left">어댑터</th>
                      <th className="py-2 text-right">금액</th>
                      <th className="py-2 text-right">일시</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#E2DBD0]">
                    {overview.billingEvents.map((ev) => (
                      <tr key={ev.id}>
                        <td className="py-2 font-mono-data">{ev.email}</td>
                        <td className="py-2">{ev.eventType}</td>
                        <td className="py-2 font-mono-data text-[#4A4945]">{ev.provider}</td>
                        <td className="py-2 text-right font-mono-data">
                          ₩{(ev.amountKrw || 0).toLocaleString()}
                        </td>
                        <td className="py-2 text-right font-mono-data text-[#7A766E]">
                          {new Date(ev.createdAt).toLocaleString('ko-KR')}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
