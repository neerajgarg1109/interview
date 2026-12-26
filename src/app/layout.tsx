import type { Metadata } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { AppProvider } from '@/components/AppProvider';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { SearchModal, type SearchEntry } from '@/components/SearchModal';
import { getAllLessons } from '@/lib/content';
import { INTERVIEW_QS } from '@/data/interview';
import { PLAYGROUND_PRESETS } from '@/data/playground';
import { getTrack } from '@/data/tracks';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

export const metadata: Metadata = {
  title: {
    default: 'TechInterviewReady — Modern CS, B.Tech/MCA, Spring Boot & MDX Tutorials',
    template: '%s | TechInterviewReady'
  },
  description:
    'Distraction-free engineering docs covering DBMS, OS, Computer Networks, Compiler Design, DAA, Spring Boot 3.4, Java 21, ES2025, and Python 3.13 with interactive visualizers and active recall.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const lessons = getAllLessons();

  const searchEntries: SearchEntry[] = [
    ...lessons.map((l) => ({
      type: 'Lesson' as const,
      title: l.title,
      subtitle: `${getTrack(l.trackId)?.shortName || l.trackId} • ${l.version}`,
      href: l.href,
      keywords: `${l.title} ${l.summary} ${(l.tags || []).join(' ')} ${l.trackId}`
    })),
    ...INTERVIEW_QS.map((q) => ({
      type: 'Interview Q' as const,
      title: q.q,
      subtitle: `${getTrack(q.trackId)?.shortName || q.trackId} • ${q.difficulty}`,
      href: `/interview?track=${q.trackId}`,
      keywords: `${q.q} ${q.a} ${q.tags.join(' ')}`
    })),
    ...Object.entries(PLAYGROUND_PRESETS).map(([key, p]) => ({
      type: 'Playground' as const,
      title: p.label,
      subtitle: `Live ${p.lang.toUpperCase()} sandbox`,
      href: `/playground?preset=${key}`,
      keywords: `${p.label} ${p.lang} playground`
    }))
  ];

  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <AppProvider>
          <Header totalLessons={lessons.length} />
          <main className="site-main">{children}</main>
          <Footer />
          <SearchModal entries={searchEntries} />
        </AppProvider>
      </body>
    </html>
  );
}
