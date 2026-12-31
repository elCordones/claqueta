import { ChallengeSubmode, Language } from '../types/game';

interface ChallengeHelpStripProps {
  submode: ChallengeSubmode;
  lang: Language;
}

const CONTEXT_BULLETS: Record<ChallengeSubmode, { ca: string[]; es: string[] }> = {
  mime: {
    ca: [
      'Només l’actor/actriu coneix el títol secret i l’ha de representar amb gestos (sense parlar ni fer sons) abans que el cronòmetre arribi a 0.',
      'Si el vostre equip l’encerta a la primera meitat del temps sumeu 4 punts; a la segona meitat, 3 punts (més l’Estatueta de la categoria!).',
      'Si qui actua no ha vist mai la pel·lícula, pot prémer «Canvi de Bobina» 🎞️ per canviar-la gratis per una altra sense perdre el torn.',
    ],
    es: [
      'Solo el actor/actriz conoce el título secreto y debe representarlo con gestos (sin hablar ni hacer sonidos) antes de que el cronómetro llegue a 0.',
      'Si vuestro equipo acierta en la primera mitad del tiempo sumáis 4 puntos; en la segunda mitad, 3 puntos (¡más la Estatuilla de la categoría!).',
      'Si quien actúa nunca ha visto la película, puede pulsar «Cambio de Bobina» 🎞️ para cambiarla gratis por otra sin perder el turno.',
    ],
  },
  quote_hum: {
    ca: [
      'L’actor/actriu pot taral·lejar la banda sonora o fer la veu d’un tràiler/escena sense dir cap paraula del títol ni noms propis de personatges.',
      'Encertar ràpid suma 4 punts (3 punts a la segona meitat) i l’Estatueta d’Interpretació.',
      'No la coneixeu? Feu servir el comodí «Canvi de Bobina» 🎞️ per passar a una altra pel·lícula gratis.',
    ],
    es: [
      'El actor/actriz puede tararear la banda sonora o interpretar un tráiler/escena sin decir palabras del título ni nombres propios.',
      'Acertar rápido suma 4 puntos (3 puntos en la segunda mitad) y la Estatuilla de Interpretación.',
      '¿No la conocéis? Usad el comodín «Cambio de Bobina» 🎞️ para cambiar a otra película gratis.',
    ],
  },
  taboo: {
    ca: [
      'Explica la pel·lícula parlant al teu equip, però sense pronunciar cap de les 5 paraules prohibides ni paraules del títol.',
      'Un rival pot obrir les 5 paraules Tabú a la pantalla (o al mòbil) per vigilar i prémer «Ha dit Tabú! 🚨» si s’escapa alguna paraula prohibida.',
      'Si no saps de què va la pel·lícula, prem «Canvi de Bobina» 🎞️ per canviar-la gratis per una altra.',
    ],
    es: [
      'Explica la película hablando a tu equipo, pero sin pronunciar ninguna de las 5 palabras prohibidas ni palabras del título.',
      'Un rival puede ver las 5 palabras Tabú en pantalla para vigilar y pulsar «¡Dijo Tabú! 🚨» si se escapa alguna palabra prohibida.',
      'Si no conoces la película, pulsa «Cambio de Bobina» 🎞️ para cambiarla gratis por otra.',
    ],
  },
  one_word: {
    ca: [
      'Qui té la carta secreta només pot dir UNA sola paraula pista (ex.: «Iceberg»). Després de cada paraula, l’equip fa un intent en veu alta.',
      'Si fallen, prem «Dir una altra paraula (-1 pt)» i diga’n una segona. Encertar a la 1a paraula val 5 punts; a la 5a, 1 punt!',
      'Pots fer servir «Canvi de Bobina» 🎞️ si no coneixes el film per canviar-lo gratis.',
    ],
    es: [
      'Quien tiene la carta secreta solo puede decir UNA palabra pista (ej.: «Iceberg»). Tras cada palabra, el equipo dice un intento.',
      'Si fallan, pulsa «Decir otra palabra (-1 pt)» y di una segunda. ¡Acertar con 1 palabra vale 5 puntos; con 5 palabras, 1 punto!',
      'Puedes usar «Cambio de Bobina» 🎞️ si no conoces el film para cambiarlo gratis.',
    ],
  },
  framed: {
    ca: [
      'Comenceu veient el fotograma #1 (val 5 punts). Si el sabeu, escriviu-lo al cercador (en català, castellà o anglès!) o useu el Mode Sofà TV.',
      'Cada intent fallit o cada fotograma extra que destapeu baixa la recompensa 1 punt (5 → 4 → 3 → 2 → 1 pt).',
      'Si esgoten els 5 fotogrames sense encertar, s’obre el Rebot ⚡ perquè un altre equip pugui robar +2 punts!',
    ],
    es: [
      'Empezáis viendo el fotograma #1 (vale 5 puntos). Si lo sabéis, escribidlo en el buscador (en español, catalán o inglés) o usad el Modo Sofá TV.',
      'Cada intento fallido o cada fotograma extra que destapéis baja la recompensa 1 punto (5 → 4 → 3 → 2 → 1 pt).',
      '¡Si agotais los 5 fotogramas sin acertar, se abre el Rebote ⚡ para que otro equipo robe +2 puntos!',
    ],
  },
  poster_blur: {
    ca: [
      'El cartell comença molt desenfocat (5 punts) i cada 6 segons s’enfoca un nivell més baixant 1 punt (5 → 4 → 3 → 2 → 1 pt).',
      'Quan reconegueu la pel·lícula, premeu el 🔔 BRUNZIDOR (o la tecla ESPAI al PC): això congela el desenfocament i els punts, i desbloqueja la caixa per respondre!',
      'Si falleu la resposta o dubteu, el cartell torna a enfocar-se un nivell més (-1 pt). Al nivell 5 (1 pt) s’atura automàticament per a l’últim intent.',
    ],
    es: [
      'El cartel empieza muy desenfocado (5 puntos) y cada 6 segundos se enfoca un nivel más bajando 1 punto (5 → 4 → 3 → 2 → 1 pt).',
      'Cuando reconozcáis la película, pulsad el 🔔 TIMBRE (o la tecla ESPACIO en PC): eso congela el desenfoque y los puntos, ¡y desbloquea la caja para responder!',
      'Si falláis la respuesta o dudáis, el cartel vuelve a enfocarse un nivel más (-1 pt). En el nivel 5 (1 pt) se detiene automáticamente para el último intento.',
    ],
  },
  screendle: {
    ca: [
      'Teniu 5 sobres confidencials (Any/Gènere → Direcció → Protagonistes → Pista icònica → Sinopsi censurada).',
      'Com menys sobres obriu abans d’encertar el títol, més punts guanyeu (5 pts amb el 1r sobre, baixant fins a 1 pt amb els 5 oberts).',
      'Podeu escriure el títol en català, castellà o original, o clicar «Mode Sofà TV» per validar la resposta en veu alta.',
    ],
    es: [
      'Tenéis 5 sobres confidenciales (Año/Género → Dirección → Protagonistas → Pista icónica → Sinopsis censurada).',
      'Cuantos menos sobres abráis antes de acertar el título, más puntos ganáis (5 pts con el 1.er sobre, bajando hasta 1 pt con los 5 abiertos).',
      'Podéis escribir el título en español, catalán u original, o pulsar «Modo Sofá TV» para validar la respuesta en voz alta.',
    ],
  },
  actorle_link: {
    ca: [
      'Heu d’endevinar quina pel·lícula protagonitzen junts aquests intèrprets. A cada pista extra es destapen més actors i títols censurats de la seva filmografia (5→1 pts).',
      'Si escriviu una pel·lícula al cercador i no és la correcta, us donarà pistes d’any (més antiga ↓ / més recent ↑), gènere compartit i director!',
      'També podeu usar «Canvi de Bobina» 🎞️ (comodí gratuït) o validar oralment amb el Mode Sofà TV.',
    ],
    es: [
      'Debéis adivinar qué película protagonizan juntos estos intérpretes. Con cada pista extra se destapan más actores y títulos censurados (5→1 pts).',
      'Si escribís una película en el buscador y no es la correcta, os dará pistas de año (más antigua ↓ / más reciente ↑), género compartido y director.',
      'También podéis usar «Cambio de Bobina» 🎞️ (comodín gratuito) o validar oralmente con el Modo Sofá TV.',
    ],
  },
};

export function ChallengeHelpStrip({ submode, lang }: ChallengeHelpStripProps) {
  const bullets = CONTEXT_BULLETS[submode][lang];
  return (
    <details className="challenge-help-details">
      <summary>
        ❓ {lang === 'ca' ? 'Com funciona aquesta prova i els comodins?' : '¿Cómo funciona esta prueba y los comodines?'}
      </summary>
      <ul>
        {bullets.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>
    </details>
  );
}
