import type { ScreenMeta, ScreenProps } from '@/types';
import { coversContent } from '@/content/covers';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "C6",
  page: "covers",
  job: "One real author, one real result.",
  focal: "The result, set very large and cut by the page edge.",
  exit: "The cut numeral continues into the next screen.",
  layout: "7.3 (white panel: giant numeral with the quote beside it)",
  ground: "white",
};

export default function C6({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={coversContent.C6} />;
}
