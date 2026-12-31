import { MatchState, SecretCardPayload } from '../types/game';
import { encodeSecretPayload } from '../utils/secretQrCodec';

export type TransportEvent =
  | { type: 'STATE_SYNC'; state: MatchState }
  | { type: 'BUZZ'; teamId: string }
  | { type: 'SUBMIT_GUESS'; teamId: string; guess: string };

/**
 * Adapter pattern ready for both:
 *  - Phase 1 (current): LocalPassAndQRTransport (zero-backend static hosting + QR mobile secret cards + BroadcastChannel dual-window mirror)
 *  - Phase 2 (future): WebSocketRoomTransport (real-time Jackbox-style rooms on CloeNAS)
 */
export interface GameSyncTransport {
  readonly kind: 'local_qr' | 'websocket_room';
  broadcastState(state: MatchState): void;
  subscribe(listener: (event: TransportEvent) => void): () => void;
  buildSecretCardUrl(payload: SecretCardPayload, overrideOrigin?: string): string;
  dispose(): void;
}

const CHANNEL_NAME = 'accio_sync_v1';
const LAN_HOST_STORAGE_KEY = 'accio_lan_base_url_v1';
export const PUBLIC_CLAQUETA_URL = 'https://elcordones.github.io/claqueta/';

export function getSavedQrBaseUrl(): string {
  try {
    return localStorage.getItem(LAN_HOST_STORAGE_KEY)?.trim() ?? '';
  } catch {
    return '';
  }
}

export function saveQrBaseUrl(url: string): void {
  try {
    const clean = url.trim().replace(/\/+$/, '');
    if (clean) localStorage.setItem(LAN_HOST_STORAGE_KEY, clean);
    else localStorage.removeItem(LAN_HOST_STORAGE_KEY);
  } catch {
    // Ignore
  }
}

export class LocalPassAndQRTransport implements GameSyncTransport {
  public readonly kind = 'local_qr' as const;
  private channel: BroadcastChannel | null = null;
  private listeners = new Set<(event: TransportEvent) => void>();

  constructor() {
    if (typeof window !== 'undefined' && 'BroadcastChannel' in window) {
      try {
        this.channel = new BroadcastChannel(CHANNEL_NAME);
        this.channel.onmessage = (ev: MessageEvent<TransportEvent>) => {
          this.listeners.forEach((fn) => fn(ev.data));
        };
      } catch {
        this.channel = null;
      }
    }
  }

  public broadcastState(state: MatchState): void {
    try {
      this.channel?.postMessage({ type: 'STATE_SYNC', state } satisfies TransportEvent);
    } catch {
      // Ignore BroadcastChannel serialization errors
    }
  }

  public subscribe(listener: (event: TransportEvent) => void): () => void {
    this.listeners.add(listener);
    return () => {
      this.listeners.delete(listener);
    };
  }

  public buildSecretCardUrl(payload: SecretCardPayload, overrideBaseUrl?: string): string {
    const token = encodeSecretPayload(payload);
    const windowBase =
      typeof window !== 'undefined'
        ? `${window.location.origin}${window.location.pathname}`
        : PUBLIC_CLAQUETA_URL;
    const candidate =
      overrideBaseUrl?.trim().replace(/\/+$/, '') ||
      getSavedQrBaseUrl() ||
      windowBase;
    const base = /^https?:\/\//i.test(candidate) ? candidate : PUBLIC_CLAQUETA_URL;
    return `${base}#secret=${encodeURIComponent(token)}`;
  }

  public dispose(): void {
    this.listeners.clear();
    try {
      this.channel?.close();
    } catch {
      // Ignore
    }
  }
}

export const defaultSyncTransport = new LocalPassAndQRTransport();
