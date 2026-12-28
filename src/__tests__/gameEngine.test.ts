import { describe, expect, it } from 'vitest';
import {
  advanceFromResolutionState,
  countOscars,
  createDefaultConfig,
  loadSavedMatch,
  resolveTurnState,
  selectNextMovieForPool,
  startNewMatchState,
} from '../hooks/useGameEngine';
import { filterCatalog, MOVIE_CATALOG } from '../data/movies';
import { CATEGORY_ORDER } from '../i18n/translations';

describe('Game Engine State Machine', () => {
  it('progresses turns without repeating movies and rotates teams', () => {
    const config = createDefaultConfig();
    config.mode = 'quick';
    config.targetType = 'rounds';
    config.targetRounds = 2;

    let state = startNewMatchState(config, [{ name: 'Equip A' }, { name: 'Equip B' }], MOVIE_CATALOG, [], () => 0);
    expect(state.phase).toBe('turn_intro');
    expect(state.activeTurn?.teamIndex).toBe(0);
    const firstMovieId = state.activeTurn!.movie.id;

    state = resolveTurnState(state, {
      won: true,
      winnerTeamId: state.teams[0].id,
      pointsAwarded: 4,
      awardedOscar: state.activeTurn!.category,
      wasRebound: false,
      reason: 'guessed',
    });
    expect(state.teams[0].score).toBe(4);
    expect(state.phase).toBe('resolution');

    state = advanceFromResolutionState(state, MOVIE_CATALOG, () => 0);
    expect(state.phase).toBe('turn_intro');
    expect(state.activeTeamIndex).toBe(1);
    expect(state.activeTurn?.movie.id).not.toBe(firstMovieId);
  });

  it('awards rebound points to rival team without granting Oscar statuette', () => {
    const config = createDefaultConfig();
    let state = startNewMatchState(config, [{ name: 'Equip A' }, { name: 'Equip B' }], MOVIE_CATALOG, [], () => 0);
    const rivalId = state.teams[1].id;

    state = resolveTurnState(state, {
      won: true,
      winnerTeamId: rivalId,
      pointsAwarded: 2,
      awardedOscar: null,
      wasRebound: true,
      reason: 'rebound_win',
    });

    expect(state.teams[1].score).toBe(2);
    expect(countOscars(state.teams[1])).toBe(0);
    expect(state.teams[0].streak).toBe(0);
  });

  it('triggers Grand Finale and victory in Gala dels Oscars once all 5 statuettes are earned', () => {
    const config = createDefaultConfig();
    config.mode = 'oscars_gala';

    let state = startNewMatchState(config, [{ name: 'Equip Gala' }], MOVIE_CATALOG, [], () => 0);

    // Win all 5 categories
    for (const cat of CATEGORY_ORDER) {
      expect(state.activeTurn?.isGrandFinale).toBe(false);
      state = resolveTurnState(state, {
        won: true,
        winnerTeamId: state.teams[0].id,
        pointsAwarded: 5,
        awardedOscar: cat,
        wasRebound: false,
        reason: 'guessed',
      });
      state = advanceFromResolutionState(state, MOVIE_CATALOG, () => 0);
    }

    expect(countOscars(state.teams[0])).toBe(5);
    expect(state.activeTurn?.isGrandFinale).toBe(true);

    // Win Grand Finale
    state = resolveTurnState(state, {
      won: true,
      winnerTeamId: state.teams[0].id,
      pointsAwarded: 5,
      awardedOscar: null,
      wasRebound: false,
      wasFinaleWin: true,
      reason: 'guessed',
    });
    state = advanceFromResolutionState(state, MOVIE_CATALOG, () => 0);
    expect(state.phase).toBe('victory');
    expect(state.winnerTeamId).toBe(state.teams[0].id);
  });

  it('preserves global seen-movie history when filtered pool is smaller than total history (#1)', () => {
    const config = createDefaultConfig();
    config.mode = 'quick';
    config.tiers = ['family'];
    const familyPool = filterCatalog(MOVIE_CATALOG, {
      tiers: config.tiers,
      decades: config.decades,
      genres: config.genres,
    });
    const otherIds = MOVIE_CATALOG.filter((m) => m.tier !== 'family')
      .slice(0, 120)
      .map((m) => m.id);

    let state = startNewMatchState(
      config,
      [{ name: 'Equip A' }, { name: 'Equip B' }],
      MOVIE_CATALOG,
      otherIds,
      () => 0
    );
    expect(state.usedMovieIds.length).toBe(121);
    const firstFamilyMovieId = state.activeTurn!.movie.id;

    state = resolveTurnState(state, {
      won: true,
      winnerTeamId: state.teams[0].id,
      pointsAwarded: 3,
      awardedOscar: null,
      wasRebound: false,
      reason: 'guessed',
    });
    state = advanceFromResolutionState(state, MOVIE_CATALOG, () => 0);

    // Must NOT reset usedMovieIds to length 1 when only 1 movie of the 74-film family pool was played
    expect(state.usedMovieIds.length).toBe(122);
    expect(state.usedMovieIds).toContain(firstFamilyMovieId);
    expect(state.activeTurn!.movie.id).not.toBe(firstFamilyMovieId);
    expect(familyPool.some((m) => m.id === state.activeTurn!.movie.id)).toBe(true);
  });

  it('resets only the exhausted pool without immediately repeating the last played movie (N3)', () => {
    const smallPool = MOVIE_CATALOG.slice(0, 4);
    const otherTierIds = ['other-tier-1', 'other-tier-2'];
    const allSeen = [...otherTierIds, smallPool[0].id, smallPool[1].id, smallPool[2].id, smallPool[3].id];

    const { movie, nextUsedIds } = selectNextMovieForPool(smallPool, allSeen, () => 0);

    // Must not repeat the 3 most recently played films (indices 1, 2, 3), so index 0 is chosen
    expect(movie.id).toBe(smallPool[0].id);
    // Must preserve history of other tiers while resetting only this pool's cycle
    expect(nextUsedIds).toEqual([...otherTierIds, smallPool[0].id]);
  });

  it('doubles rebound points when turn pointsMultiplier is 2 (N2) and tracks bestWinMovie (#15)', () => {
    const config = createDefaultConfig();
    let state = startNewMatchState(config, [{ name: 'Equip A' }, { name: 'Equip B' }], MOVIE_CATALOG, [], () => 0);
    state = {
      ...state,
      activeTurn: { ...state.activeTurn!, pointsMultiplier: 2 },
    };

    const rivalId = state.teams[1].id;
    state = resolveTurnState(state, {
      won: true,
      winnerTeamId: rivalId,
      pointsAwarded: 2,
      awardedOscar: null,
      wasRebound: true,
      reason: 'rebound_win',
    });

    expect(state.teams[1].score).toBe(4);
    expect(countOscars(state.teams[1])).toBe(0);
    expect(state.bestWinMovie?.points).toBe(4);
    expect(state.bestWinMovie?.teamName).toBe('Equip B');

    // Legacy localStorage migration: fastestWinMovie -> bestWinMovie
    const legacy = {
      ...state,
      bestWinMovie: undefined,
      fastestWinMovie: { title: 'Matrix', teamName: 'Equip A', points: 5 },
    };
    localStorage.setItem('accio_active_match_v1', JSON.stringify(legacy));
    const loaded = loadSavedMatch();
    expect(loaded?.bestWinMovie).toEqual({ title: 'Matrix', teamName: 'Equip A', points: 5 });
    localStorage.removeItem('accio_active_match_v1');
  });
});
