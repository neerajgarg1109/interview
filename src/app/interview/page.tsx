import { Suspense } from 'react';
import type { Metadata } from 'next';
import { InterviewClient } from '@/components/InterviewClient';

export const metadata: Metadata = {
  title: 'Interview Prep Flashcards (48 Tracks, 1,344+ Q&As)',
  description: 'Active-recall interview questions with hints, follow-up traps, and recall grading across 48 tracks including Elasticsearch & OpenSearch, React Native & Expo, Salesforce (Admin, Apex & LWC), Discrete Math & Verbal Ability, Oracle PL/SQL/MySQL/Enterprise SQL, Deep Learning/PyTorch/NumPy/Pandas, Power BI/Tableau/Excel, TCS NQT/Infosys/Accenture, Amazon LPs, FAANG HLD Case Studies, LLM Evals, Java 21, Spring Boot 3.4, Python/FastAPI/Django, Go, Rust, C#/.NET 9, React 19/Next 16, SQL/DBMS, PostgreSQL, Spark/Airflow, AWS/Azure/GCP, and DSA.',
  alternates: { canonical: '/interview' }
};

export default function InterviewPage() {
  return (
    <div className="page-wrap" style={{ maxWidth: 980 }}>
      <div style={{ marginBottom: '1.25rem' }}>
        <h1 style={{ margin: 0, fontSize: '1.9rem', fontWeight: 800, letterSpacing: '-0.02em' }}>
          Interview Prep Deck
        </h1>
        <p style={{ margin: '0.35rem 0 0', color: 'var(--muted-foreground)' }}>
          Pick a dedicated track hub below for SEO-structured Q&amp;As or drill across all subjects with spaced active recall.
        </p>
      </div>
      <Suspense fallback={<div>Loading flashcards...</div>}>
        <InterviewClient />
      </Suspense>
    </div>
  );
}
