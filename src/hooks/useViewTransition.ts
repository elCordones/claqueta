import { useCallback } from 'react';

/**
 * Wraps state transitions in the native View Transitions API when supported
 * and when the user has not requested reduced motion.
 */
export function useViewTransition() {
  return useCallback((update: () => void) => {
    if (typeof document === 'undefined') {
      update();
      return;
    }
    const reduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => { finished: Promise<void> };
    };
    if (!reduced && typeof doc.startViewTransition === 'function') {
      try {
        doc.startViewTransition(() => update());
        return;
      } catch {
        // Fallback immediately
      }
    }
    update();
  }, []);
}
