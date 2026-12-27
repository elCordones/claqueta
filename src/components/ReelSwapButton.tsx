import { useId } from 'react';
import { HelpCircle, RefreshCw } from 'lucide-react';
import { Language } from '../types/game';

interface ReelSwapButtonProps {
  left: number;
  lang: Language;
  onSwap: () => void;
}

/**
 * Self-explanatory «Canvi de Bobina» wildcard button with native Popover API help.
 */
export function ReelSwapButton({ left, lang, onSwap }: ReelSwapButtonProps) {
  const popId = useId();
  if (left <= 0) return null;

  const isCa = lang === 'ca';
  const label = isCa
    ? `Canvi de Bobina · Canviar pel·lícula (${left})`
    : `Cambio de Bobina · Cambiar película (${left})`;
  const titleText = isCa
    ? 'Comodí gratuït: canvia aquesta pel·lícula per una altra nova sense perdre el torn ni punts'
    : 'Comodín gratuito: cambia esta película por otra nueva sin perder el turno ni puntos';

  return (
    <span className="row-wrap" style={{ gap: '0.3rem', display: 'inline-flex' }}>
      <button type="button" className="btn" title={titleText} onClick={onSwap}>
        <RefreshCw size={15} aria-hidden="true" />
        <span>{label}</span>
      </button>
      <button
        type="button"
        className="btn btn-icon btn-ghost"
        style={{ minInlineSize: '32px', minBlockSize: '32px', padding: '0.25rem' }}
        popovertarget={popId}
        aria-label={isCa ? 'Què és el Canvi de Bobina?' : '¿Qué es el Cambio de Bobina?'}
        title={isCa ? 'Què és el Canvi de Bobina?' : '¿Qué es el Cambio de Bobina?'}
      >
        <HelpCircle size={16} aria-hidden="true" />
      </button>
      <div id={popId} popover="auto" className="cinema-popover">
        <strong className="text-gold">🎞️ {isCa ? 'Què és el Canvi de Bobina?' : '¿Qué es el Cambio de Bobina?'}</strong>
        <p style={{ marginBlockStart: '0.35rem', fontSize: '0.88rem' }}>
          {isCa
            ? `És un comodí gratuït del teu equip! Si no has vist o no coneixes la pel·lícula que t'ha tocat, prem-lo per treure una altra pel·lícula a l'atzar sense perdre el torn ni punts. Et queden ${left} tiquet(s) per a tota la partida.`
            : `¡Es un comodín gratuito de tu equipo! Si no has visto o no conoces la película que te ha tocado, púlsalo para sacar otra al azar sin perder el turno ni puntos. Te quedan ${left} ticket(s) para toda la partida.`}
        </p>
      </div>
    </span>
  );
}
