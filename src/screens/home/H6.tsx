import type { ScreenMeta, ScreenProps } from '@/types';
import { homeContent } from '@/content/home';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "H6",
  page: "home",
  job: "Show delivered work next to what the client said and what it did.",
  focal: "The top sheet of the stack.",
  exit: "The sheets slide out and reveal the next screen.",
  layout: "4.2 (stack of paper sheets)",
  ground: "white",
};

export default function H6({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={homeContent.H6} />;
}
