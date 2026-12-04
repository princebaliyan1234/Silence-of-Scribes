import { FirstVisitGate } from '@/screens/entry/FirstVisitGate';
import { homeScreens } from '@/screens/home';
import { ScreenList } from '@/screens/registry';

export default function HomePage() {
  return (
    <FirstVisitGate>
      <ScreenList screens={homeScreens} />
    </FirstVisitGate>
  );
}
