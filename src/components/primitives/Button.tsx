'use client';

// Stub from Part 1, owned by Part 2. Renders a plain box showing its name and props.
// Part 2 replaces the body. The export name and the props below stay.
import type { ReactNode } from 'react';
import { StubBox } from './StubBox';

export interface ButtonProps {
  children?: ReactNode;
  variant?: 'main' | 'black' | 'white'; // only 'main' is blue
  href?: string;
  onClick?: () => void;
}

export function Button({ children, ...rest }: ButtonProps) {
  return <StubBox name="Button" props={rest}>{children}</StubBox>;
}
