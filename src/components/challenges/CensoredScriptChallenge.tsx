import { useEffect, useState } from 'react';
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
      className="cinema-card stack-lg text-center"
      style={{ maxInlineSize: '780px', marginInline: 'auto' }}
    >
      <div className="row-between">
        <span className="cat-badge cat-censored">✂️ {t.submodes[turn.submode].name}</span>
        <span className="text-gold" style={{ fontWeight: 800 }}>
          {t.challengePointsAvailable}: {pointsValue * turn.pointsMultiplier} pts
          {turn.pointsMultiplier === 2 ? ' (x2!)' : ''}
        </span>
      </div>

      <p className="text-secondary">{t.submodes[turn.submode].instruction}</p>

      <div style={{ textAlign: 'start' }}>
        <ChallengeHelpStrip submode={turn.submode} lang={lang} />
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 'var(--space-4)' }}>
        <div className={`reel-timer ${secondsLeft <= 10 ? 'is-urgent' : ''}`} aria-live="off">
          {secondsLeft}
        </div>

        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <button type="button" className="btn" onClick={() => setRunning((r) => !r)}>
            {running ? <Pause size={16} aria-hidden="true" /> : <Play size={16} aria-hidden="true" />}
            {running ? 'Pausa' : lang === 'ca' ? 'Reprendre' : 'Reanudar'}
          </button>

          <ReelSwapButton left={team.reelSwapsLeft} lang={lang} onSwap={onSwapReel} />
        </div>
      </div>

      {isOneWord ? (
        <div className="envelope-card" style={{ maxInlineSize: '460px', marginInline: 'auto', inlineSize: '100%' }}>
          <span className="text-muted" style={{ fontWeight: 700 }}>
            {t.challengeOneWordCount}
          </span>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.6rem', color: 'var(--accent-gold)' }}>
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
        <div className="stack-sm" style={{ maxInlineSize: '500px', marginInline: 'auto', inlineSize: '100%' }}>
          <button
            type="button"
            className="btn btn-ghost"
            onClick={() => setShowWatcherTaboo((s) => !s)}
          >
            {showWatcherTaboo ? <EyeOff size={16} aria-hidden="true" /> : <Eye size={16} aria-hidden="true" />}
            {showWatcherTaboo
              ? lang === 'ca'
                ? 'Amagar paraules Tabú (àrbitre)'
                : 'Ocultar palabras Tabú (árbitro)'
              : lang === 'ca'
                ? 'Mostrar les 5 paraules Tabú per a l’àrbitre'
                : 'Mostrar las 5 palabras Tabú para el árbitro'}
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

      <div
        className="row-wrap"
        style={{
          justifyContent: 'center',
          paddingBlockStart: 'var(--space-4)',
          borderBlockStart: '1px solid var(--border-subtle)',
        }}
      >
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
    </section>
  );
}
