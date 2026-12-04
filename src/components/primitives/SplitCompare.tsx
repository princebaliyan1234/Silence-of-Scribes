// Stub from Part 1, owned by Part 3. Renders a plain box showing its name and props.
// Part 3 replaces the body. The export name and the props below stay.
import type { Piece } from '@/types';
import type { Ground } from '@/types';
import { StubBox } from './StubBox';

export interface SplitCompareProps {
  left: Piece;
  right: Piece;
  ground?: Ground;
}

export function SplitCompare(props: SplitCompareProps) {
  return <StubBox name="SplitCompare" props={props} />;
}
