import { useCallback, useEffect, useState } from 'react';
import {
  ActiveTurn,
  ChallengeCategory,
  ChallengeSubmode,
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

export function createDefaultConfig(): GameConfig {
  return {
    mode: 'oscars_gala',
    displayMode: 'tablet',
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

export function addSeenMovie(movieId: string): void {
  try {
    const prev = getSeenMoviesHistory();
    if (!prev.includes(movieId)) {
      localStorage.setItem(SEEN_MOVIES_KEY, JSON.stringify([...prev.slice(-220), movieId]));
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

export function pickNextMovie(
  pool: MovieEntry[],
  usedIds: string[],
  rng: () => number = Math.random
): MovieEntry {
  const unseen = pool.filter((m) => !usedIds.includes(m.id));
  const source = unseen.length > 0 ? unseen : pool;
  const idx = Math.floor(rng() * source.length);
  return source[idx] ?? pool[0];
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

  const movie = pickNextMovie(pool.length > 0 ? pool : catalog, priorSeenIds, rng);
  const { category, isGrandFinale } = pickCategoryForTeam(config, teams[0], 1, rng);
  const submode = pickSubmodeForCategory(category, rng);

  return {
    phase: 'turn_intro',
    config,
    teams,
    activeTeamIndex: 0,
    roundNumber: 1,
    turnNumber: 1,
    usedMovieIds: [...priorSeenIds, movie.id],
    activeTurn: {
      turnNumber: 1,
      roundNumber: 1,
      teamIndex: 0,
      category,
      submode,
      movie,
      isGrandFinale,
      pointsMultiplier: 1,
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
  let fastest = state.fastestWinMovie;

  const updatedTeams = state.teams.map((team) => {
    if (outcome.won && outcome.winnerTeamId === team.id) {
      const gained = outcome.pointsAwarded * activeTurn.pointsMultiplier;
      const newStreak = team.streak + 1;
      const updatedOscars = { ...team.oscars };
      if (!outcome.wasRebound && outcome.awardedOscar) {
        updatedOscars[outcome.awardedOscar] = true;
      }
      if (!fastest || gained > fastest.points) {
        fastest = {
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
    fastestWinMovie: fastest,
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
  const movie = pickNextMovie(effectivePool, state.usedMovieIds, rng);
  const nextTeam = state.teams[nextTeamIndex];
  const { category, isGrandFinale } = pickCategoryForTeam(state.config, nextTeam, nextTurnNum, rng);
  const submode = pickSubmodeForCategory(category, rng);

  const nextUsed =
    state.usedMovieIds.length >= effectivePool.length
      ? [movie.id]
      : [...state.usedMovieIds, movie.id];

  const activeTurn: ActiveTurn = {
    turnNumber: nextTurnNum,
    roundNumber: nextRound,
    teamIndex: nextTeamIndex,
    category,
    submode,
    movie,
    isGrandFinale,
    pointsMultiplier: 1,
  };

  return {
    ...state,
    phase: 'turn_intro',
    activeTeamIndex: nextTeamIndex,
    roundNumber: nextRound,
    turnNumber: nextTurnNum,
    usedMovieIds: nextUsed,
    activeTurn,
  };
}

export function loadSavedMatch(): MatchState | null {
  try {
    const raw = localStorage.getItem(ACTIVE_MATCH_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as MatchState;
    if (!parsed || !parsed.teams || parsed.phase === 'lobby' || parsed.phase === 'victory') {
      return null;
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

  const startMatch = useCallback(
    (config: GameConfig, teamDrafts: Array<{ name: string; avatar?: string }>) => {
      const seen = getSeenMoviesHistory();
      const next = startNewMatchState(config, teamDrafts, MOVIE_CATALOG, seen);
      if (next.activeTurn?.movie) addSeenMovie(next.activeTurn.movie.id);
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
      const movie = pickNextMovie(effectivePool, prev.usedMovieIds);
      addSeenMovie(movie.id);
      const submode = pickSubmodeForCategory(category);
      const activeTeam = prev.teams[prev.activeTeamIndex];
      const allOscarsWon = prev.config.categories.every((c) => activeTeam.oscars[c]);

      return {
        ...prev,
        phase: 'turn_intro',
        usedMovieIds: [...prev.usedMovieIds, movie.id],
        activeTurn: {
          turnNumber: prev.turnNumber,
          roundNumber: prev.roundNumber,
          teamIndex: prev.activeTeamIndex,
          category,
          submode,
          movie,
          isGrandFinale: allOscarsWon,
          pointsMultiplier: 1,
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
      const newMovie = pickNextMovie(effectivePool, prev.usedMovieIds);
      addSeenMovie(newMovie.id);

      const updatedTeams = prev.teams.map((t, idx) =>
        idx === prev.activeTurn!.teamIndex ? { ...t, reelSwapsLeft: t.reelSwapsLeft - 1 } : t
      );

      return {
        ...prev,
        teams: updatedTeams,
        usedMovieIds: [...prev.usedMovieIds, newMovie.id],
        activeTurn: {
          ...prev.activeTurn,
          movie: newMovie,
        },
      };
    });
  }, []);

  const enterRebound = useCallback(() => {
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
      return { ...prev, phase: 'rebound' };
    });
  }, []);

  const finishTurn = useCallback((outcome: TurnOutcome) => {
    setMatch((prev) => (prev ? resolveTurnState(prev, outcome) : prev));
  }, []);

  const nextTurn = useCallback(() => {
    setMatch((prev) => {
      if (!prev) return prev;
      const next = advanceFromResolutionState(prev, MOVIE_CATALOG);
      if (next.activeTurn?.movie) addSeenMovie(next.activeTurn.movie.id);
      return next;
    });
  }, []);

  const rematchSameTeams = useCallback(() => {
    setMatch((prev) => {
      if (!prev) return prev;
      const seen = getSeenMoviesHistory();
      const drafts = prev.teams.map((t) => ({ name: t.name, avatar: t.avatar }));
      const next = startNewMatchState(prev.config, drafts, MOVIE_CATALOG, seen);
      if (next.activeTurn?.movie) addSeenMovie(next.activeTurn.movie.id);
      return next;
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
