'use client';

import React, { useState } from 'react';

export function Checkpoint({
  question,
  options = [],
  answer,
  explanation
}: {
  question: string;
  options: string[];
  answer: number;
  explanation: string;
}) {
  const [picked, setPicked] = useState<number | null>(null);

  return (
    <div className="viz-box" style={{ marginTop: '1.5rem' }}>
      <div className="viz-kicker" style={{ marginBottom: '0.35rem' }}>Inline Concept Checkpoint</div>
      <p style={{ fontWeight: 700, margin: '0 0 0.8rem', fontSize: '0.96rem' }}>{question}</p>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {options.map((opt, idx) => {
          const isChosen = picked === idx;
          const isRight = idx === answer;
          let cls = 'btn btn-outline';
          if (picked !== null) {
            if (isRight) cls = 'btn btn-success-soft';
            else if (isChosen) cls = 'btn btn-danger-soft';
          }
          return (
            <button
              key={idx}
              onClick={() => setPicked(idx)}
              className={cls}
              style={{ justifyContent: 'flex-start', textAlign: 'left', fontWeight: picked !== null && isRight ? 700 : 500, opacity: picked !== null && !isRight && !isChosen ? 0.6 : 1 }}
            >
              <span
                className="code-font"
                style={{
                  width: 22,
                  height: 22,
                  borderRadius: 999,
                  border: '1px solid currentColor',
                  display: 'inline-grid',
                  placeItems: 'center',
                  fontSize: '0.72rem',
                  flexShrink: 0
                }}
              >
                {String.fromCharCode(65 + idx)}
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
      {picked !== null && (
        <div
          className={`callout ${picked === answer ? 'callout-tip' : 'callout-warning'}`}
          style={{ marginTop: '0.85rem', marginBottom: 0 }}
        >
          <strong>{picked === answer ? 'Correct! ' : 'Not quite. '}</strong>
          {explanation}
        </div>
      )}
    </div>
  );
}
