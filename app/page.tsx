import { getMediaContent } from '@/lib/mediaLoader';
import HomeClient from '@/components/HomeClient';

export default async function Home() {
  const media = await getMediaContent();

  return <HomeClient media={media} />;
}
