import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Play, Plus, Trash2, Monitor, Tablet, Sparkles, CheckCircle2, Info } from 'lucide-react';
import {
  ChallengeCategory,
  Decade,
  DifficultyTier,
  DisplayMode,
  GameConfig,
  GameMode,
  Language,
  MatchState,
  MovieGenre,
} from '../types/game';
import { CATEGORY_ICONS, CATEGORY_ORDER, TRANSLATIONS } from '../i18n/translations';
import { filterCatalog, MOVIE_CATALOG } from '../data/movies';
import { createDefaultConfig, TEAM_AVATARS } from '../hooks/useGameEngine';
import { getSavedTmdbToken } from '../services/tmdbService';

interface SetupLobbyProps {
  lang: Language;
  displayMode: DisplayMode;
  savedMatch: MatchState | null;
  onStartMatch: (config: GameConfig, teams: Array<{ name: string; avatar: string }>) => void;
  onResumeMatch: () => void;
  onDiscardMatch: () => void;
  onOpenSettings: () => void;
  onOpenRules: () => void;
  onDisplayModeChange: (mode: 'tablet' | 'tv') => void;
}

const ALL_TIERS: DifficultyTier[] = ['family', 'blockbuster', 'cinephile'];
const ALL_DECADES: Decade[] = ['pre80s', '1980s', '1990s', '2000s', '2010s', '2020s'];
const ALL_GENRES: MovieGenre[] = [
  'animation',
  'adventure',
  'scifi',
  'comedy',
  'drama',
  'action',
  'thriller',
  'fantasy',
  'musical',
  'romance',
];

export function SetupLobby({
  lang,
  displayMode,
  savedMatch,
  onStartMatch,
  onResumeMatch,
  onDiscardMatch,
  onOpenSettings,
  onOpenRules,
  onDisplayModeChange,
}: SetupLobbyProps) {
  const t = TRANSLATIONS[lang];
  const isTv = displayMode === 'tv';
  const [config, setConfig] = useState<GameConfig>(() => createDefaultConfig(displayMode));

  useEffect(() => {
    setConfig((prev) => (prev.displayMode === displayMode ? prev : { ...prev, displayMode }));
  }, [displayMode]);
  const [teams, setTeams] = useState<Array<{ name: string; avatar: string }>>([
    { name: lang === 'ca' ? 'Equip Claqueta' : 'Equipo Claqueta', avatar: '🎬' },
    { name: lang === 'ca' ? 'Equip Crispetes' : 'Equipo Palomitas', avatar: '🍿' },
  ]);

  const filteredMovies = useMemo(
    () =>
      filterCatalog(MOVIE_CATALOG, {
        tiers: config.tiers,
        decades: config.decades,
        genres: config.genres,
      }),
    [config.tiers, config.decades, config.genres]
  );

  const hasTmdb = Boolean(getSavedTmdbToken());
  const canStart = filteredMovies.length >= 4 && config.categories.length >= 1 && teams.length >= 1;

  const toggleItem = <T extends string>(arr: T[], item: T, minRequired = 0): T[] => {
    if (arr.includes(item)) {
      if (arr.length <= minRequired) return arr;
      return arr.filter((x) => x !== item);
    }
    return [...arr, item];
  };

  const handleAddTeam = () => {
    if (teams.length >= 8) return;
    const idx = teams.length;
    setTeams([
      ...teams,
      {
        name: `${lang === 'ca' ? 'Equip' : 'Equipo'} ${idx + 1}`,
        avatar: TEAM_AVATARS[idx % TEAM_AVATARS.length],
      },
    ]);
  };

  const handleRemoveTeam = (idx: number) => {
    if (teams.length <= 1) return;
    setTeams(teams.filter((_, i) => i !== idx));
  };

  return (
    <div className="stack-lg">
      {savedMatch && (
        <aside className="cinema-card cinema-card-gold row-between" role="status">
          <div className="stack-sm">
            <strong>🎬 {t.resumeBannerTitle}</strong>
            <span className="text-secondary" style={{ fontSize: '0.9rem' }}>
              {savedMatch.teams.map((tm) => `${tm.avatar} ${tm.name} (${tm.score})`).join(' · ')}
            </span>
          </div>
          <div className="row-wrap">
            <button type="button" className="btn btn-gold" onClick={onResumeMatch}>
              <Play size={16} aria-hidden="true" />
              {t.resumeBannerBtn}
            </button>
            <button type="button" className="btn btn-ghost" onClick={onDiscardMatch}>
              {t.discardMatchBtn}
            </button>
          </div>
        </aside>
      )}

      {/* Cinema Marquee Hero */}
      {isTv ? (
        <section className="cinema-card lobby-hero-tv row-between">
          <div className="row-wrap" style={{ gap: '0.6rem' }}>
            <h1 style={{ fontSize: 'clamp(1.4rem, 2.4vw, 1.9rem)', color: 'var(--accent-gold)' }}>
              {t.appName}
            </h1>
            <span
              className="row-wrap"
              style={{
                padding: '0.25rem 0.65rem',
                borderRadius: 'var(--radius-pill)',
                background: hasTmdb ? 'var(--accent-emerald-soft)' : 'var(--accent-gold-soft)',
                fontSize: '0.78rem',
                gap: '0.35rem',
              }}
            >
              {hasTmdb ? (
                <>
                  <CheckCircle2 size={14} aria-hidden="true" />
                  <span>TMDB HD</span>
                </>
              ) : (
                <>
                  <Info size={14} aria-hidden="true" />
                  <span>{lang === 'ca' ? 'Mode offline (TMDB opcional)' : 'Modo offline (TMDB opcional)'}</span>
                </>
              )}
            </span>
          </div>
          <div className="row-wrap" style={{ gap: '0.45rem' }}>
            {!hasTmdb && (
              <button type="button" className="btn btn-ghost" onClick={onOpenSettings}>
                {t.navSettings} →
              </button>
            )}
            <button type="button" className="btn btn-gold" onClick={onOpenRules}>
              <BookOpen size={16} aria-hidden="true" />
              {t.navRules}
            </button>
          </div>
        </section>
      ) : (
        <section className="cinema-card" style={{ padding: 0, overflow: 'hidden' }}>
          <div className="clapper-bar" aria-hidden="true" />
          <div className="stack-sm" style={{ padding: 'var(--space-5)' }}>
            <span
              className="text-gold"
              style={{ fontSize: '0.82rem', fontWeight: 800, letterSpacing: '0.14em', textTransform: 'uppercase' }}
            >
              ★ {t.lobbyHeroTag} ★
            </span>
            <div className="row-between">
              <h1>{t.appName}</h1>
              <button type="button" className="btn btn-gold" onClick={onOpenRules}>
                <BookOpen size={17} aria-hidden="true" />
                {lang === 'ca' ? 'Com es juga · Instruccions' : 'Cómo se juega · Instrucciones'}
              </button>
            </div>
            <p className="text-secondary" style={{ maxInlineSize: '68ch' }}>
              {t.lobbyHeroDesc}
            </p>
            <div
              className="row-wrap"
              style={{
                marginBlockStart: 'var(--space-2)',
                padding: '0.6rem 0.9rem',
                borderRadius: 'var(--radius-md)',
                background: hasTmdb ? 'var(--accent-emerald-soft)' : 'var(--accent-gold-soft)',
                fontSize: '0.86rem',
              }}
            >
              {hasTmdb ? (
                <>
                  <CheckCircle2 size={16} aria-hidden="true" />
                  <span>{t.lobbyTmdbActive}</span>
                </>
              ) : (
                <>
                  <Info size={16} aria-hidden="true" />
                  <span>{t.lobbyTmdbNotice}</span>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ padding: '0.2rem 0.6rem', fontSize: '0.82rem' }}
                    onClick={onOpenSettings}
                  >
                    {t.navSettings} →
                  </button>
                </>
              )}
            </div>
          </div>
        </section>
      )}

      <div className="setup-two-col">
        {/* Left column: Teams & Game Mode */}
        <div className="stack-lg">
          <section className="cinema-card stack-md">
            <div className="row-between">
              <h2>{t.lobbyTeamsTitle}</h2>
              <button
                type="button"
                className="btn"
                onClick={handleAddTeam}
                disabled={teams.length >= 8}
              >
                <Plus size={16} aria-hidden="true" />
                {t.lobbyAddTeam}
              </button>
            </div>

            <div className="stack-sm">
              {teams.map((team, idx) => (
                <div key={idx} className="row-wrap" style={{ flexWrap: 'nowrap' }}>
                  <button
                    type="button"
                    className="btn btn-icon"
                    title="Canviar icona"
                    onClick={() => {
                      const nextIdx = (TEAM_AVATARS.indexOf(team.avatar) + 1) % TEAM_AVATARS.length;
                      setTeams(
                        teams.map((it, i) => (i === idx ? { ...it, avatar: TEAM_AVATARS[nextIdx] } : it))
                      );
                    }}
                  >
                    {team.avatar}
                  </button>
                  <input
                    type="text"
                    className="text-input"
                    value={team.name}
                    maxLength={24}
                    placeholder={`${t.lobbyTeamPlaceholder} ${idx + 1}`}
                    aria-label={`${t.lobbyTeamPlaceholder} ${idx + 1}`}
                    onChange={(e) =>
                      setTeams(teams.map((it, i) => (i === idx ? { ...it, name: e.target.value } : it)))
                    }
                  />
                  {teams.length > 1 && (
                    <button
                      type="button"
                      className="btn btn-icon btn-ghost"
                      aria-label="Eliminar equip"
                      onClick={() => handleRemoveTeam(idx)}
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </section>

          <section className="cinema-card stack-md">
            <h2>{t.lobbyModeTitle}</h2>
            <div className="stack-sm">
              {(['oscars_gala', 'quick', 'board_companion'] as GameMode[]).map((mode) => (
                <label key={mode} className="mode-card-option">
                  <input
                    type="radio"
                    name="game-mode"
                    value={mode}
                    checked={config.mode === mode}
                    onChange={() => setConfig({ ...config, mode })}
                  />
                  <strong style={{ fontSize: '1.05rem' }}>{t.modes[mode].title}</strong>
                  <span className="text-secondary" style={{ fontSize: '0.88rem' }}>
                    {t.modes[mode].desc}
                  </span>
                </label>
              ))}
            </div>

            {config.mode === 'quick' && (
              <div className="row-wrap" style={{ paddingBlockStart: 'var(--space-2)' }}>
                <label className="toggle-pill">
                  <input
                    type="radio"
                    name="quick-target-type"
                    checked={config.targetType === 'rounds'}
                    onChange={() => setConfig({ ...config, targetType: 'rounds' })}
                  />
                  {t.lobbyByRounds}
                </label>
                <label className="toggle-pill">
                  <input
                    type="radio"
                    name="quick-target-type"
                    checked={config.targetType === 'points'}
                    onChange={() => setConfig({ ...config, targetType: 'points' })}
                  />
                  {t.lobbyByPoints}
                </label>

                {config.targetType === 'rounds' ? (
                  <label className="row-wrap" style={{ gap: '0.4rem' }}>
                    <span className="text-secondary">{t.lobbyTargetRounds}:</span>
                    <select
                      className="select-input"
                      style={{ inlineSize: 'auto' }}
                      value={config.targetRounds}
                      onChange={(e) => setConfig({ ...config, targetRounds: Number(e.target.value) })}
                    >
                      {[3, 5, 8, 10, 15].map((n) => (
                        <option key={n} value={n}>
                          {n}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <label className="row-wrap" style={{ gap: '0.4rem' }}>
                    <span className="text-secondary">{t.lobbyTargetPoints}:</span>
                    <select
                      className="select-input"
                      style={{ inlineSize: 'auto' }}
                      value={config.targetPoints}
                      onChange={(e) => setConfig({ ...config, targetPoints: Number(e.target.value) })}
                    >
                      {[15, 25, 35, 50].map((n) => (
                        <option key={n} value={n}>
                          {n} pts
                        </option>
                      ))}
                    </select>
                  </label>
                )}
              </div>
            )}

            <div className="stack-sm" style={{ paddingBlockStart: isTv ? 'var(--space-1)' : 'var(--space-2)' }}>
              {isTv ? (
                <div className="row-between" style={{ gap: '0.5rem' }}>
                  <strong style={{ fontSize: '0.88rem' }}>{t.lobbyDisplayTitle}:</strong>
                  <div className="pill-group">
                    <label className="toggle-pill">
                      <input
                        type="radio"
                        name="display-mode"
                        checked={config.displayMode === 'tablet'}
                        onChange={() => {
                          setConfig({ ...config, displayMode: 'tablet' });
                          onDisplayModeChange('tablet');
                        }}
                      />
                      <Tablet size={15} aria-hidden="true" />
                      {t.navTvModeOff}
                    </label>
                    <label className="toggle-pill">
                      <input
                        type="radio"
                        name="display-mode"
                        checked={config.displayMode === 'tv'}
                        onChange={() => {
                          setConfig({ ...config, displayMode: 'tv' });
                          onDisplayModeChange('tv');
                        }}
                      />
                      <Monitor size={15} aria-hidden="true" />
                      {t.navTvModeOn}
                    </label>
                  </div>
                </div>
              ) : (
                <>
                  <h3>{t.lobbyDisplayTitle}</h3>
                  <div className="row-wrap" style={{ alignItems: 'stretch' }}>
                    <label className="mode-card-option" style={{ flex: '1 1 200px' }}>
                      <input
                        type="radio"
                        name="display-mode"
                        checked={config.displayMode === 'tablet'}
                        onChange={() => {
                          setConfig({ ...config, displayMode: 'tablet' });
                          onDisplayModeChange('tablet');
                        }}
                      />
                      <strong className="row-wrap" style={{ gap: '0.4rem' }}>
                        <Tablet size={17} aria-hidden="true" />
                        {t.displayTablet}
                      </strong>
                      <span className="text-muted" style={{ fontSize: '0.82rem' }}>
                        {t.displayTabletDesc}
                      </span>
                    </label>

                    <label className="mode-card-option" style={{ flex: '1 1 200px' }}>
                      <input
                        type="radio"
                        name="display-mode"
                        checked={config.displayMode === 'tv'}
                        onChange={() => {
                          setConfig({ ...config, displayMode: 'tv' });
                          onDisplayModeChange('tv');
                        }}
                      />
                      <strong className="row-wrap" style={{ gap: '0.4rem' }}>
                        <Monitor size={17} aria-hidden="true" />
                        {t.displayTv}
                      </strong>
                      <span className="text-muted" style={{ fontSize: '0.82rem' }}>
                        {t.displayTvDesc}
                      </span>
                    </label>
                  </div>
                </>
              )}
            </div>
          </section>
        </div>

        {/* Right column: Catalog filters, Categories, Timing, Launch */}
        <div className="stack-lg">
          <section className="cinema-card stack-md">
            <h2>{t.lobbyFiltersTitle}</h2>

            {/* Tiers */}
            <div className="stack-sm">
              <strong style={{ fontSize: '0.9rem' }}>{t.lobbyTiersLabel}</strong>
              <div className="pill-group">
                {ALL_TIERS.map((tier) => (
                  <label key={tier} className="toggle-pill">
                    <input
                      type="checkbox"
                      checked={config.tiers.includes(tier)}
                      onChange={() =>
                        setConfig({ ...config, tiers: toggleItem(config.tiers, tier, 1) })
                      }
                    />
                    <span>{t.tiers[tier].emoji}</span>
                    <span>{t.tiers[tier].label}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Decades, Genres & 5 Categories — collapsible native <details> in TV mode for 0-scroll lobby */}
            {isTv ? (
              <details className="challenge-help-details lobby-advanced-details">
                <summary>
                  ⚙️ {t.lobbyAdvancedFilters} ({config.decades.length}/6 ·{' '}
                  {config.genres.length === 0 ? (lang === 'ca' ? 'Tots' : 'Todos') : config.genres.length} ·{' '}
                  {config.categories.length}/5)
                </summary>
                <div className="stack-sm" style={{ marginBlockStart: '0.6rem' }}>
                  <div className="stack-sm">
                    <strong style={{ fontSize: '0.85rem' }}>{t.lobbyDecadesLabel}</strong>
                    <div className="pill-group">
                      {ALL_DECADES.map((dec) => (
                        <label key={dec} className="toggle-pill">
                          <input
                            type="checkbox"
                            checked={config.decades.includes(dec)}
                            onChange={() =>
                              setConfig({ ...config, decades: toggleItem(config.decades, dec, 1) })
                            }
                          />
                          {t.decades[dec]}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="stack-sm">
                    <strong style={{ fontSize: '0.85rem' }}>
                      {t.lobbyGenresLabel}{' '}
                      <small className="text-muted">
                        ({config.genres.length === 0 ? (lang === 'ca' ? 'Tots' : 'Todos') : config.genres.length})
                      </small>
                    </strong>
                    <div className="pill-group">
                      {ALL_GENRES.map((genre) => (
                        <label key={genre} className="toggle-pill">
                          <input
                            type="checkbox"
                            checked={config.genres.includes(genre)}
                            onChange={() =>
                              setConfig({ ...config, genres: toggleItem(config.genres, genre, 0) })
                            }
                          />
                          {t.genres[genre]}
                        </label>
                      ))}
                    </div>
                  </div>

                  <div className="stack-sm">
                    <strong style={{ fontSize: '0.85rem' }}>{t.lobbyCategoriesLabel}</strong>
                    <div className="pill-group">
                      {CATEGORY_ORDER.map((cat: ChallengeCategory) => (
                        <label key={cat} className="toggle-pill">
                          <input
                            type="checkbox"
                            checked={config.categories.includes(cat)}
                            onChange={() =>
                              setConfig({ ...config, categories: toggleItem(config.categories, cat, 1) })
                            }
                          />
                          <span>{CATEGORY_ICONS[cat]}</span>
                          <span>{t.categories[cat].name}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                </div>
              </details>
            ) : (
              <>
                {/* Decades */}
                <div className="stack-sm">
                  <strong style={{ fontSize: '0.9rem' }}>{t.lobbyDecadesLabel}</strong>
                  <div className="pill-group">
                    {ALL_DECADES.map((dec) => (
                      <label key={dec} className="toggle-pill">
                        <input
                          type="checkbox"
                          checked={config.decades.includes(dec)}
                          onChange={() =>
                            setConfig({ ...config, decades: toggleItem(config.decades, dec, 1) })
                          }
                        />
                        {t.decades[dec]}
                      </label>
                    ))}
                  </div>
                </div>

                {/* Genres (empty = all) */}
                <div className="stack-sm">
                  <strong style={{ fontSize: '0.9rem' }}>
                    {t.lobbyGenresLabel}{' '}
                    <small className="text-muted">
                      ({config.genres.length === 0 ? (lang === 'ca' ? 'Tots' : 'Todos') : config.genres.length})
                    </small>
                  </strong>
                  <div className="pill-group">
                    {ALL_GENRES.map((genre) => (
                      <label key={genre} className="toggle-pill">
                        <input
                          type="checkbox"
                          checked={config.genres.includes(genre)}
                          onChange={() =>
                            setConfig({ ...config, genres: toggleItem(config.genres, genre, 0) })
                          }
                        />
                        {t.genres[genre]}
                      </label>
                    ))}
                  </div>
                </div>

                {/* 5 Categories */}
                <div className="stack-sm">
                  <strong style={{ fontSize: '0.9rem' }}>{t.lobbyCategoriesLabel}</strong>
                  <div className="pill-group">
                    {CATEGORY_ORDER.map((cat: ChallengeCategory) => (
                      <label key={cat} className="toggle-pill">
                        <input
                          type="checkbox"
                          checked={config.categories.includes(cat)}
                          onChange={() =>
                            setConfig({ ...config, categories: toggleItem(config.categories, cat, 1) })
                          }
                        />
                        <span>{CATEGORY_ICONS[cat]}</span>
                        <span>{t.categories[cat].name}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </>
            )}

            {/* Extra options */}
            <div className="row-wrap" style={{ paddingBlockStart: 'var(--space-2)' }}>
              <label className="row-wrap" style={{ gap: '0.4rem', fontSize: '0.88rem' }}>
                <span>⏱️ {t.lobbyTurnSeconds}:</span>
                <select
                  className="select-input"
                  style={{ inlineSize: 'auto' }}
                  value={config.turnSeconds}
                  onChange={(e) => setConfig({ ...config, turnSeconds: Number(e.target.value) })}
                >
                  {[45, 60, 75, 90, 120].map((s) => (
                    <option key={s} value={s}>
                      {s}s
                    </option>
                  ))}
                </select>
              </label>

              <label className="row-wrap" style={{ gap: '0.4rem', fontSize: '0.88rem' }}>
                <span>🎞️ {t.lobbyReelSwaps}:</span>
                <select
                  className="select-input"
                  style={{ inlineSize: 'auto' }}
                  value={config.reelSwapsPerTeam}
                  onChange={(e) => setConfig({ ...config, reelSwapsPerTeam: Number(e.target.value) })}
                >
                  {[0, 1, 2, 3].map((n) => (
                    <option key={n} value={n}>
                      {n}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="toggle-pill" style={{ inlineSize: 'fit-content' }}>
              <input
                type="checkbox"
                checked={config.enableRebound}
                onChange={(e) => setConfig({ ...config, enableRebound: e.target.checked })}
              />
              ⚡ {t.lobbyReboundToggle}
            </label>

            {/* Availability indicator & Big Launch CTA */}
            <div
              className="stack-sm"
              style={{
                borderBlockStart: '1px solid var(--border-subtle)',
                paddingBlockStart: 'var(--space-4)',
              }}
            >
              <p className={canStart ? 'text-gold' : ''} style={{ fontWeight: 700, fontSize: '0.95rem' }}>
                🎞️ {filteredMovies.length} {t.lobbyCatalogAvailable}
              </p>
              {!canStart && (
                <p style={{ color: 'var(--accent-danger)', fontWeight: 600, fontSize: '0.88rem' }}>
                  {t.lobbyNotEnoughMovies}
                </p>
              )}
              <button
                type="button"
                className="btn btn-primary btn-xl"
                disabled={!canStart}
                data-tv-autofocus="true"
                onClick={() => onStartMatch(config, teams)}
              >
                <Sparkles size={24} aria-hidden="true" />
                {t.lobbyStartBtn}
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
