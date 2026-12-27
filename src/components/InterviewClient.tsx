'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { INTERVIEW_QS, type InterviewQuestion } from '@/data/interview';
import { getTrack, TRACK_CATEGORIES, TRACKS, type TrackCategory } from '@/data/tracks';
import { useApp } from './AppProvider';
import { CodeBlock } from './mdx/CodeBlock';

export function InterviewClient({ initialTrack }: { initialTrack?: string }) {
  const params = useSearchParams();
  const { state, hydrated, gradeInterview, toggleBookmark } = useApp();

  const [track, setTrack] = useState(initialTrack || params.get('track') || 'all');
  const [activeCat, setActiveCat] = useState<'ALL' | TrackCategory>('ALL');
  const [diff, setDiff] = useState('all');
  const [status, setStatus] = useState('all');
  const [activeTag, setActiveTag] = useState('all');
  const [search, setSearch] = useState('');
  const [mode, setMode] = useState<'study' | 'list'>('study');
  const [studyIdx, setStudyIdx] = useState(0);
  const [revealed, setRevealed] = useState<Record<string, boolean>>({});
  const [hints, setHints] = useState<Record<string, boolean>>({});

  const availableTags = useMemo(() => {
    const counts = new Map<string, number>();
    INTERVIEW_QS.filter((q) => track === 'all' || q.trackId === track).forEach((q) => {
      q.tags.forEach((tag) => counts.set(tag, (counts.get(tag) || 0) + 1));
    });
    return [...counts.entries()].sort((a, b) => b[1] - a[1]).slice(0, 10).map(([tag]) => tag);
  }, [track]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return INTERVIEW_QS.filter((item) => {
      if (track !== 'all' && item.trackId !== track) return false;
      if (diff !== 'all' && item.difficulty !== diff) return false;
      if (activeTag !== 'all' && !item.tags.includes(activeTag)) return false;
      const st = hydrated ? state.iqStatus[item.id] || 'unseen' : 'unseen';
      if (status === 'due' && st === 'mastered') return false;
      if (status === 'again' && st !== 'again') return false;
      if (status === 'mastered' && st !== 'mastered') return false;
      if (status === 'bookmarked' && !state.bookmarks.includes(item.id)) return false;
      if (q && !(item.q.toLowerCase().includes(q) || item.a.toLowerCase().includes(q) || item.tags.some((t) => t.toLowerCase().includes(q)))) {
        return false;
      }
      return true;
    });
  }, [track, diff, status, activeTag, search, state, hydrated]);

  const scopePool = useMemo(
    () => INTERVIEW_QS.filter((q) => track === 'all' || q.trackId === track),
    [track]
  );
  const masteredCount = hydrated ? scopePool.filter((q) => state.iqStatus[q.id] === 'mastered').length : 0;
  const reviewCount = hydrated ? scopePool.filter((q) => state.iqStatus[q.id] === 'again').length : 0;

  const badgeFor = (id: string) => {
    const s = hydrated ? state.iqStatus[id] : undefined;
    if (s === 'mastered') return <span className="badge badge-success">Mastered</span>;
    if (s === 'again') return <span className="badge badge-error">Needs Review</span>;
    if (s === 'good') return <span className="badge badge-primary">Good</span>;
    return <span className="badge">Unseen</span>;
  };

  const renderAnswer = (item: InterviewQuestion) => (
    <div style={{ marginTop: '1rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
      <p style={{ margin: 0, lineHeight: 1.65 }}>{item.a}</p>
      {item.code && (
        <CodeBlock code={item.code} lang={item.trackId === 'dbms' ? 'sql' : item.trackId === 'python' ? 'python' : 'java'} />
      )}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.65rem' }}>
        <div className="callout callout-info" style={{ margin: 0 }}>
          <div className="callout-title">Likely Follow-Up</div>
          {item.followUp}
        </div>
        <div className="callout callout-warning" style={{ margin: 0 }}>
          <div className="callout-title">Common Pitfall</div>
          {item.pitfall}
        </div>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.5rem' }}>
        <span style={{ fontSize: '0.78rem', color: 'var(--muted-foreground)' }}>Rate recall:</span>
        <button className="btn btn-sm btn-danger-soft" onClick={() => { gradeInterview(item.id, 'again'); if (mode === 'study') setStudyIdx((i) => i + 1); }}>Again (Review)</button>
        <button className="btn btn-sm btn-primary-soft" onClick={() => { gradeInterview(item.id, 'good'); if (mode === 'study') setStudyIdx((i) => i + 1); }}>Good</button>
        <button className="btn btn-sm btn-success-soft" onClick={() => { gradeInterview(item.id, 'mastered'); if (mode === 'study') setStudyIdx((i) => i + 1); }}>Mastered ✓</button>
      </div>
    </div>
  );

  const safeIdx = filtered.length ? Math.min(studyIdx, filtered.length - 1) : 0;
  const activeCard = filtered[safeIdx];

  return (
    <div>
      {!initialTrack && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem', marginBottom: '1.1rem' }}>
          <div className="filter-tabs" aria-label="Filter interview categories">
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
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {TRACKS.filter((t) => activeCat === 'ALL' || t.category === activeCat).map((t) => {
              const cnt = INTERVIEW_QS.filter((q) => q.trackId === t.id).length;
              return (
                <Link key={t.id} href={`/interview/${t.id}`} className="badge" style={{ padding: '0.3rem 0.65rem' }}>
                  {t.shortName} ({cnt})
                </Link>
              );
            })}
          </div>
        </div>
      )}

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem', marginBottom: '0.9rem' }}>
        <div style={{ display: 'flex', gap: '0.5rem' }} className="tnum">
          <span className="badge badge-success">{masteredCount}/{scopePool.length} Mastered</span>
          <span className="badge badge-error">{reviewCount} To Review</span>
        </div>
        <span style={{ fontSize: '0.78rem', color: 'var(--muted-foreground)' }} className="tnum">
          Showing {filtered.length} question{filtered.length === 1 ? '' : 's'}
        </span>
      </div>

      {/* Filters */}
      <div className="card" style={{ padding: '0.8rem', display: 'flex', flexWrap: 'wrap', gap: '0.5rem', alignItems: 'center', marginBottom: '0.8rem' }}>
        <input className="input" style={{ flex: 1, minWidth: 160 }} placeholder="Search questions or tags..." value={search} onChange={(e) => { setSearch(e.target.value); setStudyIdx(0); }} />
        {!initialTrack && (
          <select className="select" value={track} onChange={(e) => { setTrack(e.target.value); setActiveTag('all'); setStudyIdx(0); }}>
            <option value="all">All Tracks</option>
            {TRACKS.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </select>
        )}
        <select className="select" value={diff} onChange={(e) => { setDiff(e.target.value); setStudyIdx(0); }}>
          <option value="all">All Levels</option>
          <option value="Fresher">Fresher</option>
          <option value="Mid-Level">Mid-Level</option>
          <option value="Senior">Senior</option>
        </select>
        <select className="select" value={status} onChange={(e) => { setStatus(e.target.value); setStudyIdx(0); }}>
          <option value="all">All Status</option>
          <option value="due">Due / Unseen</option>
          <option value="again">Needs Review</option>
          <option value="mastered">Mastered</option>
          <option value="bookmarked">Bookmarked</option>
        </select>
        <div style={{ display: 'inline-flex', border: '1px solid var(--border)', borderRadius: 8, overflow: 'hidden' }}>
          <button className={`btn btn-sm ${mode === 'study' ? 'btn-primary-soft' : ''}`} style={{ borderRadius: 0 }} onClick={() => setMode('study')}>Cards</button>
          <button className={`btn btn-sm ${mode === 'list' ? 'btn-primary-soft' : ''}`} style={{ borderRadius: 0, borderLeft: '1px solid var(--border)' }} onClick={() => setMode('list')}>List</button>
        </div>
      </div>

      {/* Sub-topic Tag Chips */}
      {availableTags.length > 0 && (
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1.1rem' }}>
          <button
            onClick={() => { setActiveTag('all'); setStudyIdx(0); }}
            className={`badge ${activeTag === 'all' ? 'badge-primary' : ''}`}
            style={{ cursor: 'pointer', padding: '0.25rem 0.6rem' }}
          >
            All Topics
          </button>
          {availableTags.map((tg) => (
            <button
              key={tg}
              onClick={() => { setActiveTag(tg); setStudyIdx(0); }}
              className={`badge ${activeTag === tg ? 'badge-primary' : ''}`}
              style={{ cursor: 'pointer', padding: '0.25rem 0.6rem' }}
            >
              {tg}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <div className="card" style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--muted-foreground)' }}>
          No questions match the current filters.
        </div>
      ) : mode === 'study' && activeCard ? (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
          <div className="tnum" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>
            <span>Card {safeIdx + 1} of {filtered.length}</span>
            <div style={{ display: 'flex', gap: '0.4rem' }}>
              <button className="btn btn-sm btn-outline" disabled={safeIdx === 0} onClick={() => setStudyIdx((i) => Math.max(0, i - 1))}>← Prev</button>
              <button className="btn btn-sm btn-outline" disabled={safeIdx >= filtered.length - 1} onClick={() => setStudyIdx((i) => i + 1)}>Next →</button>
            </div>
          </div>
          <div className="card" style={{ padding: '1.5rem' }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', gap: '0.5rem', marginBottom: '0.9rem' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                <span className="badge">{getTrack(activeCard.trackId)?.shortName}</span>
                <span className="badge">{activeCard.difficulty}</span>
                {activeCard.tags.map((tg) => <span key={tg} className="badge">{tg}</span>)}
                {badgeFor(activeCard.id)}
              </div>
              <button className="btn btn-sm btn-outline" onClick={() => toggleBookmark(activeCard.id)}>
                {hydrated && state.bookmarks.includes(activeCard.id) ? '★ Saved' : '☆ Save'}
              </button>
            </div>
            <h2 style={{ margin: '0 0 1rem', fontSize: '1.3rem', lineHeight: 1.38 }}>{activeCard.q}</h2>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
              <button className={`btn ${revealed[activeCard.id] ? 'btn-outline' : 'btn-primary'}`} onClick={() => setRevealed((r) => ({ ...r, [activeCard.id]: !r[activeCard.id] }))}>
                {revealed[activeCard.id] ? 'Hide Answer' : 'Reveal Answer'}
              </button>
              <button className="btn btn-outline" onClick={() => setHints((h) => ({ ...h, [activeCard.id]: !h[activeCard.id] }))}>
                {hints[activeCard.id] ? 'Hide Hint' : 'Show Hint'}
              </button>
            </div>
            {hints[activeCard.id] && (
              <div className="callout" style={{ marginTop: '0.85rem', marginBottom: 0 }}>
                <strong>Hint:</strong> {activeCard.hint}
              </div>
            )}
            {revealed[activeCard.id] && renderAnswer(activeCard)}
          </div>
        </div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {filtered.map((item) => (
            <div key={item.id} className="card" style={{ padding: '1.15rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: '0.75rem' }}>
                <div>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '0.4rem' }}>
                    <span className="badge">{getTrack(item.trackId)?.shortName}</span>
                    <span className="badge">{item.difficulty}</span>
                    {item.tags.map((tg) => <span key={tg} className="badge">{tg}</span>)}
                    {badgeFor(item.id)}
                  </div>
                  <h3 style={{ margin: 0, fontSize: '1.02rem' }}>{item.q}</h3>
                </div>
                <button className="btn btn-sm btn-outline" onClick={() => setRevealed((r) => ({ ...r, [item.id]: !r[item.id] }))}>
                  {revealed[item.id] ? 'Hide' : 'Reveal'}
                </button>
              </div>
              {revealed[item.id] && renderAnswer(item)}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
