import type { ScreenMeta, ScreenProps } from '@/types';
import { thumbnailsContent } from '@/content/thumbnails';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "T2",
  page: "thumbnails",
  job: "Explain that a thumbnail is one frame picked out of the video.",
  focal: "The chosen frame, in a green outline.",
  exit: "The chosen frame grows to fill the screen, which becomes the first half of the next screen.",
  layout: "4.4 (the film-strip note)",
  ground: "white",
};

export default function T2({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={thumbnailsContent.T2} />;
}
