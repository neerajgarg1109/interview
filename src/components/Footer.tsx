'use client';

import React from 'react';
import Link from 'next/link';
import { useApp } from './AppProvider';
import { BrandLogo } from './BrandLogo';

export function Footer() {
  const { resetProgress } = useApp();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem', alignItems: 'center' }}>
          <Link href="/" style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', color: 'var(--foreground)', fontWeight: 750 }}>
            <BrandLogo size={20} />
            <span>Tech Interview Ready</span>
          </Link>
          <span>• Zero ads • Version-tagged MDX • Active recall</span>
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
