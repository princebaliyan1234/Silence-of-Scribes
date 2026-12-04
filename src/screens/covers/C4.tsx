import type { ScreenMeta, ScreenProps } from '@/types';
import { coversContent } from '@/content/covers';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "C4",
  page: "covers",
  job: "Show that in a listing full of mass-produced AI covers, ours is the one the eye finds.",
  focal: "Our cover, in a green outline, after the visitor has looked for it.",
  exit: "The crowd pulls apart and leaves our cover alone, which leads into how it is made.",
  layout: "7.10 (portrait)",
  ground: "white",
};

export default function C4({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={coversContent.C4} />;
}
