'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { Bookmark, CheckCircle2 } from 'lucide-react';
import { useApp } from './AppProvider';

export function LessonActions({
  lessonKey,
  href,
  trackId,
  trackName,
  mode
}: {
  lessonKey: string;
  href: string;
  trackId: string;
  trackName: string;
  mode: 'top' | 'bottom';
}) {
  const { state, hydrated, toggleLessonComplete, toggleBookmark, setLastLessonHref } = useApp();

  useEffect(() => {
    setLastLessonHref(href);
  }, [href, setLastLessonHref]);

  const isDone = hydrated && state.completedLessons.includes(lessonKey);
  const isBm = hydrated && state.bookmarks.includes(lessonKey);

  if (mode === 'top') {
    return (
      <button className="btn btn-sm btn-outline" onClick={() => toggleBookmark(lessonKey)} style={{ marginLeft: 'auto' }}>
        <Bookmark size={13} fill={isBm ? 'currentColor' : 'none'} />
        {isBm ? 'Saved' : 'Bookmark'}
      </button>
    );
  }

  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.75rem' }}>
      <button
        onClick={() => toggleLessonComplete(lessonKey)}
        className={`btn ${isDone ? 'btn-success-soft' : 'btn-primary'}`}
      >
        <CheckCircle2 size={16} />
        {isDone ? 'Completed — Undo' : 'Mark Lesson Complete'}
      </button>
      <Link href={`/interview?track=${trackId}`} style={{ fontSize: '0.84rem', fontWeight: 600, color: 'var(--link)' }}>
        Practice {trackName} interview Qs →
      </Link>
    </div>
  );
}
