# TechInterviewReady MDX Authoring Guide

Every tutorial page is authored as a plain `.mdx` file under:

```text
content/tutorials/<track>/<slug>.mdx
```

Available track folders: `dbms`, `os`, `cn`, `compiler-design`, `daa`, `spring-boot`, `java`, `javascript`, `python`.

## Quick Start

Scaffold a new lesson with the built-in CLI:

```bash
npm run new-lesson -- os memory-allocation "Memory Allocation & Fragmentation"
```

Next.js automatically discovers the file, generates its static route `/tutorials/os/memory-allocation`, builds its right-side Table of Contents from `##` / `###` headings, registers it in `⌘K` search, and adds it to `sitemap.xml`.

## Required Frontmatter

```yaml
---
title: "Full Page Title"
shortTitle: "Sidebar Label"
summary: "Crisp 1-sentence description used for cards & SEO meta."
version: "Java 21 LTS"
level: "Beginner → Mid"
updated: "Dec 2026"
order: 1
tags: ["java", "jvm"]
---
```

## Available Interactive MDX Components

- `<Callout type="info | tip | warning" title="...">...</Callout>`
- `<LegacyVsModern title="..." legacy="..." modern="..." />`
- `<Checkpoint question="..." options={[...]} answer={1} explanation="..." />`
- `<HashMapVisualizer />`
- `<EventLoopVisualizer />`
- `<SqlJoinsVisualizer />`
- `<CpuSchedulerVisualizer />`
- `<BinarySearchVisualizer />`
