'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Search } from 'lucide-react';
import { useApp } from './AppProvider';

export interface SearchEntry {
  type: 'Lesson' | 'Interview Q' | 'Playground';
  title: string;
  subtitle: string;
  href: string;
  keywords: string;
}

export function SearchModal({ entries }: { entries: SearchEntry[] }) {
  const router = useRouter();
  const { searchOpen, setSearchOpen } = useApp();
  const [query, setQuery] = useState('');
  const [activeIdx, setActiveIdx] = useState(0);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return entries.slice(0, 10);
    return entries
      .filter((e) => e.title.toLowerCase().includes(q) || e.keywords.toLowerCase().includes(q))
      .slice(0, 14);
  }, [entries, query]);

  if (!searchOpen) return null;

  const go = (href: string) => {
    setSearchOpen(false);
    setQuery('');
    setActiveIdx(0);
    router.push(href);
  };

  return (
    <div className="overlay" onClick={() => setSearchOpen(false)}>
      <div className="modal-card" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', padding: '0.85rem 1rem', borderBottom: '1px solid var(--border)' }}>
          <Search size={16} color="var(--muted-foreground)" />
          <input
            autoFocus
            value={query}
            onChange={(e) => { setQuery(e.target.value); setActiveIdx(0); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown') {
                e.preventDefault();
                setActiveIdx((i) => (i + 1) % Math.max(1, results.length));
              } else if (e.key === 'ArrowUp') {
                e.preventDefault();
                setActiveIdx((i) => (i - 1 + Math.max(1, results.length)) % Math.max(1, results.length));
              } else if (e.key === 'Enter' && results[activeIdx]) {
                go(results[activeIdx].href);
              }
            }}
            placeholder="Search DBMS, OS, CN, Compiler Design, DAA, Spring Boot, Java 21..."
            style={{ flex: 1, background: 'transparent', border: 'none', outline: 'none', fontSize: '0.92rem' }}
          />
          <button className="badge" onClick={() => setSearchOpen(false)}>Esc</button>
        </div>

        <div style={{ maxHeight: '56vh', overflowY: 'auto', padding: '0.45rem' }}>
          {results.length === 0 ? (
            <div style={{ padding: '1.75rem', textAlign: 'center', fontSize: '0.84rem', color: 'var(--muted-foreground)' }}>
              No matches found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((r, i) => (
              <button
                key={`${r.type}-${r.href}-${i}`}
                onClick={() => go(r.href)}
                onMouseEnter={() => setActiveIdx(i)}
                style={{
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '0.75rem',
                  textAlign: 'left',
                  padding: '0.62rem 0.78rem',
                  borderRadius: 8,
                  background: i === activeIdx ? 'color-mix(in srgb, var(--primary) 12%, transparent)' : 'transparent'
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontSize: '0.86rem', fontWeight: 600, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{r.title}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)' }}>{r.subtitle}</div>
                </div>
                <span className="badge">{r.type}</span>
              </button>
            ))
          )}
        </div>
        <div style={{ padding: '0.5rem 1rem', borderTop: '1px solid var(--border)', display: 'flex', justifyContent: 'space-between', fontSize: '0.72rem', color: 'var(--muted-foreground)' }}>
          <span>↑↓ navigate • Enter open • Esc close</span>
          <span className="tnum">{results.length} results</span>
        </div>
      </div>
    </div>
  );
}
