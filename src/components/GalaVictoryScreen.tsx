import { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { RotateCcw, Trophy } from 'lucide-react';
import { Language, MatchState } from '../types/game';
import { TRANSLATIONS } from '../i18n/translations';
import { countOscars } from '../hooks/useGameEngine';
import { sfx } from '../utils/soundEffects';

interface GalaVictoryScreenProps {
  match: MatchState;
  lang: Language;
  onRematch: () => void;
  onReturnLobby: () => void;
}

export function GalaVictoryScreen({
  match,
  lang,
  onRematch,
  onReturnLobby,
}: GalaVictoryScreenProps) {
  const t = TRANSLATIONS[lang];
  const sorted = [...match.teams].sort((a, b) => {
    if (a.id === match.winnerTeamId) return -1;
    if (b.id === match.winnerTeamId) return 1;
    return b.score - a.score || countOscars(b) - countOscars(a);
  });
  const champion = sorted[0];

  useEffect(() => {
    sfx.playSuccessFanfare();
    const reduced = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!reduced) {
      confetti({
        particleCount: 95,
        spread: 75,
        origin: { y: 0.55 },
        colors: ['#E6B949', '#C91F37', '#F6F0E2'],
      });
    }
  }, []);

  return (
    <section
      className="cinema-card cinema-card-gold stack-lg text-center"
      style={{ maxInlineSize: '860px', marginInline: 'auto', padding: 'var(--space-6)' }}
    >
      <div className="stack-sm">
        <span className="text-gold" style={{ fontWeight: 800, letterSpacing: '0.16em' }}>
          ★ {t.victorySubtitle} ★
        </span>
        <div style={{ display: 'flex', justifyContent: 'center', color: 'var(--accent-gold)' }}>
          <Trophy size={56} aria-hidden="true" />
        </div>
        <p className="text-secondary" style={{ fontWeight: 700 }}>
          {t.victoryTitle}
        </p>
        <h1 style={{ color: 'var(--accent-gold)', fontSize: 'clamp(2.4rem, 5vw, 3.8rem)' }}>
          {champion?.avatar} {champion?.name}!
        </h1>
      </div>

      <div className="scoreboard-grid">
        {sorted.map((team, rank) => (
          <article
            key={team.id}
            className={`team-score-card ${rank === 0 ? 'is-active' : ''}`}
            style={{ textAlign: 'start' }}
          >
            <div className="row-between">
              <strong>
                #{rank + 1} {team.avatar} {team.name}
              </strong>
              <strong className="text-gold" style={{ fontSize: '1.35rem' }}>
                {team.score} pts
              </strong>
            </div>
            <div className="row-between text-secondary" style={{ fontSize: '0.85rem' }}>
              <span>
                {t.victoryStatCorrect}: <strong>{team.correctCount}</strong>
              </span>
              <span>
                {t.victoryStatStreak}: <strong>{team.bestStreak}</strong>
              </span>
              <span>
                {t.victoryStatOscars}: <strong>{countOscars(team)}/5</strong>
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="row-wrap" style={{ justifyContent: 'center' }}>
        <button
          type="button"
          className="btn btn-primary btn-xl"
          data-tv-autofocus="true"
          onClick={onRematch}
        >
          <RotateCcw size={22} aria-hidden="true" />
          {t.victoryRematchBtn}
        </button>
        <button type="button" className="btn btn-lg" onClick={onReturnLobby}>
          {t.victoryLobbyBtn}
        </button>
      </div>
    </section>
  );
}
