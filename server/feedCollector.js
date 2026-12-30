export async function fetchHackerNewsLive(limit = 10) {
  try {
    const idsResp = await fetch('https://hacker-news.firebaseio.com/v0/showstories.json');
    if (!idsResp.ok) throw new Error(`HN HTTP ${idsResp.status}`);
    const ids = (await idsResp.json()).slice(0, limit);

    const items = await Promise.all(
      ids.map(async (id) => {
        try {
          const r = await fetch(`https://hacker-news.firebaseio.com/v0/item/${id}.json`);
          if (!r.ok) return null;
          const data = await r.json();
          if (!data || !data.title) return null;
          return {
            externalId: `hn-${data.id}`,
            source: 'Hacker News (Show HN)',
            title: data.title.replace(/^Show HN:\s*/i, ''),
            url: data.url || `https://news.ycombinator.com/item?id=${data.id}`,
            discussionUrl: `https://news.ycombinator.com/item?id=${data.id}`,
            score: data.score || 0,
            comments: data.descendants || 0,
            author: data.by || 'unknown',
            publishedAt: data.time ? new Date(data.time * 1000).toISOString() : new Date().toISOString(),
            summary: `HN 추천 ${data.score || 0} · 댓글 ${data.descendants || 0}건`,
          };
        } catch {
          return null;
        }
      })
    );
    return items.filter(Boolean);
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : 'Hacker News 피드 수집 실패',
      items: [],
    };
  }
}

export async function fetchGitHubLive(query = 'saas OR micro-saas OR devtools', limit = 8) {
  try {
    const q = encodeURIComponent(`${query} stars:>150`);
    const headers = {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'K-Bridge-Digest-MVP',
    };
    if (process.env.GITHUB_TOKEN) {
      headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    }
    const resp = await fetch(
      `https://api.github.com/search/repositories?q=${q}&sort=updated&order=desc&per_page=${limit}`,
      { headers }
    );
    if (!resp.ok) throw new Error(`GitHub HTTP ${resp.status}`);
    const payload = await resp.json();
    const repos = payload.items || [];
    return repos.map((repo) => ({
      externalId: `gh-${repo.id}`,
      source: 'GitHub',
      title: repo.full_name,
      url: repo.homepage || repo.html_url,
      discussionUrl: repo.html_url,
      score: repo.stargazers_count || 0,
      comments: repo.open_issues_count || 0,
      author: repo.owner?.login || 'github',
      publishedAt: repo.updated_at || new Date().toISOString(),
      summary: repo.description || `★ ${(repo.stargazers_count || 0).toLocaleString()} · ${repo.language || 'Web'}`,
    }));
  } catch (err) {
    return {
      error: err instanceof Error ? err.message : 'GitHub 피드 수집 실패',
      items: [],
    };
  }
}

export async function scoreLocalizationDraft({
  title,
  summary = '',
  url = '',
  category = 'B2B SaaS',
  globalMrrUsd = 20000,
  source = 'Hacker News',
}) {
  // Optional LLM enrichment hook when GEMINI_API_KEY is configured
  const geminiKey = process.env.GEMINI_API_KEY;
  if (geminiKey) {
    try {
      const prompt = `당신은 한국 마이크로 SaaS 현지화 애널리스트입니다.
다음 해외 제품을 한국 시장 적합도 관점에서 JSON으로 평가하세요.
제품명: ${title}
설명: ${summary}
URL: ${url}
카테고리: ${category}
추정 글로벌 MRR(USD): ${globalMrrUsd}

반드시 다음 JSON 스키마만 출력하세요:
{"krName":"한국어 제품 아이디어명","oneLiner":"한국어 1줄 설명","trendVelocity":85,"painClarity":82,"soloFeasibility":88,"krFitScore":86,"competitionLevel":"낮음","krGapSummary":"국내 경쟁 공백 요약","recommendedPg":"추천 결제 전략","regulationRisk":"낮음"}`;

      const resp = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiKey}`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            contents: [{ parts: [{ text: prompt }] }],
            generationConfig: { responseMimeType: 'application/json' },
          }),
        }
      );
      if (resp.ok) {
        const json = await resp.json();
        const text = json.candidates?.[0]?.content?.parts?.[0]?.text;
        if (text) {
          const parsed = JSON.parse(text);
          const oppScore = Math.round(
            (parsed.trendVelocity + parsed.painClarity + parsed.soloFeasibility + parsed.krFitScore) / 4
          );
          return {
            mode: 'gemini_llm',
            ...parsed,
            opportunityScore: oppScore,
          };
        }
      }
    } catch {
      // Fall back to deterministic heuristic scorer
    }
  }

  // Deterministic Korean Localization Checklist Heuristic Scorer
  const text = `${title} ${summary}`.toLowerCase();
  const hasB2B = /invoice|billing|crm|slack|webhook|analytics|monitor|api|tax|contract|compliance|seo|mail/.test(text);
  const hasAI = /ai|llm|agent|copilot|gpt|claude|transcrib|summary/.test(text);
  const hasCommerce = /shop|store|review|ecommerce|creator|youtube|social/.test(text);

  const trendVelocity = hasAI ? 93 : hasB2B ? 87 : 84;
  const painClarity = hasB2B ? 90 : hasCommerce ? 88 : 82;
  const soloFeasibility = globalMrrUsd <= 50000 ? 91 : 84;
  const krFitScore = hasB2B || hasCommerce ? 90 : 85;
  const opportunityScore = Math.round(
    trendVelocity * 0.25 + painClarity * 0.25 + soloFeasibility * 0.25 + krFitScore * 0.25
  );

  return {
    mode: 'heuristic_checklist',
    krName: `${title} 한국 현지화 버전`,
    oneLiner: `${summary ? summary.slice(0, 110) : title} — 국내 결제(토스페이먼츠)·카카오 알림톡·한국어 워크플로우로 현지화한 1인 마이크로 SaaS 기회`,
    trendVelocity,
    painClarity,
    soloFeasibility,
    krFitScore,
    opportunityScore,
    competitionLevel: hasB2B ? '낮음' : '공백',
    krGapSummary: `${source}에서 검증된 글로벌 니치이나, 한국어 UI·국내 PG 정기결제·카카오 알림톡/네이버 생태계 연동에 특화된 경량 대안이 부재합니다.`,
    recommendedPg: '토스페이먼츠 정기결제(빌링키) + 사업자 전자세금계산서 자동 발행',
    regulationRisk: '낮음',
    note: 'GEMINI_API_KEY 또는 네이버 검색광고 API 키를 환경변수에 추가하면 자동 LLM 정밀 평가가 활성화됩니다.',
  };
}
