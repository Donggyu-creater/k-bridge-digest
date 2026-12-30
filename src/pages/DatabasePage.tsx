import React, { useMemo, useState } from 'react';
import {
  Search,
  Lock,
  Download,
  Scale,
  Bookmark,
  LayoutGrid,
  Table2,
  ArrowUpRight,
  SlidersHorizontal,
} from 'lucide-react';
import type { Opportunity } from '../types';
import { useAuth } from '../context/AuthContext';
import { downloadProCsv } from '../lib/api';

interface DatabasePageProps {
  opportunities: Opportunity[];
  loading: boolean;
  onSelectOpportunity: (opp: Opportunity) => void;
  onCompare: (opps: Opportunity[]) => void;
  onOpenPricing: () => void;
}

export function DatabasePage({
  opportunities,
  loading,
  onSelectOpportunity,
  onCompare,
  onOpenPricing,
}: DatabasePageProps) {
  const { isPro, plansByOppId, toggleBookmark } = useAuth();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('전체');
  const [difficulty, setDifficulty] = useState('전체');
  const [competition, setCompetition] = useState('전체');
  const [accessFilter, setAccessFilter] = useState<'all' | 'free' | 'pro'>('all');
  const [sortBy, setSortBy] = useState<'score' | 'globalMrr' | 'krSearch' | 'solo'>('score');
  const [viewMode, setViewMode] = useState<'table' | 'cards'>('table');
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [csvError, setCsvError] = useState<string | null>(null);
  const [downloadingCsv, setDownloadingCsv] = useState(false);

  const categories = useMemo(
    () => ['전체', ...Array.from(new Set(opportunities.map((o) => o.category)))],
    [opportunities]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return opportunities
      .filter((o) => {
        if (category !== '전체' && o.category !== category) return false;
        if (difficulty !== '전체' && o.difficulty !== difficulty) return false;
        if (competition !== '전체' && o.competitionLevel !== competition) return false;
        if (accessFilter === 'free' && !o.isFeaturedFree) return false;
        if (accessFilter === 'pro' && o.isFeaturedFree) return false;
        if (q) {
          const hay = `${o.name} ${o.globalReference} ${o.oneLiner} ${o.category} ${(o.tags || []).join(' ')}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      })
      .sort((a, b) => {
        if (sortBy === 'globalMrr') return b.globalMrrUsd - a.globalMrrUsd;
        if (sortBy === 'krSearch') return b.krMonthlySearchVolume - a.krMonthlySearchVolume;
        if (sortBy === 'solo') return b.soloFeasibility - a.soloFeasibility;
        return b.opportunityScore - a.opportunityScore;
      });
  }, [opportunities, query, category, difficulty, competition, accessFilter, sortBy]);

  const toggleCompare = (id: string) => {
    setCompareIds((prev) => {
      if (prev.includes(id)) return prev.filter((x) => x !== id);
      if (prev.length >= 3) return [...prev.slice(1), id];
      return [...prev, id];
    });
  };

  const handleExportCsv = async () => {
    setCsvError(null);
    if (!isPro) {
      onOpenPricing();
      return;
    }
    setDownloadingCsv(true);
    try {
      await downloadProCsv();
    } catch (err: any) {
      setCsvError(err?.message || 'CSV 다운로드 중 오류가 발생했습니다.');
    } finally {
      setDownloadingCsv(false);
    }
  };

  const formatManRange = (minKrw: number, maxKrw: number) =>
    `₩${Math.round(minKrw / 10000).toLocaleString()}~${Math.round(maxKrw / 10000).toLocaleString()}만`;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Header */}
      <div className="border-b-2 border-[#141413] pb-5 flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="font-mono-data text-xs text-[#0E6B4E] font-bold uppercase tracking-wider mb-1">
            VERIFIED LOCALIZATION DATABASE · {opportunities.length} ITEMS
          </div>
          <h1 className="font-serif-editorial text-2xl sm:text-3xl font-bold text-[#141413]">
            해외 검증 마이크로 SaaS 한국 현지화 기회 DB
          </h1>
          <p className="text-sm text-[#4A4945] mt-1">
            글로벌 월 $10K+ 매출이 검증된 소프트웨어 중 국내 경쟁 공백이 큰 아이템만 한국 검색량·결제·법령 기준으로 스코어링했습니다.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => {
              const selected = opportunities.filter((o) => compareIds.includes(o.id));
              if (selected.length >= 2) onCompare(selected);
            }}
            disabled={compareIds.length < 2}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 border border-[#141413] bg-white hover:bg-[#F3EEE6] text-[#141413] disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
          >
            <Scale className="w-3.5 h-3.5 text-[#0E6B4E]" />
            선택 비교 ({compareIds.length}/3)
          </button>

          <button
            onClick={handleExportCsv}
            disabled={downloadingCsv}
            className="inline-flex items-center gap-1.5 text-xs font-semibold px-3.5 py-2 bg-[#141413] hover:bg-[#0E6B4E] text-white transition-colors cursor-pointer"
          >
            {!isPro && <Lock className="w-3 h-3 text-[#FBBF24]" />}
            <Download className="w-3.5 h-3.5" />
            {downloadingCsv ? '생성 중...' : '전체 시트 CSV 다운로드'}
          </button>
        </div>
      </div>

      {csvError && (
        <div className="text-xs text-[#C84B31] bg-[#FBECE8] border border-[#C84B31]/30 px-4 py-2.5">
          {csvError}
        </div>
      )}

      {/* Search & Filter Toolbar */}
      <div className="bg-white border border-[#E2DBD0] p-4 space-y-3">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-3">
          <div className="md:col-span-5 relative">
            <Search className="w-4 h-4 text-[#7A766E] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="제품명, 글로벌 레퍼런스(Quaderno, Senja 등), 키워드 검색..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-[#FAF7F2] border border-[#E2DBD0] focus:outline-none focus:border-[#141413]"
            />
          </div>

          <div className="md:col-span-7 flex flex-wrap items-center gap-2 justify-end">
            <div className="inline-flex items-center gap-1 text-xs text-[#7A766E] mr-1">
              <SlidersHorizontal className="w-3.5 h-3.5" />
            </div>
            <select
              value={difficulty}
              onChange={(e) => setDifficulty(e.target.value)}
              className="text-xs bg-[#FAF7F2] border border-[#E2DBD0] px-2.5 py-2 focus:outline-none"
            >
              <option value="전체">난이도: 전체</option>
              <option value="노코드/로코드">노코드/로코드</option>
              <option value="솔로 개발 2주">솔로 개발 2주</option>
            </select>

            <select
              value={competition}
              onChange={(e) => setCompetition(e.target.value)}
              className="text-xs bg-[#FAF7F2] border border-[#E2DBD0] px-2.5 py-2 focus:outline-none"
            >
              <option value="전체">경쟁 강도: 전체</option>
              <option value="공백">경쟁 공백</option>
              <option value="낮음">경쟁 낮음</option>
              <option value="보통">경쟁 보통</option>
            </select>

            <select
              value={accessFilter}
              onChange={(e) => setAccessFilter(e.target.value as any)}
              className="text-xs bg-[#FAF7F2] border border-[#E2DBD0] px-2.5 py-2 focus:outline-none"
            >
              <option value="all">열람: 전체</option>
              <option value="free">무료 대표 3건</option>
              <option value="pro">Pro 전용 DB</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as any)}
              className="text-xs bg-[#FAF7F2] border border-[#E2DBD0] px-2.5 py-2 font-medium focus:outline-none"
            >
              <option value="score">정렬: 기회 점수순</option>
              <option value="globalMrr">정렬: 글로벌 MRR순</option>
              <option value="krSearch">정렬: 한국 검색량순</option>
              <option value="solo">정렬: 1인 실행성순</option>
            </select>

            <div className="inline-flex border border-[#E2DBD0]">
              <button
                onClick={() => setViewMode('table')}
                className={`p-2 cursor-pointer ${
                  viewMode === 'table' ? 'bg-[#141413] text-white' : 'bg-white text-[#4A4945]'
                }`}
                title="테이블 보기"
              >
                <Table2 className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => setViewMode('cards')}
                className={`p-2 cursor-pointer ${
                  viewMode === 'cards' ? 'bg-[#141413] text-white' : 'bg-white text-[#4A4945]'
                }`}
                title="카드 보기"
              >
                <LayoutGrid className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-1.5 pt-2 border-t border-[#E2DBD0]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategory(cat)}
              className={`text-xs px-3 py-1 transition-colors cursor-pointer ${
                category === cat
                  ? 'bg-[#141413] text-white font-semibold'
                  : 'bg-[#FAF7F2] text-[#4A4945] hover:bg-[#F3EEE6]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Results */}
      {loading ? (
        <div className="py-16 text-center font-mono-data text-sm text-[#7A766E]">
          검증 기회 데이터베이스를 불러오는 중...
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-white border border-[#E2DBD0] p-12 text-center text-sm text-[#4A4945]">
          조건에 맞는 기회 아이템이 없습니다. 필터를 초기화해 보세요.
        </div>
      ) : viewMode === 'table' ? (
        <div className="bg-white border border-[#E2DBD0] overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <thead>
              <tr className="border-b-2 border-[#141413] bg-[#F3EEE6] font-mono-data text-[11px] uppercase tracking-wider text-[#4A4945]">
                <th className="p-3 text-center w-10">비교</th>
                <th className="p-3 text-left">현지화 기회 아이템</th>
                <th className="p-3 text-right">기회 점수</th>
                <th className="p-3 text-right">글로벌 검증</th>
                <th className="p-3 text-right">월 한국 검색량</th>
                <th className="p-3 text-center">경쟁 · 난이도</th>
                <th className="p-3 text-right">예상 한국 MRR</th>
                <th className="p-3 text-center w-20">상세</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E2DBD0]">
              {filtered.map((opp) => {
                const locked = Boolean(opp.locked && !opp.isFeaturedFree && !isPro);
                const selectedForCompare = compareIds.includes(opp.id);
                const bookmarked = Boolean(plansByOppId[opp.id]?.bookmarked);

                return (
                  <tr
                    key={opp.id}
                    className="hover:bg-[#FAF7F2] transition-colors group"
                  >
                    <td className="p-3 text-center">
                      <input
                        type="checkbox"
                        checked={selectedForCompare}
                        onChange={() => toggleCompare(opp.id)}
                        className="w-4 h-4 accent-[#0E6B4E] cursor-pointer"
                        aria-label={`${opp.name} 비교 선택`}
                      />
                    </td>
                    <td className="p-3 max-w-md">
                      <div className="flex items-center gap-1.5 mb-1">
                        <span className="font-mono-data text-[10px] px-1.5 py-0.5 bg-[#F3EEE6] text-[#4A4945]">
                          {opp.category}
                        </span>
                        {opp.isFeaturedFree ? (
                          <span className="font-mono-data text-[10px] px-1.5 py-0.5 bg-[#E6F4EF] text-[#0E6B4E] font-bold">
                            FREE 전문
                          </span>
                        ) : locked ? (
                          <span className="inline-flex items-center gap-0.5 font-mono-data text-[10px] px-1.5 py-0.5 bg-[#FBECE8] text-[#C84B31] font-semibold">
                            <Lock className="w-2.5 h-2.5" /> PRO
                          </span>
                        ) : (
                          <span className="font-mono-data text-[10px] px-1.5 py-0.5 bg-[#E6F4EF] text-[#0E6B4E]">
                            PRO 열람가능
                          </span>
                        )}
                        {bookmarked && (
                          <Bookmark className="w-3 h-3 text-[#141413] fill-current" />
                        )}
                      </div>
                      <button
                        onClick={() => onSelectOpportunity(opp)}
                        className="text-left font-serif-editorial font-bold text-[#141413] group-hover:text-[#0E6B4E] leading-snug cursor-pointer"
                      >
                        {opp.name}
                      </button>
                      <div className="text-xs text-[#7A766E] line-clamp-1 mt-0.5">
                        {opp.oneLiner}
                      </div>
                    </td>
                    <td className="p-3 text-right font-mono-data">
                      <span className="text-base font-bold text-[#0E6B4E]">
                        {opp.opportunityScore}
                      </span>
                      <span className="text-[11px] text-[#7A766E]">/100</span>
                    </td>
                    <td className="p-3 text-right">
                      <div className="font-mono-data font-semibold text-[#141413]">
                        {opp.globalMrrLabel}
                      </div>
                      <div className="text-[11px] text-[#7A766E]">{opp.globalReference}</div>
                    </td>
                    <td className="p-3 text-right font-mono-data text-[#141413]">
                      {opp.krMonthlySearchVolume.toLocaleString('ko-KR')}
                    </td>
                    <td className="p-3 text-center">
                      <span
                        className={`inline-block text-xs px-2 py-0.5 font-semibold ${
                          opp.competitionLevel === '공백'
                            ? 'bg-[#E6F4EF] text-[#0E6B4E]'
                            : opp.competitionLevel === '낮음'
                            ? 'bg-[#F3EEE6] text-[#141413]'
                            : 'bg-[#FBECE8] text-[#C84B31]'
                        }`}
                      >
                        {opp.competitionLevel}
                      </span>
                      <div className="text-[11px] text-[#7A766E] mt-0.5">{opp.difficulty}</div>
                    </td>
                    <td className="p-3 text-right font-mono-data font-semibold text-[#141413]">
                      {formatManRange(opp.estKrMrrMinKrw, opp.estKrMrrMaxKrw)}
                    </td>
                    <td className="p-3 text-center">
                      <button
                        onClick={() => onSelectOpportunity(opp)}
                        className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#0E6B4E] hover:underline cursor-pointer"
                      >
                        열기
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((opp) => {
            const locked = Boolean(opp.locked && !opp.isFeaturedFree && !isPro);
            const selectedForCompare = compareIds.includes(opp.id);
            const bookmarked = Boolean(plansByOppId[opp.id]?.bookmarked);

            return (
              <div
                key={opp.id}
                className="bg-white border border-[#E2DBD0] hover:border-[#141413] p-5 flex flex-col justify-between transition-colors"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2.5">
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono-data text-[10px] px-2 py-0.5 bg-[#F3EEE6] text-[#141413]">
                        {opp.category}
                      </span>
                      {opp.isFeaturedFree ? (
                        <span className="font-mono-data text-[10px] px-1.5 py-0.5 bg-[#E6F4EF] text-[#0E6B4E] font-bold">
                          FREE
                        </span>
                      ) : locked ? (
                        <span className="inline-flex items-center gap-0.5 font-mono-data text-[10px] px-1.5 py-0.5 bg-[#FBECE8] text-[#C84B31] font-semibold">
                          <Lock className="w-2.5 h-2.5" /> PRO
                        </span>
                      ) : null}
                    </div>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleBookmark(opp)}
                        className="text-[#7A766E] hover:text-[#141413] cursor-pointer"
                        title="북마크"
                      >
                        <Bookmark className={`w-4 h-4 ${bookmarked ? 'fill-[#141413] text-[#141413]' : ''}`} />
                      </button>
                      <span className="font-mono-data text-base font-bold text-[#0E6B4E]">
                        {opp.opportunityScore}
                      </span>
                    </div>
                  </div>

                  <button
                    onClick={() => onSelectOpportunity(opp)}
                    className="text-left font-serif-editorial text-lg font-bold text-[#141413] hover:text-[#0E6B4E] leading-snug mb-2 cursor-pointer"
                  >
                    {opp.name}
                  </button>
                  <p className="text-xs text-[#4A4945] leading-relaxed line-clamp-3 mb-4">
                    {opp.oneLiner}
                  </p>
                </div>

                <div className="space-y-3 border-t border-[#E2DBD0] pt-3">
                  <div className="grid grid-cols-2 gap-2 text-xs">
                    <div>
                      <span className="text-[#7A766E] block text-[10px]">글로벌 검증</span>
                      <span className="font-mono-data font-semibold text-[#141413]">
                        {opp.globalMrrLabel}
                      </span>
                    </div>
                    <div className="text-right">
                      <span className="text-[#7A766E] block text-[10px]">예상 한국 MRR</span>
                      <span className="font-mono-data font-semibold text-[#0E6B4E]">
                        {formatManRange(opp.estKrMrrMinKrw, opp.estKrMrrMaxKrw)}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between pt-2 border-t border-[#F3EEE6]">
                    <label className="inline-flex items-center gap-1.5 text-xs text-[#4A4945] cursor-pointer">
                      <input
                        type="checkbox"
                        checked={selectedForCompare}
                        onChange={() => toggleCompare(opp.id)}
                        className="accent-[#0E6B4E]"
                      />
                      비교 선택
                    </label>
                    <button
                      onClick={() => onSelectOpportunity(opp)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#141413] hover:text-[#0E6B4E] cursor-pointer"
                    >
                      스코어카드 보기 <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
