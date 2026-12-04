import type { ScreenMeta, ScreenProps } from '@/types';
import { coversContent } from '@/content/covers';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "C2",
  page: "covers",
  job: "Let the author compare an illustrated, a photographic and a typographic cover and see what each suits.",
  focal: "None until a click, because the three are equal. After a click, the chosen cover, in a green outline.",
  exit: "The chosen cover travels into the detail view and shrinks to listing size, which is the next screen.",
  layout: "4.3 (the clicked picture travels)",
  ground: "black",
};

export default function C2({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={coversContent.C2} />;
}
