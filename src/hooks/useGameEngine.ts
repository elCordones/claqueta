import { useCallback, useEffect, useState } from 'react';
import {
  ActiveTurn,
  ChallengeCategory,
  ChallengeSubmode,
  DisplayMode,
  GameConfig,
  MatchState,
  MovieEntry,
  Team,
  TurnOutcome,
} from '../types/game';
import { CATEGORY_ORDER, CATEGORY_SUBMODES, SECRET_CATEGORIES } from '../i18n/translations';
import { filterCatalog, MOVIE_CATALOG } from '../data/movies';
import { defaultSyncTransport } from '../services/syncTransport';

const ACTIVE_MATCH_KEY = 'accio_active_match_v1';
const SEEN_MOVIES_KEY = 'accio_seen_movies_v1';
const MAX_SEEN_MOVIES = 300;

export const TEAM_AVATARS = ['🎬', '🍿', '🏆', '🎞️', '🎭', '🌟', '📽️', '🎟️'];
export const TEAM_COLORS = ['#E04F5F', '#2E9CCA', '#3BB273', '#E6B949', '#E69A28', '#C956B5', '#5C85D6', '#45B8AC'];

export function createEmptyOscars(): Record<ChallengeCategory, boolean> {
  return {
    performance: false,
    censored: false,
    visual: false,
    dossier: false,
    cast: false,
  };
}

export function countOscars(team: Team): number {
  return CATEGORY_ORDER.filter((cat) => team.oscars[cat]).length;
}

export function createDefaultConfig(displayMode: DisplayMode = 'tablet'): GameConfig {
  return {
    mode: 'oscars_gala',
    displayMode,
    targetType: 'rounds',
    targetRounds: 5,
    targetPoints: 25,
    turnSeconds: 75,
    reelSwapsPerTeam: 2,
    enableRebound: true,
    tiers: ['family', 'blockbuster'],
    decades: ['pre80s', '1980s', '1990s', '2000s', '2010s', '2020s'],
    genres: [],
    categories: [...CATEGORY_ORDER],
  };
}

export function createTeam(name: string, index: number, reelSwaps = 2): Team {
  return {
    id: `team-${index + 1}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    avatar: TEAM_AVATARS[index % TEAM_AVATARS.length],
    color: TEAM_COLORS[index % TEAM_COLORS.length],
    score: 0,
    reelSwapsLeft: reelSwaps,
    oscars: createEmptyOscars(),
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
  };
}

export function getSeenMoviesHistory(): string[] {
  try {
    const raw = localStorage.getItem(SEEN_MOVIES_KEY);
    return raw ? (JSON.parse(raw) as string[]) : [];
  } catch {
    return [];
  }
}

export function saveSeenMoviesHistory(movieIds: string[]): void {
  try {
    const deduped: string[] = [];
    for (const id of movieIds) {
      if (typeof id === 'string' && id && !deduped.includes(id)) {
        deduped.push(id);
      }
    }
    localStorage.setItem(SEEN_MOVIES_KEY, JSON.stringify(deduped.slice(-MAX_SEEN_MOVIES)));
  } catch {
    // Ignore
  }
}

export function addSeenMovie(movieId: string): void {
  try {
    const prev = getSeenMoviesHistory();
    if (!prev.includes(movieId)) {
      localStorage.setItem(SEEN_MOVIES_KEY, JSON.stringify([...prev.slice(-(MAX_SEEN_MOVIES - 1)), movieId]));
    }
  } catch {
    // Ignore
  }
}

export function clearSeenMoviesHistory(): void {
  try {
    localStorage.removeItem(SEEN_MOVIES_KEY);
  } catch {
    // Ignore
  }
}

export function makeChoiceSeed(turnNumber: number, rng: () => number = Math.random): string {
  return `${turnNumber}-${Math.floor(rng() * 1_000_000)}`;
}

/**
 * Selects the next movie from `effectivePool` without losing seen-movie history from other pools.
 * When `effectivePool` itself is exhausted, resets only IDs belonging to `effectivePool` while
 * guarding the most recently played movies so the just-played film never immediately repeats.
 */
export function selectNextMovieForPool(
  effectivePool: MovieEntry[],
  usedIds: string[],
  rng: () => number = Math.random
): { movie: MovieEntry; nextUsedIds: string[] } {
  const poolIds = new Set(effectivePool.map((m) => m.id));
  const unseen = effectivePool.filter((m) => !usedIds.includes(m.id));

  if (unseen.length > 0) {
    const idx = Math.floor(rng() * unseen.length);
    const movie = unseen[idx] ?? effectivePool[0];
    const nextUsedIds = usedIds.includes(movie.id) ? [...usedIds] : [...usedIds, movie.id];
    return { movie, nextUsedIds };
  }

  const otherPoolIds = usedIds.filter((id) => !poolIds.has(id));
  const seenInThisPool = usedIds.filter((id) => poolIds.has(id));
  const guardCount = Math.min(3, Math.max(0, effectivePool.length - 1));
  const recentGuard = new Set(seenInThisPool.slice(-guardCount));
  const candidates = effectivePool.filter((m) => !recentGuard.has(m.id));
  const source = candidates.length > 0 ? candidates : effectivePool;
  const idx = Math.floor(rng() * source.length);
  const movie = source[idx] ?? effectivePool[0];
  return {
    movie,
    nextUsedIds: [...otherPoolIds, movie.id],
  };
}

export function pickNextMovie(
  pool: MovieEntry[],
  usedIds: string[],
  rng: () => number = Math.random
): MovieEntry {
  return selectNextMovieForPool(pool, usedIds, rng).movie;
}

export function pickCategoryForTeam(
  config: GameConfig,
  team: Team,
  turnNumber: number,
  rng: () => number = Math.random
): { category: ChallengeCategory; isGrandFinale: boolean } {
  const enabled = config.categories.length > 0 ? config.categories : CATEGORY_ORDER;

  if (config.mode === 'oscars_gala') {
    const missing = enabled.filter((cat) => !team.oscars[cat]);
    if (missing.length === 0) {
      // Grand Finale: random enabled category!
      const cat = enabled[Math.floor(rng() * enabled.length)];
      return { category: cat, isGrandFinale: true };
    }
    // Rotate through missing categories deterministically + slight variety
    const cat = missing[Math.floor(rng() * missing.length)];
    return { category: cat, isGrandFinale: false };
  }

  const cat = enabled[(turnNumber - 1) % enabled.length];
  return { category: cat, isGrandFinale: false };
}

export function pickSubmodeForCategory(
  category: ChallengeCategory,
  rng: () => number = Math.random
): ChallengeSubmode {
  const list = CATEGORY_SUBMODES[category];
  return list[Math.floor(rng() * list.length)];
}

/**
 * Pure engine transition: creates a new MatchState ready for Turn 1.
 */
export function startNewMatchState(
  config: GameConfig,
  teamDrafts: Array<{ name: string; avatar?: string }>,
  catalog: MovieEntry[] = MOVIE_CATALOG,
  priorSeenIds: string[] = [],
  rng: () => number = Math.random
): MatchState {
  const teams = teamDrafts.map((d, idx) => {
    const t = createTeam(d.name.trim() || `Equip ${idx + 1}`, idx, config.reelSwapsPerTeam);
    if (d.avatar) t.avatar = d.avatar;
    return t;
  });

  const pool = filterCatalog(catalog, {
    tiers: config.tiers,
    decades: config.decades,
    genres: config.genres,
  });

  if (config.mode === 'board_companion') {
    return {
      phase: 'board_select',
      config,
      teams,
      activeTeamIndex: 0,
      roundNumber: 1,
      turnNumber: 1,
      usedMovieIds: [...priorSeenIds],
      activeTurn: null,
      winnerTeamId: null,
    };
  }

  const effectivePool = pool.length > 0 ? pool : catalog;
  const { movie, nextUsedIds } = selectNextMovieForPool(effectivePool, priorSeenIds, rng);
  const { category, isGrandFinale } = pickCategoryForTeam(config, teams[0], 1, rng);
  const submode = pickSubmodeForCategory(category, rng);

  return {
    phase: 'turn_intro',
    config,
    teams,
    activeTeamIndex: 0,
    roundNumber: 1,
    turnNumber: 1,
    usedMovieIds: nextUsedIds,
    activeTurn: {
      turnNumber: 1,
      roundNumber: 1,
      teamIndex: 0,
      category,
      submode,
      movie,
      isGrandFinale,
      pointsMultiplier: 1,
      choiceSeed: makeChoiceSeed(1, rng),
    },
    winnerTeamId: null,
  };
}

/**
 * Pure engine transition: resolves the active turn with outcome (win, rebound, or miss).
 */
export function resolveTurnState(state: MatchState, outcome: TurnOutcome): MatchState {
  if (!state.activeTurn) return state;

  const { activeTurn } = state;
  const activeTeam = state.teams[activeTurn.teamIndex];
  let bestWin = state.bestWinMovie;

  const updatedTeams = state.teams.map((team) => {
    if (outcome.won && outcome.winnerTeamId === team.id) {
      const gained = outcome.pointsAwarded * activeTurn.pointsMultiplier;
      const newStreak = team.streak + 1;
      const updatedOscars = { ...team.oscars };
      if (!outcome.wasRebound && outcome.awardedOscar) {
        updatedOscars[outcome.awardedOscar] = true;
      }
      if (!bestWin || gained > bestWin.points) {
        bestWin = {
          title: activeTurn.movie.title.ca,
          teamName: team.name,
          points: gained,
        };
      }
      return {
        ...team,
        score: team.score + gained,
        streak: newStreak,
        bestStreak: Math.max(team.bestStreak, newStreak),
        correctCount: team.correctCount + 1,
        oscars: updatedOscars,
      };
    }

    if (!outcome.won && team.id === activeTeam.id) {
      return { ...team, streak: 0 };
    }
    if (outcome.wasRebound && team.id === activeTeam.id) {
      return { ...team, streak: 0 };
    }
    return team;
  });

  // Determine immediate victory conditions
  let winnerTeamId: string | null = null;
  if (outcome.wasFinaleWin && outcome.winnerTeamId) {
    winnerTeamId = outcome.winnerTeamId;
  } else if (state.config.mode === 'quick' && state.config.targetType === 'points') {
    const reached = updatedTeams.find((t) => t.score >= state.config.targetPoints);
    if (reached) winnerTeamId = reached.id;
  }

  return {
    ...state,
    phase: 'resolution',
    teams: updatedTeams,
    activeTurn: {
      ...activeTurn,
      outcome,
    },
    winnerTeamId,
    bestWinMovie: bestWin,
  };
}

/**
 * Pure engine transition: advances from resolution to either victory or next turn.
 */
export function advanceFromResolutionState(
  state: MatchState,
  catalog: MovieEntry[] = MOVIE_CATALOG,
  rng: () => number = Math.random
): MatchState {
  if (state.winnerTeamId) {
    return { ...state, phase: 'victory' };
  }

  const nextTeamIndex = (state.activeTeamIndex + 1) % state.teams.length;
  const wrappedRound = nextTeamIndex === 0;
  const nextRound = wrappedRound ? state.roundNumber + 1 : state.roundNumber;
  const nextTurnNum = state.turnNumber + 1;

  // Check Quick Mode by rounds completion
  if (
    state.config.mode === 'quick' &&
    state.config.targetType === 'rounds' &&
    wrappedRound &&
    state.roundNumber >= state.config.targetRounds
  ) {
    const sorted = [...state.teams].sort((a, b) => b.score - a.score || b.correctCount - a.correctCount);
    return {
      ...state,
      phase: 'victory',
      winnerTeamId: sorted[0]?.id ?? null,
    };
  }

  if (state.config.mode === 'board_companion') {
    return {
      ...state,
      phase: 'board_select',
      activeTeamIndex: nextTeamIndex,
      roundNumber: nextRound,
      turnNumber: nextTurnNum,
      activeTurn: null,
    };
  }

  const pool = filterCatalog(catalog, {
    tiers: state.config.tiers,
    decades: state.config.decades,
    genres: state.config.genres,
  });
  const effectivePool = pool.length > 0 ? pool : catalog;
  const { movie, nextUsedIds } = selectNextMovieForPool(effectivePool, state.usedMovieIds, rng);
  const nextTeam = state.teams[nextTeamIndex];
  const { category, isGrandFinale } = pickCategoryForTeam(state.config, nextTeam, nextTurnNum, rng);
  const submode = pickSubmodeForCategory(category, rng);

  const activeTurn: ActiveTurn = {
    turnNumber: nextTurnNum,
    roundNumber: nextRound,
    teamIndex: nextTeamIndex,
    category,
    submode,
    movie,
    isGrandFinale,
    pointsMultiplier: 1,
    choiceSeed: makeChoiceSeed(nextTurnNum, rng),
  };

  return {
    ...state,
    phase: 'turn_intro',
    activeTeamIndex: nextTeamIndex,
    roundNumber: nextRound,
    turnNumber: nextTurnNum,
    usedMovieIds: nextUsedIds,
    activeTurn,
  };
}

export function loadSavedMatch(): MatchState | null {
  try {
    const raw = localStorage.getItem(ACTIVE_MATCH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as MatchState & {
      fastestWinMovie?: { title: string; teamName: string; points: number };
    };
    if (!parsed || !parsed.teams || parsed.phase === 'lobby' || parsed.phase === 'victory') {
      return null;
    }
    if (!parsed.bestWinMovie && parsed.fastestWinMovie) {
      parsed.bestWinMovie = parsed.fastestWinMovie;
      delete parsed.fastestWinMovie;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function useGameEngine() {
  const [match, setMatch] = useState<MatchState | null>(null);
  const [savedMatch, setSavedMatch] = useState<MatchState | null>(() => loadSavedMatch());

  // Persist active match and notify transport
  useEffect(() => {
    if (!match) return;
    defaultSyncTransport.broadcastState(match);
    try {
      if (match.phase === 'victory' || match.phase === 'lobby') {
        localStorage.removeItem(ACTIVE_MATCH_KEY);
        setSavedMatch(null);
      } else {
        localStorage.setItem(ACTIVE_MATCH_KEY, JSON.stringify(match));
      }
    } catch {
      // Ignore storage quota errors
    }
  }, [match]);

  // Sync seen-movies history cleanly in an effect (StrictMode-safe, no side effects inside setMatch updaters)
  const activeMovieId = match?.activeTurn?.movie.id;
  useEffect(() => {
    if (!match || !activeMovieId) return;
    saveSeenMoviesHistory(match.usedMovieIds);
  }, [activeMovieId, match?.usedMovieIds]);

  const startMatch = useCallback(
    (config: GameConfig, teamDrafts: Array<{ name: string; avatar?: string }>) => {
      const seen = getSeenMoviesHistory();
      const next = startNewMatchState(config, teamDrafts, MOVIE_CATALOG, seen);
      setMatch(next);
      setSavedMatch(null);
    },
    []
  );

  const resumeSavedMatch = useCallback(() => {
    if (savedMatch) {
      setMatch(savedMatch);
      setSavedMatch(null);
    }
  }, [savedMatch]);

  const discardSavedMatch = useCallback(() => {
    try {
      localStorage.removeItem(ACTIVE_MATCH_KEY);
    } catch {
      // Ignore
    }
    setSavedMatch(null);
  }, []);

  const launchBoardCategory = useCallback((category: ChallengeCategory) => {
    setMatch((prev) => {
      if (!prev) return prev;
      const pool = filterCatalog(MOVIE_CATALOG, {
        tiers: prev.config.tiers,
        decades: prev.config.decades,
        genres: prev.config.genres,
      });
      const effectivePool = pool.length > 0 ? pool : MOVIE_CATALOG;
      const { movie, nextUsedIds } = selectNextMovieForPool(effectivePool, prev.usedMovieIds);
      const submode = pickSubmodeForCategory(category);
      const activeTeam = prev.teams[prev.activeTeamIndex];
      const enabledCats = prev.config.categories.length > 0 ? prev.config.categories : CATEGORY_ORDER;
      const allOscarsWon = enabledCats.every((c) => activeTeam.oscars[c]);

      return {
        ...prev,
        phase: 'turn_intro',
        usedMovieIds: nextUsedIds,
        activeTurn: {
          turnNumber: prev.turnNumber,
          roundNumber: prev.roundNumber,
          teamIndex: prev.activeTeamIndex,
          category,
          submode,
          movie,
          isGrandFinale: allOscarsWon,
          pointsMultiplier: 1,
          choiceSeed: makeChoiceSeed(prev.turnNumber),
        },
      };
    });
  }, []);

  const changeSubmode = useCallback((submode: ChallengeSubmode) => {
    setMatch((prev) => {
      if (!prev || !prev.activeTurn) return prev;
      return {
        ...prev,
        activeTurn: { ...prev.activeTurn, submode },
      };
    });
  }, []);

  const toggleDoublePoints = useCallback(() => {
    setMatch((prev) => {
      if (!prev || !prev.activeTurn) return prev;
      return {
        ...prev,
        activeTurn: {
          ...prev.activeTurn,
          pointsMultiplier: prev.activeTurn.pointsMultiplier === 1 ? 2 : 1,
        },
      };
    });
  }, []);

  const beginTurn = useCallback(() => {
    setMatch((prev) => {
      if (!prev || !prev.activeTurn) return prev;
      const needsSecret = SECRET_CATEGORIES.includes(prev.activeTurn.category);
      return {
        ...prev,
        phase: needsSecret ? 'secret_reveal' : 'playing',
      };
    });
  }, []);

  const startPlayingAfterSecret = useCallback(() => {
    setMatch((prev) => (prev ? { ...prev, phase: 'playing' } : prev));
  }, []);

  const swapMovieReel = useCallback(() => {
    setMatch((prev) => {
      if (!prev || !prev.activeTurn) return prev;
      const activeTeam = prev.teams[prev.activeTurn.teamIndex];
      if (activeTeam.reelSwapsLeft <= 0) return prev;

      const pool = filterCatalog(MOVIE_CATALOG, {
        tiers: prev.config.tiers,
        decades: prev.config.decades,
        genres: prev.config.genres,
      });
      const effectivePool = pool.length > 0 ? pool : MOVIE_CATALOG;
      const { movie: newMovie, nextUsedIds } = selectNextMovieForPool(effectivePool, prev.usedMovieIds);

      const updatedTeams = prev.teams.map((t, idx) =>
        idx === prev.activeTurn!.teamIndex ? { ...t, reelSwapsLeft: t.reelSwapsLeft - 1 } : t
      );

      return {
        ...prev,
        teams: updatedTeams,
        usedMovieIds: nextUsedIds,
        activeTurn: {
          ...prev.activeTurn,
          movie: newMovie,
          choiceSeed: makeChoiceSeed(prev.activeTurn.turnNumber),
          eliminatedMovieIds: [],
        },
      };
    });
  }, []);

  const enterRebound = useCallback((eliminatedMovieIds?: string[]) => {
    setMatch((prev) => {
      if (!prev || !prev.activeTurn) return prev;
      if (!prev.config.enableRebound || prev.teams.length < 2) {
        return resolveTurnState(prev, {
          won: false,
          winnerTeamId: null,
          pointsAwarded: 0,
          awardedOscar: null,
          wasRebound: false,
          reason: 'timeout',
        });
      }
      return {
        ...prev,
        phase: 'rebound',
        activeTurn: {
          ...prev.activeTurn,
          eliminatedMovieIds: eliminatedMovieIds ?? prev.activeTurn.eliminatedMovieIds,
        },
      };
    });
  }, []);

  const finishTurn = useCallback((outcome: TurnOutcome) => {
    setMatch((prev) => (prev ? resolveTurnState(prev, outcome) : prev));
  }, []);

  const nextTurn = useCallback(() => {
    setMatch((prev) => {
      if (!prev) return prev;
      return advanceFromResolutionState(prev, MOVIE_CATALOG);
    });
  }, []);

  const rematchSameTeams = useCallback(() => {
    setMatch((prev) => {
      if (!prev) return prev;
      const seen = getSeenMoviesHistory();
      const drafts = prev.teams.map((t) => ({ name: t.name, avatar: t.avatar }));
      return startNewMatchState(prev.config, drafts, MOVIE_CATALOG, seen);
    });
  }, []);

  const returnToLobby = useCallback(() => {
    setMatch(null);
  }, []);

  return {
    match,
    savedMatch,
    startMatch,
    resumeSavedMatch,
    discardSavedMatch,
    launchBoardCategory,
    changeSubmode,
    toggleDoublePoints,
    beginTurn,
    startPlayingAfterSecret,
    swapMovieReel,
    enterRebound,
    finishTurn,
    nextTurn,
    rematchSameTeams,
    returnToLobby,
  };
}
