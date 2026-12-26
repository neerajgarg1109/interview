'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Search } from 'lucide-react';
import { TRACK_CATEGORIES, TRACKS } from '@/data/tracks';
import { INTERVIEW_QS } from '@/data/interview';
import type { LessonSummary } from '@/lib/content';
import { useApp } from './AppProvider';

export function HomeClient({ lessons }: { lessons: LessonSummary[] }) {
  const { state, hydrated, setSearchOpen } = useApp();

  const completedCount = hydrated ? state.completedLessons.length : 0;
  const masteredCount = hydrated
    ? Object.values(state.iqStatus).filter((v) => v === 'mastered').length
    : 0;
  const accuracy = hydrated && state.quizStats.total > 0
    ? `${Math.round((state.quizStats.correct / state.quizStats.total) * 100)}%`
    : '—';
  const lastLesson = lessons.find((l) => l.href === state.lastLessonHref) || lessons[0];

  return (
    <div className="page-wrap">
      {/* Hero */}
      <section className="hero-grid">
        <div>
          <h1 className="hero-title">
            CS fundamentals, Spring Boot &amp; modern engineering—authored cleanly in MDX.
          </h1>
          <p className="hero-lead">
            Built to replace cluttered tutorial farms with version-tagged guides across DBMS, OS, Computer Networks, Compiler Design, DAA, Spring Boot 3.4, Java 21 LTS, ES2025, and Python 3.13—paired with interactive visualizers, active-recall flashcards, timed MCQs, and live browser labs.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            <button className="btn btn-outline" onClick={() => setSearchOpen(true)} style={{ minWidth: 230, justifyContent: 'flex-start', color: 'var(--muted-foreground)', fontWeight: 500 }}>
              <Search size={15} />
              <span>Search DBMS, OS, Spring Boot...</span>
            </button>
            <Link href="/tutorials" className="btn btn-primary">
              Explore Curriculum <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        {lastLesson && (
          <div className="card" style={{ padding: '1.35rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.72rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--muted-foreground)' }}>
                Continue Learning
              </span>
              <span className="badge badge-primary">{lastLesson.version}</span>
            </div>
            <div>
              <div style={{ fontSize: '0.78rem', color: 'var(--muted-foreground)' }}>
                {TRACKS.find((t) => t.id === lastLesson.trackId)?.name}
              </div>
              <h2 style={{ margin: '0.2rem 0 0', fontSize: '1.2rem', fontWeight: 750 }}>{lastLesson.title}</h2>
              <p style={{ margin: '0.45rem 0 0', fontSize: '0.88rem', color: 'var(--muted-foreground)', lineHeight: 1.55 }}>
                {lastLesson.summary}
              </p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', paddingTop: '0.75rem', borderTop: '1px solid var(--border)', fontSize: '0.8rem' }}>
              <span className="tnum" style={{ color: 'var(--muted-foreground)' }}>
                {lastLesson.readMin} min • Verified {lastLesson.updated}
              </span>
              <Link href={lastLesson.href} style={{ fontWeight: 700, color: 'var(--primary)' }}>
                Resume →
              </Link>
            </div>
          </div>
        )}
      </section>

      {/* Progress Strip */}
      <section className="stats-grid">
        <div className="card stat-card">
          <div className="stat-label">MDX Lessons Completed</div>
          <div className="stat-val tnum">{completedCount}<span className="stat-sub">/{lessons.length}</span></div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Interview Qs Mastered</div>
          <div className="stat-val tnum">{masteredCount}<span className="stat-sub">/{INTERVIEW_QS.length}</span></div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Quiz Accuracy</div>
          <div className="stat-val tnum">{accuracy}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Study Streak</div>
          <div className="stat-val tnum">{hydrated ? state.streakDays : 1} <span className="stat-sub">day{state.streakDays === 1 ? '' : 's'}</span></div>
        </div>
      </section>

      {/* Categorized Curriculum Tracks */}
      {TRACK_CATEGORIES.map((category) => {
        const catTracks = TRACKS.filter((t) => t.category === category);
        return (
          <section key={category} style={{ marginTop: '2.25rem' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', marginBottom: '0.9rem' }}>
              <h2 style={{ margin: 0, fontSize: '1.28rem', fontWeight: 750, letterSpacing: '-0.02em' }}>{category}</h2>
              <span style={{ fontSize: '0.78rem', color: 'var(--muted-foreground)' }}>{catTracks.length} track{catTracks.length === 1 ? '' : 's'}</span>
            </div>
            <div className="track-grid">
              {catTracks.map((track) => {
                const tLessons = lessons.filter((l) => l.trackId === track.id);
                const done = hydrated
                  ? tLessons.filter((l) => state.completedLessons.includes(`${l.trackId}/${l.slug}`)).length
                  : 0;
                const pct = tLessons.length ? Math.round((done / tLessons.length) * 100) : 0;
                const iqCount = INTERVIEW_QS.filter((q) => q.trackId === track.id).length;
                const firstHref = tLessons[0]?.href || '/tutorials';
                return (
                  <Link key={track.id} href={firstHref} className="card card-interactive track-card">
                    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', gap: '0.5rem' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', minWidth: 0 }}>
                        <span style={{ width: 6, height: 34, borderRadius: 999, background: track.accentColor, flexShrink: 0 }} />
                        <div style={{ minWidth: 0 }}>
                          <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 750 }}>{track.name}</h3>
                          <div style={{ fontSize: '0.74rem', color: 'var(--muted-foreground)' }}>
                            {track.semesterHint || track.level}
                          </div>
                        </div>
                      </div>
                      <span className="badge code-font">{track.version}</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.86rem', color: 'var(--muted-foreground)', lineHeight: 1.55, flex: 1 }}>
                      {track.summary}
                    </p>
                    <div style={{ paddingTop: '0.3rem' }}>
                      <div className="tnum" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--muted-foreground)', marginBottom: '0.35rem' }}>
                        <span>{tLessons.length} MDX lesson{tLessons.length === 1 ? '' : 's'} • {iqCount} Q&amp;As</span>
                        <strong style={{ color: 'var(--foreground)' }}>{done}/{tLessons.length}</strong>
                      </div>
                      <div className="progress-bar">
                        <div className="progress-fill" style={{ width: `${pct}%`, background: track.accentColor }} />
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </section>
        );
      })}
    </div>
  );
}
