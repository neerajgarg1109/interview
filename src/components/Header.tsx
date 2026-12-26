'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Moon, Search, Sun, Terminal } from 'lucide-react';
import { useApp } from './AppProvider';

const NAV = [
  { href: '/', label: 'Home' },
  { href: '/tutorials', label: 'Tutorials' },
  { href: '/interview', label: 'Interview Prep' },
  { href: '/quiz', label: 'MCQ Quiz' },
  { href: '/playground', label: 'Playground' },
  { href: '/roadmap', label: 'Roadmap' }
];

export function Header({ totalLessons }: { totalLessons: number }) {
  const pathname = usePathname();
  const { state, hydrated, setSearchOpen, toggleTheme, cycleFontScale } = useApp();

  const isActive = (href: string) =>
    href === '/' ? pathname === '/' : pathname.startsWith(href);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link href="/" className="brand-link" aria-label="TechInterviewReady Home">
          <span className="brand-mark"><Terminal size={17} strokeWidth={2.5} /></span>
          <span className="brand-text">
            <span className="brand-title">TechInterviewReady</span>
            <span className="brand-sub">CS, Cloud &amp; AI Prep</span>
          </span>
        </Link>

        <nav className="nav-desktop" aria-label="Primary">
          {NAV.map((n) => (
            <Link key={n.href} href={n.href} className={`nav-pill ${isActive(n.href) ? 'active' : ''}`}>
              {n.label}
              {n.href === '/quiz' && hydrated && state.mistakes.length > 0 && (
                <span className="badge badge-error tnum" style={{ padding: '0 0.38rem', fontSize: '0.68rem' }}>
                  {state.mistakes.length}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <button className="icon-btn search-trigger" onClick={() => setSearchOpen(true)} aria-label="Search">
            <Search size={14} />
            <span className="brand-sub" style={{ marginTop: 0 }}>Search...</span>
            <kbd className="kbd">⌘K</kbd>
          </button>
          <button className="icon-btn" onClick={cycleFontScale} title="Cycle reading font size" aria-label="Cycle reading font size">
            Aa
          </button>
          <button className="icon-btn" onClick={toggleTheme} title="Toggle light/dark theme" aria-label="Toggle theme">
            {hydrated && state.theme === 'dark' ? <Sun size={14} /> : <Moon size={14} />}
          </button>
          <div className="progress-chip tnum" title="Lessons completed">
            <span className="dot-success" />
            <span>{hydrated ? state.completedLessons.length : 0}/{totalLessons}</span>
          </div>
        </div>
      </div>

      <nav className="nav-mobile" aria-label="Mobile">
        {NAV.map((n) => (
          <Link key={n.href} href={n.href} className={`nav-pill ${isActive(n.href) ? 'active' : ''}`}>
            {n.label}
            {n.href === '/quiz' && hydrated && state.mistakes.length > 0 && (
              <span className="badge badge-error tnum" style={{ padding: '0 0.34rem', fontSize: '0.66rem' }}>
                {state.mistakes.length}
              </span>
            )}
          </Link>
        ))}
      </nav>
    </header>
  );
}
