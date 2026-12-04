// Text for the shell (Part 5) and the order panel (Part 6). Markers until Part 10 writes the copy.
import { markers } from './markers';

export const shellContent = markers('SHELL', [
  'logo',
  'services',
  'covers',
  'thumbnails',
  'contact',
] as const);

export const orderContent = markers('ORDER', [
  'step1Title',
  'step2Title',
  'step3Title',
  'step4Title',
  'optionIllustrated',
  'optionPhotographic',
  'optionTypographic',
  'optionGaming',
  'optionTrading',
  'fieldTitle',
  'fieldGenre',
  'fieldSummary',
  'fieldElements',
  'fieldVideoTitle',
  'fieldVideoTopic',
  'fieldReference',
  'fieldName',
  'fieldEmail',
  'send',
  'afterSend',
  'errorGeneric',
] as const);
