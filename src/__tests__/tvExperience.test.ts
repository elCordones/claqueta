import { describe, expect, it } from 'vitest';
import { MOVIE_CATALOG } from '../data/movies';
import { buildSmartMovieChoices } from '../components/TvMultipleChoicePad';
import { findBestSpatialCandidate, SpatialCandidate, SpatialRect } from '../hooks/useTvSpatialNav';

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
});
