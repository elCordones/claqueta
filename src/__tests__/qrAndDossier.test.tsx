import { act } from 'react';
import { createRoot } from 'react-dom/client';
import QRCode from 'qrcode';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { DossierScreendleChallenge } from '../components/challenges/DossierScreendleChallenge';
import { SecretCardReveal } from '../components/SecretCardReveal';
import { MOVIE_CATALOG } from '../data/movies';
import { createEmptyOscars } from '../hooks/useGameEngine';
import { ActiveTurn, Team } from '../types/game';
import { ambientMusic } from '../utils/ambientMusic';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function makeTeam(id = 't1', name = 'Equip A'): Team {
  return {
    id,
    name,
    avatar: '🎬',
    color: '#E04F5F',
    score: 0,
    reelSwapsLeft: 2,
    oscars: createEmptyOscars(),
    streak: 0,
    bestStreak: 0,
    correctCount: 0,
  };
}

describe('Dossier clue order, SecretCardReveal QR fallback & AmbientMusicEngine', () => {
  let container: HTMLDivElement | null = null;

  afterEach(() => {
    vi.restoreAllMocks();
    container?.remove();
    container = null;
  });

  it('places Censored Synopsis as the 5th (last) envelope in DossierScreendleChallenge', () => {
    const movie = MOVIE_CATALOG.find((m) => m.id === 'toy-story')!;
    const turn: ActiveTurn = {
      turnNumber: 1,
      roundNumber: 1,
      teamIndex: 0,
      category: 'dossier',
      submode: 'screendle',
      movie,
      isGrandFinale: false,
      pointsMultiplier: 1,
      choiceSeed: '1-101',
    };
    const team = makeTeam();

    container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(
        <DossierScreendleChallenge
          turn={turn}
          team={team}
          lang="ca"
          displayMode="tv"
          onSwapReel={() => {}}
          onWin={() => {}}
          onFail={() => {}}
        />
      );
    });

    const envelopeTitles = Array.from(container.querySelectorAll('.envelope-card strong')).map((el) =>
      el.textContent?.trim()
    );
    expect(envelopeTitles[4]).toContain('5. Sinopsi Censurada');
    expect(container.textContent).not.toContain(movie.censoredSynopsis.ca);

    const nextClueBtn = () =>
      Array.from(container!.querySelectorAll('button')).find((b) =>
        b.textContent?.includes('Següent pista')
      );

    // Open clue 2 (Director) -> synopsis must still be hidden
    act(() => {
      nextClueBtn()?.click();
    });
    expect(container.textContent).toContain(movie.director);
    expect(container.textContent).not.toContain(movie.censoredSynopsis.ca);

    // Open clues 3, 4, and 5 -> synopsis appears on clue 5
    act(() => {
      nextClueBtn()?.click();
    });
    act(() => {
      nextClueBtn()?.click();
    });
    act(() => {
      nextClueBtn()?.click();
    });
    expect(container.textContent).toContain(movie.censoredSynopsis.ca);

    act(() => {
      root.unmount();
    });
  });

  it('falls back to SVG data URL in SecretCardReveal when QRCode.toDataURL rejects', async () => {
    const movie = MOVIE_CATALOG.find((m) => m.id === 'toy-story')!;
    const turn: ActiveTurn = {
      turnNumber: 2,
      roundNumber: 1,
      teamIndex: 0,
      category: 'performance',
      submode: 'mime',
      movie,
      isGrandFinale: false,
      pointsMultiplier: 1,
      choiceSeed: '2-202',
    };
    const team = makeTeam();

    vi.spyOn(QRCode, 'toDataURL').mockRejectedValue(new Error('Canvas blocked in TV WebView'));
    vi.spyOn(QRCode as unknown as { toString: () => Promise<string> }, 'toString').mockResolvedValue(
      '<svg xmlns="http://www.w3.org/2000/svg"></svg>'
    );

    container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        <SecretCardReveal
          turn={turn}
          team={team}
          lang="ca"
          displayMode="tv"
          turnSeconds={75}
          onSwapReel={() => {}}
          onStartPlaying={() => {}}
        />
      );
      await Promise.resolve();
      await Promise.resolve();
    });

    const img = container.querySelector<HTMLImageElement>('img.secret-qr-img');
    expect(img).not.toBeNull();
    expect(img?.src.startsWith('data:image/svg+xml;charset=utf-8,')).toBe(true);

    act(() => {
      root.unmount();
    });
  });

  it('persists ambientMusic enabled/volume state and safely no-ops in jsdom', () => {
    ambientMusic.setEnabled(false);
    expect(ambientMusic.isEnabled()).toBe(false);
    expect(localStorage.getItem('accio_music_enabled_v1')).toBe('0');

    ambientMusic.setEnabled(true);
    expect(ambientMusic.isEnabled()).toBe(true);
    expect(localStorage.getItem('accio_music_enabled_v1')).toBe('1');

    ambientMusic.setVolumeLevel('medium');
    expect(ambientMusic.getVolumeLevel()).toBe('medium');
    expect(localStorage.getItem('accio_music_volume_v1')).toBe('medium');

    ambientMusic.setVolumeLevel('low');
    expect(() => {
      ambientMusic.unlock();
      ambientMusic.setDucked(true);
      ambientMusic.setMuted(true);
      ambientMusic.stop();
    }).not.toThrow();
  });
});
