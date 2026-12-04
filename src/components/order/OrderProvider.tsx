// Stub from Part 1, owned by Part 6. Mounted in src/app/layout.tsx.
// Part 6 replaces the body with the real provider and panel. The export name and props stay.
import type { ReactNode } from 'react';

export function OrderProvider({ children }: { children: ReactNode }) {
  return <>{children}</>;
}
