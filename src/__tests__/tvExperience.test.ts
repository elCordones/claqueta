import { act, createElement } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it } from 'vitest';
import { MOVIE_CATALOG } from '../data/movies';
import { buildSmartMovieChoices, TvMultipleChoicePad } from '../components/TvMultipleChoicePad';
import {
  detectInitialDisplayMode,
  findBestSpatialCandidate,
  keyToDirection,
  shouldHandleSpatialArrow,
  SpatialCandidate,
  SpatialRect,
} from '../hooks/useTvSpatialNav';

describe('Smart TV 10-Foot Experience & D-Pad Navigation', () => {
  it('generates 4 unique deterministic plausible choices always containing the target movie', () => {
    const target = MOVIE_CATALOG.find((m) => m.id === 'toy-story')!;
    const run1 = buildSmartMovieChoices(target, MOVIE_CATALOG, 'tv4');
    const run2 = buildSmartMovieChoices(target, MOVIE_CATALOG, 'tv4');

    expect(run1).toHaveLength(4);
    expect(new Set(run1.map((m) => m.id)).size).toBe(4);
    expect(run1.some((m) => m.id === target.id)).toBe(true);
    // Deterministic across re-renders
    expect(run1.map((m) => m.id)).toEqual(run2.map((m) => m.id));
    // Decoys prioritize matching tier (family)
    const decoys = run1.filter((m) => m.id !== target.id);
    expect(decoys.every((m) => m.tier === 'family')).toBe(true);
  });

  it('selects accurate 2D directional neighbors for TV remote D-Pad arrows', () => {
    const mkRect = (left: number, top: number): SpatialRect => ({
      left,
      top,
      right: left + 180,
      bottom: top + 60,
      width: 180,
      height: 60,
    });

    // 2x2 grid:
    //  A (0,0)    B (220,0)
    //  C (0,100)  D (220,100)
    const rectA = mkRect(0, 0);
    const rectB = mkRect(220, 0);
    const rectC = mkRect(0, 100);
    const rectD = mkRect(220, 100);

    const fromA: Array<SpatialCandidate<string>> = [
      { item: 'B', rect: rectB },
      { item: 'C', rect: rectC },
      { item: 'D', rect: rectD },
    ];

    expect(findBestSpatialCandidate(rectA, fromA, 'right')).toBe('B');
    expect(findBestSpatialCandidate(rectA, fromA, 'down')).toBe('C');
    expect(findBestSpatialCandidate(rectA, fromA, 'left')).toBeNull();
    expect(findBestSpatialCandidate(rectA, fromA, 'up')).toBeNull();

    const fromD: Array<SpatialCandidate<string>> = [
      { item: 'A', rect: rectA },
      { item: 'B', rect: rectB },
      { item: 'C', rect: rectC },
    ];
    expect(findBestSpatialCandidate(rectD, fromD, 'up')).toBe('B');
    expect(findBestSpatialCandidate(rectD, fromD, 'left')).toBe('C');
  });

  it('varies TV decoys/order across different turn seeds and excludes discarded movies (#2, #3)', () => {
    const target = MOVIE_CATALOG.find((m) => m.id === 'toy-story')!;
    const turn1 = buildSmartMovieChoices(target, MOVIE_CATALOG, '1-101');
    const turn2 = buildSmartMovieChoices(target, MOVIE_CATALOG, '2-987654');

    expect(turn1.map((m) => m.id)).not.toEqual(turn2.map((m) => m.id));

    const excluded = turn1.filter((m) => m.id !== target.id).map((m) => m.id);
    const reboundChoices = buildSmartMovieChoices(target, MOVIE_CATALOG, 'rebound-1-101', excluded);
    expect(reboundChoices).toHaveLength(4);
    expect(reboundChoices.some((m) => m.id === target.id)).toBe(true);
    for (const exId of excluded) {
      expect(reboundChoices.some((m) => m.id === exId)).toBe(false);
    }
  });

  it('allows TV D-Pad Up/Down escape from single-line inputs unless autocomplete is open, and Left/Right from selects (#6)', () => {
    const wrap = document.createElement('div');
    wrap.className = 'autocomplete-wrap';
    const input = document.createElement('input');
    input.type = 'search';
    wrap.appendChild(input);

    expect(shouldHandleSpatialArrow(input, 'down', true)).toBe(true);
    expect(shouldHandleSpatialArrow(input, 'up', true)).toBe(true);
    expect(shouldHandleSpatialArrow(input, 'left', true)).toBe(false);
    expect(shouldHandleSpatialArrow(input, 'right', true)).toBe(false);
    expect(shouldHandleSpatialArrow(input, 'down', false)).toBe(false);

    // When autocomplete list is open, Up/Down stays inside the list
    const list = document.createElement('ul');
    list.className = 'autocomplete-list';
    wrap.appendChild(list);
    expect(shouldHandleSpatialArrow(input, 'down', true)).toBe(false);
    expect(shouldHandleSpatialArrow(input, 'up', true)).toBe(false);

    // Select allows Left/Right escape in TV mode while keeping Up/Down native
    const select = document.createElement('select');
    expect(shouldHandleSpatialArrow(select, 'left', true)).toBe(true);
    expect(shouldHandleSpatialArrow(select, 'right', true)).toBe(true);
    expect(shouldHandleSpatialArrow(select, 'down', true)).toBe(false);

    // Focused button supports 2D arrows even outside TV mode without breaking body scroll
    const btn = document.createElement('button');
    expect(shouldHandleSpatialArrow(btn, 'right', false)).toBe(true);
    expect(shouldHandleSpatialArrow(document.body, 'down', false)).toBe(false);
    expect(shouldHandleSpatialArrow(null, 'down', false)).toBe(false);
    expect(shouldHandleSpatialArrow(null, 'down', true)).toBe(true);
  });

  it('detects Smart TV and non-touch Android TV boxes while keeping touch tablets and desktops in tablet mode', () => {
    // URL hash/query overrides take highest priority
    expect(detectInitialDisplayMode({ saved: 'tablet', hash: '#tv', ua: 'Mozilla/5.0 (Windows NT 10.0)' })).toBe('tv');
    expect(detectInitialDisplayMode({ saved: 'tablet', search: '?tv=1', ua: 'Mozilla/5.0 (Windows NT 10.0)' })).toBe('tv');
    expect(detectInitialDisplayMode({ saved: 'tv', hash: '#tablet', ua: 'SmartTV' })).toBe('tablet');

    // Saved preference respected when no URL override
    expect(detectInitialDisplayMode({ saved: 'tv', ua: 'Mozilla/5.0 (Windows NT 10.0)' })).toBe('tv');
    expect(detectInitialDisplayMode({ saved: 'tablet', ua: 'SmartTV' })).toBe('tablet');

    // Android TV box without "Android TV" string (non-mobile Android + 0 touch points)
    expect(
      detectInitialDisplayMode({
        saved: null,
        ua: 'Mozilla/5.0 (Linux; Android 11; MIBOX4 Build/PI) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
        maxTouchPoints: 0,
      })
    ).toBe('tv');

    // TV Bro / BrowseHere / Tizen / WebOS UAs
    expect(detectInitialDisplayMode({ saved: null, ua: 'Mozilla/5.0 TV Bro/2.0', maxTouchPoints: 0 })).toBe('tv');
    expect(detectInitialDisplayMode({ saved: null, ua: 'Mozilla/5.0 BrowseHere', maxTouchPoints: 0 })).toBe('tv');

    // Android Touch Tablet (has maxTouchPoints > 0) stays in tablet mode
    expect(
      detectInitialDisplayMode({
        saved: null,
        ua: 'Mozilla/5.0 (Linux; Android 13; SM-X200) AppleWebKit/537.36 Chrome/120.0.0.0 Safari/537.36',
        maxTouchPoints: 10,
      })
    ).toBe('tablet');

    // Desktop Windows/Linux PC stays in tablet mode
    expect(
      detectInitialDisplayMode({
        saved: null,
        ua: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/124.0.0.0 Safari/537.36',
        maxTouchPoints: 0,
      })
    ).toBe('tablet');
  });

  it('maps both standard Arrow keys and legacy Smart TV key names/keyCodes to spatial directions', () => {
    expect(keyToDirection({ key: 'ArrowUp', keyCode: 38 })).toBe('up');
    expect(keyToDirection({ key: 'Down', keyCode: 40 })).toBe('down');
    expect(keyToDirection({ key: 'Left', keyCode: 37 })).toBe('left');
    expect(keyToDirection({ key: 'Right', keyCode: 39 })).toBe('right');
    expect(keyToDirection({ key: 'Unidentified', keyCode: 38 })).toBe('up');
    expect(keyToDirection({ key: 'Unidentified', keyCode: 40 })).toBe('down');
    expect(keyToDirection({ key: 'Unidentified', keyCode: 37 })).toBe('left');
    expect(keyToDirection({ key: 'Unidentified', keyCode: 39 })).toBe('right');
    expect(keyToDirection({ key: 'Enter', keyCode: 13 })).toBeNull();
  });

  describe('TvMultipleChoicePad focus retention', () => {
    let container: HTMLDivElement | null = null;

    afterEach(() => {
      container?.remove();
      container = null;
    });

    it('moves focus to the next available choice when the focused choice is eliminated', () => {
      (globalThis as { IS_REACT_ACT_ENVIRONMENT?: boolean }).IS_REACT_ACT_ENVIRONMENT = true;
      container = document.createElement('div');
      document.body.appendChild(container);
      const root = createRoot(container);

      const target = MOVIE_CATALOG.find((m) => m.id === 'toy-story')!;
      const choices = buildSmartMovieChoices(target, MOVIE_CATALOG, 'focus-seed');
      const wrongChoice = choices.find((m) => m.id !== target.id)!;

      act(() => {
        root.render(
          createElement(TvMultipleChoicePad, {
            targetMovie: target,
            lang: 'ca',
            seedSuffix: 'focus-seed',
            eliminatedIds: [],
            autoFocusFirst: true,
            onSelectMovie: () => {},
          })
        );
      });

      const buttons = Array.from(container.querySelectorAll('button'));
      const wrongIdx = choices.findIndex((m) => m.id === wrongChoice.id);
      buttons[wrongIdx].focus();
      expect(document.activeElement).toBe(buttons[wrongIdx]);

      act(() => {
        root.render(
          createElement(TvMultipleChoicePad, {
            targetMovie: target,
            lang: 'ca',
            seedSuffix: 'focus-seed',
            eliminatedIds: [wrongChoice.id],
            autoFocusFirst: true,
            onSelectMovie: () => {},
          })
        );
      });

      const updatedButtons = Array.from(container.querySelectorAll('button'));
      expect(updatedButtons[wrongIdx].disabled).toBe(true);
      expect(document.activeElement).toBeInstanceOf(HTMLButtonElement);
      expect((document.activeElement as HTMLButtonElement).disabled).toBe(false);

      act(() => {
        root.unmount();
      });
    });
  });
});
