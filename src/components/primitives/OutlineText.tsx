// Stub from Part 1, owned by Part 2. Renders a plain box showing its name and props.
// Part 2 replaces the body. The export name and the props below stay.
import type { ReactNode } from 'react';
import type { Ground } from '@/types';
import { StubBox } from './StubBox';

export interface OutlineTextProps {
  children?: ReactNode;
  ground?: Ground;
}

export function OutlineText({ children, ...rest }: OutlineTextProps) {
  return <StubBox name="OutlineText" props={rest}>{children}</StubBox>;
}
