import { useEffect, useMemo, useRef } from 'react';
import { Language, MovieEntry } from '../types/game';
import { MOVIE_CATALOG } from '../data/movies';
import { getLocalizedTitle } from '../utils/fuzzyMovieSearch';

function hashString(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return Math.abs(h);
}

/**
 * Deterministically picks 4 plausible movie options (target + 3 smart decoys sharing tier/genre/era)
 * so Smart TV players can answer with a single D-Pad click and zero virtual keyboard typing.
 */
export function buildSmartMovieChoices(
  target: MovieEntry,
  catalog: MovieEntry[] = MOVIE_CATALOG,
  seedSuffix = 'tv4',
  excludeIds: string[] = []
): MovieEntry[] {
  const seed = hashString(`${target.id}:${seedSuffix}`);
  const excludeSet = new Set(excludeIds);

  const filteredCandidates = catalog.filter((m) => m.id !== target.id && !excludeSet.has(m.id));
  const candidatePool =
    filteredCandidates.length >= 3
      ? filteredCandidates
      : catalog.filter((m) => m.id !== target.id);

  const scored = candidatePool
    .map((m) => {
      let similarity = 0;
      if (m.tier === target.tier) similarity += 4;
      const sharedGenres = m.genres.filter((g) => target.genres.includes(g)).length;
      similarity += sharedGenres * 3;
      if (m.decade === target.decade) similarity += 2;
      if (Math.abs(m.year - target.year) <= 5) similarity += 1;
      // Deterministic tie-breaker so different seeds get varied decoys
      const jitter = (hashString(`${m.id}:${seed}`) % 100) / 100;
      return { movie: m, rank: similarity + jitter };
    })
    .sort((a, b) => b.rank - a.rank);

  const decoys = scored.slice(0, 3).map((s) => s.movie);
  const four = [target, ...decoys];

  // Deterministic Fisher-Yates shuffle
  let s = seed || 1;
  for (let i = four.length - 1; i > 0; i--) {
    s = (s * 1664525 + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = four[i];
    four[i] = four[j];
    four[j] = tmp;
  }

  return four;
}

interface TvMultipleChoicePadProps {
  targetMovie: MovieEntry;
  lang: Language;
  seedSuffix?: string;
  excludeIds?: string[];
  eliminatedIds?: string[];
  disabled?: boolean;
  autoFocusFirst?: boolean;
  onSelectMovie: (movie: MovieEntry) => void;
}

const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

export function TvMultipleChoicePad({
  targetMovie,
  lang,
  seedSuffix = 'tv4',
  excludeIds = [],
  eliminatedIds = [],
  disabled = false,
  autoFocusFirst = false,
  onSelectMovie,
}: TvMultipleChoicePadProps) {
  const buttonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const prevEliminatedCount = useRef<number>(eliminatedIds.length);

  const choices = useMemo(
    () => buildSmartMovieChoices(targetMovie, MOVIE_CATALOG, seedSuffix, excludeIds),
    [targetMovie, seedSuffix, excludeIds]
  );

  useEffect(() => {
    if (autoFocusFirst && !disabled) {
      const firstAvailableIdx = choices.findIndex((m) => !eliminatedIds.includes(m.id));
      if (firstAvailableIdx >= 0) {
        buttonRefs.current[firstAvailableIdx]?.focus();
      }
    }
  }, [autoFocusFirst, disabled, targetMovie.id]);

  // Retain remote D-Pad focus when a clicked choice becomes eliminated/disabled
  useEffect(() => {
    if (eliminatedIds.length > prevEliminatedCount.current && !disabled) {
      const active = document.activeElement;
      const focusLostOrDisabled =
        !active ||
        active === document.body ||
        (active instanceof HTMLButtonElement && active.disabled);
      if (focusLostOrDisabled) {
        const nextIdx = choices.findIndex((m) => !eliminatedIds.includes(m.id));
        if (nextIdx >= 0) {
          buttonRefs.current[nextIdx]?.focus();
        }
      }
    }
    prevEliminatedCount.current = eliminatedIds.length;
  }, [eliminatedIds, disabled, choices]);

  return (
    <div
      className="tv-choice-grid"
      role="group"
      aria-label={lang === 'ca' ? '4 opcions ràpides de resposta' : '4 opciones rápidas de respuesta'}
    >
      {choices.map((movie, idx) => {
        const isEliminated = eliminatedIds.includes(movie.id);
        const title = getLocalizedTitle(movie, lang);
        return (
          <button
            key={movie.id}
            ref={(el) => {
              buttonRefs.current[idx] = el;
            }}
            type="button"
            className={`btn tv-choice-btn ${isEliminated ? 'is-eliminated' : ''}`}
            disabled={disabled || isEliminated}
            data-tv-autofocus={idx === 0 && autoFocusFirst ? 'true' : undefined}
            onClick={() => onSelectMovie(movie)}
          >
            <span className="tv-choice-letter" aria-hidden="true">
              {OPTION_LETTERS[idx]}
            </span>
            <span className="tv-choice-text">
              <strong>{title}</strong>
              {movie.title.original !== title && (
                <small className="text-muted"> · {movie.title.original}</small>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
}
