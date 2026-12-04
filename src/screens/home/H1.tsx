import type { ScreenMeta, ScreenProps } from '@/types';
import { homeContent } from '@/content/home';
import { ScreenStub } from '../ScreenStub';

// Stub from Part 1. Job, focal point, exit and layout are copied from research section 8.
export const meta: ScreenMeta = {
  id: "H1",
  page: "home",
  job: "Show the work before saying anything about it.",
  focal: "The headline.",
  exit: "The row of pictures runs off the bottom edge and the first picture is a portrait cover, which leads the eye down.",
  layout: "7.1",
  ground: "black",
};

export default function H1({ ground }: ScreenProps) {
  return <ScreenStub meta={meta} ground={ground} content={homeContent.H1} />;
}
