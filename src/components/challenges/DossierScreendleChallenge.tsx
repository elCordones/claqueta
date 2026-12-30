import { useEffect, useState } from 'react';
import { Check, Eye, Lock, LockOpen, X } from 'lucide-react';
import { ActiveTurn, DisplayMode, Language, MovieEntry, Team, TurnOutcome } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { getLocalizedTitle, isTitleMatch } from '../../utils/fuzzyMovieSearch';
import { MovieAutocomplete } from '../MovieAutocomplete';
import { TvMultipleChoicePad } from '../TvMultipleChoicePad';
import { ReelSwapButton } from '../ReelSwapButton';
import { ChallengeHelpStrip } from '../ChallengeHelpStrip';
import { sfx } from '../../utils/soundEffects';

interface DossierScreendleChallengeProps {
  turn: ActiveTurn;
  team: Team;
  lang: Language;
  displayMode: DisplayMode;
  onSwapReel: () => void;
  onWin: (outcome: TurnOutcome) => void;
  onFail: (eliminatedIds?: string[]) => void;
}

export function DossierScreendleChallenge({
  turn,
  team,
  lang,
  displayMode,
  onSwapReel,
  onWin,
  onFail,
}: DossierScreendleChallengeProps) {
  const t = TRANSLATIONS[lang];
  const [openedCount, setOpenedCount] = useState(1);
  const [tries, setTries] = useState<string[]>([]);
  const [eliminatedIds, setEliminatedIds] = useState<string[]>([]);
  const [inputMode, setInputMode] = useState<'choices' | 'search'>(
    displayMode === 'tv' ? 'choices' : 'search'
  );
  const [usedChoices, setUsedChoices] = useState<boolean>(displayMode === 'tv');
  const [wrongMsg, setWrongMsg] = useState(false);
  const [couchReveal, setCouchReveal] = useState(false);

  useEffect(() => {
    setOpenedCount(1);
    setTries([]);
    setEliminatedIds([]);
    setInputMode(displayMode === 'tv' ? 'choices' : 'search');
    setUsedChoices(displayMode === 'tv');
    setWrongMsg(false);
    setCouchReveal(false);
  }, [turn.movie.id, displayMode]);

  const isCappedToThree = inputMode === 'choices' || usedChoices;
  const rawPoints = Math.max(1, 6 - openedCount);
  const pointsValue = isCappedToThree ? Math.min(3, rawPoints) : rawPoints;

  const clueBodies = [
    `${turn.movie.year} (${t.decades[turn.movie.decade]}) · ${turn.movie.genres.map((g) => t.genres[g]).join(', ')} · ${turn.movie.runtimeMin} min`,
    lang === 'ca' ? turn.movie.censoredSynopsis.ca : turn.movie.censoredSynopsis.es,
    `${lang === 'ca' ? turn.movie.iconicHint.ca : turn.movie.iconicHint.es} — ${lang === 'ca' ? turn.movie.clueQuoteOrSoundtrack.ca : turn.movie.clueQuoteOrSoundtrack.es}`,
    turn.movie.director,
    turn.movie.cast.map((c) => c.name).join(' · '),
  ];

  const handleGuess = (guessText: string, selectedMovie?: MovieEntry) => {
    const matched = selectedMovie?.id === turn.movie.id || isTitleMatch(guessText, turn.movie);
    if (matched) {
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
    } else {
      sfx.playTabooAlarm();
      setWrongMsg(true);
      setTries((prev) => [...prev, guessText]);
      const nextEliminated =
        selectedMovie && !eliminatedIds.includes(selectedMovie.id)
          ? [...eliminatedIds, selectedMovie.id]
          : eliminatedIds;
      if (selectedMovie) {
        setEliminatedIds(nextEliminated);
      }
      if (openedCount < 5) {
        setOpenedCount((c) => c + 1);
      } else {
        onFail(nextEliminated);
      }
    }
  };

  return (
    <section className="cinema-card stack-md">
      <div className="row-between">
        <span className="cat-badge cat-dossier">🕵️ {t.submodes[turn.submode].name}</span>
        <div className="row-wrap">
          <span className="text-gold" style={{ fontWeight: 800 }}>
            {t.challengePointsAvailable}: {pointsValue * turn.pointsMultiplier} pts
            {turn.pointsMultiplier === 2 ? ' (x2!)' : ''}
          </span>
          <ReelSwapButton left={team.reelSwapsLeft} lang={lang} onSwap={onSwapReel} />
        </div>
      </div>

      <ChallengeHelpStrip submode={turn.submode} lang={lang} />

      <div className="challenge-split">
        <div className="stack-sm">
          {t.envelopes.map((label, idx) => {
            const isOpen = idx < openedCount;
            const envPts = isCappedToThree ? Math.min(3, 6 - (idx + 1)) : 6 - (idx + 1);
            return (
              <article key={label} className={`envelope-card ${isOpen ? '' : 'is-locked'}`}>
                <div className="row-between">
                  <strong style={{ display: 'inline-flex', alignItems: 'center', gap: '0.45rem', fontSize: '0.92rem' }}>
                    {isOpen ? <LockOpen size={16} className="text-gold" aria-hidden="true" /> : <Lock size={16} aria-hidden="true" />}
                    {label}
                  </strong>
                  <span className="row-wrap" style={{ gap: '0.4rem' }}>
                    {!isOpen && (
                      <span className="censored-block" style={{ fontSize: '0.75rem' }} aria-hidden="true">
                        ██████
                      </span>
                    )}
                    <small className="text-muted">{envPts} pts</small>
                  </span>
                </div>
                {isOpen && <p style={{ fontSize: '0.98rem' }}>{clueBodies[idx]}</p>}
              </article>
            );
          })}

          {openedCount < 5 && (
            <button
              type="button"
              className="btn"
              data-tv-autofocus="true"
              onClick={() => {
                sfx.playCountdownTick();
                setOpenedCount((c) => Math.min(5, c + 1));
              }}
            >
              📂 {t.challengeNextClueBtn}
            </button>
          )}
        </div>

        <div className="stack-md">
          <p className="text-secondary">{t.submodes[turn.submode].instruction}</p>

          <div className="pill-group" role="tablist">
            <button
              type="button"
              role="tab"
              aria-selected={inputMode === 'choices'}
              className={`btn ${inputMode === 'choices' ? 'btn-gold' : ''}`}
              style={{ padding: '0.4rem 0.85rem', fontSize: '0.84rem' }}
              onClick={() => {
                setInputMode('choices');
                setUsedChoices(true);
              }}
            >
              🎯 {t.inputModeChoices}
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={inputMode === 'search'}
              className={`btn ${inputMode === 'search' ? 'btn-gold' : ''}`}
              style={{ padding: '0.4rem 0.85rem', fontSize: '0.84rem' }}
              onClick={() => setInputMode('search')}
            >
              ⌨️ {t.inputModeSearch}
            </button>
          </div>

          {inputMode === 'choices' ? (
            <TvMultipleChoicePad
              targetMovie={turn.movie}
              lang={lang}
              seedSuffix={turn.choiceSeed ?? String(turn.turnNumber)}
              eliminatedIds={eliminatedIds}
              disabled={couchReveal}
              onSelectMovie={(m) => handleGuess(getLocalizedTitle(m, lang), m)}
            />
          ) : (
            <MovieAutocomplete lang={lang} onSubmitGuess={handleGuess} disabled={couchReveal} />
          )}

          {wrongMsg && (
            <p role="alert" style={{ color: 'var(--accent-danger)', fontWeight: 700, fontSize: '0.9rem' }}>
              ✕ {t.challengeWrongGuess}
            </p>
          )}

          {tries.length > 0 && (
            <div className="pill-group">
              {tries.map((tr, i) => (
                <span key={i} className="toggle-pill" style={{ cursor: 'default', opacity: 0.78 }}>
                  ✕ {tr}
                </span>
              ))}
            </div>
          )}

          {!couchReveal ? (
            <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
              <button
                type="button"
                className="btn"
                style={{ flex: '1 1 200px' }}
                onClick={() => setCouchReveal(true)}
              >
                <Eye size={17} aria-hidden="true" />
                {t.challengeCouchCheckBtn}
              </button>
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => {
                  sfx.playTimeUp();
                  onFail(eliminatedIds);
                }}
              >
                {t.challengeFailBtn}
              </button>
            </div>
          ) : (
            <div className="envelope-card stack-sm text-center">
              <small className="text-muted">{t.challengeCouchRevealTitle}</small>
              <strong style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--accent-gold)' }}>
                {getLocalizedTitle(turn.movie, lang)} ({turn.movie.year})
              </strong>
              <div className="row-wrap" style={{ justifyContent: 'center' }}>
                <button
                  type="button"
                  className="btn btn-success"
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
                  <Check size={17} aria-hidden="true" />
                  {t.challengeCouchYesBtn}
                </button>
                <button
                  type="button"
                  className="btn btn-danger"
                  onClick={() => {
                    sfx.playTimeUp();
                    onFail(eliminatedIds);
                  }}
                >
                  <X size={17} aria-hidden="true" />
                  {t.challengeCouchNoBtn}
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
