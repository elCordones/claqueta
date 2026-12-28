#!/usr/bin/env node
/**
 * Claqueta — CLI Catalog Helper
 * Fetches additional popular movies from TMDB in Catalan (ca-ES) and Spanish (es-ES)
 * and outputs JSON skeletons ready to curate and append to src/data/movies/.
 *
 * Usage:
 *   $env:TMDB_READ_TOKEN="your_token"
 *   node scripts/expand-catalog.mjs --pages 3 --out _privada/tmdb-candidates.json
 */

import fs from 'node:fs';
import path from 'node:path';

const token = process.env.TMDB_READ_TOKEN || process.env.TMDB_TOKEN || process.env.VITE_TMDB_READ_TOKEN;
if (!token) {
  console.error('❌ Falta la variable TMDB_READ_TOKEN (Read Access Token v4 o clau API v3 de TMDB).');
  process.exit(1);
}

const args = process.argv.slice(2);
const pagesIdx = args.indexOf('--pages');
const pages = pagesIdx !== -1 ? Number(args[pagesIdx + 1]) || 2 : 2;
const outIdx = args.indexOf('--out');
const outPath = outIdx !== -1 ? args[outIdx + 1] : path.join('_privada', 'tmdb-candidates.json');

const isV4 = token.length > 40;
async function tmdbFetch(endpoint) {
  const sep = endpoint.includes('?') ? '&' : '?';
  const url = isV4
    ? `https://api.themoviedb.org/3${endpoint}`
    : `https://api.themoviedb.org/3${endpoint}${sep}api_key=${encodeURIComponent(token)}`;
  const headers = isV4
    ? { Authorization: `Bearer ${token}`, accept: 'application/json' }
    : { accept: 'application/json' };
  const res = await fetch(url, { headers });
  if (!res.ok) throw new Error(`TMDB HTTP ${res.status} on ${endpoint}`);
  return res.json();
}

function getDecade(year) {
  if (year < 1980) return 'pre80s';
  if (year < 1990) return '1980s';
  if (year < 2000) return '1990s';
  if (year < 2010) return '2000s';
  if (year < 2020) return '2010s';
  return '2020s';
}

async function main() {
  const candidates = [];
  for (let p = 1; p <= pages; p++) {
    const data = await tmdbFetch(`/movie/top_rated?language=es-ES&page=${p}`);
    for (const item of data.results || []) {
      const [caDetail, esDetail] = await Promise.all([
        tmdbFetch(`/movie/${item.id}?language=ca-ES&append_to_response=credits`),
        tmdbFetch(`/movie/${item.id}?language=es-ES`),
      ]);
      const year = Number((esDetail.release_date || '2000').slice(0, 4));
      const director = (caDetail.credits?.crew || []).find((c) => c.job === 'Director')?.name || 'Unknown';
      const cast = (caDetail.credits?.cast || []).slice(0, 3).map((actor) => ({
        name: actor.name,
        knownFor: [
          { titleCa: 'Pel·lícula 1', titleEs: 'Película 1', year: year - 2 },
          { titleCa: 'Pel·lícula 2', titleEs: 'Película 2', year: year + 2 },
        ],
      }));
      candidates.push({
        id: `tmdb-${item.id}`,
        tmdbId: item.id,
        year,
        decade: getDecade(year),
        runtimeMin: caDetail.runtime || 110,
        genres: ['drama'],
        tier: item.popularity > 60 ? 'blockbuster' : 'cinephile',
        director,
        cast,
        title: {
          ca: caDetail.title || esDetail.title,
          es: esDetail.title || item.original_title,
          original: item.original_title,
        },
        taboo: {
          ca: ['Paraula1', 'Paraula2', 'Paraula3', 'Paraula4', 'Paraula5'],
          es: ['Palabra1', 'Palabra2', 'Palabra3', 'Palabra4', 'Palabra5'],
        },
        censoredSynopsis: {
          ca: (caDetail.overview || esDetail.overview || '').slice(0, 180),
          es: (esDetail.overview || '').slice(0, 180),
        },
        clueQuoteOrSoundtrack: {
          ca: caDetail.tagline || 'Frase o banda sonora icònica',
          es: esDetail.tagline || 'Frase o banda sonora icónica',
        },
        iconicHint: {
          ca: 'Detall icònic del film',
          es: 'Detalle icónico de la película',
        },
      });
    }
  }
  fs.mkdirSync(path.dirname(outPath), { recursive: true });
  fs.writeFileSync(outPath, JSON.stringify(candidates, null, 2), 'utf8');
  console.log(`✅ Generades ${candidates.length} fitxes candidates a ${outPath}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
