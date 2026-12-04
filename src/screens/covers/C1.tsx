import type { ScreenMeta, ScreenProps } from '@/types';
import { coversContent } from '@/content/covers';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "C1",
  page: "covers",
  job: "Show covers at full size, first.",
  focal: "The middle cover.",
  exit: "The middle cover is the one that opens into the next screen.",
  layout: "7.2",
  ground: "white",
};

export default function C1({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={coversContent.C1} />;
}
