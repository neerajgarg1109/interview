#!/usr/bin/env node
import fs from 'fs';
import path from 'path';

const [, , track, slug, ...titleParts] = process.argv;
const title = titleParts.join(' ').trim();

if (!track || !slug || !title) {
  console.error('Usage: npm run new-lesson -- <track> <slug> "<Lesson Title>"');
  console.error('Tracks: dbms, os, cn, compiler-design, daa, spring-boot, java, javascript, python');
  process.exit(1);
}

const dir = path.join(process.cwd(), 'content', 'tutorials', track);
const file = path.join(dir, `${slug}.mdx`);
if (fs.existsSync(file)) {
  console.error(`Error: ${file} already exists.`);
  process.exit(1);
}

fs.mkdirSync(dir, { recursive: true });
const today = new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
const template = `---
title: "${title}"
shortTitle: "${title.slice(0, 26)}"
summary: "Write a crisp 1-sentence summary for SEO and lesson cards."
version: "2026 Ed."
level: "Intermediate"
updated: "${today}"
order: 10
tags: ["${track}"]
---

<LegacyVsModern
  title="Legacy vs. Modern Framing"
  legacy="Describe outdated textbook or Java 8-era phrasing here."
  modern="Describe the accurate, production-relevant mental model."
/>

## Core Concept

Explain the concept clearly with concrete examples and trade-offs.

\`\`\`text
Add a clean code or trace example here
\`\`\`

## Quick Checkpoint

<Checkpoint
  question="Write a concept-check question?"
  options={[
    "Option A",
    "Option B (correct)",
    "Option C",
    "Option D"
  ]}
  answer={1}
  explanation="Explain why Option B is right and why the distractors miss the mark."
/>
`;

fs.writeFileSync(file, template, 'utf8');
console.log(`Created ${path.relative(process.cwd(), file)}`);
