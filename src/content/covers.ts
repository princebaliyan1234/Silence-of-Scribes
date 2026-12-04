// Text for the covers page, one entry per screen id. Every slot is a marker until Part 10 writes the copy.
// Slot lists follow the structure of each screen in research section 8. Part 10 may drop a slot that has no fact to carry.
import { markers } from './markers';

export const coversContent = {
  C1: markers('C1', [
    'label',
    'headline',
    'cardHeading',
    'cardLine',
    'button',
  ] as const),
  C2: markers('C2', [
    'label',
    'headline',
    'illustratedTitle',
    'illustratedLine',
    'photographicTitle',
    'photographicLine',
    'typographicTitle',
    'typographicLine',
  ] as const),
  C3: markers('C3', [
    'label',
    'headline',
    'line',
  ] as const),
  C4: markers('C4', [
    'label',
    'headline',
    'line',
    'button',
  ] as const),
  C5: markers('C5', [
    'label',
    'idea',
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
  C6: markers('C6', [
    'label',
    'figure',
    'quote',
    'attribution',
    'fiction',
  ] as const),
  C7: markers('C7', [
    'label',
    'headline',
    'step1Title',
    'step1Line',
    'step2Title',
    'step2Line',
    'step3Title',
    'step3Line',
    'step4Title',
    'step4Line',
    'figure',
    'button',
  ] as const),
};
