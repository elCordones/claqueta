import { describe, expect, it } from 'vitest';
import { MOVIE_CATALOG } from '../data/movies';
import { isTitleMatch, normalizeMovieTitle, searchMovies } from '../utils/fuzzyMovieSearch';

describe('Trilingual Fuzzy Movie Search & Validation', () => {
  const dieHard = MOVIE_CATALOG.find((m) => m.id === 'die-hard')!;
  const lionKing = MOVIE_CATALOG.find((m) => m.id === 'lion-king')!;
  const dune1 = MOVIE_CATALOG.find((m) => m.id === 'dune')!;
  const dune2 = MOVIE_CATALOG.find((m) => m.id === 'dune2' || m.tmdbId === 693134)!;
  const bttf1 = MOVIE_CATALOG.find((m) => m.id === 'back-to-the-future')!;
  const bttf2 = MOVIE_CATALOG.find((m) => m.tmdbId === 165)!;

  it('normalizes accents, leading articles, and Roman numerals', () => {
    expect(normalizeMovieTitle('El Rei Lleó')).toBe('rei lleo');
    expect(normalizeMovieTitle('La Jungla de Cristall')).toBe('jungla de cristall');
    expect(normalizeMovieTitle('Regreso al futuro II')).toBe('regreso al futuro 2');
  });

  it('accepts Catalan, Spanish, and Original titles interchangeably', () => {
    expect(isTitleMatch('La jungla de cristall', dieHard)).toBe(true);
    expect(isTitleMatch('Jungla de cristal', dieHard)).toBe(true);
    expect(isTitleMatch('Die Hard', dieHard)).toBe(true);
    expect(isTitleMatch('Duro de matar', dieHard)).toBe(true);

    expect(isTitleMatch('El rey leon', lionKing)).toBe(true);
    expect(isTitleMatch('rei lleo', lionKing)).toBe(true);
    expect(isTitleMatch('The Lion King', lionKing)).toBe(true);
  });

  it('tolerates minor typos on longer titles', () => {
    expect(isTitleMatch('La jungla de crstal', dieHard)).toBe(true);
    expect(isTitleMatch('Interstelar', MOVIE_CATALOG.find((m) => m.id === 'interstellar')!)).toBe(true);
  });

  it('protects against sequel false positives', () => {
    expect(isTitleMatch('Dune 2', dune1)).toBe(false);
    expect(isTitleMatch('Dune', dune2)).toBe(false);
    expect(isTitleMatch('Regreso al futuro 2', bttf1)).toBe(false);
    expect(isTitleMatch('Regreso al futuro', bttf2)).toBe(false);
    expect(isTitleMatch('Regreso al futuro 2', bttf2)).toBe(true);
  });

  it('returns ranked autocomplete matches across CA / ES / Original', () => {
    const res = searchMovies('Die Hard', MOVIE_CATALOG, 'ca', 5);
    expect(res[0]?.movie.id).toBe('die-hard');
    expect(res[0]?.displayTitle).toBe('La jungla de cristall');
  });
});
