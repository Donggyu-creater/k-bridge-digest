import React, { useState, useMemo } from 'react';
import { Calculator, TrendingUp } from 'lucide-react';

interface MrrSimulatorProps {
  initialPriceKrw?: number;
  initialUsers?: number;
  globalMrrUsd?: number;
  productName?: string;
  compact?: boolean;
}

export function MrrSimulator({
  initialPriceKrw = 29000,
  initialUsers = 160,
  globalMrrUsd = 48000,
  productName,
  compact = false,
}: MrrSimulatorProps) {
  const [priceKrw, setPriceKrw] = useState(initialPriceKrw);
  const [paidUsers, setPaidUsers] = useState(initialUsers);
  const [krFactor, setKrFactor] = useState(100); // % scenario multiplier
  const [sponsorMonthlyKrw, setSponsorMonthlyKrw] = useState(0);

  const calc = useMemo(() => {
    const adjustedUsers = Math.max(1, Math.round((paidUsers * krFactor) / 100));
    const subscriptionMrr = priceKrw * adjustedUsers;
    const grossMrr = subscriptionMrr + sponsorMonthlyKrw;
    const pgFee = Math.round(subscriptionMrr * 0.033);
    const infraAndOps = 180000; // server, email, domain
    const netMonthly = Math.max(0, grossMrr - pgFee - infraAndOps);
    const annualArr = grossMrr * 12;
    const globalMrrKrw = globalMrrUsd * 1380;
    const marketCapturePct = globalMrrKrw > 0 ? ((grossMrr / globalMrrKrw) * 100).toFixed(1) : '0.0';
    return {
      adjustedUsers,
      grossMrr,
      pgFee,
      netMonthly,
      annualArr,
      marketCapturePct,
    };
  }, [priceKrw, paidUsers, krFactor, sponsorMonthlyKrw, globalMrrUsd]);

  const formatMan = (krw: number) => {
    const man = Math.round(krw / 10000);
    return `₩${man.toLocaleString('ko-KR')}만`;
  };

  return (
    <div className={`border border-[#E2DBD0] bg-[#FAF7F2] ${compact ? 'p-4' : 'p-5'}`}>
      <div className="flex items-center justify-between border-b border-[#E2DBD0] pb-3 mb-4">
        <div className="flex items-center gap-2">
          <Calculator className="w-4 h-4 text-[#0E6B4E]" />
          <h4 className="font-serif-editorial font-bold text-[#141413] text-base">
            한국 시장 예상 수익(MRR) 시뮬레이터
          </h4>
        </div>
        <span className="font-mono-data text-[11px] uppercase tracking-wider text-[#7A766E]">
          PG 3.3% · 운영비 반영
        </span>
      </div>

      {productName && !compact && (
        <p className="text-xs text-[#4A4945] mb-4">
          <strong className="text-[#141413]">{productName}</strong>의 한국 가격·고객 수 시나리오를 직접 조절해 1인 순수익을 시뮬레이션하세요.
        </p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-[#4A4945] font-medium">월 구독 단가 (KRW)</span>
            <span className="font-mono-data font-semibold text-[#141413]">
              ₩{priceKrw.toLocaleString('ko-KR')}/월
            </span>
          </div>
          <input
            type="range"
            min={9900}
            max={149000}
            step={1000}
            value={priceKrw}
            onChange={(e) => setPriceKrw(Number(e.target.value))}
            className="editorial-slider w-full"
          />
          <div className="flex justify-between font-mono-data text-[10px] text-[#7A766E] mt-1">
            <span>₩9,900</span>
            <span>₩149,000</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-[#4A4945] font-medium">목표 유료 구독자 수</span>
            <span className="font-mono-data font-semibold text-[#141413]">
              {calc.adjustedUsers.toLocaleString('ko-KR')}명
            </span>
          </div>
          <input
            type="range"
            min={20}
            max={800}
            step={10}
            value={paidUsers}
            onChange={(e) => setPaidUsers(Number(e.target.value))}
            className="editorial-slider w-full"
          />
          <div className="flex justify-between font-mono-data text-[10px] text-[#7A766E] mt-1">
            <span>20명 (초기)</span>
            <span>800명 (스케일)</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-[#4A4945] font-medium">한국 시장 전환 시나리오</span>
            <span className="font-mono-data font-semibold text-[#0E6B4E]">
              {krFactor === 60 ? '보수적 (60%)' : krFactor === 100 ? '기준 (100%)' : `${krFactor}%`}
            </span>
          </div>
          <input
            type="range"
            min={40}
            max={160}
            step={10}
            value={krFactor}
            onChange={(e) => setKrFactor(Number(e.target.value))}
            className="editorial-slider w-full"
          />
          <div className="flex justify-between font-mono-data text-[10px] text-[#7A766E] mt-1">
            <span>40% 보수</span>
            <span>100% 기준</span>
            <span>160% 낙관</span>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1.5">
            <span className="text-[#4A4945] font-medium">B2B 스폰서/부가매출 (월)</span>
            <span className="font-mono-data font-semibold text-[#141413]">
              {formatMan(sponsorMonthlyKrw)}
            </span>
          </div>
          <input
            type="range"
            min={0}
            max={4000000}
            step={200000}
            value={sponsorMonthlyKrw}
            onChange={(e) => setSponsorMonthlyKrw(Number(e.target.value))}
            className="editorial-slider w-full"
          />
          <div className="flex justify-between font-mono-data text-[10px] text-[#7A766E] mt-1">
            <span>₩0</span>
            <span>₩400만</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-3 bg-white border border-[#E2DBD0] p-3.5">
        <div>
          <div className="text-[11px] text-[#7A766E] mb-0.5">예상 월매출 (MRR)</div>
          <div className="font-mono-data text-lg md:text-xl font-bold text-[#0E6B4E]">
            {formatMan(calc.grossMrr)}
          </div>
          <div className="font-mono-data text-[10px] text-[#7A766E]">
            글로벌 원본 대비 {calc.marketCapturePct}%
          </div>
        </div>
        <div className="border-l border-[#E2DBD0] pl-3">
          <div className="text-[11px] text-[#7A766E] mb-0.5">1인 예상 순수익/월</div>
          <div className="font-mono-data text-lg md:text-xl font-bold text-[#141413]">
            {formatMan(calc.netMonthly)}
          </div>
          <div className="font-mono-data text-[10px] text-[#7A766E]">
            PG·고정비 공제 후
          </div>
        </div>
        <div className="border-l border-[#E2DBD0] pl-3">
          <div className="text-[11px] text-[#7A766E] mb-0.5">연 환산 (ARR)</div>
          <div className="font-mono-data text-lg md:text-xl font-bold text-[#1B365D] flex items-center gap-1">
            <TrendingUp className="w-4 h-4 hidden sm:inline" />
            {formatMan(calc.annualArr)}
          </div>
          <div className="font-mono-data text-[10px] text-[#7A766E]">
            구독자 {calc.adjustedUsers}명 기준
          </div>
        </div>
      </div>
    </div>
  );
}
