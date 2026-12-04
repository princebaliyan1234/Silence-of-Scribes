// Stub from Part 1, owned by Part 6. Returns an OrderApi that does nothing.
// Part 6 replaces it with the real hook. The signature does not change.
import type { OrderApi } from '@/types';

const noop = () => {};

export function useOrder(): OrderApi {
  return { isOpen: false, open: noop, close: noop };
}
