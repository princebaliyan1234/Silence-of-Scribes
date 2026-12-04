import type { ScreenMeta, ScreenProps } from '@/types';
import { homeContent } from '@/content/home';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "H4",
  page: "home",
  job: "Introduce the people behind the work.",
  focal: "The studio name set very large, with photographs of the people who make the work in front of it.",
  exit: "The last letters of the name are cut by the screen edge.",
  layout: "7.3 (black panel: lettering behind a picture)",
  ground: "white",
};

export default function H4({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={homeContent.H4} />;
}
