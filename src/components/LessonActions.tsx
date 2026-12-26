'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { Bookmark, Check, CheckCircle2, Share2 } from 'lucide-react';
import { useApp } from './AppProvider';

export function LessonActions({
  lessonKey,
  href,
  title,
  trackId,
  trackName,
  mode
}: {
  lessonKey: string;
  href: string;
  title?: string;
  trackId: string;
  trackName: string;
  mode: 'top' | 'bottom';
}) {
  const { state, hydrated, toggleLessonComplete, toggleBookmark, setLastLessonHref } = useApp();
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setLastLessonHref(href);
  }, [href, setLastLessonHref]);

  const isDone = hydrated && state.completedLessons.includes(lessonKey);
  const isBm = hydrated && state.bookmarks.includes(lessonKey);

  const shareLesson = async () => {
    const shareUrl = `${window.location.origin}${href}`;
    try {
      if (navigator.share) {
        await navigator.share({ title: title || trackName, url: shareUrl });
        return;
      }
    } catch {
      // User dismissed share dialog
    }
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard denial
    }
  };

  if (mode === 'top') {
    return (
      <div style={{ marginLeft: 'auto', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
        <button className="btn btn-sm btn-outline" onClick={shareLesson} aria-label="Share lesson link">
          {copied ? <Check size={13} /> : <Share2 size={13} />}
          {copied ? 'Copied' : 'Share'}
        </button>
        <button className="btn btn-sm btn-outline" onClick={() => toggleBookmark(lessonKey)}>
          <Bookmark size={13} fill={isBm ? 'currentColor' : 'none'} />
          {isBm ? 'Saved' : 'Bookmark'}
        </button>
      </div>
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
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', fontSize: '0.84rem', fontWeight: 600 }}>
        <Link href={`/quiz/${trackId}`} style={{ color: 'var(--link)' }}>
          {trackName} Quiz →
        </Link>
        <Link href={`/interview/${trackId}`} style={{ color: 'var(--link)' }}>
          {trackName} Interview Qs →
        </Link>
      </div>
    </div>
  );
}
