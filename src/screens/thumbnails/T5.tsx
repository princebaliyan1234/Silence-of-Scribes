import type { ScreenMeta, ScreenProps } from '@/types';
import { thumbnailsContent } from '@/content/thumbnails';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "T5",
  page: "thumbnails",
  job: "Show the stages and the time they take.",
  focal: "The stage in view. Its index numeral is green.",
  exit: "The last cell holds the finished thumbnail, which grows into the next screen.",
  layout: "7.3 (hairline cells with index numbers)",
  ground: "white",
};

export default function T5({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={thumbnailsContent.T5} />;
}
