// Stub from Part 1, owned by Part 2. This one is already a working wrapper:
// a full-viewport section with a ground and a data attribute for the screen id.
import type { ReactNode } from 'react';
import type { Ground } from '@/types';
import styles from './Screen.module.css';

export interface ScreenWrapperProps {
  id: string;
  ground: Ground;
  children?: ReactNode;
}

export function Screen({ id, ground, children }: ScreenWrapperProps) {
  return (
    <section className={styles.screen} data-screen={id} data-ground={ground}>
      {children}
    </section>
  );
}
