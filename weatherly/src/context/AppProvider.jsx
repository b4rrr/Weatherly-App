import { useEffect, useRef, useState } from 'react';
import { AppContext } from './AppContext';
import useLocalStorage from '../hooks/useLocalStorage';
import useWeather from '../hooks/useWeather';
import { defaultFavorites, defaultSettings, getCityById } from '../data/weatherData';
import { STORAGE_KEYS, validateFavorites, validateRecent, validateSettings } from '../utils/storageValidators';


/**
 * Global app state shared by all pages:
 *  - settings (units, theme, default city …) – LocalStorage
 *  - favorite cities and recent searches     – LocalStorage
 *  - selected city + its weather bundle
 *  - toast notifications
 */
export function AppProvider({ children }) {
  const [settings, setSettings] = useLocalStorage(STORAGE_KEYS.settings, defaultSettings, validateSettings);
  const [favorites, setFavorites] = useLocalStorage(STORAGE_KEYS.favorites, defaultFavorites, validateFavorites);
  const [recentSearches, setRecentSearches] = useLocalStorage(STORAGE_KEYS.recent, [], validateRecent);
  const [sidebarCollapsed, setSidebarCollapsed] = useLocalStorage(STORAGE_KEYS.sidebar, false, (v) => v === true);

  const [selectedCityId, setSelectedCityId] = useState(settings.defaultCity);
  const weather = useWeather(selectedCityId, settings.dataSource);

  /* ---------- Theme: apply to <html data-theme="…"> ---------- */
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', settings.theme);
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', settings.theme === 'dark' ? '#101827' : '#F4F7FB');
  }, [settings.theme]);

  /* ---------- Toasts ---------- */
  const [toast, setToast] = useState(null);
  const toastTimer = useRef(null);
  const showToast = (message, type = 'success') => {
    clearTimeout(toastTimer.current);
    setToast({ message, type, id: Date.now() });
    toastTimer.current = setTimeout(() => setToast(null), 2800);
  };
  useEffect(() => () => clearTimeout(toastTimer.current), []);

  /* ---------- Actions ---------- */
  const updateSetting = (key, value) => setSettings((prev) => validateSettings({ ...prev, [key]: value }));

  const resetSettings = () => {
    setSettings(defaultSettings);
    setFavorites(defaultFavorites);
    setRecentSearches([]);
    setSidebarCollapsed(false);
    setSelectedCityId(defaultSettings.defaultCity);
  };

  const selectCity = (cityId) => {
    if (!getCityById(cityId)) return;
    setSelectedCityId(cityId);
    setRecentSearches((prev) => [cityId, ...prev.filter((id) => id !== cityId)].slice(0, 5));
  };

  const isFavorite = (cityId) => favorites.includes(cityId);

  const addFavorite = (cityId) => {
    if (!getCityById(cityId) || favorites.includes(cityId)) return;
    setFavorites((prev) => [...prev, cityId]);
    showToast(`${getCityById(cityId).city} added to favorites`);
  };

  const removeFavorite = (cityId) => {
    setFavorites((prev) => prev.filter((id) => id !== cityId));
    showToast(`${getCityById(cityId)?.city} removed from favorites`, 'info');
  };

  const toggleFavorite = (cityId) => (isFavorite(cityId) ? removeFavorite(cityId) : addFavorite(cityId));

  const value = {
    settings,
    updateSetting,
    resetSettings,
    favorites,
    addFavorite,
    removeFavorite,
    toggleFavorite,
    isFavorite,
    recentSearches,
    selectedCityId,
    selectCity,
    weather,
    sidebarCollapsed,
    setSidebarCollapsed,
    toast,
    showToast,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}
