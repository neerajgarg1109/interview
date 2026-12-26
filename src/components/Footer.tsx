'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from './AppProvider';

export function Footer() {
  const { resetProgress } = useApp();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
          <strong style={{ color: 'var(--foreground)' }}>TechInterviewReady</strong>
          <span>Zero ads • Version-tagged MDX • Active recall</span>
        </div>
        <nav className="footer-links" aria-label="Footer">
          <Link href="/tutorials">Tutorials</Link>
          <Link href="/interview">Q&amp;As</Link>
          <Link href="/quiz">Quizzes</Link>
          <Link href="/playground">Playground</Link>
          <Link href="/roadmap">Roadmaps</Link>
          <a href="/sitemap.xml">Sitemap</a>
        </nav>
        <div style={{ display: 'flex', gap: '0.85rem', alignItems: 'center' }}>
          <span>Saved locally</span>
          <button
            onClick={resetProgress}
            style={{ textDecoration: 'underline', fontSize: '0.78rem', color: 'var(--muted-foreground)' }}
          >
            Reset progress
          </button>
        </div>
      </div>
    </footer>
  );
}
