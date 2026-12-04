import type { ScreenMeta, ScreenProps } from '@/types';
import { thumbnailsContent } from '@/content/thumbnails';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "T3",
  page: "thumbnails",
  job: "Show a row of suggested videos where nearly every thumbnail is mass-produced AI work and ours is the one the eye finds.",
  focal: "Our thumbnail, in a green outline, after the visitor has looked for it.",
  exit: "The crowd pulls apart, and the weak and strong versions of one video appear in the next screen.",
  layout: "7.10 (landscape)",
  ground: "black",
};

export default function T3({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={thumbnailsContent.T3} />;
}
