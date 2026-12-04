import type { ScreenMeta, ScreenProps } from '@/types';
import { thumbnailsContent } from '@/content/thumbnails';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "T6",
  page: "thumbnails",
  job: "Real channels and one real result.",
  focal: "The quote.",
  exit: "The ticker keeps moving, and the next screen starts at the foot of it.",
  layout: "7.3 (the ticker)",
  ground: "black",
};

export default function T6({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={thumbnailsContent.T6} />;
}
