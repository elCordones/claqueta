import { describe, expect, it } from 'vitest';
import { MOVIE_CATALOG } from '../data/movies';
import { buildSmartMovieChoices } from '../components/TvMultipleChoicePad';
import {
  findBestSpatialCandidate,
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
  });
});
