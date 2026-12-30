import React from 'react';
import { Bookmark, CheckCircle2, ArrowUpRight, ClipboardList, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import type { Opportunity } from '../types';

interface WorkspacePageProps {
  opportunities: Opportunity[];
  onSelectOpportunity: (opp: Opportunity) => void;
  onGoDatabase: () => void;
}

export function WorkspacePage({
  opportunities,
  onSelectOpportunity,
  onGoDatabase,
}: WorkspacePageProps) {
  const { user, plansByOppId, signInWithGoogle } = useAuth();
  const oppMap = new Map(opportunities.map((o) => [o.id, o]));
  const plans = Object.values(plansByOppId).sort((a, b) =>
    (b.updatedAt || '').localeCompare(a.updatedAt || '')
  );

  if (!user) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <div className="bg-white border-2 border-[#141413] p-8 sm:p-10 text-center">
          <ClipboardList className="w-10 h-10 text-[#0E6B4E] mx-auto mb-3" />
          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#141413] mb-2">
            내 14일 현지화 실행 워크스페이스
          </h1>
          <p className="text-sm text-[#4A4945] max-w-lg mx-auto mb-6 leading-relaxed">
            관심 있는 마이크로 SaaS 기회를 북마크하고, 14일 실행 체크리스트 진행률과 고객 인터뷰 메모를 계정별로 영구 보관하세요.
          </p>
          <button
            onClick={signInWithGoogle}
            className="inline-flex items-center gap-2 bg-[#141413] hover:bg-[#0E6B4E] text-white text-sm font-semibold px-6 py-3 transition-colors cursor-pointer"
          >
            <LogIn className="w-4 h-4" />
            Google 계정으로 로그인하기
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="border-b-2 border-[#141413] pb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <div className="font-mono-data text-xs text-[#0E6B4E] font-bold uppercase tracking-wider mb-1">
            PERSONAL EXECUTION WORKSPACE
          </div>
          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#141413]">
            내 북마크 &amp; 14일 실행 트래커
          </h1>
        </div>
        <div className="font-mono-data text-xs text-[#7A766E]">
          추적 중인 기회: <strong className="text-[#141413]">{plans.length}건</strong>
        </div>
      </div>

      {plans.length === 0 ? (
        <div className="bg-white border border-[#E2DBD0] p-10 text-center">
          <Bookmark className="w-8 h-8 text-[#7A766E] mx-auto mb-3" />
          <h2 className="font-serif-editorial text-xl font-bold text-[#141413] mb-2">
            아직 북마크하거나 진행 중인 기회가 없습니다
          </h2>
          <p className="text-sm text-[#4A4945] mb-5">
            검증 DB에서 마음에 드는 아이템을 열고 북마크하거나 14일 실행 체크리스트를 체크하면 이곳에 실시간으로 정리됩니다.
          </p>
          <button
            onClick={onGoDatabase}
            className="bg-[#0E6B4E] hover:bg-[#0A523B] text-white text-sm font-semibold px-5 py-2.5 cursor-pointer"
          >
            검증 기회 DB 탐색하기
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {plans.map((plan) => {
            const opp = oppMap.get(plan.opportunityId);
            const totalTasks = opp?.checklist14d?.length || 8;
            const doneCount = plan.completedTaskIds?.length || 0;
            const pct = Math.min(100, Math.round((doneCount / totalTasks) * 100));

            return (
              <div
                key={plan.id}
                className="bg-white border border-[#E2DBD0] hover:border-[#141413] p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="font-mono-data text-[11px] px-2 py-0.5 bg-[#F3EEE6] text-[#141413]">
                      {opp?.category || '마이크로 SaaS'}
                    </span>
                    <span className="font-mono-data text-xs font-bold text-[#0E6B4E]">
                      실행률 {pct}% ({doneCount}/{totalTasks})
                    </span>
                  </div>
                  <h3 className="font-serif-editorial text-lg font-bold text-[#141413] mb-2">
                    {opp?.name || plan.opportunityTitle}
                  </h3>
                  <div className="h-1.5 bg-[#F3EEE6] mb-3">
                    <div className="h-full bg-[#0E6B4E]" style={{ width: `${pct}%` }} />
                  </div>
                  {plan.notes ? (
                    <div className="bg-[#FAF7F2] border border-[#E2DBD0] p-3 text-xs text-[#4A4945] leading-relaxed mb-3 whitespace-pre-wrap">
                      {plan.notes}
                    </div>
                  ) : (
                    <p className="text-xs text-[#7A766E] mb-3">
                      작성된 실행 메모가 없습니다. 스코어카드에서 메모를 남겨보세요.
                    </p>
                  )}
                </div>

                <div className="flex items-center justify-between border-t border-[#E2DBD0] pt-3">
                  <span className="inline-flex items-center gap-1 text-[11px] text-[#7A766E]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#0E6B4E]" />
                    최근 업데이트: {new Date(plan.updatedAt).toLocaleDateString('ko-KR')}
                  </span>
                  {opp && (
                    <button
                      onClick={() => onSelectOpportunity(opp)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E6B4E] hover:underline cursor-pointer"
                    >
                      체크리스트 이어하기
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
