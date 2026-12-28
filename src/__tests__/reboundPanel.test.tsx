import { act } from 'react';
import { createRoot } from 'react-dom/client';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { ReboundPanel } from '../components/challenges/ReboundPanel';
import { MOVIE_CATALOG } from '../data/movies';
import { createEmptyOscars } from '../hooks/useGameEngine';
import { ActiveTurn, Team, TurnOutcome } from '../types/game';

(globalThis as unknown as { IS_REACT_ACT_ENVIRONMENT: boolean }).IS_REACT_ACT_ENVIRONMENT = true;

function makeTeam(id: string, name: string): Team {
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

describe('ReboundPanel (1 attempt & safe TV autofocus)', () => {
  let container: HTMLDivElement | null = null;

  afterEach(() => {
    container?.remove();
    container = null;
  });

  it('resolves immediately as rebound_miss on a single wrong TV option and does not autofocus oral win (#2, N1)', () => {
    const targetMovie = MOVIE_CATALOG.find((m) => m.id === 'toy-story')!;
    const turn: ActiveTurn = {
      turnNumber: 3,
      roundNumber: 2,
      teamIndex: 0,
      category: 'visual',
      submode: 'framed',
      movie: targetMovie,
      isGrandFinale: false,
      pointsMultiplier: 2,
      choiceSeed: '3-4242',
    };
    const teams = [makeTeam('t1', 'Equip A'), makeTeam('t2', 'Equip B')];
    const onResolve = vi.fn<(outcome: TurnOutcome) => void>();

    container = document.createElement('div');
    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(
        <ReboundPanel
          turn={turn}
          teams={teams}
          activeTeamIndex={0}
          lang="ca"
          displayMode="tv"
          onResolve={onResolve}
        />
      );
    });

    // Oral +points button must NOT carry data-tv-autofocus="true" (N1)
    const oralBtn = Array.from(container.querySelectorAll('button')).find((btn) =>
      btn.textContent?.includes('Encertat oral')
    );
    expect(oralBtn).toBeTruthy();
    expect(oralBtn?.getAttribute('data-tv-autofocus')).toBeNull();
    // Reflects x2 multiplier (+4 pts)
    expect(oralBtn?.textContent).toContain('+4 pts');

    // Clicking a single wrong TV choice must immediately close rebound with rebound_miss (#2)
    const choiceBtns = Array.from(container.querySelectorAll<HTMLButtonElement>('.tv-choice-btn'));
    expect(choiceBtns).toHaveLength(4);
    const wrongBtn = choiceBtns.find((btn) => !btn.textContent?.includes(targetMovie.title.ca));
    expect(wrongBtn).toBeTruthy();

    act(() => {
      wrongBtn!.click();
    });

    expect(onResolve).toHaveBeenCalledTimes(1);
    expect(onResolve).toHaveBeenCalledWith({
      won: false,
      winnerTeamId: null,
      pointsAwarded: 0,
      awardedOscar: null,
      wasRebound: false,
      reason: 'rebound_miss',
    });

    act(() => {
      root.unmount();
    });
  });
});
