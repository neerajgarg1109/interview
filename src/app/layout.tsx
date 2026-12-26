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
import { getSiteUrl, safeJsonLd, SITE_DESCRIPTION, SITE_KEYWORDS, SITE_NAME } from '@/lib/site';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });
const mono = JetBrains_Mono({ subsets: ['latin'], variable: '--font-mono' });

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${SITE_NAME} — Modern CS, B.Tech/MCA, Spring Boot & Interview Prep`,
    template: `%s | ${SITE_NAME}`
  },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  applicationName: SITE_NAME,
  authors: [{ name: SITE_NAME }],
  creator: SITE_NAME,
  alternates: {
    canonical: '/'
  },
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '48x48 32x32 16x16', type: 'image/x-icon' },
      { url: '/logo.svg', type: 'image/svg+xml' },
      { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
      { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' }
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    shortcut: ['/favicon.ico']
  },
  openGraph: {
    type: 'website',
    locale: 'en_IN',
    url: siteUrl,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Crack Tech Interviews & CS Exams`,
    description: SITE_DESCRIPTION
  },
  twitter: {
    card: 'summary_large_image',
    title: `${SITE_NAME} — Modern CS & Interview Prep`,
    description: SITE_DESCRIPTION
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-snippet': -1,
      'max-image-preview': 'large',
      'max-video-preview': -1
    }
  },
  verification: process.env.GOOGLE_SITE_VERIFICATION
    ? { google: process.env.GOOGLE_SITE_VERIFICATION }
    : undefined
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
      href: `/interview/${q.trackId}`,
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

  const websiteSchema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${siteUrl}/#organization`,
        name: SITE_NAME,
        url: siteUrl,
        logo: `${siteUrl}/logo.svg`,
        description: SITE_DESCRIPTION
      },
      {
        '@type': 'WebSite',
        '@id': `${siteUrl}/#website`,
        url: siteUrl,
        name: SITE_NAME,
        description: SITE_DESCRIPTION,
        publisher: { '@id': `${siteUrl}/#organization` },
        inLanguage: 'en'
      }
    ]
  };

  return (
    <html lang="en" className={`${inter.variable} ${mono.variable}`} suppressHydrationWarning>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: safeJsonLd(websiteSchema) }}
        />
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
