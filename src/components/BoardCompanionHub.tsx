import { Sparkles } from 'lucide-react';
import { ChallengeCategory, Language, Team } from '../types/game';
import { CATEGORY_ICONS, CATEGORY_ORDER, TRANSLATIONS } from '../i18n/translations';

interface BoardCompanionHubProps {
  team: Team;
  enabledCategories: ChallengeCategory[];
  lang: Language;
  onSelectCategory: (cat: ChallengeCategory) => void;
  onOpenDirectorDeck: () => void;
}

export function BoardCompanionHub({
  team,
  enabledCategories,
  lang,
  onSelectCategory,
  onOpenDirectorDeck,
}: BoardCompanionHubProps) {
  const t = TRANSLATIONS[lang];
  const cats = CATEGORY_ORDER.filter((c) => enabledCategories.includes(c));

  return (
    <section className="cinema-card stack-lg text-center">
      <div className="stack-sm">
        <span className="text-gold" style={{ fontWeight: 800, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
          🎲 {t.boardTitle}
        </span>
        <h1>
          {t.turnIntroTurnOf}: {team.avatar} {team.name}
        </h1>
        <p className="text-secondary">{t.boardSubtitle}</p>
      </div>

      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(210px, 1fr))',
          gap: 'var(--space-4)',
        }}
      >
        {cats.map((cat, idx) => {
          const alreadyWon = team.oscars[cat];
          return (
            <button
              key={cat}
              type="button"
              className="cinema-card stack-sm"
              data-tv-autofocus={idx === 0 ? 'true' : undefined}
              style={{
                cursor: 'pointer',
                textAlign: 'start',
                borderWidth: '2px',
                borderColor: `var(--cat-${cat})`,
                background: 'var(--bg-elevated)',
              }}
              onClick={() => onSelectCategory(cat)}
            >
              <div className="row-between">
                <span className={`cat-badge cat-${cat}`}>
                  {CATEGORY_ICONS[cat]} {t.categories[cat].name}
                </span>
                {alreadyWon && <span title="Estatueta guanyada">🏆</span>}
              </div>
              <p className="text-secondary" style={{ fontSize: '0.88rem' }}>
                {t.categories[cat].shortDesc}
              </p>
            </button>
          );
        })}
      </div>

      <div>
        <button type="button" className="btn btn-gold btn-lg" onClick={onOpenDirectorDeck}>
          <Sparkles size={18} aria-hidden="true" />
          {t.boardDrawDirectorBtn}
        </button>
      </div>
    </section>
  );
}
