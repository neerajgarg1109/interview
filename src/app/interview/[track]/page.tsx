import { Suspense } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getTrack, TRACKS } from '@/data/tracks';
import { getRelatedTracks } from '@/data/relatedTracks';
import { INTERVIEW_QS } from '@/data/interview';
import { getLessonsByTrack } from '@/lib/content';
import { InterviewClient } from '@/components/InterviewClient';
import { getSiteUrl, safeJsonLd, SITE_NAME, stripMarkdown } from '@/lib/site';

interface Props {
  params: Promise<{ track: string }>;
}

export async function generateStaticParams() {
  return TRACKS.map((t) => ({ track: t.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { track: trackId } = await params;
  const track = getTrack(trackId);
  if (!track) return { title: 'Interview Questions' };
  const count = INTERVIEW_QS.filter((q) => q.trackId === trackId).length;
  const title = `${track.name} Interview Questions & Answers (${count} Qs, 2026)`;
  const description = `Crack ${track.name} technical interviews with ${count} active-recall flashcards covering fresher to senior rounds, modern ${track.version} answers, code examples, follow-up traps, and pitfalls.`;
  return {
    title,
    description,
    alternates: { canonical: `/interview/${trackId}` },
    openGraph: {
      type: 'website',
      url: `${getSiteUrl()}/interview/${trackId}`,
      title,
      description,
      siteName: SITE_NAME
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description
    }
  };
}

export default async function TrackInterviewPage({ params }: Props) {
  const { track: trackId } = await params;
  const track = getTrack(trackId);
  if (!track) notFound();

  const questions = INTERVIEW_QS.filter((q) => q.trackId === trackId);
  const lessons = getLessonsByTrack(trackId);
  const relatedTracks = getRelatedTracks(trackId, 3);
  const siteUrl = getSiteUrl();

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Interview Prep', item: `${siteUrl}/interview` },
          { '@type': 'ListItem', position: 3, name: `${track.name} Interview Q&As`, item: `${siteUrl}/interview/${trackId}` }
        ]
      },
      {
        '@type': 'FAQPage',
        mainEntity: questions.map((q) => ({
          '@type': 'Question',
          name: stripMarkdown(q.q),
          acceptedAnswer: {
            '@type': 'Answer',
            text: stripMarkdown(q.a)
          }
        }))
      }
    ]
  };

  return (
    <div className="page-wrap" style={{ maxWidth: 980 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--muted-foreground)', marginBottom: '0.6rem' }}>
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/interview">Interview Prep</Link>
        <span>/</span>
        <span>{track.name}</span>
      </div>

      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.65rem', marginBottom: '0.4rem' }}>
        <h1 style={{ margin: 0, fontSize: 'clamp(1.65rem, 3vw, 2.15rem)', fontWeight: 800, letterSpacing: '-0.025em' }}>
          {track.name} Interview Questions &amp; Answers
        </h1>
        <span className="badge badge-primary code-font">{track.version}</span>
      </div>
      <p style={{ margin: '0 0 1.25rem', color: 'var(--muted-foreground)', maxWidth: '68ch', lineHeight: 1.6 }}>
        {questions.length} curated active-recall questions for fresher to senior rounds—complete with hints, follow-up traps, and common pitfalls instead of passive walls of text.
      </p>

      {/* Related Track Lessons & Quiz Strip */}
      {lessons.length > 0 && (
        <div className="card" style={{ padding: '1rem 1.15rem', marginBottom: '1.25rem' }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: '0.5rem', marginBottom: '0.6rem' }}>
            <strong style={{ fontSize: '0.82rem', textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--muted-foreground)' }}>
              Related {track.shortName} Guides
            </strong>
            <Link href={`/quiz/${trackId}`} style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--link)' }}>
              Take {track.shortName} MCQ Quiz →
            </Link>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
            {lessons.map((l) => (
              <Link key={l.href} href={l.href} className="btn btn-sm btn-outline">
                {l.shortTitle}
              </Link>
            ))}
          </div>
        </div>
      )}

      <Suspense fallback={<div>Loading flashcards...</div>}>
        <InterviewClient initialTrack={trackId} />
      </Suspense>

      {/* Cross-Track Internal Links */}
      <section className="card" style={{ padding: '1.1rem 1.2rem', marginTop: '1.75rem' }} aria-label="Related interview hubs">
        <div style={{ fontSize: '0.76rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--muted-foreground)', marginBottom: '0.7rem' }}>
          Related Interview Hubs
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.65rem' }}>
          {relatedTracks.map((rt) => (
            <Link key={rt.id} href={`/interview/${rt.id}`} className="card card-interactive" style={{ padding: '0.8rem 0.95rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', marginBottom: '0.2rem' }}>
                <span style={{ width: 8, height: 8, borderRadius: 999, background: rt.accentColor }} />
                <strong style={{ fontSize: '0.9rem' }}>{rt.shortName} Q&amp;As</strong>
              </div>
              <span style={{ fontSize: '0.78rem', color: 'var(--muted-foreground)' }}>{rt.version} • {rt.level}</span>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
