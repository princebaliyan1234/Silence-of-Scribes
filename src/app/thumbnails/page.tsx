import { thumbnailsScreens } from '@/screens/thumbnails';
import { ScreenList } from '@/screens/registry';

export default function ThumbnailsPage() {
  return <ScreenList screens={thumbnailsScreens} />;
}
