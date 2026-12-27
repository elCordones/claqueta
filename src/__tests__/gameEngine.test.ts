import { describe, expect, it } from 'vitest';
import {
  advanceFromResolutionState,
  countOscars,
  createDefaultConfig,
  resolveTurnState,
  startNewMatchState,
} from '../hooks/useGameEngine';
import { MOVIE_CATALOG } from '../data/movies';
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
});
