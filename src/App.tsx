import React, { useEffect, useState, useCallback } from 'react';
import {
  Crown,
  LogIn,
  LogOut,
  Shield,
  Bookmark,
  ExternalLink,
  X,
  Megaphone,
} from 'lucide-react';
import { useAuth } from './context/AuthContext';
import { apiFetch } from './lib/api';
import type { Opportunity } from './types';
import { HomePage } from './pages/HomePage';
import { DatabasePage } from './pages/DatabasePage';
import { ReportPage } from './pages/ReportPage';
import { PricingPage } from './pages/PricingPage';
import { WorkspacePage } from './pages/WorkspacePage';
import { AdminPage } from './pages/AdminPage';
import { ScorecardDrawer } from './components/ScorecardDrawer';
import { CompareModal } from './components/CompareModal';
import { SponsorModal } from './components/SponsorModal';

function normalizeRoute(pathname: string): string {
  if (pathname.startsWith('/database')) return '/database';
  if (pathname.startsWith('/reports')) return pathname;
  if (pathname.startsWith('/workspace')) return '/workspace';
  if (pathname.startsWith('/pricing')) return '/pricing';
  if (pathname.startsWith('/admin')) return '/admin';
  return '/';
}

export default function App() {
  const {
    user,
    isPro,
    isAdmin,
    authFallbackUrl,
    authError,
    plansByOppId,
    signInWithGoogle,
    signOut,
    clearAuthError,
  } = useAuth();

  const [route, setRoute] = useState<string>(() => normalizeRoute(window.location.pathname));
  const [opportunities, setOpportunities] = useState<Opportunity[]>([]);
  const [loadingOpps, setLoadingOpps] = useState(true);
  const [selectedOpp, setSelectedOpp] = useState<Opportunity | null>(null);
  const [compareOpps, setCompareOpps] = useState<Opportunity[] | null>(null);
  const [showSponsorModal, setShowSponsorModal] = useState(false);

  const navigate = useCallback((nextRoute: string) => {
    setRoute(nextRoute);
    window.history.pushState({}, '', nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    const onPop = () => setRoute(normalizeRoute(window.location.pathname));
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const fetchOpportunities = useCallback(async () => {
    setLoadingOpps(true);
    try {
      const res = await apiFetch<{ items: Opportunity[] }>('/api/opportunities');
      const items = res.items || [];
      setOpportunities(items);

      // Keep open drawer in sync after Pro unlock
      setSelectedOpp((prev) => {
        if (!prev) return null;
        return items.find((i) => i.id === prev.id) || prev;
      });

      // Handle ?opp= query deep-link from newsletter emails
      const params = new URLSearchParams(window.location.search);
      const deepOppId = params.get('opp');
      if (deepOppId) {
        const match = items.find((i) => i.id === deepOppId);
        if (match) setSelectedOpp(match);
      }
    } catch (err) {
      console.error('Failed to fetch opportunities:', err);
    } finally {
      setLoadingOpps(false);
    }
  }, []);

  useEffect(() => {
    fetchOpportunities();
  }, [fetchOpportunities, user?.uid, isPro]);

  const savedCount = Object.values(plansByOppId).filter(
    (p) => p.bookmarked || (p.completedTaskIds?.length || 0) > 0
  ).length;

  const reportSlug = route.startsWith('/reports/')
    ? route.replace('/reports/', '') || 'issue-01'
    : 'issue-01';

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF7F2] text-[#141413]">
      {/* Auth / Embedded Webview Fallback Banner */}
      {(authError || authFallbackUrl) && (
        <div
          role="alert"
          className="bg-[#FBECE8] border-b border-[#C84B31] px-4 py-3 text-xs text-[#141413]"
        >
          <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-semibold text-[#C84B31]">{authError}</span>
              {authFallbackUrl && (
                <a
                  href={authFallbackUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 bg-[#141413] text-white px-3 py-1 font-semibold hover:bg-[#0E6B4E]"
                >
                  Open in Browser to Sign In
                  <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>
            <button onClick={clearAuthError} className="p-1 cursor-pointer" aria-label="닫기">
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Editorial Masthead */}
      <header className="bg-[#FAF7F2] border-b border-[#E2DBD0] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* Top Edition Bar */}
          <div className="flex items-center justify-between py-2 border-b border-[#E2DBD0] font-mono-data text-[11px] text-[#7A766E]">
            <div className="flex items-center gap-3">
              <span>VOL. 01 · NO. 01</span>
              <span className="hidden sm:inline">·</span>
              <span className="hidden sm:inline">글로벌 월 $10K+ 검증 마이크로 SaaS 한국 현지화 리포트</span>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setShowSponsorModal(true)}
                className="hover:text-[#141413] inline-flex items-center gap-1 cursor-pointer"
              >
                <Megaphone className="w-3 h-3 text-[#C84B31]" />
                B2B 스폰서십
              </button>
              {isAdmin && (
                <button
                  onClick={() => navigate('/admin')}
                  className="text-[#C84B31] font-bold inline-flex items-center gap-1 hover:underline cursor-pointer"
                >
                  <Shield className="w-3 h-3" />
                  어드민
                </button>
              )}
            </div>
          </div>

          {/* Main Nav Row */}
          <div className="py-3.5 flex flex-wrap items-center justify-between gap-4">
            <button
              onClick={() => navigate('/')}
              className="text-left group cursor-pointer"
            >
              <div className="font-serif-editorial text-2xl sm:text-3xl font-black tracking-tight text-[#141413] leading-none">
                K-Bridge <span className="text-[#0E6B4E]">Digest</span>
              </div>
            </button>

            <nav className="flex items-center gap-1 sm:gap-2 overflow-x-auto">
              {[
                { path: '/', label: '브리핑 홈' },
                { path: '/database', label: `검증 DB (${opportunities.length || 14})` },
                { path: '/reports/issue-01', label: '제1호 심층 리포트' },
                {
                  path: '/workspace',
                  label: savedCount > 0 ? `내 워크스페이스 (${savedCount})` : '내 워크스페이스',
                },
                { path: '/pricing', label: isPro ? 'Pro 멤버십' : 'Pro 업그레이드' },
              ].map((item) => {
                const active =
                  item.path === '/'
                    ? route === '/'
                    : route.startsWith(item.path.split('/').slice(0, 2).join('/'));
                return (
                  <button
                    key={item.path}
                    onClick={() => navigate(item.path)}
                    className={`px-3 py-1.5 text-xs sm:text-sm transition-colors whitespace-nowrap cursor-pointer ${
                      active
                        ? 'font-bold text-[#141413] border-b-2 border-[#141413]'
                        : 'text-[#4A4945] hover:text-[#141413]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </nav>

            <div className="flex items-center gap-2">
              {user ? (
                <div className="flex items-center gap-2">
                  {isPro ? (
                    <span className="inline-flex items-center gap-1 font-mono-data text-[11px] font-bold px-2.5 py-1 bg-[#E6F4EF] text-[#0E6B4E] border border-[#0E6B4E]/30">
                      <Crown className="w-3 h-3" />
                      PRO
                    </span>
                  ) : (
                    <button
                      onClick={() => navigate('/pricing')}
                      className="font-mono-data text-[11px] font-bold px-2.5 py-1 bg-[#FBECE8] text-[#C84B31] hover:bg-[#C84B31] hover:text-white transition-colors cursor-pointer"
                    >
                      Pro 체험
                    </button>
                  )}
                  <button
                    onClick={() => navigate('/workspace')}
                    className="hidden md:inline-flex items-center gap-1 text-xs text-[#4A4945] hover:text-[#141413] px-2 py-1 cursor-pointer"
                    title={user.email || ''}
                  >
                    <Bookmark className="w-3.5 h-3.5" />
                    <span className="max-w-[110px] truncate">
                      {user.displayName || user.email?.split('@')[0]}
                    </span>
                  </button>
                  <button
                    onClick={signOut}
                    className="p-1.5 text-[#7A766E] hover:text-[#141413] border border-[#E2DBD0] bg-white cursor-pointer"
                    title="로그아웃"
                  >
                    <LogOut className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={signInWithGoogle}
                  className="inline-flex items-center gap-1.5 bg-[#141413] hover:bg-[#0E6B4E] text-white text-xs font-semibold px-3.5 py-2 transition-colors cursor-pointer"
                >
                  <LogIn className="w-3.5 h-3.5" />
                  Google 로그인
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {route === '/' && (
          <HomePage
            opportunities={opportunities}
            isPro={isPro}
            onSelectOpportunity={setSelectedOpp}
            onNavigate={navigate}
            onOpenSponsor={() => setShowSponsorModal(true)}
          />
        )}
        {route === '/database' && (
          <DatabasePage
            opportunities={opportunities}
            loading={loadingOpps}
            onSelectOpportunity={setSelectedOpp}
            onCompare={(opps) => setCompareOpps(opps)}
            onOpenPricing={() => navigate('/pricing')}
          />
        )}
        {route.startsWith('/reports') && (
          <ReportPage
            initialSlug={reportSlug}
            onSelectOpportunity={setSelectedOpp}
            onOpenPricing={() => navigate('/pricing')}
          />
        )}
        {route === '/workspace' && (
          <WorkspacePage
            opportunities={opportunities}
            onSelectOpportunity={setSelectedOpp}
            onGoDatabase={() => navigate('/database')}
          />
        )}
        {route === '/pricing' && (
          <PricingPage
            onUnlocked={fetchOpportunities}
            onOpenSponsor={() => setShowSponsorModal(true)}
          />
        )}
        {route === '/admin' && (
          <AdminPage
            opportunities={opportunities}
            onOpportunitiesUpdated={fetchOpportunities}
          />
        )}
      </main>

      {/* Editorial Footer */}
      <footer className="border-t-2 border-[#141413] bg-[#F3EEE6] mt-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#4A4945]">
          <div>
            <div className="font-serif-editorial text-lg font-bold text-[#141413]">
              K-Bridge Digest
            </div>
            <p className="mt-1">
              글로벌에서 월 $10K+ 검증됐지만 한국엔 아직 경쟁자가 없는 마이크로 SaaS 기회 주간 데이터 리포트 &amp; DB
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <button onClick={() => navigate('/database')} className="hover:text-[#141413] cursor-pointer">
              검증 기회 DB
            </button>
            <button onClick={() => navigate('/reports/issue-01')} className="hover:text-[#141413] cursor-pointer">
              제1호 리포트
            </button>
            <button onClick={() => navigate('/pricing')} className="hover:text-[#141413] cursor-pointer">
              Pro 멤버십
            </button>
            <button onClick={() => setShowSponsorModal(true)} className="hover:text-[#141413] cursor-pointer">
              B2B 스폰서십
            </button>
            {isAdmin && (
              <button onClick={() => navigate('/admin')} className="text-[#C84B31] font-semibold cursor-pointer">
                어드민 콘솔
              </button>
            )}
          </div>
        </div>
      </footer>

      {/* Global Overlays */}
      {selectedOpp && (
        <ScorecardDrawer
          opportunity={selectedOpp}
          onClose={() => setSelectedOpp(null)}
          onOpenPricing={() => {
            setSelectedOpp(null);
            navigate('/pricing');
          }}
        />
      )}
      {compareOpps && (
        <CompareModal
          opportunities={compareOpps}
          isPro={isPro}
          onClose={() => setCompareOpps(null)}
          onOpenPricing={() => {
            setCompareOpps(null);
            navigate('/pricing');
          }}
          onSelectOpportunity={setSelectedOpp}
        />
      )}
      {showSponsorModal && <SponsorModal onClose={() => setShowSponsorModal(false)} />}
    </div>
  );
}
