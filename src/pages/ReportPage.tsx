import React, { useEffect, useState } from 'react';
import {
  Share2,
  Check,
  Clock,
  ArrowUpRight,
  Lock,
  Sparkles,
  FileText,
  Copy,
} from 'lucide-react';
import { apiFetch } from '../lib/api';
import type { Opportunity, Report } from '../types';
import { SubscribeBox } from '../components/SubscribeBox';
import { MrrSimulator } from '../components/MrrSimulator';

interface ReportPageProps {
  initialSlug?: string;
  onSelectOpportunity: (opp: Opportunity) => void;
  onOpenPricing: () => void;
}

export function ReportPage({
  initialSlug = 'issue-01',
  onSelectOpportunity,
  onOpenPricing,
}: ReportPageProps) {
  const [reports, setReports] = useState<Report[]>([]);
  const [activeSlug, setActiveSlug] = useState(initialSlug);
  const [report, setReport] = useState<Report | null>(null);
  const [featuredOpps, setFeaturedOpps] = useState<Opportunity[]>([]);
  const [lockedReport, setLockedReport] = useState<Report | null>(null);
  const [loading, setLoading] = useState(true);
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  useEffect(() => {
    apiFetch<{ items: Report[] }>('/api/reports')
      .then((res) => setReports(res.items || []))
      .catch(console.error);
  }, []);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setLockedReport(null);
    apiFetch<{ report: Report; featuredOpportunities: Opportunity[] }>(
      `/api/reports/${activeSlug}`
    )
      .then((res) => {
        if (!active) return;
        setReport(res.report);
        setFeaturedOpps(res.featuredOpportunities || []);
      })
      .catch((err) => {
        if (!active) return;
        const found = reports.find((r) => r.slug === activeSlug) || null;
        if (found) setLockedReport(found);
        else console.error(err);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [activeSlug, reports]);

  const copyUrl = () => {
    const url = `${window.location.origin}/reports/${activeSlug}`;
    navigator.clipboard?.writeText(url);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const copyShareCopy = () => {
    const text = `${report?.shareSummary || report?.title}\n${window.location.origin}/reports/${activeSlug}`;
    navigator.clipboard?.writeText(text);
    setCopiedSummary(true);
    setTimeout(() => setCopiedSummary(false), 2000);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8">
      {/* Issue Switcher Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-[#E2DBD0] mb-8">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="font-mono-data text-xs uppercase tracking-wider text-[#7A766E] mr-1">
            발행 아카이브:
          </span>
          {reports.map((r) => (
            <button
              key={r.slug}
              onClick={() => {
                setActiveSlug(r.slug);
                window.history.replaceState({}, '', `/reports/${r.slug}`);
              }}
              className={`inline-flex items-center gap-1.5 text-xs px-3 py-1.5 border transition-colors cursor-pointer ${
                activeSlug === r.slug
                  ? 'bg-[#141413] text-white border-[#141413] font-semibold'
                  : 'bg-white text-[#4A4945] border-[#E2DBD0] hover:border-[#141413]'
              }`}
            >
              {!r.isFreePublic && r.locked && <Lock className="w-3 h-3 text-[#C84B31]" />}
              제{r.issueNumber}호 ({r.publishedDate})
              {r.isFreePublic && (
                <span className="font-mono-data text-[10px] text-[#0E6B4E] bg-[#E6F4EF] px-1">
                  무료 전문
                </span>
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={copyUrl}
            className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 bg-white border border-[#E2DBD0] hover:border-[#141413] text-[#141413] cursor-pointer"
          >
            {copiedLink ? <Check className="w-3.5 h-3.5 text-[#0E6B4E]" /> : <Share2 className="w-3.5 h-3.5" />}
            {copiedLink ? 'URL 복사됨' : '리포트 링크 복사'}
          </button>
          {report && (
            <button
              onClick={copyShareCopy}
              className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 bg-[#F3EEE6] border border-[#E2DBD0] hover:border-[#141413] text-[#141413] cursor-pointer"
            >
              {copiedSummary ? <Check className="w-3.5 h-3.5 text-[#0E6B4E]" /> : <Copy className="w-3.5 h-3.5" />}
              {copiedSummary ? '공유 요약 복사됨' : 'GeekNews·링크드인 공유문 복사'}
            </button>
          )}
        </div>
      </div>

      {loading ? (
        <div className="py-20 text-center text-sm text-[#7A766E] font-mono-data">
          주간 심층 리포트를 불러오는 중...
        </div>
      ) : lockedReport ? (
        <div className="bg-white border-2 border-[#141413] p-10 text-center max-w-2xl mx-auto my-8">
          <div className="inline-flex items-center gap-1.5 font-mono-data text-xs px-3 py-1 bg-[#FBECE8] text-[#C84B31] font-semibold mb-4">
            <Lock className="w-3.5 h-3.5" />
            PRO 아카이브 리포트
          </div>
          <h1 className="font-serif-editorial text-2xl font-bold text-[#141413] mb-3">
            {lockedReport.title}
          </h1>
          <p className="text-sm text-[#4A4945] mb-6 leading-relaxed">{lockedReport.subtitle}</p>
          <button
            onClick={onOpenPricing}
            className="bg-[#0E6B4E] hover:bg-[#0A523B] text-white text-sm font-semibold px-6 py-3 cursor-pointer"
          >
            Pro 멤버십으로 지난 모든 심층 리포트 열람하기
          </button>
        </div>
      ) : report ? (
        <article className="space-y-10">
          {/* Editorial Article Masthead */}
          <header className="border-b-2 border-[#141413] pb-8">
            <div className="flex flex-wrap items-center gap-3 font-mono-data text-xs text-[#7A766E] mb-3">
              <span className="text-[#0E6B4E] font-bold">
                K-BRIDGE WEEKLY DEEP DIVE · ISSUE #{String(report.issueNumber).padStart(2, '0')}
              </span>
              <span>·</span>
              <span>발행일 {report.publishedDate}</span>
              <span>·</span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3.5 h-3.5" />
                읽는 시간 약 {report.readTimeMinutes}분
              </span>
              {report.isFreePublic && (
                <span className="px-2 py-0.5 bg-[#E6F4EF] text-[#0E6B4E] font-semibold">
                  비로그인 전문 무료 공개
                </span>
              )}
            </div>
            <h1 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#141413] leading-tight tracking-tight mb-4">
              {report.title}
            </h1>
            <p className="text-base sm:text-lg text-[#4A4945] leading-relaxed">{report.subtitle}</p>
          </header>

          {/* Editor's Letter */}
          <section className="bg-white border border-[#E2DBD0] p-6 sm:p-8">
            <div className="font-mono-data text-[11px] uppercase tracking-widest text-[#C84B31] font-bold mb-2">
              EDITOR&apos;S THESIS
            </div>
            <p className="font-serif-editorial text-lg text-[#141413] leading-relaxed">
              &ldquo;{report.editorNote}&rdquo;
            </p>
            {report.keyTakeaways && report.keyTakeaways.length > 0 && (
              <div className="mt-6 pt-5 border-t border-[#E2DBD0]">
                <div className="text-xs font-bold text-[#141413] mb-2.5">이번 호 핵심 3줄 요약</div>
                <ul className="space-y-2">
                  {report.keyTakeaways.map((item, i) => (
                    <li key={i} className="flex items-start gap-2.5 text-sm text-[#4A4945] leading-relaxed">
                      <span className="font-mono-data text-xs font-bold text-[#0E6B4E] mt-0.5">
                        0{i + 1}
                      </span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </section>

          {/* Market Signals */}
          {report.marketSignals && report.marketSignals.length > 0 && (
            <section>
              <div className="flex items-center gap-2 mb-4">
                <Sparkles className="w-4 h-4 text-[#C84B31]" />
                <h2 className="font-serif-editorial text-2xl font-bold text-[#141413]">
                  1. 이번 주 실시간 한국·글로벌 시그널
                </h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {report.marketSignals.map((sig, i) => (
                  <div key={i} className="bg-white border border-[#E2DBD0] p-4 flex flex-col justify-between">
                    <div>
                      <span className="inline-block font-mono-data text-[10px] px-2 py-0.5 bg-[#F3EEE6] text-[#141413] font-semibold mb-2">
                        {sig.channel}
                      </span>
                      <h3 className="font-semibold text-sm text-[#141413] leading-snug mb-2">
                        {sig.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[#4A4945] leading-relaxed border-t border-[#E2DBD0] pt-2.5 mt-2">
                      {sig.takeaway}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Top 3 Deep Dive Opportunities */}
          <section className="space-y-6">
            <div className="flex items-center gap-2">
              <FileText className="w-4 h-4 text-[#0E6B4E]" />
              <h2 className="font-serif-editorial text-2xl font-bold text-[#141413]">
                2. 이번 주 TOP 3 한국 현지화 기회 스코어카드
              </h2>
            </div>

            {featuredOpps.map((opp, idx) => (
              <div
                key={opp.id}
                className="bg-white border border-[#141413] p-6 sm:p-7 space-y-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#E2DBD0] pb-4">
                  <div>
                    <div className="flex items-center gap-2 font-mono-data text-xs mb-1.5">
                      <span className="text-[#0E6B4E] font-bold">PICK 0{idx + 1}</span>
                      <span>·</span>
                      <span className="text-[#7A766E]">{opp.category}</span>
                      <span>·</span>
                      <span className="text-[#C84B31] font-semibold">경쟁 {opp.competitionLevel}</span>
                    </div>
                    <h3 className="font-serif-editorial text-xl sm:text-2xl font-bold text-[#141413]">
                      {opp.name}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="font-mono-data text-2xl font-bold text-[#0E6B4E]">
                      {opp.opportunityScore}/100
                    </div>
                    <div className="font-mono-data text-xs text-[#7A766E]">
                      글로벌 {opp.globalMrrLabel} ({opp.globalReference})
                    </div>
                  </div>
                </div>

                <p className="text-sm text-[#4A4945] leading-relaxed">{opp.oneLiner}</p>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 bg-[#FAF7F2] border border-[#E2DBD0] p-4 text-xs">
                  <div>
                    <div className="text-[#7A766E] mb-1">한국어 월간 검색 수요</div>
                    <div className="font-mono-data text-base font-bold text-[#141413]">
                      {opp.krMonthlySearchVolume.toLocaleString('ko-KR')}회/월
                    </div>
                    <div className="text-[#4A4945] mt-0.5">
                      {opp.krKeywords?.[0]?.keyword || '핵심 롱테일 키워드 다수'}
                    </div>
                  </div>
                  <div className="md:border-l md:border-[#E2DBD0] md:pl-4">
                    <div className="text-[#7A766E] mb-1">예상 한국 월매출 (MRR)</div>
                    <div className="font-mono-data text-base font-bold text-[#0E6B4E]">
                      ₩{Math.round(opp.estKrMrrMinKrw / 10000).toLocaleString()}만 ~ ₩
                      {Math.round(opp.estKrMrrMaxKrw / 10000).toLocaleString()}만
                    </div>
                    <div className="text-[#4A4945] mt-0.5">{opp.monetizationModel}</div>
                  </div>
                  <div className="md:border-l md:border-[#E2DBD0] md:pl-4">
                    <div className="text-[#7A766E] mb-1">국내 결제 · 규제 요약</div>
                    <div className="font-semibold text-[#141413]">
                      {opp.krPaymentStrategy?.recommendedPg || '토스페이먼츠 정기결제'}
                    </div>
                    <div className="text-[#C84B31] mt-0.5">
                      규제 리스크: {opp.krRegulationCheck?.riskLevel || '낮음'}
                    </div>
                  </div>
                </div>

                {opp.krCompetitionGap && (
                  <div className="text-sm text-[#4A4945] leading-relaxed">
                    <strong className="text-[#141413]">국내 경쟁 공백:</strong>{' '}
                    {opp.krCompetitionGap.gapSummary}{' '}
                    <span className="text-[#0E6B4E] font-medium">
                      → {opp.krCompetitionGap.unfairAdvantage}
                    </span>
                  </div>
                )}

                <div className="flex justify-end">
                  <button
                    onClick={() => onSelectOpportunity(opp)}
                    className="inline-flex items-center gap-1.5 bg-[#141413] hover:bg-[#0E6B4E] text-white text-xs font-semibold px-4 py-2.5 transition-colors cursor-pointer"
                  >
                    전체 스코어카드 · 키워드 표 · 14일 체크리스트 열기
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </section>

          {/* Interactive MRR Calculator embedded inside Issue #1 */}
          {featuredOpps[0] && (
            <section>
              <h2 className="font-serif-editorial text-2xl font-bold text-[#141413] mb-4">
                3. 직접 계산해 보는 한국 현지화 1인 수익 시뮬레이션
              </h2>
              <MrrSimulator
                initialPriceKrw={featuredOpps[0].defaultPriceKrw}
                initialUsers={featuredOpps[0].defaultTargetUsers}
                globalMrrUsd={featuredOpps[0].globalMrrUsd}
                productName={featuredOpps[0].name}
              />
            </section>
          )}

          {/* 14-Day Playbook */}
          {report.launchPlaybook && report.launchPlaybook.length > 0 && (
            <section className="bg-white border border-[#E2DBD0] p-6 sm:p-8">
              <h2 className="font-serif-editorial text-2xl font-bold text-[#141413] mb-5">
                4. 2주 MVP 실행 플레이북
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {report.launchPlaybook.map((step) => (
                  <div key={step.step} className="border-t-2 border-[#141413] pt-3">
                    <div className="font-mono-data text-xs font-bold text-[#0E6B4E] mb-1">
                      {step.step}
                    </div>
                    <h3 className="font-bold text-sm text-[#141413] mb-1.5">{step.title}</h3>
                    <p className="text-xs text-[#4A4945] leading-relaxed">{step.detail}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Bottom Subscribe Box */}
          <section className="bg-[#141413] text-[#FAF7F2] p-7 sm:p-9">
            <div className="font-mono-data text-xs uppercase tracking-widest text-[#5EEAD4] mb-2">
              FREE MONDAY BRIEFING
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold mb-2">
              다음 주 월요일 오전 7시, 새로운 TOP 3 현지화 기회를 받아보세요
            </h2>
            <p className="text-sm text-[#D8D1C4] mb-5">
              영어 커뮤니티와 한국 검색 수요를 매일 대조할 필요 없이, 검증된 데이터와 실행 체크리스트만 매주 보내드립니다.
            </p>
            <SubscribeBox source={`report_${report.slug}`} dark />
          </section>
        </article>
      ) : null}
    </div>
  );
}
