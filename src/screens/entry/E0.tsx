import type { ScreenMeta, ScreenProps } from '@/types';
import { entryContent } from '@/content/entry';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "E0",
  page: "entry",
  job: "Ask which of the two the visitor needs, and let them choose.",
  focal: "The question, on a green flat shape. The only green on the screen.",
  exit: "Either answer opens its page.",
  layout: "7.4",
  ground: "black",
};

export default function E0({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={entryContent.E0} />;
}
