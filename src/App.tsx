import { lazy, Suspense, useEffect, useState } from 'react';
import {
  BookOpen,
  Maximize2,
  Minimize2,
  Monitor,
  Moon,
  Music,
  Printer,
  Settings,
  Shuffle,
  Sun,
  Tablet,
  Volume2,
  VolumeX,
  Home,
} from 'lucide-react';
import { DisplayMode, Language, SecretCardPayload, ThemeMode } from './types/game';
import { TRANSLATIONS } from './i18n/translations';
import { extractSecretFromHash } from './utils/secretQrCodec';
import { saveTmdbToken } from './services/tmdbService';
import { sfx } from './utils/soundEffects';
import { ambientMusic, AmbientVolumeLevel } from './utils/ambientMusic';
import { useWakeLock } from './hooks/useWakeLock';
import { useViewTransition } from './hooks/useViewTransition';
import { useGameEngine } from './hooks/useGameEngine';
import { detectInitialDisplayMode, useTvSpatialNav } from './hooks/useTvSpatialNav';
import { Footer } from './components/Footer';
import { SetupLobby } from './components/SetupLobby';
import { ScoreboardBar } from './components/ScoreboardBar';
import { BoardCompanionHub } from './components/BoardCompanionHub';
import { ClapperboardTurnIntro } from './components/ClapperboardTurnIntro';
import { PerformanceChallenge } from './components/challenges/PerformanceChallenge';
import { CensoredScriptChallenge } from './components/challenges/CensoredScriptChallenge';
import { VisualProjectionChallenge } from './components/challenges/VisualProjectionChallenge';
import { DossierScreendleChallenge } from './components/challenges/DossierScreendleChallenge';
import { CastActorleChallenge } from './components/challenges/CastActorleChallenge';
import { ReboundPanel } from './components/challenges/ReboundPanel';
import { TurnResolutionModal } from './components/TurnResolutionModal';
import { SecretCardReveal } from './components/SecretCardReveal';
import { SecretMobileCardView } from './components/SecretMobileCardView';

const GalaVictoryScreen = lazy(() =>
  import('./components/GalaVictoryScreen').then((m) => ({ default: m.GalaVictoryScreen }))
);
const SettingsModal = lazy(() =>
  import('./components/SettingsModal').then((m) => ({ default: m.SettingsModal }))
);
const RulesModal = lazy(() =>
  import('./components/RulesModal').then((m) => ({ default: m.RulesModal }))
);
const DirectorDeckModal = lazy(() =>
  import('./components/DirectorDeckModal').then((m) => ({ default: m.DirectorDeckModal }))
);
const PrintStudioModal = lazy(() =>
  import('./components/print/PrintStudioModal').then((m) => ({ default: m.PrintStudioModal }))
);

const LANG_KEY = 'accio_lang_v1';
const THEME_KEY = 'accio_theme_v1';
const DISPLAY_KEY = 'accio_display_v1';

export default function App() {
  // Check immediately if opened on a mobile phone by scanning a TV QR Secret Card
  const [mobileSecret, setMobileSecret] = useState<SecretCardPayload | null>(() =>
    typeof window !== 'undefined' ? extractSecretFromHash(window.location.hash) : null
  );

  const [lang, setLang] = useState<Language>(() => {
    try {
      return localStorage.getItem(LANG_KEY) === 'es' ? 'es' : 'ca';
    } catch {
      return 'ca';
    }
  });

  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      return localStorage.getItem(THEME_KEY) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [displayMode, setDisplayMode] = useState<DisplayMode>(() => {
    try {
      const saved = localStorage.getItem(DISPLAY_KEY);
      return detectInitialDisplayMode({ saved });
    } catch {
      return detectInitialDisplayMode();
    }
  });

  const [muted, setMuted] = useState<boolean>(() => sfx.isMuted());
  const [musicEnabled, setMusicEnabled] = useState<boolean>(() => ambientMusic.isEnabled());
  const [musicVolume, setMusicVolume] = useState<AmbientVolumeLevel>(() => ambientMusic.getVolumeLevel());
  const [isFullscreen, setIsFullscreen] = useState(false);

  const [settingsOpen, setSettingsOpen] = useState(false);
  const [rulesOpen, setRulesOpen] = useState(false);
  const [directorDeckOpen, setDirectorDeckOpen] = useState(false);
  const [printOpen, setPrintOpen] = useState(false);

  const runTransition = useViewTransition();
  const engine = useGameEngine();

  // Keep tablet/TV awake during active match
  useWakeLock(Boolean(engine.match && engine.match.phase !== 'victory'));

  // Enable Smart TV D-Pad spatial remote navigation & automatic primary CTA focus
  const tvPhaseKey = engine.match
    ? `${engine.match.phase}-${engine.match.turnNumber}-${engine.match.activeTurn?.movie.id ?? ''}`
    : 'lobby';
  useTvSpatialNav(displayMode === 'tv', tvPhaseKey);

  useEffect(() => {
    // 1-click private TMDB activation via #tmdb=<token> and TV shortcut via #tv / #mode=tv
    if (typeof window !== 'undefined') {
      const rawHash = window.location.hash;
      const lowerHash = rawHash.toLowerCase();
      if (rawHash.startsWith('#tmdb=')) {
        try {
          const token = decodeURIComponent(rawHash.slice(6)).trim();
          if (token) {
            saveTmdbToken(token);
          }
        } catch {
          // Ignore malformed percent-encoding in hash
        } finally {
          window.history.replaceState(null, '', window.location.pathname + window.location.search);
        }
      } else if (lowerHash === '#tv' || lowerHash === '#mode=tv') {
        setDisplayMode('tv');
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      } else if (lowerHash === '#tablet' || lowerHash === '#mode=tablet') {
        setDisplayMode('tablet');
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      }
    }
    const onHash = () => setMobileSecret(extractSecretFromHash(window.location.hash));
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title = `${TRANSLATIONS[lang].appName} — ${TRANSLATIONS[lang].appSubtitle}`;
    try {
      localStorage.setItem(LANG_KEY, lang);
    } catch {
      // Ignore
    }
  }, [lang]);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // Ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.dataset.display = displayMode;
    try {
      localStorage.setItem(DISPLAY_KEY, displayMode);
    } catch {
      // Ignore
    }
  }, [displayMode]);

  useEffect(() => {
    const onFsChange = () => setIsFullscreen(Boolean(document.fullscreenElement));
    document.addEventListener('fullscreenchange', onFsChange);
    return () => document.removeEventListener('fullscreenchange', onFsChange);
  }, []);

  // Sync global mute & quote_hum ducking with ambient music
  useEffect(() => {
    ambientMusic.setMuted(muted);
  }, [muted]);

  useEffect(() => {
    const isHumming = Boolean(
      engine.match &&
        engine.match.phase === 'playing' &&
        engine.match.activeTurn?.submode === 'quote_hum'
    );
    ambientMusic.setDucked(isHumming);
  }, [engine.match?.phase, engine.match?.activeTurn?.submode]);

  // Unlock Web Audio ambient music on first user gesture (skip on standalone mobile QR card)
  useEffect(() => {
    if (mobileSecret || !musicEnabled || muted) return;
    const onFirstGesture = () => {
      ambientMusic.unlock();
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
    window.addEventListener('pointerdown', onFirstGesture, { passive: true });
    window.addEventListener('keydown', onFirstGesture, { passive: true });
    return () => {
      window.removeEventListener('pointerdown', onFirstGesture);
      window.removeEventListener('keydown', onFirstGesture);
    };
  }, [mobileSecret, musicEnabled, muted]);

  // Standalone Mobile Secret Card Route (scanned from TV QR)
  if (mobileSecret) {
    return <SecretMobileCardView payload={mobileSecret} />;
  }

  const t = TRANSLATIONS[lang];
  const { match } = engine;
  const activeTeam = match ? match.teams[match.activeTeamIndex] : null;
  const activeTurn = match?.activeTurn ?? null;

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  };

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    sfx.setMuted(next);
    ambientMusic.setMuted(next);
  };

  const toggleMusic = () => {
    const next = !musicEnabled;
    setMusicEnabled(next);
    ambientMusic.setEnabled(next);
    if (next && !muted) {
      ambientMusic.unlock();
    }
  };

  const handleChangeMusicEnabled = (enabled: boolean) => {
    setMusicEnabled(enabled);
    ambientMusic.setEnabled(enabled);
    if (enabled && !muted) {
      ambientMusic.unlock();
    }
  };

  const handleChangeMusicVolume = (volume: AmbientVolumeLevel) => {
    setMusicVolume(volume);
    ambientMusic.setVolumeLevel(volume);
  };

  return (
    <div className="app-shell">
      <header className="cinema-header no-print">
        <div className="cinema-header-inner">
          <button
            type="button"
            className="brand-lockup"
            onClick={() => runTransition(() => engine.returnToLobby())}
            title={t.navHome}
          >
            <img src="./favicon.svg" alt="" className="brand-clapper" width={42} height={42} />
            <span>
              <span className="brand-title">{t.appName}</span>
              <span className="brand-subtitle">{t.appSubtitle}</span>
            </span>
          </button>

          <nav className="header-actions" aria-label={t.navMainAria}>
            <button
              type="button"
              className={`btn ${displayMode === 'tv' ? 'btn-gold' : 'btn-ghost'}`}
              aria-pressed={displayMode === 'tv'}
              title={t.navTvModeTitle}
              onClick={() => setDisplayMode(displayMode === 'tv' ? 'tablet' : 'tv')}
            >
              {displayMode === 'tv' ? (
                <Monitor size={16} aria-hidden="true" />
              ) : (
                <Tablet size={16} aria-hidden="true" />
              )}
              {displayMode === 'tv' ? t.navTvModeOn : t.navTvModeOff}
            </button>
            {match && (
              <button
                type="button"
                className="btn btn-ghost"
                onClick={() => runTransition(() => engine.returnToLobby())}
              >
                <Home size={16} aria-hidden="true" />
                {t.navHome}
              </button>
            )}

            <button type="button" className="btn btn-ghost" onClick={() => setDirectorDeckOpen(true)}>
              <Shuffle size={16} aria-hidden="true" />
              {t.navDirectorDeck}
            </button>

            <button type="button" className="btn btn-ghost nav-print-btn" onClick={() => setPrintOpen(true)}>
              <Printer size={16} aria-hidden="true" />
              {t.navPrint}
            </button>

            <button type="button" className="btn btn-ghost" onClick={() => setRulesOpen(true)}>
              <BookOpen size={16} aria-hidden="true" />
              {t.navRules}
            </button>

            <button
              type="button"
              className="btn"
              style={{ padding: '0.45rem 0.7rem' }}
              onClick={() => setLang(lang === 'ca' ? 'es' : 'ca')}
              title={t.navSwitchLangTitle}
            >
              {lang === 'ca' ? 'CA' : 'ES'}
            </button>

            <button
              type="button"
              className="btn btn-icon"
              aria-label={muted ? t.navUnmute : t.navMute}
              title={muted ? t.navUnmute : t.navMute}
              onClick={toggleMute}
            >
              {muted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
            </button>

            <button
              type="button"
              className={`btn btn-icon ${musicEnabled && !muted ? 'btn-gold' : 'btn-ghost'}`}
              aria-label={musicEnabled && !muted ? t.navMusicOn : t.navMusicOff}
              aria-pressed={musicEnabled && !muted}
              title={musicEnabled && !muted ? t.navMusicOn : t.navMusicOff}
              onClick={toggleMusic}
            >
              <Music size={18} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="btn btn-icon"
              aria-label={theme === 'dark' ? t.navThemeLight : t.navThemeDark}
              title={theme === 'dark' ? t.navThemeLight : t.navThemeDark}
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            >
              {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>

            <button
              type="button"
              className="btn btn-icon"
              aria-label={t.navFullscreen}
              title={t.navFullscreen}
              onClick={toggleFullscreen}
            >
              {isFullscreen ? <Minimize2 size={18} aria-hidden="true" /> : <Maximize2 size={18} aria-hidden="true" />}
            </button>

            <button
              type="button"
              className="btn btn-icon"
              aria-label={t.navSettings}
              title={t.navSettings}
              onClick={() => setSettingsOpen(true)}
            >
              <Settings size={18} aria-hidden="true" />
            </button>
          </nav>
        </div>
      </header>

      <main className="main-stage no-print">
        {!match ? (
          <SetupLobby
            lang={lang}
            displayMode={displayMode}
            savedMatch={engine.savedMatch}
            onStartMatch={(cfg, teams) => {
              setDisplayMode(cfg.displayMode);
              runTransition(() => engine.startMatch(cfg, teams));
            }}
            onResumeMatch={() => {
              if (engine.savedMatch) setDisplayMode(engine.savedMatch.config.displayMode);
              runTransition(() => engine.resumeSavedMatch());
            }}
            onDiscardMatch={engine.discardSavedMatch}
            onOpenSettings={() => setSettingsOpen(true)}
            onOpenRules={() => setRulesOpen(true)}
            onDisplayModeChange={setDisplayMode}
          />
        ) : (
          <div className="challenge-stage">
            {match.phase !== 'victory' && <ScoreboardBar match={match} lang={lang} />}

            {match.phase === 'board_select' && activeTeam && (
              <BoardCompanionHub
                team={activeTeam}
                enabledCategories={match.config.categories}
                lang={lang}
                onSelectCategory={(cat) => runTransition(() => engine.launchBoardCategory(cat))}
                onOpenDirectorDeck={() => setDirectorDeckOpen(true)}
              />
            )}

            {match.phase === 'turn_intro' && activeTurn && activeTeam && (
              <ClapperboardTurnIntro
                turn={activeTurn}
                team={activeTeam}
                lang={lang}
                onSelectSubmode={engine.changeSubmode}
                onToggleDouble={engine.toggleDoublePoints}
                onLaunch={() => runTransition(() => engine.beginTurn())}
              />
            )}

            {match.phase === 'secret_reveal' && activeTurn && activeTeam && (
              <SecretCardReveal
                turn={activeTurn}
                team={activeTeam}
                lang={lang}
                displayMode={displayMode}
                turnSeconds={match.config.turnSeconds}
                onSwapReel={engine.swapMovieReel}
                onStartPlaying={() => runTransition(() => engine.startPlayingAfterSecret())}
              />
            )}

            {match.phase === 'playing' && activeTurn && activeTeam && (
              <>
                {activeTurn.category === 'performance' && (
                  <PerformanceChallenge
                    turn={activeTurn}
                    team={activeTeam}
                    lang={lang}
                    durationSec={match.config.turnSeconds}
                    onSwapReel={engine.swapMovieReel}
                    onWin={(outcome) => runTransition(() => engine.finishTurn(outcome))}
                    onFail={() => runTransition(() => engine.enterRebound())}
                  />
                )}

                {activeTurn.category === 'censored' && (
                  <CensoredScriptChallenge
                    turn={activeTurn}
                    team={activeTeam}
                    lang={lang}
                    durationSec={match.config.turnSeconds}
                    onSwapReel={engine.swapMovieReel}
                    onWin={(outcome) => runTransition(() => engine.finishTurn(outcome))}
                    onFail={(reason) => {
                      if (reason === 'taboo_fault' && !match.config.enableRebound) {
                        runTransition(() =>
                          engine.finishTurn({
                            won: false,
                            winnerTeamId: null,
                            pointsAwarded: 0,
                            awardedOscar: null,
                            wasRebound: false,
                            reason: 'taboo_fault',
                          })
                        );
                      } else {
                        runTransition(() => engine.enterRebound());
                      }
                    }}
                  />
                )}

                {activeTurn.category === 'visual' && (
                  <VisualProjectionChallenge
                    turn={activeTurn}
                    team={activeTeam}
                    lang={lang}
                    displayMode={displayMode}
                    onSwapReel={engine.swapMovieReel}
                    onWin={(outcome) => runTransition(() => engine.finishTurn(outcome))}
                    onFail={(elim) => runTransition(() => engine.enterRebound(elim))}
                  />
                )}

                {activeTurn.category === 'dossier' && (
                  <DossierScreendleChallenge
                    turn={activeTurn}
                    team={activeTeam}
                    lang={lang}
                    displayMode={displayMode}
                    onSwapReel={engine.swapMovieReel}
                    onWin={(outcome) => runTransition(() => engine.finishTurn(outcome))}
                    onFail={(elim) => runTransition(() => engine.enterRebound(elim))}
                  />
                )}

                {activeTurn.category === 'cast' && (
                  <CastActorleChallenge
                    turn={activeTurn}
                    team={activeTeam}
                    lang={lang}
                    displayMode={displayMode}
                    onSwapReel={engine.swapMovieReel}
                    onWin={(outcome) => runTransition(() => engine.finishTurn(outcome))}
                    onFail={(elim) => runTransition(() => engine.enterRebound(elim))}
                  />
                )}
              </>
            )}

            {match.phase === 'rebound' && activeTurn && (
              <ReboundPanel
                turn={activeTurn}
                teams={match.teams}
                activeTeamIndex={match.activeTeamIndex}
                lang={lang}
                displayMode={displayMode}
                onResolve={(outcome) => runTransition(() => engine.finishTurn(outcome))}
              />
            )}

            {match.phase === 'resolution' && activeTurn && (
              <TurnResolutionModal
                turn={activeTurn}
                teams={match.teams}
                lang={lang}
                onContinue={() => runTransition(() => engine.nextTurn())}
              />
            )}

            {match.phase === 'victory' && (
              <Suspense fallback={null}>
                <GalaVictoryScreen
                  match={match}
                  lang={lang}
                  onRematch={() => runTransition(() => engine.rematchSameTeams())}
                  onReturnLobby={() => runTransition(() => engine.returnToLobby())}
                />
              </Suspense>
            )}
          </div>
        )}
      </main>

      <Footer lang={lang} />

      {/* Native HTML5 <dialog> Modals (lazy-loaded on first open) */}
      <Suspense fallback={null}>
        {settingsOpen && (
          <SettingsModal
            open={settingsOpen}
            lang={lang}
            theme={theme}
            displayMode={displayMode}
            musicEnabled={musicEnabled}
            musicVolume={musicVolume}
            onChangeLang={setLang}
            onChangeTheme={setTheme}
            onChangeDisplayMode={setDisplayMode}
            onChangeMusicEnabled={handleChangeMusicEnabled}
            onChangeMusicVolume={handleChangeMusicVolume}
            onClose={() => setSettingsOpen(false)}
          />
        )}

        {rulesOpen && <RulesModal open={rulesOpen} lang={lang} onClose={() => setRulesOpen(false)} />}

        {directorDeckOpen && (
          <DirectorDeckModal
            open={directorDeckOpen}
            lang={lang}
            onClose={() => setDirectorDeckOpen(false)}
          />
        )}

        {printOpen && (
          <PrintStudioModal
            open={printOpen}
            initialLang={lang}
            onClose={() => setPrintOpen(false)}
          />
        )}
      </Suspense>
    </div>
  );
}
