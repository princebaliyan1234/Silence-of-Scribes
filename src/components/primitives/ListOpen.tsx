'use client';

// Stub from Part 1, owned by Part 2. Renders a plain box showing its name and props.
// Part 2 replaces the body. The export name and the props below stay.
import type { Piece } from '@/types';
import type { Ground } from '@/types';
import { StubBox } from './StubBox';

export interface ListOpenItem {
  id: string;
  title: string;
  detail?: string;
  picture?: Piece;
}

export interface ListOpenProps {
  items: ListOpenItem[];
  openId?: string;
  onOpen?: (id: string) => void;
  ground?: Ground;
}

export function ListOpen(props: ListOpenProps) {
  return <StubBox name="ListOpen" props={props} />;
}
