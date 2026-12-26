'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Menu, X } from 'lucide-react';
import type { LessonSummary } from '@/lib/content';
import { TRACKS } from '@/data/tracks';
import { useApp } from './AppProvider';

export function SidebarNav({
  lessons,
  activeKey
}: {
  lessons: LessonSummary[];
  activeKey: string;
}) {
  const { state, hydrated } = useApp();
  const [drawerOpen, setDrawerOpen] = useState(false);

  const renderGroups = (onClickItem?: () => void) =>
    TRACKS.map((track) => {
      const items = lessons.filter((l) => l.trackId === track.id);
      if (!items.length) return null;
      const doneCount = hydrated
        ? items.filter((l) => state.completedLessons.includes(`${l.trackId}/${l.slug}`)).length
        : 0;
      return (
        <div key={track.id} className="syllabus-group">
          <div className="syllabus-heading">
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
              <span style={{ width: 8, height: 8, borderRadius: 999, background: track.accentColor }} />
              {track.shortName}
            </span>
            <span className="tnum">{doneCount}/{items.length}</span>
          </div>
          <div>
            {items.map((l) => {
              const key = `${l.trackId}/${l.slug}`;
              const isDone = hydrated && state.completedLessons.includes(key);
              const isActive = key === activeKey;
              return (
                <Link
                  key={key}
                  href={l.href}
                  onClick={onClickItem}
                  className={`syllabus-link ${isActive ? 'active' : ''}`}
                >
                  <span style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', minWidth: 0 }}>
                    <span className={`check-dot ${isDone ? 'done' : ''}`}>✓</span>
                    <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{l.shortTitle}</span>
                  </span>
                  <span className="tnum" style={{ fontSize: '0.72rem', color: 'var(--muted-foreground)', flexShrink: 0 }}>
                    {l.readMin}m
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      );
    });

  return (
    <>
      <aside className="docs-sidebar" aria-label="Curriculum Syllabus">
        {renderGroups()}
      </aside>

      <div className="mobile-only" style={{ padding: '0.75rem 1rem 0' }}>
        <button className="btn btn-sm btn-outline" onClick={() => setDrawerOpen(true)}>
          <Menu size={14} /> Browse Syllabus
        </button>
      </div>

      {drawerOpen && (
        <>
          <div className="overlay" style={{ padding: 0 }} onClick={() => setDrawerOpen(false)} />
          <div className="drawer-panel">
            <div style={{ height: 56, padding: '0 1rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderBottom: '1px solid var(--border)' }}>
              <strong style={{ fontSize: '0.9rem' }}>Syllabus</strong>
              <button className="icon-btn" onClick={() => setDrawerOpen(false)} aria-label="Close syllabus">
                <X size={15} />
              </button>
            </div>
            <div style={{ flex: 1, overflowY: 'auto', padding: '0.9rem' }}>
              {renderGroups(() => setDrawerOpen(false))}
            </div>
          </div>
        </>
      )}
    </>
  );
}
