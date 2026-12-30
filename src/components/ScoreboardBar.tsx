import { Language, MatchState } from '../types/game';
import { CATEGORY_ICONS, CATEGORY_ORDER, TRANSLATIONS } from '../i18n/translations';

interface ScoreboardBarProps {
  match: MatchState;
  lang: Language;
}

export function ScoreboardBar({ match, lang }: ScoreboardBarProps) {
  const t = TRANSLATIONS[lang];
  const showOscars = match.config.mode === 'oscars_gala' || match.config.mode === 'board_companion';

  return (
    <section aria-label="Marcador d'equips" className="scoreboard-grid">
      {match.teams.map((team, idx) => {
        const isActive = idx === match.activeTeamIndex && match.phase !== 'victory';
        return (
          <article
            key={team.id}
            className={`team-score-card ${isActive ? 'is-active' : ''}`}
            style={{ borderTop: `4px solid ${team.color}` }}
          >
            <div className="row-between" style={{ gap: '0.4rem' }}>
              <span style={{ fontWeight: 800, display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <span aria-hidden="true">{team.avatar}</span>
                <span>{team.name}</span>
              </span>
              <span
                style={{
                  fontFamily: 'var(--font-display)',
                  fontSize: '1.65rem',
                  color: 'var(--accent-gold)',
                  lineHeight: 1,
                }}
              >
                {team.score} <small style={{ fontSize: '0.78rem', fontFamily: 'var(--font-body)' }}>pts</small>
              </span>
            </div>

            {showOscars && (
              <div className="oscar-slots" aria-label={t.victoryStatOscars}>
                {CATEGORY_ORDER.filter((cat) => match.config.categories.includes(cat)).map((cat) => {
                  const won = team.oscars[cat];
                  return (
                    <span
                      key={cat}
                      className={`oscar-dot ${won ? 'is-won' : ''}`}
                      title={`${t.categories[cat].name}${won ? ' ✓' : ''}`}
                    >
                      {CATEGORY_ICONS[cat]}
                    </span>
                  );
                })}
              </div>
            )}

            <div className="row-between text-muted" style={{ fontSize: '0.78rem' }}>
              <span
                title={
                  lang === 'ca'
                    ? 'Comodins de Canvi de Bobina (canviar una pel·lícula gratis)'
                    : 'Comodines de Cambio de Bobina (cambiar una película gratis)'
                }
              >
                🎞️ {team.reelSwapsLeft} {lang === 'ca' ? 'comodins' : 'comodines'}
              </span>
              {team.streak >= 2 && <span className="text-gold">🔥 x{team.streak}</span>}
              {isActive && <strong className="text-gold">● {lang === 'ca' ? 'En torn' : 'En turno'}</strong>}
            </div>
          </article>
        );
      })}
    </section>
  );
}
