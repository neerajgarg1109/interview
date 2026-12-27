'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { Search } from 'lucide-react';
import { TRACK_CATEGORIES, TRACKS, type TrackCategory } from '@/data/tracks';
import type { LessonSummary } from '@/lib/content';

export function TutorialsIndexClient({ lessons }: { lessons: LessonSummary[] }) {
  const [activeCategory, setActiveCategory] = useState<'ALL' | TrackCategory>('ALL');
  const [query, setQuery] = useState('');

  const q = query.trim().toLowerCase();

  const grouped = useMemo(() => {
    const cats = activeCategory === 'ALL' ? TRACK_CATEGORIES : [activeCategory];
    return cats
      .map((category) => {
        const tracks = TRACKS.filter((t) => t.category === category)
          .map((track) => {
            const trackItems = lessons.filter((l) => l.trackId === track.id);
            if (!q) return { track, items: trackItems };
            const trackMatch =
              track.name.toLowerCase().includes(q) ||
              track.shortName.toLowerCase().includes(q) ||
              track.summary.toLowerCase().includes(q);
            const items = trackMatch
              ? trackItems
              : trackItems.filter(
                  (l) =>
                    l.title.toLowerCase().includes(q) ||
                    l.summary.toLowerCase().includes(q) ||
                    (l.tags || []).some((tg) => tg.toLowerCase().includes(q))
                );
            return { track, items };
          })
          .filter((entry) => entry.items.length > 0);
        return { category, tracks };
      })
      .filter((g) => g.tracks.length > 0);
  }, [activeCategory, lessons, q]);

  const visibleLessons = grouped.reduce(
    (sum, g) => sum + g.tracks.reduce((s2, tr) => s2 + tr.items.length, 0),
    0
  );

  return (
    <div>
      {/* Category filter pills + search */}
      <div className="filter-bar" aria-label="Filter tutorial categories" style={{ marginBottom: '1.5rem' }}>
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
        <div style={{ position: 'relative', minWidth: 220, flex: '0 1 280px' }}>
          <Search size={14} style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--muted-foreground)' }} />
          <input
            className="input"
            style={{ width: '100%', paddingLeft: 30 }}
            placeholder="Filter lessons, topics, tags..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Filter tutorials"
          />
        </div>
      </div>

      <p className="tnum" style={{ margin: '-0.85rem 0 1.35rem', fontSize: '0.79rem', color: 'var(--muted-foreground)' }}>
        Showing {visibleLessons} of {lessons.length} static MDX lessons
      </p>

      {grouped.length === 0 ? (
        <div className="card" style={{ padding: '2.5rem', textAlign: 'center', color: 'var(--muted-foreground)' }}>
          No lessons match &ldquo;{query}&rdquo;. Try clearing the search or choosing another category.
        </div>
      ) : (
        grouped.map(({ category, tracks }) => (
          <section key={category} style={{ marginBottom: '2.25rem' }}>
            <h2 style={{ fontSize: '1.25rem', fontWeight: 750, marginBottom: '0.9rem', paddingBottom: '0.4rem', borderBottom: '1px solid var(--border)' }}>
              {category}
            </h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {tracks.map(({ track, items }) => (
                <div key={track.id} id={track.id}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.55rem', marginBottom: '0.6rem' }}>
                    <span style={{ width: 10, height: 10, borderRadius: 999, background: track.accentColor }} />
                    <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>{track.name}</h3>
                    <span className="badge code-font">{track.version}</span>
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.75rem', fontSize: '0.78rem', fontWeight: 600 }}>
                      <Link href={`/interview/${track.id}`} style={{ color: 'var(--link)' }}>Interview Qs →</Link>
                      <Link href={`/quiz/${track.id}`} style={{ color: 'var(--link)' }}>Quiz →</Link>
                    </div>
                  </div>
                  <div className="track-grid">
                    {items.map((l) => (
                      <Link key={l.href} href={l.href} className="card card-interactive track-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
                          <span className="badge">{l.level}</span>
                          <span className="tnum" style={{ fontSize: '0.74rem', color: 'var(--muted-foreground)' }}>{l.readMin} min</span>
                        </div>
                        <h4 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 700 }}>{l.title}</h4>
                        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--muted-foreground)', lineHeight: 1.5 }}>{l.summary}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))
      )}
    </div>
  );
}
