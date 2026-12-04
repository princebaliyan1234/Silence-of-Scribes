import type { ScreenMeta, ScreenProps } from '@/types';
import { homeContent } from '@/content/home';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "H2",
  page: "home",
  job: "Say that a thumbnail is one frame of a video and a cover is the face of a book, and show both at their true shapes.",
  focal: "The pair of pictures, a portrait cover beside a landscape thumbnail.",
  exit: "The hairline between the halves runs down into the next screen.",
  layout: "7.3 (first split panel)",
  ground: "white",
};

export default function H2({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={homeContent.H2} />;
}
