// Stub from Part 1, owned by Part 5. Mounted in src/app/layout.tsx.
// Part 5 replaces the body with the real navigation bar (Services dropdown) and footer.
// The export name and the `children` prop stay.
import Link from 'next/link';
import type { ReactNode } from 'react';
import { StubBox } from '@/components/primitives/StubBox';
import { shellContent } from '@/content/shell';
import styles from './Shell.module.css';

export function Shell({ children }: { children: ReactNode }) {
  return (
    <>
      <header className={styles.bar} data-ground="black">
        <StubBox name="Navigation">
          <nav className={styles.links}>
            <Link href="/">{shellContent.logo}</Link>
            <span>{shellContent.services}:</span>
            <Link href="/covers">{shellContent.covers}</Link>
            <Link href="/thumbnails">{shellContent.thumbnails}</Link>
          </nav>
        </StubBox>
      </header>
      <main>{children}</main>
      <footer className={styles.bar} data-ground="black">
        <StubBox name="Footer">
          <p>{shellContent.contact}</p>
        </StubBox>
      </footer>
    </>
  );
}
