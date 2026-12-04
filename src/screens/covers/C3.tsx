import type { ScreenMeta, ScreenProps } from '@/types';
import { coversContent } from '@/content/covers';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "C3",
  page: "covers",
  job: "Show that a cover is judged small.",
  focal: "The cover at listing size.",
  exit: "The cover ends as a small thumbnail among rows of plain lines, and the lines turn into covers on the next screen.",
  layout: "8.4 (one cover scales down while a listing builds from plain lines)",
  ground: "white",
};

export default function C3({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={coversContent.C3} />;
}
