'use client';

import React from 'react';
import { useApp } from './AppProvider';

export function Footer() {
  const { resetProgress } = useApp();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
          <strong style={{ color: 'var(--foreground)' }}>TechInterviewReady</strong>
          <span>Next.js App Router • MDX Authoring • Zero ads • Active recall</span>
        </div>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <span>Progress saved locally in browser</span>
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
