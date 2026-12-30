import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { Language } from '../types/game';
import { CATEGORY_ICONS, CATEGORY_ORDER, CATEGORY_SUBMODES, TRANSLATIONS } from '../i18n/translations';

interface RulesModalProps {
  open: boolean;
  lang: Language;
  onClose: () => void;
}

type RulesTab = 'overview' | 'challenges' | 'wildcards' | 'devices';

export function RulesModal({ open, lang, onClose }: RulesModalProps) {
  const t = TRANSLATIONS[lang];
  const isCa = lang === 'ca';
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [tab, setTab] = useState<RulesTab>('overview');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return (
    <dialog
      ref={dialogRef}
      className="cinema-dialog dialog-wide"
      aria-labelledby="rules-dialog-title"
      onClose={onClose}
    >
      <div className="dialog-header">
        <h2 id="rules-dialog-title">📖 {t.rulesTitle}</h2>
        <button type="button" className="btn btn-icon btn-ghost" aria-label={t.closeBtn} onClick={onClose}>
          <X size={20} aria-hidden="true" />
        </button>
      </div>

      <div className="dialog-body">
        <div className="pill-group" role="tablist">
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'overview'}
            className={`btn ${tab === 'overview' ? 'btn-gold' : ''}`}
            onClick={() => setTab('overview')}
          >
            🎬 {isCa ? '1. Dinàmica i Modes' : '1. Dinámica y Modos'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'challenges'}
            className={`btn ${tab === 'challenges' ? 'btn-gold' : ''}`}
            onClick={() => setTab('challenges')}
          >
            🎭 {isCa ? '2. Totes les Proves' : '2. Todas las Pruebas'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'wildcards'}
            className={`btn ${tab === 'wildcards' ? 'btn-gold' : ''}`}
            onClick={() => setTab('wildcards')}
          >
            🎞️ {isCa ? '3. Brunzidor, Bobina i Rebot' : '3. Timbre, Bobina y Rebote'}
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={tab === 'devices'}
            className={`btn ${tab === 'devices' ? 'btn-gold' : ''}`}
            onClick={() => setTab('devices')}
          >
            📺 {isCa ? '4. PC, TV (QR) i Imprimible' : '4. PC, TV (QR) e Imprimible'}
          </button>
        </div>

        {/* TAB 1: OVERVIEW & MODES */}
        {tab === 'overview' && (
          <div className="stack-md">
            <div className="envelope-card stack-sm">
              <h3>🎯 {isCa ? 'Objectiu del joc' : 'Objetivo del juego'}</h3>
              <p className="text-secondary">
                {isCa
                  ? '«Claqueta» és un joc per torns (per equips o individual) on a cada ronda heu d’endevinar el títol d’una pel·lícula a través de 5 tipus de proves diferents. El cercador accepta títols indistintament en Català, Castellà o Idioma Original (i perdona accents o petits errors!).'
                  : '«Claqueta» es un juego por turnos (por equipos o individual) donde en cada ronda debéis adivinar el título de una película mediante 5 tipos de pruebas distintas. El buscador acepta títulos en Español, Catalán u Original (¡y perdona acentos o pequeños errores!).'}
              </p>
            </div>

            <div className="stack-sm">
              <h3>🏆 {isCa ? 'Els 3 Modes de Partida' : 'Los 3 Modos de Partida'}</h3>
              <div className="envelope-card">
                <strong>{t.modes.oscars_gala.title}</strong>
                <p className="text-secondary" style={{ fontSize: '0.92rem' }}>
                  {isCa
                    ? 'Cada equip té una vitrina de 5 Estatuetes (una per cada categoria de prova). Cada vegada que encerteu el vostre torn, guanyeu l’Estatueta d’aquella categoria. En aconseguir les 5, jugueu la «Gran Estrena Final»: si la supereu, guanyeu la Gala!'
                    : 'Cada equipo tiene una vitrina de 5 Estatuillas (una por cada categoría de prueba). Cada vez que acertáis vuestro turno, ganáis esa Estatuilla. Al reunir las 5, jugáis el «Gran Estreno Final»: ¡si lo superáis, ganáis la Gala!'}
                </p>
              </div>
              <div className="envelope-card">
                <strong>{t.modes.quick.title}</strong>
                <p className="text-secondary" style={{ fontSize: '0.92rem' }}>
                  {isCa
                    ? 'Partida àgil on trieu el nombre de rondes (3 a 15) o una meta de punts (15 a 50 pts). Com menys pistes necessiteu o més ràpid encerteu, més punts sumeu (fins a 5 punts per torn, o el doble amb Càmera Ràpida x2!).'
                    : 'Partida ágil donde elegís el número de rondas (3 a 15) o una meta de puntos (15 a 50 pts). Cuantas menos pistas necesitéis o más rápido acertéis, más puntos sumáis (hasta 5 puntos por turno, ¡o el doble con Cámara Rápida x2!).'}
                </p>
              </div>
              <div className="envelope-card">
                <strong>{t.modes.board_companion.title}</strong>
                <p className="text-secondary" style={{ fontSize: '0.92rem' }}>
                  {isCa
                    ? 'Pensat per jugar amb el tauler físic imprès «Passeig de la Fama» sobre la taula. Tireu un dau físic, moveu el peó i toqueu a la pantalla la casella del color on hàgiu caigut per llançar la prova!'
                    : 'Pensado para jugar con el tablero físico impreso «Paseo de la Fama» sobre la mesa. Tirad un dado físico, moved el peón y tocad en pantalla la casilla del color correspondiente.'}
                </p>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ALL 5 CATEGORIES & 8 SUBMODES */}
        {tab === 'challenges' && (
          <div className="stack-sm">
            {CATEGORY_ORDER.map((cat) => (
              <div key={cat} className="envelope-card stack-sm">
                <div className="row-wrap">
                  <span className={`cat-badge cat-${cat}`}>
                    {CATEGORY_ICONS[cat]} {t.categories[cat].name}
                  </span>
                </div>
                <ul style={{ margin: 0, paddingInlineStart: '1.2rem', display: 'grid', gap: '0.45rem', fontSize: '0.92rem' }}>
                  {CATEGORY_SUBMODES[cat].map((sm) => (
                    <li key={sm}>
                      <strong>{t.submodes[sm].name}:</strong>{' '}
                      <span className="text-secondary">{t.submodes[sm].instruction}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        )}

        {/* TAB 3: BUZZER, REEL SWAP, REBOUND, DIRECTOR CARDS */}
        {tab === 'wildcards' && (
          <div className="stack-sm">
            <div className="envelope-card" style={{ borderColor: 'var(--cat-visual)' }}>
              <strong style={{ fontSize: '1.05rem', color: 'var(--accent-gold)' }}>
                🔔 {isCa ? 'Com funciona el BRUNZIDOR a «Cartell Desenfocat»?' : '¿Cómo funciona el TIMBRE en «Cartel Desenfocado»?'}
              </strong>
              <ol style={{ margin: '0.45rem 0 0', paddingInlineStart: '1.25rem', display: 'grid', gap: '0.35rem', fontSize: '0.92rem' }}>
                <li>
                  {isCa
                    ? 'El cartell oficial (sense el títol escrit!) apareix molt borrosament al Nivell 1 (val 5 punts) i es va enfocant automàticament un pas cada 6 segons (5 → 4 → 3 → 2 → 1 punt).'
                    : 'El cartel oficial (¡sin el título escrito!) aparece muy borroso en el Nivel 1 (vale 5 puntos) y se enfoca automáticamente un paso cada 6 segundos (5 → 4 → 3 → 2 → 1 punto).'}
                </li>
                <li>
                  {isCa
                    ? 'Mentre s’enfoca, la caixa de resposta està bloquejada. En el segon exacte que reconegueu la pel·lícula, premeu el botó «🔔 BRUNZIDOR!» (o la tecla ESPAI al PC) per congelar el desenfocament i els punts actuals!'
                    : 'Mientras se enfoca, la caja de respuesta está bloqueada. En el instante en que reconozcáis la película, pulsad «🔔 ¡TIMBRE!» (o la tecla ESPACIO en PC) para congelar el desenfoque y los puntos actuales.'}
                </li>
                <li>
                  {isCa
                    ? 'Un cop congelat, escriviu el títol o comproveu-lo oralment. Si falleu o dubteu, el cartell es descongela i avança al següent nivell més nítid (-1 punt).'
                    : 'Una vez congelado, escribid el título o comprobadlo en voz alta. Si falláis o dudáis, el cartel se descongela y avanza al siguiente nivel más nítido (-1 punto).'}
                </li>
              </ol>
            </div>

            <div className="envelope-card" style={{ borderColor: 'var(--accent-gold)' }}>
              <strong style={{ fontSize: '1.05rem', color: 'var(--accent-gold)' }}>
                🎞️ {isCa ? 'Què és el «Canvi de Bobina»?' : '¿Qué es el «Cambio de Bobina»?'}
              </strong>
              <p className="text-secondary" style={{ fontSize: '0.92rem', marginBlockStart: '0.3rem' }}>
                {isCa
                  ? 'És el comodí gratuït de canvi de pel·lícula de cada equip (per defecte 2 tiquets per partida, configurable al Vestíbul). Si a l’actor o a l’equip li toca una pel·lícula que no ha vist mai i no sap com fer-ne mímica o explicar-la, pot prémer «Canvi de Bobina» per treure una pel·lícula nova a l’atzar sense perdre el torn ni punts!'
                  : 'Es el comodín gratuito de cambio de película de cada equipo (por defecto 2 tickets por partida, configurable en el Vestíbulo). Si al actor o equipo le toca una película que nunca ha visto, puede pulsar «Cambio de Bobina» para sacar otra nueva al azar sin perder el turno ni puntos.'}
              </p>
            </div>

            <div className="envelope-card">
              <strong style={{ fontSize: '1.05rem', color: 'var(--accent-gold)' }}>
                ⚡ {isCa ? 'El Rebot (1 únic intent · +2 punts)' : 'El Rebote (1 único intento · +2 puntos)'}
              </strong>
              <p className="text-secondary" style={{ fontSize: '0.92rem', marginBlockStart: '0.3rem' }}>
                {isCa
                  ? 'Si l’equip actiu esgota el temps, falla tots els intents o pronuncia una paraula Tabú, s’obre una oportunitat de Rebot d’1 sol intent per a la resta d’equips: qui l’encerti suma +2 punts (o +4 si hi havia Càmera Ràpida x2, sense llevar Estatueta).'
                  : 'Si el equipo activo agota el tiempo, falla todos los intentos o pronuncia una palabra Tabú, se abre una oportunidad de Rebote de 1 solo intento para el resto de equipos: quien acierte suma +2 puntos (o +4 si había Cámara Rápida x2, sin quitar Estatuilla).'}
              </p>
            </div>

            <div className="envelope-card">
              <strong style={{ fontSize: '1.05rem', color: 'var(--accent-gold)' }}>
                ⏩ {isCa ? 'Càmera Ràpida (x2) i Cartes «Tall del Director»' : 'Cámara Rápida (x2) y Cartas «Montaje del Director»'}
              </strong>
              <p className="text-secondary" style={{ fontSize: '0.92rem', marginBlockStart: '0.3rem' }}>
                {isCa
                  ? 'A la claqueta d’inici de torn podeu activar «Càmera Ràpida (x2)» per jugar amb la meitat de temps a canvi de doblar la puntuació. A més, amb el botó «Cartes Director» (o imprimint les 24 cartes físiques) podeu afegir girs divertits sobre la taula.'
                  : 'En la claqueta de inicio de turno podéis activar «Cámara Rápida (x2)» para jugar con la mitad de tiempo a cambio de doblar la puntuación. Además, con «Cartas Director» (o imprimiendo las 24 cartas físicas) podéis añadir giros sobre la mesa.'}
              </p>
            </div>
          </div>
        )}

        {/* TAB 4: DEVICES & PRINT */}
        {tab === 'devices' && (
          <div className="stack-sm">
            <div className="envelope-card">
              <strong>💻📱 {isCa ? 'Al PC o Tauleta (Mode «Passa la Claqueta»)' : 'En PC o Tablet (Modo «Pasa la Claqueta»)'}</strong>
              <p className="text-secondary" style={{ fontSize: '0.92rem', marginBlockStart: '0.3rem' }}>
                {isCa
                  ? 'En proves secretes (Mímica, Tabú, 1 Paraula, Cita/BSO), feu servir la pestanya «👆 Mantén Premut»: només qui actua prem el botó per veure el títol i, en deixar anar el dit o ratolí, la pantalla es torna a tapar automàticament.'
                  : 'En pruebas secretas (Mímica, Tabú, 1 Palabra, Cita/BSO), usad la pestaña «👆 Mantén Pulsado»: solo quien actúa pulsa para ver el título y, al soltar, se vuelve a ocultar al instante.'}
              </p>
            </div>

            <div className="envelope-card">
              <strong>📺📱 {isCa ? 'A la Televisió (QR Secret Mòbil + Mode Sofà TV)' : 'En la Televisión (QR Secreto Móvil + Modo Sofá TV)'}</strong>
              <ul style={{ margin: '0.4rem 0 0', paddingInlineStart: '1.2rem', display: 'grid', gap: '0.35rem', fontSize: '0.92rem' }}>
                <li>
                  {isCa
                    ? 'A les proves secretes, la TV mostra un Codi QR instantani: qui actua l’escaneja amb la càmera del mòbil i veu el títol, les paraules Tabú i pistes al seu telèfon sense necessitat de servidor ni codis de sala.'
                    : 'En las pruebas secretas, la TV muestra un Código QR instantáneo: quien actúa lo escanea con el móvil y ve el título, palabras Tabú y pistas en su teléfono sin servidor ni códigos de sala.'}
                </li>
                <li>
                  {isCa
                    ? 'A les proves visuals i de deducció, podeu respondre amb el selector ràpid de 4 Opcions amb el comandament de la TV (puntuació màxima de 3 punts) o prémer «Mode Sofà TV: Dir en veu alta i comprovar 👁️» per validar-ho oralment.'
                    : 'En las pruebas visuales y de deducción, podéis responder con el selector rápido de 4 Opciones con el mando de la TV (puntuación máxima de 3 puntos) o pulsar «Modo Sofá TV: Decir en voz alta y comprobar 👁️» para validarlo en voz alta.'}
                </li>
                <li>
                  {isCa
                    ? 'Comandament D-Pad en Android TV: navegadors com TV Bro mouen sempre un punter de ratolí virtual amb les fletxes (no es pot desactivar, tot i que en Mode TV tota la pantalla cap sense scroll). Si vols saltar directament de botó en botó amb ▲▼◄► + OK, prova BrowseHere (desactivant la icona del punter) o el navegador nadiu de la TV.'
                    : 'Mando D-Pad en Android TV: navegadores como TV Bro mueven siempre un puntero de ratón virtual con las flechas (no se puede desactivar, aunque en Modo TV toda la pantalla cabe sin scroll). Si quieres saltar directamente de botón en botón con ▲▼◄► + OK, prueba BrowseHere (desactivando el icono del puntero) o el navegador nativo de la TV.'}
                </li>
              </ul>
            </div>

            <div className="envelope-card">
              <strong>🖨️ {isCa ? 'Joc Físic Imprimible (Estudi A4)' : 'Juego Físico Imprimible (Estudio A4)'}</strong>
              <p className="text-secondary" style={{ fontSize: '0.92rem', marginBlockStart: '0.3rem' }}>
                {isCa
                  ? 'Des del botó «Imprimir Joc Físic» de la barra superior podeu generar PDFs A4 amb marques de tall per imprimir les 24 Cartes del Director, Targetes Físiques de Pel·lícula (fins i tot amb QR!) i el Tauler «Passeig de la Fama».'
                  : 'Desde el botón «Imprimir Juego Físico» de la barra superior podéis generar PDFs A4 con marcas de corte para imprimir las 24 Cartas del Director, Tarjetas de Película (¡con QR!) y el Tablero «Paseo de la Fama».'}
              </p>
            </div>
          </div>
        )}

        <div className="row-wrap" style={{ justifyContent: 'flex-end', paddingBlockStart: 'var(--space-2)' }}>
          <button type="button" className="btn btn-primary" onClick={onClose}>
            {t.closeBtn}
          </button>
        </div>
      </div>
    </dialog>
  );
}
