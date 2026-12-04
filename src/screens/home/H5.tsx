import type { ScreenMeta, ScreenProps } from '@/types';
import { homeContent } from '@/content/home';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "H5",
  page: "home",
  job: "Show the hand work, one stage at a time: brief, sketch, color, finish.",
  focal: "The stage in view. Its numeral is the green mark.",
  exit: "The finished piece, in the last panel, becomes the first sheet of the next screen.",
  layout: "4.4 (horizontal scroll-driven panels)",
  ground: "black",
};

export default function H5({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={homeContent.H5} />;
}
