import { useEffect, useRef, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Search, X, MapPin, AlertCircle, History } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { searchCities } from '../utils/weatherHelpers';
import { cities, getCityById } from '../data/weatherData';

// Pages that show weather for the selected city – searching elsewhere jumps to the dashboard
const weatherPages = ['/', '/hourly', '/weekly', '/analytics'];
const LISTBOX_ID = 'search-suggestions';

/**
 * City search with live suggestions (accessible combobox).
 * - Type to filter the sample cities (by city or country)
 * - ↑ / ↓ to move, Enter to select, Esc to close, "/" to focus
 * - With an empty box, shows recent searches (or popular cities)
 * - Friendly message for unsupported cities
 */
export default function SearchBar() {
  const { selectCity, recentSearches, showToast } = useApp();
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [error, setError] = useState('');
  const wrapperRef = useRef(null);
  const inputRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const trimmed = query.trim();
  const results = searchCities(trimmed);
  const recent = recentSearches.map(getCityById).filter(Boolean);
  const showingRecent = !trimmed && recent.length > 0;
  const suggestions = trimmed ? results : showingRecent ? recent : cities.slice(0, 5);
  const noResults = Boolean(trimmed) && results.length === 0;

  // Close the dropdown when clicking outside
  useEffect(() => {
    const handleClick = (event) => {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handleClick);
    return () => document.removeEventListener('mousedown', handleClick);
  }, []);

  // Keyboard shortcut: "/" focuses the search box
  useEffect(() => {
    const handleKey = (event) => {
      const tag = document.activeElement?.tagName;
      if (event.key === '/' && !['INPUT', 'TEXTAREA', 'SELECT'].includes(tag)) {
        event.preventDefault();
        inputRef.current?.focus();
      }
    };
    document.addEventListener('keydown', handleKey);
    return () => document.removeEventListener('keydown', handleKey);
  }, []);

  const openDropdown = () => {
    setActiveIndex(0);
    setOpen(true);
  };

  const choose = (city) => {
    selectCity(city.id);
    setQuery('');
    setError('');
    setOpen(false);
    inputRef.current?.blur();
    showToast(`Showing weather for ${city.city}`, 'info');
    if (!weatherPages.includes(location.pathname)) navigate('/');
  };

  const clear = () => {
    setQuery('');
    setError('');
    setActiveIndex(0);
    inputRef.current?.focus();
  };

  const handleKeyDown = (event) => {
    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (!open) return openDropdown();
      setActiveIndex((i) => Math.min(i + 1, suggestions.length - 1));
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (event.key === 'Escape') {
      if (open) setOpen(false);
      else inputRef.current?.blur();
    } else if (event.key === 'Tab') {
      setOpen(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    // Empty box: Enter picks the highlighted recent/popular city if the list is open
    if (!trimmed) {
      if (open && suggestions[activeIndex]) choose(suggestions[activeIndex]);
      return;
    }
    const match = results[activeIndex] || results[0];
    if (match) {
      choose(match);
    } else {
      setError(`Sorry, "${trimmed}" isn't available yet. Try Lahore, London, Tokyo or another listed city.`);
      setOpen(true);
    }
  };

  const activeId = open && !noResults && suggestions[activeIndex] ? `search-option-${suggestions[activeIndex].id}` : undefined;

  return (
    <div className="search" ref={wrapperRef}>
      <form className="search__form" onSubmit={handleSubmit} role="search">
        <Search size={18} className="search__icon" aria-hidden="true" />
        <input
          ref={inputRef}
          type="text"
          className="search__input"
          placeholder="Search city…"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
            setError('');
            setOpen(true);
          }}
          onFocus={openDropdown}
          onKeyDown={handleKeyDown}
          role="combobox"
          aria-label="Search for a city"
          aria-autocomplete="list"
          aria-expanded={open}
          aria-controls={LISTBOX_ID}
          aria-activedescendant={activeId}
          enterKeyHint="search"
          autoComplete="off"
          spellCheck="false"
        />
        {query ? (
          <button type="button" className="search__clear" onClick={clear} aria-label="Clear search">
            <X size={16} />
          </button>
        ) : (
          <kbd className="search__kbd" aria-hidden="true">
            /
          </kbd>
        )}
      </form>

      {open && (
        <div className="search__dropdown" id={LISTBOX_ID} role="listbox" aria-label="City suggestions">
          {noResults ? (
            <div className="search__empty" role="alert">
              <AlertCircle size={20} />
              <div>
                <strong>City not supported</strong>
                <p>
                  {error || `We don't have weather for "${trimmed}" yet. Try Lahore, Karachi, London, Dubai or Tokyo.`}
                </p>
              </div>
            </div>
          ) : (
            <>
              <span className="search__heading" aria-hidden="true">
                {trimmed
                  ? `${results.length} matching ${results.length === 1 ? 'city' : 'cities'}`
                  : showingRecent
                    ? 'Recent searches'
                    : 'Popular cities'}
              </span>
              {suggestions.map((city, index) => (
                <button
                  key={city.id}
                  id={`search-option-${city.id}`}
                  type="button"
                  role="option"
                  tabIndex={-1}
                  aria-selected={index === activeIndex}
                  className={`search__option ${index === activeIndex ? 'is-active' : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(e) => e.preventDefault()} // keep focus in the input
                  onClick={() => choose(city)}
                >
                  {showingRecent ? <History size={16} /> : <MapPin size={16} />}
                  <span className="search__option-city">{city.city}</span>
                  <span className="search__option-country">{city.country}</span>
                </button>
              ))}
            </>
          )}
        </div>
      )}
    </div>
  );
}
