import { ImageResponse } from 'next/og';
import { getAllLessons } from '@/lib/content';
import { INTERVIEW_QS } from '@/data/interview';
import { MCQS } from '@/data/mcqs';
import { SITE_NAME } from '@/lib/site';

export const alt = 'TechInterviewReady — Interactive CS Tutorials, Interview Q&As & MCQ Lab';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpenGraphImage() {
  const lessonCount = getAllLessons().length;
  const qCount = INTERVIEW_QS.length;
  const mcqCount = MCQS.length;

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
          background: 'linear-gradient(135deg, #0b1120 0%, #0f172a 55%, #172554 100%)',
          color: '#f8fafc',
          fontFamily: 'system-ui, -apple-system, sans-serif'
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
          <div
            style={{
              width: '48px',
              height: '48px',
              borderRadius: '12px',
              background: '#2563eb',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '26px',
              fontWeight: 800,
              color: '#ffffff'
            }}
          >
            T
          </div>
          <div style={{ fontSize: '28px', fontWeight: 700, letterSpacing: '-0.02em', color: '#e2e8f0' }}>
            {SITE_NAME}
          </div>
          <div
            style={{
              marginLeft: 'auto',
              fontSize: '18px',
              color: '#93c5fd',
              background: 'rgba(37, 99, 235, 0.18)',
              border: '1px solid rgba(147, 197, 253, 0.3)',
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
              fontSize: '60px',
              fontWeight: 800,
              lineHeight: 1.08,
              letterSpacing: '-0.03em',
              maxWidth: '980px'
            }}
          >
            Master CS &amp; Crack Tech Interviews Faster
          </div>
          <div style={{ fontSize: '26px', color: '#cbd5e1', lineHeight: 1.4, maxWidth: '920px' }}>
            Java 21 • Python 3.13 • SQL &amp; DBMS • Spring Boot 3.4 • JS/TS • DSA • OS • CN
          </div>
        </div>

        <div style={{ display: 'flex', gap: '28px', alignItems: 'center' }}>
          {[
            { label: 'Interactive MDX Guides', value: String(lessonCount) },
            { label: 'Active-Recall Q&As', value: String(qCount) },
            { label: 'Timed MCQ Questions', value: String(mcqCount) }
          ].map((stat) => (
            <div
              key={stat.label}
              style={{
                display: 'flex',
                flexDirection: 'column',
                padding: '18px 26px',
                borderRadius: '14px',
                background: 'rgba(255, 255, 255, 0.06)',
                border: '1px solid rgba(255, 255, 255, 0.12)'
              }}
            >
              <div style={{ fontSize: '36px', fontWeight: 800, color: '#60a5fa' }}>{stat.value}</div>
              <div style={{ fontSize: '18px', color: '#cbd5e1' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
