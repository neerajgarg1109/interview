import type { Metadata } from 'next';
import { getAllLessons } from '@/lib/content';
import { TutorialsIndexClient } from '@/components/TutorialsIndexClient';
import { getSiteUrl, safeJsonLd, SITE_NAME } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Tutorials & Curriculum Index (48 Tracks, 252 Guides)',
  description: 'Browse all 252 MDX lessons across DBMS & SQL, Oracle PL/SQL/MySQL & Enterprise SQL, PostgreSQL 17, MongoDB/Redis & NoSQL, Elasticsearch & OpenSearch, DSA & Algorithms, Aptitude & Logical Reasoning, Discrete Mathematics & Verbal Ability, TCS NQT/Infosys/Accenture Placements, Software Engineering & SDLC, COA & Theory of Computation, Operating Systems, Computer Networks, Compiler Design, Spring Boot 3.4, PHP 8.4 & Laravel 12, FastAPI & Django/DRF, Node.js/Express & APIs, HTML5 & CSS3 Deep-Dive, React 19 & Next.js 16, Angular 19 & Vue 3.5, Kotlin/Compose & Flutter, React Native & Expo, System Design (HLD & LLD), FAANG System Design Case Studies, Microservices & Apache Kafka, Docker/Kubernetes/DevOps, Testing/QA/SDET, Cybersecurity/AppSec & Auth, AI/LLM & RAG, Prompt Engineering/Agents & Eval Labs, Data Science & ML, Deep Learning/PyTorch/NumPy & Pandas, Apache Spark & Airflow, Power BI/Tableau & Advanced Excel, AWS, Azure & GCP Cloud, Salesforce (Admin, Apex & LWC), Git & Linux, Behavioral/HR, Amazon Leadership Principles, Java 21, JavaScript/TypeScript, Python 3.13, C & C++23, Go 1.24, Rust 2024, and C# 13 / .NET 9.',
  alternates: { canonical: '/tutorials' }
};

export default function TutorialsIndexPage() {
  const lessons = getAllLessons();
  const siteUrl = getSiteUrl();

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Tutorials', item: `${siteUrl}/tutorials` }
        ]
      },
      {
        '@type': 'CollectionPage',
        name: `${SITE_NAME} Tutorials & Curriculum Index`,
        description: `Browse ${lessons.length} static MDX lessons across 48 CS, placement, backend, frontend, cloud, data, and AI tracks.`,
        url: `${siteUrl}/tutorials`,
        numberOfItems: lessons.length
      }
    ]
  };

  return (
    <div className="page-wrap">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: safeJsonLd(schema) }}
      />
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.025em' }}>
          Tutorials &amp; Curriculum Index
        </h1>
        <p style={{ margin: '0.4rem 0 0', color: 'var(--muted-foreground)', maxWidth: '66ch' }}>
          Filter across all <strong className="tnum">{lessons.length}</strong> statically generated MDX lessons by category or keyword — every guide links straight to its active-recall Interview Q&amp;As and timed MCQ quiz.
        </p>
      </div>
      <TutorialsIndexClient lessons={lessons} />
    </div>
  );
}
