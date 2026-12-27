import Link from 'next/link';
import type { Metadata } from 'next';
import { getAllLessons } from '@/lib/content';
import { TRACK_CATEGORIES, TRACKS } from '@/data/tracks';

export const metadata: Metadata = {
  title: 'Tutorials & Curriculum Index',
  description: 'Browse all 217 MDX lessons across DBMS & SQL, PostgreSQL 17, MongoDB/Redis & NoSQL, DSA & Algorithms, Aptitude & Logical Reasoning, TCS NQT/Infosys/Accenture Placements, Software Engineering & SDLC, COA & Theory of Computation, Operating Systems, Computer Networks, Compiler Design, Spring Boot 3.4, PHP 8.4 & Laravel 12, FastAPI & Django/DRF, Node.js/Express & APIs, HTML5 & CSS3 Deep-Dive, React 19 & Next.js 16, Angular 19 & Vue 3.5, Kotlin/Compose & Flutter, System Design (HLD & LLD), FAANG System Design Case Studies, Microservices & Apache Kafka, Docker/Kubernetes/DevOps, Testing/QA/SDET, Cybersecurity/AppSec & Auth, AI/LLM & RAG, Prompt Engineering/Agents & Eval Labs, Data Science & ML, Apache Spark & Airflow, AWS, Azure & GCP Cloud, Git & Linux, Behavioral/HR, Amazon Leadership Principles, Java 21, JavaScript/TypeScript, Python 3.13, C & C++23, Go 1.24, Rust 2024, and C# 13 / .NET 9.',
  alternates: { canonical: '/tutorials' }
};

export default function TutorialsIndexPage() {
  const lessons = getAllLessons();

  return (
    <div className="page-wrap">
      <div style={{ marginBottom: '1.75rem' }}>
        <h1 style={{ margin: 0, fontSize: '2rem', fontWeight: 800, letterSpacing: '-0.025em' }}>
          Tutorials &amp; Curriculum Index
        </h1>
        <p style={{ margin: '0.4rem 0 0', color: 'var(--muted-foreground)', maxWidth: '64ch' }}>
          Every page below is statically generated directly from <code className="code-font">content/tutorials/&lt;track&gt;/&lt;slug&gt;.mdx</code>. Add a new lesson anytime with <code className="code-font">npm run new-lesson</code>.
        </p>
      </div>

      {TRACK_CATEGORIES.map((category) => (
        <section key={category} style={{ marginBottom: '2.25rem' }}>
          <h2 style={{ fontSize: '1.25rem', fontWeight: 750, marginBottom: '0.9rem', paddingBottom: '0.4rem', borderBottom: '1px solid var(--border)' }}>
            {category}
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {TRACKS.filter((t) => t.category === category).map((track) => {
              const items = lessons.filter((l) => l.trackId === track.id);
              return (
                <div key={track.id}>
                  <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.55rem', marginBottom: '0.6rem' }}>
                    <span style={{ width: 10, height: 10, borderRadius: 999, background: track.accentColor }} />
                    <h3 style={{ margin: 0, fontSize: '1.05rem', fontWeight: 700 }}>{track.name}</h3>
                    <span className="badge code-font">{track.version}</span>
                    <div style={{ marginLeft: 'auto', display: 'flex', gap: '0.75rem', fontSize: '0.78rem', fontWeight: 600 }}>
                      <Link href={`/interview/${track.id}`} style={{ color: 'var(--link)' }}>Interview Qs →</Link>
                      <Link href={`/quiz/${track.id}`} style={{ color: 'var(--link)' }}>Quiz →</Link>
                    </div>
                  </div>
                  <div className="track-grid">
                    {items.map((l) => (
                      <Link key={l.href} href={l.href} className="card card-interactive track-card">
                        <div style={{ display: 'flex', justifyContent: 'space-between', gap: '0.5rem', alignItems: 'center' }}>
                          <span className="badge">{l.level}</span>
                          <span className="tnum" style={{ fontSize: '0.74rem', color: 'var(--muted-foreground)' }}>{l.readMin} min</span>
                        </div>
                        <h4 style={{ margin: 0, fontSize: '0.98rem', fontWeight: 700 }}>{l.title}</h4>
                        <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--muted-foreground)', lineHeight: 1.5 }}>{l.summary}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      ))}
    </div>
  );
}
