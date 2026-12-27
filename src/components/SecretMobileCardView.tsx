import { useState } from 'react';
import { SecretCardPayload } from '../types/game';
import { TRANSLATIONS } from '../i18n/translations';

interface SecretMobileCardViewProps {
  payload: SecretCardPayload;
}

/**
 * Standalone mobile view displayed immediately when an actor scans a QR code from the TV.
 * Zero backend required — all card details are decoded offline from #secret=<token>.
 */
export function SecretMobileCardView({ payload }: SecretMobileCardViewProps) {
  const [lang, setLang] = useState<'ca' | 'es'>(payload.lang);
  const t = TRANSLATIONS[lang];
  const title = lang === 'ca' ? payload.titleCa : payload.titleEs;
  const altTitle = lang === 'ca' ? payload.titleEs : payload.titleCa;
  const taboo = lang === 'ca' ? payload.tabooCa : payload.tabooEs;
  const hint = lang === 'ca' ? payload.hintCa : payload.hintEs;
  const quote = lang === 'ca' ? payload.quoteCa : payload.quoteEs;

  return (
    <main className="mobile-secret-shell">
      <div className="row-between">
        <span className="text-gold" style={{ fontFamily: 'var(--font-display)', fontSize: '1.35rem' }}>
          🎬 {t.secretMobileHeader}
        </span>
        <button
          type="button"
          className="btn"
          style={{ padding: '0.35rem 0.7rem', fontSize: '0.82rem' }}
          onClick={() => setLang(lang === 'ca' ? 'es' : 'ca')}
        >
          {lang === 'ca' ? 'ES' : 'CA'}
        </button>
      </div>

      <article className="cinema-card cinema-card-gold" style={{ padding: 0, overflow: 'hidden' }}>
        <div className="clapper-bar" aria-hidden="true" />
        <div className="stack-md" style={{ padding: 'var(--space-5)' }}>
          <div className="row-between">
            <span className={`cat-badge cat-${payload.category}`}>
              {t.submodes[payload.submode].name}
            </span>
            <strong className="text-gold">{payload.year}</strong>
          </div>

          <div>
            <h1 style={{ color: 'var(--accent-gold)', fontSize: '2.4rem' }}>{title}</h1>
            {altTitle !== title && <p className="text-secondary">{altTitle}</p>}
            {payload.titleOriginal !== title && payload.titleOriginal !== altTitle && (
              <p className="text-muted">({payload.titleOriginal})</p>
            )}
          </div>

          <p className="text-secondary" style={{ fontSize: '0.92rem' }}>
            {t.submodes[payload.submode].instruction}
          </p>

          {payload.submode === 'taboo' && taboo.length > 0 && (
            <div className="stack-sm">
              <strong style={{ color: 'var(--accent-danger)', fontSize: '0.85rem' }}>
                🚫 {t.secretMobileTabooLabel}
              </strong>
              <ul className="taboo-list">
                {taboo.map((word) => (
                  <li key={word} className="taboo-item">
                    ✕ {word}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {payload.submode === 'quote_hum' && (
            <div className="envelope-card">
              <strong>🎙️ {t.secretMobileQuoteLabel}</strong>
              <p className="text-secondary">{quote}</p>
            </div>
          )}

          <div className="envelope-card">
            <strong>💡 {t.secretMobileHintLabel}</strong>
            <p className="text-secondary">{hint}</p>
          </div>

          <p className="text-muted text-center" style={{ fontSize: '0.86rem' }}>
            ⏱️ {payload.durationSec}s · {t.secretMobileReadyTip}
          </p>
        </div>
      </article>
    </main>
  );
}
