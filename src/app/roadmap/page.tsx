import type { Metadata } from 'next';
import { RoadmapClient } from '@/components/RoadmapClient';

export const metadata: Metadata = {
  title: 'Study Roadmaps',
  description: 'Structured 4-week study checklists for B.Tech/MCA Core CS and Java 21 + Spring Boot 3.4 backend prep.'
};

export default function RoadmapPage() {
  return <RoadmapClient />;
}
