import { MovieEntry, TMDBMediaBundle } from '../types/game';

const STORAGE_KEY_TOKEN = 'accio_tmdb_token_v1';
const STORAGE_KEY_CACHE = 'accio_tmdb_media_cache_v1';
const TMDB_IMG_BASE = 'https://image.tmdb.org/t/p/';

interface CachedEntry {
  savedAt: number;
  bundle: TMDBMediaBundle;
}

const memoryCache = new Map<number, TMDBMediaBundle>();

export function getSavedTmdbToken(): string {
  try {
    const local = localStorage.getItem(STORAGE_KEY_TOKEN);
    if (local && local.trim()) return local.trim();
  } catch {
    // Ignore storage errors
  }
  return '';
}

export function saveTmdbToken(token: string): void {
  try {
    const trimmed = token.trim();
    if (trimmed) {
      localStorage.setItem(STORAGE_KEY_TOKEN, trimmed);
    } else {
      localStorage.removeItem(STORAGE_KEY_TOKEN);
    }
    memoryCache.clear();
  } catch {
    // Ignore
  }
}

function readLocalCache(tmdbId: number): TMDBMediaBundle | null {
  if (memoryCache.has(tmdbId)) return memoryCache.get(tmdbId)!;
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CACHE);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Record<string, CachedEntry>;
    const entry = parsed[String(tmdbId)];
    if (!entry) return null;
    // Cache valid for 14 days
    if (Date.now() - entry.savedAt > 14 * 24 * 60 * 60 * 1000) return null;
    memoryCache.set(tmdbId, entry.bundle);
    return entry.bundle;
  } catch {
    return null;
  }
}

function writeLocalCache(bundle: TMDBMediaBundle): void {
  memoryCache.set(bundle.tmdbId, bundle);
  try {
    const raw = localStorage.getItem(STORAGE_KEY_CACHE);
    const parsed: Record<string, CachedEntry> = raw ? JSON.parse(raw) : {};
    const keys = Object.keys(parsed);
    if (keys.length > 160) {
      // Prune oldest 40 entries
      keys
        .sort((a, b) => (parsed[a]?.savedAt ?? 0) - (parsed[b]?.savedAt ?? 0))
        .slice(0, 40)
        .forEach((k) => delete parsed[k]);
    }
    parsed[String(bundle.tmdbId)] = { savedAt: Date.now(), bundle };
    localStorage.setItem(STORAGE_KEY_CACHE, JSON.stringify(parsed));
  } catch {
    // Ignore quota limits
  }
}

const TMDB_TIMEOUT_MS = 6000;

async function tmdbRequest<T>(endpoint: string, token: string): Promise<T> {
  const isV4Bearer = token.length > 40;
  const sep = endpoint.includes('?') ? '&' : '?';
  const url = isV4Bearer
    ? `https://api.themoviedb.org/3${endpoint}`
    : `https://api.themoviedb.org/3${endpoint}${sep}api_key=${encodeURIComponent(token)}`;
  const headers: Record<string, string> = { accept: 'application/json' };
  if (isV4Bearer) headers.Authorization = `Bearer ${token}`;

  const controller = new AbortController();
  const timeoutId = globalThis.setTimeout(() => controller.abort(), TMDB_TIMEOUT_MS);
  try {
    const res = await fetch(url, { headers, signal: controller.signal });
    if (!res.ok) {
      throw new Error(`TMDB HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    globalThis.clearTimeout(timeoutId);
  }
}

interface TmdbImagesResponse {
  backdrops?: Array<{ file_path: string; iso_639_1: string | null; vote_count: number; width: number }>;
  posters?: Array<{ file_path: string; iso_639_1: string | null; vote_count: number }>;
}

interface TmdbDetailResponse {
  id: number;
  release_date?: string;
  images?: TmdbImagesResponse;
}

interface TmdbSearchResponse {
  results?: Array<{ id: number; release_date?: string }>;
}

export function buildFallbackBundle(movie: MovieEntry): TMDBMediaBundle {
  return {
    tmdbId: movie.tmdbId,
    source: 'fallback',
    backdrops: [],
    posterUrl: null,
    posterHasTitleText: false,
  };
}

/**
 * Fetches 5 progressive backdrops (secondary stills first -> iconic primary backdrop last)
 * and prefers textless posters (iso_639_1 === null) so titles don't spoil Poster Blur!
 */
export async function fetchMovieMedia(movie: MovieEntry): Promise<TMDBMediaBundle> {
  const token = getSavedTmdbToken();
  if (!token) return buildFallbackBundle(movie);

  const cached = readLocalCache(movie.tmdbId);
  if (cached && cached.source === 'tmdb') return cached;

  try {
    let resolvedId = movie.tmdbId;
    let detail: TmdbDetailResponse | null = null;

    try {
      detail = await tmdbRequest<TmdbDetailResponse>(
        `/movie/${resolvedId}?append_to_response=images&include_image_language=null,ca,es,en`,
        token
      );
      const releaseYear = Number((detail.release_date ?? '').slice(0, 4));
      if (releaseYear && Math.abs(releaseYear - movie.year) > 2) {
        detail = null;
      }
    } catch {
      detail = null;
    }

    // Automatic fallback search by original title + release year if hardcoded tmdbId mismatches
    if (!detail) {
      const search = await tmdbRequest<TmdbSearchResponse>(
        `/search/movie?query=${encodeURIComponent(movie.title.original)}&primary_release_year=${movie.year}`,
        token
      );
      const match = search.results?.[0];
      if (!match) return buildFallbackBundle(movie);
      resolvedId = match.id;
      detail = await tmdbRequest<TmdbDetailResponse>(
        `/movie/${resolvedId}?append_to_response=images&include_image_language=null,ca,es,en`,
        token
      );
    }

    const rawBackdrops = (detail.images?.backdrops ?? []).filter(
      (b) => b.iso_639_1 === null && b.width >= 780
    );
    const pool = rawBackdrops.length >= 3 ? rawBackdrops : detail.images?.backdrops ?? [];

    // Take up to 5 distinct frames, ordering less-voted/subtle scenes first and the iconic main frame last
    const selected = pool.slice(0, 12);
    const ordered =
      selected.length >= 5
        ? [selected[4], selected[3], selected[2], selected[1], selected[0]]
        : [...selected].reverse();

    const backdrops = ordered.map((b) => `${TMDB_IMG_BASE}w1280${b.file_path}`);

    const posters = detail.images?.posters ?? [];
    const textlessPoster = posters.find((p) => p.iso_639_1 === null);
    const fallbackPoster = posters[0];

    const posterUrl = textlessPoster
      ? `${TMDB_IMG_BASE}w780${textlessPoster.file_path}`
      : fallbackPoster
        ? `${TMDB_IMG_BASE}w780${fallbackPoster.file_path}`
        : null;

    const bundle: TMDBMediaBundle = {
      tmdbId: movie.tmdbId,
      source: backdrops.length > 0 || posterUrl ? 'tmdb' : 'fallback',
      backdrops,
      posterUrl,
      posterHasTitleText: !textlessPoster && Boolean(fallbackPoster),
    };

    if (bundle.source === 'tmdb') {
      writeLocalCache(bundle);
    }
    return bundle;
  } catch {
    return buildFallbackBundle(movie);
  }
}

export async function testTmdbConnection(token: string): Promise<boolean> {
  if (!token.trim()) return false;
  try {
    await tmdbRequest<{ status_code?: number }>('/configuration', token.trim());
    return true;
  } catch {
    return false;
  }
}
