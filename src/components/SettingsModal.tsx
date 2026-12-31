import { useEffect, useRef, useState } from 'react';
import { Check, KeyRound, Trash2, X } from 'lucide-react';
import { DisplayMode, Language, ThemeMode } from '../types/game';
import { TRANSLATIONS } from '../i18n/translations';
import { AmbientVolumeLevel } from '../utils/ambientMusic';
import { getSavedTmdbToken, saveTmdbToken, testTmdbConnection } from '../services/tmdbService';
import { clearSeenMoviesHistory } from '../hooks/useGameEngine';

interface SettingsModalProps {
  open: boolean;
  lang: Language;
  theme: ThemeMode;
  displayMode: DisplayMode;
  musicEnabled: boolean;
  musicVolume: AmbientVolumeLevel;
  onChangeLang: (lang: Language) => void;
  onChangeTheme: (theme: ThemeMode) => void;
  onChangeDisplayMode: (mode: DisplayMode) => void;
  onChangeMusicEnabled: (enabled: boolean) => void;
  onChangeMusicVolume: (volume: AmbientVolumeLevel) => void;
  onClose: () => void;
}

export function SettingsModal({
  open,
  lang,
  theme,
  displayMode,
  musicEnabled,
  musicVolume,
  onChangeLang,
  onChangeTheme,
  onChangeDisplayMode,
  onChangeMusicEnabled,
  onChangeMusicVolume,
  onClose,
}: SettingsModalProps) {
  const t = TRANSLATIONS[lang];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [tmdbInput, setTmdbInput] = useState(() => getSavedTmdbToken());
  const [testState, setTestState] = useState<'idle' | 'testing' | 'ok' | 'fail'>('idle');
  const [historyCleared, setHistoryCleared] = useState(false);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) {
      setTmdbInput(getSavedTmdbToken());
      setTestState('idle');
      setHistoryCleared(false);
      dialog.showModal();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  const handleTestTmdb = async () => {
    setTestState('testing');
    saveTmdbToken(tmdbInput);
    const ok = await testTmdbConnection(tmdbInput);
    setTestState(ok ? 'ok' : 'fail');
  };

  return (
    <dialog
      ref={dialogRef}
      className="cinema-dialog"
      aria-labelledby="settings-dialog-title"
      onClose={onClose}
    >
      <div className="dialog-header">
        <h2 id="settings-dialog-title">⚙️ {t.settingsTitle}</h2>
        <button type="button" className="btn btn-icon btn-ghost" aria-label={t.closeBtn} onClick={onClose}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="dialog-body">
        <div className="stack-sm">
          <strong>{t.settingsLangLabel}</strong>
          <div className="pill-group">
            <label className="toggle-pill">
              <input type="radio" name="set-lang" checked={lang === 'ca'} onChange={() => onChangeLang('ca')} />
              Català
            </label>
            <label className="toggle-pill">
              <input type="radio" name="set-lang" checked={lang === 'es'} onChange={() => onChangeLang('es')} />
              Castellano
            </label>
          </div>
        </div>

        <div className="stack-sm">
          <strong>{t.settingsThemeLabel}</strong>
          <div className="pill-group">
            <label className="toggle-pill">
              <input type="radio" name="set-theme" checked={theme === 'dark'} onChange={() => onChangeTheme('dark')} />
              🌙 {t.navThemeDark}
            </label>
            <label className="toggle-pill">
              <input type="radio" name="set-theme" checked={theme === 'light'} onChange={() => onChangeTheme('light')} />
              ☀️ {t.navThemeLight}
            </label>
          </div>
        </div>

        <div className="stack-sm">
          <strong>{t.settingsDisplayLabel}</strong>
          <div className="pill-group">
            <label className="toggle-pill">
              <input
                type="radio"
                name="set-display"
                checked={displayMode === 'tablet'}
                onChange={() => onChangeDisplayMode('tablet')}
              />
              📱 {t.displayTablet}
            </label>
            <label className="toggle-pill">
              <input
                type="radio"
                name="set-display"
                checked={displayMode === 'tv'}
                onChange={() => onChangeDisplayMode('tv')}
              />
              📺 {t.displayTv}
            </label>
          </div>
        </div>

        <div className="stack-sm">
          <strong>{t.settingsMusicLabel}</strong>
          <div className="pill-group">
            <label className="toggle-pill">
              <input
                type="radio"
                name="set-music"
                checked={!musicEnabled}
                onChange={() => onChangeMusicEnabled(false)}
              />
              {t.settingsMusicOff}
            </label>
            <label className="toggle-pill">
              <input
                type="radio"
                name="set-music"
                checked={musicEnabled && musicVolume === 'low'}
                onChange={() => {
                  onChangeMusicEnabled(true);
                  onChangeMusicVolume('low');
                }}
              />
              {t.settingsMusicLow}
            </label>
            <label className="toggle-pill">
              <input
                type="radio"
                name="set-music"
                checked={musicEnabled && musicVolume === 'medium'}
                onChange={() => {
                  onChangeMusicEnabled(true);
                  onChangeMusicVolume('medium');
                }}
              />
              {t.settingsMusicMedium}
            </label>
          </div>
        </div>

        <div className="envelope-card stack-sm">
          <label htmlFor="tmdb-token-input" style={{ fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
            <KeyRound size={16} className="text-gold" aria-hidden="true" />
            {t.settingsTmdbLabel}
          </label>
          <p className="text-muted" style={{ fontSize: '0.84rem' }}>
            {t.settingsTmdbHelp}
          </p>
          <div className="row-wrap">
            <input
              id="tmdb-token-input"
              type="password"
              className="text-input"
              style={{ flex: '1 1 240px' }}
              value={tmdbInput}
              placeholder="eyJhbGciOiJIUzI1NiJ9..."
              onChange={(e) => {
                setTmdbInput(e.target.value);
                saveTmdbToken(e.target.value);
                setTestState('idle');
              }}
            />
            <button type="button" className="btn btn-gold" onClick={handleTestTmdb} disabled={testState === 'testing'}>
              {t.settingsTmdbTestBtn}
            </button>
          </div>
          {testState === 'ok' && (
            <p style={{ color: 'var(--accent-emerald)', fontWeight: 700, fontSize: '0.88rem' }}>
              <Check size={15} style={{ display: 'inline' }} /> {t.settingsTmdbOk}
            </p>
          )}
          {testState === 'fail' && (
            <p style={{ color: 'var(--accent-danger)', fontWeight: 700, fontSize: '0.88rem' }}>
              ✕ {t.settingsTmdbFail}
            </p>
          )}
        </div>

        <div className="row-between" style={{ paddingBlockStart: 'var(--space-2)' }}>
          <button
            type="button"
            className="btn"
            onClick={() => {
              clearSeenMoviesHistory();
              setHistoryCleared(true);
            }}
          >
            <Trash2 size={16} aria-hidden="true" />
            {t.settingsResetHistoryBtn}
          </button>
          {historyCleared && <small className="text-gold">{t.settingsResetHistoryDone}</small>}
        </div>

        <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            {t.closeBtn}
          </button>
        </div>
      </div>
    </dialog>
  );
}
