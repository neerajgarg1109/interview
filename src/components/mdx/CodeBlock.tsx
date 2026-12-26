'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Check, Copy, Play } from 'lucide-react';

function escHtml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function highlight(code: string, lang: string): string {
  const safe = escHtml(code);
  const l = lang.toLowerCase();
  if (l === 'sql') {
    return safe
      .replace(/(--[^\n]*)/g, '<span class="tok-com">$1</span>')
      .replace(/\b(SELECT|FROM|LEFT|RIGHT|INNER|FULL|OUTER|JOIN|ON|WHERE|GROUP BY|ORDER BY|HAVING|ASC|DESC|AS|COUNT|AVG|SUM|MIN|MAX|IS|NULL|BEGIN|UPDATE|SET|COMMIT|ROLLBACK|CREATE|INDEX|TABLE|PRIMARY|KEY|FOREIGN|REFERENCES|VALUES|INSERT|INTO|AND|OR|LIMIT|EXPLAIN|ANALYZE)\b/gi, '<span class="tok-kw">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="tok-num">$1</span>');
  }
  if (l === 'python' || l === 'py') {
    return safe
      .replace(/(#[^\n]*)/g, '<span class="tok-com">$1</span>')
      .replace(/(&quot;[^&]*?&quot;)/g, '<span class="tok-str">$1</span>')
      .replace(/\b(def|return|match|case|if|else|elif|for|in|yield|import|from|class|None|True|False|with|as)\b/g, '<span class="tok-kw">$1</span>')
      .replace(/\b(str|int|dict|list|object|float)\b/g, '<span class="tok-type">$1</span>')
      .replace(/\b(\d+)\b/g, '<span class="tok-num">$1</span>');
  }
  const parts = safe.split(/(\/\/[^\n]*|&quot;(?:\\.|[^&])*?&quot;|\b)/);
  const kws = new Set([
    'public', 'private', 'protected', 'static', 'final', 'sealed', 'interface', 'permits',
    'implements', 'extends', 'record', 'class', 'return', 'switch', 'case', 'default', 'try',
    'catch', 'finally', 'throw', 'throws', 'new', 'var', 'let', 'const', 'function', 'if',
    'else', 'for', 'while', 'true', 'false', 'null', 'void', 'int', 'long', 'boolean',
    'async', 'await', 'of', 'in', 'package', 'import', 'SELECT', 'FROM'
  ]);
  const types = new Set([
    'String', 'Integer', 'Long', 'Object', 'Map', 'HashMap', 'List', 'Set', 'Optional',
    'Thread', 'Duration', 'Executors', 'Files', 'Promise', 'ResponseEntity', 'ProblemDetail',
    'Course', 'CourseDto', 'CourseRepository', 'CourseService', 'UserDto', 'PaymentResult',
    'SecurityFilterChain', 'HttpSecurity', 'IllegalArgumentException', 'RuntimeException'
  ]);
  return parts
    .map((p) => {
      if (p.startsWith('//')) return `<span class="tok-com">${p}</span>`;
      if (p.startsWith('&quot;')) return `<span class="tok-str">${p}</span>`;
      if (kws.has(p) || /^@\w+$/.test(p)) return `<span class="tok-kw">${p}</span>`;
      if (types.has(p)) return `<span class="tok-type">${p}</span>`;
      if (/^\d+$/.test(p)) return `<span class="tok-num">${p}</span>`;
      return p;
    })
    .join('');
}

export function CodeBlock({
  code,
  lang = 'text',
  title,
  playgroundPreset
}: {
  code: string;
  lang?: string;
  title?: string;
  playgroundPreset?: string;
}) {
  const [copied, setCopied] = useState(false);

  const onCopy = () => {
    navigator.clipboard?.writeText(code).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <div className="code-box">
      <div className="code-head">
        <span className="code-font" style={{ fontWeight: 600 }}>
          {title || lang.toUpperCase()}
        </span>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
          {playgroundPreset && (
            <Link href={`/playground?preset=${playgroundPreset}`} className="btn btn-sm btn-primary-soft">
              <Play size={12} /> Run Live
            </Link>
          )}
          <button onClick={onCopy} className="btn btn-sm btn-outline" aria-label="Copy code">
            {copied ? <Check size={12} /> : <Copy size={12} />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
      <pre>
        <code dangerouslySetInnerHTML={{ __html: highlight(code, lang) }} />
      </pre>
    </div>
  );
}
