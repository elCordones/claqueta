import { Language, MovieEntry } from '../types/game';

const LEADING_ARTICLES = /^(el|la|els|les|los|las|un|una|uns|unes|unos|unas|the|a|an|l['’])\s+/i;

const NUMBER_WORD_MAP: Record<string, string> = {
  ii: '2',
  iii: '3',
  iv: '4',
  v: '5',
  vi: '6',
  vii: '7',
  viii: '8',
  ix: '9',
  dos: '2',
  dues: '2',
  two: '2',
  tres: '3',
  three: '3',
  quatre: '4',
  cuatro: '4',
  four: '4',
};

const SEQUEL_SUBTITLE_RE = /\b(part|parte|vol|volum|volumen|capitol|capitulo|chapter|2|3|4|5|dos|two|tres|three)\b/i;

/**
 * Normalizes a movie title for tolerant trilingual matching (CA / ES / Original).
 */
export function normalizeMovieTitle(raw: string): string {
  const cleaned = raw
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[·•]/g, ' ')
    .replace(/['’`´]/g, "'")
    .toLowerCase()
    .replace(/[^a-z0-9'\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();

  const withoutArticle = cleaned.replace(LEADING_ARTICLES, '').trim();
  const tokens = withoutArticle.split(' ').map((token) => NUMBER_WORD_MAP[token] ?? token);
  return tokens.join(' ').trim();
}

/**
 * Extracts explicit numeric sequel markers (ignoring years like 1917, 2001, 2049, 1993).
 */
export function extractSequelNumbers(normalized: string): string[] {
  const matches = normalized.match(/\b\d+\b/g) ?? [];
  return matches.filter((num) => {
    const n = Number(num);
    return n >= 2 && n <= 15;
  });
}

export function levenshteinDistance(a: string, b: string): number {
  if (a === b) return 0;
  if (a.length === 0) return b.length;
  if (b.length === 0) return a.length;

  const prev = new Array<number>(b.length + 1);
  const curr = new Array<number>(b.length + 1);

  for (let j = 0; j <= b.length; j++) prev[j] = j;

  for (let i = 1; i <= a.length; i++) {
    curr[0] = i;
    for (let j = 1; j <= b.length; j++) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      curr[j] = Math.min(curr[j - 1] + 1, prev[j] + 1, prev[j - 1] + cost);
    }
    for (let j = 0; j <= b.length; j++) prev[j] = curr[j];
  }
  return prev[b.length];
}

export function getCandidateTitles(movie: MovieEntry): string[] {
  const raw = [
    movie.title.ca,
    movie.title.es,
    movie.title.original,
    ...(movie.title.aliases ?? []),
  ];
  // Also include pre-colon main title if it is long enough (e.g. "Frozen: El regne del gel" -> "Frozen")
  const expanded: string[] = [];
  for (const t of raw) {
    expanded.push(t);
    const colonIdx = t.indexOf(':');
    if (colonIdx >= 4) {
      const prefix = t.slice(0, colonIdx).trim();
      const subtitle = t.slice(colonIdx + 1).trim();
      // Only add prefix if subtitle is not a sequel marker ("Part Two", "Vol. 1", "Parte Dos", etc.)
      const fullNums = extractSequelNumbers(normalizeMovieTitle(t));
      const prefNums = extractSequelNumbers(normalizeMovieTitle(prefix));
      if (fullNums.length === prefNums.length && !SEQUEL_SUBTITLE_RE.test(subtitle)) {
        expanded.push(prefix);
      }
    }
  }
  return Array.from(new Set(expanded.map(normalizeMovieTitle).filter(Boolean)));
}

/**
 * Validates whether a user's guess matches the target movie in Catalan, Spanish, or Original.
 */
export function isTitleMatch(guess: string, movie: MovieEntry): boolean {
  const normGuess = normalizeMovieTitle(guess);
  if (!normGuess) return false;

  const guessNums = extractSequelNumbers(normGuess);
  const candidates = getCandidateTitles(movie);

  for (const cand of candidates) {
    if (normGuess === cand) return true;

    const candNums = extractSequelNumbers(cand);
    // Strict sequel protection: "Toy Story 2" must never match "Toy Story" or "Toy Story 3"
    if (guessNums.join(',') !== candNums.join(',')) {
      continue;
    }

    const maxLen = Math.max(normGuess.length, cand.length);
    const minLen = Math.min(normGuess.length, cand.length);
    if (minLen < 3) continue;

    const dist = levenshteinDistance(normGuess, cand);
    const maxAllowed = maxLen >= 10 ? 2 : maxLen >= 5 ? 1 : 0;
    if (dist <= maxAllowed) return true;
  }

  return false;
}

export interface MovieSearchResult {
  movie: MovieEntry;
  displayTitle: string;
  secondaryTitle: string | null;
  score: number;
}

export function getLocalizedTitle(movie: MovieEntry, lang: Language): string {
  return lang === 'ca' ? movie.title.ca : movie.title.es;
}

/**
 * Fast ranked autocomplete across CA / ES / Original / Aliases.
 */
export function searchMovies(
  query: string,
  catalog: MovieEntry[],
  lang: Language,
  limit = 7
): MovieSearchResult[] {
  const normQuery = normalizeMovieTitle(query);
  if (normQuery.length < 1) return [];

  const results: MovieSearchResult[] = [];

  for (const movie of catalog) {
    const candidates = getCandidateTitles(movie);
    let bestScore = 0;

    for (const cand of candidates) {
      if (cand === normQuery) {
        bestScore = Math.max(bestScore, 100);
      } else if (cand.startsWith(normQuery)) {
        bestScore = Math.max(bestScore, 85);
      } else if (cand.includes(normQuery)) {
        bestScore = Math.max(bestScore, 65);
      } else if (normQuery.length >= 4) {
        const words = cand.split(' ');
        if (words.some((w) => w.startsWith(normQuery))) {
          bestScore = Math.max(bestScore, 55);
        } else {
          const dist = levenshteinDistance(normQuery, cand);
          if (dist <= 2 && Math.abs(normQuery.length - cand.length) <= 2) {
            bestScore = Math.max(bestScore, 45 - dist * 5);
          }
        }
      }
    }

    if (bestScore > 0) {
      const primary = getLocalizedTitle(movie, lang);
      const secondary =
        normalizeMovieTitle(movie.title.original) !== normalizeMovieTitle(primary)
          ? movie.title.original
          : null;
      results.push({
        movie,
        displayTitle: primary,
        secondaryTitle: secondary,
        score: bestScore,
      });
    }
  }

  return results
    .sort((a, b) => b.score - a.score || a.displayTitle.localeCompare(b.displayTitle))
    .slice(0, limit);
}
