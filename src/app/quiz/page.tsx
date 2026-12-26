import type { Metadata } from 'next';
import { QuizClient } from '@/components/QuizClient';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

const title = 'MCQ Quiz Lab — Timed CS, Java, Python, SQL, JS & DSA Quizzes';
const description =
  'Timed MCQ quizzes with instant explanations and a persistent Mistakes List across Java 21, Python 3.13, SQL & DBMS, Spring Boot 3.4, JS/TS, DSA, OS, CN, and Compiler Design.';

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: '/quiz' },
  openGraph: {
    title,
    description,
    url: `${getSiteUrl()}/quiz`,
    type: 'website',
    siteName: SITE_NAME
  },
  twitter: {
    card: 'summary_large_image',
    title,
    description
  }
};

export default function QuizPage() {
  return <QuizClient />;
}
