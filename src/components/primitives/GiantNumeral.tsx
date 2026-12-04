// Stub from Part 1, owned by Part 2. Renders a plain box showing its name and props.
// Part 2 replaces the body. The export name and the props below stay.
import type { Ground } from '@/types';
import { StubBox } from './StubBox';

export interface GiantNumeralProps {
  value: string;
  size?: 's7' | 's8';
  cropped?: 'left' | 'right' | 'none';
  ground?: Ground;
}

export function GiantNumeral(props: GiantNumeralProps) {
  return <StubBox name="GiantNumeral" props={props} />;
}
