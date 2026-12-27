import { SecretCardPayload } from '../types/game';

const XOR_MASK = [0x5a, 0x33, 0xa7, 0x19, 0xc4, 0x6e, 0x81, 0x2d];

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
    const parsed = JSON.parse(json) as SecretCardPayload;
    if (!parsed || parsed.v !== 1 || !parsed.titleCa || !parsed.titleEs) {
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
  return decodeSecretPayload(decodeURIComponent(hash.slice(prefix.length)));
}
