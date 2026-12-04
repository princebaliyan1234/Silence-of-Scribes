import type { ScreenMeta, ScreenProps } from '@/types';
import { homeContent } from '@/content/home';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "H3",
  page: "home",
  job: "Show covers and thumbnails side by side, with mass-produced AI work against ours, so the visitor sees how ours stands out.",
  focal: "Our piece in each field, in a green outline, after the visitor has looked for it.",
  exit: "The crowd pulls apart toward the edges and the space between the two fields opens into the next screen.",
  layout: "7.10 (two-field)",
  ground: "black",
};

export default function H3({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={homeContent.H3} />;
}
