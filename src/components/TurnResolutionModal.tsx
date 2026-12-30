import { useEffect, useState } from 'react';
import { ArrowRight, Award } from 'lucide-react';
import { ActiveTurn, Language, Team, TMDBMediaBundle } from '../types/game';
import { CATEGORY_ICONS, TRANSLATIONS } from '../i18n/translations';
import { fetchMovieMedia } from '../services/tmdbService';
import { getLocalizedTitle } from '../utils/fuzzyMovieSearch';

interface TurnResolutionModalProps {
  turn: ActiveTurn;
  teams: Team[];
  lang: Language;
  onContinue: () => void;
}

export function TurnResolutionModal({
  turn,
  teams,
  lang,
  onContinue,
}: TurnResolutionModalProps) {
  const t = TRANSLATIONS[lang];
  const [media, setMedia] = useState<TMDBMediaBundle | null>(null);

  useEffect(() => {
    let active = true;
    fetchMovieMedia(turn.movie).then((b) => {
      if (active) setMedia(b);
    });
    return () => {
      active = false;
    };
  }, [turn.movie]);

  const outcome = turn.outcome;
  const winnerTeam = outcome?.winnerTeamId
    ? teams.find((tm) => tm.id === outcome.winnerTeamId)
    : null;
  const localTitle = getLocalizedTitle(turn.movie, lang);
  const otherTitle = lang === 'ca' ? turn.movie.title.es : turn.movie.title.ca;

  const heading = outcome?.won
    ? outcome.wasRebound
      ? t.resolutionReboundWin
      : t.resolutionCorrect
    : t.resolutionMissed;

  return (
    <section
      className="cinema-card cinema-card-gold stack-lg"
      style={{ maxInlineSize: '860px', marginInline: 'auto' }}
    >
      <div className="stack-sm text-center">
        <span
          className="text-gold"
          style={{ fontWeight: 800, letterSpacing: '0.12em', textTransform: 'uppercase' }}
        >
          {heading}
        </span>
        {winnerTeam && outcome && (
          <div className="row-wrap" style={{ justifyContent: 'center' }}>
            <strong style={{ fontSize: '1.25rem' }}>
              {winnerTeam.avatar} {winnerTeam.name} +{outcome.pointsAwarded * turn.pointsMultiplier} pts
            </strong>
            {!outcome.wasRebound && outcome.awardedOscar && (
              <span className={`cat-badge cat-${outcome.awardedOscar}`}>
                <Award size={15} aria-hidden="true" />
                {t.resolutionOscarEarned} {CATEGORY_ICONS[outcome.awardedOscar]}{' '}
                {t.categories[outcome.awardedOscar].name}
              </span>
            )}
          </div>
        )}
      </div>

      <div className="challenge-split" style={{ alignItems: 'center' }}>
        {media?.posterUrl && (
          <div className="poster-stage" style={{ inlineSize: 'min(100%, 240px)' }}>
            <img src={media.posterUrl} alt={localTitle} />
          </div>
        )}

        <div className="stack-md" style={{ gridColumn: media?.posterUrl ? undefined : '1 / -1' }}>
          <div>
            <h1 style={{ color: 'var(--accent-gold)' }}>
              {localTitle} <span className="text-secondary">({turn.movie.year})</span>
            </h1>
            {otherTitle !== localTitle && (
              <p className="text-secondary" style={{ fontWeight: 600 }}>
                {lang === 'ca' ? 'ES' : 'CA'}: {otherTitle}
              </p>
            )}
            {turn.movie.title.original !== localTitle && (
              <p className="text-muted">
                {t.resolutionOriginalTitle}: {turn.movie.title.original}
              </p>
            )}
          </div>

          <div className="pill-group">
            {turn.movie.genres.map((g) => (
              <span key={g} className="toggle-pill" style={{ cursor: 'default' }}>
                {t.genres[g]}
              </span>
            ))}
            <span className="toggle-pill" style={{ cursor: 'default' }}>
              ⏱️ {turn.movie.runtimeMin} min
            </span>
          </div>

          <p className="text-secondary">
            <strong>{t.resolutionDirector}:</strong> {turn.movie.director}
          </p>
          <p className="text-secondary">
            <strong>{t.resolutionCast}:</strong> {turn.movie.cast.map((c) => c.name).join(', ')}
          </p>
          <div className="envelope-card">
            <p className="text-secondary">
              💡 {lang === 'ca' ? turn.movie.iconicHint.ca : turn.movie.iconicHint.es}
            </p>
          </div>

          <div style={{ paddingBlockStart: 'var(--space-1)' }}>
            <button
              type="button"
              className="btn btn-primary btn-xl"
              data-tv-autofocus="true"
              onClick={onContinue}
            >
              {t.resolutionNextTurnBtn}
              <ArrowRight size={22} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
