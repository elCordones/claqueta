import { useEffect, useRef, useState } from 'react';
import { Check, Pause, Play, Plus, X } from 'lucide-react';
import { ActiveTurn, Language, Team, TurnOutcome } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { ReelSwapButton } from '../ReelSwapButton';
import { ChallengeHelpStrip } from '../ChallengeHelpStrip';
import { sfx } from '../../utils/soundEffects';

interface PerformanceChallengeProps {
  turn: ActiveTurn;
  team: Team;
  lang: Language;
  durationSec: number;
  onSwapReel: () => void;
  onWin: (outcome: TurnOutcome) => void;
  onFail: () => void;
}

export function PerformanceChallenge({
  turn,
  team,
  lang,
  durationSec,
  onSwapReel,
  onWin,
  onFail,
}: PerformanceChallengeProps) {
  const t = TRANSLATIONS[lang];
  const effectiveDuration = turn.pointsMultiplier === 2 ? Math.max(25, Math.round(durationSec / 2)) : durationSec;
  const [secondsLeft, setSecondsLeft] = useState(effectiveDuration);
  const [running, setRunning] = useState(true);
  const [extraTimeUsed, setExtraTimeUsed] = useState(false);
  const failBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setSecondsLeft(effectiveDuration);
    setRunning(true);
    setExtraTimeUsed(false);
  }, [turn.movie.id, effectiveDuration]);

  useEffect(() => {
    if (!running) return;
    if (secondsLeft <= 0) {
      sfx.playTimeUp();
      setRunning(false);
      failBtnRef.current?.focus();
      return;
    }
    const id = window.setTimeout(() => {
      if (secondsLeft <= 11 && secondsLeft > 1) {
        sfx.playCountdownTick(secondsLeft <= 6);
      }
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [running, secondsLeft]);

  const pointsValue = !extraTimeUsed && secondsLeft >= Math.round(effectiveDuration * 0.5) ? 4 : 3;

  return (
    <section
      className="cinema-card stack-md"
      style={{ maxInlineSize: '960px', marginInline: 'auto' }}
    >
      <div className="row-between">
        <span className="cat-badge cat-performance">🎭 {t.submodes[turn.submode].name}</span>
        <span className="text-gold" style={{ fontWeight: 800 }}>
          {t.challengePointsAvailable}: {pointsValue * turn.pointsMultiplier} pts
          {turn.pointsMultiplier === 2 ? ' (x2!)' : ''}
        </span>
      </div>

      <div className="challenge-split" style={{ alignItems: 'center' }}>
        <div className="stack-md">
          <p className="text-secondary">{t.submodes[turn.submode].instruction}</p>
          <ChallengeHelpStrip submode={turn.submode} lang={lang} />
          <div className="row-wrap">
            <button type="button" className="btn" onClick={() => setRunning((r) => !r)}>
              {running ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              {running ? t.timerPause : t.timerResume}
            </button>
            <button
              type="button"
              className="btn"
              disabled={extraTimeUsed}
              onClick={() => {
                setExtraTimeUsed(true);
                setSecondsLeft((s) => s + 15);
              }}
            >
              <Plus size={16} aria-hidden="true" />
              15s
            </button>
            <ReelSwapButton left={team.reelSwapsLeft} lang={lang} onSwap={onSwapReel} />
          </div>
        </div>

        <div className="stack-md" style={{ alignItems: 'center', textAlign: 'center' }}>
          <div
            className={`reel-timer ${secondsLeft <= 10 ? 'is-urgent' : ''}`}
            aria-live="off"
            aria-label={t.timerSecondsAria.replace('{seconds}', String(secondsLeft))}
          >
            {secondsLeft}
          </div>

          {secondsLeft === 0 && (
            <div
              role="status"
              style={{
                padding: '0.45rem 1.15rem',
                borderRadius: 'var(--radius-pill)',
                background: 'var(--accent-danger-soft)',
                border: '1px solid var(--accent-danger)',
                color: 'var(--accent-danger)',
                fontWeight: 800,
                letterSpacing: '0.08em',
              }}
            >
              ⏰ {t.challengeTimeUpBadge}
            </div>
          )}

          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            <button
              type="button"
              className="btn btn-success btn-xl"
              data-tv-autofocus="true"
              onClick={() => {
                sfx.playSuccessFanfare();
                onWin({
                  won: true,
                  winnerTeamId: team.id,
                  pointsAwarded: pointsValue,
                  awardedOscar: turn.category,
                  wasRebound: false,
                  wasFinaleWin: turn.isGrandFinale,
                  reason: 'guessed',
                });
              }}
            >
              <Check size={24} aria-hidden="true" />
              {t.challengeWinBtn}
            </button>

            <button
              ref={failBtnRef}
              type="button"
              className="btn btn-danger btn-lg"
              onClick={() => {
                sfx.playTimeUp();
                onFail();
              }}
            >
              <X size={20} aria-hidden="true" />
              {t.challengeFailBtn}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
