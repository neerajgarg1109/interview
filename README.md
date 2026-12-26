# TechInterviewReady

Modern CS, B.Tech/MCA, Spring Boot, and programming tutorials built with **Next.js App Router**, **TypeScript**, **Vanilla CSS**, and **MDX authoring**.

**Live Site:** [https://techinterviewready.vercel.app/](https://techinterviewready.vercel.app/)

## Highlights

- **10 Curriculum Tracks (53 static MDX lessons):**
  - **B.Tech & MCA Core:** DBMS & SQL (7-lesson mastery track), DSA & Algorithms (8-lesson mastery track), Operating Systems, Computer Networks, Compiler Design
  - **Backend & Frameworks:** Spring Boot 3.4 (6-lesson mastery track: IoC, Auto-Config, REST/JPA, `@Transactional`/AOP, Security, Microservices), React 19 & Next.js 16 (5-lesson mastery track: Fiber, Hooks, Actions/RSC, App Router/Caching, Core Web Vitals)
  - **Languages:** Java 21 LTS (7-lesson mastery track), Python 3.13 (6-lesson mastery track), JavaScript ES2025 & TypeScript 5.8 (6-lesson mastery track)
- **Interactive Visualizers inside MDX:** HashMap Buckets, JS Event Loop, SQL Joins Venn Explorer, OS CPU Scheduler (FCFS / SJF / Round Robin Gantt), and Binary Search Stepper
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
