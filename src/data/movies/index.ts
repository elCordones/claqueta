import { DifficultyTier, Decade, MovieEntry, MovieGenre } from '../../types/game';
import { FAMILY_MOVIES } from './catalog-family';
import { BLOCKBUSTER_MOVIES } from './catalog-blockbusters';
import { CINEPHILE_MOVIES } from './catalog-cinephile';

export const MOVIE_CATALOG: MovieEntry[] = [
  ...FAMILY_MOVIES,
  ...BLOCKBUSTER_MOVIES,
  ...CINEPHILE_MOVIES,
];

export function filterCatalog(
  catalog: MovieEntry[],
  filters: {
    tiers: DifficultyTier[];
    decades: Decade[];
    genres: MovieGenre[];
  }
): MovieEntry[] {
  return catalog.filter((movie) => {
    const matchTier = filters.tiers.length === 0 || filters.tiers.includes(movie.tier);
    const matchDecade = filters.decades.length === 0 || filters.decades.includes(movie.decade);
    const matchGenre =
      filters.genres.length === 0 || movie.genres.some((g) => filters.genres.includes(g));
    return matchTier && matchDecade && matchGenre;
  });
}
