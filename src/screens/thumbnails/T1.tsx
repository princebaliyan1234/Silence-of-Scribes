import type { ScreenMeta, ScreenProps } from '@/types';
import { thumbnailsContent } from '@/content/thumbnails';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "T1",
  page: "thumbnails",
  job: "Show the work in volume, all at once.",
  focal: "The green card among the tiles.",
  exit: "The numbered cards, 01, 02, 03, lead the eye down into the explanation.",
  layout: "7.6",
  ground: "black",
};

export default function T1({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={thumbnailsContent.T1} />;
}
