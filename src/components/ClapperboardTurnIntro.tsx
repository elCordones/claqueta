import { Clapperboard, Zap } from 'lucide-react';
import { ActiveTurn, ChallengeSubmode, Language, Team } from '../types/game';
import { CATEGORY_ICONS, CATEGORY_SUBMODES, TRANSLATIONS } from '../i18n/translations';
import { sfx } from '../utils/soundEffects';

interface ClapperboardTurnIntroProps {
  turn: ActiveTurn;
  team: Team;
  lang: Language;
  onSelectSubmode: (submode: ChallengeSubmode) => void;
  onToggleDouble: () => void;
  onLaunch: () => void;
}

export function ClapperboardTurnIntro({
  turn,
  team,
  lang,
  onSelectSubmode,
  onToggleDouble,
  onLaunch,
}: ClapperboardTurnIntroProps) {
  const t = TRANSLATIONS[lang];
  const submodes = CATEGORY_SUBMODES[turn.category];
  const catInfo = t.categories[turn.category];
  const subInfo = t.submodes[turn.submode];

  return (
    <section
      className="cinema-card cinema-card-gold"
      style={{ padding: 0, overflow: 'hidden', maxInlineSize: '820px', marginInline: 'auto' }}
    >
      <div className="clapper-bar" aria-hidden="true" />

      <div className="stack-md" style={{ padding: 'var(--space-6) var(--space-5)', textAlign: 'center' }}>
        {turn.isGrandFinale && (
          <div
            style={{
              padding: '0.6rem 1rem',
              borderRadius: 'var(--radius-md)',
              background: 'var(--accent-gold)',
              color: '#141016',
              fontWeight: 800,
              letterSpacing: '0.04em',
            }}
          >
            {t.turnIntroFinaleBadge}
          </div>
        )}

        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <span className="text-muted" style={{ fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
            {t.turnIntroRound} {turn.roundNumber} · {t.turnIntroTurnOf}
          </span>
          <span className={`cat-badge cat-${turn.category}`}>
            {CATEGORY_ICONS[turn.category]} {catInfo.name}
          </span>
        </div>

        <h1 style={{ color: 'var(--accent-gold)' }}>
          {team.avatar} {team.name}
        </h1>

        {submodes.length > 1 && (
          <div className="stack-sm" style={{ alignItems: 'center' }}>
            <span className="text-muted" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
              {t.turnIntroChooseSubmode}
            </span>
            <div className="pill-group" style={{ justifyContent: 'center' }}>
              {submodes.map((sm) => (
                <label key={sm} className="toggle-pill">
                  <input
                    type="radio"
                    name="turn-submode"
                    checked={turn.submode === sm}
                    onChange={() => onSelectSubmode(sm)}
                  />
                  {t.submodes[sm].name}
                </label>
              ))}
            </div>
          </div>
        )}

        <div
          style={{
            background: 'var(--bg-elevated)',
            border: '1px solid var(--border-subtle)',
            borderRadius: 'var(--radius-md)',
            padding: 'var(--space-4)',
            maxInlineSize: '600px',
            marginInline: 'auto',
          }}
        >
          <h2 style={{ marginBlockEnd: '0.4rem' }}>{subInfo.name}</h2>
          <p className="text-secondary">{subInfo.instruction}</p>
        </div>

        <div className="row-wrap" style={{ justifyContent: 'center' }}>
          <button
            type="button"
            className={`btn ${turn.pointsMultiplier === 2 ? 'btn-gold' : ''}`}
            onClick={onToggleDouble}
          >
            <Zap size={16} aria-hidden="true" />
            {turn.pointsMultiplier === 2 ? '⏩ Càmera Ràpida x2 ACTIU!' : '⏩ Carta Càmera Ràpida (x2)'}
          </button>
        </div>

        <div>
          <button
            type="button"
            className="btn btn-primary btn-xl"
            style={{ minInlineSize: '260px' }}
            data-tv-autofocus="true"
            onClick={() => {
              sfx.playClapper();
              onLaunch();
            }}
          >
            <Clapperboard size={26} aria-hidden="true" />
            {t.turnIntroActionBtn}
          </button>
        </div>
      </div>
    </section>
  );
}
