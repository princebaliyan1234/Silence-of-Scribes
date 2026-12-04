// Proof: the five RoyalRoad fictions that use covers made by us (research section 8.8).
// A proof item is shown on screen ONLY when `verified` is true. All are false for now.
//
// Why false: RoyalRoad blocked the check of these pages, so no figure from them is known,
// and no author has agreed yet. Nothing here is invented. Titles were taken from the page
// addresses in the research document and may differ in spelling or punctuation from the pages
// themselves. Check each against the page before setting `verified` to true.
export interface ProofItem {
  id: string;
  fiction: string;              // title as given in the research document
  figure: string | null;        // a real, backed figure from the fiction's own page; null until known
  quote: string | null;         // a real line from the author; null until given
  authorAgreed: boolean;        // the author's agreement to be shown
  verified: boolean;            // true only when the figure, the quote and the agreement are checked
}

export const proof: ProofItem[] = [
  {
    id: 'lapsed-lease',
    fiction: 'The Lapsed Lease (A Cosmic Foreclosure LitRPG)',
    figure: null,
    quote: null,
    authorAgreed: false,
    verified: false,
  },
  {
    id: 'soldier-system',
    fiction: 'Soldier System (A JRPG Progression Fantasy)',
    figure: null,
    quote: null,
    authorAgreed: false,
    verified: false,
  },
  {
    id: 'cold-steel-mac',
    fiction: 'Cold Steel Mac Defy the Gods',
    figure: null,
    quote: null,
    authorAgreed: false,
    verified: false,
  },
  {
    id: 'talentless-perspective',
    fiction: 'Talentless Perspective',
    figure: null,
    quote: null,
    authorAgreed: false,
    verified: false,
  },
  {
    id: 'first-date-oblivion',
    fiction: 'First Date Oblivion (LitRPG Comedy Isekai)',
    figure: null,
    quote: null,
    authorAgreed: false,
    verified: false,
  },
];

export const verifiedProof = (): ProofItem[] => proof.filter((item) => item.verified);
