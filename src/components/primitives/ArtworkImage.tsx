// Stub from Part 1, owned by Part 2. Renders a plain box showing its name and props.
// Part 2 replaces the body. The export name and the props below stay.
import type { Piece } from '@/types';
import { StubBox } from './StubBox';

export interface ArtworkImageProps {
  piece: Piece;
  priority?: boolean;
  sizes?: string;
}

export function ArtworkImage(props: ArtworkImageProps) {
  return <StubBox name="ArtworkImage" props={props} />;
}
