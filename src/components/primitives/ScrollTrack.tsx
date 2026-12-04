// Stub from Part 1, owned by Part 3. Renders a plain box showing its name and props.
// Part 3 replaces the body. The export name and the props below stay.
import type { ReactNode } from 'react';
import type { Ground } from '@/types';
import { StubBox } from './StubBox';

export interface ScrollTrackProps {
  panels: ReactNode[];
  ground?: Ground;
}

export function ScrollTrack(props: ScrollTrackProps) {
  return <StubBox name="ScrollTrack" props={props} />;
}
