import { useEffect, useRef, useState } from 'react';
import { AlertTriangle, Check, Eye, EyeOff, Pause, Play, X } from 'lucide-react';
import { ActiveTurn, Language, Team, TurnOutcome } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { ReelSwapButton } from '../ReelSwapButton';
import { ChallengeHelpStrip } from '../ChallengeHelpStrip';
import { sfx } from '../../utils/soundEffects';

interface CensoredScriptChallengeProps {
  turn: ActiveTurn;
  team: Team;
  lang: Language;
  durationSec: number;
  onSwapReel: () => void;
  onWin: (outcome: TurnOutcome) => void;
  onFail: (reason?: 'taboo_fault' | 'timeout') => void;
}

export function CensoredScriptChallenge({
  turn,
  team,
  lang,
  durationSec,
  onSwapReel,
  onWin,
  onFail,
}: CensoredScriptChallengeProps) {
  const t = TRANSLATIONS[lang];
  const isOneWord = turn.submode === 'one_word';
  const effectiveDuration = turn.pointsMultiplier === 2 ? Math.max(25, Math.round(durationSec / 2)) : durationSec;
  const [secondsLeft, setSecondsLeft] = useState(effectiveDuration);
  const [running, setRunning] = useState(true);
  const [wordsUsed, setWordsUsed] = useState(1);
  const [showWatcherTaboo, setShowWatcherTaboo] = useState(false);
  const failBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setSecondsLeft(effectiveDuration);
    setRunning(true);
    setWordsUsed(1);
    setShowWatcherTaboo(false);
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
      if (secondsLeft <= 11 && secondsLeft > 1) sfx.playCountdownTick(secondsLeft <= 6);
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [running, secondsLeft]);

  const pointsValue = isOneWord ? Math.max(1, 6 - wordsUsed) : 4;
  const tabooWords = lang === 'ca' ? turn.movie.taboo.ca : turn.movie.taboo.es;

  return (
    <section
      className="cinema-card stack-md"
      style={{ maxInlineSize: '980px', marginInline: 'auto' }}
    >
      <div className="row-between">
        <span className="cat-badge cat-censored">✂️ {t.submodes[turn.submode].name}</span>
        <span className="text-gold" style={{ fontWeight: 800 }}>
          {t.challengePointsAvailable}: {pointsValue * turn.pointsMultiplier} pts
          {turn.pointsMultiplier === 2 ? ' (x2!)' : ''}
        </span>
      </div>

      <div className="challenge-split" style={{ alignItems: 'center' }}>
        <div className="stack-md">
          <p className="text-secondary">{t.submodes[turn.submode].instruction}</p>
          <ChallengeHelpStrip submode={turn.submode} lang={lang} />

          {isOneWord ? (
            <div className="envelope-card text-center">
              <span className="text-muted" style={{ fontWeight: 700 }}>
                {t.challengeOneWordCount}
              </span>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.4rem', color: 'var(--accent-gold)' }}>
                {wordsUsed} / 5
              </div>
              <button
                type="button"
                className="btn"
                disabled={wordsUsed >= 5}
                onClick={() => {
                  sfx.playCountdownTick();
                  setWordsUsed((w) => Math.min(5, w + 1));
                }}
              >
                {t.challengeOneWordAdd}
              </button>
            </div>
          ) : (
            <div className="stack-sm">
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => setShowWatcherTaboo((s) => !s)}
              >
                {showWatcherTaboo ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
                {showWatcherTaboo ? t.tabooRefereeHide : t.tabooRefereeShow}
              </button>

              {showWatcherTaboo && (
                <ul className="taboo-list">
                  {tabooWords.map((w) => (
                    <li key={w} className="taboo-item">
                      🚫 {w}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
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
            <button type="button" className="btn" onClick={() => setRunning((r) => !r)}>
              {running ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
              {running ? t.timerPause : t.timerResume}
            </button>

            <ReelSwapButton left={team.reelSwapsLeft} lang={lang} onSwap={onSwapReel} />
          </div>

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

            {!isOneWord && (
              <button
                type="button"
                className="btn btn-danger btn-lg"
                onClick={() => {
                  sfx.playTabooAlarm();
                  onFail('taboo_fault');
                }}
              >
                <AlertTriangle size={20} aria-hidden="true" />
                {t.challengeTabooFaultBtn}
              </button>
            )}

            <button
              ref={failBtnRef}
              type="button"
              className="btn btn-lg"
              onClick={() => {
                sfx.playTimeUp();
                onFail('timeout');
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
