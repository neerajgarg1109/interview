import type { MetadataRoute } from 'next';
import { getAllLessons } from '@/lib/content';
import { TRACKS } from '@/data/tracks';

function getSiteUrl(): string {
  if (process.env.NEXT_PUBLIC_SITE_URL) return process.env.NEXT_PUBLIC_SITE_URL.replace(/\/$/, '');
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return 'https://techinterviewready.vercel.app';
}

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const staticRoutes = ['', '/tutorials', '/interview', '/quiz', '/playground', '/roadmap'].map((r) => ({
    url: `${base}${r}`,
    lastModified: new Date()
  }));
  const interviewTrackRoutes = TRACKS.map((t) => ({
    url: `${base}/interview/${t.id}`,
    lastModified: new Date()
  }));
  const lessonRoutes = getAllLessons().map((l) => ({
    url: `${base}${l.href}`,
    lastModified: new Date()
  }));
  return [...staticRoutes, ...interviewTrackRoutes, ...lessonRoutes];
}
