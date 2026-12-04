// Development pages. The folder is named %5Fdev because Next.js treats a folder that starts
// with an underscore as private; %5F gives the literal URL /_dev/....
// They are not linked anywhere and answer 404 in a production build, unless SOS_DEV_PAGES=1.
import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';

export default function DevLayout({ children }: { children: ReactNode }) {
  if (process.env.NODE_ENV === 'production' && process.env.SOS_DEV_PAGES !== '1') {
    notFound();
  }
  return <>{children}</>;
}
