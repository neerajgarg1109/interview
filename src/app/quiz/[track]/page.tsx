import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getTrack, TRACKS } from '@/data/tracks';
import { MCQS } from '@/data/mcqs';
import { getLessonsByTrack } from '@/lib/content';
import { QuizClient } from '@/components/QuizClient';
import { getSiteUrl, safeJsonLd, SITE_NAME } from '@/lib/site';

interface Props {
  params: Promise<{ track: string }>;
}

export async function generateStaticParams() {
  return TRACKS.map((t) => ({ track: t.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { track: trackId } = await params;
  const track = getTrack(trackId);
  if (!track) return { title: 'MCQ Quiz' };
  const count = MCQS.filter((q) => q.trackId === trackId).length;
  const title = `${track.name} MCQ Quiz & Practice Test (${count} Qs, 2026)`;
  const description = `Test your ${track.name} knowledge with ${count} interview-grade multiple-choice questions, instant explanations, timer mode, and a persistent Mistakes List.`;
  return {
    title,
    description,
    alternates: { canonical: `/quiz/${trackId}` },
    openGraph: {
      title,
      description,
      url: `${getSiteUrl()}/quiz/${trackId}`,
      type: 'website',
      siteName: SITE_NAME
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description
    }
  };
}

export default async function TrackQuizPage({ params }: Props) {
  const { track: trackId } = await params;
  const track = getTrack(trackId);
  if (!track) notFound();

  const count = MCQS.filter((q) => q.trackId === trackId).length;
  const lessons = getLessonsByTrack(trackId);
  const siteUrl = getSiteUrl();

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'MCQ Quiz Lab', item: `${siteUrl}/quiz` },
          { '@type': 'ListItem', position: 3, name: `${track.name} Quiz`, item: `${siteUrl}/quiz/${trackId}` }
        ]
      },
      {
        '@type': 'Quiz',
        name: `${track.name} MCQ Quiz (${count} Questions)`,
        description: `Timed multiple-choice practice test for ${track.name} (${track.version}) with instant explanations.`,
        educationalLevel: track.level,
        inLanguage: 'en',
        about: { '@type': 'Thing', name: track.name }
      }
    ]
  };

  return (
    <div className="page-wrap" style={{ maxWidth: 820 }}>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--muted-foreground)', marginBottom: '0.6rem' }}>
        <Link href="/">Home</Link>
        <span>/</span>
        <Link href="/quiz">MCQ Quiz Lab</Link>
        <span>/</span>
        <span>{track.name}</span>
      </div>

      <div className="card" style={{ padding: '0.9rem 1.1rem', marginBottom: '1.1rem', display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: '0.6rem' }}>
        <div style={{ fontSize: '0.82rem', color: 'var(--muted-foreground)' }}>
          <strong style={{ color: 'var(--foreground)' }}>{track.name}</strong> • {count} MCQs • {lessons.length} Guides
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.45rem' }}>
          <Link href={`/interview/${trackId}`} className="btn btn-sm btn-outline">
            Interview Q&amp;As →
          </Link>
          {lessons[0] && (
            <Link href={lessons[0].href} className="btn btn-sm btn-outline">
              Read Guides →
            </Link>
          )}
        </div>
      </div>

      <QuizClient initialTrack={trackId} />
    </div>
  );
}
