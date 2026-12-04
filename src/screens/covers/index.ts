import type { ScreenEntry } from '../registry';
import C1, { meta as C1Meta } from './C1';
import C2, { meta as C2Meta } from './C2';
import C3, { meta as C3Meta } from './C3';
import C4, { meta as C4Meta } from './C4';
import C5, { meta as C5Meta } from './C5';
import C6, { meta as C6Meta } from './C6';
import C7, { meta as C7Meta } from './C7';

// The screens of the covers page, in order.
export const coversScreens: ScreenEntry[] = [
  { meta: C1Meta, Component: C1 },
  { meta: C2Meta, Component: C2 },
  { meta: C3Meta, Component: C3 },
  { meta: C4Meta, Component: C4 },
  { meta: C5Meta, Component: C5 },
  { meta: C6Meta, Component: C6 },
  { meta: C7Meta, Component: C7 },
];
