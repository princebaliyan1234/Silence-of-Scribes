// Stub from Part 1, owned by Part 2. Renders a plain box showing its name and props.
// Part 2 replaces the body. The export name and the props below stay.
import type { ReactNode } from 'react';
import { StubBox } from './StubBox';

export interface OutlineFocusProps {
  children?: ReactNode;
  active?: boolean;
}

export function OutlineFocus({ children, ...rest }: OutlineFocusProps) {
  return <StubBox name="OutlineFocus" props={rest}>{children}</StubBox>;
}
