import type { ScreenMeta, ScreenProps } from '@/types';
import { coversContent } from '@/content/covers';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "C5",
  page: "covers",
  job: "Show the process and what the author receives, beginning with the idea that a cover is the first meeting between the story and its first reader.",
  focal: "The open item, in green.",
  exit: "The last item, delivery, points to the next screen.",
  layout: "7.5",
  ground: "black",
};

export default function C5({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={coversContent.C5} />;
}
