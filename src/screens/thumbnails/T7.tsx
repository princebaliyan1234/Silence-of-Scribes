import type { ScreenMeta, ScreenProps } from '@/types';
import { thumbnailsContent } from '@/content/thumbnails';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "T7",
  page: "thumbnails",
  job: "Say what comes with an order and make the steps feel small.",
  focal: "The open item, in green.",
  exit: "The end of the page.",
  layout: "7.5",
  ground: "white",
};

export default function T7({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={thumbnailsContent.T7} />;
}
