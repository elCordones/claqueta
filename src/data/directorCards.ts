import { DirectorCard } from '../types/game';

export const DIRECTOR_CARDS: DirectorCard[] = [
  {
    id: 'oscar-steal',
    icon: '🏆',
    timing: 'after_fail',
    title: { ca: 'Robatori d’Oscar', es: 'Robo de Óscar' },
    effect: {
      ca: 'Si l’equip actiu falla la prova, el teu equip té prioritat absoluta per intentar el rebot i sumar +2 punts.',
      es: 'Si el equipo activo falla la prueba, tu equipo tiene prioridad absoluta para intentar el rebote y sumar +2 puntos.'
    },
    copies: 3
  },
  {
    id: 'fast-camera',
    icon: '⏩',
    timing: 'before_turn',
    title: { ca: 'Càmera Ràpida (x2)', es: 'Cámara Rápida (x2)' },
    effect: {
      ca: 'Juga la teva prova amb la meitat de temps (o màxim 3 pistes). Si l’encerteu, la puntuació es multiplica per 2!',
      es: 'Juega tu prueba con la mitad de tiempo (o máximo 3 pistas). ¡Si acertáis, la puntuación se multiplica por 2!'
    },
    copies: 3
  },
  {
    id: 'legal-spoiler',
    icon: '🔍',
    timing: 'during_turn',
    title: { ca: 'Spoiler Legal', es: 'Spoiler Legal' },
    effect: {
      ca: 'Obre una pista o fotograma addicional completament GRATIS, sense perdre cap punt de la recompensa.',
      es: 'Abre una pista o fotograma adicional completamente GRATIS, sin perder ningún punto de la recompensa.'
    },
    copies: 3
  },
  {
    id: 'directors-cut',
    icon: '🎞️',
    timing: 'before_turn',
    title: { ca: 'Tall del Director', es: 'Montaje del Director' },
    effect: {
      ca: 'Canvia la pel·lícula o la categoria d’aquest torn per una altra que tu triïs, sense gastar tiquet de Canvi de Bobina.',
      es: 'Cambia la película o la categoría de este turno por otra que tú elijas, sin gastar ticket de Cambio de Bobina.'
    },
    copies: 3
  },
  {
    id: 'critic-block',
    icon: '🚫',
    timing: 'before_turn',
    title: { ca: 'Bloqueig de Crítica', es: 'Bloqueo de Crítica' },
    effect: {
      ca: 'Juga-la contra un equip rival abans del seu torn: no podran fer servir comodins ni demanar l’última pista.',
      es: 'Juégala contra un equipo rival antes de su turno: no podrán usar comodines ni pedir la última pista.'
    },
    copies: 2
  },
  {
    id: 'double-feature',
    icon: '🎬',
    timing: 'after_fail',
    title: { ca: 'Doble Sessió', es: 'Sesión Doble' },
    effect: {
      ca: 'Després d’encertar el teu torn, pots jugar un segon torn seguit immediatament (sense risc de perdre els punts anteriors).',
      es: 'Tras acertar tu turno, puedes jugar un segundo turno seguido inmediatamente (sin riesgo de perder los puntos anteriores).'
    },
    copies: 2
  },
  {
    id: 'academy-var',
    icon: '📽️',
    timing: 'during_turn',
    title: { ca: 'VAR de l’Acadèmia', es: 'VAR de la Academia' },
    effect: {
      ca: 'Guanya +20 segons extra al cronòmetre o una segona oportunitat immediata si heu fallat un intent al cercador.',
      es: 'Gana +20 segundos extra en el cronómetro o una segunda oportunidad inmediata si habéis fallado un intento.'
    },
    copies: 2
  },
  {
    id: 'silent-cinema',
    icon: '🎩',
    timing: 'before_turn',
    title: { ca: 'Cinema Mut', es: 'Cine Mudo' },
    effect: {
      ca: 'Converteix la prova de l’equip rival en Mímica obligatòria! Si la superen, guanyen +1 punt extra de mèrit.',
      es: '¡Convierte la prueba del equipo rival en Mímica obligatoria! Si la superan, ganan +1 punto extra de mérito.'
    },
    copies: 2
  },
  {
    id: 'red-carpet-swap',
    icon: '🌟',
    timing: 'before_turn',
    title: { ca: 'Canvi de Repartiment', es: 'Cambio de Reparto' },
    effect: {
      ca: 'Tria quin jugador concret de l’equip rival haurà d’actuar o explicar la pel·lícula en aquest torn.',
      es: 'Elige qué jugador concreto del equipo rival deberá actuar o explicar la película en este turno.'
    },
    copies: 2
  },
  {
    id: 'standing-ovation',
    icon: '👏',
    timing: 'anytime',
    title: { ca: 'Ovació del Públic', es: 'Ovación del Público' },
    effect: {
      ca: 'Si el teu equip encerta una prova amb puntuació màxima (5 punts) o en menys de 20 segons, suma +2 punts d’aplaudiment!',
      es: 'Si tu equipo acierta una prueba con puntuación máxima (5 puntos) o en menos de 20 segundos, ¡suma +2 puntos extra!'
    },
    copies: 2
  }
];

/** Expands copies into a full 24-card deck */
export function buildFullDirectorDeck(): Array<DirectorCard & { instanceKey: string }> {
  const deck: Array<DirectorCard & { instanceKey: string }> = [];
  for (const card of DIRECTOR_CARDS) {
    for (let i = 1; i <= card.copies; i++) {
      deck.push({ ...card, instanceKey: `${card.id}-${i}` });
    }
  }
  return deck;
}
