import React, { useState, useEffect } from 'react';
import {
  X,
  Bookmark,
  ExternalLink,
  Lock,
  CheckSquare,
  Square,
  ShieldAlert,
  CreditCard,
  Search,
  Target,
  Sparkles,
  Save,
  Check,
} from 'lucide-react';
import type { Opportunity } from '../types';
import { useAuth } from '../context/AuthContext';
import { MrrSimulator } from './MrrSimulator';

interface ScorecardDrawerProps {
  opportunity: Opportunity;
  onClose: () => void;
  onOpenPricing: () => void;
}

export function ScorecardDrawer({
  opportunity,
  onClose,
  onOpenPricing,
}: ScorecardDrawerProps) {
  const { user, isPro, plansByOppId, toggleBookmark, toggleChecklistTask, savePlanNotes } = useAuth();
  const plan = plansByOppId[opportunity.id];
  const [notes, setNotes] = useState(plan?.notes || '');
  const [savingNotes, setSavingNotes] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    setNotes(plan?.notes || '');
  }, [plan?.notes, opportunity.id]);

  const isLocked = Boolean(opportunity.locked && !opportunity.isFeaturedFree && !isPro);
  const canUseChecklist = Boolean(isPro);
  const completedSet = new Set(plan?.completedTaskIds || []);
  const tasks = opportunity.checklist14d || [];
  const completionPct = tasks.length
    ? Math.round((tasks.filter((t) => completedSet.has(t.id)).length / tasks.length) * 100)
    : 0;

  const handleSaveNotes = async () => {
    setSavingNotes(true);
    try {
      await savePlanNotes(opportunity, notes);
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 2000);
    } finally {
      setSavingNotes(false);
    }
  };

  const formatMan = (minKrw: number, maxKrw: number) =>
    `₩${Math.round(minKrw / 10000).toLocaleString()}만 ~ ₩${Math.round(maxKrw / 10000).toLocaleString()}만`;

  return (
    <div className="fixed inset-0 z-50 bg-[#141413]/55 backdrop-blur-[2px] flex justify-end">
      <div className="bg-[#FAF7F2] w-full max-w-3xl h-full overflow-y-auto border-l border-[#141413] shadow-2xl flex flex-col">
        {/* Sticky Editorial Header */}
        <div className="sticky top-0 z-10 bg-white border-b border-[#E2DBD0] px-6 py-4 flex items-start justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 mb-1.5">
              <span className="font-mono-data text-[11px] px-2 py-0.5 bg-[#F3EEE6] text-[#141413] font-medium">
                {opportunity.category}
              </span>
              {opportunity.isFeaturedFree ? (
                <span className="font-mono-data text-[11px] px-2 py-0.5 bg-[#E6F4EF] text-[#0E6B4E] font-semibold">
                  FREE 대표 스코어카드
                </span>
              ) : (
                <span className="font-mono-data text-[11px] px-2 py-0.5 bg-[#FBECE8] text-[#C84B31] font-semibold">
                  PRO DB
                </span>
              )}
              <span className="font-mono-data text-[11px] text-[#7A766E]">
                출처: {opportunity.sourceChannel}
              </span>
            </div>
            <h2 className="font-serif-editorial text-xl md:text-2xl font-bold text-[#141413] leading-snug">
              {opportunity.name}
            </h2>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <button
              onClick={() => toggleBookmark(opportunity)}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold border transition-colors cursor-pointer ${
                plan?.bookmarked
                  ? 'bg-[#141413] text-white border-[#141413]'
                  : 'bg-white text-[#141413] border-[#E2DBD0] hover:border-[#141413]'
              }`}
              title="내 실행 워크스페이스에 북마크"
            >
              <Bookmark className={`w-3.5 h-3.5 ${plan?.bookmarked ? 'fill-current' : ''}`} />
              {plan?.bookmarked ? '저장됨' : '북마크'}
            </button>
            <button
              onClick={onClose}
              className="p-1.5 text-[#4A4945] hover:text-[#141413] hover:bg-[#F3EEE6] cursor-pointer"
              aria-label="닫기"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="p-6 space-y-6">
          <p className="text-sm md:text-base text-[#4A4945] leading-relaxed border-l-2 border-[#0E6B4E] pl-4">
            {opportunity.oneLiner}
          </p>

          {/* Key Quantitative Scorecard */}
          <div className="bg-white border border-[#E2DBD0] p-5">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pb-4 border-b border-[#E2DBD0]">
              <div>
                <div className="text-[11px] text-[#7A766E] mb-0.5">종합 기회 점수</div>
                <div className="font-mono-data text-2xl font-bold text-[#0E6B4E]">
                  {opportunity.opportunityScore}
                  <span className="text-xs font-normal text-[#7A766E]">/100</span>
                </div>
              </div>
              <div>
                <div className="text-[11px] text-[#7A766E] mb-0.5">글로벌 검증 MRR</div>
                <div className="font-mono-data text-xl font-bold text-[#141413]">
                  {opportunity.globalMrrLabel}
                </div>
                <a
                  href={opportunity.globalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] text-[#0E6B4E] hover:underline"
                >
                  {opportunity.globalReference}
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <div>
                <div className="text-[11px] text-[#7A766E] mb-0.5">예상 한국 월매출</div>
                <div className="font-mono-data text-sm font-bold text-[#141413] mt-1">
                  {formatMan(opportunity.estKrMrrMinKrw, opportunity.estKrMrrMaxKrw)}
                </div>
                <div className="text-[11px] text-[#7A766E]">{opportunity.monetizationModel}</div>
              </div>
              <div>
                <div className="text-[11px] text-[#7A766E] mb-0.5">국내 경쟁 · 제작기간</div>
                <div className="font-semibold text-sm text-[#C84B31] mt-1">
                  경쟁 {opportunity.competitionLevel}
                </div>
                <div className="text-[11px] text-[#4A4945]">
                  {opportunity.difficulty} · {opportunity.buildTime}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4">
              {[
                { label: '트렌드 속도', val: opportunity.trendVelocity },
                { label: '페인 명확성', val: opportunity.painClarity },
                { label: '1인 실행성', val: opportunity.soloFeasibility },
                { label: '한국 적합도', val: opportunity.krFitScore },
              ].map((m) => (
                <div key={m.label}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#4A4945]">{m.label}</span>
                    <span className="font-mono-data font-bold text-[#141413]">{m.val}</span>
                  </div>
                  <div className="h-1.5 bg-[#F3EEE6] overflow-hidden">
                    <div
                      className="h-full bg-[#0E6B4E]"
                      style={{ width: `${Math.min(100, m.val)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive MRR Simulator (Free on featured 3, Pro on rest) */}
          {(!isLocked || opportunity.isFeaturedFree) && (
            <MrrSimulator
              initialPriceKrw={opportunity.defaultPriceKrw}
              initialUsers={opportunity.defaultTargetUsers}
              globalMrrUsd={opportunity.globalMrrUsd}
              productName={opportunity.name}
            />
          )}

          {/* Deep-Dive Localization Analysis OR Pro Paywall */}
          {isLocked ? (
            <div className="bg-white border-2 border-[#141413] p-6 sm:p-8 text-center">
              <div className="inline-flex items-center gap-1.5 font-mono-data text-xs px-2.5 py-1 bg-[#FBECE8] text-[#C84B31] font-semibold mb-3">
                <Lock className="w-3.5 h-3.5" />
                PRO DB 멤버십 전용 심층 리서치
              </div>
              <h3 className="font-serif-editorial text-xl font-bold text-[#141413] mb-2">
                한국어 키워드 검색량 · 경쟁 공백 · 규제/결제 · 14일 실행 체크리스트
              </h3>
              <p className="text-sm text-[#4A4945] max-w-lg mx-auto mb-5 leading-relaxed">
                이 아이템의 네이버/구글 KR 키워드별 월간 검색량({opportunity.krMonthlySearchVolume.toLocaleString()}회+)과 국내 경쟁사 갭 분석, 토스페이먼츠 과금 설계, 14일 체크리스트는 Pro 멤버에게 전체 공개됩니다.
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-left text-xs text-[#4A4945] bg-[#FAF7F2] border border-[#E2DBD0] p-3.5 mb-5">
                <div>• 키워드별 월간 검색량·CPC</div>
                <div>• 국내 경쟁사 빈틈 분석</div>
                <div>• PG·세금계산서·법령 체크</div>
                <div>• 14일 체크리스트 & 수익 계산기</div>
              </div>
              <button
                onClick={() => {
                  onClose();
                  onOpenPricing();
                }}
                className="bg-[#0E6B4E] hover:bg-[#0A523B] text-white text-sm font-semibold px-6 py-3 transition-colors cursor-pointer"
              >
                Pro DB 잠금 해제하기 (₩19,000/월 · 테스트 체험 가능)
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Why Now & Target ICP */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="bg-white border border-[#E2DBD0] p-4">
                  <div className="flex items-center gap-1.5 font-mono-data text-[11px] uppercase tracking-wider text-[#C84B31] font-semibold mb-2">
                    <Sparkles className="w-3.5 h-3.5" />
                    왜 지금인가 (Why Now)
                  </div>
                  <p className="text-sm text-[#4A4945] leading-relaxed">{opportunity.whyNow}</p>
                </div>
                <div className="bg-white border border-[#E2DBD0] p-4">
                  <div className="flex items-center gap-1.5 font-mono-data text-[11px] uppercase tracking-wider text-[#1B365D] font-semibold mb-2">
                    <Target className="w-3.5 h-3.5" />
                    글로벌 검증 & 타겟 고객(ICP)
                  </div>
                  <p className="text-sm text-[#4A4945] leading-relaxed mb-2">{opportunity.globalProof}</p>
                  <div className="text-xs bg-[#FAF7F2] border border-[#E2DBD0] px-2.5 py-1.5 text-[#141413]">
                    <strong>핵심 ICP:</strong> {opportunity.targetIcp}
                  </div>
                </div>
              </div>

              {/* Korean Search Keywords Table */}
              {opportunity.krKeywords && opportunity.krKeywords.length > 0 && (
                <div className="bg-white border border-[#E2DBD0] p-5">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-2">
                      <Search className="w-4 h-4 text-[#0E6B4E]" />
                      <h4 className="font-serif-editorial font-bold text-base text-[#141413]">
                        한국어 검색 수요 스코어카드
                      </h4>
                    </div>
                    <span className="font-mono-data text-xs text-[#0E6B4E] font-semibold">
                      합산 월 {opportunity.krMonthlySearchVolume.toLocaleString('ko-KR')}회
                    </span>
                  </div>
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm border-collapse">
                      <thead>
                        <tr className="border-b border-[#141413] text-xs font-mono-data text-[#7A766E]">
                          <th className="text-left py-2">핵심 한국어 키워드</th>
                          <th className="text-right py-2">월간 검색량</th>
                          <th className="text-center py-2">광고 경쟁도</th>
                          <th className="text-right py-2">추정 CPC</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#E2DBD0]">
                        {opportunity.krKeywords.map((kw) => (
                          <tr key={kw.keyword}>
                            <td className="py-2.5 font-medium text-[#141413]">{kw.keyword}</td>
                            <td className="py-2.5 text-right font-mono-data">
                              {kw.monthlyVolume.toLocaleString('ko-KR')}
                            </td>
                            <td className="py-2.5 text-center">
                              <span
                                className={`text-xs px-2 py-0.5 font-medium ${
                                  kw.competition === '공백'
                                    ? 'bg-[#E6F4EF] text-[#0E6B4E]'
                                    : kw.competition === '낮음'
                                    ? 'bg-[#F3EEE6] text-[#141413]'
                                    : 'bg-[#FBECE8] text-[#C84B31]'
                                }`}
                              >
                                {kw.competition}
                              </span>
                            </td>
                            <td className="py-2.5 text-right font-mono-data text-[#4A4945]">
                              ₩{kw.cpcKrw.toLocaleString('ko-KR')}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {/* Competition Gap, Payment, Regulation */}
              <div className="grid grid-cols-1 gap-4">
                {opportunity.krCompetitionGap && (
                  <div className="bg-white border border-[#E2DBD0] p-5">
                    <h4 className="font-serif-editorial font-bold text-base text-[#141413] mb-2">
                      국내 경쟁 현황 & 진입 공백(Gap)
                    </h4>
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {opportunity.krCompetitionGap.existingPlayers.map((p) => (
                        <span
                          key={p}
                          className="text-xs px-2 py-0.5 bg-[#F3EEE6] text-[#4A4945]"
                        >
                          기존: {p}
                        </span>
                      ))}
                    </div>
                    <p className="text-sm text-[#4A4945] leading-relaxed mb-3">
                      {opportunity.krCompetitionGap.gapSummary}
                    </p>
                    <div className="bg-[#E6F4EF]/60 border-l-2 border-[#0E6B4E] p-3 text-sm text-[#141413]">
                      <strong className="text-[#0E6B4E]">필승 차별화 포인트:</strong>{' '}
                      {opportunity.krCompetitionGap.unfairAdvantage}
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {opportunity.krPaymentStrategy && (
                    <div className="bg-white border border-[#E2DBD0] p-4">
                      <div className="flex items-center gap-1.5 font-semibold text-sm text-[#141413] mb-2">
                        <CreditCard className="w-4 h-4 text-[#0E6B4E]" />
                        국내 결제 · 가격 전략
                      </div>
                      <div className="text-xs font-medium text-[#0E6B4E] mb-2">
                        {opportunity.krPaymentStrategy.recommendedPg}
                      </div>
                      <ul className="text-xs text-[#4A4945] space-y-1 mb-2.5">
                        {opportunity.krPaymentStrategy.pricingTiers.map((tier) => (
                          <li key={tier}>• {tier}</li>
                        ))}
                      </ul>
                      <p className="text-xs text-[#7A766E] leading-relaxed border-t border-[#E2DBD0] pt-2">
                        {opportunity.krPaymentStrategy.billingNotes}
                      </p>
                    </div>
                  )}

                  {opportunity.krRegulationCheck && (
                    <div className="bg-white border border-[#E2DBD0] p-4">
                      <div className="flex items-center justify-between mb-2">
                        <div className="flex items-center gap-1.5 font-semibold text-sm text-[#141413]">
                          <ShieldAlert className="w-4 h-4 text-[#C84B31]" />
                          한국 법령 · 규제 체크
                        </div>
                        <span className="font-mono-data text-[11px] px-2 py-0.5 bg-[#FBECE8] text-[#C84B31] font-semibold">
                          리스크: {opportunity.krRegulationCheck.riskLevel}
                        </span>
                      </div>
                      <div className="space-y-1.5 mb-2.5">
                        {opportunity.krRegulationCheck.laws.map((law) => (
                          <div key={law} className="text-xs font-medium text-[#141413]">
                            ▪ {law}
                          </div>
                        ))}
                      </div>
                      <ul className="text-xs text-[#4A4945] space-y-1 border-t border-[#E2DBD0] pt-2">
                        {opportunity.krRegulationCheck.actionItems.map((act) => (
                          <li key={act}>✓ {act}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>

              {/* Interactive 14-Day Localization Execution Checklist */}
              {tasks.length > 0 && (
                <div className="bg-white border border-[#141413] p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E2DBD0] mb-4">
                    <div>
                      <h4 className="font-serif-editorial font-bold text-base text-[#141413]">
                        14일 한국 현지화 실행 체크리스트
                      </h4>
                      <p className="text-xs text-[#7A766E]">
                        {canUseChecklist
                          ? '항목을 체크하면 내 실행 워크스페이스에 자동 저장됩니다.'
                          : '대표 3건의 실행 항목을 미리 볼 수 있으며, 개인 진행률 저장·관리는 Pro 멤버십에서 제공됩니다.'}
                      </p>
                    </div>
                    {canUseChecklist ? (
                      <div className="text-right">
                        <div className="font-mono-data text-sm font-bold text-[#0E6B4E]">
                          진행률 {completionPct}%
                        </div>
                        <div className="w-28 h-1.5 bg-[#F3EEE6] mt-1">
                          <div
                            className="h-full bg-[#0E6B4E] transition-all"
                            style={{ width: `${completionPct}%` }}
                          />
                        </div>
                      </div>
                    ) : (
                      <button
                        onClick={() => {
                          onClose();
                          onOpenPricing();
                        }}
                        className="text-xs font-semibold text-[#C84B31] border border-[#C84B31]/40 px-2.5 py-1 hover:bg-[#FBECE8] cursor-pointer"
                      >
                        Pro 진행률 저장 열기
                      </button>
                    )}
                  </div>

                  {[1, 2].map((weekNum) => (
                    <div key={weekNum} className="mb-4 last:mb-0">
                      <div className="font-mono-data text-[11px] font-bold uppercase tracking-wider text-[#7A766E] mb-2">
                        WEEK {weekNum} 마일스톤
                      </div>
                      <div className="space-y-2">
                        {tasks
                          .filter((t) => t.week === weekNum)
                          .map((task) => {
                            const checked = completedSet.has(task.id);
                            return (
                              <button
                                key={task.id}
                                type="button"
                                onClick={() => {
                                  if (!canUseChecklist) {
                                    onClose();
                                    onOpenPricing();
                                    return;
                                  }
                                  toggleChecklistTask(opportunity, task.id);
                                }}
                                className={`w-full text-left flex items-start gap-3 p-3 border transition-colors cursor-pointer ${
                                  checked
                                    ? 'bg-[#E6F4EF]/50 border-[#0E6B4E]/40'
                                    : 'bg-[#FAF7F2] border-[#E2DBD0] hover:border-[#141413]'
                                }`}
                              >
                                {checked ? (
                                  <CheckSquare className="w-4 h-4 text-[#0E6B4E] shrink-0 mt-0.5" />
                                ) : (
                                  <Square className="w-4 h-4 text-[#7A766E] shrink-0 mt-0.5" />
                                )}
                                <div className="min-w-0 flex-1">
                                  <div className="flex items-center gap-2 flex-wrap">
                                    <span
                                      className={`text-sm font-semibold ${
                                        checked ? 'line-through text-[#7A766E]' : 'text-[#141413]'
                                      }`}
                                    >
                                      {task.title}
                                    </span>
                                    <span className="font-mono-data text-[10px] px-1.5 py-0.5 bg-white border border-[#E2DBD0] text-[#4A4945]">
                                      {task.category}
                                    </span>
                                  </div>
                                  <p className="text-xs text-[#4A4945] mt-0.5 leading-relaxed">
                                    {task.detail}
                                  </p>
                                </div>
                              </button>
                            );
                          })}
                      </div>
                    </div>
                  ))}

                  {/* Personal Launch Memo */}
                  {canUseChecklist && (
                    <div className="mt-5 pt-4 border-t border-[#E2DBD0]">
                      <label className="block text-xs font-semibold text-[#141413] mb-1.5">
                        내 실행 메모 (초기 고객 인터뷰·차별화 아이디어 기록)
                      </label>
                      <textarea
                        rows={3}
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder={
                          user
                            ? '예: 지인 세무사 2명에게 팝빌 연동 수요 확인하기, MVP 가격 ₩29,000 테스트...'
                            : '메모를 저장하면 Google 로그인 후 개인 워크스페이스에 안전하게 보관됩니다.'
                        }
                        className="w-full bg-[#FAF7F2] border border-[#E2DBD0] p-3 text-sm focus:outline-none focus:border-[#141413]"
                      />
                      <div className="flex justify-end mt-2">
                        <button
                          type="button"
                          onClick={handleSaveNotes}
                          disabled={savingNotes}
                          className="inline-flex items-center gap-1.5 bg-[#141413] hover:bg-[#2E2D2A] text-white text-xs font-semibold px-4 py-2 cursor-pointer disabled:opacity-50"
                        >
                          {savedNotice ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-[#5EEAD4]" />
                              저장 완료
                            </>
                          ) : (
                            <>
                              <Save className="w-3.5 h-3.5" />
                              {savingNotes ? '저장 중...' : '메모 저장'}
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Launch Channels */}
              {opportunity.launchChannels && opportunity.launchChannels.length > 0 && (
                <div className="bg-[#F3EEE6] border border-[#E2DBD0] p-4 flex flex-wrap items-center gap-2">
                  <span className="font-mono-data text-xs font-semibold text-[#141413] mr-1">
                    추천 초기 런칭 채널:
                  </span>
                  {opportunity.launchChannels.map((ch) => (
                    <span
                      key={ch}
                      className="text-xs px-2.5 py-1 bg-white border border-[#E2DBD0] text-[#4A4945]"
                    >
                      {ch}
                    </span>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
