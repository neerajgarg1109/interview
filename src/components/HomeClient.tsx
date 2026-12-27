'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Layers, Search, Sparkles } from 'lucide-react';
import { TRACK_CATEGORIES, TRACKS } from '@/data/tracks';
import { INTERVIEW_QS } from '@/data/interview';
import { MCQS } from '@/data/mcqs';
import type { LessonSummary } from '@/lib/content';
import { useApp } from './AppProvider';

const VISUALIZER_LINKS = [
  { label: 'Double-Entry Ledger', track: 'HLD Case Studies', href: '/tutorials/faang-hld-cases/design-upi-stripe-payments-double-entry-ledger' },
  { label: 'RAG Eval Gate', track: 'LLM Evals / Agents', href: '/tutorials/prompt-eval-labs/hallucination-defense-grounding-rag-evals' },
  { label: 'Seat Hold Concurrency', track: 'HLD Case Studies', href: '/tutorials/faang-hld-cases/design-ticketmaster-flash-sale-seat-booking' },
  { label: 'Spark Shuffle & Skew', track: 'Spark / Airflow', href: '/tutorials/spark-airflow/spark-transformations-shuffles-joins-tuning' },
  { label: 'Kafka Consumer Groups', track: 'Kafka / Microsvc', href: '/tutorials/microservices-kafka/kafka-consumers-groups-delivery-semantics-dlq' },
  { label: 'CSS Flexbox & Grid', track: 'HTML5 / CSS3', href: '/tutorials/html-css/flexbox-css-grid-container-queries-responsive' },
  { label: 'Consistent Hashing Ring', track: 'System Design', href: '/tutorials/system-design/caching-queues-rate-limiting' },
  { label: 'RAG Hybrid Search & RRF', track: 'AI / LLM', href: '/tutorials/ai-llm/embeddings-vector-db-rag' },
  { label: 'TCP 3-Way Handshake', track: 'Networks', href: '/tutorials/cn/tcp-three-way-handshake' },
  { label: 'Git Merge vs Rebase', track: 'Git & Linux', href: '/tutorials/git-linux/git-internals-branching-rebase' },
  { label: 'HashMap Buckets', track: 'Java 21', href: '/tutorials/java/hashmap-internals' },
  { label: 'JS Event Loop', track: 'JS / TS', href: '/tutorials/javascript/event-loop-closures' },
  { label: 'SQL Joins Venn', track: 'DBMS', href: '/tutorials/dbms/sql-joins-indexing' },
  { label: 'CPU Scheduler Gantt', track: 'OS', href: '/tutorials/os/process-scheduling' },
  { label: 'Binary Search Stepper', track: 'DAA', href: '/tutorials/daa/asymptotic-analysis' }
];

export function HomeClient({ lessons }: { lessons: LessonSummary[] }) {
  const { state, hydrated, setSearchOpen } = useApp();
  const [activeCategory, setActiveCategory] = useState<'ALL' | (typeof TRACK_CATEGORIES)[number]>('ALL');
  const [query, setQuery] = useState('');

  const completedCount = hydrated ? state.completedLessons.length : 0;
  const masteredCount = hydrated
    ? Object.values(state.iqStatus).filter((v) => v === 'mastered').length
    : 0;
  const accuracy = hydrated && state.quizStats.total > 0
    ? `${Math.round((state.quizStats.correct / state.quizStats.total) * 100)}%`
    : '—';
  const lastLesson = lessons.find((l) => l.href === state.lastLessonHref) || lessons[0];

  const normalizedQuery = query.trim().toLowerCase();

  const filteredCategories = useMemo(() => {
    const cats = activeCategory === 'ALL' ? TRACK_CATEGORIES : [activeCategory];
    return cats
      .map((category) => ({
        category,
        tracks: TRACKS.filter((t) => {
          if (t.category !== category) return false;
          if (!normalizedQuery) return true;
          return (
            t.name.toLowerCase().includes(normalizedQuery) ||
            t.shortName.toLowerCase().includes(normalizedQuery) ||
            t.summary.toLowerCase().includes(normalizedQuery) ||
            t.version.toLowerCase().includes(normalizedQuery)
          );
        })
      }))
      .filter((g) => g.tracks.length > 0);
  }, [activeCategory, normalizedQuery]);

  const visibleVizLinks = useMemo(() => {
    const lessonHrefs = new Set(lessons.map((l) => l.href));
    return VISUALIZER_LINKS.filter((v) => lessonHrefs.has(v.href));
  }, [lessons]);

  return (
    <div className="page-wrap">
      {/* Hero */}
      <section className="hero-grid">
        <div>
          <div className="hero-eyebrow">
            <Sparkles size={13} />
            <span className="tnum">
              {TRACKS.length} tracks · {lessons.length} MDX guides · {INTERVIEW_QS.length} Q&amp;As · {MCQS.length} MCQs
            </span>
          </div>
          <h1 className="hero-title">
            CS fundamentals, cloud, AI/LLM &amp; system design—authored cleanly in MDX.
          </h1>
          <p className="hero-lead">
            Zero-clutter interview prep across B.Tech/MCA core subjects (DBMS, OS, CN, Compiler Design, DAA), PostgreSQL 17, MongoDB &amp; Redis, Spring Boot 3.4, Node.js &amp; APIs, React 19 &amp; Next.js 16, System Design, DevOps/K8s, Testing &amp; QA, AppSec &amp; Auth, AWS Cloud, AI/LLM &amp; RAG, Data Science &amp; ML, Git &amp; Linux, Behavioral &amp; HR, Java 21, Python 3.13, Go 1.24, C/C++23, and JS/TS—with interactive visualizers, flashcards, and timed quizzes.
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.65rem' }}>
            <button
              className="btn btn-outline"
              onClick={() => setSearchOpen(true)}
              style={{ minWidth: 230, justifyContent: 'flex-start', color: 'var(--muted-foreground)', fontWeight: 500 }}
            >
              <Search size={15} />
              <span>Search any topic... (⌘K)</span>
            </button>
            <Link href="/tutorials" className="btn btn-primary">
              Explore Curriculum <ArrowRight size={15} />
            </Link>
            <Link href="/roadmap" className="btn btn-outline">
              Study Roadmaps
            </Link>
          </div>
        </div>

        {lastLesson && (
          <div className="card hero-resume-card">
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: '0.5rem' }}>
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
          <div className="stat-val tnum">{accuracy}<span className="stat-sub"> ({MCQS.length} MCQs)</span></div>
        </div>
        <div className="card stat-card">
          <div className="stat-label">Study Streak</div>
          <div className="stat-val tnum">{hydrated ? state.streakDays : 1} <span className="stat-sub">day{state.streakDays === 1 ? '' : 's'}</span></div>
        </div>
      </section>

      {/* Interactive Visualizers Strip */}
      {visibleVizLinks.length > 0 && (
        <section className="card viz-strip">
          <div className="viz-strip-head">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', fontWeight: 750, fontSize: '0.9rem' }}>
              <Layers size={15} style={{ color: 'var(--primary)' }} />
              <span>Interactive Visualizers inside Lessons</span>
            </div>
            <span className="badge badge-primary tnum">{visibleVizLinks.length} live labs</span>
          </div>
          <div className="viz-chip-row">
            {visibleVizLinks.map((v) => (
              <Link key={v.href} href={v.href} className="viz-chip">
                <strong>{v.label}</strong>
                <span>{v.track}</span>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Filter Bar */}
      <section className="filter-bar" aria-label="Filter curriculum tracks">
        <div className="filter-tabs">
          <button
            className={`filter-chip ${activeCategory === 'ALL' ? 'active' : ''}`}
            onClick={() => setActiveCategory('ALL')}
          >
            All ({TRACKS.length})
          </button>
          {TRACK_CATEGORIES.map((cat) => {
            const count = TRACKS.filter((t) => t.category === cat).length;
            return (
              <button
                key={cat}
                className={`filter-chip ${activeCategory === cat ? 'active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat} ({count})
              </button>
            );
          })}
        </div>
        <div className="filter-search">
          <Search size={14} style={{ color: 'var(--muted-foreground)', flexShrink: 0 }} />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Filter tracks (e.g. AWS, RAG, Git)..."
            aria-label="Filter tracks"
          />
        </div>
      </section>

      {/* Categorized Curriculum Tracks */}
      {filteredCategories.length === 0 ? (
        <div className="card" style={{ padding: '2rem', textAlign: 'center', marginTop: '1.5rem', color: 'var(--muted-foreground)' }}>
          No tracks match <strong>{query}</strong>.{' '}
          <button
            style={{ color: 'var(--primary)', fontWeight: 600, textDecoration: 'underline' }}
            onClick={() => { setQuery(''); setActiveCategory('ALL'); }}
          >
            Reset filter
          </button>
        </div>
      ) : (
        filteredCategories.map(({ category, tracks: catTracks }) => (
          <section key={category} style={{ marginTop: '2rem' }}>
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
                const mcqCount = MCQS.filter((m) => m.trackId === track.id).length;
                const firstHref = tLessons[0]?.href || '/tutorials';
                return (
                  <article key={track.id} className="card card-interactive track-card">
                    <Link href={firstHref} style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem', flex: 1 }}>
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
                      <div>
                        <div className="tnum" style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--muted-foreground)', marginBottom: '0.35rem' }}>
                          <span>{tLessons.length} lesson{tLessons.length === 1 ? '' : 's'} • {iqCount} Q&amp;As • {mcqCount} MCQs</span>
                          <strong style={{ color: 'var(--foreground)' }}>{done}/{tLessons.length}</strong>
                        </div>
                        <div className="progress-bar">
                          <div className="progress-fill" style={{ width: `${pct}%`, background: track.accentColor }} />
                        </div>
                      </div>
                    </Link>
                    <div className="track-card-actions">
                      <Link href={firstHref} className="track-action-pill">
                        <BookOpen size={12} /> Lessons
                      </Link>
                      <Link href={`/interview/${track.id}`} className="track-action-pill">
                        Q&amp;A ({iqCount})
                      </Link>
                      <Link href={`/quiz/${track.id}`} className="track-action-pill">
                        <CheckCircle2 size={12} /> Quiz ({mcqCount})
                      </Link>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
