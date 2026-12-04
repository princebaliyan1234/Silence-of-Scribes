// Stub from Part 1, owned by Part 3. Renders a plain box showing its name and props.
// Part 3 replaces the body. The export name and the props below stay.
import type { ReactNode } from 'react';
import type { Ground } from '@/types';
import { StubBox } from './StubBox';

export interface SheetStackProps {
  sheets: ReactNode[];
  ground?: Ground;
}

export function SheetStack(props: SheetStackProps) {
  return <StubBox name="SheetStack" props={props} />;
}
