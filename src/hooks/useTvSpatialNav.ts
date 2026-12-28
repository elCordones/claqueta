import { useEffect } from 'react';

export type SpatialDirection = 'up' | 'down' | 'left' | 'right';

export interface SpatialRect {
  left: number;
  top: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

export interface SpatialCandidate<T> {
  item: T;
  rect: SpatialRect;
}

/**
 * Pure 2D geometric spatial navigation selector (Netflix / Android TV style).
 * Heavily weights alignment along the primary direction axis to keep row/column movement intuitive.
 */
export function findBestSpatialCandidate<T>(
  origin: SpatialRect,
  candidates: Array<SpatialCandidate<T>>,
  direction: SpatialDirection
): T | null {
  const ox = origin.left + origin.width / 2;
  const oy = origin.top + origin.height / 2;

  let bestItem: T | null = null;
  let bestScore = Number.POSITIVE_INFINITY;

  for (const cand of candidates) {
    const r = cand.rect;
    if (r.width <= 0 || r.height <= 0) continue;

    const cx = r.left + r.width / 2;
    const cy = r.top + r.height / 2;
    const dx = cx - ox;
    const dy = cy - oy;

    let primary = 0;
    let secondary = 0;

    if (direction === 'right') {
      if (dx <= 4) continue;
      primary = dx;
      secondary = Math.abs(dy);
    } else if (direction === 'left') {
      if (dx >= -4) continue;
      primary = -dx;
      secondary = Math.abs(dy);
    } else if (direction === 'down') {
      if (dy <= 4) continue;
      primary = dy;
      secondary = Math.abs(dx);
    } else {
      if (dy >= -4) continue;
      primary = -dy;
      secondary = Math.abs(dx);
    }

    // Penalize cross-axis drift so rows/columns feel crisp and predictable
    const score = primary + secondary * 2.6;
    if (score < bestScore) {
      bestScore = score;
      bestItem = cand.item;
    }
  }

  return bestItem;
}

const FOCUSABLE_SELECTOR = [
  'button:not([disabled])',
  'a[href]',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'summary',
  '[tabindex]:not([tabindex="-1"])',
].join(',');

/**
 * Determines whether Smart TV D-Pad arrows should move focus spatially out of the current element.
 * - Text/search/url/password inputs allow Up/Down escape unless an autocomplete listbox is open,
 *   while keeping Left/Right for native text cursor editing.
 * - <select> allows Left/Right escape in TV mode while keeping Up/Down for option selection.
 * - <textarea> keeps all arrow keys native.
 */
export function shouldHandleSpatialArrow(
  active: Element | null,
  direction: SpatialDirection,
  tvMode: boolean
): boolean {
  if (!tvMode) return false;
  if (!active) return true;
  const tag = active.tagName.toUpperCase();
  if (tag === 'TEXTAREA') return false;
  if (tag === 'SELECT') {
    return direction === 'left' || direction === 'right';
  }
  if (tag === 'INPUT') {
    const type = (active as HTMLInputElement).type.toLowerCase();
    if (type === 'checkbox' || type === 'radio' || type === 'button' || type === 'submit') {
      return true;
    }
    if (direction === 'left' || direction === 'right') {
      return false;
    }
    const hasOpenAutocomplete = Boolean(
      active.closest('.autocomplete-wrap')?.querySelector('.autocomplete-list')
    );
    return !hasOpenAutocomplete;
  }
  return true;
}

function getActiveScopeRoot(): HTMLElement {
  const openDialogs = document.querySelectorAll<HTMLDialogElement>('dialog[open]');
  if (openDialogs.length > 0) {
    return openDialogs[openDialogs.length - 1];
  }
  return document.body;
}

function getVisibleFocusableElements(root: HTMLElement): HTMLElement[] {
  const nodes = Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR));
  return nodes.filter((el) => {
    if (el.closest('[inert]')) return false;
    // Skip elements inside closed <details> (other than the <summary>)
    const parentDetails = el.closest('details');
    if (parentDetails && !parentDetails.open && el.tagName.toUpperCase() !== 'SUMMARY') {
      return false;
    }
    const rect = el.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0;
  });
}

function keyToDirection(key: string): SpatialDirection | null {
  switch (key) {
    case 'ArrowUp':
      return 'up';
    case 'ArrowDown':
      return 'down';
    case 'ArrowLeft':
      return 'left';
    case 'ArrowRight':
      return 'right';
    default:
      return null;
  }
}

/**
 * Enables Smart TV D-Pad remote navigation (Arrow keys + OK/Enter toggling checkboxes & radios).
 * Also auto-focuses the primary CTA (`[data-tv-autofocus="true"]`) whenever `phaseKey` changes in TV mode.
 */
export function useTvSpatialNav(tvMode: boolean, phaseKey: string): void {
  // Auto-focus primary CTA on screen transitions in TV mode
  useEffect(() => {
    if (!tvMode) return;
    const id = window.setTimeout(() => {
      if (document.querySelector('dialog[open]')) return;
      const primary = document.querySelector<HTMLElement>('[data-tv-autofocus="true"]');
      if (primary && !primary.hasAttribute('disabled')) {
        primary.focus({ preventScroll: false });
      }
    }, 60);
    return () => window.clearTimeout(id);
  }, [tvMode, phaseKey]);

  // Global D-Pad arrow navigation & OK/Enter support for checkboxes/radios
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const active = document.activeElement as HTMLElement | null;

      // Critical Smart TV fix: OK button sends Enter, which natively does NOT toggle checkboxes/radios!
      if (e.key === 'Enter' && active && active.tagName.toUpperCase() === 'INPUT') {
        const inputType = (active as HTMLInputElement).type.toLowerCase();
        if (inputType === 'checkbox' || inputType === 'radio') {
          e.preventDefault();
          active.click();
          return;
        }
      }

      const direction = keyToDirection(e.key);
      if (!direction) return;

      if (!shouldHandleSpatialArrow(active, direction, tvMode)) return;

      const root = getActiveScopeRoot();
      const focusables = getVisibleFocusableElements(root);
      if (focusables.length === 0) return;

      e.preventDefault();

      // If nothing meaningful is focused yet, jump straight to primary CTA or first element
      if (!active || active === document.body || !root.contains(active)) {
        const preferred =
          root.querySelector<HTMLElement>('[data-tv-autofocus="true"]') ?? focusables[0];
        preferred?.focus();
        preferred?.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        return;
      }

      const originRect = active.getBoundingClientRect();
      const candidates: Array<SpatialCandidate<HTMLElement>> = focusables
        .filter((el) => el !== active)
        .map((el) => ({ item: el, rect: el.getBoundingClientRect() }));

      const next = findBestSpatialCandidate(originRect, candidates, direction);
      if (next) {
        next.focus();
        next.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
      }
    };

    window.addEventListener('keydown', onKeyDown, { capture: true });
    return () => window.removeEventListener('keydown', onKeyDown, { capture: true });
  }, [tvMode]);
}
