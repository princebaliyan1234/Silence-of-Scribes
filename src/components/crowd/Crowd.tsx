'use client';

// Stub from Part 1, owned by Part 4. A plain static grid with the right props:
// no motion, no green outline, no beats. Part 4 replaces the body. The export name
// and CrowdProps (from src/types) stay.
import Image from 'next/image';
import type { CrowdProps, Piece } from '@/types';
import { StubBox } from '@/components/primitives/StubBox';
import styles from './Crowd.module.css';

function Tiles({ pieces, ratio }: { pieces: Piece[]; ratio: 'cover' | 'thumbnail' }) {
  return (
    <ul className={`${styles.grid} ${ratio === 'cover' ? styles.covers : styles.thumbnails}`}>
      {pieces.map((piece) => (
        <li key={piece.id}>
          <Image src={piece.src} alt={piece.alt} width={piece.width} height={piece.height} />
        </li>
      ))}
    </ul>
  );
}

export function Crowd({ variant, ours, crowd, ground, onOrder }: CrowdProps) {
  const oursIsPair = 'cover' in ours;
  const oursCover = oursIsPair ? ours.cover : ours;
  const oursThumb = oursIsPair ? ours.thumbnail : ours;
  const crowdCovers = crowd.filter((p) => p.kind === 'ai-cover');
  const crowdThumbs = crowd.filter((p) => p.kind === 'ai-thumbnail');

  return (
    <div className={styles.crowd} data-ground={ground}>
      <StubBox name="Crowd" props={{ variant, ours, crowd, ground, onOrder }} />
      {variant === 'two-field' ? (
        <div className={styles.fields}>
          <Tiles pieces={[oursCover, ...crowdCovers]} ratio="cover" />
          <Tiles pieces={[oursThumb, ...crowdThumbs]} ratio="thumbnail" />
        </div>
      ) : variant === 'portrait' ? (
        <Tiles pieces={[oursCover, ...crowdCovers]} ratio="cover" />
      ) : (
        <Tiles pieces={[oursThumb, ...crowdThumbs]} ratio="thumbnail" />
      )}
    </div>
  );
}
