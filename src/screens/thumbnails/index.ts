import type { ScreenEntry } from '../registry';
import T1, { meta as T1Meta } from './T1';
import T2, { meta as T2Meta } from './T2';
import T3, { meta as T3Meta } from './T3';
import T4, { meta as T4Meta } from './T4';
import T5, { meta as T5Meta } from './T5';
import T6, { meta as T6Meta } from './T6';
import T7, { meta as T7Meta } from './T7';

// The screens of the thumbnails page, in order.
export const thumbnailsScreens: ScreenEntry[] = [
  { meta: T1Meta, Component: T1 },
  { meta: T2Meta, Component: T2 },
  { meta: T3Meta, Component: T3 },
  { meta: T4Meta, Component: T4 },
  { meta: T5Meta, Component: T5 },
  { meta: T6Meta, Component: T6 },
  { meta: T7Meta, Component: T7 },
];
