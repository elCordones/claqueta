import { useEffect, useMemo, useState } from 'react';
import QRCode from 'qrcode';
import { Eye, Play, Smartphone } from 'lucide-react';
import { ActiveTurn, DisplayMode, Language, SecretCardPayload, Team } from '../types/game';
import { TRANSLATIONS } from '../i18n/translations';
import { defaultSyncTransport, getSavedQrBaseUrl, saveQrBaseUrl } from '../services/syncTransport';
import { getLocalizedTitle } from '../utils/fuzzyMovieSearch';
import { ReelSwapButton } from './ReelSwapButton';
import { sfx } from '../utils/soundEffects';

interface SecretCardRevealProps {
  turn: ActiveTurn;
  team: Team;
  lang: Language;
  displayMode: DisplayMode;
  turnSeconds: number;
  onSwapReel: () => void;
  onStartPlaying: () => void;
}

export function SecretCardReveal({
  turn,
  team,
  lang,
  displayMode,
  turnSeconds,
  onSwapReel,
  onStartPlaying,
}: SecretCardRevealProps) {
  const t = TRANSLATIONS[lang];
  const [tab, setTab] = useState<'qr' | 'hold' | 'tv5s'>(displayMode === 'tv' ? 'qr' : 'hold');
  const [holding, setHolding] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState<string>('');
  const [qrError, setQrError] = useState<boolean>(false);
  const [customBaseUrl, setCustomBaseUrl] = useState<string>(() => getSavedQrBaseUrl());
  const [tvCountdown, setTvCountdown] = useState<'idle' | 'warning' | 'showing'>('idle');
  const [secondsLeft, setSecondsLeft] = useState(0);

  const isLocalhost =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');

  const payload = useMemo<SecretCardPayload>(
    () => ({
      v: 1,
      lang,
      titleCa: turn.movie.title.ca,
      titleEs: turn.movie.title.es,
      titleOriginal: turn.movie.title.original,
      year: turn.movie.year,
      category: turn.category,
      submode: turn.submode,
      tabooCa: [...turn.movie.taboo.ca],
      tabooEs: [...turn.movie.taboo.es],
      hintCa: turn.movie.iconicHint.ca,
      hintEs: turn.movie.iconicHint.es,
      quoteCa: turn.movie.clueQuoteOrSoundtrack.ca,
      quoteEs: turn.movie.clueQuoteOrSoundtrack.es,
      durationSec: turnSeconds,
    }),
    [turn, lang, turnSeconds]
  );

  useEffect(() => {
    let active = true;
    setQrError(false);

    let url = '';
    try {
      url = defaultSyncTransport.buildSecretCardUrl(payload, customBaseUrl || undefined);
    } catch {
      if (active) {
        setQrDataUrl('');
        setQrError(true);
      }
      return () => {
        active = false;
      };
    }

    const qrOpts = {
      width: 280,
      margin: 2,
      color: { dark: '#141118', light: '#FAF5EA' },
    };

    QRCode.toDataURL(url, qrOpts)
      .then((data) => {
        if (active) {
          setQrDataUrl(data);
          setQrError(false);
        }
      })
      .catch(() =>
        QRCode.toString(url, { ...qrOpts, type: 'svg' })
          .then((svg) => {
            if (active) {
              setQrDataUrl(`data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`);
              setQrError(false);
            }
          })
          .catch(() => {
            if (active) {
              setQrDataUrl('');
              setQrError(true);
            }
          })
      );

    return () => {
      active = false;
    };
  }, [payload, customBaseUrl]);

  // Eyes-closed 3s warning -> 6s reveal -> auto-hide
  useEffect(() => {
    if (tvCountdown === 'idle') return;
    if (secondsLeft <= 0) {
      if (tvCountdown === 'warning') {
        sfx.playClapper();
        setTvCountdown('showing');
        setSecondsLeft(6);
      } else {
        setTvCountdown('idle');
      }
      return;
    }
    const timer = window.setTimeout(() => {
      if (tvCountdown === 'warning') sfx.playCountdownTick();
      setSecondsLeft((s) => s - 1);
    }, 1000);
    return () => window.clearTimeout(timer);
  }, [tvCountdown, secondsLeft]);

  const title = getLocalizedTitle(turn.movie, lang);
  const tabooWords = lang === 'ca' ? turn.movie.taboo.ca : turn.movie.taboo.es;
  const quoteHint = lang === 'ca' ? turn.movie.clueQuoteOrSoundtrack.ca : turn.movie.clueQuoteOrSoundtrack.es;
  const iconicHint = lang === 'ca' ? turn.movie.iconicHint.ca : turn.movie.iconicHint.es;

  const renderSecretContent = () => (
    <div
      className="cinema-card cinema-card-gold stack-md"
      style={{ textAlign: 'start', background: 'var(--bg-elevated)' }}
    >
      <div className="row-between">
        <span className={`cat-badge cat-${turn.category}`}>{t.submodes[turn.submode].name}</span>
        <span className="text-gold" style={{ fontWeight: 800 }}>
          {turn.movie.year}
        </span>
      </div>
      <div>
        <h2 style={{ color: 'var(--accent-gold)', fontSize: 'clamp(1.8rem, 3.5vw, 2.5rem)' }}>{title}</h2>
        {turn.movie.title.original !== title && (
          <p className="text-muted">({turn.movie.title.original})</p>
        )}
      </div>

      {turn.submode === 'taboo' && (
        <div className="stack-sm">
          <strong style={{ color: 'var(--accent-danger)', fontSize: '0.85rem', letterSpacing: '0.06em' }}>
            🚫 {t.secretMobileTabooLabel}
          </strong>
          <ul className="taboo-list">
            {tabooWords.map((w) => (
              <li key={w} className="taboo-item">
                ✕ {w}
              </li>
            ))}
          </ul>
        </div>
      )}

      {turn.submode === 'quote_hum' && (
        <p className="text-secondary">
          <strong>🎙️ {t.secretMobileQuoteLabel}:</strong> {quoteHint}
        </p>
      )}

      <p className="text-secondary" style={{ fontSize: '0.92rem' }}>
        <strong>💡 {t.secretMobileHintLabel}:</strong> {iconicHint}
      </p>
    </div>
  );

  return (
    <section
      className="cinema-card stack-md"
      style={{ maxInlineSize: '840px', marginInline: 'auto' }}
    >
      <div className="row-between">
        <div>
          <h2>
            🔒 {t.secretTitle} — {team.avatar} {team.name}
          </h2>
          <p className="text-secondary">
            {displayMode === 'tv' ? t.secretSubtitleTv : t.secretSubtitleTablet}
          </p>
        </div>

        <ReelSwapButton left={team.reelSwapsLeft} lang={lang} onSwap={onSwapReel} />
      </div>

      {/* Mode tabs */}
      <div className="pill-group" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'qr'}
          className={`btn ${tab === 'qr' ? 'btn-gold' : ''}`}
          onClick={() => setTab('qr')}
        >
          {t.secretTabQr}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'hold'}
          className={`btn ${tab === 'hold' ? 'btn-gold' : ''}`}
          onClick={() => setTab('hold')}
        >
          {t.secretTabHold}
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={tab === 'tv5s'}
          className={`btn ${tab === 'tv5s' ? 'btn-gold' : ''}`}
          onClick={() => setTab('tv5s')}
        >
          {t.secretTabTvCountdown}
        </button>
      </div>

      {tab === 'qr' && (
        <div className="challenge-split" style={{ alignItems: 'center' }}>
          <div className="secret-qr-box">
            {qrError ? (
              <div className="stack-sm text-center" style={{ padding: 'var(--space-3)', maxInlineSize: '250px' }}>
                <p style={{ color: 'var(--accent-danger)', fontWeight: 700, fontSize: '0.9rem' }}>
                  {t.secretQrErrorFallback}
                </p>
                <button
                  type="button"
                  className="btn btn-gold"
                  onClick={() => setTab('tv5s')}
                >
                  {t.secretQrTryTvModeBtn}
                </button>
              </div>
            ) : (
              qrDataUrl && (
                <img
                  src={qrDataUrl}
                  alt="Codi QR de la targeta secreta"
                  className="secret-qr-img"
                  width={250}
                  height={250}
                />
              )
            )}
          </div>
          <div className="stack-md">
            <div className="row-wrap">
              <Smartphone size={22} className="text-gold" aria-hidden="true" />
              <h3>{t.submodes[turn.submode].name}</h3>
            </div>
            <p className="text-secondary">{t.submodes[turn.submode].instruction}</p>
            {isLocalhost && (
              <div
                className="stack-sm"
                style={{
                  background: 'var(--accent-gold-soft)',
                  padding: 'var(--space-3)',
                  borderRadius: 'var(--radius-md)',
                  fontSize: '0.84rem',
                }}
              >
                <p>{t.secretQrLocalhostTip}</p>
                <label className="stack-sm">
                  <span>{t.secretQrBaseUrlLabel}</span>
                  <input
                    type="url"
                    className="text-input"
                    placeholder="http://192.168.1.50:5173"
                    value={customBaseUrl}
                    onChange={(e) => {
                      setCustomBaseUrl(e.target.value);
                      saveQrBaseUrl(e.target.value);
                    }}
                  />
                </label>
              </div>
            )}
            <div>
              <button
                type="button"
                className="btn btn-primary btn-xl"
                data-tv-autofocus="true"
                onClick={() => {
                  sfx.playClapper();
                  onStartPlaying();
                }}
              >
                <Play size={22} aria-hidden="true" />
                {t.secretStartPlayingBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'hold' && (
        <div className="stack-md">
          {!holding ? (
            <button
              type="button"
              className="hold-secret-btn"
              onPointerDown={() => setHolding(true)}
              onPointerUp={() => setHolding(false)}
              onPointerLeave={() => setHolding(false)}
              onPointerCancel={() => setHolding(false)}
              onKeyDown={(e) => {
                if (e.key === ' ' || e.key === 'Enter') setHolding(true);
              }}
              onKeyUp={() => setHolding(false)}
            >
              <Eye size={32} aria-hidden="true" />
              <span>{t.secretHoldBtn}</span>
              <small className="text-muted">{t.secretHoldRelease}</small>
            </button>
          ) : (
            <div
              onPointerUp={() => setHolding(false)}
              onPointerLeave={() => setHolding(false)}
              onPointerCancel={() => setHolding(false)}
            >
              {renderSecretContent()}
            </div>
          )}
        </div>
      )}

      {tab === 'tv5s' && (
        <div className="stack-md text-center">
          {tvCountdown === 'idle' && (
            <button
              type="button"
              className="btn btn-gold btn-lg"
              onClick={() => {
                setTvCountdown('warning');
                setSecondsLeft(3);
              }}
            >
              👀 {t.secretCountdownBtn}
            </button>
          )}
          {tvCountdown === 'warning' && (
            <div className="cinema-card stack-sm" style={{ background: 'var(--bg-elevated)' }}>
              <p className="text-gold" style={{ fontWeight: 800 }}>
                {t.secretCountdownWarning}
              </p>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '4.5rem', color: 'var(--accent-crimson)' }}>
                {secondsLeft}
              </div>
            </div>
          )}
          {tvCountdown === 'showing' && (
            <div className="stack-sm">
              <div className="text-gold" style={{ fontWeight: 800 }}>
                ⏱️ {secondsLeft}s
              </div>
              {renderSecretContent()}
            </div>
          )}
        </div>
      )}

      {tab !== 'qr' && (
        <div style={{ paddingBlockStart: 'var(--space-2)', textAlign: 'center' }}>
          <button
            type="button"
            className="btn btn-primary btn-xl"
            data-tv-autofocus="true"
            onClick={() => {
              sfx.playClapper();
              onStartPlaying();
            }}
          >
            <Play size={22} aria-hidden="true" />
            {t.secretStartPlayingBtn}
          </button>
        </div>
      )}
    </section>
  );
}
