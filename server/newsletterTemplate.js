function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function formatKrwRange(minKrw, maxKrw) {
  const minMan = Math.round((minKrw || 0) / 10000);
  const maxMan = Math.round((maxKrw || 0) / 10000);
  return `₩${minMan.toLocaleString('ko-KR')}만 ~ ₩${maxMan.toLocaleString('ko-KR')}만 / 월`;
}

export function buildWeeklyNewsletterHtml({
  subject,
  editionLabel = 'VOL. 01 · 주간 브리핑',
  introNote = '',
  opportunities = [],
  baseUrl = '',
}) {
  const dateStr = new Date().toLocaleDateString('ko-KR', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    weekday: 'short',
  });

  const cardsHtml = opportunities
    .map(
      (opp, idx) => `
      <tr>
        <td style="padding: 20px 0; border-bottom: 1px solid #E2DBD0;">
          <div style="font-family: 'JetBrains Mono', monospace; font-size: 11px; letter-spacing: 0.08em; color: #0E6B4E; text-transform: uppercase; margin-bottom: 6px;">
            PICK 0${idx + 1} · ${escapeHtml(opp.category)} · 기회 점수 ${opp.opportunityScore}/100
          </div>
          <h2 style="margin: 0 0 8px 0; font-family: Georgia, 'Noto Serif KR', serif; font-size: 20px; line-height: 1.35; color: #141413;">
            ${escapeHtml(opp.name)}
          </h2>
          <p style="margin: 0 0 12px 0; font-size: 14px; line-height: 1.65; color: #4A4945;">
            ${escapeHtml(opp.oneLiner)}
          </p>
          <table width="100%" cellpadding="0" cellspacing="0" style="background: #F3EEE6; border-radius: 6px; padding: 12px 14px; margin-bottom: 12px;">
            <tr>
              <td style="font-size: 12px; color: #4A4945; padding: 2px 0;">
                <strong style="color: #141413;">글로벌 검증:</strong> ${escapeHtml(opp.globalReference)} (${escapeHtml(opp.globalMrrLabel)})
              </td>
              <td style="font-size: 12px; color: #4A4945; padding: 2px 0; text-align: right;">
                <strong style="color: #0E6B4E;">예상 한국 MRR:</strong> ${formatKrwRange(opp.estKrMrrMinKrw, opp.estKrMrrMaxKrw)}
              </td>
            </tr>
            <tr>
              <td style="font-size: 12px; color: #4A4945; padding: 4px 0 0 0;">
                <strong style="color: #141413;">월간 한국 검색량:</strong> ${(opp.krMonthlySearchVolume || 0).toLocaleString('ko-KR')}회
              </td>
              <td style="font-size: 12px; color: #4A4945; padding: 4px 0 0 0; text-align: right;">
                <strong style="color: #C84B31;">국내 경쟁 강도:</strong> ${escapeHtml(opp.competitionLevel)} · ${escapeHtml(opp.buildTime)}
              </td>
            </tr>
          </table>
          ${
            baseUrl
              ? `<a href="${escapeHtml(baseUrl)}/database?opp=${encodeURIComponent(opp.id)}" style="display: inline-block; font-size: 13px; font-weight: 600; color: #0E6B4E; text-decoration: none;">스코어카드 & 14일 체크리스트 보기 →</a>`
              : ''
          }
        </td>
      </tr>`
    )
    .join('');

  return `<!DOCTYPE html>
<html lang="ko">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${escapeHtml(subject)}</title>
</head>
<body style="margin: 0; padding: 0; background-color: #FAF7F2; font-family: -apple-system, BlinkMacSystemFont, 'Noto Sans KR', sans-serif; color: #141413;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background-color: #FAF7F2; padding: 32px 16px;">
    <tr>
      <td align="center">
        <table width="620" cellpadding="0" cellspacing="0" style="max-width: 620px; width: 100%; background: #FFFFFF; border: 1px solid #E2DBD0; padding: 32px;">
          <tr>
            <td style="border-bottom: 2px solid #141413; padding-bottom: 16px;">
              <div style="font-family: monospace; font-size: 11px; color: #7A766E; letter-spacing: 0.08em;">
                ${escapeHtml(editionLabel)} · ${escapeHtml(dateStr)}
              </div>
              <h1 style="margin: 6px 0 4px 0; font-family: Georgia, serif; font-size: 28px; color: #141413; letter-spacing: -0.02em;">
                K-Bridge Digest
              </h1>
              <div style="font-size: 13px; color: #4A4945;">
                글로벌 월 $10K+ 검증 마이크로 SaaS의 한국 현지화 기회 데이터 리포트
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding: 20px 0 10px 0;">
              <h2 style="margin: 0 0 10px 0; font-size: 18px; color: #141413;">${escapeHtml(subject)}</h2>
              <p style="margin: 0; font-size: 14px; line-height: 1.7; color: #4A4945;">
                ${escapeHtml(
                  introNote ||
                    '이번 주 글로벌 Product Hunt·Hacker News·GitHub 시그널과 한국 검색 수요를 대조해, 1인 개발자가 2주 안에 실행할 수 있는 핵심 현지화 기회 3건을 엄선했습니다.'
                )}
              </p>
            </td>
          </tr>
          ${cardsHtml}
          <tr>
            <td style="padding-top: 24px; text-align: center;">
              <div style="background: #141413; color: #FAF7F2; padding: 20px; border-radius: 6px;">
                <div style="font-size: 12px; color: #C9BFA9; letter-spacing: 0.06em; margin-bottom: 6px;">PRO DB MEMBERSHIP · ₩19,000/월</div>
                <div style="font-size: 16px; font-weight: 700; margin-bottom: 8px;">전체 검증 기회 DB · 한국 검색량 시트 · 14일 실행 체크리스트</div>
                <div style="font-size: 13px; color: #D8D1C4; margin-bottom: 14px;">단순 번역을 넘어 국내 결제(PG)·법령 규제·예상 수익 계산기까지 바로 실행하세요.</div>
                ${
                  baseUrl
                    ? `<a href="${escapeHtml(baseUrl)}/pricing" style="display: inline-block; background: #0E6B4E; color: #FFFFFF; padding: 10px 20px; border-radius: 4px; text-decoration: none; font-size: 13px; font-weight: 600;">Pro DB 멤버십 살펴보기</a>`
                    : ''
                }
              </div>
            </td>
          </tr>
          <tr>
            <td style="padding-top: 20px; font-size: 11px; color: #7A766E; text-align: center;">
              K-Bridge Digest · 매주 월요일 오전 발행 · B2B 테크 스폰서십 문의는 웹에서 신청하실 수 있습니다.
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function dispatchNewsletterViaResend({ recipients, subject, html }) {
  const apiKey = process.env.RESEND_API_KEY;
  const fromEmail = process.env.RESEND_FROM_EMAIL || 'K-Bridge Digest <digest@kbridgedigest.kr>';

  if (!apiKey) {
    return {
      deliveryMode: 'preview_log',
      sentCount: 0,
      note: 'RESEND_API_KEY 환경변수가 미설정되어 미리보기/로그 모드로 기록되었습니다. 키를 추가하면 즉시 실발송됩니다.',
    };
  }

  let sentCount = 0;
  const errors = [];
  // Send in small batches (Resend supports batch or individual sends)
  for (const to of recipients) {
    try {
      const resp = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${apiKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [to],
          subject,
          html,
        }),
      });
      if (resp.ok) {
        sentCount += 1;
      } else {
        const text = await resp.text();
        errors.push(`${to}: ${resp.status} ${text.slice(0, 120)}`);
      }
    } catch (err) {
      errors.push(`${to}: ${err instanceof Error ? err.message : String(err)}`);
    }
  }

  return {
    deliveryMode: 'resend_live',
    sentCount,
    errors,
    note: errors.length
      ? `${sentCount}/${recipients.length}건 발송 완료 (일부 오류 ${errors.length}건)`
      : `${sentCount}명에게 Resend 실시간 발송 완료`,
  };
}
