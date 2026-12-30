import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import {
  onAuthStateChanged,
  signInWithPopup,
  signOut as firebaseSignOut,
  type User,
} from 'firebase/auth';
import {
  collection,
  doc,
  onSnapshot,
  query,
  setDoc,
  where,
  type Unsubscribe,
} from 'firebase/firestore';
import { auth, db, googleProvider, handleFirestoreError, OperationType } from '../lib/firebase';
import { apiFetch } from '../lib/api';
import type { Opportunity, UserPlan, UserProfile } from '../types';

interface AuthContextValue {
  user: User | null;
  profile: UserProfile | null;
  isPro: boolean;
  isAdmin: boolean;
  authLoading: boolean;
  authFallbackUrl: string | null;
  authError: string | null;
  plansByOppId: Record<string, UserPlan>;
  signInWithGoogle: () => Promise<User | null>;
  signOut: () => Promise<void>;
  refreshProfile: () => Promise<void>;
  toggleBookmark: (opp: Opportunity) => Promise<void>;
  toggleChecklistTask: (opp: Opportunity, taskId: string) => Promise<void>;
  savePlanNotes: (opp: Opportunity, notes: string) => Promise<void>;
  clearAuthError: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isAdmin, setIsAdmin] = useState(false);
  const [authLoading, setAuthLoading] = useState(true);
  const [authFallbackUrl, setAuthFallbackUrl] = useState<string | null>(null);
  const [authError, setAuthError] = useState<string | null>(null);
  const [plansByOppId, setPlansByOppId] = useState<Record<string, UserPlan>>({});

  const syncUserWithServer = useCallback(async (fbUser: User) => {
    try {
      const data = await apiFetch<UserProfile>('/api/auth/sync', { method: 'POST' });
      setProfile(data);
      setIsAdmin(Boolean(data.isAdmin));
    } catch (err) {
      console.error('Auth sync error:', err);
    }
  }, []);

  useEffect(() => {
    let unsubProfile: Unsubscribe | null = null;
    let unsubPlans: Unsubscribe | null = null;

    const unsubAuth = onAuthStateChanged(auth, (fbUser) => {
      unsubProfile?.();
      unsubPlans?.();
      unsubProfile = null;
      unsubPlans = null;

      setUser(fbUser);

      if (!fbUser) {
        setProfile(null);
        setIsAdmin(false);
        setPlansByOppId({});
        setAuthLoading(false);
        return;
      }

      syncUserWithServer(fbUser).finally(() => setAuthLoading(false));

      // Listen to own user profile document (read-only on client)
      const userDocRef = doc(db, 'users', fbUser.uid);
      unsubProfile = onSnapshot(
        userDocRef,
        (snap) => {
          if (snap.exists()) {
            const d = snap.data() as UserProfile;
            setProfile((prev) => ({
              ...prev,
              ...d,
              isAdmin: prev?.isAdmin ?? false,
              isPro: d.plan === 'pro' || Boolean(prev?.isAdmin),
            }));
          }
        },
        (err) => {
          try {
            handleFirestoreError(err, OperationType.GET, `users/${fbUser.uid}`);
          } catch {
            // Logged in structured JSON format
          }
        }
      );

      // Listen to own localization execution plans & bookmarks
      const plansQuery = query(
        collection(db, 'userPlans'),
        where('ownerId', '==', fbUser.uid)
      );
      unsubPlans = onSnapshot(
        plansQuery,
        (snap) => {
          const map: Record<string, UserPlan> = {};
          snap.forEach((docSnap) => {
            const data = docSnap.data() as Omit<UserPlan, 'id'>;
            map[data.opportunityId] = { id: docSnap.id, ...data };
          });
          setPlansByOppId(map);
        },
        (err) => {
          try {
            handleFirestoreError(err, OperationType.LIST, 'userPlans');
          } catch {
            // Logged in structured JSON format
          }
        }
      );
    });

    return () => {
      unsubAuth();
      unsubProfile?.();
      unsubPlans?.();
    };
  }, [syncUserWithServer]);

  const signInWithGoogle = useCallback(async (): Promise<User | null> => {
    setAuthError(null);
    setAuthFallbackUrl(null);

    const standaloneUrl = new URL(window.location.href);
    if (standaloneUrl.hostname === '127.0.0.1') {
      standaloneUrl.hostname = 'localhost';
      window.location.replace(standaloneUrl.toString());
      return null;
    }

    const inIframe = window.self !== window.top;
    try {
      const result = await signInWithPopup(auth, googleProvider);
      await syncUserWithServer(result.user);
      return result.user;
    } catch (err: any) {
      const code = err?.code || '';
      if (
        inIframe ||
        [
          'auth/popup-blocked',
          'auth/popup-closed-by-user',
          'auth/cancelled-popup-request',
          'auth/unauthorized-domain',
        ].includes(code)
      ) {
        setAuthFallbackUrl(standaloneUrl.toString());
        setAuthError(
          code === 'auth/unauthorized-domain'
            ? '도메인 인증이 전파 중입니다. 잠시 후 새로고침하거나 새 브라우저 탭에서 로그인해 주세요.'
            : '팝업 로그인이 차단되었거나 내장 미리보기 창입니다. 새 브라우저 탭에서 열어 Google 로그인을 완료해 주세요.'
        );
      } else {
        setAuthError(err?.message || 'Google 로그인에 실패했습니다.');
      }
      return null;
    }
  }, [syncUserWithServer]);

  const signOut = useCallback(async () => {
    await firebaseSignOut(auth);
    setProfile(null);
    setIsAdmin(false);
    setPlansByOppId({});
  }, []);

  const refreshProfile = useCallback(async () => {
    if (auth.currentUser) {
      await syncUserWithServer(auth.currentUser);
    }
  }, [syncUserWithServer]);

  const upsertUserPlan = useCallback(
    async (
      opp: Opportunity,
      updater: (existing: UserPlan | undefined) => {
        bookmarked: boolean;
        completedTaskIds: string[];
        notes: string;
      }
    ) => {
      let currentUser = auth.currentUser;
      if (!currentUser) {
        currentUser = await signInWithGoogle();
        if (!currentUser) return;
      }

      const existing = plansByOppId[opp.id];
      const next = updater(existing);
      const docId = `${currentUser.uid}_${opp.id}`;
      const payload = {
        ownerId: currentUser.uid,
        opportunityId: opp.id,
        opportunityTitle: opp.name.slice(0, 160),
        bookmarked: next.bookmarked,
        completedTaskIds: next.completedTaskIds.slice(0, 30),
        notes: next.notes.slice(0, 2000),
        updatedAt: new Date().toISOString(),
      };

      try {
        await setDoc(doc(db, 'userPlans', docId), payload);
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `userPlans/${docId}`);
      }
    },
    [plansByOppId, signInWithGoogle]
  );

  const toggleBookmark = useCallback(
    async (opp: Opportunity) => {
      await upsertUserPlan(opp, (existing) => ({
        bookmarked: !existing?.bookmarked,
        completedTaskIds: existing?.completedTaskIds || [],
        notes: existing?.notes || '',
      }));
    },
    [upsertUserPlan]
  );

  const toggleChecklistTask = useCallback(
    async (opp: Opportunity, taskId: string) => {
      await upsertUserPlan(opp, (existing) => {
        const current = new Set(existing?.completedTaskIds || []);
        if (current.has(taskId)) {
          current.delete(taskId);
        } else {
          current.add(taskId);
        }
        return {
          bookmarked: existing?.bookmarked ?? true,
          completedTaskIds: Array.from(current),
          notes: existing?.notes || '',
        };
      });
    },
    [upsertUserPlan]
  );

  const savePlanNotes = useCallback(
    async (opp: Opportunity, notes: string) => {
      await upsertUserPlan(opp, (existing) => ({
        bookmarked: existing?.bookmarked ?? true,
        completedTaskIds: existing?.completedTaskIds || [],
        notes,
      }));
    },
    [upsertUserPlan]
  );

  const isPro = Boolean(isAdmin || profile?.plan === 'pro');

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        isPro,
        isAdmin,
        authLoading,
        authFallbackUrl,
        authError,
        plansByOppId,
        signInWithGoogle,
        signOut,
        refreshProfile,
        toggleBookmark,
        toggleChecklistTask,
        savePlanNotes,
        clearAuthError: () => {
          setAuthError(null);
          setAuthFallbackUrl(null);
        },
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
