import { ChallengeCategory, ChallengeSubmode, SecretCardPayload } from '../types/game';

const XOR_MASK = [0x5a, 0x33, 0xa7, 0x19, 0xc4, 0x6e, 0x81, 0x2d];

const VALID_CATEGORIES = new Set<ChallengeCategory>([
  'performance',
  'censored',
  'visual',
  'dossier',
  'cast',
]);

const VALID_SUBMODES = new Set<ChallengeSubmode>([
  'mime',
  'quote_hum',
  'taboo',
  'one_word',
  'framed',
  'poster_blur',
  'screendle',
  'actorle_link',
]);

function isStringArray(value: unknown): value is string[] {
  return Array.isArray(value) && value.every((item) => typeof item === 'string');
}

export function isValidSecretCardPayload(val: unknown): val is SecretCardPayload {
  if (!val || typeof val !== 'object') return false;
  const p = val as Record<string, unknown>;
  return (
    p.v === 1 &&
    (p.lang === 'ca' || p.lang === 'es') &&
    typeof p.titleCa === 'string' &&
    p.titleCa.trim().length > 0 &&
    typeof p.titleEs === 'string' &&
    p.titleEs.trim().length > 0 &&
    typeof p.titleOriginal === 'string' &&
    typeof p.year === 'number' &&
    Number.isFinite(p.year) &&
    typeof p.category === 'string' &&
    VALID_CATEGORIES.has(p.category as ChallengeCategory) &&
    typeof p.submode === 'string' &&
    VALID_SUBMODES.has(p.submode as ChallengeSubmode) &&
    isStringArray(p.tabooCa) &&
    isStringArray(p.tabooEs) &&
    typeof p.hintCa === 'string' &&
    typeof p.hintEs === 'string' &&
    typeof p.quoteCa === 'string' &&
    typeof p.quoteEs === 'string' &&
    typeof p.durationSec === 'number' &&
    Number.isFinite(p.durationSec)
  );
}

function bytesToBase64Url(bytes: Uint8Array): string {
  let binary = '';
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
}

function base64UrlToBytes(str: string): Uint8Array {
  const padded = str.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((str.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

/**
 * Encodes a SecretCardPayload into an obfuscated URL-safe hash token so scanning
 * a QR code on TV never exposes the movie title in plain text in the phone camera preview.
 */
export function encodeSecretPayload(payload: SecretCardPayload): string {
  const json = JSON.stringify(payload);
  const rawBytes = new TextEncoder().encode(json);
  const obfuscated = new Uint8Array(rawBytes.length);
  for (let i = 0; i < rawBytes.length; i++) {
    obfuscated[i] = rawBytes[i] ^ XOR_MASK[i % XOR_MASK.length] ^ ((i * 17) & 0xff);
  }
  return bytesToBase64Url(obfuscated);
}

export function decodeSecretPayload(token: string): SecretCardPayload | null {
  try {
    const clean = token.trim();
    if (!clean) return null;
    const obfuscated = base64UrlToBytes(clean);
    const rawBytes = new Uint8Array(obfuscated.length);
    for (let i = 0; i < obfuscated.length; i++) {
      rawBytes[i] = obfuscated[i] ^ XOR_MASK[i % XOR_MASK.length] ^ ((i * 17) & 0xff);
    }
    const json = new TextDecoder().decode(rawBytes);
    const parsed: unknown = JSON.parse(json);
    if (!isValidSecretCardPayload(parsed)) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export function extractSecretFromHash(hash: string): SecretCardPayload | null {
  const prefix = '#secret=';
  if (!hash.startsWith(prefix)) return null;
  try {
    return decodeSecretPayload(decodeURIComponent(hash.slice(prefix.length)));
  } catch {
    return null;
  }
}
