'use client';

import React, { useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { PLAYGROUND_PRESETS, type PlaygroundLang } from '@/data/playground';
import { execMiniSql, type SqlResult } from '@/lib/sql-engine';

export function PlaygroundClient() {
  const params = useSearchParams();
  const initialKey = params.get('preset');
  const startPreset = initialKey && PLAYGROUND_PRESETS[initialKey] ? initialKey : 'js-event-loop';

  const [lang, setLang] = useState<PlaygroundLang>(PLAYGROUND_PRESETS[startPreset].lang);
  const [presetKey, setPresetKey] = useState(startPreset);
  const [code, setCode] = useState(PLAYGROUND_PRESETS[startPreset].code);
  const [logs, setLogs] = useState<{ level: string; text: string }[]>([]);
  const [sqlResult, setSqlResult] = useState<SqlResult | null>(null);
  const [sqlErr, setSqlErr] = useState<string | null>(null);
  const [htmlDoc, setHtmlDoc] = useState('');
  const [jsSrcDoc, setJsSrcDoc] = useState('');
  const [meta, setMeta] = useState('Click Run to execute.');
  const runIdRef = useRef(0);

  useEffect(() => {
    const onMsg = (ev: MessageEvent) => {
      if (!ev.data || ev.data.source !== 'stackpath-next-sandbox') return;
      if (ev.data.runId !== runIdRef.current) return;
      setLogs((prev) => [...prev, { level: ev.data.level, text: ev.data.text }]);
    };
    window.addEventListener('message', onMsg);
    return () => window.removeEventListener('message', onMsg);
  }, []);

  const switchLang = (next: PlaygroundLang) => {
    setLang(next);
    const first = Object.keys(PLAYGROUND_PRESETS).find((k) => PLAYGROUND_PRESETS[k].lang === next);
    if (first) {
      setPresetKey(first);
      setCode(PLAYGROUND_PRESETS[first].code);
    }
    setLogs([]); setSqlResult(null); setSqlErr(null); setHtmlDoc(''); setMeta('Ready');
  };

  const run = () => {
    const t0 = performance.now();
    if (lang === 'html') {
      setHtmlDoc(code);
      setMeta('rendered');
      return;
    }
    if (lang === 'sql') {
      try {
        const res = execMiniSql(code);
        setSqlResult(res);
        setSqlErr(null);
        setMeta(`${res.rows.length} rows • ${(performance.now() - t0).toFixed(1)}ms`);
      } catch (err) {
        setSqlResult(null);
        setSqlErr(err instanceof Error ? err.message : 'SQL Error');
        setMeta('error');
      }
      return;
    }
    const id = ++runIdRef.current;
    setLogs([]);
    const script = `<!DOCTYPE html><html><body><script>
      (function(){
        const send = (level, args) => {
          const text = args.map(a => {
            if (typeof a === 'object' && a !== null) {
              try { return JSON.stringify(a); } catch { return String(a); }
            }
            return String(a);
          }).join(' ');
          parent.postMessage({ source: 'stackpath-next-sandbox', runId: ${id}, level, text }, '*');
        };
        console.log = (...a) => send('log', a);
        console.warn = (...a) => send('log', a);
        console.error = (...a) => send('error', a);
        window.addEventListener('error', e => send('error', [e.message]));
        try {
          ${code.replace(/<\/script>/gi, '<\\/script>')}
        } catch (err) {
          send('error', [err.toString()]);
        }
      })();
    <\/script></body></html>`;
    setJsSrcDoc(script);
    setMeta(`executed • ${(performance.now() - t0).toFixed(1)}ms`);
  };

  const presetsForLang = Object.entries(PLAYGROUND_PRESETS).filter(([, v]) => v.lang === lang);

  return (
    <div className="page-wrap" style={{ maxWidth: 1200 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', justifyContent: 'space-between', gap: '0.85rem', marginBottom: '1rem' }}>
        <div>
          <h1 style={{ margin: 0, fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.02em' }}>Live Code Playground</h1>
          <p style={{ margin: '0.25rem 0 0', color: 'var(--muted-foreground)' }}>
            Sandboxed JS execution, instant HTML/CSS preview, and an in-memory SQL subset engine.
          </p>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
          <select
            className="select"
            value={presetKey}
            onChange={(e) => { setPresetKey(e.target.value); setCode(PLAYGROUND_PRESETS[e.target.value].code); }}
          >
            {presetsForLang.map(([k, v]) => <option key={k} value={k}>{v.label}</option>)}
          </select>
          <button className="btn btn-primary" onClick={run}>▶ Run (⌘↵)</button>
          <button className="btn btn-outline" onClick={() => setCode(PLAYGROUND_PRESETS[presetKey].code)}>Reset</button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '0.25rem', borderBottom: '1px solid var(--border)', marginBottom: '0.9rem' }}>
        {([['js', 'JavaScript'], ['html', 'HTML / CSS'], ['sql', 'SQL (Mini Engine)']] as const).map(([id, label]) => (
          <button
            key={id}
            onClick={() => switchLang(id)}
            style={{
              padding: '0.55rem 0.9rem',
              fontSize: '0.86rem',
              fontWeight: 600,
              borderBottom: lang === id ? '2px solid var(--primary)' : '2px solid transparent',
              color: lang === id ? 'var(--primary)' : 'var(--muted-foreground)'
            }}
          >
            {label}
          </button>
        ))}
      </div>

      {lang === 'sql' && (
        <div className="callout" style={{ marginTop: 0, marginBottom: '0.9rem', fontSize: '0.8rem' }}>
          <strong>Tables:</strong>{' '}
          <code className="code-font">users(id, name, track, xp)</code> •{' '}
          <code className="code-font">courses(id, title, level)</code> •{' '}
          <code className="code-font">enrollments(id, user_id, course_id, progress)</code>
        </div>
      )}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '1rem' }}>
        <div className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div className="code-head">
            <span style={{ fontWeight: 600 }}>Editor</span>
            <span className="code-font">{lang.toUpperCase()}</span>
          </div>
          <textarea
            value={code}
            onChange={(e) => setCode(e.target.value)}
            onKeyDown={(e) => { if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') { e.preventDefault(); run(); } }}
            spellCheck={false}
            className="code-font"
            style={{
              width: '100%',
              height: 380,
              padding: '1rem',
              border: 'none',
              outline: 'none',
              resize: 'vertical',
              background: 'transparent',
              fontSize: '0.84rem',
              lineHeight: 1.6
            }}
          />
        </div>

        <div className="card" style={{ overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
          <div className="code-head">
            <span style={{ fontWeight: 600 }}>{lang === 'html' ? 'Live Preview (Sandboxed)' : 'Output'}</span>
            <span className="code-font tnum">{meta}</span>
          </div>
          <div style={{ height: 380, overflow: 'auto', padding: lang === 'html' ? 0 : '0.85rem' }}>
            {lang === 'html' ? (
              htmlDoc ? (
                <iframe sandbox="allow-scripts" srcDoc={htmlDoc} style={{ width: '100%', height: '100%', border: 'none', background: '#fff' }} title="HTML preview" />
              ) : (
                <div style={{ padding: '1rem', fontSize: '0.84rem', color: 'var(--muted-foreground)', fontStyle: 'italic' }}>Click Run to render HTML/CSS preview.</div>
              )
            ) : lang === 'sql' ? (
              sqlErr ? (
                <div className="callout callout-warning" style={{ margin: 0 }}>{sqlErr}</div>
              ) : sqlResult ? (
                sqlResult.rows.length ? (
                  <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
                    <thead>
                      <tr style={{ background: 'color-mix(in srgb, var(--foreground) 5%, transparent)' }}>
                        {sqlResult.cols.map((c) => <th key={c} style={{ padding: '0.45rem 0.65rem', border: '1px solid var(--border)', textAlign: 'left' }}>{c}</th>)}
                      </tr>
                    </thead>
                    <tbody>
                      {sqlResult.rows.map((r, i) => (
                        <tr key={i}>
                          {sqlResult.cols.map((c) => (
                            <td key={c} style={{ padding: '0.45rem 0.65rem', border: '1px solid var(--border)', fontStyle: r[c] === null ? 'italic' : 'normal', color: r[c] === null ? 'var(--muted-foreground)' : undefined }}>
                              {r[c] === null ? 'NULL' : String(r[c])}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                ) : <div style={{ color: 'var(--muted-foreground)', fontStyle: 'italic', fontSize: '0.84rem' }}>0 rows returned.</div>
              ) : <div style={{ color: 'var(--muted-foreground)', fontStyle: 'italic', fontSize: '0.84rem' }}>Click Run to query the sample tables.</div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
                {logs.length === 0 && (
                  <div style={{ color: 'var(--muted-foreground)', fontStyle: 'italic', fontSize: '0.84rem' }}>Click Run to execute JavaScript in an isolated sandbox.</div>
                )}
                {logs.map((l, i) => (
                  <div
                    key={i}
                    className="code-font"
                    style={{
                      padding: '0.42rem 0.65rem',
                      borderRadius: 6,
                      border: '1px solid var(--border)',
                      background: 'var(--background)',
                      fontSize: '0.8rem',
                      color: l.level === 'error' ? 'var(--error)' : 'var(--foreground)',
                      whiteSpace: 'pre-wrap'
                    }}
                  >
                    {l.text}
                  </div>
                ))}
                {jsSrcDoc && <iframe key={runIdRef.current} sandbox="allow-scripts" srcDoc={jsSrcDoc} style={{ display: 'none' }} title="JS sandbox" />}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
