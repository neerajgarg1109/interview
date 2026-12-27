import type { Metadata } from 'next';
import { QuizClient } from '@/components/QuizClient';
import { getSiteUrl, SITE_NAME } from '@/lib/site';

const title = 'MCQ Quiz Lab — 960 Timed CS, Search, Mobile, Salesforce, SQL, ML, Cloud & AI MCQs';
const description =
  'Timed MCQ quizzes with instant explanations and a persistent Mistakes List across 48 tracks: Elasticsearch & OpenSearch, React Native & Expo, Salesforce (Admin, Apex & LWC), Discrete Math & Verbal Ability, Oracle PL/SQL/MySQL/Enterprise SQL, PyTorch/DL/NumPy/Pandas, Power BI/Tableau/Excel, Java 21, Python 3.13, FastAPI/Django, Go, Rust, C#/.NET 9, SQL & DBMS, PostgreSQL 17, Spring Boot 3.4, React 19/Next 16, System Design, Kafka, Spark/Airflow, AWS/Azure/GCP, AI/LLM Evals, TCS NQT/Placements, DSA, OS, CN, and Compiler Design.';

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
