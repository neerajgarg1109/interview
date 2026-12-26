import { Suspense } from 'react';
import type { Metadata } from 'next';
import { PlaygroundClient } from '@/components/PlaygroundClient';

export const metadata: Metadata = {
  title: 'Live Code Playground',
  description: 'Interactive client-side JavaScript, HTML/CSS, and mini SQL sandbox.'
};

export default function PlaygroundPage() {
  return (
    <Suspense fallback={<div className="page-wrap">Loading playground...</div>}>
      <PlaygroundClient />
    </Suspense>
  );
}
