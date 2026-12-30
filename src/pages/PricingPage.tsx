import React, { useEffect, useState } from 'react';
import {
  Check,
  Crown,
  CreditCard,
  Globe,
  KeyRound,
  Bell,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { apiFetch } from '../lib/api';
import { useAuth } from '../context/AuthContext';
import type { BillingStatus } from '../types';

interface PricingPageProps {
  onUnlocked: () => void;
  onOpenSponsor: () => void;
}

export function PricingPage({ onUnlocked, onOpenSponsor }: PricingPageProps) {
  const { user, isPro, signInWithGoogle, refreshProfile } = useAuth();
  const [billing, setBilling] = useState<BillingStatus | null>(null);
  const [selectedProvider, setSelectedProvider] = useState<'tosspayments' | 'lemonsqueezy'>('tosspayments');
  const [promoCode, setPromoCode] = useState('');
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [busyAction, setBusyAction] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  useEffect(() => {
    apiFetch<BillingStatus>('/api/billing/status')
      .then(setBilling)
      .catch(console.error);
  }, []);

  const ensureSignedIn = async () => {
    if (user) return true;
    const signed = await signInWithGoogle();
    return Boolean(signed);
  };

  const handleTestCheckout = async () => {
    setFeedback(null);
    const ok = await ensureSignedIn();
    if (!ok) return;

    if (
      selectedProvider === 'lemonsqueezy' &&
      billing?.providers.lemonSqueezy.mode === 'live' &&
      billing.providers.lemonSqueezy.checkoutUrl
    ) {
      window.open(billing.providers.lemonSqueezy.checkoutUrl, '_blank', 'noopener,noreferrer');
      return;
    }

    setBusyAction('checkout');
    try {
      const res = await apiFetch<{ message: string }>('/api/billing/test-checkout', {
        method: 'POST',
        body: JSON.stringify({ provider: selectedProvider }),
      });
      await refreshProfile();
      setFeedback({ type: 'success', text: res.message });
      onUnlocked();
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || '결제 처리 중 오류가 발생했습니다.' });
    } finally {
      setBusyAction(null);
    }
  };

  const handleRedeemPromo = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    const ok = await ensureSignedIn();
    if (!ok) return;

    setBusyAction('promo');
    try {
      const res = await apiFetch<{ message: string }>('/api/billing/activate-promo', {
        method: 'POST',
        body: JSON.stringify({ code: promoCode }),
      });
      await refreshProfile();
      setFeedback({ type: 'success', text: res.message });
      setPromoCode('');
      onUnlocked();
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || '프로모션 코드 확인에 실패했습니다.' });
    } finally {
      setBusyAction(null);
    }
  };

  const handleWaitlist = async (e: React.FormEvent) => {
    e.preventDefault();
    setFeedback(null);
    setBusyAction('waitlist');
    try {
      const res = await apiFetch<{ message: string }>('/api/billing/waitlist', {
        method: 'POST',
        body: JSON.stringify({ email: waitlistEmail, preferredProvider: selectedProvider }),
      });
      setFeedback({ type: 'success', text: res.message });
      setWaitlistEmail('');
    } catch (err: any) {
      setFeedback({ type: 'error', text: err?.message || '알림 신청에 실패했습니다.' });
    } finally {
      setBusyAction(null);
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-10 space-y-10">
      <div className="text-center max-w-2xl mx-auto">
        <div className="font-mono-data text-xs uppercase tracking-widest text-[#0E6B4E] font-bold mb-2">
          MEMBERSHIP &amp; SPONSORSHIP
        </div>
        <h1 className="font-serif-editorial text-3xl sm:text-4xl font-bold text-[#141413] mb-3">
          아이디어 탐색 시간을 30시간에서 10분으로 줄이는 Pro DB
        </h1>
        <p className="text-sm sm:text-base text-[#4A4945] leading-relaxed">
          무료 브리핑으로 매주 핵심 트렌드를 받아보고, 실행 단계에서는 전체 검증 DB·한국어 검색량 시트·14일 실행 체크리스트를 Pro 멤버십으로 잠금 해제하세요.
        </p>
      </div>

      {feedback && (
        <div
          className={`max-w-3xl mx-auto p-4 border text-sm flex items-center gap-2.5 ${
            feedback.type === 'success'
              ? 'bg-[#E6F4EF] border-[#0E6B4E] text-[#141413]'
              : 'bg-[#FBECE8] border-[#C84B31] text-[#C84B31]'
          }`}
        >
          {feedback.type === 'success' && <CheckCircle2 className="w-5 h-5 text-[#0E6B4E] shrink-0" />}
          <span>{feedback.text}</span>
        </div>
      )}

      {/* Tier Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Free Tier */}
        <div className="bg-white border border-[#E2DBD0] p-7 flex flex-col justify-between">
          <div>
            <div className="font-mono-data text-xs text-[#7A766E] uppercase tracking-wider mb-1">
              FREE BRIEFING
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold text-[#141413] mb-1">무료 구독자</h2>
            <div className="font-mono-data text-3xl font-bold text-[#141413] mb-5">
              ₩0 <span className="text-sm font-normal text-[#7A766E]">/ 평생 무료</span>
            </div>
            <ul className="space-y-3 text-sm text-[#4A4945] mb-6">
              {[
                '매주 월요일 오전 TOP 3 한국 현지화 기회 이메일 브리핑',
                '창간 제1호 심층 리포트 전문 무료 열람',
                '대표 3건의 전체 스코어카드 & 예상 수익 시뮬레이터',
                '전체 검증 기회 DB 요약 목록·카테고리/점수 필터 탐색',
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0E6B4E] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="text-xs text-[#7A766E] border-t border-[#E2DBD0] pt-4">
            현재 별도 결제 없이 바로 이용 가능합니다.
          </div>
        </div>

        {/* Pro Tier */}
        <div className="bg-white border-2 border-[#141413] p-7 relative flex flex-col justify-between shadow-lg">
          <div className="absolute -top-3 right-6 bg-[#C84B31] text-white font-mono-data text-[11px] font-bold px-3 py-0.5">
            MOST POPULAR · 1인 창업자 추천
          </div>
          <div>
            <div className="flex items-center gap-1.5 font-mono-data text-xs text-[#0E6B4E] uppercase tracking-wider font-bold mb-1">
              <Crown className="w-3.5 h-3.5" />
              PRO DB MEMBERSHIP
            </div>
            <h2 className="font-serif-editorial text-2xl font-bold text-[#141413] mb-1">
              Pro 실행 데이터 멤버십
            </h2>
            <div className="font-mono-data text-3xl font-bold text-[#0E6B4E] mb-5">
              ₩19,000 <span className="text-sm font-normal text-[#7A766E]">/ 월 (VAT 포함)</span>
            </div>
            <ul className="space-y-3 text-sm text-[#141413] mb-6">
              {[
                '전체 검증 마이크로 SaaS DB 상세 스코어카드 무제한 열람',
                '키워드별 한국어 월간 검색량 · 광고 경쟁도 · CPC 데이터 시트',
                '국내 경쟁사 빈틈 분석 · 토스페이먼츠/PG 과금 · 한국 법령 규제 체크',
                '14일 현지화 실행 체크리스트(개인 진행률 저장) & 실행 메모 워크스페이스',
                '관심 아이템 2~3개 나란히 비교(Compare) & 전체 DB CSV 내보내기',
                '지난 모든 주간 심층 리포트 아카이브 열람',
              ].map((feat) => (
                <li key={feat} className="flex items-start gap-2.5">
                  <Check className="w-4 h-4 text-[#0E6B4E] shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>

          {isPro ? (
            <div className="bg-[#E6F4EF] border border-[#0E6B4E] p-4 text-center">
              <div className="font-semibold text-sm text-[#0E6B4E] flex items-center justify-center gap-1.5">
                <CheckCircle2 className="w-4 h-4" />
                현재 Pro DB 멤버십이 활성화되어 있습니다
              </div>
              <p className="text-xs text-[#4A4945] mt-1">
                전체 DB 상세 분석, 비교 매트릭스, CSV 내보내기, 14일 체크리스트를 모두 이용하실 수 있습니다.
              </p>
            </div>
          ) : (
            <div className="space-y-4 border-t border-[#E2DBD0] pt-5">
              <div>
                <div className="text-xs font-semibold text-[#141413] mb-2">결제 수단 어댑터 선택</div>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedProvider('tosspayments')}
                    className={`p-2.5 border text-left transition-colors cursor-pointer ${
                      selectedProvider === 'tosspayments'
                        ? 'border-[#141413] bg-[#FAF7F2]'
                        : 'border-[#E2DBD0] bg-white hover:border-[#7A766E]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#141413]">
                      <CreditCard className="w-3.5 h-3.5 text-[#0E6B4E]" />
                      토스페이먼츠
                    </div>
                    <div className="text-[11px] text-[#7A766E] mt-0.5">
                      국내 카드 · 카카오/토스페이
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedProvider('lemonsqueezy')}
                    className={`p-2.5 border text-left transition-colors cursor-pointer ${
                      selectedProvider === 'lemonsqueezy'
                        ? 'border-[#141413] bg-[#FAF7F2]'
                        : 'border-[#E2DBD0] bg-white hover:border-[#7A766E]'
                    }`}
                  >
                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#141413]">
                      <Globe className="w-3.5 h-3.5 text-[#1B365D]" />
                      LemonSqueezy
                    </div>
                    <div className="text-[11px] text-[#7A766E] mt-0.5">
                      해외/법인카드 · 영문 인보이스
                    </div>
                  </button>
                </div>
              </div>

              <button
                type="button"
                onClick={handleTestCheckout}
                disabled={busyAction === 'checkout'}
                className="w-full bg-[#0E6B4E] hover:bg-[#0A523B] text-white text-sm font-semibold py-3 transition-colors cursor-pointer disabled:opacity-50"
              >
                {busyAction === 'checkout'
                  ? '결제 승인 처리 중...'
                  : billing?.providers.tossPayments.mode === 'live'
                  ? 'Pro 멤버십 결제 시작 (₩19,000/월)'
                  : '테스트 결제로 Pro 즉시 체험 (₩0 과금 없음)'}
              </button>

              <p className="text-[11px] text-[#7A766E] leading-relaxed">
                현재 베타 테스트 결제 어댑터 모드로 동작 중입니다. 실제 카드 청구 없이 Pro 잠금 해제·비교·CSV·체크리스트 전체 기능을 즉시 체험하실 수 있습니다.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Promo Code & Early-Bird Waitlist Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <form
          onSubmit={handleRedeemPromo}
          className="bg-white border border-[#E2DBD0] p-6 space-y-3"
        >
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[#0E6B4E]" />
            <h3 className="font-serif-editorial font-bold text-lg text-[#141413]">
              초대 / 프로모션 코드 적용
            </h3>
          </div>
          <p className="text-xs text-[#4A4945] leading-relaxed">
            GeekNews·디스콰이엇 런칭 이벤트 초대 코드가 있다면 입력해 Pro DB를 즉시 활성화하세요.
            <span className="font-mono-data ml-1 px-1.5 py-0.5 bg-[#F3EEE6] text-[#141413]">
              체험 코드: {billing?.demoPromoHint || 'KBRIDGE2026'}
            </span>
          </p>
          <div className="flex gap-2">
            <input
              required
              value={promoCode}
              onChange={(e) => setPromoCode(e.target.value)}
              placeholder="예: KBRIDGE2026"
              className="flex-1 bg-[#FAF7F2] border border-[#E2DBD0] px-3 py-2 text-sm font-mono-data uppercase focus:outline-none focus:border-[#141413]"
            />
            <button
              type="submit"
              disabled={busyAction === 'promo'}
              className="bg-[#141413] hover:bg-[#2E2D2A] text-white text-xs font-semibold px-4 py-2 cursor-pointer disabled:opacity-50"
            >
              {busyAction === 'promo' ? '적용 중...' : '코드 적용'}
            </button>
          </div>
        </form>

        <form
          onSubmit={handleWaitlist}
          className="bg-white border border-[#E2DBD0] p-6 space-y-3"
        >
          <div className="flex items-center gap-2">
            <Bell className="w-4 h-4 text-[#C84B31]" />
            <h3 className="font-serif-editorial font-bold text-lg text-[#141413]">
              정식 실결제 오픈 알림 (얼리버드 30% 할인)
            </h3>
          </div>
          <p className="text-xs text-[#4A4945] leading-relaxed">
            정식 PG 정기결제 오픈 시 월 ₩13,300 평생 얼리버드 할인 링크와 세금계산서 발급 안내를 보내드립니다.
          </p>
          <div className="flex gap-2">
            <input
              required
              type="email"
              value={waitlistEmail}
              onChange={(e) => setWaitlistEmail(e.target.value)}
              placeholder="founder@startup.kr"
              className="flex-1 bg-[#FAF7F2] border border-[#E2DBD0] px-3 py-2 text-sm focus:outline-none focus:border-[#141413]"
            />
            <button
              type="submit"
              disabled={busyAction === 'waitlist'}
              className="bg-[#C84B31] hover:bg-[#A63A23] text-white text-xs font-semibold px-4 py-2 cursor-pointer disabled:opacity-50"
            >
              {busyAction === 'waitlist' ? '등록 중...' : '얼리버드 등록'}
            </button>
          </div>
        </form>
      </div>

      {/* B2B Sponsorship Banner */}
      <div className="bg-[#F3EEE6] border border-[#141413] p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 font-mono-data text-xs text-[#C84B31] font-bold mb-1">
            <Sparkles className="w-3.5 h-3.5" />
            B2B TECH SPONSORSHIP
          </div>
          <h3 className="font-serif-editorial text-xl font-bold text-[#141413]">
            개발자·1인 창업자·초기 스타트업 대상 제품을 홍보하고 싶으신가요?
          </h3>
          <p className="text-sm text-[#4A4945] mt-1">
            매주 월요일 주간 뉴스레터 단독 스폰서 및 검증 DB 상단 고정 배너 슬롯을 운영합니다.
          </p>
        </div>
        <button
          onClick={onOpenSponsor}
          className="bg-[#141413] hover:bg-[#0E6B4E] text-white text-sm font-semibold px-5 py-2.5 shrink-0 transition-colors cursor-pointer"
        >
          스폰서십 문의하기
        </button>
      </div>
    </div>
  );
}
