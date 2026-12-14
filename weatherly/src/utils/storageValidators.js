/**
 * Validators for data read from LocalStorage.
 * Anything unknown, outdated or corrupted is replaced with a safe default,
 * so a bad stored value can never crash the app.
 */
import { defaultFavorites, defaultSettings, getCityById } from '../data/weatherData';
import { windUnits } from './temperatureConverter';

/** LocalStorage keys used by the app. */
export const STORAGE_KEYS = {
  settings: 'weatherly-settings',
  favorites: 'weatherly-favorites',
  recent: 'weatherly-recent',
  sidebar: 'weatherly-sidebar-collapsed',
};

const allowed = {
  temperatureUnit: ['C', 'F'],
  windUnit: Object.keys(windUnits),
  theme: ['light', 'dark'],
  timeFormat: ['12h', '24h'],
  dataSource: ['sample', 'live'],
};

const booleanKeys = ['showFeelsLike', 'showSunTimes', 'showUvIndex', 'showDescription'];

export function validateSettings(stored) {
  if (!stored || typeof stored !== 'object' || Array.isArray(stored)) return defaultSettings;
  const clean = { ...defaultSettings };
  Object.entries(allowed).forEach(([key, values]) => {
    if (values.includes(stored[key])) clean[key] = stored[key];
  });
  booleanKeys.forEach((key) => {
    if (typeof stored[key] === 'boolean') clean[key] = stored[key];
  });
  if (getCityById(stored.defaultCity)) clean.defaultCity = stored.defaultCity;
  return clean;
}

/** Keeps only known city ids, without duplicates. */
export function validateCityList(stored, fallback = []) {
  if (!Array.isArray(stored)) return fallback;
  return [...new Set(stored.filter((id) => getCityById(id)))];
}

export const validateFavorites = (stored) => validateCityList(stored, defaultFavorites);
export const validateRecent = (stored) => validateCityList(stored, []).slice(0, 5);
export const validateBoolean = (stored) => stored === true;
