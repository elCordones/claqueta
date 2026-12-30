import { useEffect, useState } from 'react';
import { Check, Eye, Sparkles, X } from 'lucide-react';
import { ActiveTurn, DisplayMode, Language, MovieEntry, Team, TurnOutcome } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { getLocalizedTitle, isTitleMatch } from '../../utils/fuzzyMovieSearch';
import { MovieAutocomplete } from '../MovieAutocomplete';
import { TvMultipleChoicePad } from '../TvMultipleChoicePad';
import { ReelSwapButton } from '../ReelSwapButton';
import { ChallengeHelpStrip } from '../ChallengeHelpStrip';
import { sfx } from '../../utils/soundEffects';

interface CastActorleChallengeProps {
  turn: ActiveTurn;
  team: Team;
  lang: Language;
  displayMode: DisplayMode;
  onSwapReel: () => void;
  onWin: (outcome: TurnOutcome) => void;
  onFail: (eliminatedIds?: string[]) => void;
}

interface GuessFeedback {
  text: string;
  yearHint?: 'older' | 'newer' | 'exact';
  sharedGenres: string[];
  sameDirector: boolean;
}

function maskFilmTitle(title: string): string {
  return title.replace(/[A-Za-zÀ-ÿ0-9]/g, '█');
}

export function CastActorleChallenge({
  turn,
  team,
  lang,
  displayMode,
  onSwapReel,
  onWin,
  onFail,
}: CastActorleChallengeProps) {
  const t = TRANSLATIONS[lang];
  const [step, setStep] = useState(1); // 1..5
  const [guesses, setGuesses] = useState<GuessFeedback[]>([]);
  const [eliminatedIds, setEliminatedIds] = useState<string[]>([]);
  const [inputMode, setInputMode] = useState<'choices' | 'search'>(
    displayMode === 'tv' ? 'choices' : 'search'
  );
  const [usedChoices, setUsedChoices] = useState<boolean>(displayMode === 'tv');
  const [couchReveal, setCouchReveal] = useState(false);

  useEffect(() => {
    setStep(1);
    setGuesses([]);
    setEliminatedIds([]);
    setInputMode(displayMode === 'tv' ? 'choices' : 'search');
    setUsedChoices(displayMode === 'tv');
    setCouchReveal(false);
  }, [turn.movie.id, displayMode]);

  const isCappedToThree = inputMode === 'choices' || usedChoices;
  const rawPoints = Math.max(1, 6 - step);
  const pointsValue = isCappedToThree ? Math.min(3, rawPoints) : rawPoints;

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
      return;
    }

    sfx.playTabooAlarm();
    const feedback: GuessFeedback = {
      text: guessText,
      yearHint: selectedMovie
        ? selectedMovie.year === turn.movie.year
          ? 'exact'
          : selectedMovie.year > turn.movie.year
            ? 'older'
            : 'newer'
        : undefined,
      sharedGenres: selectedMovie
        ? selectedMovie.genres
            .filter((g) => turn.movie.genres.includes(g))
            .map((g) => t.genres[g])
        : [],
      sameDirector: selectedMovie ? selectedMovie.director === turn.movie.director : false,
    };

    setGuesses((prev) => [...prev, feedback]);
    const nextEliminated =
      selectedMovie && !eliminatedIds.includes(selectedMovie.id)
        ? [...eliminatedIds, selectedMovie.id]
        : eliminatedIds;
    if (selectedMovie) {
      setEliminatedIds(nextEliminated);
    }
    if (step < 5) {
      setStep((s) => s + 1);
    } else {
      onFail(nextEliminated);
    }
  };

  return (
    <section className="cinema-card stack-md">
      <div className="row-between">
        <span className="cat-badge cat-cast">🌟 {t.submodes[turn.submode].name}</span>
        <div className="row-wrap">
          <span className="text-gold" style={{ fontWeight: 800 }}>
            {t.challengePointsAvailable}: {pointsValue * turn.pointsMultiplier} pts
            {turn.pointsMultiplier === 2 ? ' (x2!)' : ''}
          </span>
          <ReelSwapButton left={team.reelSwapsLeft} lang={lang} onSwap={onSwapReel} />
        </div>
      </div>

      <ChallengeHelpStrip submode={turn.submode} lang={lang} />

      <p className="text-secondary">{t.challengeCastPrompt}</p>

      <div className="challenge-split">
        {/* Actorle Filmography Cards */}
        <div className="stack-sm">
          <div className="row-wrap" style={{ fontSize: '0.88rem' }}>
            <span className="toggle-pill" style={{ cursor: 'default' }}>
              📅 {step >= 4 ? turn.movie.year : t.decades[turn.movie.decade]}
            </span>
            <span className="toggle-pill" style={{ cursor: 'default' }}>
              🎭 {turn.movie.genres.map((g) => t.genres[g]).join(' · ')}
            </span>
            {step >= 4 && (
              <span className="toggle-pill" style={{ cursor: 'default', borderColor: 'var(--accent-gold)' }}>
                🎬 {turn.movie.director}
              </span>
            )}
          </div>

          {turn.movie.cast.map((actor, idx) => {
            // Actor 0 visible from step 1; Actor 1 from step 2; Actor 2 from step 3
            const actorVisible = step >= idx + 1;
            // Filmography uncensors 1 step after actor appears (or at step 4 for Actor 2)
            const filmographyUncensored = step >= idx + 2;

            return (
              <article
                key={actor.name}
                className={`envelope-card ${actorVisible ? '' : 'is-locked'}`}
              >
                <div className="row-between">
                  <strong style={{ color: actorVisible ? 'var(--accent-gold)' : 'var(--text-muted)' }}>
                    ⭐ {actorVisible ? actor.name : t.challengeCastLockedActor.replace('{n}', String(idx + 1))}
                  </strong>
                </div>

                {actorVisible && (
                  <ul style={{ margin: 0, paddingInlineStart: '1.1rem', display: 'grid', gap: '0.3rem' }}>
                    {actor.knownFor.map((kf, kfIdx) => {
                      const kTitle = lang === 'ca' ? kf.titleCa : kf.titleEs;
                      return (
                        <li key={kfIdx} style={{ fontSize: '0.92rem' }}>
                          {filmographyUncensored ? (
                            <span>
                              {kTitle} <small className="text-muted">({kf.year})</small>
                            </span>
                          ) : (
                            <span>
                              <span className="censored-block">{maskFilmTitle(kTitle)}</span>{' '}
                              <small className="text-gold">({kf.year})</small>
                            </span>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                )}
              </article>
            );
          })}

          {step >= 5 && (
            <div className="envelope-card" style={{ borderColor: 'var(--accent-gold)' }}>
              <strong>💡 {t.secretMobileHintLabel}:</strong>
              <p className="text-secondary">
                {lang === 'ca' ? turn.movie.iconicHint.ca : turn.movie.iconicHint.es}
              </p>
            </div>
          )}

          {step < 5 && (
            <button
              type="button"
              className="btn"
              data-tv-autofocus="true"
              onClick={() => {
                sfx.playCountdownTick();
                setStep((s) => Math.min(5, s + 1));
              }}
            >
              <Sparkles size={16} aria-hidden="true" />
              {t.challengeNextClueBtn}
            </button>
          )}
        </div>

        {/* Guess + Attribute Comparison Feedback */}
        <div className="stack-md">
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

          {guesses.length > 0 && (
            <div className="stack-sm">
              {guesses.map((g, idx) => (
                <div key={idx} className="envelope-card" style={{ padding: 'var(--space-3)' }}>
                  <strong>✕ {g.text}</strong>
                  <div className="pill-group" style={{ fontSize: '0.8rem' }}>
                    {g.yearHint && (
                      <span
                        className="toggle-pill"
                        style={{
                          cursor: 'default',
                          background: g.yearHint === 'exact' ? 'var(--accent-emerald-soft)' : 'var(--accent-gold-soft)',
                        }}
                      >
                        📅{' '}
                        {g.yearHint === 'exact'
                          ? t.challengeCastYearExact
                          : g.yearHint === 'older'
                            ? t.challengeCastYearOlder
                            : t.challengeCastYearNewer}
                      </span>
                    )}
                    {g.sharedGenres.length > 0 && (
                      <span
                        className="toggle-pill"
                        style={{ cursor: 'default', background: 'var(--accent-emerald-soft)' }}
                      >
                        🟩 {t.challengeCastGenreMatch}: {g.sharedGenres.join(', ')}
                      </span>
                    )}
                    {g.sameDirector && (
                      <span
                        className="toggle-pill"
                        style={{ cursor: 'default', background: 'var(--accent-emerald-soft)' }}
                      >
                        🎬 {t.challengeCastDirectorMatch}
                      </span>
                    )}
                  </div>
                </div>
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
