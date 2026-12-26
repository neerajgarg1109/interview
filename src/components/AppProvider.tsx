'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';

export type ThemeMode = 'light' | 'dark';
export type FontScale = 'sm' | 'md' | 'lg';
export type RecallGrade = 'again' | 'good' | 'mastered';

export interface StoredState {
  theme: ThemeMode;
  fontScale: FontScale;
  completedLessons: string[]; // "trackId/slug"
  bookmarks: string[];
  lastLessonHref: string;
  iqStatus: Record<string, RecallGrade>;
  mistakes: string[];
  quizStats: { taken: number; correct: number; total: number };
  roadmapDone: string[];
  streakDays: number;
  lastVisitDate: string;
}

const STORAGE_KEY = 'stackpath_next_v1';

const defaultState: StoredState = {
  theme: 'light',
  fontScale: 'md',
  completedLessons: [],
  bookmarks: [],
  lastLessonHref: '/tutorials/dbms/transactions-acid',
  iqStatus: {},
  mistakes: [],
  quizStats: { taken: 0, correct: 0, total: 0 },
  roadmapDone: [],
  streakDays: 1,
  lastVisitDate: new Date().toISOString().slice(0, 10)
};

interface AppCtxValue {
  state: StoredState;
  hydrated: boolean;
  searchOpen: boolean;
  setSearchOpen: (v: boolean) => void;
  toggleTheme: () => void;
  cycleFontScale: () => void;
  toggleLessonComplete: (key: string) => void;
  toggleBookmark: (key: string) => void;
  setLastLessonHref: (href: string) => void;
  gradeInterview: (id: string, grade: RecallGrade) => void;
  recordQuizAnswer: (mcqId: string, correct: boolean) => void;
  finishQuizRun: (correct: number, total: number) => void;
  toggleRoadmapTask: (id: string) => void;
  resetProgress: () => void;
}

const AppCtx = createContext<AppCtxValue | null>(null);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [state, setState] = useState<StoredState>(defaultState);
  const [hydrated, setHydrated] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      let next = defaultState;
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<StoredState>;
        next = { ...defaultState, ...parsed };
      } else if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
        next = { ...defaultState, theme: 'dark' };
      }
      const today = new Date().toISOString().slice(0, 10);
      if (next.lastVisitDate !== today) {
        const diff = Math.round((new Date(today).getTime() - new Date(next.lastVisitDate).getTime()) / 86400000);
        next.streakDays = diff === 1 ? (next.streakDays || 0) + 1 : 1;
        next.lastVisitDate = today;
      }
      document.documentElement.dataset.theme = next.theme;
      setState(next);
    } catch {
      // ignore storage failures
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    document.documentElement.dataset.theme = state.theme;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore
    }
  }, [state, hydrated]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const toggleTheme = () => setState((s) => ({ ...s, theme: s.theme === 'dark' ? 'light' : 'dark' }));
  const cycleFontScale = () => {
    const order: FontScale[] = ['sm', 'md', 'lg'];
    setState((s) => ({ ...s, fontScale: order[(order.indexOf(s.fontScale) + 1) % order.length] }));
  };
  const toggleLessonComplete = (key: string) =>
    setState((s) => ({
      ...s,
      completedLessons: s.completedLessons.includes(key)
        ? s.completedLessons.filter((k) => k !== key)
        : [...s.completedLessons, key]
    }));
  const toggleBookmark = (key: string) =>
    setState((s) => ({
      ...s,
      bookmarks: s.bookmarks.includes(key) ? s.bookmarks.filter((k) => k !== key) : [...s.bookmarks, key]
    }));
  const setLastLessonHref = (href: string) =>
    setState((s) => (s.lastLessonHref === href ? s : { ...s, lastLessonHref: href }));
  const gradeInterview = (id: string, grade: RecallGrade) =>
    setState((s) => ({ ...s, iqStatus: { ...s.iqStatus, [id]: grade } }));
  const recordQuizAnswer = (mcqId: string, correct: boolean) =>
    setState((s) => ({
      ...s,
      mistakes: correct
        ? s.mistakes.filter((id) => id !== mcqId)
        : Array.from(new Set([...s.mistakes, mcqId]))
    }));
  const finishQuizRun = (correct: number, total: number) =>
    setState((s) => ({
      ...s,
      quizStats: {
        taken: s.quizStats.taken + 1,
        correct: s.quizStats.correct + correct,
        total: s.quizStats.total + total
      }
    }));
  const toggleRoadmapTask = (id: string) =>
    setState((s) => ({
      ...s,
      roadmapDone: s.roadmapDone.includes(id)
        ? s.roadmapDone.filter((x) => x !== id)
        : [...s.roadmapDone, id]
    }));
  const resetProgress = () =>
    setState((s) => ({ ...defaultState, theme: s.theme, fontScale: s.fontScale }));

  return (
    <AppCtx.Provider
      value={{
        state,
        hydrated,
        searchOpen,
        setSearchOpen,
        toggleTheme,
        cycleFontScale,
        toggleLessonComplete,
        toggleBookmark,
        setLastLessonHref,
        gradeInterview,
        recordQuizAnswer,
        finishQuizRun,
        toggleRoadmapTask,
        resetProgress
      }}
    >
      {children}
    </AppCtx.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppCtx);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
