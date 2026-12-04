// Stub from Part 1, owned by Part 3. GSAP with ScrollTrigger is the one motion library.
// Part 3 replaces the body: one scroll action moves one beat, and with reduced motion
// every beat is shown at once. The signature does not change.
export interface ScrollBeats {
  beat: number;          // zero-based index of the beat in view
  count: number;
  reducedMotion: boolean;
}

export function useScrollBeats(count: number): ScrollBeats {
  return { beat: 0, count, reducedMotion: false };
}
