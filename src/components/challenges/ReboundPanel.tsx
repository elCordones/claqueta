import { useState } from 'react';
import { Zap } from 'lucide-react';
import { ActiveTurn, DisplayMode, Language, MovieEntry, Team, TurnOutcome } from '../../types/game';
import { TRANSLATIONS } from '../../i18n/translations';
import { getLocalizedTitle, isTitleMatch } from '../../utils/fuzzyMovieSearch';
import { MovieAutocomplete } from '../MovieAutocomplete';
import { TvMultipleChoicePad } from '../TvMultipleChoicePad';
import { sfx } from '../../utils/soundEffects';

interface ReboundPanelProps {
  turn: ActiveTurn;
  teams: Team[];
  activeTeamIndex: number;
  lang: Language;
  displayMode: DisplayMode;
  onResolve: (outcome: TurnOutcome) => void;
}

export function ReboundPanel({
  turn,
  teams,
  activeTeamIndex,
  lang,
  displayMode,
  onResolve,
}: ReboundPanelProps) {
  const t = TRANSLATIONS[lang];
  const rivalTeams = teams.filter((_, idx) => idx !== activeTeamIndex);
  const [selectedRivalId, setSelectedRivalId] = useState<string>(rivalTeams[0]?.id ?? '');
  const [missMsg, setMissMsg] = useState(false);
  const [eliminatedIds, setEliminatedIds] = useState<string[]>([]);

  const handleGuess = (guessText: string, selectedMovie?: MovieEntry) => {
    const matched = selectedMovie?.id === turn.movie.id || isTitleMatch(guessText, turn.movie);
    if (matched) {
      sfx.playSuccessFanfare();
      onResolve({
        won: true,
        winnerTeamId: selectedRivalId,
        pointsAwarded: 2,
        awardedOscar: null,
        wasRebound: true,
        reason: 'rebound_win',
      });
    } else {
      sfx.playTabooAlarm();
      setMissMsg(true);
      if (selectedMovie) {
        setEliminatedIds((prev) => (prev.includes(selectedMovie.id) ? prev : [...prev, selectedMovie.id]));
      }
    }
  };

  return (
    <section
      className="cinema-card cinema-card-gold stack-md text-center"
      style={{ maxInlineSize: '740px', marginInline: 'auto' }}
    >
      <div className="row-wrap" style={{ justifyContent: 'center', color: 'var(--accent-gold)' }}>
        <Zap size={26} aria-hidden="true" />
        <h2>{t.challengeReboundBanner}</h2>
      </div>
      <p className="text-secondary">{t.challengeReboundDesc}</p>

      <div className="pill-group" style={{ justifyContent: 'center' }}>
        {rivalTeams.map((team) => (
          <label key={team.id} className="toggle-pill">
            <input
              type="radio"
              name="rebound-team"
              checked={selectedRivalId === team.id}
              onChange={() => {
                setSelectedRivalId(team.id);
                setMissMsg(false);
              }}
            />
            {team.avatar} {team.name}
          </label>
        ))}
      </div>

      {displayMode === 'tv' ? (
        <TvMultipleChoicePad
          targetMovie={turn.movie}
          lang={lang}
          eliminatedIds={eliminatedIds}
          onSelectMovie={(m) => handleGuess(getLocalizedTitle(m, lang), m)}
        />
      ) : (
        <MovieAutocomplete lang={lang} onSubmitGuess={handleGuess} />
      )}

      {missMsg && (
        <p role="alert" style={{ color: 'var(--accent-danger)', fontWeight: 700 }}>
          ✕ {t.challengeWrongGuess}
        </p>
      )}

      <div className="row-wrap" style={{ justifyContent: 'center' }}>
        <button
          type="button"
          className="btn btn-success"
          data-tv-autofocus="true"
          onClick={() => {
            sfx.playSuccessFanfare();
            onResolve({
              won: true,
              winnerTeamId: selectedRivalId,
              pointsAwarded: 2,
              awardedOscar: null,
              wasRebound: true,
              reason: 'rebound_win',
            });
          }}
        >
          🏆 {lang === 'ca' ? 'Encertat oral (+2 pts)' : 'Acertado oral (+2 pts)'}
        </button>

        <button
          type="button"
          className="btn btn-ghost"
          onClick={() =>
            onResolve({
              won: false,
              winnerTeamId: null,
              pointsAwarded: 0,
              awardedOscar: null,
              wasRebound: false,
              reason: 'rebound_miss',
            })
          }
        >
          {t.challengeReboundSkip}
        </button>
      </div>
    </section>
  );
}
