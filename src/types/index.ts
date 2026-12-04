// src/types/index.ts
// The shared contracts (build plan section 3.5). Frozen after Part 1.
export type Ground = 'black' | 'white';

export type PieceKind =
  | 'cover-illustrated' | 'cover-photographic' | 'cover-typographic'
  | 'thumbnail-gaming'  | 'thumbnail-trading'
  | 'ai-cover'          | 'ai-thumbnail';

export type Maker = 'prince' | 'pranjal' | 'priyanshu';

export interface Piece {
  id: string;
  kind: PieceKind;
  src: string;          // path under /public/assets
  alt: string;
  width: number;
  height: number;       // covers 2:3, thumbnails 16:9
  maker?: Maker;        // absent for AI examples
  placeholder?: boolean;
}

export type PageId = 'entry' | 'home' | 'covers' | 'thumbnails';

export interface ScreenMeta {
  id: string;           // 'H3', 'C4', 'T1', 'E0'
  page: PageId;
  job: string;
  focal: string;
  exit: string;
  layout: string;       // research document reference, e.g. '7.10'
  ground: Ground;
}

export interface ScreenProps { ground: Ground }

export type OrderKind =
  | 'illustrated' | 'photographic' | 'typographic'
  | 'gaming' | 'trading';

export interface OrderApi {
  isOpen: boolean;
  open: (preset?: OrderKind) => void;
  close: () => void;
}

export interface CrowdProps {
  variant: 'two-field' | 'portrait' | 'landscape';
  ours: Piece | { cover: Piece; thumbnail: Piece };
  crowd: Piece[];       // about 30 for a field
  ground: Ground;
  onOrder?: () => void; // wired to the order panel by the page
}

export interface OrderPayload {
  kind: OrderKind;
  title?: string;
  genre?: string;
  summary?: string;
  elements?: string;
  videoTopic?: string;
  referenceLink?: string;
  name: string;
  email: string;
}
