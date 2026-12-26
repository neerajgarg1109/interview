import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { MDXRemote } from 'next-mdx-remote/rsc';
import remarkGfm from 'remark-gfm';
import rehypeSlug from 'rehype-slug';
import { getAdjacentLessons, getAllLessons, getLesson } from '@/lib/content';
import { getTrack } from '@/data/tracks';
import { mdxComponents } from '@/components/mdx/MdxComponents';
import { SidebarNav } from '@/components/SidebarNav';
import { LessonActions } from '@/components/LessonActions';
import { ProseWrapper } from '@/components/ProseWrapper';
import { ReadingProgress } from '@/components/ReadingProgress';
import { getSiteUrl, safeJsonLd, SITE_NAME } from '@/lib/site';

interface PageProps {
  params: Promise<{ track: string; slug: string }>;
}

export async function generateStaticParams() {
  return getAllLessons().map((l) => ({ track: l.trackId, slug: l.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { track, slug } = await params;
  const lesson = getLesson(track, slug);
  if (!lesson) return { title: 'Lesson not found' };
  const trackInfo = getTrack(track);
  const fullUrl = `${getSiteUrl()}${lesson.href}`;
  return {
    title: lesson.title,
    description: lesson.summary,
    keywords: [...(lesson.tags || []), trackInfo?.name || track, 'interview preparation', SITE_NAME],
    alternates: { canonical: lesson.href },
    openGraph: {
      type: 'article',
      url: fullUrl,
      title: `${lesson.title} | ${SITE_NAME}`,
      description: lesson.summary,
      siteName: SITE_NAME,
      tags: lesson.tags
    },
    twitter: {
      card: 'summary_large_image',
      title: lesson.title,
      description: lesson.summary
    }
  };
}

export default async function LessonPage({ params }: PageProps) {
  const { track: trackId, slug } = await params;
  const lesson = getLesson(trackId, slug);
  if (!lesson) notFound();

  const track = getTrack(trackId);
  const allLessons = getAllLessons();
  const { prev, next } = getAdjacentLessons(trackId, slug);
  const lessonKey = `${trackId}/${slug}`;
  const siteUrl = getSiteUrl();
  const lessonUrl = `${siteUrl}${lesson.href}`;

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Tutorials', item: `${siteUrl}/tutorials` },
          { '@type': 'ListItem', position: 3, name: track?.name || trackId, item: `${siteUrl}/interview/${trackId}` },
          { '@type': 'ListItem', position: 4, name: lesson.shortTitle || lesson.title, item: lessonUrl }
        ]
      },
      {
        '@type': 'TechArticle',
        headline: lesson.title,
        description: lesson.summary,
        url: lessonUrl,
        inLanguage: 'en',
        proficiencyLevel: lesson.level,
        keywords: (lesson.tags || []).join(', '),
        timeRequired: `PT${lesson.readMin}M`,
        author: { '@type': 'Organization', name: SITE_NAME, url: siteUrl },
        publisher: { '@type': 'Organization', name: SITE_NAME, url: siteUrl },
        mainEntityOfPage: { '@type': 'WebPage', '@id': lessonUrl }
      }
    ]
  };

  return (
    <div className="docs-shell">
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
      <SidebarNav lessons={allLessons} activeKey={lessonKey} />

      <article className="docs-article">
        {/* Breadcrumb */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', fontSize: '0.78rem', color: 'var(--muted-foreground)', marginBottom: '0.65rem' }}>
          <Link href="/">Home</Link>
          <span>/</span>
          <Link href="/tutorials">Tutorials</Link>
          <span>/</span>
          <Link href={`/interview/${trackId}`}>{track?.name || trackId}</Link>
        </div>

        {/* Title & Lead */}
        <h1 style={{ margin: 0, fontSize: 'clamp(1.65rem, 3vw, 2.2rem)', fontWeight: 800, letterSpacing: '-0.025em', lineHeight: 1.18 }}>
          {lesson.title}
        </h1>
        <p style={{ margin: '0.55rem 0 0', fontSize: '1rem', color: 'var(--muted-foreground)', lineHeight: 1.6 }}>
          {lesson.summary}
        </p>

        {/* Meta strip */}
        <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.45rem', margin: '1rem 0 1.4rem', paddingBottom: '1.15rem', borderBottom: '1px solid var(--border)' }}>
          <span className="badge badge-primary code-font">{lesson.version}</span>
          <span className="badge">{lesson.level}</span>
          <span className="badge tnum">{lesson.readMin} min read</span>
          <span className="badge">Verified {lesson.updated}</span>
          <LessonActions mode="top" lessonKey={lessonKey} href={lesson.href} title={lesson.title} trackId={trackId} trackName={track?.shortName || trackId} />
        </div>

        {/* Rendered MDX with interactive React components */}
        <ProseWrapper>
          <MDXRemote
            source={lesson.content}
            components={mdxComponents}
            options={{
              blockJS: false,
              blockDangerousJS: true,
              mdxOptions: {
                remarkPlugins: [remarkGfm],
                rehypePlugins: [rehypeSlug]
              }
            }}
          />
        </ProseWrapper>

        {/* Footer actions & Prev / Next */}
        <div style={{ marginTop: '2.25rem', paddingTop: '1.35rem', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '1.1rem' }}>
          <LessonActions mode="bottom" lessonKey={lessonKey} href={lesson.href} title={lesson.title} trackId={trackId} trackName={track?.shortName || trackId} />
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '0.75rem' }}>
            {prev ? (
              <Link href={prev.href} className="card card-interactive" style={{ padding: '0.9rem 1rem' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--muted-foreground)' }}>← Previous</div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginTop: '0.15rem' }}>{prev.shortTitle}</div>
              </Link>
            ) : <div />}
            {next ? (
              <Link href={next.href} className="card card-interactive" style={{ padding: '0.9rem 1rem', textAlign: 'right' }}>
                <div style={{ fontSize: '0.72rem', color: 'var(--muted-foreground)' }}>Next →</div>
                <div style={{ fontWeight: 700, fontSize: '0.9rem', marginTop: '0.15rem' }}>{next.shortTitle}</div>
              </Link>
            ) : <div />}
          </div>
        </div>
      </article>

      {/* Right Sticky TOC */}
      <aside className="docs-toc" aria-label="On this page">
        <div style={{ fontSize: '0.71rem', fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.04em', color: 'var(--muted-foreground)' }}>
          On this page
        </div>
        <ul className="toc-list">
          {lesson.toc.map((h) => (
            <li key={h.id}>
              <a href={`#${h.id}`} className={`toc-link ${h.depth === 3 ? 'depth-3' : ''}`}>{h.text}</a>
            </li>
          ))}
        </ul>
        <div style={{ marginTop: '1.5rem', paddingTop: '1rem', borderTop: '1px solid var(--border)', display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.78rem' }}>
          <Link href={`/interview/${trackId}`} style={{ color: 'var(--muted-foreground)' }}>{track?.shortName || trackId} Interview Qs →</Link>
          <Link href={`/quiz/${trackId}`} style={{ color: 'var(--muted-foreground)' }}>{track?.shortName || trackId} MCQ Quiz →</Link>
          <Link href="/playground" style={{ color: 'var(--muted-foreground)' }}>Open Playground →</Link>
        </div>
      </aside>
    </div>
  );
}
