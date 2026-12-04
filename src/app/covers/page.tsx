import { coversScreens } from '@/screens/covers';
import { ScreenList } from '@/screens/registry';

export default function CoversPage() {
  return <ScreenList screens={coversScreens} />;
}
