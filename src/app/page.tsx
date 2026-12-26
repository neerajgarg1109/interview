import { getAllLessons } from '@/lib/content';
import { HomeClient } from '@/components/HomeClient';

export default function HomePage() {
  const lessons = getAllLessons();
  return <HomeClient lessons={lessons} />;
}
