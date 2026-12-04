import type { ScreenMeta, ScreenProps } from '@/types';
import { thumbnailsContent } from '@/content/thumbnails';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "T4",
  page: "thumbnails",
  job: "Prove the difference one to one, with a weak thumbnail and a strong one for the same video.",
  focal: "The strong one, in a green outline.",
  exit: "The dividing line between them moves as the visitor scrolls.",
  layout: "8.5 (split with a divider the visitor can move)",
  ground: "black",
};

export default function T4({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={thumbnailsContent.T4} />;
}
