import { useEffect, useState } from 'react';
import { getCityById } from '../data/weatherData';
import { getCityClock, getSampleWeather } from '../utils/weatherHelpers';
import { fetchLiveWeather } from '../utils/weatherApi';

const CACHE_TIME = 10 * 60 * 1000; // live data is re-used for 10 minutes

/**
 * Live responses shared by every component that uses this hook,
 * so the dashboard and the favorites page never fetch the same city twice.
 * { [cityId]: { data, time } }
 */
const liveCache = {};

/** Latest weather for a city: fresh live data if cached, otherwise sample data. */
export function getBestWeather(cityId, dataSource = 'sample') {
  const cached = liveCache[cityId];
  if (dataSource === 'live' && cached && Date.now() - cached.time < CACHE_TIME) return cached.data;
  return getSampleWeather(cityId);
}

/**
 * Returns the weather bundle { current, hourly, weekly } for a city.
 * - "sample" source: instant, from local JavaScript data. Re-generated when
 *   the city's local hour changes, so the 24-hour forecast never goes stale.
 * - "live" source:   fetched from Open-Meteo (no API key), cached for
 *   10 minutes, and falls back to sample data on any error.
 */
export default function useWeather(cityId, dataSource = 'sample') {
  const [weather, setWeather] = useState(() => getBestWeather(cityId, dataSource));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  // Local hour of the city – changes once an hour and triggers a refresh
  const [cityHour, setCityHour] = useState(() => currentHour(cityId));

  useEffect(() => {
    const timer = setInterval(() => setCityHour(currentHour(cityId)), 60000);
    return () => clearInterval(timer);
  }, [cityId]);

  useEffect(() => {
    setError('');

    if (dataSource !== 'live') {
      setWeather(getSampleWeather(cityId));
      setLoading(false);
      return undefined;
    }

    const cached = liveCache[cityId];
    if (cached && Date.now() - cached.time < CACHE_TIME) {
      setWeather(cached.data);
      setLoading(false);
      return undefined;
    }

    const controller = new AbortController();
    setLoading(true);
    fetchLiveWeather(getCityById(cityId), controller.signal)
      .then((data) => {
        liveCache[cityId] = { data, time: Date.now() };
        setWeather(data);
      })
      .catch((err) => {
        if (err.name === 'AbortError') return;
        setWeather(getSampleWeather(cityId));
        setError('Live weather is unavailable right now – showing sample data instead.');
      })
      .finally(() => {
        if (!controller.signal.aborted) setLoading(false);
      });

    return () => controller.abort();
  }, [cityId, dataSource, cityHour]);

  return { ...weather, loading, error };
}

function currentHour(cityId) {
  const city = getCityById(cityId);
  return city ? getCityClock(city.timezone).hour : 0;
}
