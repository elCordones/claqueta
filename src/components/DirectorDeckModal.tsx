import { useEffect, useRef, useState } from 'react';
import { Shuffle, X } from 'lucide-react';
import { DirectorCard, Language } from '../types/game';
import { DIRECTOR_CARDS } from '../data/directorCards';
import { TRANSLATIONS } from '../i18n/translations';
import { sfx } from '../utils/soundEffects';

interface DirectorDeckModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

export function DirectorDeckModal({ open, lang, onClose }: DirectorDeckModalProps) {
  const t = TRANSLATIONS[lang];
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [drawn, setDrawn] = useState<DirectorCard | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  const drawRandom = () => {
    sfx.playClapper();
    const card = DIRECTOR_CARDS[Math.floor(Math.random() * DIRECTOR_CARDS.length)];
    setDrawn(card);
  };

  return (
    <dialog
      ref={dialogRef}
      className="cinema-dialog"
      aria-labelledby="director-deck-title"
      onClose={onClose}
    >
      <div className="dialog-header">
        <h2 id="director-deck-title">🃏 {t.directorDeckTitle}</h2>
        <button type="button" className="btn btn-icon btn-ghost" aria-label={t.closeBtn} onClick={onClose}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="dialog-body text-center">
        <p className="text-secondary">
          {lang === 'ca'
            ? 'Roba una carta especial de «Tall del Director» per alterar la partida (també les pots imprimir físicament a l’Estudi d’Impressió A4!).'
            : 'Roba una carta especial de «Montaje del Director» para alterar la partida (¡también puedes imprimirlas físicamente en el Estudio A4!).'}
        </p>

        <div>
          <button type="button" className="btn btn-gold btn-lg" onClick={drawRandom}>
            <Shuffle size={18} aria-hidden="true" />
            {t.directorDeckDrawBtn}
          </button>
        </div>

        {drawn && (
          <article className="cinema-card cinema-card-gold stack-sm" style={{ background: 'var(--bg-elevated)' }}>
            <div style={{ fontSize: '3rem' }}>{drawn.icon}</div>
            <h3 style={{ color: 'var(--accent-gold)', fontSize: '1.9rem' }}>
              {lang === 'ca' ? drawn.title.ca : drawn.title.es}
            </h3>
            <p style={{ fontSize: '1.05rem' }}>{lang === 'ca' ? drawn.effect.ca : drawn.effect.es}</p>
          </article>
        )}

        <div className="row-wrap" style={{ justifyContent: 'flex-end' }}>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            {t.closeBtn}
          </button>
        </div>
      </div>
    </dialog>
  );
}
