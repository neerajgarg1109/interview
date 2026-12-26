import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { getTrack, TRACKS } from '@/data/tracks';

const CONTENT_ROOT = path.join(process.cwd(), 'content', 'tutorials');

export interface LessonFrontmatter {
  title: string;
  shortTitle?: string;
  summary: string;
  version: string;
  level: string;
  updated: string;
  order?: number;
  tags?: string[];
}

export interface TocHeading {
  id: string;
  text: string;
  depth: 2 | 3;
}

export interface LessonSummary extends LessonFrontmatter {
  trackId: string;
  slug: string;
  readMin: number;
  href: string;
}

export interface LessonFull extends LessonSummary {
  content: string;
  toc: TocHeading[];
}

function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/`([^`]+)`/g, '$1')
    .replace(/[^\w\s-]/g, '')
    .trim()
    .replace(/\s+/g, '-');
}

function estimateReadMinutes(mdx: string): number {
  const words = mdx
    .replace(/<[^>]+>/g, ' ')
    .replace(/```[\s\S]*?```/g, ' code ')
    .trim()
    .split(/\s+/).length;
  return Math.max(3, Math.round(words / 180));
}

function extractToc(mdx: string): TocHeading[] {
  const withoutCode = mdx.replace(/```[\s\S]*?```/g, '');
  const headings: TocHeading[] = [];
  const seen = new Map<string, number>();

  for (const line of withoutCode.split('\n')) {
    const m = line.match(/^(#{2,3})\s+(.+?)\s*$/);
    if (!m) continue;
    const depth = m[1].length as 2 | 3;
    const text = m[2].replace(/`/g, '').trim();
    const base = slugifyHeading(text);
    const count = seen.get(base) || 0;
    seen.set(base, count + 1);
    const id = count === 0 ? base : `${base}-${count}`;
    headings.push({ id, text, depth });
  }
  return headings;
}

export function getAllLessons(): LessonSummary[] {
  if (!fs.existsSync(CONTENT_ROOT)) return [];
  const results: LessonSummary[] = [];

  for (const trackDir of fs.readdirSync(CONTENT_ROOT)) {
    const fullTrackPath = path.join(CONTENT_ROOT, trackDir);
    if (!fs.statSync(fullTrackPath).isDirectory()) continue;

    for (const file of fs.readdirSync(fullTrackPath)) {
      if (!file.endsWith('.mdx') && !file.endsWith('.md')) continue;
      const slug = file.replace(/\.(mdx|md)$/, '');
      const raw = fs.readFileSync(path.join(fullTrackPath, file), 'utf8');
      const { data, content } = matter(raw);
      const fm = data as LessonFrontmatter;

      results.push({
        trackId: trackDir,
        slug,
        title: fm.title || slug,
        shortTitle: fm.shortTitle || fm.title || slug,
        summary: fm.summary || '',
        version: fm.version || getTrack(trackDir)?.version || '2026 Ed.',
        level: fm.level || 'Intermediate',
        updated: fm.updated || 'Dec 2026',
        order: fm.order ?? 99,
        tags: fm.tags || [],
        readMin: estimateReadMinutes(content),
        href: `/tutorials/${trackDir}/${slug}`
      });
    }
  }

  const trackRank = new Map(TRACKS.map((t, i) => [t.id, i]));
  return results.sort((a, b) => {
    const tr = (trackRank.get(a.trackId) ?? 99) - (trackRank.get(b.trackId) ?? 99);
    if (tr !== 0) return tr;
    return (a.order ?? 99) - (b.order ?? 99);
  });
}

export function getLessonsByTrack(trackId: string): LessonSummary[] {
  return getAllLessons().filter((l) => l.trackId === trackId);
}

export function getLesson(trackId: string, slug: string): LessonFull | null {
  const mdxPath = path.join(CONTENT_ROOT, trackId, `${slug}.mdx`);
  const mdPath = path.join(CONTENT_ROOT, trackId, `${slug}.md`);
  const target = fs.existsSync(mdxPath) ? mdxPath : fs.existsSync(mdPath) ? mdPath : null;
  if (!target) return null;

  const raw = fs.readFileSync(target, 'utf8');
  const { data, content } = matter(raw);
  const fm = data as LessonFrontmatter;

  return {
    trackId,
    slug,
    title: fm.title || slug,
    shortTitle: fm.shortTitle || fm.title || slug,
    summary: fm.summary || '',
    version: fm.version || getTrack(trackId)?.version || '2026 Ed.',
    level: fm.level || 'Intermediate',
    updated: fm.updated || 'Dec 2026',
    order: fm.order ?? 99,
    tags: fm.tags || [],
    readMin: estimateReadMinutes(content),
    href: `/tutorials/${trackId}/${slug}`,
    content,
    toc: extractToc(content)
  };
}

export function getAdjacentLessons(trackId: string, slug: string): {
  prev: LessonSummary | null;
  next: LessonSummary | null;
} {
  const all = getAllLessons();
  const idx = all.findIndex((l) => l.trackId === trackId && l.slug === slug);
  if (idx === -1) return { prev: null, next: null };
  return {
    prev: idx > 0 ? all[idx - 1] : null,
    next: idx < all.length - 1 ? all[idx + 1] : null
  };
}
