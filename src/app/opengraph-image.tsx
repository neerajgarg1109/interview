import { ImageResponse } from 'next/og';
import { getAllLessons } from '@/lib/content';
import { INTERVIEW_QS } from '@/data/interview';
import { MCQS } from '@/data/mcqs';
import { TRACKS } from '@/data/tracks';
import { SITE_NAME } from '@/lib/site';

export const alt = 'Tech Interview Ready — Interactive CS Tutorials, Interview Q&As & MCQ Lab';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  const lessonCount = getAllLessons().length;
  const qCount = INTERVIEW_QS.length;
  const mcqCount = MCQS.length;
  const trackCount = TRACKS.length;

  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          background: 'linear-gradient(135deg, #071318 0%, #0b1e24 55%, #0f4c5c 100%)',
          color: '#f8fafc',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '54px',
              height: '54px',
              borderRadius: '14px',
              background: 'linear-gradient(135deg, #14b8a6 0%, #0f766e 60%, #0f4c5c 100%)',
              border: '1px solid rgba(153, 246, 228, 0.35)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center'
            }}
          >
            <svg width="38" height="38" viewBox="0 0 36 36" fill="none">
              <path
                d="M9 11.5L16 18L9 24.5"
                stroke="#FFFFFF"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M17.5 20.5L21 24L27.5 14"
                stroke="#99f6e4"
                strokeWidth="3.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <div style={{ fontSize: '30px', fontWeight: 800, letterSpacing: '-0.025em', color: '#f1f5f9' }}>
            {SITE_NAME}
          </div>
          <div
            style={{
              marginLeft: 'auto',
              fontSize: '18px',
              color: '#99f6e4',
              background: 'rgba(20, 184, 166, 0.16)',
              border: '1px solid rgba(153, 246, 228, 0.32)',
              padding: '8px 18px',
              borderRadius: '999px'
            }}
          >
            techinterviewready.vercel.app
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '58px',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              maxWidth: '980px'
            }}
          >
            Master CS &amp; Crack Tech Interviews Faster
          </div>
          <div style={{ fontSize: '24px', color: '#cbd5e1', lineHeight: 1.4, maxWidth: '960px' }}>
            Java 21 • Python 3.13 • Go • Node/GraphQL • AWS • K8s • AI/LLM • AppSec • SQL &amp; NoSQL
          </div>
        </div>

        <div style={{ display: 'flex', gap: '24px', alignItems: 'center' }}>
          {[
            { label: 'Mastery Tracks', value: String(trackCount) },
            { label: 'MDX Guides', value: String(lessonCount) },
            { label: 'Interview Q&As', value: String(qCount) },
            { label: 'Timed MCQs', value: String(mcqCount) }
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '18px 26px',
                borderRadius: '14px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(153, 246, 228, 0.18)'
              }}
            >
              <div style={{ fontSize: '36px', fontWeight: 800, color: '#5eead4' }}>{stat.value}</div>
              <div style={{ fontSize: '18px', color: '#cbd5e1' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
