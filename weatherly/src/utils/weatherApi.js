/**
 * Optional live data from Open-Meteo (https://open-meteo.com).
 * ---------------------------------------------------------------
 * Open-Meteo is a free public API that needs NO API key, so the call
 * is made directly from the browser – no backend, no secrets.
 * The response is converted into exactly the same shape as the sample
 * data, so every page works the same with either source.
 * If the request fails, the app falls back to the sample data.
 */

const API_URL = 'https://api.open-meteo.com/v1/forecast';

/** WMO weather code → Weatherly condition name */
function codeToCondition(code, windSpeed = 0) {
  if (code === 0) return windSpeed > 30 ? 'Windy' : 'Sunny';
  if (code === 1 || code === 2) return 'Partly Cloudy';
  if (code === 3) return 'Overcast';
  if (code === 45 || code === 48) return 'Fog';
  if (code >= 51 && code <= 57) return 'Light Rain';
  if (code === 61 || code === 80) return 'Light Rain';
  if ((code >= 63 && code <= 67) || code === 81 || code === 82) return 'Rain';
  if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'Snow';
  if (code >= 95) return 'Thunderstorm';
  return 'Cloudy';
}

/** Short description generated from the numbers. */
function buildDescription(condition, high, low, rain) {
  const rainText = rain >= 50 ? `A ${rain}% chance of precipitation today.` : 'Little chance of precipitation.';
  return `${condition} with a high of ${Math.round(high)}° and a low of ${Math.round(low)}°. ${rainText}`;
}

/** "2026-12-13T06:58" → "06:58" */
const timePart = (isoDateTime) => isoDateTime.slice(11, 16);

/**
 * Fetch live weather for a city object from data/weatherData.js.
 * @param {object} city – { id, city, country, lat, lon, timezone }
 * @param {AbortSignal} signal
 */
export async function fetchLiveWeather(city, signal) {
  const params = new URLSearchParams({
    latitude: city.lat,
    longitude: city.lon,
    timezone: 'auto',
    forecast_days: '7',
    current:
      'temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,pressure_msl,visibility,uv_index,is_day',
    hourly: 'temperature_2m,weather_code,precipitation_probability,wind_speed_10m,relative_humidity_2m,is_day',
    daily:
      'weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,sunrise,sunset,uv_index_max,wind_speed_10m_max',
  });

  const response = await fetch(`${API_URL}?${params}`, { signal });
  if (!response.ok) throw new Error(`Weather service responded with ${response.status}`);
  const data = await response.json();
  const { current: c, hourly: h, daily: d } = data;

  // ---- Weekly ----
  const weekly = d.time.map((date, i) => {
    // average humidity for the day from the hourly series
    const dayHours = h.time.map((t, idx) => (t.startsWith(date) ? h.relative_humidity_2m[idx] : null)).filter((v) => v !== null);
    const humidity = dayHours.length ? Math.round(dayHours.reduce((a, b) => a + b, 0) / dayHours.length) : 0;
    return {
      dayOffset: i,
      date,
      condition: codeToCondition(d.weather_code[i], d.wind_speed_10m_max[i]),
      high: Math.round(d.temperature_2m_max[i]),
      low: Math.round(d.temperature_2m_min[i]),
      rainChance: d.precipitation_probability_max[i] ?? 0,
      humidity,
      windSpeed: Math.round(d.wind_speed_10m_max[i]),
      uvIndex: Math.round(d.uv_index_max[i] ?? 0),
      sunrise: timePart(d.sunrise[i]),
      sunset: timePart(d.sunset[i]),
    };
  });

  // ---- Hourly (next 24 h starting from the current hour) ----
  const currentHourKey = `${c.time.slice(0, 13)}:00`;
  let startIndex = h.time.indexOf(currentHourKey);
  if (startIndex < 0) startIndex = 0;
  const today = weekly[0].date;
  const hourly = h.time.slice(startIndex, startIndex + 24).map((time, offset) => {
    const i = startIndex + offset;
    const hour = Number(time.slice(11, 13));
    return {
      hour,
      dayIndex: time.startsWith(today) ? 0 : 1,
      time: `${String(hour).padStart(2, '0')}:00`,
      temperature: Math.round(h.temperature_2m[i]),
      condition: codeToCondition(h.weather_code[i], h.wind_speed_10m[i]),
      isDay: h.is_day[i] === 1,
      rainChance: h.precipitation_probability[i] ?? 0,
      windSpeed: Math.round(h.wind_speed_10m[i]),
      humidity: Math.round(h.relative_humidity_2m[i]),
    };
  });

  // ---- Current ----
  const condition = codeToCondition(c.weather_code, c.wind_speed_10m);
  const current = {
    ...city,
    temperature: Math.round(c.temperature_2m),
    condition,
    feelsLike: Math.round(c.apparent_temperature),
    humidity: Math.round(c.relative_humidity_2m),
    windSpeed: Math.round(c.wind_speed_10m),
    windDirection: '',
    visibility: Math.round((c.visibility ?? 10000) / 1000),
    pressure: Math.round(c.pressure_msl),
    uvIndex: Math.round(c.uv_index ?? 0),
    sunrise: weekly[0].sunrise,
    sunset: weekly[0].sunset,
    high: weekly[0].high,
    low: weekly[0].low,
    isDay: c.is_day === 1,
    description: buildDescription(condition, weekly[0].high, weekly[0].low, weekly[0].rainChance),
  };

  return { current, weekly, hourly, source: 'live' };
}
