'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ROADMAPS } from '@/data/roadmaps';
import { useApp } from './AppProvider';

export function RoadmapClient() {
  const { state, hydrated, toggleRoadmapTask } = useApp();
  const [activeId, setActiveId] = useState(ROADMAPS[0].id);
  const rm = ROADMAPS.find((r) => r.id === activeId) || ROADMAPS[0];
  const allTasks = rm.weeks.flatMap((w) => w.tasks);
  const doneCount = hydrated ? allTasks.filter((t) => state.roadmapDone.includes(t.id)).length : 0;
  const pct = allTasks.length ? Math.round((doneCount / allTasks.length) * 100) : 0;

  return (
    <div className="page-wrap" style={{ maxWidth: 880 }}>
      <h1 style={{ margin: 0, fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Study Roadmaps</h1>
      <p style={{ color: 'var(--muted-foreground)', margin: '0.35rem 0 1.25rem' }}>
        Structured week-by-week checklists connecting MDX lessons, visualizers, flashcards, and quizzes.
      </p>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '1.1rem' }}>
        {ROADMAPS.map((r) => (
          <button key={r.id} onClick={() => setActiveId(r.id)} className={`btn ${r.id === rm.id ? 'btn-primary' : 'btn-outline'}`}>
            {r.title}
          </button>
        ))}
      </div>

      <div className="card" style={{ padding: '1.25rem', marginBottom: '1.1rem' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '0.55rem' }}>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.15rem' }}>{rm.title}</h2>
            <p style={{ margin: '0.2rem 0 0', fontSize: '0.84rem', color: 'var(--muted-foreground)' }}>{rm.subtitle}</p>
          </div>
          <span className="tnum" style={{ fontWeight: 800, color: 'var(--primary)' }}>{doneCount}/{allTasks.length} ({pct}%)</span>
        </div>
        <div className="progress-bar"><div className="progress-fill" style={{ width: `${pct}%`, background: 'var(--primary)' }} /></div>
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
        {rm.weeks.map((w) => (
          <div key={w.week} className="card" style={{ padding: '1.2rem' }}>
            <h3 style={{ margin: '0 0 0.75rem', fontSize: '1rem' }}>
              {w.week}: <span style={{ color: 'var(--muted-foreground)', fontWeight: 500 }}>{w.focus}</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem' }}>
              {w.tasks.map((t) => {
                const checked = hydrated && state.roadmapDone.includes(t.id);
                return (
                  <div
                    key={t.id}
                    style={{
                      display: 'flex',
                      flexWrap: 'wrap',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      padding: '0.6rem 0.75rem',
                      borderRadius: 8,
                      border: '1px solid var(--border)',
                      background: 'var(--background)'
                    }}
                  >
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', flex: 1, minWidth: 200 }}>
                      <input type="checkbox" checked={checked} onChange={() => toggleRoadmapTask(t.id)} style={{ width: 16, height: 16, accentColor: 'var(--primary)' }} />
                      <span style={{ fontSize: '0.88rem', textDecoration: checked ? 'line-through' : 'none', color: checked ? 'var(--muted-foreground)' : 'var(--foreground)' }}>
                        {t.label}
                      </span>
                    </label>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                      <span className="badge">{t.kind}</span>
                      <Link href={t.href} style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--link)' }}>Open →</Link>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
