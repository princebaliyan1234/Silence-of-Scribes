// Stub from Part 1, owned by Part 5. Used by src/app/page.tsx.
// Part 1 behavior: renders the first-visit screen (E0) and then Home, always, in order.
// Part 5 replaces the body with the real once-per-browser logic. Export name and `children` stay.
import type { ReactNode } from 'react';
import { ScreenList } from '@/screens/registry';
import { entryScreens } from './index';

export function FirstVisitGate({ children }: { children: ReactNode }) {
  return (
    <>
      <ScreenList screens={entryScreens} />
      {children}
    </>
  );
}
