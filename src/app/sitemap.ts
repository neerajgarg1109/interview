import type { MetadataRoute } from 'next';
import { getAllLessons } from '@/lib/content';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = 'https://stackpath.example.com';
  const staticRoutes = ['', '/tutorials', '/interview', '/quiz', '/playground', '/roadmap'].map((r) => ({
    url: `${base}${r}`,
    lastModified: new Date()
  }));
  const lessonRoutes = getAllLessons().map((l) => ({
    url: `${base}${l.href}`,
    lastModified: new Date()
  }));
  return [...staticRoutes, ...lessonRoutes];
}
