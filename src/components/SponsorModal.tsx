import React, { useState } from 'react';
import { X, Megaphone, CheckCircle2, Users, BarChart3 } from 'lucide-react';
import { apiFetch } from '../lib/api';

interface SponsorModalProps {
  onClose: () => void;
}

export function SponsorModal({ onClose }: SponsorModalProps) {
  const [companyName, setCompanyName] = useState('');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [slotType, setSlotType] = useState('주간 뉴스레터 메인 스폰서 (단독 상단 배너)');
  const [budgetRange, setBudgetRange] = useState('₩80만 ~ ₩150만 / 회');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setErrorMsg(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/sponsors', {
        method: 'POST',
        body: JSON.stringify({
          companyName,
          contactName,
          contactEmail,
          slotType,
          budgetRange,
          message,
        }),
      });
      setSuccessMsg(res.message);
    } catch (err: any) {
      setErrorMsg(err?.message || '스폰서 문의 접수 중 오류가 발생했습니다.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-[#141413]/55 backdrop-blur-[2px] flex items-center justify-center p-4">
      <div className="bg-[#FAF7F2] border border-[#141413] w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between px-6 py-4 bg-white border-b border-[#E2DBD0]">
          <div className="flex items-center gap-2.5">
            <Megaphone className="w-5 h-5 text-[#C84B31]" />
            <div>
              <h3 className="font-serif-editorial text-lg font-bold text-[#141413]">
                B2B 테크 스폰서십 & 미디어킷
              </h3>
              <p className="text-xs text-[#7A766E]">
                한국 1인 개발자·SaaS 창업자·PM·초기 VC에게 제품을 직접 소개하세요.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-[#4A4945] hover:text-[#141413] hover:bg-[#F3EEE6] cursor-pointer"
            aria-label="닫기"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-3 gap-3 bg-white border border-[#E2DBD0] p-4">
            <div>
              <div className="flex items-center gap-1.5 text-[11px] text-[#7A766E] mb-1">
                <Users className="w-3.5 h-3.5 text-[#0E6B4E]" />
                핵심 독자군
              </div>
              <div className="font-semibold text-sm text-[#141413]">개발자 · 1인 창업자</div>
              <div className="text-[11px] text-[#7A766E]">의사결정권자 78%</div>
            </div>
            <div className="border-l border-[#E2DBD0] pl-3">
              <div className="flex items-center gap-1.5 text-[11px] text-[#7A766E] mb-1">
                <BarChart3 className="w-3.5 h-3.5 text-[#0E6B4E]" />
                적합 B2B 카테고리
              </div>
              <div className="font-semibold text-sm text-[#141413]">DevTools · PG · 클라우드</div>
              <div className="text-[11px] text-[#7A766E]">SaaS · 노코드 · AI API</div>
            </div>
            <div className="border-l border-[#E2DBD0] pl-3">
              <div className="text-[11px] text-[#7A766E] mb-1">스폰서 슬롯</div>
              <div className="font-mono-data font-bold text-sm text-[#C84B31]">주 1개사 단독</div>
              <div className="text-[11px] text-[#7A766E]">뉴스레터 + 웹 DB 배너</div>
            </div>
          </div>

          {successMsg ? (
            <div className="bg-[#E6F4EF] border border-[#0E6B4E]/30 p-6 text-center">
              <CheckCircle2 className="w-8 h-8 text-[#0E6B4E] mx-auto mb-2" />
              <h4 className="font-serif-editorial font-bold text-lg text-[#141413] mb-1">
                스폰서십 문의가 접수되었습니다
              </h4>
              <p className="text-sm text-[#4A4945] mb-4">{successMsg}</p>
              <button
                onClick={onClose}
                className="bg-[#141413] text-white text-sm font-medium px-5 py-2 cursor-pointer"
              >
                확인
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#141413] mb-1">
                    회사/제품명 *
                  </label>
                  <input
                    required
                    value={companyName}
                    onChange={(e) => setCompanyName(e.target.value)}
                    placeholder="예: 포트원 / 아임웹 / 클라우드랩"
                    className="w-full bg-white border border-[#E2DBD0] px-3 py-2 text-sm focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141413] mb-1">
                    담당자명 *
                  </label>
                  <input
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    placeholder="홍길동"
                    className="w-full bg-white border border-[#E2DBD0] px-3 py-2 text-sm focus:outline-none focus:border-[#141413]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#141413] mb-1">
                    업무용 이메일 *
                  </label>
                  <input
                    required
                    type="email"
                    value={contactEmail}
                    onChange={(e) => setContactEmail(e.target.value)}
                    placeholder="marketing@company.kr"
                    className="w-full bg-white border border-[#E2DBD0] px-3 py-2 text-sm focus:outline-none focus:border-[#141413]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141413] mb-1">
                    희망 예산 범위
                  </label>
                  <select
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full bg-white border border-[#E2DBD0] px-3 py-2 text-sm focus:outline-none focus:border-[#141413]"
                  >
                    <option>₩50만 ~ ₩80만 / 회</option>
                    <option>₩80만 ~ ₩150만 / 회</option>
                    <option>₩250만+ / 월간 패키지 (4회)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#141413] mb-1">
                  희망 스폰서 슬롯
                </label>
                <select
                  value={slotType}
                  onChange={(e) => setSlotType(e.target.value)}
                  className="w-full bg-white border border-[#E2DBD0] px-3 py-2 text-sm focus:outline-none focus:border-[#141413]"
                >
                  <option>주간 뉴스레터 메인 스폰서 (단독 상단 배너)</option>
                  <option>기회 데이터베이스 웹 고정 배너 (4주)</option>
                  <option>심층 리포트 + 뉴스레터 통합 네이티브 스폰서</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#141413] mb-1">
                  캠페인 목표 및 전달사항
                </label>
                <textarea
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="홍보하고 싶은 개발자/창업자 대상 제품, 희망 발행 주차, 무료 크레딧 오퍼 등을 적어주세요."
                  className="w-full bg-white border border-[#E2DBD0] px-3 py-2 text-sm focus:outline-none focus:border-[#141413]"
                />
              </div>

              {errorMsg && (
                <div className="text-xs text-[#C84B31] bg-[#FBECE8] border border-[#C84B31]/30 px-3 py-2">
                  {errorMsg}
                </div>
              )}

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 text-sm text-[#4A4945] hover:text-[#141413] cursor-pointer"
                >
                  취소
                </button>
                <button
                  type="submit"
                  disabled={submitting}
                  className="bg-[#141413] hover:bg-[#2E2D2A] text-white text-sm font-semibold px-6 py-2.5 disabled:opacity-50 cursor-pointer"
                >
                  {submitting ? '접수 중...' : '스폰서십 문의 접수'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
