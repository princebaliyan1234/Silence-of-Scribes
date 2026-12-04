import type { ScreenMeta, ScreenProps } from '@/types';
import { coversContent } from '@/content/covers';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "C7",
  page: "covers",
  job: "Make ordering feel small, with steps that each contain a time or a person.",
  focal: "The blue button, the main one. The green goes to the figure the button belongs to.",
  exit: "The end of the page.",
  layout: "7.3 (index cells) and 3.2 (numbered steps)",
  ground: "black",
};

export default function C7({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={coversContent.C7} />;
}
