# Tech Interview Ready

Modern CS, B.Tech/MCA, Spring Boot, and programming tutorials built with **Next.js App Router**, **TypeScript**, **Vanilla CSS**, and **MDX authoring**.

**Live Site:** [https://techinterviewready.vercel.app/](https://techinterviewready.vercel.app/)

## Highlights

- **48 Curriculum Tracks (252 static MDX lessons — 48/48 full mastery depth, 28 Q&As & 20 MCQs each!):**
  - **B.Tech, MCA, GATE & Placements:** DBMS & SQL (7-lesson mastery track), DSA & Algorithms (8-lesson mastery track), Aptitude & Logical Reasoning (5-lesson mastery track), Discrete Mathematics & Verbal Ability (5-lesson mastery track), TCS NQT, Infosys & Accenture Prep (5-lesson mastery track), Software Engineering & SDLC (5-lesson mastery track), Operating Systems (6-lesson mastery track), Computer Networks (6-lesson mastery track), Compiler Design (5-lesson mastery track), COA & Theory of Computation (5-lesson mastery track)
  - **Backend, Frontend, Mobile, Cloud, AI & Data:** Spring Boot 3.4 (6-lesson mastery track), PHP 8.4 & Laravel 12 (5-lesson mastery track), FastAPI & Django (5-lesson mastery track), Node.js, Express & APIs (5-lesson mastery track), MongoDB, Redis & NoSQL (5-lesson mastery track), Elasticsearch & OpenSearch (5-lesson mastery track), HTML5 & CSS3 Deep-Dive (5-lesson mastery track), React 19 & Next.js 16 (5-lesson mastery track), Angular 19 & Vue 3.5 (5-lesson mastery track), Kotlin, Compose & Flutter (5-lesson mastery track), React Native & Expo (5-lesson mastery track), System Design HLD & LLD (5-lesson mastery track), FAANG System Design Case Studies (5-lesson mastery track), Microservices & Apache Kafka (5-lesson mastery track), Docker, Kubernetes & DevOps (5-lesson mastery track), Software Testing, QA & SDET (5-lesson mastery track), Cybersecurity, AppSec & Auth (5-lesson mastery track), AI / LLM Engineering & RAG (5-lesson mastery track), Prompt Engineering, Agents & Eval Labs (5-lesson mastery track), Data Science & ML Foundations (5-lesson mastery track), Deep Learning, PyTorch, NumPy & Pandas (5-lesson mastery track), Apache Spark & Airflow (5-lesson mastery track), Power BI, Tableau & Advanced Excel (5-lesson mastery track), AWS Cloud Fundamentals (5-lesson mastery track), Azure & GCP Cloud Architecture (5-lesson mastery track), Salesforce (Admin, Apex & LWC) (5-lesson mastery track), Git & Linux Mastery (5-lesson mastery track), PostgreSQL Internals & Tuning (5-lesson mastery track), Oracle PL/SQL, MySQL & Enterprise SQL (5-lesson mastery track), Behavioral, HR & Managerial (5-lesson mastery track), Amazon Leadership Principles (5-lesson mastery track)
  - **Languages:** Java 21 LTS (7-lesson mastery track), Python 3.13 (6-lesson mastery track), JavaScript ES2025 & TypeScript 5.8 (6-lesson mastery track), C & C++23 (5-lesson mastery track), Go 1.24 Concurrency & Backend (5-lesson mastery track), Rust 2024 Systems & Concurrency (5-lesson mastery track), C# 13 & .NET 9 Platform (5-lesson mastery track)
- **15 Interactive Visualizers inside MDX:** Double-Entry Payments Ledger Lab, RAG Triad & CI Eval Gate Inspector, Ticketmaster Seat Hold Concurrency Lab, Spark Shuffle & Data Skew Lab, Kafka Consumer Group & Partition Simulator, CSS Flexbox & Grid Playground, Consistent Hashing Ring, RAG Hybrid Search & RRF, TCP 3-Way Handshake & State Machine, Git Merge vs Rebase vs Squash, HashMap Buckets, JS Event Loop, SQL Joins Venn Explorer, OS CPU Scheduler (FCFS / SJF / Round Robin Gantt), and Binary Search Stepper
- **Active Recall & Practice Labs:**
  - `/interview` & `/interview/[track]` — Dedicated SEO interview hubs with `FAQPage` + `BreadcrumbList` JSON-LD, topic-tag filtering, hints, follow-up traps, pitfalls, and recall grading
  - `/quiz` & `/quiz/[track]` — Dedicated topic MCQ quiz hubs with `Quiz` JSON-LD, timed mode, persistent Mistakes List, and Share Score button
  - `/playground` — Sandboxed JS iframe, live HTML/CSS preview, and in-memory SQL subset engine
  - `/roadmap` — Structured 4-week and 2-week mastery checklists
- **Zero-clutter Vanilla CSS theme** with light/dark mode, reading size toggle (`Aa`), scroll reading progress bar, lesson Share button, and `⌘K` / `Ctrl+K` global search
- **SEO & Growth ready:** Static generation per lesson, dynamic OpenGraph card (`/opengraph-image`), web manifest (`/manifest.webmanifest`), `TechArticle` / `FAQPage` / `Quiz` / `BreadcrumbList` / `WebSite` JSON-LD, canonical URLs, `sitemap.xml`, `robots.txt`, and optional `GOOGLE_SITE_VERIFICATION` env var

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm start
```

Author a new MDX lesson (see [AUTHORING.md](./AUTHORING.md)):

```bash
npm run new-lesson -- dbms b-trees-internals "B-Tree vs B+Tree Internals"
```
