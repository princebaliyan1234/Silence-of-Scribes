// Text for the entry page, one entry per screen id. Every slot is a marker until Part 10 writes the copy.
// Slot lists follow the structure of each screen in research section 8. Part 10 may drop a slot that has no fact to carry.
import { markers } from './markers';

export const entryContent = {
  E0: markers('E0', [
    'question',
    'answerCovers',
    'answerThumbnails',
  ] as const),
};
