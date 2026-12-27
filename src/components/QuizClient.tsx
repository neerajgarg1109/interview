'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Check, Share2 } from 'lucide-react';
import { MCQS, type McqQuestion } from '@/data/mcqs';
import { getTrack, TRACK_CATEGORIES, TRACKS, type TrackCategory } from '@/data/tracks';
import { useApp } from './AppProvider';

interface QuizSession {
  questions: McqQuestion[];
  idx: number;
  answers: Record<number, number>;
  correct: number;
  startedAt: number;
  elapsedSec: number;
  timeLeft: number | null;
  finished: boolean;
}

export function QuizClient({ initialTrack = 'all' }: { initialTrack?: string }) {
  const { state, hydrated, recordQuizAnswer, finishQuizRun } = useApp();
  const [track, setTrack] = useState(initialTrack);
  const [activeCat, setActiveCat] = useState<'ALL' | TrackCategory>('ALL');
  const [length, setLength] = useState('10');
  const [session, setSession] = useState<QuizSession | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!session || session.finished || session.timeLeft === null) return;
    const id = setInterval(() => {
      setSession((prev) => {
        if (!prev || prev.finished || prev.timeLeft === null) return prev;
        if (prev.timeLeft <= 1) {
          finishQuizRun(prev.correct, prev.questions.length);
          return {
            ...prev,
            timeLeft: 0,
            finished: true,
            elapsedSec: Math.max(1, Math.round((Date.now() - prev.startedAt) / 1000))
          };
        }
        return { ...prev, timeLeft: prev.timeLeft - 1 };
      });
    }, 1000);
    return () => clearInterval(id);
  }, [session?.finished, session?.timeLeft !== null, finishQuizRun]);

  const start = (mistakesOnly = false) => {
    const pool = mistakesOnly
      ? MCQS.filter((q) => state.mistakes.includes(q.id))
      : track === 'all'
        ? [...MCQS]
        : MCQS.filter((q) => q.trackId === track);
    pool.sort(() => Math.random() - 0.5);
    const limit = mistakesOnly || length === 'all' ? pool.length : Math.min(Number(length), pool.length);
    const questions = pool.slice(0, limit);
    if (!questions.length) return;
    setSession({
      questions,
      idx: 0,
      answers: {},
      correct: 0,
      startedAt: Date.now(),
      elapsedSec: 0,
      timeLeft: !mistakesOnly && length === '10' ? 300 : null,
      finished: false
    });
  };

  const answer = (optIdx: number) => {
    if (!session || session.answers[session.idx] !== undefined) return;
    const q = session.questions[session.idx];
    const ok = optIdx === q.ans;
    recordQuizAnswer(q.id, ok);
    setSession({
      ...session,
      answers: { ...session.answers, [session.idx]: optIdx },
      correct: session.correct + (ok ? 1 : 0)
    });
  };

  const next = () => {
    if (!session) return;
    if (session.idx < session.questions.length - 1) {
      setSession({ ...session, idx: session.idx + 1 });
    } else {
      finishQuizRun(session.correct, session.questions.length);
      setSession({
        ...session,
        finished: true,
        elapsedSec: Math.max(1, Math.round((Date.now() - session.startedAt) / 1000))
      });
    }
  };

  if (!session) {
    return (
      <div className="page-wrap" style={{ maxWidth: 760 }}>
        <h1 style={{ margin: 0, fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
          {initialTrack === 'all' ? 'MCQ Quiz Lab' : `${getTrack(initialTrack)?.name || initialTrack} MCQ Quiz`}
        </h1>
        <p style={{ color: 'var(--muted-foreground)', margin: '0.35rem 0 1.4rem' }}>
          Practice B.Tech/MCA core subjects, Spring Boot 3.4, and languages. Missed questions automatically enter your Mistakes List.
        </p>
        <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem' }}>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted-foreground)' }}>
              Topic Track
              <select className="select" value={track} onChange={(e) => setTrack(e.target.value)}>
                <option value="all">All Tracks (Mixed)</option>
                {TRACKS.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
              </select>
            </label>
            <label style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem', fontSize: '0.78rem', fontWeight: 600, color: 'var(--muted-foreground)' }}>
              Session Length
              <select className="select" value={length} onChange={(e) => setLength(e.target.value)}>
                <option value="5">Quick 5 (untimed)</option>
                <option value="10">Standard 10 (5 min timer)</option>
                <option value="all">Full Bank ({track === 'all' ? MCQS.length : MCQS.filter((q) => q.trackId === track).length} max)</option>
              </select>
            </label>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
            <button className="btn btn-primary" onClick={() => start(false)}>Start Quiz</button>
            {hydrated && state.mistakes.length > 0 && (
              <button className="btn btn-danger-soft" onClick={() => start(true)}>
                Retry Mistakes ({state.mistakes.length})
              </button>
            )}
          </div>
        </div>

        <div className="stats-grid" style={{ gridTemplateColumns: 'repeat(3, minmax(0, 1fr))' }}>
          <div className="card stat-card"><div className="stat-label">Quizzes Taken</div><div className="stat-val tnum">{hydrated ? state.quizStats.taken : 0}</div></div>
          <div className="card stat-card"><div className="stat-label">Accuracy</div><div className="stat-val tnum">{hydrated && state.quizStats.total ? `${Math.round((state.quizStats.correct / state.quizStats.total) * 100)}%` : '—'}</div></div>
          <div className="card stat-card"><div className="stat-label">Open Mistakes</div><div className="stat-val tnum" style={{ color: 'var(--error)' }}>{hydrated ? state.mistakes.length : 0}</div></div>
        </div>

        <div className="card" style={{ padding: '1rem 1.15rem', marginTop: '1.1rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem', marginBottom: '0.7rem' }}>
            <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--muted-foreground)' }}>
              Practice by Subject
            </div>
            <div className="filter-tabs" aria-label="Filter quiz categories">
              <button
                className={`filter-chip ${activeCat === 'ALL' ? 'active' : ''}`}
                onClick={() => setActiveCat('ALL')}
              >
                All ({TRACKS.length})
              </button>
              {TRACK_CATEGORIES.map((cat) => {
                const count = TRACKS.filter((t) => t.category === cat).length;
                return (
                  <button
                    key={cat}
                    className={`filter-chip ${activeCat === cat ? 'active' : ''}`}
                    onClick={() => setActiveCat(cat)}
                  >
                    {cat} ({count})
                  </button>
                );
              })}
            </div>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {TRACKS.filter((t) => activeCat === 'ALL' || t.category === activeCat).map((t) => {
              const cnt = MCQS.filter((q) => q.trackId === t.id).length;
              return (
                <Link
                  key={t.id}
                  href={`/quiz/${t.id}`}
                  className={`btn btn-sm ${initialTrack === t.id ? 'btn-primary' : 'btn-outline'}`}
                >
                  {t.shortName} ({cnt})
                </Link>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  if (session.finished) {
    const pct = Math.round((session.correct / session.questions.length) * 100);
    const byTrack: Record<string, { ok: number; total: number }> = {};
    session.questions.forEach((q, i) => {
      byTrack[q.trackId] ??= { ok: 0, total: 0 };
      byTrack[q.trackId].total++;
      if (session.answers[i] === q.ans) byTrack[q.trackId].ok++;
    });
    const activeTrackName = track === 'all' ? 'Mixed CS' : (getTrack(track)?.shortName || track);
    const shareScore = async () => {
      const shareUrl = `${window.location.origin}${track === 'all' ? '/quiz' : `/quiz/${track}`}`;
      const text = `I scored ${session.correct}/${session.questions.length} (${pct}%) on the ${activeTrackName} MCQ Quiz at Tech Interview Ready!`;
      try {
        if (navigator.share) {
          await navigator.share({ title: `${activeTrackName} Quiz Score`, text, url: shareUrl });
          return;
        }
      } catch {
        // User canceled native share dialog; fall back gracefully
      }
      try {
        await navigator.clipboard.writeText(`${text} ${shareUrl}`);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      } catch {
        // Ignore clipboard denial in restricted contexts
      }
    };

    return (
      <div className="page-wrap" style={{ maxWidth: 760, display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
        <div className="card" style={{ padding: '2rem', textAlign: 'center' }}>
          <div style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--muted-foreground)', fontWeight: 700 }}>Quiz Complete</div>
          <div className="tnum" style={{ fontSize: '2.5rem', fontWeight: 800, margin: '0.3rem 0', color: pct >= 70 ? 'var(--success)' : 'var(--warning)' }}>
            {session.correct}/{session.questions.length} ({pct}%)
          </div>
          <p className="tnum" style={{ color: 'var(--muted-foreground)', margin: '0 0 1.2rem' }}>Elapsed: {session.elapsedSec}s</p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
            <button className="btn btn-primary" onClick={() => setSession(null)}>New Quiz</button>
            <button className="btn btn-outline" onClick={shareScore}>
              {copied ? <Check size={15} /> : <Share2 size={15} />}
              {copied ? 'Score Copied!' : 'Share Score'}
            </button>
            {state.mistakes.length > 0 && (
              <button className="btn btn-danger-soft" onClick={() => start(true)}>Retry Mistakes ({state.mistakes.length})</button>
            )}
          </div>
        </div>

        <div className="card" style={{ padding: '1.25rem' }}>
          <h2 style={{ margin: '0 0 0.85rem', fontSize: '1.05rem' }}>Breakdown by Track</h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
            {Object.entries(byTrack).map(([tid, b]) => {
              const p = Math.round((b.ok / b.total) * 100);
              const t = getTrack(tid);
              return (
                <div key={tid}>
                  <div className="tnum" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginBottom: '0.25rem' }}>
                    <span>{t?.name || tid}</span>
                    <strong>{b.ok}/{b.total} ({p}%)</strong>
                  </div>
                  <div className="progress-bar"><div className="progress-fill" style={{ width: `${p}%`, background: t?.accentColor || 'var(--primary)' }} /></div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    );
  }

  const q = session.questions[session.idx];
  const picked = session.answers[session.idx];
  const answered = picked !== undefined;
  const pct = Math.round(((session.idx + (answered ? 1 : 0)) / session.questions.length) * 100);

  return (
    <div className="page-wrap" style={{ maxWidth: 760, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
      <div className="tnum" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.82rem', color: 'var(--muted-foreground)' }}>
        <span>Question {session.idx + 1}/{session.questions.length} • {getTrack(q.trackId)?.shortName}</span>
        <div style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
          {session.timeLeft !== null && (
            <strong style={{ color: 'var(--warning)' }}>
              {Math.floor(session.timeLeft / 60)}:{String(session.timeLeft % 60).padStart(2, '0')}
            </strong>
          )}
          <button style={{ textDecoration: 'underline', fontSize: '0.8rem' }} onClick={() => setSession(null)}>Exit</button>
        </div>
      </div>
      <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%`, background: 'var(--primary)' }} /></div>

      <div className="card" style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        <h2 style={{ margin: 0, fontSize: '1.22rem', lineHeight: 1.4 }}>{q.q}</h2>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          {q.options.map((opt, i) => {
            let cls = 'btn btn-outline';
            if (answered) {
              if (i === q.ans) cls = 'btn btn-success-soft';
              else if (i === picked) cls = 'btn btn-danger-soft';
            }
            return (
              <button
                key={i}
                disabled={answered}
                onClick={() => answer(i)}
                className={cls}
                style={{ justifyContent: 'flex-start', textAlign: 'left', opacity: answered && i !== q.ans && i !== picked ? 0.55 : 1 }}
              >
                <span className="code-font" style={{ width: 22, height: 22, borderRadius: 999, border: '1px solid currentColor', display: 'inline-grid', placeItems: 'center', fontSize: '0.72rem', flexShrink: 0 }}>
                  {i + 1}
                </span>
                <span>{opt}</span>
              </button>
            );
          })}
        </div>
        {answered && (
          <>
            <div className={`callout ${picked === q.ans ? 'callout-tip' : 'callout-warning'}`} style={{ margin: 0 }}>
              <strong>{picked === q.ans ? 'Correct! ' : 'Not quite. '}</strong>{q.exp}
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
              <button className="btn btn-primary" onClick={next}>
                {session.idx < session.questions.length - 1 ? 'Next Question →' : 'View Results →'}
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
