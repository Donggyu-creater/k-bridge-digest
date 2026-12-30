import React from 'react';
import { X, Scale, Lock } from 'lucide-react';
import type { Opportunity } from '../types';

interface CompareModalProps {
  opportunities: Opportunity[];
  isPro: boolean;
  onClose: () => void;
  onOpenPricing: () => void;
  onSelectOpportunity: (opp: Opportunity) => void;
}

export function CompareModal({
  opportunities,
  isPro,
  onClose,
  onOpenPricing,
  onSelectOpportunity,
}: CompareModalProps) {
  const formatMan = (minKrw: number, maxKrw: number) =>
    `₩${Math.round(minKrw / 10000).toLocaleString()}만 ~ ₩${Math.round(maxKrw / 10000).toLocaleString()}만`;

  return (
    <div className="fixed inset-0 z-50 bg-[#141413]/55 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="bg-[#FAF7F2] border border-[#141413] w-full max-w-5xl max-h-[88vh] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E2DBD0] bg-white">
          <div className="flex items-center gap-2.5">
            <Scale className="w-5 h-5 text-[#0E6B4E]" />
            <div>
              <h3 className="font-serif-editorial text-lg font-bold text-[#141413]">
                현지화 기회 나란히 비교 ({opportunities.length}건)
              </h3>
              <p className="text-xs text-[#7A766E]">
                글로벌 MRR, 기회 점수, 한국 검색량, 경쟁 공백 및 규제 리스크를 한눈에 비교합니다.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#4A4945] hover:text-[#141413] hover:bg-[#F3EEE6] transition-colors cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="overflow-auto p-6">
          {!isPro ? (
            <div className="bg-white border border-[#E2DBD0] p-8 text-center max-w-lg mx-auto">
              <div className="w-11 h-11 rounded-full bg-[#FBECE8] text-[#C84B31] flex items-center justify-center mx-auto mb-3">
                <Lock className="w-5 h-5" />
              </div>
              <h4 className="font-serif-editorial text-xl font-bold text-[#141413] mb-2">
                아이템 비교 매트릭스는 Pro 멤버십 전용입니다
              </h4>
              <p className="text-sm text-[#4A4945] mb-5 leading-relaxed">
                관심 있는 2~3개 마이크로 SaaS 기회를 나란히 놓고 국내 검색량, 경쟁 공백, 결제·규제 난이도를 정량 비교해 가장 빠른 첫 아이템을 선정하세요.
              </p>
              <button
                onClick={() => {
                  onClose();
                  onOpenPricing();
                }}
                className="bg-[#0E6B4E] hover:bg-[#0A523B] text-white text-sm font-semibold px-5 py-2.5 transition-colors cursor-pointer"
              >
                Pro DB 멤버십 잠금 해제 (₩19,000/월)
              </button>
            </div>
          ) : (
            <table className="w-full border-collapse bg-white border border-[#E2DBD0] text-sm">
              <thead>
                <tr className="border-b-2 border-[#141413] bg-[#F3EEE6]">
                  <th className="text-left p-3.5 font-mono-data text-xs uppercase tracking-wider text-[#4A4945] w-40">
                    비교 지표
                  </th>
                  {opportunities.map((opp) => (
                    <th key={opp.id} className="text-left p-3.5 border-l border-[#E2DBD0] align-top">
                      <span className="inline-block font-mono-data text-[10px] px-1.5 py-0.5 bg-white border border-[#E2DBD0] text-[#4A4945] mb-1.5">
                        {opp.category}
                      </span>
                      <button
                        onClick={() => {
                          onClose();
                          onSelectOpportunity(opp);
                        }}
                        className="block text-left font-serif-editorial font-bold text-[#141413] hover:text-[#0E6B4E] leading-snug cursor-pointer"
                      >
                        {opp.name}
                      </button>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2DBD0]">
                <tr>
                  <td className="p-3.5 font-medium text-[#4A4945] bg-[#FAF7F2]">종합 기회 점수</td>
                  {opportunities.map((o) => (
                    <td key={o.id} className="p-3.5 border-l border-[#E2DBD0] font-mono-data font-bold text-lg text-[#0E6B4E]">
                      {o.opportunityScore}/100
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3.5 font-medium text-[#4A4945] bg-[#FAF7F2]">글로벌 검증 MRR</td>
                  {opportunities.map((o) => (
                    <td key={o.id} className="p-3.5 border-l border-[#E2DBD0]">
                      <div className="font-mono-data font-semibold text-[#141413]">{o.globalMrrLabel}</div>
                      <div className="text-xs text-[#7A766E]">{o.globalReference}</div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3.5 font-medium text-[#4A4945] bg-[#FAF7F2]">예상 한국 월매출</td>
                  {opportunities.map((o) => (
                    <td key={o.id} className="p-3.5 border-l border-[#E2DBD0] font-mono-data font-semibold text-[#141413]">
                      {formatMan(o.estKrMrrMinKrw, o.estKrMrrMaxKrw)}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3.5 font-medium text-[#4A4945] bg-[#FAF7F2]">월간 한국 검색량</td>
                  {opportunities.map((o) => (
                    <td key={o.id} className="p-3.5 border-l border-[#E2DBD0] font-mono-data">
                      {o.krMonthlySearchVolume.toLocaleString('ko-KR')}회
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3.5 font-medium text-[#4A4945] bg-[#FAF7F2]">세부 스코어</td>
                  {opportunities.map((o) => (
                    <td key={o.id} className="p-3.5 border-l border-[#E2DBD0] font-mono-data text-xs space-y-1 text-[#4A4945]">
                      <div>트렌드 속도: <strong className="text-[#141413]">{o.trendVelocity}</strong></div>
                      <div>페인 명확성: <strong className="text-[#141413]">{o.painClarity}</strong></div>
                      <div>1인 실행성: <strong className="text-[#141413]">{o.soloFeasibility}</strong></div>
                      <div>한국 적합도: <strong className="text-[#0E6B4E]">{o.krFitScore}</strong></div>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3.5 font-medium text-[#4A4945] bg-[#FAF7F2]">경쟁 강도 / 제작 기간</td>
                  {opportunities.map((o) => (
                    <td key={o.id} className="p-3.5 border-l border-[#E2DBD0] text-xs">
                      <span className="font-semibold text-[#C84B31]">{o.competitionLevel}</span> · {o.difficulty} ({o.buildTime})
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3.5 font-medium text-[#4A4945] bg-[#FAF7F2]">국내 결제 전략</td>
                  {opportunities.map((o) => (
                    <td key={o.id} className="p-3.5 border-l border-[#E2DBD0] text-xs text-[#4A4945] leading-relaxed">
                      {o.krPaymentStrategy?.recommendedPg || o.monetizationModel}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="p-3.5 font-medium text-[#4A4945] bg-[#FAF7F2]">규제 리스크</td>
                  {opportunities.map((o) => (
                    <td key={o.id} className="p-3.5 border-l border-[#E2DBD0] text-xs">
                      <span className="inline-block px-2 py-0.5 bg-[#F3EEE6] font-semibold text-[#141413] mb-1">
                        {o.krRegulationCheck?.riskLevel || '낮음'}
                      </span>
                      <div className="text-[#4A4945] leading-relaxed">
                        {o.krRegulationCheck?.laws?.[0] || '일반 전자상거래·개인정보보호법 준수'}
                      </div>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
