import { HomeClient } from '@/components/HomeClient';
import { getSiteContent } from '@/lib/contentStore';

export const dynamic = 'force-dynamic';

export default function HomePage() {
  const content = getSiteContent();
  return <HomeClient content={content} />;
}
