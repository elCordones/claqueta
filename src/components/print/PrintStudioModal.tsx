import { useEffect, useMemo, useRef, useState } from 'react';
import QRCode from 'qrcode';
import { Printer, Shuffle, X } from 'lucide-react';
import { ChallengeCategory, DifficultyTier, Language, MovieEntry, SecretCardPayload } from '../../types/game';
import { CATEGORY_ICONS, CATEGORY_ORDER, TRANSLATIONS } from '../../i18n/translations';
import { buildFullDirectorDeck } from '../../data/directorCards';
import { MOVIE_CATALOG } from '../../data/movies';
import { defaultSyncTransport, getSavedQrBaseUrl, PUBLIC_CLAQUETA_URL } from '../../services/syncTransport';

interface PrintStudioModalProps {
  open: boolean;
  initialLang: Language;
  onClose: () => void;
}

const BOARD_CELL_COLORS: Record<ChallengeCategory | 'director' | 'start' | 'finale', string> = {
  performance: '#c22e42',
  censored: '#c47a0b',
  visual: '#18779e',
  dossier: '#228450',
  cast: '#a57712',
  director: '#6d1d3a',
  start: '#16141a',
  finale: '#b8860b',
};

function chunk<T>(arr: T[], size: number): T[][] {
  const out: T[][] = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

function shuffleWithSeed<T>(items: T[], seed: number): T[] {
  const copy = [...items];
  let s = seed >>> 0 || 1;
  for (let i = copy.length - 1; i > 0; i--) {
    s = (Math.imul(s, 1664525) + 1013904223) >>> 0;
    const j = s % (i + 1);
    const tmp = copy[i];
    copy[i] = copy[j];
    copy[j] = tmp;
  }
  return copy;
}

export function PrintStudioModal({ open, initialLang, onClose }: PrintStudioModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState<'director' | 'movies' | 'board'>('director');
  const [printLang, setPrintLang] = useState<Language>(initialLang);
  const [tierFilter, setTierFilter] = useState<'all' | DifficultyTier>('all');
  const [packSize, setPackSize] = useState<number>(16);
  const [includeQr, setIncludeQr] = useState<boolean>(true);
  const [shuffleSeed, setShuffleSeed] = useState<number>(() => Math.floor(Math.random() * 1_000_000) + 1);
  const [qrMap, setQrMap] = useState<Record<string, string>>({});

  const t = TRANSLATIONS[printLang];
  const isLocalOrigin =
    typeof window !== 'undefined' &&
    (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1');
  const savedQrBase = getSavedQrBaseUrl();
  const printQrOverrideUrl = isLocalOrigin && !savedQrBase ? PUBLIC_CLAQUETA_URL : undefined;

  useEffect(() => {
    setPrintLang(initialLang);
  }, [initialLang]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  const directorSheets = useMemo(() => chunk(buildFullDirectorDeck(), 8), []);

  const selectedMovies = useMemo<MovieEntry[]>(() => {
    const list =
      tierFilter === 'all'
        ? MOVIE_CATALOG
        : MOVIE_CATALOG.filter((m) => m.tier === tierFilter);
    return shuffleWithSeed(list, shuffleSeed).slice(0, packSize);
  }, [tierFilter, packSize, shuffleSeed]);

  const movieSheets = useMemo(() => chunk(selectedMovies, 8), [selectedMovies]);

  // Generate local QR data URLs for visible printable movie cards
  useEffect(() => {
    if (!open || tab !== 'movies' || !includeQr) return;
    let cancelled = false;

    const run = async () => {
      const next: Record<string, string> = {};
      for (const movie of selectedMovies) {
        const payload: SecretCardPayload = {
          v: 1,
          lang: printLang,
          titleCa: movie.title.ca,
          titleEs: movie.title.es,
          titleOriginal: movie.title.original,
          year: movie.year,
          category: 'censored',
          submode: 'taboo',
          tabooCa: [...movie.taboo.ca],
          tabooEs: [...movie.taboo.es],
          hintCa: movie.iconicHint.ca,
          hintEs: movie.iconicHint.es,
          quoteCa: movie.clueQuoteOrSoundtrack.ca,
          quoteEs: movie.clueQuoteOrSoundtrack.es,
          durationSec: 75,
        };
        const url = defaultSyncTransport.buildSecretCardUrl(payload, printQrOverrideUrl);
        try {
          next[movie.id] = await QRCode.toDataURL(url, { width: 120, margin: 1 });
        } catch {
          // Ignore individual QR error
        }
      }
      if (!cancelled) setQrMap(next);
    };

    run();
    return () => {
      cancelled = true;
    };
  }, [open, tab, includeQr, selectedMovies, printLang, printQrOverrideUrl]);

  // 30-cell physical board track split across 2 joinable A4 pages (1..15 and 16..30)
  const boardCells = useMemo(() => {
    const pattern: Array<ChallengeCategory | 'director'> = [
      'performance',
      'censored',
      'visual',
      'dossier',
      'cast',
      'director',
    ];
    return Array.from({ length: 30 }, (_, idx) => {
      const num = idx + 1;
      if (num === 1) return { num, kind: 'start' as const };
      if (num === 30) return { num, kind: 'finale' as const };
      return { num, kind: pattern[(idx - 1) % pattern.length] };
    });
  }, []);

  const boardPage1 = boardCells.slice(0, 15);
  const boardPage2 = boardCells.slice(15, 30);

  return (
    <dialog
      ref={dialogRef}
      className="cinema-dialog dialog-wide print-studio-dialog"
      aria-labelledby="print-studio-title"
      onClose={onClose}
    >
      <div className="dialog-header no-print">
        <h2 id="print-studio-title">🖨️ {t.printTitle}</h2>
        <div className="row-wrap">
          <button type="button" className="btn btn-primary" onClick={() => window.print()}>
            <Printer size={18} aria-hidden="true" />
            {t.printBtn}
          </button>
          <button type="button" className="btn btn-icon btn-ghost" aria-label={t.closeBtn} onClick={onClose}>
            <X size={20} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="dialog-body">
        {/* Controls bar (hidden during window.print()) */}
        <div className="print-controls-bar cinema-card stack-sm" style={{ background: 'var(--bg-elevated)' }}>
          <div className="row-between">
            <div className="pill-group" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'director'}
                className={`btn ${tab === 'director' ? 'btn-gold' : ''}`}
                onClick={() => setTab('director')}
              >
                {t.printTabDirector}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'movies'}
                className={`btn ${tab === 'movies' ? 'btn-gold' : ''}`}
                onClick={() => setTab('movies')}
              >
                {t.printTabMovies}
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={tab === 'board'}
                className={`btn ${tab === 'board' ? 'btn-gold' : ''}`}
                onClick={() => setTab('board')}
              >
                {t.printTabBoard}
              </button>
            </div>

            <div className="row-wrap">
              <label className="row-wrap" style={{ gap: '0.4rem', fontSize: '0.88rem' }}>
                <span>{t.printLangLabel}:</span>
                <select
                  className="select-input"
                  style={{ inlineSize: 'auto' }}
                  value={printLang}
                  onChange={(e) => setPrintLang(e.target.value as Language)}
                >
                  <option value="ca">Català</option>
                  <option value="es">Castellano</option>
                </select>
              </label>
            </div>
          </div>

          {tab === 'movies' && (
            <div className="row-wrap" style={{ paddingBlockStart: '0.3rem' }}>
              <label className="row-wrap" style={{ gap: '0.4rem', fontSize: '0.88rem' }}>
                <span>{t.printTierLabel}:</span>
                <select
                  className="select-input"
                  style={{ inlineSize: 'auto' }}
                  value={tierFilter}
                  onChange={(e) => setTierFilter(e.target.value as 'all' | DifficultyTier)}
                >
                  <option value="all">{t.printAllTiers}</option>
                  <option value="family">{t.tiers.family.emoji} {t.tiers.family.label}</option>
                  <option value="blockbuster">{t.tiers.blockbuster.emoji} {t.tiers.blockbuster.label}</option>
                  <option value="cinephile">{t.tiers.cinephile.emoji} {t.tiers.cinephile.label}</option>
                </select>
              </label>

              <label className="row-wrap" style={{ gap: '0.4rem', fontSize: '0.88rem' }}>
                <span>{t.printPackSize}:</span>
                <select
                  className="select-input"
                  style={{ inlineSize: 'auto' }}
                  value={packSize}
                  onChange={(e) => setPackSize(Number(e.target.value))}
                >
                  {[8, 16, 24, 32, 48, 80].map((n) => (
                    <option key={n} value={n}>
                      {n} ({Math.ceil(n / 8)} A4)
                    </option>
                  ))}
                </select>
              </label>

              <label className="toggle-pill">
                <input
                  type="checkbox"
                  checked={includeQr}
                  onChange={(e) => setIncludeQr(e.target.checked)}
                />
                📱 {t.printIncludeQr}
              </label>

              <button
                type="button"
                className="btn"
                onClick={() => setShuffleSeed((s) => s + Math.floor(Math.random() * 997) + 1)}
              >
                <Shuffle size={15} aria-hidden="true" />
                {t.printShuffleBtn}
              </button>
            </div>
          )}

          {tab === 'movies' && includeQr && printQrOverrideUrl && (
            <p
              className="text-secondary"
              style={{
                fontSize: '0.82rem',
                padding: '0.45rem 0.7rem',
                borderRadius: 'var(--radius-sm)',
                background: 'var(--accent-gold-soft)',
              }}
            >
              ℹ️ {t.printLocalhostQrNote}
            </p>
          )}
        </div>

        {/* Printable A4 Sheets */}
        <div className="print-preview-area">
          {tab === 'director' &&
            directorSheets.map((sheet, sIdx) => (
              <section key={sIdx} className="print-sheet">
                <header className="print-sheet-header">
                  <strong>🎬 {t.appName} — {t.directorDeckTitle}</strong>
                  <span>A4 · {sIdx + 1}/{directorSheets.length}</span>
                </header>
                <div className="print-cards-grid">
                  {sheet.map((card) => (
                    <article key={card.instanceKey} className="print-card print-card-director">
                      <div className="print-card-head">
                        <div>
                          <div className="print-card-title">
                            {card.icon} {printLang === 'ca' ? card.title.ca : card.title.es}
                          </div>
                          <div className="print-card-sub">
                            {printLang === 'ca' ? 'Carta Tall del Director' : 'Carta Montaje del Director'}
                          </div>
                        </div>
                        <span className="print-card-tag">{t.appName}</span>
                      </div>
                      <p style={{ fontSize: '9pt', lineHeight: 1.38 }}>
                        {printLang === 'ca' ? card.effect.ca : card.effect.es}
                      </p>
                      <div className="print-card-foot">
                        {printLang === 'ca'
                          ? 'Juga aquesta carta sobre la taula abans o durant la prova.'
                          : 'Juega esta carta sobre la mesa antes o durante la prueba.'}
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            ))}

          {tab === 'movies' &&
            movieSheets.map((sheet, sIdx) => (
              <section key={sIdx} className="print-sheet">
                <header className="print-sheet-header">
                  <strong>🎟️ {t.appName} — {t.printTabMovies}</strong>
                  <span>A4 · {sIdx + 1}/{movieSheets.length}</span>
                </header>
                <div className="print-cards-grid">
                  {sheet.map((movie) => {
                    const localTitle = printLang === 'ca' ? movie.title.ca : movie.title.es;
                    const taboo = printLang === 'ca' ? movie.taboo.ca : movie.taboo.es;
                    const hint = printLang === 'ca' ? movie.iconicHint.ca : movie.iconicHint.es;
                    return (
                      <article key={movie.id} className="print-card">
                        <div className="print-card-head">
                          <div>
                            <div className="print-card-title">{localTitle}</div>
                            <div className="print-card-sub">
                              {movie.year} · {movie.director}
                              {movie.title.original !== localTitle ? ` (${movie.title.original})` : ''}
                            </div>
                          </div>
                          <span className="print-card-tag">
                            {t.tiers[movie.tier].emoji} {movie.year}
                          </span>
                        </div>

                        <div className="print-card-body-split">
                          <ul className="print-taboo-list">
                            {taboo.map((w) => (
                              <li key={w}>✕ {w}</li>
                            ))}
                          </ul>
                          {includeQr && qrMap[movie.id] && (
                            <div className="print-qr-box">
                              <img src={qrMap[movie.id]} alt={`QR ${localTitle}`} />
                            </div>
                          )}
                        </div>

                        <div className="print-card-foot">
                          <strong>💡</strong> {hint}
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            ))}

          {tab === 'board' && (
            <>
              <section className="print-sheet">
                <header className="print-sheet-header">
                  <strong>🗺️ {t.appName} — {t.boardTitle} (Part 1 / 2)</strong>
                  <span>{printLang === 'ca' ? 'Uneix amb la Part 2 per formar un tauler A3' : 'Une con la Parte 2 para formar un tablero A3'}</span>
                </header>
                <div className="print-board-track">
                  {boardPage1.map((cell) => {
                    const bg = BOARD_CELL_COLORS[cell.kind];
                    const label =
                      cell.kind === 'start'
                        ? printLang === 'ca' ? '🎬 SORTIDA' : '🎬 SALIDA'
                        : cell.kind === 'director'
                          ? printLang === 'ca' ? '🃏 CATIFA VERMELLA' : '🃏 ALFOMBRA ROJA'
                          : cell.kind === 'finale'
                            ? '🏆 GRAN ESTRENA'
                            : `${CATEGORY_ICONS[cell.kind]} ${t.categories[cell.kind].name}`;
                    return (
                      <div key={cell.num} className="print-board-cell">
                        <span className="print-board-cell-num">#{cell.num}</span>
                        <span className="print-board-cell-cat" style={{ background: bg }}>
                          {label}
                        </span>
                        <small style={{ fontSize: '6.8pt', color: '#555' }}>
                          {cell.kind === 'director'
                            ? printLang === 'ca'
                              ? 'Roba carta Director'
                              : 'Roba carta Director'
                            : cell.kind === 'start'
                              ? printLang === 'ca'
                                ? '1, 2, 3, acció!'
                                : '1, 2, 3, ¡acción!'
                              : cell.kind === 'finale'
                                ? '🏆'
                                : t.categories[cell.kind].shortDesc}
                        </small>
                      </div>
                    );
                  })}
                </div>
              </section>

              <section className="print-sheet">
                <header className="print-sheet-header">
                  <strong>🗺️ {t.appName} — {t.boardTitle} (Part 2 / 2 + Fitxes)</strong>
                  <span>{printLang === 'ca' ? 'Retalla els peons i les vitrines d’Oscars' : 'Recorta los peones y vitrinas de Óscar'}</span>
                </header>
                <div className="print-board-track">
                  {boardPage2.map((cell) => {
                    const bg = BOARD_CELL_COLORS[cell.kind];
                    const label =
                      cell.kind === 'finale'
                        ? printLang === 'ca' ? '🏆 GRAN ESTRENA' : '🏆 GRAN ESTRENO'
                        : cell.kind === 'director'
                          ? printLang === 'ca' ? '🃏 CATIFA VERMELLA' : '🃏 ALFOMBRA ROJA'
                          : cell.kind === 'start'
                            ? '🎬 SORTIDA'
                            : `${CATEGORY_ICONS[cell.kind]} ${t.categories[cell.kind].name}`;
                    return (
                      <div key={cell.num} className="print-board-cell">
                        <span className="print-board-cell-num">#{cell.num}</span>
                        <span className="print-board-cell-cat" style={{ background: bg }}>
                          {label}
                        </span>
                        <small style={{ fontSize: '6.8pt', color: '#555' }}>
                          {cell.kind === 'finale'
                            ? printLang === 'ca'
                              ? 'Supera la prova final per guanyar la Gala!'
                              : '¡Supera la prueba final para ganar la Gala!'
                            : cell.kind === 'director'
                              ? printLang === 'ca'
                                ? 'Roba carta Director'
                                : 'Roba carta Director'
                              : cell.kind === 'start'
                                ? ''
                                : t.categories[cell.kind].shortDesc}
                        </small>
                      </div>
                    );
                  })}
                </div>

                <div className="print-tokens-row">
                  {['🎬 Equip 1', '🍿 Equip 2', '🏆 Equip 3', '🎞️ Equip 4'].map((label) => (
                    <div key={label} className="print-token-box">
                      <strong>{label}</strong>
                      <div style={{ marginBlockStart: '2mm', letterSpacing: '2px' }}>
                        {CATEGORY_ORDER.map((c) => CATEGORY_ICONS[c]).join(' ')}
                      </div>
                      <small style={{ fontSize: '6.5pt', color: '#666' }}>
                        {printLang === 'ca' ? 'Marca les 5 Estatuetes' : 'Marca las 5 Estatuillas'}
                      </small>
                    </div>
                  ))}
                </div>
              </section>
            </>
          )}
        </div>
      </div>
    </dialog>
  );
}
