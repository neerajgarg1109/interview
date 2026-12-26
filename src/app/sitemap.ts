import type { MetadataRoute } from 'next';
import { getAllLessons } from '@/lib/content';
import { TRACKS } from '@/data/tracks';
import { getSiteUrl } from '@/lib/site';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, lastModified: now, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${base}/tutorials`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/interview`, lastModified: now, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${base}/quiz`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 },
    { url: `${base}/playground`, lastModified: now, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/roadmap`, lastModified: now, changeFrequency: 'weekly', priority: 0.85 }
  ];

  const interviewTrackRoutes: MetadataRoute.Sitemap = TRACKS.map((t) => ({
    url: `${base}/interview/${t.id}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.9
  }));

  const quizTrackRoutes: MetadataRoute.Sitemap = TRACKS.map((t) => ({
    url: `${base}/quiz/${t.id}`,
    lastModified: now,
    changeFrequency: 'weekly',
    priority: 0.85
  }));

  const lessonRoutes: MetadataRoute.Sitemap = getAllLessons().map((l) => ({
    url: `${base}${l.href}`,
    lastModified: now,
    changeFrequency: 'monthly',
    priority: 0.85
  }));

  return [...staticRoutes, ...interviewTrackRoutes, ...quizTrackRoutes, ...lessonRoutes];
}
