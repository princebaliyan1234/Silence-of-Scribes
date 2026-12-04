// Text for the thumbnails page, one entry per screen id. Every slot is a marker until Part 10 writes the copy.
// Slot lists follow the structure of each screen in research section 8. Part 10 may drop a slot that has no fact to carry.
import { markers } from './markers';

export const thumbnailsContent = {
  T1: markers('T1', [
    'label',
    'headline',
    'card1Title',
    'card2Title',
    'card3Title',
    'button',
  ] as const),
  T2: markers('T2', [
    'label',
    'headline',
    'line',
  ] as const),
  T3: markers('T3', [
    'label',
    'headline',
    'line',
    'switchGaming',
    'switchTrading',
    'button',
  ] as const),
  T4: markers('T4', [
    'label',
    'headline',
    'weakLabel',
    'strongLabel',
  ] as const),
  T5: markers('T5', [
    'label',
    'headline',
    'stage1Title',
    'stage1Line',
    'stage2Title',
    'stage2Line',
    'stage3Title',
    'stage3Line',
    'stage4Title',
    'stage4Line',
  ] as const),
  T6: markers('T6', [
    'label',
    'quote',
    'attribution',
    'channel1',
    'channel2',
    'channel3',
  ] as const),
  T7: markers('T7', [
    'label',
    'headline',
    'item1Title',
    'item1Line',
    'item2Title',
    'item2Line',
    'item3Title',
    'item3Line',
    'item4Title',
    'item4Line',
    'button',
  ] as const),
};
