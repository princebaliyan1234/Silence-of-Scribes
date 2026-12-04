import type { ScreenMeta, ScreenProps } from '@/types';
import { homeContent } from '@/content/home';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "H7",
  page: "home",
  job: "Send the visitor to Covers or Thumbnails.",
  focal: "The open row, in green.",
  exit: "The chosen page.",
  layout: "7.5",
  ground: "black",
};

export default function H7({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={homeContent.H7} />;
}
