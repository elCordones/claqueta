import { describe, expect, it } from 'vitest';
import { MOVIE_CATALOG } from '../data/movies';
import { buildFullDirectorDeck } from '../data/directorCards';
import { normalizeMovieTitle } from '../utils/fuzzyMovieSearch';

describe('Curated Movie Catalog Integrity', () => {
  it('contains at least 130 unique movies with unique IDs and TMDB IDs', () => {
    expect(MOVIE_CATALOG.length).toBeGreaterThanOrEqual(130);

    const ids = new Set(MOVIE_CATALOG.map((m) => m.id));
    const tmdbIds = new Set(MOVIE_CATALOG.map((m) => m.tmdbId));
    expect(ids.size).toBe(MOVIE_CATALOG.length);
    expect(tmdbIds.size).toBe(MOVIE_CATALOG.length);
  });

  it('has complete CA/ES/original metadata, 5 taboo words per language, and 3 cast credits', () => {
    for (const movie of MOVIE_CATALOG) {
      expect(movie.title.ca.trim().length, `${movie.id} title.ca`).toBeGreaterThan(0);
      expect(movie.title.es.trim().length, `${movie.id} title.es`).toBeGreaterThan(0);
      expect(movie.title.original.trim().length, `${movie.id} title.original`).toBeGreaterThan(0);
      expect(movie.director.trim().length, `${movie.id} director`).toBeGreaterThan(0);
      expect(movie.genres.length, `${movie.id} genres`).toBeGreaterThan(0);
      expect(movie.cast.length, `${movie.id} cast`).toBe(3);

      expect(movie.taboo.ca.length, `${movie.id} taboo.ca`).toBe(5);
      expect(movie.taboo.es.length, `${movie.id} taboo.es`).toBe(5);
      for (const word of [...movie.taboo.ca, ...movie.taboo.es]) {
        expect(word.trim().length, `${movie.id} empty taboo word`).toBeGreaterThan(0);
      }

      for (const actor of movie.cast) {
        expect(actor.name.trim().length, `${movie.id} actor name`).toBeGreaterThan(0);
        expect(actor.knownFor.length, `${movie.id} actor knownFor`).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('does not leak literal multi-word or long titles inside censored synopses', () => {
    for (const movie of MOVIE_CATALOG) {
      const synCa = normalizeMovieTitle(movie.censoredSynopsis.ca);
      const synEs = normalizeMovieTitle(movie.censoredSynopsis.es);

      const titleCa = normalizeMovieTitle(movie.title.ca);
      const titleEs = normalizeMovieTitle(movie.title.es);

      // Ignore very short 2-3 char titles like "Up", "Her", "REC", "300" which could appear as substrings
      if (titleCa.length >= 6) {
        expect(synCa.includes(titleCa), `Leak in CA synopsis for ${movie.id} (${titleCa})`).toBe(false);
      }
      if (titleEs.length >= 6) {
        expect(synEs.includes(titleEs), `Leak in ES synopsis for ${movie.id} (${titleEs})`).toBe(false);
      }
    }
  });

  it('builds a full 24-card Director Deck', () => {
    const deck = buildFullDirectorDeck();
    expect(deck.length).toBe(24);
  });
});
