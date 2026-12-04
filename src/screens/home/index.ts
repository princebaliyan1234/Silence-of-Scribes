import type { ScreenEntry } from '../registry';
import H1, { meta as H1Meta } from './H1';
import H2, { meta as H2Meta } from './H2';
import H3, { meta as H3Meta } from './H3';
import H4, { meta as H4Meta } from './H4';
import H5, { meta as H5Meta } from './H5';
import H6, { meta as H6Meta } from './H6';
import H7, { meta as H7Meta } from './H7';

// The screens of the home page, in order.
export const homeScreens: ScreenEntry[] = [
  { meta: H1Meta, Component: H1 },
  { meta: H2Meta, Component: H2 },
  { meta: H3Meta, Component: H3 },
  { meta: H4Meta, Component: H4 },
  { meta: H5Meta, Component: H5 },
  { meta: H6Meta, Component: H6 },
  { meta: H7Meta, Component: H7 },
];
