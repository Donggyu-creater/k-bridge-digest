import React from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Lock,
  Sparkles,
  CheckCircle2,
  Database,
  FileText,
  Megaphone,
} from 'lucide-react';
import type { Opportunity } from '../types';
import { SubscribeBox } from '../components/SubscribeBox';
import { MrrSimulator } from '../components/MrrSimulator';

interface HomePageProps {
  opportunities: Opportunity[];
  isPro: boolean;
  onSelectOpportunity: (opp: Opportunity) => void;
  onNavigate: (route: string) => void;
  onOpenSponsor: () => void;
}

export function HomePage({
  opportunities,
  isPro,
  onSelectOpportunity,
  onNavigate,
  onOpenSponsor,
}: HomePageProps) {
  const featuredFree = opportunities.filter((o) => o.isFeaturedFree).slice(0, 3);
  const proPreview = opportunities.filter((o) => !o.isFeaturedFree).slice(0, 5);

  const avgScore = opportunities.length
    ? Math.round(
        opportunities.reduce((acc, o) => acc + o.opportunityScore, 0) / opportunities.length
      )
    : 90;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-12">
      {/* Front-Page Broadsheet Hero */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 border-b-2 border-[#141413] pb-10">
        {/* Main Editorial Column */}
        <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
          <div>
            <div className="inline-flex items-center gap-2 font-mono-data text-xs text-[#0E6B4E] font-bold tracking-wider uppercase mb-3">
              <span className="w-2 h-2 rounded-full bg-[#0E6B4E]" />
              GLOBAL $10K+ MRR → KOREA LOCALIZATION INTELLIGENCE
            </div>
            <h1 className="font-serif-editorial text-3xl sm:text-5xl font-bold text-[#141413] leading-[1.18] tracking-tight mb-4">
              해외에서 이미 월 $10K+ 검증된 마이크로 SaaS,
              <br />
              <span className="text-[#0E6B4E]">한국 경쟁 공백</span>만 매주 발굴합니다.
            </h1>
            <p className="text-base text-[#4A4945] leading-relaxed max-w-2xl">
              단순 해외 뉴스 번역이 아닙니다. Product Hunt·Hacker News·GitHub 상위 제품을{' '}
              <strong className="text-[#141413]">
                한국어 검색량 · 국내 경쟁 공백 · 토스페이먼츠/PG 결제 · 법령 규제 · 14일 실행 체크리스트
              </strong>
              까지 해부한 실행형 데이터 리포트와 DB를 매주 월요일 오전 보내드립니다.
            </p>
          </div>

          <div className="bg-white border border-[#141413] p-5 shadow-sm">
            <div className="font-mono-data text-[11px] font-bold text-[#C84B31] uppercase tracking-wider mb-2">
              FREE WEEKLY BRIEFING · 매주 월요일 07:00 KST
            </div>
            <SubscribeBox source="homepage_hero" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-2">
            {[
              { label: '검증 기회 DB', value: `${opportunities.length || 14}건+` },
              { label: '평균 기회 점수', value: `${avgScore}/100` },
              { label: '글로벌 검증 기준', value: '$10K+ MRR' },
              { label: '예상 MVP 기간', value: '주말 ~ 2주' },
            ].map((stat) => (
              <div key={stat.label} className="border-t border-[#E2DBD0] pt-2.5">
                <div className="font-mono-data text-lg font-bold text-[#141413]">{stat.value}</div>
                <div className="text-xs text-[#7A766E]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Column: Issue #1 Featured Deep Dive Card */}
        <div className="lg:col-span-5 bg-white border border-[#141413] p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-[#E2DBD0] pb-3 mb-4">
              <span className="font-mono-data text-xs font-bold text-[#C84B31]">
                창간 제1호 · 전문 무료 공개
              </span>
              <span className="font-mono-data text-[11px] text-[#7A766E]">2026.12.28</span>
            </div>

            <h2 className="font-serif-editorial text-xl font-bold text-[#141413] leading-snug mb-2">
              한국 고유 인프라(홈택스·스마트스토어·카톡) 갭을 파고드는 1인 SaaS TOP 3
            </h2>
            <p className="text-xs text-[#4A4945] leading-relaxed mb-4">
              GeekNews·Google Trends KR 실시간 시그널과 네이버 검색 수요를 대조해 이번 주 바로 착수할 수 있는 3개 기회를 완전 해부했습니다.
            </p>

            <div className="divide-y divide-[#E2DBD0] border-t border-b border-[#E2DBD0] mb-5">
              {featuredFree.map((opp, idx) => (
                <button
                  key={opp.id}
                  onClick={() => onSelectOpportunity(opp)}
                  className="w-full text-left py-3 hover:bg-[#FAF7F2] px-2 -mx-2 transition-colors flex items-start justify-between gap-3 cursor-pointer"
                >
                  <div>
                    <div className="font-mono-data text-[10px] text-[#0E6B4E] font-bold">
                      0{idx + 1} · {opp.category} · 글로벌 {opp.globalMrrLabel}
                    </div>
                    <div className="font-semibold text-sm text-[#141413] leading-snug mt-0.5">
                      {opp.name}
                    </div>
                  </div>
                  <div className="font-mono-data text-sm font-bold text-[#0E6B4E] shrink-0">
                    {opp.opportunityScore}점
                  </div>
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-2">
            <button
              onClick={() => onNavigate('/reports/issue-01')}
              className="flex-1 inline-flex items-center justify-center gap-1.5 bg-[#141413] hover:bg-[#0E6B4E] text-white text-xs font-semibold py-3 px-4 transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4" />
              제1호 리포트 전문 읽기
            </button>
            <button
              onClick={() => onNavigate('/database')}
              className="inline-flex items-center justify-center gap-1 border border-[#141413] hover:bg-[#F3EEE6] text-[#141413] text-xs font-semibold py-3 px-4 transition-colors cursor-pointer"
            >
              전체 DB
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Free Featured 3 Detailed Cards */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <div className="font-mono-data text-xs font-bold text-[#0E6B4E] uppercase tracking-wider mb-1">
              OPEN ACCESS SCORECARDS
            </div>
            <h2 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#141413]">
              비로그인 무료 공개 — 이번 주 대표 스코어카드 3선
            </h2>
          </div>
          <button
            onClick={() => onNavigate('/database')}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E6B4E] hover:underline cursor-pointer"
          >
            전체 {opportunities.length}건 데이터베이스 보기
            <ArrowUpRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {featuredFree.map((opp) => (
            <div
              key={opp.id}
              className="bg-white border border-[#E2DBD0] hover:border-[#141413] p-6 flex flex-col justify-between transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="font-mono-data text-[11px] px-2 py-0.5 bg-[#E6F4EF] text-[#0E6B4E] font-bold">
                    {opp.category} · FREE
                  </span>
                  <span className="font-mono-data text-lg font-bold text-[#0E6B4E]">
                    {opp.opportunityScore}
                    <span className="text-xs font-normal text-[#7A766E]">/100</span>
                  </span>
                </div>
                <h3 className="font-serif-editorial text-xl font-bold text-[#141413] leading-snug mb-2">
                  {opp.name}
                </h3>
                <p className="text-xs text-[#4A4945] leading-relaxed mb-4">{opp.oneLiner}</p>

                <div className="grid grid-cols-2 gap-2 bg-[#FAF7F2] border border-[#E2DBD0] p-3 text-xs mb-4">
                  <div>
                    <div className="text-[10px] text-[#7A766E]">글로벌 검증 매출</div>
                    <div className="font-mono-data font-bold text-[#141413]">
                      {opp.globalMrrLabel}
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#7A766E]">월 한국 검색량</div>
                    <div className="font-mono-data font-bold text-[#141413]">
                      {opp.krMonthlySearchVolume.toLocaleString()}회
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#7A766E]">국내 경쟁 강도</div>
                    <div className="font-semibold text-[#C84B31]">{opp.competitionLevel}</div>
                  </div>
                  <div>
                    <div className="text-[10px] text-[#7A766E]">예상 한국 월매출</div>
                    <div className="font-mono-data font-bold text-[#0E6B4E]">
                      ₩{Math.round(opp.estKrMrrMinKrw / 10000)}~
                      {Math.round(opp.estKrMrrMaxKrw / 10000)}만
                    </div>
                  </div>
                </div>
              </div>

              <button
                onClick={() => onSelectOpportunity(opp)}
                className="w-full inline-flex items-center justify-center gap-1.5 border border-[#141413] bg-[#FAF7F2] hover:bg-[#141413] hover:text-white text-[#141413] text-xs font-semibold py-2.5 transition-colors cursor-pointer"
              >
                상세 스코어카드 · 수익 시뮬레이터 열기
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Pro Archive Table Teaser */}
      <section className="bg-white border border-[#E2DBD0] p-6 sm:p-8 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 border-b border-[#E2DBD0] pb-4">
          <div>
            <div className="inline-flex items-center gap-1.5 font-mono-data text-xs font-bold text-[#C84B31] uppercase mb-1">
              <Database className="w-3.5 h-3.5" />
              PRO OPPORTUNITY ARCHIVE
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold text-[#141413]">
              Pro 멤버십 전체 검증 아카이브 미리보기
            </h2>
          </div>
          {!isPro && (
            <button
              onClick={() => onNavigate('/pricing')}
              className="bg-[#0E6B4E] hover:bg-[#0A523B] text-white text-xs font-semibold px-4 py-2.5 cursor-pointer"
            >
              전체 DB 잠금 해제 (₩19,000/월)
            </button>
          )}
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="border-b border-[#141413] font-mono-data text-[11px] text-[#7A766E] uppercase">
                <th className="py-2.5 text-left">기회 아이템</th>
                <th className="py-2.5 text-right">점수</th>
                <th className="py-2.5 text-right">글로벌 MRR</th>
                <th className="py-2.5 text-right">한국 검색량</th>
                <th className="py-2.5 text-center">국내 경쟁</th>
                <th className="py-2.5 text-right">예상 한국 월매출</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2DBD0]">
              {proPreview.map((opp) => (
                <tr
                  key={opp.id}
                  onClick={() => onSelectOpportunity(opp)}
                  className="hover:bg-[#FAF7F2] cursor-pointer"
                >
                  <td className="py-3 pr-4">
                    <div className="flex items-center gap-2">
                      {!isPro && <Lock className="w-3.5 h-3.5 text-[#C84B31] shrink-0" />}
                      <span className="font-semibold text-[#141413] hover:text-[#0E6B4E]">
                        {opp.name}
                      </span>
                    </div>
                    <div className="text-xs text-[#7A766E] mt-0.5">
                      {opp.category} · 레퍼런스: {opp.globalReference}
                    </div>
                  </td>
                  <td className="py-3 text-right font-mono-data font-bold text-[#0E6B4E]">
                    {opp.opportunityScore}
                  </td>
                  <td className="py-3 text-right font-mono-data">{opp.globalMrrLabel}</td>
                  <td className="py-3 text-right font-mono-data">
                    {opp.krMonthlySearchVolume.toLocaleString()}
                  </td>
                  <td className="py-3 text-center">
                    <span className="text-xs px-2 py-0.5 bg-[#F3EEE6] font-medium">
                      {opp.competitionLevel}
                    </span>
                  </td>
                  <td className="py-3 text-right font-mono-data font-semibold">
                    ₩{Math.round(opp.estKrMrrMinKrw / 10000)}~
                    {Math.round(opp.estKrMrrMaxKrw / 10000)}만
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex justify-center pt-2">
          <button
            onClick={() => onNavigate('/database')}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#141413] border border-[#141413] px-5 py-2.5 hover:bg-[#141413] hover:text-white transition-colors cursor-pointer"
          >
            전체 {opportunities.length}건 필터링 · 비교 · CSV 다운로드 보기
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </section>

      {/* Interactive Simulator + Why K-Bridge Section */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <MrrSimulator
            initialPriceKrw={29000}
            initialUsers={180}
            globalMrrUsd={48000}
            productName="한국 현지화 마이크로 SaaS 시나리오"
          />
        </div>
        <div className="lg:col-span-5 bg-white border border-[#E2DBD0] p-6 space-y-5">
          <div className="inline-flex items-center gap-1.5 font-mono-data text-xs font-bold text-[#0E6B4E]">
            <Sparkles className="w-3.5 h-3.5" />
            WHY K-BRIDGE DIGEST
          </div>
          <h3 className="font-serif-editorial text-2xl font-bold text-[#141413] leading-snug">
            단순 번역 뉴스레터가 아닌, 실행까지 연결되는 데이터셋
          </h3>
          <ul className="space-y-3 text-sm text-[#4A4945]">
            {[
              '글로벌 월 $10K+ 검증 모델만 엄선해 PMF 불확실성을 제거',
              '네이버·구글 KR 월간 검색량과 국내 경쟁사 빈틈을 정량화',
              '토스페이먼츠·전자세금계산서·개인정보보호법 등 한국 실무 체크포인트 제공',
              '14일 실행 체크리스트와 진행률 저장으로 읽고 끝나는 리포트를 방지',
            ].map((item) => (
              <li key={item} className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#0E6B4E] shrink-0 mt-0.5" />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="border-t border-[#E2DBD0] pt-4 flex items-center justify-between gap-3">
            <div className="text-xs text-[#7A766E]">
              <strong className="text-[#141413] block">B2B 테크 스폰서십</strong>
              개발자·1인 창업자 타겟 제품 홍보
            </div>
            <button
              onClick={onOpenSponsor}
              className="inline-flex items-center gap-1.5 text-xs font-semibold border border-[#141413] px-3.5 py-2 hover:bg-[#141413] hover:text-white transition-colors cursor-pointer"
            >
              <Megaphone className="w-3.5 h-3.5" />
              스폰서 문의
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
