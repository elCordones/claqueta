import { FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from 'react';
import { Search } from 'lucide-react';
import { Language, MovieEntry } from '../types/game';
import { MOVIE_CATALOG } from '../data/movies';
import { searchMovies } from '../utils/fuzzyMovieSearch';
import { TRANSLATIONS } from '../i18n/translations';

interface MovieAutocompleteProps {
  lang: Language;
  onSubmitGuess: (guessText: string, selectedMovie?: MovieEntry) => void;
  disabled?: boolean;
  autoFocus?: boolean;
  placeholder?: string;
}

export function MovieAutocomplete({
  lang,
  onSubmitGuess,
  disabled = false,
  autoFocus = false,
  placeholder,
}: MovieAutocompleteProps) {
  const t = TRANSLATIONS[lang];
  const inputRef = useRef<HTMLInputElement>(null);
  const [query, setQuery] = useState('');
  const [highlighted, setHighlighted] = useState(0);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (autoFocus && !disabled) {
      inputRef.current?.focus();
    }
  }, [autoFocus, disabled]);

  const suggestions = useMemo(
    () => (query.trim().length >= 2 ? searchMovies(query, MOVIE_CATALOG, lang, 7) : []),
    [query, lang]
  );

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim() || disabled) return;
    const picked = open && suggestions[highlighted] ? suggestions[highlighted].movie : undefined;
    onSubmitGuess(picked ? (lang === 'ca' ? picked.title.ca : picked.title.es) : query.trim(), picked);
    setQuery('');
    setOpen(false);
    setHighlighted(0);
  };

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (!open || suggestions.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setHighlighted((prev) => (prev + 1) % suggestions.length);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setHighlighted((prev) => (prev - 1 + suggestions.length) % suggestions.length);
    } else if (e.key === 'Escape') {
      setOpen(false);
    }
  };

  return (
    <search>
      <form onSubmit={handleSubmit} className="row-wrap" style={{ alignItems: 'stretch' }}>
        <div className="autocomplete-wrap" style={{ flex: '1 1 260px' }}>
          <label htmlFor="movie-guess-input" className="sr-only">
            {placeholder ?? t.challengeGuessPlaceholder}
          </label>
          <input
            ref={inputRef}
            id="movie-guess-input"
            type="search"
            className="text-input"
            value={query}
            disabled={disabled}
            autoComplete="off"
            placeholder={placeholder ?? t.challengeGuessPlaceholder}
            onChange={(e) => {
              setQuery(e.target.value);
              setOpen(true);
              setHighlighted(0);
            }}
            onFocus={() => setOpen(true)}
            onBlur={() => setTimeout(() => setOpen(false), 160)}
            onKeyDown={handleKeyDown}
          />
          {open && suggestions.length > 0 && (
            <ul className="autocomplete-list" role="listbox">
              {suggestions.map((item, idx) => (
                <li key={item.movie.id} role="option" aria-selected={idx === highlighted}>
                  <button
                    type="button"
                    className={`autocomplete-item ${idx === highlighted ? 'is-highlighted' : ''}`}
                    onMouseDown={(ev) => {
                      ev.preventDefault();
                      onSubmitGuess(item.displayTitle, item.movie);
                      setQuery('');
                      setOpen(false);
                    }}
                  >
                    <span>
                      <strong>{item.displayTitle}</strong>
                      {item.secondaryTitle && (
                        <small className="text-muted"> · {item.secondaryTitle}</small>
                      )}
                    </span>
                    <small className="text-gold">{item.movie.year}</small>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
        <button type="submit" className="btn btn-gold" disabled={disabled || !query.trim()}>
          <Search size={18} aria-hidden="true" />
          {t.challengeSubmitGuess}
        </button>
      </form>
    </search>
  );
}
