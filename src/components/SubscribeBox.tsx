import React, { useState } from 'react';
import { Mail, CheckCircle2, ArrowRight } from 'lucide-react';
import { apiFetch } from '../lib/api';

interface SubscribeBoxProps {
  source?: string;
  compact?: boolean;
  dark?: boolean;
}

export function SubscribeBox({ source = 'hero', compact = false, dark = false }: SubscribeBoxProps) {
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('1인 개발자 / 사이드프로젝트');
  const [loading, setLoading] = useState(false);
  const [resultMsg, setResultMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);
    try {
      const res = await apiFetch<{ message: string }>('/api/subscribers', {
        method: 'POST',
        body: JSON.stringify({ email, role, source }),
      });
      setResultMsg(res.message);
      setEmail('');
    } catch (err: any) {
      setErrorMsg(err?.message || '구독 신청 중 오류가 발생했습니다.');
    } finally {
      setLoading(false);
    }
  };

  if (resultMsg) {
    return (
      <div
        className={`flex items-start gap-3 p-4 border ${
          dark
            ? 'bg-[#0E6B4E]/20 border-[#0E6B4E] text-[#FAF7F2]'
            : 'bg-[#E6F4EF] border-[#0E6B4E]/40 text-[#141413]'
        }`}
      >
        <CheckCircle2 className="w-5 h-5 text-[#0E6B4E] shrink-0 mt-0.5" />
        <div className="text-sm leading-relaxed">{resultMsg}</div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubscribe} className="space-y-2.5">
      <div className={`flex flex-col ${compact ? 'sm:flex-row' : 'md:flex-row'} gap-2`}>
        <div className="relative flex-1">
          <Mail className="w-4 h-4 text-[#7A766E] absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="매주 월요일 오전 리포트를 받을 이메일"
            className={`w-full pl-9 pr-3 py-2.5 text-sm border focus:outline-none ${
              dark
                ? 'bg-[#1E1E1C] border-[#4A4945] text-white placeholder:text-[#9A958C] focus:border-white'
                : 'bg-white border-[#141413] text-[#141413] placeholder:text-[#7A766E]'
            }`}
          />
        </div>
        {!compact && (
          <select
            value={role}
            onChange={(e) => setRole(e.target.value)}
            className={`px-3 py-2.5 text-xs border focus:outline-none ${
              dark
                ? 'bg-[#1E1E1C] border-[#4A4945] text-[#FAF7F2]'
                : 'bg-[#FAF7F2] border-[#E2DBD0] text-[#4A4945]'
            }`}
          >
            <option>1인 개발자 / 사이드프로젝트</option>
            <option>예비 창업자 / 1인 스튜디오</option>
            <option>PM / PO / 마케터</option>
            <option>초기 VC / 액셀러레이터</option>
          </select>
        )}
        <button
          type="submit"
          disabled={loading}
          className="inline-flex items-center justify-center gap-1.5 bg-[#0E6B4E] hover:bg-[#0A523B] text-white text-sm font-semibold px-5 py-2.5 shrink-0 transition-colors cursor-pointer disabled:opacity-50"
        >
          {loading ? '등록 중...' : '무료 주간 브리핑 구독'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
      {errorMsg && <div className="text-xs text-[#C84B31]">{errorMsg}</div>}
      <div className={`text-[11px] ${dark ? 'text-[#9A958C]' : 'text-[#7A766E]'}`}>
        매주 월요일 오전 7시 · 핵심 현지화 기회 TOP 3 무료 발송 · 언제든 1클릭 구독 취소
      </div>
    </form>
  );
}
