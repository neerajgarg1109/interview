'use client';

import React, { useMemo, useState } from 'react';

/* ---------- 1. JAVA HASHMAP BUCKET SIMULATOR ---------- */
function javaHash(str: string) {
  let h = 0;
  for (let i = 0; i < str.length; i++) {
    h = (Math.imul(31, h) + str.charCodeAt(i)) | 0;
  }
  const spread = h ^ (h >>> 16);
  return { raw: h, bucket: Math.abs(spread) & 7 };
}

export function HashMapVisualizer() {
  const [buckets, setBuckets] = useState<string[][]>(() => {
    const init: string[][] = Array.from({ length: 8 }, () => []);
    ['java', 'spring', 'sql', 'jvm'].forEach((k) => {
      init[javaHash(k).bucket].push(k);
    });
    return init;
  });
  const [input, setInput] = useState('');
  const [lastInfo, setLastInfo] = useState('Try inserting keys to inspect hash spreading and bucket chaining.');

  const addKey = (raw: string) => {
    const key = raw.trim();
    if (!key) return;
    const { raw: hash, bucket } = javaHash(key);
    setBuckets((prev) =>
      prev.map((arr, i) => (i === bucket && !arr.includes(key) ? [...arr, key] : arr))
    );
    setLastInfo(`"${key}" → hashCode ${hash} → bucket [${bucket}]`);
    setInput('');
  };

  const reset = () => {
    const init: string[][] = Array.from({ length: 8 }, () => []);
    ['java', 'spring', 'sql', 'jvm'].forEach((k) => init[javaHash(k).bucket].push(k));
    setBuckets(init);
    setLastInfo('Simulator reset to default keys.');
  };

  return (
    <div className="viz-box">
      <div className="viz-head">
        <div>
          <div className="viz-kicker">Interactive HashMap Bucket Simulator</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted-foreground)' }}>{lastInfo}</div>
        </div>
        <button className="btn btn-sm btn-outline" onClick={reset}>Reset</button>
      </div>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginBottom: '0.9rem' }}>
        <input
          className="input"
          style={{ flex: 1, minWidth: 160 }}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && addKey(input)}
          placeholder="Insert a key (e.g. docker, kafka, react)"
        />
        <button className="btn btn-sm btn-primary" onClick={() => addKey(input)}>Insert Key</button>
        <button
          className="btn btn-sm btn-outline"
          onClick={() => {
            const words = ['docker', 'kafka', 'redis', 'heap', 'stack', 'kotlin', 'jpa', 'acid', 'bcnf'];
            addKey(words[Math.floor(Math.random() * words.length)]);
          }}
        >
          + Random
        </button>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {buckets.map((items, idx) => (
          <div
            key={idx}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.6rem',
              padding: '0.48rem 0.7rem',
              borderRadius: 8,
              border: '1px solid var(--border)',
              background: 'var(--background)'
            }}
          >
            <span className="code-font tnum" style={{ width: 34, fontSize: '0.76rem', color: 'var(--muted-foreground)', fontWeight: 700 }}>
              [{idx}]
            </span>
            <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.35rem', flex: 1 }}>
              {items.length === 0 ? (
                <span style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', fontStyle: 'italic' }}>empty</span>
              ) : (
                items.map((k, nIdx) => (
                  <React.Fragment key={k}>
                    {nIdx > 0 && <span style={{ color: 'var(--muted-foreground)', fontSize: '0.78rem' }}>→</span>}
                    <span className={`badge code-font ${items.length >= 2 ? 'badge-warning' : 'badge-primary'}`}>{k}</span>
                  </React.Fragment>
                ))
              )}
            </div>
            {items.length >= 2 && <span className="badge badge-warning tnum">collision ×{items.length}</span>}
          </div>
        ))}
      </div>
      <p style={{ fontSize: '0.75rem', color: 'var(--muted-foreground)', margin: '0.7rem 0 0' }}>
        Real Java 8+ <code className="code-font">HashMap</code> starts at 16 buckets and treeifies a colliding bucket into a Red-Black Tree at <strong>8 nodes</strong> (if capacity ≥ 64).
      </p>
    </div>
  );
}

/* ---------- 2. JS EVENT LOOP STEPPER ---------- */
const EL_STEPS = [
  { label: 'Ready', stack: [], micro: [], macro: [], out: [], note: 'Click Next Step to trace Promise.then() vs setTimeout(fn, 0).' },
  { label: 'Sync Line 1', stack: ['console.log("1. sync")'], micro: [], macro: [], out: ['1. sync'], note: 'Synchronous calls execute immediately on the Call Stack.' },
  { label: 'Schedule Timer', stack: ['setTimeout(fn, 0)'], micro: [], macro: ['timer ("4. macro")'], out: ['1. sync'], note: 'The callback waits in the Macrotask Queue.' },
  { label: 'Queue Promise', stack: ['Promise.then(fn)'], micro: ['promise ("3. micro")'], macro: ['timer ("4. macro")'], out: ['1. sync'], note: 'Promise callbacks enter the higher-priority Microtask Queue.' },
  { label: 'Sync Line 4', stack: ['console.log("2. end")'], micro: ['promise ("3. micro")'], macro: ['timer ("4. macro")'], out: ['1. sync', '2. end'], note: 'All synchronous code finishes before any queue runs.' },
  { label: 'Drain Microtasks', stack: ['promise cb'], micro: [], macro: ['timer ("4. macro")'], out: ['1. sync', '2. end', '3. micro'], note: 'The Event Loop drains ALL microtasks before touching macrotasks.' },
  { label: 'Run Macrotask', stack: ['timer cb'], micro: [], macro: [], out: ['1. sync', '2. end', '3. micro', '4. macro'], note: 'Now one Macrotask dequeues and executes.' }
];

export function EventLoopVisualizer() {
  const [step, setStep] = useState(0);
  const s = EL_STEPS[step];
  const col = (title: string, items: string[], badgeCls: string) => (
    <div style={{ padding: '0.65rem', borderRadius: 8, border: '1px solid var(--border)', background: 'var(--background)' }}>
      <div style={{ fontSize: '0.73rem', fontWeight: 700, marginBottom: '0.45rem', color: 'var(--muted-foreground)' }}>{title}</div>
      {items.length === 0 ? (
        <div style={{ fontSize: '0.74rem', color: 'var(--muted-foreground)', fontStyle: 'italic' }}>empty</div>
      ) : (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
          {items.map((x) => <span key={x} className={`badge code-font ${badgeCls}`}>{x}</span>)}
        </div>
      )}
    </div>
  );

  return (
    <div className="viz-box">
      <div className="viz-head">
        <div>
          <div className="viz-kicker">Interactive Event Loop Trace</div>
          <div className="tnum" style={{ fontSize: '0.78rem', color: 'var(--muted-foreground)' }}>
            Step {step}/{EL_STEPS.length - 1}: <strong>{s.label}</strong>
          </div>
        </div>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button className="btn btn-sm btn-outline" disabled={step === 0} onClick={() => setStep((v) => Math.max(0, v - 1))}>← Back</button>
          <button className="btn btn-sm btn-primary" disabled={step === EL_STEPS.length - 1} onClick={() => setStep((v) => Math.min(EL_STEPS.length - 1, v + 1))}>Next →</button>
          <button className="btn btn-sm btn-outline" onClick={() => setStep(0)}>Reset</button>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.6rem' }}>
        {col('Call Stack', s.stack, 'badge-primary')}
        {col('Microtask Queue', s.micro, 'badge-success')}
        {col('Macrotask Queue', s.macro, 'badge-warning')}
        {col('Console Output', s.out, '')}
      </div>
      <div className="callout callout-info" style={{ marginTop: '0.75rem', marginBottom: 0 }}>{s.note}</div>
    </div>
  );
}

/* ---------- 3. SQL JOINS EXPLORER ---------- */
export function SqlJoinsVisualizer() {
  const [join, setJoin] = useState<'INNER' | 'LEFT' | 'RIGHT' | 'FULL'>('LEFT');
  const rows: Record<typeof join, [string, string][]> = {
    INNER: [['Aarav', 'Java 21 Core'], ['Maya', 'ES2025 Async']],
    LEFT: [['Aarav', 'Java 21 Core'], ['Maya', 'ES2025 Async'], ['Rohan', 'NULL']],
    RIGHT: [['Aarav', 'Java 21 Core'], ['Maya', 'ES2025 Async'], ['NULL', 'DBMS & Indexing']],
    FULL: [['Aarav', 'Java 21 Core'], ['Maya', 'ES2025 Async'], ['Rohan', 'NULL'], ['NULL', 'DBMS & Indexing']]
  };
  const desc: Record<typeof join, string> = {
    INNER: 'Only rows matching in BOTH tables are returned.',
    LEFT: 'Keeps every row from users; missing courses appear as NULL.',
    RIGHT: 'Keeps every row from courses; missing users appear as NULL.',
    FULL: 'Keeps all rows from both tables with NULL padding for unmatched sides.'
  };

  return (
    <div className="viz-box">
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem', marginBottom: '1rem' }}>
        {(['INNER', 'LEFT', 'RIGHT', 'FULL'] as const).map((j) => (
          <button key={j} onClick={() => setJoin(j)} className={`btn btn-sm ${join === j ? 'btn-primary' : 'btn-outline'}`}>
            {j} JOIN
          </button>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', alignItems: 'center' }}>
        <svg viewBox="0 0 220 130" style={{ width: '100%', maxWidth: 220, margin: '0 auto' }} role="img" aria-label={`${join} JOIN Venn`}>
          <defs><clipPath id="sqlClipL"><circle cx="84" cy="65" r="46" /></clipPath></defs>
          <circle cx="84" cy="65" r="46" fill={join === 'LEFT' || join === 'FULL' ? 'var(--primary)' : 'transparent'} fillOpacity="0.28" stroke="var(--foreground)" strokeOpacity="0.55" strokeWidth="1.5" />
          <circle cx="136" cy="65" r="46" fill={join === 'RIGHT' || join === 'FULL' ? 'var(--primary)' : 'transparent'} fillOpacity="0.28" stroke="var(--foreground)" strokeOpacity="0.55" strokeWidth="1.5" />
          <g clipPath="url(#sqlClipL)"><circle cx="136" cy="65" r="46" fill="var(--primary)" fillOpacity="0.62" /></g>
          <text x="56" y="69" fill="var(--foreground)" textAnchor="middle" fontWeight="700" fontSize="12">users</text>
          <text x="164" y="69" fill="var(--foreground)" textAnchor="middle" fontWeight="700" fontSize="12">courses</text>
        </svg>
        <div>
          <p style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)', margin: '0 0 0.6rem' }}>{desc[join]}</p>
          <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem' }}>
            <thead>
              <tr style={{ background: 'color-mix(in srgb, var(--foreground) 5%, transparent)' }}>
                <th style={{ padding: '0.45rem 0.65rem', border: '1px solid var(--border)' }}>u.name</th>
                <th style={{ padding: '0.45rem 0.65rem', border: '1px solid var(--border)' }}>c.title</th>
              </tr>
            </thead>
            <tbody>
              {rows[join].map((r, i) => (
                <tr key={i}>
                  <td style={{ padding: '0.45rem 0.65rem', border: '1px solid var(--border)', fontStyle: r[0] === 'NULL' ? 'italic' : 'normal', color: r[0] === 'NULL' ? 'var(--muted-foreground)' : undefined }}>{r[0]}</td>
                  <td style={{ padding: '0.45rem 0.65rem', border: '1px solid var(--border)', fontStyle: r[1] === 'NULL' ? 'italic' : 'normal', color: r[1] === 'NULL' ? 'var(--muted-foreground)' : undefined }}>{r[1]}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ---------- 4. OS CPU SCHEDULER GANTT VISUALIZER ---------- */
interface Proc { id: string; arrival: number; burst: number; color: string; }
const SAMPLE_PROCS: Proc[] = [
  { id: 'P1', arrival: 0, burst: 5, color: 'var(--chart-1)' },
  { id: 'P2', arrival: 1, burst: 3, color: 'var(--chart-2)' },
  { id: 'P3', arrival: 2, burst: 1, color: 'var(--chart-3)' },
  { id: 'P4', arrival: 3, burst: 4, color: 'var(--chart-4)' }
];

interface Slice { id: string; start: number; end: number; color: string; }

function schedule(algo: 'FCFS' | 'SJF' | 'RR', quantum: number) {
  const gantt: Slice[] = [];
  const finish: Record<string, number> = {};
  let time = 0;

  if (algo === 'FCFS') {
    for (const p of [...SAMPLE_PROCS].sort((a, b) => a.arrival - b.arrival)) {
      if (time < p.arrival) time = p.arrival;
      gantt.push({ id: p.id, start: time, end: time + p.burst, color: p.color });
      time += p.burst;
      finish[p.id] = time;
    }
  } else if (algo === 'SJF') {
    const rem = [...SAMPLE_PROCS];
    while (rem.length) {
      const avail = rem.filter((p) => p.arrival <= time).sort((a, b) => a.burst - b.burst);
      if (!avail.length) {
        time = Math.min(...rem.map((p) => p.arrival));
        continue;
      }
      const next = avail[0];
      gantt.push({ id: next.id, start: time, end: time + next.burst, color: next.color });
      time += next.burst;
      finish[next.id] = time;
      rem.splice(rem.findIndex((x) => x.id === next.id), 1);
    }
  } else {
    const left: Record<string, number> = {};
    SAMPLE_PROCS.forEach((p) => { left[p.id] = p.burst; });
    const queue: Proc[] = [];
    const added = new Set<string>();
    const enqueueArrived = () => {
      SAMPLE_PROCS.filter((p) => p.arrival <= time && !added.has(p.id)).forEach((p) => {
        queue.push(p);
        added.add(p.id);
      });
    };
    enqueueArrived();
    while (Object.values(left).some((v) => v > 0)) {
      if (!queue.length) {
        time++;
        enqueueArrived();
        continue;
      }
      const cur = queue.shift()!;
      const run = Math.min(quantum, left[cur.id]);
      gantt.push({ id: cur.id, start: time, end: time + run, color: cur.color });
      time += run;
      left[cur.id] -= run;
      enqueueArrived();
      if (left[cur.id] > 0) queue.push(cur);
      else finish[cur.id] = time;
    }
  }

  const metrics = SAMPLE_PROCS.map((p) => {
    const tat = finish[p.id] - p.arrival;
    const wt = tat - p.burst;
    return { ...p, finish: finish[p.id], tat, wt };
  });
  const avgWt = (metrics.reduce((a, b) => a + b.wt, 0) / metrics.length).toFixed(2);
  const avgTat = (metrics.reduce((a, b) => a + b.tat, 0) / metrics.length).toFixed(2);
  return { gantt, total: time, metrics, avgWt, avgTat };
}

export function CpuSchedulerVisualizer() {
  const [algo, setAlgo] = useState<'FCFS' | 'SJF' | 'RR'>('SJF');
  const [quantum, setQuantum] = useState(2);
  const sim = useMemo(() => schedule(algo, quantum), [algo, quantum]);

  return (
    <div className="viz-box">
      <div className="viz-head">
        <div>
          <div className="viz-kicker">Interactive OS CPU Scheduler</div>
          <div style={{ fontSize: '0.78rem', color: 'var(--muted-foreground)' }}>
            Compare Gantt timelines, Waiting Time, and Turnaround Time live.
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
          {(['FCFS', 'SJF', 'RR'] as const).map((a) => (
            <button key={a} onClick={() => setAlgo(a)} className={`btn btn-sm ${algo === a ? 'btn-primary' : 'btn-outline'}`}>
              {a === 'RR' ? 'Round Robin' : a}
            </button>
          ))}
          {algo === 'RR' && (
            <label style={{ fontSize: '0.75rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem', marginLeft: '0.3rem' }}>
              q={quantum}
              <input type="range" min={1} max={4} value={quantum} onChange={(e) => setQuantum(Number(e.target.value))} />
            </label>
          )}
        </div>
      </div>

      {/* Gantt Chart */}
      <div style={{ overflowX: 'auto', paddingBottom: '0.4rem' }}>
        <div style={{ display: 'flex', minWidth: 420, height: 46, borderRadius: 8, overflow: 'hidden', border: '1px solid var(--border)' }}>
          {sim.gantt.map((s, idx) => (
            <div
              key={idx}
              style={{
                width: `${((s.end - s.start) / sim.total) * 100}%`,
                background: s.color,
                color: '#ffffff',
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: '0.74rem',
                fontWeight: 700,
                borderRight: '1px solid rgba(255,255,255,0.28)'
              }}
              title={`${s.id}: ${s.start} → ${s.end}`}
            >
              <span>{s.id}</span>
              <span className="code-font tnum" style={{ fontSize: '0.68rem', opacity: 0.9 }}>{s.start}-{s.end}</span>
            </div>
          ))}
        </div>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.8rem', marginTop: '0.8rem' }}>
        <thead>
          <tr style={{ background: 'color-mix(in srgb, var(--foreground) 5%, transparent)' }}>
            <th style={{ padding: '0.45rem 0.6rem', border: '1px solid var(--border)' }}>Process</th>
            <th style={{ padding: '0.45rem 0.6rem', border: '1px solid var(--border)' }}>Arrival</th>
            <th style={{ padding: '0.45rem 0.6rem', border: '1px solid var(--border)' }}>Burst</th>
            <th style={{ padding: '0.45rem 0.6rem', border: '1px solid var(--border)' }}>Finish</th>
            <th style={{ padding: '0.45rem 0.6rem', border: '1px solid var(--border)' }}>Turnaround</th>
            <th style={{ padding: '0.45rem 0.6rem', border: '1px solid var(--border)' }}>Waiting</th>
          </tr>
        </thead>
        <tbody>
          {sim.metrics.map((m) => (
            <tr key={m.id} className="tnum">
              <td style={{ padding: '0.42rem 0.6rem', border: '1px solid var(--border)', fontWeight: 700 }}>{m.id}</td>
              <td style={{ padding: '0.42rem 0.6rem', border: '1px solid var(--border)' }}>{m.arrival}</td>
              <td style={{ padding: '0.42rem 0.6rem', border: '1px solid var(--border)' }}>{m.burst}</td>
              <td style={{ padding: '0.42rem 0.6rem', border: '1px solid var(--border)' }}>{m.finish}</td>
              <td style={{ padding: '0.42rem 0.6rem', border: '1px solid var(--border)' }}>{m.tat}</td>
              <td style={{ padding: '0.42rem 0.6rem', border: '1px solid var(--border)' }}>{m.wt}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="tnum" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '0.7rem', fontSize: '0.8rem' }}>
        <span>Avg Turnaround: <strong>{sim.avgTat}</strong></span>
        <span>Avg Waiting: <strong style={{ color: 'var(--primary)' }}>{sim.avgWt}</strong></span>
      </div>
    </div>
  );
}

/* ---------- 5. BINARY SEARCH STEPPER ---------- */
export function BinarySearchVisualizer() {
  const arr = [4, 9, 15, 23, 31, 42, 58, 67, 79, 91];
  const [target, setTarget] = useState(42);
  const [st, setSt] = useState({ low: 0, high: 9, mid: 4, steps: 1, found: false, done: false });

  const resetTo = (val: number) => {
    const mid = 4;
    setTarget(val);
    setSt({ low: 0, high: 9, mid, steps: 1, found: arr[mid] === val, done: arr[mid] === val });
  };

  const next = () => {
    if (st.done) return;
    if (arr[st.mid] === target) {
      setSt({ ...st, found: true, done: true });
      return;
    }
    const low = arr[st.mid] < target ? st.mid + 1 : st.low;
    const high = arr[st.mid] > target ? st.mid - 1 : st.high;
    if (low > high) {
      setSt({ ...st, low, high, done: true });
      return;
    }
    const mid = low + Math.floor((high - low) / 2);
    const found = arr[mid] === target;
    setSt({ low, high, mid, steps: st.steps + 1, found, done: found });
  };

  return (
    <div className="viz-box">
      <div className="viz-head">
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '0.8rem' }}>
          <span className="viz-kicker">Binary Search</span>
          <input type="number" className="input code-font tnum" style={{ width: 72, height: 30 }} value={target} onChange={(e) => resetTo(Number(e.target.value))} />
        </div>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button className="btn btn-sm btn-primary" disabled={st.done} onClick={next}>Next Step →</button>
          <button className="btn btn-sm btn-outline" onClick={() => resetTo(42)}>Reset</button>
        </div>
      </div>
      <div style={{ overflowX: 'auto' }}>
        <div style={{ display: 'flex', gap: '0.45rem', minWidth: 'max-content' }}>
          {arr.map((v, idx) => {
            const active = idx >= st.low && idx <= st.high;
            const isMid = idx === st.mid && !st.done;
            const isFound = st.found && idx === st.mid;
            const bg = isFound
              ? 'color-mix(in srgb, var(--success) 16%, transparent)'
              : isMid
                ? 'color-mix(in srgb, var(--primary) 16%, transparent)'
                : 'var(--background)';
            const border = isFound ? 'var(--success)' : isMid ? 'var(--primary)' : 'var(--border)';
            return (
              <div key={idx} style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.2rem', opacity: active || isFound ? 1 : 0.4 }}>
                <div className="code-font tnum" style={{ width: 42, height: 42, borderRadius: 8, border: `1.5px solid ${border}`, background: bg, display: 'grid', placeItems: 'center', fontWeight: 700 }}>{v}</div>
                <span className="code-font tnum" style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>{idx}</span>
                <span style={{ fontSize: '0.7rem', fontWeight: 700, height: 14, color: isFound ? 'var(--success)' : 'var(--primary)' }}>
                  {[idx === st.low && !st.done ? 'L' : '', idx === st.mid && !st.found ? 'M' : '', idx === st.high && !st.done ? 'H' : '', isFound ? '✓' : ''].filter(Boolean).join('/')}
                </span>
              </div>
            );
          })}
        </div>
      </div>
      <div className="tnum" style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)', marginTop: '0.6rem' }}>
        {st.found
          ? <strong style={{ color: 'var(--success)' }}>Found {target} at index {st.mid} in {st.steps} step(s)!</strong>
          : st.done
            ? <strong style={{ color: 'var(--error)' }}>{target} is not in the array.</strong>
            : `Step ${st.steps}: low=${st.low}, mid=${st.mid} (${arr[st.mid]}), high=${st.high}`}
      </div>
    </div>
  );
}

/* ============================================================================
   6. CONSISTENT HASHING RING VISUALIZER
============================================================================ */
const CH_KEYS = [
  { key: 'user:101', pos: 24 },
  { key: 'cart:88', pos: 72 },
  { key: 'sess:4f', pos: 118 },
  { key: 'feed:9', pos: 162 },
  { key: 'order:55', pos: 214 },
  { key: 'tok:aa', pos: 268 },
  { key: 'img:77', pos: 309 },
  { key: 'cfg:12', pos: 344 }
];

const CH_COLORS = ['var(--chart-1)', 'var(--chart-2)', 'var(--chart-3)', 'var(--chart-5)'];

export function ConsistentHashingVisualizer() {
  const [nodeCount, setNodeCount] = useState(3);
  const [vnodes, setVnodes] = useState(2);

  const ringPoints = Array.from({ length: nodeCount }, (_, ni) =>
    Array.from({ length: vnodes }, (_, vi) => ({
      node: ni,
      label: `N${ni + 1}`,
      pos: (ni * 97 + vi * 149 + 35) % 360
    }))
  )
    .flat()
    .sort((a, b) => a.pos - b.pos);

  const assignConsistent = (pos: number, count: number) => {
    const pts = Array.from({ length: count }, (_, ni) =>
      Array.from({ length: vnodes }, (_, vi) => ({
        node: ni,
        pos: (ni * 97 + vi * 149 + 35) % 360
      }))
    )
      .flat()
      .sort((a, b) => a.pos - b.pos);
    return (pts.find((p) => p.pos >= pos) || pts[0]).node;
  };

  const baseCount = 3;
  let movedConsistent = 0;
  let movedModulo = 0;
  const assignments = CH_KEYS.map((k, idx) => {
    const curC = assignConsistent(k.pos, nodeCount);
    const baseC = assignConsistent(k.pos, baseCount);
    const curM = idx % nodeCount;
    const baseM = idx % baseCount;
    if (curC !== baseC) movedConsistent += 1;
    if (curM !== baseM) movedModulo += 1;
    return { ...k, node: curC, moved: curC !== baseC };
  });

  const cx = 110;
  const cy = 110;
  const r = 82;
  const pt = (deg: number, radius = r) => {
    const rad = ((deg - 90) * Math.PI) / 180;
    return { x: cx + radius * Math.cos(rad), y: cy + radius * Math.sin(rad) };
  };

  return (
    <div className="viz-box">
      <div className="viz-head">
        <span className="viz-kicker">Consistent Hashing Ring</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', alignItems: 'center' }}>
          {[2, 3, 4].map((n) => (
            <button key={n} className={`btn btn-sm ${nodeCount === n ? 'btn-primary' : 'btn-outline'}`} onClick={() => setNodeCount(n)}>
              {n} nodes
            </button>
          ))}
          <button
            className={`btn btn-sm ${vnodes === 2 ? 'btn-primary-soft' : 'btn-outline'}`}
            onClick={() => setVnodes((v) => (v === 1 ? 2 : 1))}
          >
            VNodes: {vnodes}×
          </button>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(210px, 230px) 1fr', gap: '1rem', alignItems: 'center' }}>
        <svg viewBox="0 0 220 220" style={{ width: '100%', maxWidth: 220, height: 'auto', margin: '0 auto', display: 'block' }} aria-label="Consistent hashing ring">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--border)" strokeWidth="3" />
          <text x={cx} y={cy - 4} textAnchor="middle" fontSize="11" fontWeight="700" fill="var(--foreground)">0° – 360°</text>
          <text x={cx} y={cy + 12} textAnchor="middle" fontSize="9.5" fill="var(--muted-foreground)">clockwise lookup</text>
          {assignments.map((k) => {
            const p = pt(k.pos, r - 14);
            return (
              <g key={k.key}>
                <circle cx={p.x} cy={p.y} r="4.5" fill={CH_COLORS[k.node]} opacity={k.moved ? 1 : 0.72} />
                {k.moved && <circle cx={p.x} cy={p.y} r="7.5" fill="none" stroke="var(--warning)" strokeWidth="1.5" />}
              </g>
            );
          })}
          {ringPoints.map((np, i) => {
            const p = pt(np.pos, r);
            const lp = pt(np.pos, r + 15);
            return (
              <g key={`${np.label}-${i}`}>
                <circle cx={p.x} cy={p.y} r="7" fill={CH_COLORS[np.node]} stroke="var(--card)" strokeWidth="2" />
                <text x={lp.x} y={lp.y + 3} textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--foreground)">{np.label}</text>
              </g>
            );
          })}
        </svg>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', fontSize: '0.8rem' }}>
            <span className="badge badge-success tnum">Consistent remapped: {movedConsistent}/{CH_KEYS.length}</span>
            <span className="badge badge-warning tnum">Modulo (hash % N) remapped: {movedModulo}/{CH_KEYS.length}</span>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(128px, 1fr))', gap: '0.35rem' }}>
            {assignments.map((k) => (
              <div
                key={k.key}
                className="code-font tnum"
                style={{
                  fontSize: '0.73rem',
                  padding: '0.32rem 0.5rem',
                  borderRadius: 6,
                  border: `1px solid ${k.moved ? 'var(--warning)' : 'var(--border)'}`,
                  background: 'var(--card)',
                  display: 'flex',
                  justifyContent: 'space-between',
                  gap: '0.3rem'
                }}
              >
                <span>{k.key}</span>
                <strong style={{ color: CH_COLORS[k.node] }}>N{k.node + 1}</strong>
              </div>
            ))}
          </div>
          <div style={{ fontSize: '0.77rem', color: 'var(--muted-foreground)' }}>
            Baseline comparison vs <strong>3 nodes</strong>: moving to {nodeCount} nodes only reshuffles ~1/N keys on a consistent hash ring instead of nearly every key under modulo hashing.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   7. RAG HYBRID SEARCH & RRF PIPELINE VISUALIZER
============================================================================ */
const RAG_DOCS = [
  { id: 'D1', title: 'Error E-4012: Refresh Token Skew', bm25Rank: 1, denseRank: 4, rerankScore: 0.96, snippet: 'Exact code match E-4012: clock skew > 30s rejects JWT.' },
  { id: 'D2', title: 'OAuth Session Expiry & Clock Drift', bm25Rank: 4, denseRank: 1, rerankScore: 0.91, snippet: 'Semantic match: NTP drift breaks auth verification.' },
  { id: 'D3', title: 'Auth Middleware Retry Guide', bm25Rank: 2, denseRank: 2, rerankScore: 0.88, snippet: 'Balances both keyword and meaning across auth flows.' },
  { id: 'D4', title: 'API Rate-Limit Headers (429)', bm25Rank: 3, denseRank: 5, rerankScore: 0.34, snippet: 'Mentions "error code" frequently but wrong failure mode.' }
];

export function RagPipelineVisualizer() {
  const [mode, setMode] = useState<'bm25' | 'dense' | 'rrf' | 'rerank'>('rrf');
  const k = 60;

  const ranked = [...RAG_DOCS]
    .map((d) => {
      const rrf = 1 / (k + d.bm25Rank) + 1 / (k + d.denseRank);
      const score =
        mode === 'bm25'
          ? `Rank #${d.bm25Rank}`
          : mode === 'dense'
            ? `Rank #${d.denseRank}`
            : mode === 'rrf'
              ? rrf.toFixed(4)
              : d.rerankScore.toFixed(2);
      const sortVal =
        mode === 'bm25' ? -d.bm25Rank : mode === 'dense' ? -d.denseRank : mode === 'rrf' ? rrf : d.rerankScore;
      return { ...d, rrf, score, sortVal };
    })
    .sort((a, b) => b.sortVal - a.sortVal);

  const note: Record<typeof mode, string> = {
    bm25: 'BM25 excels at exact identifiers (E-4012) but misses paraphrases like "clock drift".',
    dense: 'Dense vector (HNSW) captures semantic meaning ("clock drift") but can dilute exact error codes.',
    rrf: 'Reciprocal Rank Fusion merges both lists with 1/(60 + rank) — no score calibration needed!',
    rerank: 'Cross-encoder jointly attends over query + doc text, pushing the true fix to #1 and demoting noise (D4).'
  };

  return (
    <div className="viz-box">
      <div className="viz-head">
        <span className="viz-kicker">RAG Hybrid Retrieval</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          {([
            ['bm25', '1. BM25'],
            ['dense', '2. Dense Vector'],
            ['rrf', '3. RRF Fusion'],
            ['rerank', '4. Reranker']
          ] as const).map(([m, label]) => (
            <button key={m} className={`btn btn-sm ${mode === m ? 'btn-primary' : 'btn-outline'}`} onClick={() => setMode(m)}>
              {label}
            </button>
          ))}
        </div>
      </div>
      <div className="code-font" style={{ fontSize: '0.76rem', marginBottom: '0.6rem', color: 'var(--muted-foreground)' }}>
        Query: <strong style={{ color: 'var(--foreground)' }}>&quot;Why does E-4012 happen during token refresh?&quot;</strong>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
        {ranked.map((d, idx) => (
          <div key={d.id} className={`viz-mono-row ${idx === 0 ? 'highlight' : ''}`}>
            <span className="code-font tnum" style={{ fontWeight: 700, color: idx === 0 ? 'var(--primary)' : 'var(--muted-foreground)' }}>
              #{idx + 1} · {d.score}
            </span>
            <div style={{ minWidth: 0 }}>
              <div style={{ fontWeight: 700 }}>{d.id}: {d.title}</div>
              <div style={{ fontSize: '0.73rem', color: 'var(--muted-foreground)' }}>{d.snippet}</div>
            </div>
          </div>
        ))}
      </div>
      <div style={{ marginTop: '0.6rem', fontSize: '0.78rem', color: 'var(--muted-foreground)' }}>
        {note[mode]}
      </div>
    </div>
  );
}

/* ============================================================================
   8. TCP 3-WAY HANDSHAKE & FIN TEARDOWN VISUALIZER
============================================================================ */
const TCP_STEPS = [
  { label: 'SYN', dir: '→', client: 'SYN_SENT', server: 'LISTEN', detail: 'Client picks ISN seq=100, asks to open a connection.' },
  { label: 'SYN-ACK', dir: '←', client: 'SYN_SENT', server: 'SYN_RECEIVED', detail: 'Server picks ISN seq=300 and acknowledges ack=101 (seq+1).' },
  { label: 'ACK', dir: '→', client: 'ESTABLISHED', server: 'ESTABLISHED', detail: 'Client sends ack=301. Full-duplex data transfer can now start!' },
  { label: 'FIN', dir: '→', client: 'FIN_WAIT_1', server: 'ESTABLISHED', detail: 'Client finishes sending and sends FIN (seq=101).' },
  { label: 'ACK', dir: '←', client: 'FIN_WAIT_2', server: 'CLOSE_WAIT', detail: 'Server acknowledges client FIN (ack=102); may finish pending writes.' },
  { label: 'FIN', dir: '←', client: 'FIN_WAIT_2', server: 'LAST_ACK', detail: 'Server sends its own FIN (seq=301) to close the reverse half.' },
  { label: 'ACK (TIME_WAIT)', dir: '→', client: 'TIME_WAIT (2×MSL)', server: 'CLOSED', detail: 'Client waits 2×MSL so delayed duplicate packets never corrupt a new socket.' }
];

export function TcpHandshakeVisualizer() {
  const [step, setStep] = useState(0);
  const cur = TCP_STEPS[step];

  return (
    <div className="viz-box">
      <div className="viz-head">
        <span className="viz-kicker">TCP State Machine</span>
        <div style={{ display: 'flex', gap: '0.4rem' }}>
          <button className="btn btn-sm btn-outline" disabled={step === 0} onClick={() => setStep((s) => Math.max(0, s - 1))}>← Prev</button>
          <button className="btn btn-sm btn-primary" disabled={step === TCP_STEPS.length - 1} onClick={() => setStep((s) => Math.min(TCP_STEPS.length - 1, s + 1))}>Next Packet →</button>
          <button className="btn btn-sm btn-outline" onClick={() => setStep(0)}>Reset</button>
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr auto 1fr', gap: '0.65rem', alignItems: 'center', marginBottom: '0.7rem' }}>
        <div className="viz-node active" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>Client</div>
          <strong className="code-font" style={{ fontSize: '0.82rem' }}>{cur.client}</strong>
        </div>
        <div style={{ textAlign: 'center', padding: '0.35rem 0.7rem', borderRadius: 999, border: '1.5px solid var(--primary)', background: 'color-mix(in srgb, var(--primary) 12%, transparent)', fontSize: '0.78rem', fontWeight: 750 }} className="code-font">
          {cur.dir === '→' ? `${cur.label} ──►` : `◄── ${cur.label}`}
        </div>
        <div className="viz-node active" style={{ textAlign: 'center' }}>
          <div style={{ fontSize: '0.7rem', color: 'var(--muted-foreground)' }}>Server</div>
          <strong className="code-font" style={{ fontSize: '0.82rem' }}>{cur.server}</strong>
        </div>
      </div>
      <div className="viz-flow" style={{ marginBottom: '0.55rem' }}>
        {TCP_STEPS.map((t, i) => (
          <button
            key={i}
            className={`btn btn-sm ${i === step ? 'btn-primary' : i < step ? 'btn-success-soft' : 'btn-outline'}`}
            onClick={() => setStep(i)}
            style={{ fontSize: '0.7rem', padding: '0.24rem 0.5rem' }}
          >
            {i + 1}. {t.label.split(' ')[0]}
          </button>
        ))}
      </div>
      <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>
        <strong style={{ color: 'var(--foreground)' }}>Step {step + 1}/{TCP_STEPS.length}:</strong> {cur.detail}
      </div>
    </div>
  );
}

/* ============================================================================
   9. GIT MERGE VS REBASE VS SQUASH VISUALIZER
============================================================================ */
export function GitBranchingVisualizer() {
  const [strategy, setStrategy] = useState<'merge' | 'rebase' | 'squash'>('merge');

  const meta = {
    merge: {
      title: '3-Way Merge (git merge --no-ff)',
      desc: 'Preserves full branch topology and original commit SHAs with a new merge commit (M). Never rewrites history — safe on shared branches.'
    },
    rebase: {
      title: 'Rebase (git rebase main)',
      desc: 'Replays feature commits as brand-new SHAs (F1′, F2′) onto main for a strictly linear history. Never rebase commits already pushed to a shared branch!'
    },
    squash: {
      title: 'Squash Merge (git merge --squash)',
      desc: 'Collapses all feature commits into one clean commit (S) on main. Ideal for noisy PRs while keeping main easy to bisect and revert.'
    }
  }[strategy];

  return (
    <div className="viz-box">
      <div className="viz-head">
        <span className="viz-kicker">Git History Strategies</span>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem' }}>
          {(['merge', 'rebase', 'squash'] as const).map((s) => (
            <button key={s} className={`btn btn-sm ${strategy === s ? 'btn-primary' : 'btn-outline'}`} onClick={() => setStrategy(s)}>
              {s === 'merge' ? 'Merge (--no-ff)' : s === 'rebase' ? 'Rebase' : 'Squash'}
            </button>
          ))}
        </div>
      </div>
      <svg viewBox="0 0 460 110" style={{ width: '100%', maxWidth: 520, height: 'auto', display: 'block', margin: '0.25rem 0 0.65rem' }} aria-label="Git commit graph">
        {/* Main line */}
        <line x1="40" y1="35" x2="120" y2="35" stroke="var(--chart-1)" strokeWidth="3" />
        <line x1="120" y1="35" x2="220" y2="35" stroke="var(--chart-1)" strokeWidth="3" />
        {strategy === 'merge' && (
          <>
            <line x1="220" y1="35" x2="360" y2="35" stroke="var(--chart-1)" strokeWidth="3" />
            <path d="M120 35 C150 35, 150 78, 180 78 L280 78 C315 78, 330 35, 360 35" fill="none" stroke="var(--chart-3)" strokeWidth="2.5" />
            <circle cx="180" cy="78" r="11" fill="var(--card)" stroke="var(--chart-3)" strokeWidth="2.5" />
            <text x="180" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--foreground)">F1</text>
            <circle cx="280" cy="78" r="11" fill="var(--card)" stroke="var(--chart-3)" strokeWidth="2.5" />
            <text x="280" y="82" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--foreground)">F2</text>
            <circle cx="360" cy="35" r="13" fill="var(--primary)" />
            <text x="360" y="39" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--primary-foreground)">M</text>
          </>
        )}
        {strategy === 'rebase' && (
          <>
            <line x1="220" y1="35" x2="390" y2="35" stroke="var(--chart-3)" strokeWidth="3" />
            <circle cx="305" cy="35" r="12" fill="var(--card)" stroke="var(--chart-3)" strokeWidth="2.5" />
            <text x="305" y="39" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--foreground)">F1&apos;</text>
            <circle cx="390" cy="35" r="12" fill="var(--primary)" />
            <text x="390" y="39" textAnchor="middle" fontSize="9" fontWeight="700" fill="var(--primary-foreground)">F2&apos;</text>
            <text x="347" y="75" textAnchor="middle" fontSize="10" fill="var(--muted-foreground)">new SHAs • linear main</text>
          </>
        )}
        {strategy === 'squash' && (
          <>
            <line x1="220" y1="35" x2="330" y2="35" stroke="var(--primary)" strokeWidth="3" />
            <circle cx="330" cy="35" r="13" fill="var(--primary)" />
            <text x="330" y="39" textAnchor="middle" fontSize="10" fontWeight="700" fill="var(--primary-foreground)">S</text>
            <text x="330" y="72" textAnchor="middle" fontSize="10" fill="var(--muted-foreground)">F1 + F2 collapsed into 1 commit</text>
          </>
        )}
        <circle cx="40" cy="35" r="11" fill="var(--card)" stroke="var(--chart-1)" strokeWidth="2.5" />
        <text x="40" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--foreground)">A</text>
        <circle cx="120" cy="35" r="11" fill="var(--card)" stroke="var(--chart-1)" strokeWidth="2.5" />
        <text x="120" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--foreground)">B</text>
        <circle cx="220" cy="35" r="11" fill="var(--card)" stroke="var(--chart-1)" strokeWidth="2.5" />
        <text x="220" y="39" textAnchor="middle" fontSize="9.5" fontWeight="700" fill="var(--foreground)">C</text>
        <text x="40" y="16" textAnchor="middle" fontSize="9.5" fill="var(--muted-foreground)">main</text>
      </svg>
      <div style={{ fontSize: '0.8rem', color: 'var(--muted-foreground)' }}>
        <strong style={{ color: 'var(--foreground)' }}>{meta.title}:</strong> {meta.desc}
      </div>
    </div>
  );
}
