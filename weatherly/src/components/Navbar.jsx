import { useLocation } from 'react-router-dom';
import { Menu, Moon, Sun } from 'lucide-react';
import SearchBar from './SearchBar';
import { useApp } from '../context/AppContext';
import { navItems } from '../data/navigation';

/**
 * Top bar: page title, city search, °C/°F switch and theme toggle.
 */
export default function Navbar({ onOpenMenu, menuButtonRef }) {
  const { settings, updateSetting, weather } = useApp();
  const location = useLocation();
  const page = navItems.find((item) => item.to === location.pathname);
  const isDark = settings.theme === 'dark';

  return (
    <header className="navbar">
      <button
        ref={menuButtonRef}
        type="button"
        className="icon-btn navbar__menu"
        onClick={onOpenMenu}
        aria-label="Open menu"
        aria-controls="app-sidebar"
      >
        <Menu size={22} />
      </button>

      <div className="navbar__title">
        <h1>{page ? page.label : 'Page not found'}</h1>
        {weather?.current && (
          <span>
            {weather.current.city}, {weather.current.country}
          </span>
        )}
      </div>

      <SearchBar />

      <div className="navbar__actions">
        <div className="segmented" role="group" aria-label="Temperature unit">
          {['C', 'F'].map((unit) => (
            <button
              key={unit}
              type="button"
              className={settings.temperatureUnit === unit ? 'is-active' : ''}
              onClick={() => updateSetting('temperatureUnit', unit)}
              aria-pressed={settings.temperatureUnit === unit}
            >
              °{unit}
            </button>
          ))}
        </div>

        <button
          type="button"
          className="icon-btn theme-toggle"
          onClick={() => updateSetting('theme', isDark ? 'light' : 'dark')}
          aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
          title={isDark ? 'Light mode' : 'Dark mode'}
        >
          {isDark ? <Sun size={20} /> : <Moon size={20} />}
        </button>
      </div>
    </header>
  );
}
