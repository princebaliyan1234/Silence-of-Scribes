// Stub from Part 1, owned by Part 2. Renders a plain box showing its name and props.
// Part 2 replaces the body. The export name and the props below stay.
import type { Ground } from '@/types';
import { StubBox } from './StubBox';

export interface ProgressSegmentsProps {
  total: number;
  current: number; // zero-based index of the green segment
  ground?: Ground;
}

export function ProgressSegments(props: ProgressSegmentsProps) {
  return <StubBox name="ProgressSegments" props={props} />;
}
