export type Language = 'ca' | 'es';
export type ThemeMode = 'dark' | 'light';
export type DisplayMode = 'tablet' | 'tv';
export type DifficultyTier = 'family' | 'blockbuster' | 'cinephile';
export type Decade = 'pre80s' | '1980s' | '1990s' | '2000s' | '2010s' | '2020s';

export type MovieGenre =
  | 'animation'
  | 'adventure'
  | 'scifi'
  | 'comedy'
  | 'drama'
  | 'action'
  | 'thriller'
  | 'fantasy'
  | 'musical'
  | 'romance';

export type ChallengeCategory =
  | 'performance' // 🎭 Mímica · Cita o Taral·leja BSO
  | 'censored'    // ✂️ Paraules Tabú · 1 Sola Paraula
  | 'visual'      // 📽️ Fotograma (Framed) · Pòster Desenfocat
  | 'dossier'     // 🕵️ Expedient Screendle (5 pistes)
  | 'cast';       // 🌟 Connexió d'Estrelles (Actorle)

export type ChallengeSubmode =
  | 'mime'
  | 'quote_hum'
  | 'taboo'
  | 'one_word'
  | 'framed'
  | 'poster_blur'
  | 'screendle'
  | 'actorle_link';

export type GameMode = 'quick' | 'oscars_gala' | 'board_companion';

export interface CastCredit {
  name: string;
  knownFor: Array<{
    titleCa: string;
    titleEs: string;
    year: number;
  }>;
}

export interface MovieEntry {
  id: string;
  tmdbId: number;
  year: number;
  decade: Decade;
  runtimeMin: number;
  genres: MovieGenre[];
  tier: DifficultyTier;
  director: string;
  cast: [CastCredit, CastCredit, CastCredit];
  title: {
    ca: string;
    es: string;
    original: string;
    aliases?: string[];
  };
  taboo: {
    ca: [string, string, string, string, string];
    es: [string, string, string, string, string];
  };
  censoredSynopsis: {
    ca: string;
    es: string;
  };
  clueQuoteOrSoundtrack: {
    ca: string;
    es: string;
  };
  iconicHint: {
    ca: string;
    es: string;
  };
}

export interface DirectorCard {
  id: string;
  icon: string;
  timing: 'before_turn' | 'during_turn' | 'after_fail' | 'anytime';
  title: { ca: string; es: string };
  effect: { ca: string; es: string };
  copies: number;
}

export interface Team {
  id: string;
  name: string;
  avatar: string;
  color: string;
  score: number;
  reelSwapsLeft: number;
  oscars: Record<ChallengeCategory, boolean>;
  streak: number;
  bestStreak: number;
  correctCount: number;
}

export interface GameConfig {
  mode: GameMode;
  displayMode: DisplayMode;
  targetType: 'rounds' | 'points';
  targetRounds: number;
  targetPoints: number;
  turnSeconds: number;
  reelSwapsPerTeam: number;
  enableRebound: boolean;
  tiers: DifficultyTier[];
  decades: Decade[];
  genres: MovieGenre[];
  categories: ChallengeCategory[];
}

export type TurnPhase =
  | 'lobby'
  | 'board_select'
  | 'turn_intro'
  | 'secret_reveal'
  | 'playing'
  | 'rebound'
  | 'resolution'
  | 'victory';

export interface TurnOutcome {
  won: boolean;
  winnerTeamId: string | null;
  pointsAwarded: number;
  awardedOscar: ChallengeCategory | null;
  wasRebound: boolean;
  wasFinaleWin?: boolean;
  reason: 'guessed' | 'taboo_fault' | 'timeout' | 'skipped' | 'rebound_win' | 'rebound_miss';
}

export interface ActiveTurn {
  turnNumber: number;
  roundNumber: number;
  teamIndex: number;
  category: ChallengeCategory;
  submode: ChallengeSubmode;
  movie: MovieEntry;
  isGrandFinale: boolean;
  pointsMultiplier: number;
  choiceSeed?: string;
  eliminatedMovieIds?: string[];
  outcome?: TurnOutcome;
}

export interface MatchState {
  phase: TurnPhase;
  config: GameConfig;
  teams: Team[];
  activeTeamIndex: number;
  roundNumber: number;
  turnNumber: number;
  usedMovieIds: string[];
  activeTurn: ActiveTurn | null;
  winnerTeamId: string | null;
  bestWinMovie?: { title: string; teamName: string; points: number };
}

export interface SecretCardPayload {
  v: 1;
  lang: Language;
  titleCa: string;
  titleEs: string;
  titleOriginal: string;
  year: number;
  category: ChallengeCategory;
  submode: ChallengeSubmode;
  tabooCa: string[];
  tabooEs: string[];
  hintCa: string;
  hintEs: string;
  quoteCa: string;
  quoteEs: string;
  durationSec: number;
}

export interface TMDBMediaBundle {
  tmdbId: number;
  source: 'tmdb' | 'fallback';
  backdrops: string[];
  posterUrl: string | null;
  posterHasTitleText: boolean;
}
