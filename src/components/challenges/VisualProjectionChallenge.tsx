import { useCallback, useEffect, useState } from 'react';
import { Bell, Check, Eye, Film, Lock, X } from 'lucide-react';
import { ActiveTurn, DisplayMode, Language, MovieEntry, Team, TMDBMediaBundle, TurnOutcome } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { fetchMovieMedia } from '../../services/tmdbService';
import { getLocalizedTitle, isTitleMatch } from '../../utils/fuzzyMovieSearch';
import { MovieAutocomplete } from '../MovieAutocomplete';
import { TvMultipleChoicePad } from '../TvMultipleChoicePad';
import { ReelSwapButton } from '../ReelSwapButton';
import { ChallengeHelpStrip } from '../ChallengeHelpStrip';
import { sfx } from '../../utils/soundEffects';

interface VisualProjectionChallengeProps {
  turn: ActiveTurn;
  team: Team;
  lang: Language;
  displayMode: DisplayMode;
  onSwapReel: () => void;
  onWin: (outcome: TurnOutcome) => void;
  onFail: (eliminatedIds?: string[]) => void;
}

const STEP_SECONDS = 6;

const GENRE_PALETTES: Record<string, [string, string, string]> = {
  animation: ['#1D4E89', '#F79256', '🎨'],
  scifi: ['#0F2C59', '#38BDF8', '🛸'],
  adventure: ['#2D4739', '#E6B949', '🧭'],
  comedy: ['#7A2E1D', '#F4A261', '🎭'],
  drama: ['#3B1F2B', '#D4AF37', '🎞️'],
  action: ['#59111B', '#F97316', '💥'],
  thriller: ['#161A26', '#E04F5F', '🔦'],
  fantasy: ['#1E3A5F', '#F2C94C', '✨'],
  musical: ['#5A1838', '#F2B705', '🎵'],
  romance: ['#6B1D36', '#F4978E', '🌹'],
};

function censorTitlePattern(title: string): string {
  return title
    .split(' ')
    .map((word) => word.replace(/[A-Za-zÀ-ÿ0-9]/g, '▪'))
    .join('   ');
}

export function VisualProjectionChallenge({
  turn,
  team,
  lang,
  displayMode,
  onSwapReel,
  onWin,
  onFail,
}: VisualProjectionChallengeProps) {
  const t = TRANSLATIONS[lang];
  const isCa = lang === 'ca';
  const isPoster = turn.submode === 'poster_blur';
  const [media, setMedia] = useState<TMDBMediaBundle | null>(null);
  const [loading, setLoading] = useState(true);
  const [inputMode, setInputMode] = useState<'choices' | 'search'>(
    displayMode === 'tv' ? 'choices' : 'search'
  );
  const [usedChoices, setUsedChoices] = useState<boolean>(displayMode === 'tv');
  const [eliminatedIds, setEliminatedIds] = useState<string[]>([]);

  // Step 1..5 (points = 6 - step)
  const [step, setStep] = useState(1);
  const [stepSecondsLeft, setStepSecondsLeft] = useState(STEP_SECONDS);
  const [activeFrameIdx, setActiveFrameIdx] = useState(0);
  const [buzzed, setBuzzed] = useState(false);
  const [wrongMsg, setWrongMsg] = useState(false);
  const [couchReveal, setCouchReveal] = useState(false);
  const [tries, setTries] = useState<string[]>([]);

  useEffect(() => {
    let mounted = true;
    setLoading(true);
    setStep(1);
    setStepSecondsLeft(STEP_SECONDS);
    setActiveFrameIdx(0);
    setBuzzed(false);
    setWrongMsg(false);
    setCouchReveal(false);
    setTries([]);
    setEliminatedIds([]);
    setInputMode(displayMode === 'tv' ? 'choices' : 'search');
    setUsedChoices(displayMode === 'tv');
    fetchMovieMedia(turn.movie).then((bundle) => {
      if (mounted) {
        setMedia(bundle);
        setLoading(false);
      }
    });
    return () => {
      mounted = false;
    };
  }, [turn.movie]);

  const triggerBuzz = useCallback(() => {
    sfx.playBuzzer();
    setBuzzed(true);
    setWrongMsg(false);
  }, []);

  // Visible 1-second tick for Poster Blur progressive sharpening (steps 1 -> 5)
  useEffect(() => {
    if (!isPoster || loading || buzzed || couchReveal || step >= 5) return;
    if (stepSecondsLeft <= 0) {
      sfx.playCountdownTick();
      const nextStep = Math.min(5, step + 1);
      setStep(nextStep);
      setStepSecondsLeft(STEP_SECONDS);
      // At the sharpest level (Step 5 / 1 pt), auto-unlock answer panel for final try
      if (nextStep === 5) {
        setBuzzed(true);
      }
      return;
    }
    const id = window.setTimeout(() => {
      setStepSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearTimeout(id);
  }, [isPoster, loading, buzzed, couchReveal, step, stepSecondsLeft]);

  // PC Keyboard Shortcut: Spacebar triggers Buzzer when sharpening & no modal/input is focused
  useEffect(() => {
    if (!isPoster || buzzed || couchReveal || loading) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.code !== 'Space') return;
      if (document.querySelector('dialog[open]')) return;
      const tag = (document.activeElement?.tagName ?? '').toUpperCase();
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || tag === 'BUTTON') return;
      e.preventDefault();
      triggerBuzz();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isPoster, buzzed, couchReveal, loading, triggerBuzz]);

  const isCappedToThree = inputMode === 'choices' || usedChoices;
  const rawPoints = Math.max(1, 6 - step);
  const pointsValue = isCappedToThree ? Math.min(3, rawPoints) : rawPoints;
  const primaryGenre = turn.movie.genres[0] ?? 'drama';
  const [bgA, bgB, genreIcon] = GENRE_PALETTES[primaryGenre] ?? ['#1c1824', '#e6b949', '🎬'];
  const blurPx = [32, 22, 14, 7, 1.5][step - 1] ?? 1.5;

  const storyboardFrames = [
    {
      label: `${t.challengeStoryboardFrame} 1`,
      text: `${t.decades[turn.movie.decade]} · ${turn.movie.genres.map((g) => t.genres[g]).join(' / ')} · ${turn.movie.runtimeMin} min`,
      icon: genreIcon,
    },
    {
      label: `${t.challengeStoryboardFrame} 2`,
      text: isCa ? turn.movie.censoredSynopsis.ca : turn.movie.censoredSynopsis.es,
      icon: '📜',
    },
    {
      label: `${t.challengeStoryboardFrame} 3`,
      text: isCa ? turn.movie.iconicHint.ca : turn.movie.iconicHint.es,
      icon: '🔎',
    },
    {
      label: `${t.challengeStoryboardFrame} 4`,
      text: `${t.resolutionDirector}: ${turn.movie.director} (${turn.movie.year})`,
      icon: '🎬',
    },
    {
      label: `${t.challengeStoryboardFrame} 5`,
      text: `${t.resolutionCast}: ${turn.movie.cast.map((c) => c.name).join(' · ')}`,
      icon: '🌟',
    },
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
      if (step < 5) {
        const next = step + 1;
        setStep(next);
        setActiveFrameIdx(next - 1);
        setStepSecondsLeft(STEP_SECONDS);
        // In Poster Blur, failing a guess unfreezes sharpening to the next sharper notch (unless now at step 5)
        if (isPoster) {
          setBuzzed(next === 5);
        }
      } else {
        onFail(nextEliminated);
      }
    }
  };

  const hasRealBackdrops = media?.source === 'tmdb' && media.backdrops.length > 0;
  const hasRealPoster = media?.source === 'tmdb' && Boolean(media.posterUrl);
  const posterLockedForBuzz = isPoster && !buzzed && !couchReveal;

  return (
    <section className="cinema-card stack-md">
      <div className="row-between">
        <span className="cat-badge cat-visual">📽️ {t.submodes[turn.submode].name}</span>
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
        {/* Visual Stage */}
        <div className="stack-md">
          {loading ? (
            <div className="projection-frame" aria-busy="true">
              <span className="text-gold">🎞️ ...</span>
            </div>
          ) : isPoster ? (
            <div className="stack-sm">
              {/* 5-step sharpness & points bar */}
              <div className="blur-meter" aria-label={t.blurMeterAria}>
                {[1, 2, 3, 4, 5].map((lvl) => {
                  const pts = isCappedToThree ? Math.min(3, 6 - lvl) : 6 - lvl;
                  const stateCls =
                    lvl === step ? 'is-current' : lvl < step ? 'is-passed' : '';
                  return (
                    <div key={lvl} className={`blur-meter-step ${stateCls}`}>
                      #{lvl} · {pts} pt{pts > 1 ? 's' : ''}
                    </div>
                  );
                })}
              </div>

              {!buzzed && step < 5 && (
                <div className="stack-sm" style={{ gap: '0.25rem' }}>
                  <div className="row-between text-muted" style={{ fontSize: '0.82rem' }}>
                    <span>
                      🔍 {isCa ? `Enfocant al nivell #${step + 1} en ${stepSecondsLeft}s...` : `Enfocando al nivel #${step + 1} en ${stepSecondsLeft}s...`}
                    </span>
                    <span className="text-gold">{pointsValue} pts</span>
                  </div>
                  <div className="blur-countdown-track" aria-hidden="true">
                    <div
                      className="blur-countdown-fill"
                      style={{ inlineSize: `${(stepSecondsLeft / STEP_SECONDS) * 100}%` }}
                    />
                  </div>
                </div>
              )}

              <div className="poster-stage">
                {hasRealPoster ? (
                  <>
                    <img
                      src={media!.posterUrl!}
                      alt={t.posterMysteryAlt}
                      style={{ filter: `blur(${blurPx}px)` }}
                    />
                    {media!.posterHasTitleText && step < 5 && <div className="poster-title-mask" />}
                  </>
                ) : (
                  /* Art-Déco Procedural Mystery Poster (100% Offline Playable!) */
                  <div
                    style={{
                      inlineSize: '100%',
                      blockSize: '100%',
                      padding: 'var(--space-5)',
                      display: 'flex',
                      flexDirection: 'column',
                      justifyContent: 'space-between',
                      background: `linear-gradient(155deg, ${bgA} 0%, #100E16 70%, ${bgB}33 100%)`,
                      border: `4px solid ${bgB}`,
                      textAlign: 'center',
                    }}
                  >
                    <small style={{ letterSpacing: '0.16em', textTransform: 'uppercase', color: bgB }}>
                      ★ {t.challengeFallbackPosterTag} ★
                    </small>
                    <div className="stack-sm" style={{ alignItems: 'center' }}>
                      <div style={{ fontSize: '4.2rem', filter: `blur(${Math.max(0, 10 - step * 2)}px)` }}>
                        {genreIcon}
                      </div>
                      <div
                        style={{
                          fontFamily: 'var(--font-display)',
                          fontSize: '1.6rem',
                          color: '#F6F0E2',
                          letterSpacing: '0.14em',
                        }}
                      >
                        {censorTitlePattern(getLocalizedTitle(turn.movie, lang))}
                      </div>
                      <p style={{ color: '#E6D8B8', fontSize: '0.92rem' }}>
                        {step >= 2 && (isCa ? turn.movie.iconicHint.ca : turn.movie.iconicHint.es)}
                      </p>
                      {step >= 4 && (
                        <p style={{ color: bgB, fontWeight: 700, fontSize: '0.88rem' }}>
                          {turn.movie.director} · {turn.movie.year}
                        </p>
                      )}
                    </div>
                    <small style={{ color: '#D0C6B2' }}>
                      {turn.movie.genres.map((g) => t.genres[g]).join(' · ')} · {turn.movie.runtimeMin} min
                    </small>
                  </div>
                )}
              </div>
            </div>
          ) : (
            /* Framed 5-Frame Progressive Viewer */
            <div className="stack-sm">
              <div className="projection-frame">
                {hasRealBackdrops ? (
                  <img
                    src={media!.backdrops[Math.min(activeFrameIdx, media!.backdrops.length - 1)]}
                    alt={t.frameAlt.replace('{n}', String(activeFrameIdx + 1))}
                  />
                ) : (
                  <div
                    className="stack-md"
                    style={{
                      padding: 'var(--space-6)',
                      textAlign: 'center',
                      inlineSize: '100%',
                      blockSize: '100%',
                      justifyContent: 'center',
                      background: `radial-gradient(circle at top, ${bgA}, #0B0B0F 80%)`,
                    }}
                  >
                    <div style={{ fontSize: '3rem' }}>{storyboardFrames[activeFrameIdx].icon}</div>
                    <strong className="text-gold" style={{ letterSpacing: '0.1em', textTransform: 'uppercase' }}>
                      {storyboardFrames[activeFrameIdx].label}
                    </strong>
                    <p style={{ fontSize: '1.15rem', maxInlineSize: '52ch', marginInline: 'auto' }}>
                      {storyboardFrames[activeFrameIdx].text}
                    </p>
                  </div>
                )}
              </div>

              <div className="row-wrap" style={{ justifyContent: 'center' }}>
                {[0, 1, 2, 3, 4].map((idx) => {
                  const unlocked = idx < step;
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`btn ${activeFrameIdx === idx ? 'btn-gold' : ''}`}
                      disabled={!unlocked}
                      onClick={() => setActiveFrameIdx(idx)}
                    >
                      <Film size={15} aria-hidden="true" />#{idx + 1}
                    </button>
                  );
                })}
                {step < 5 && (
                  <button
                    type="button"
                    className="btn"
                    onClick={() => {
                      const next = step + 1;
                      setStep(next);
                      setActiveFrameIdx(next - 1);
                      sfx.playCountdownTick();
                    }}
                  >
                    {t.challengeNextClueBtn}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Answer & Buzzer / Couch-Play Panel */}
        <div className="stack-md">
          <p className="text-secondary">{t.submodes[turn.submode].instruction}</p>

          {posterLockedForBuzz ? (
            /* Phase 1 of Poster Blur: Wait & Hit Buzzer to freeze score and unlock answer */
            <div
              className="cinema-card cinema-card-gold stack-md text-center"
              style={{ background: 'var(--bg-elevated)' }}
            >
              <div className="row-wrap" style={{ justifyContent: 'center', color: 'var(--accent-gold)' }}>
                <Lock size={18} aria-hidden="true" />
                <strong>
                  {isCa
                    ? `Enfocant automàticament · Valor actual: ${pointsValue} pts`
                    : `Enfocando automáticamente · Valor actual: ${pointsValue} pts`}
                </strong>
              </div>
              <p className="text-secondary" style={{ fontSize: '0.92rem' }}>
                {isCa
                  ? 'Quan reconeguis la pel·lícula, prem el BRUNZIDOR (o la tecla ESPAI) per congelar el desenfocament i desbloquejar la resposta!'
                  : 'Cuando reconozcas la película, pulsa el TIMBRE (o la tecla ESPACIO) para congelar el desenfoque y desbloquear la respuesta.'}
              </p>
              <button
                type="button"
                className="btn btn-primary btn-xl"
                data-tv-autofocus="true"
                onClick={triggerBuzz}
              >
                <Bell size={24} aria-hidden="true" />
                {t.challengeBuzzerBtn} ({pointsValue} pts)
              </button>
              {step < 5 && (
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => {
                    sfx.playCountdownTick();
                    const next = Math.min(5, step + 1);
                    setStep(next);
                    setStepSecondsLeft(STEP_SECONDS);
                    if (next === 5) setBuzzed(true);
                  }}
                >
                  ⏩ {isCa ? 'Enfocar ara mateix el següent nivell (-1 pt)' : 'Enfocar ahora el siguiente nivel (-1 pt)'}
                </button>
              )}
            </div>
          ) : (
            /* Phase 2 (Buzzed in Poster Blur) OR Framed Mode: Answer Unlocked */
            <div className="stack-md">
              {isPoster && (
                <div
                  className="row-between"
                  style={{
                    padding: '0.65rem 0.9rem',
                    borderRadius: 'var(--radius-md)',
                    background: 'var(--accent-emerald-soft)',
                    border: '1px solid var(--accent-emerald)',
                  }}
                >
                  <strong style={{ color: 'var(--accent-emerald)' }}>
                    🔔 {isCa ? `Punts congelats a ${pointsValue} pts! Respon ara:` : `¡Puntos congelados en ${pointsValue} pts! Responde ahora:`}
                  </strong>
                  {step < 5 && (
                    <button
                      type="button"
                      className="btn"
                      style={{ padding: '0.35rem 0.7rem', fontSize: '0.82rem' }}
                      onClick={() => {
                        setBuzzed(false);
                        setStep((s) => Math.min(5, s + 1));
                        setStepSecondsLeft(STEP_SECONDS);
                      }}
                    >
                      {t.challengeResumeBlurBtn}
                    </button>
                  )}
                </div>
              )}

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
                  autoFocusFirst={displayMode === 'tv' && (!isPoster || buzzed)}
                  onSelectMovie={(m) => handleGuess(getLocalizedTitle(m, lang), m)}
                />
              ) : (
                <MovieAutocomplete
                  lang={lang}
                  onSubmitGuess={handleGuess}
                  disabled={couchReveal}
                  autoFocus={displayMode !== 'tv' && isPoster && buzzed}
                />
              )}
            </div>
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

          {/* TV Couch-Friendly Oral Answer Check & Pass */}
          {!couchReveal ? (
            <div className="row-wrap" style={{ justifyContent: 'space-between' }}>
              <button
                type="button"
                className="btn"
                style={{ flex: '1 1 200px' }}
                onClick={() => {
                  setBuzzed(true);
                  setCouchReveal(true);
                }}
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
