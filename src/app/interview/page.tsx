import { Suspense } from 'react';
import type { Metadata } from 'next';
import { InterviewClient } from '@/components/InterviewClient';

export const metadata: Metadata = {
  title: 'Interview Prep Flashcards',
  description: 'Active-recall interview questions with hints, follow-up traps, and recall grading for DBMS, OS, CN, Compiler Design, DAA, Spring Boot, Java 21, JS, and Python.'
};

export default function InterviewPage() {
  return (
    <Suspense fallback={<div className="page-wrap">Loading flashcards...</div>}>
      <InterviewClient />
    </Suspense>
  );
}
