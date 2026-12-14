/**
 * General weather helpers: condition styling, dates & times in a city's
 * timezone, UV levels, city search and weekly statistics.
 */
import {
  Sun,
  Moon,
  CloudSun,
  CloudMoon,
  Cloud,
  Cloudy,
  CloudRain,
  CloudDrizzle,
  CloudLightning,
  CloudSnow,
  CloudFog,
  Haze,
  Wind,
} from 'lucide-react';
import {
  cities,
  currentWeather,
  weeklyForecast,
  generateHourlyForecast,
} from '../data/weatherData';

/* ---------------------------------------------------------------
 * Condition metadata – icon, colour and theme for each condition
 * ------------------------------------------------------------- */
export const conditionMeta = {
  Sunny: { icon: Sun, nightIcon: Moon, color: '#F59E0B', theme: 'sunny' },
  Clear: { icon: Sun, nightIcon: Moon, color: '#F59E0B', theme: 'sunny' },
  'Partly Cloudy': { icon: CloudSun, nightIcon: CloudMoon, color: '#38BDF8', theme: 'cloudy' },
  Cloudy: { icon: Cloud, nightIcon: Cloud, color: '#8491A5', theme: 'cloudy' },
  Overcast: { icon: Cloudy, nightIcon: Cloudy, color: '#64748B', theme: 'overcast' },
  'Light Rain': { icon: CloudDrizzle, nightIcon: CloudDrizzle, color: '#2563EB', theme: 'rainy' },
  Rain: { icon: CloudRain, nightIcon: CloudRain, color: '#2563EB', theme: 'rainy' },
  Thunderstorm: { icon: CloudLightning, nightIcon: CloudLightning, color: '#7C3AED', theme: 'storm' },
  Snow: { icon: CloudSnow, nightIcon: CloudSnow, color: '#0EA5E9', theme: 'snowy' },
  Fog: { icon: CloudFog, nightIcon: CloudFog, color: '#94A3B8', theme: 'foggy' },
  Haze: { icon: Haze, nightIcon: Haze, color: '#D97706', theme: 'foggy' },
  Windy: { icon: Wind, nightIcon: Wind, color: '#14B8A6', theme: 'cloudy' },
};

/** Get icon + colour info for a condition (with a sensible fallback). */
export function getConditionMeta(condition, isDay = true) {
  const meta = conditionMeta[condition] || conditionMeta.Cloudy;
  return { ...meta, Icon: isDay ? meta.icon : meta.nightIcon };
}

/** Is the condition wet (used for filters and highlights)? */
export function isRainy(condition) {
  return ['Light Rain', 'Rain', 'Thunderstorm', 'Snow'].includes(condition);
}

/* ---------------------------------------------------------------
 * Dates & times in a city's own timezone
 * ------------------------------------------------------------- */

/** Current local date/time parts in a timezone. */
export function getCityClock(timezone, date = new Date()) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: timezone,
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })
    .formatToParts(date)
    .reduce((acc, part) => ({ ...acc, [part.type]: part.value }), {});

  return {
    year: Number(parts.year),
    month: Number(parts.month),
    day: Number(parts.day),
    hour: Number(parts.hour) % 24,
    minute: Number(parts.minute),
    second: Number(parts.second),
    dateISO: `${parts.year}-${parts.month}-${parts.day}`,
  };
}

/** Add days to an ISO date string ("2026-12-13") and return a new ISO date. */
export function addDaysISO(dateISO, days) {
  const [y, m, d] = dateISO.split('-').map(Number);
  const date = new Date(Date.UTC(y, m - 1, d + days));
  return date.toISOString().slice(0, 10);
}

/** Format an ISO date, e.g. { weekday: 'short' } → "Mon". */
export function formatISODate(dateISO, options) {
  const [y, m, d] = dateISO.split('-').map(Number);
  return new Intl.DateTimeFormat('en-US', { timeZone: 'UTC', ...options }).format(new Date(Date.UTC(y, m - 1, d)));
}

/** "HH:MM" → "6:58 AM" or "06:58" depending on the time format setting. */
export function formatClockTime(time, timeFormat = '12h') {
  if (!time) return '--';
  const [h, m] = time.split(':').map(Number);
  if (timeFormat === '24h') return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
  const suffix = h >= 12 ? 'PM' : 'AM';
  const hour12 = h % 12 === 0 ? 12 : h % 12;
  return `${hour12}:${String(m).padStart(2, '0')} ${suffix}`;
}

/** Hour number → "3 PM" / "15:00". */
export function formatHour(hour, timeFormat = '12h') {
  if (timeFormat === '24h') return `${String(hour).padStart(2, '0')}:00`;
  const suffix = hour >= 12 ? 'PM' : 'AM';
  const hour12 = hour % 12 === 0 ? 12 : hour % 12;
  return `${hour12} ${suffix}`;
}

/** Decimal hours from "HH:MM". */
export function timeToHours(time) {
  const [h, m] = time.split(':').map(Number);
  return h + m / 60;
}

/** Daylight duration from sunrise/sunset, e.g. "10h 14m". */
export function getDaylightDuration(sunrise, sunset) {
  const minutes = Math.round((timeToHours(sunset) - timeToHours(sunrise)) * 60);
  return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

/* ---------------------------------------------------------------
 * Descriptive levels
 * ------------------------------------------------------------- */
export function getUvLevel(uv) {
  if (uv <= 2) return { label: 'Low', color: '#16A34A', advice: 'No protection needed.' };
  if (uv <= 5) return { label: 'Moderate', color: '#CA8A04', advice: 'Wear sunglasses on bright days.' };
  if (uv <= 7) return { label: 'High', color: '#EA580C', advice: 'Use SPF 30+ and seek shade at midday.' };
  if (uv <= 10) return { label: 'Very High', color: '#DC2626', advice: 'Extra protection needed – avoid midday sun.' };
  return { label: 'Extreme', color: '#9333EA', advice: 'Stay indoors around midday if possible.' };
}

export function getHumidityLevel(humidity) {
  if (humidity < 30) return 'Dry';
  if (humidity < 60) return 'Comfortable';
  if (humidity < 80) return 'Humid';
  return 'Very humid';
}

export function getVisibilityLevel(km) {
  if (km < 2) return 'Poor';
  if (km < 5) return 'Moderate';
  if (km < 10) return 'Good';
  return 'Excellent';
}

export function getPressureLevel(hpa) {
  if (hpa < 1009) return 'Low';
  if (hpa > 1022) return 'High';
  return 'Normal';
}

/* ---------------------------------------------------------------
 * City search
 * ------------------------------------------------------------- */

/** Match sample cities by name or country (case-insensitive). */
export function searchCities(query) {
  const term = query.trim().toLowerCase();
  if (!term) return [];
  return cities
    .filter((c) => c.city.toLowerCase().includes(term) || c.country.toLowerCase().includes(term))
    .sort((a, b) => {
      // Cities whose name starts with the query come first
      const aStarts = a.city.toLowerCase().startsWith(term) ? 0 : 1;
      const bStarts = b.city.toLowerCase().startsWith(term) ? 0 : 1;
      return aStarts - bStarts || a.city.localeCompare(b.city);
    });
}

/* ---------------------------------------------------------------
 * Build a complete weather bundle from the sample data
 * ------------------------------------------------------------- */
export function getSampleWeather(cityId) {
  const city = cities.find((c) => c.id === cityId);
  if (!city) return null;

  const clock = getCityClock(city.timezone);
  const current = { ...city, ...currentWeather[cityId] };
  const weekly = weeklyForecast[cityId].map((day) => ({
    ...day,
    date: addDaysISO(clock.dateISO, day.dayOffset),
    sunrise: current.sunrise,
    sunset: current.sunset,
  }));
  const hourly = generateHourlyForecast(cityId, clock.hour);

  return { current, weekly, hourly, source: 'sample' };
}

/* ---------------------------------------------------------------
 * Weekly statistics for the Analytics page
 * ------------------------------------------------------------- */
export function getWeeklyStats(weekly) {
  if (!weekly?.length) return null;
  const avg = (key) => weekly.reduce((sum, d) => sum + d[key], 0) / weekly.length;
  const warmest = weekly.reduce((a, b) => (b.high > a.high ? b : a));
  const coldest = weekly.reduce((a, b) => (b.low < a.low ? b : a));
  const wettest = weekly.reduce((a, b) => (b.rainChance > a.rainChance ? b : a));
  const windiest = weekly.reduce((a, b) => (b.windSpeed > a.windSpeed ? b : a));

  return {
    avgHigh: avg('high'),
    avgLow: avg('low'),
    avgHumidity: Math.round(avg('humidity')),
    avgWind: avg('windSpeed'),
    rainyDays: weekly.filter((d) => d.rainChance >= 50).length,
    warmest,
    coldest,
    wettest,
    windiest,
  };
}

/** Greeting based on the local hour. */
export function getGreeting(hour) {
  if (hour < 5) return 'Good night';
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
}
