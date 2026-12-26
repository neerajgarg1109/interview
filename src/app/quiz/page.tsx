import type { Metadata } from 'next';
import { QuizClient } from '@/components/QuizClient';

export const metadata: Metadata = {
  title: 'MCQ Quiz Lab',
  description: 'Timed MCQ quizzes with instant explanations and a persistent Mistakes List across all B.Tech/MCA core subjects and Spring Boot.'
};

export default function QuizPage() {
  return <QuizClient />;
}
