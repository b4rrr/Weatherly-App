/**
 * Weatherly sample weather data
 * ---------------------------------------------------------------
 * All values are stored in metric units (°C, km/h, km, hPa) and
 * converted for display in utils/temperatureConverter.js.
 *
 * Data structures in this file:
 *   1. cities            – city metadata (country, coordinates, timezone)
 *   2. currentWeather    – current conditions for each city
 *   3. weeklyForecast    – 7-day forecast for each city
 *   4. hourlyForecast    – 24-hour forecast, generated from the above
 *   5. climateNormals    – seasonal averages used on the Analytics page
 *   6. defaultFavorites  – favorite cities a brand-new user starts with
 */

/* ---------------------------------------------------------------
 * 1. Cities
 * ------------------------------------------------------------- */
export const cities = [
  { id: 'lahore', city: 'Lahore', country: 'Pakistan', countryCode: 'PK', lat: 31.5204, lon: 74.3587, timezone: 'Asia/Karachi' },
  { id: 'karachi', city: 'Karachi', country: 'Pakistan', countryCode: 'PK', lat: 24.8607, lon: 67.0011, timezone: 'Asia/Karachi' },
  { id: 'islamabad', city: 'Islamabad', country: 'Pakistan', countryCode: 'PK', lat: 33.6844, lon: 73.0479, timezone: 'Asia/Karachi' },
  { id: 'london', city: 'London', country: 'United Kingdom', countryCode: 'GB', lat: 51.5072, lon: -0.1276, timezone: 'Europe/London' },
  { id: 'new-york', city: 'New York', country: 'United States', countryCode: 'US', lat: 40.7128, lon: -74.006, timezone: 'America/New_York' },
  { id: 'dubai', city: 'Dubai', country: 'United Arab Emirates', countryCode: 'AE', lat: 25.2048, lon: 55.2708, timezone: 'Asia/Dubai' },
  { id: 'tokyo', city: 'Tokyo', country: 'Japan', countryCode: 'JP', lat: 35.6762, lon: 139.6503, timezone: 'Asia/Tokyo' },
  { id: 'paris', city: 'Paris', country: 'France', countryCode: 'FR', lat: 48.8566, lon: 2.3522, timezone: 'Europe/Paris' },
  { id: 'sydney', city: 'Sydney', country: 'Australia', countryCode: 'AU', lat: -33.8688, lon: 151.2093, timezone: 'Australia/Sydney' },
  { id: 'toronto', city: 'Toronto', country: 'Canada', countryCode: 'CA', lat: 43.6532, lon: -79.3832, timezone: 'America/Toronto' },
];

/* ---------------------------------------------------------------
 * 2. Current weather
 *    sunrise / sunset are stored as 24-hour "HH:MM" local time and
 *    formatted to 12h or 24h according to the user's settings.
 * ------------------------------------------------------------- */
export const currentWeather = {
  lahore: {
    temperature: 18, condition: 'Haze', feelsLike: 17, humidity: 62, windSpeed: 8, windDirection: 'NW',
    visibility: 3, pressure: 1018, uvIndex: 3, sunrise: '06:58', sunset: '17:12', high: 21, low: 8,
    description: 'Hazy skies with mild afternoon sunshine. Smog may reduce visibility in the evening.',
  },
  karachi: {
    temperature: 26, condition: 'Sunny', feelsLike: 27, humidity: 45, windSpeed: 14, windDirection: 'NE',
    visibility: 8, pressure: 1015, uvIndex: 5, sunrise: '07:14', sunset: '17:48', high: 29, low: 15,
    description: 'Sunny and pleasant with a dry north-easterly breeze from the land.',
  },
  islamabad: {
    temperature: 14, condition: 'Partly Cloudy', feelsLike: 13, humidity: 55, windSpeed: 9, windDirection: 'N',
    visibility: 10, pressure: 1020, uvIndex: 3, sunrise: '07:02', sunset: '17:05', high: 18, low: 4,
    description: 'A mix of sun and clouds over the Margalla Hills. Cold night ahead.',
  },
  london: {
    temperature: 7, condition: 'Light Rain', feelsLike: 4, humidity: 86, windSpeed: 22, windDirection: 'SW',
    visibility: 8, pressure: 1006, uvIndex: 1, sunrise: '08:00', sunset: '15:52', high: 9, low: 4,
    description: 'Light showers pushing through on a brisk south-westerly wind. Keep an umbrella handy.',
  },
  'new-york': {
    temperature: 3, condition: 'Cloudy', feelsLike: -1, humidity: 60, windSpeed: 18, windDirection: 'NW',
    visibility: 14, pressure: 1014, uvIndex: 1, sunrise: '07:13', sunset: '16:29', high: 5, low: -2,
    description: 'Grey and chilly with a biting wind chill. Dress in layers.',
  },
  dubai: {
    temperature: 25, condition: 'Sunny', feelsLike: 26, humidity: 55, windSpeed: 13, windDirection: 'NW',
    visibility: 10, pressure: 1016, uvIndex: 6, sunrise: '06:57', sunset: '17:31', high: 27, low: 18,
    description: 'Clear, warm and sunny – a perfect winter day by the coast.',
  },
  tokyo: {
    temperature: 9, condition: 'Clear', feelsLike: 7, humidity: 45, windSpeed: 11, windDirection: 'N',
    visibility: 16, pressure: 1021, uvIndex: 2, sunrise: '06:44', sunset: '16:29', high: 12, low: 3,
    description: 'Crisp, dry and clear. Excellent visibility across the city.',
  },
  paris: {
    temperature: 6, condition: 'Overcast', feelsLike: 3, humidity: 84, windSpeed: 15, windDirection: 'W',
    visibility: 9, pressure: 1011, uvIndex: 1, sunrise: '08:37', sunset: '16:54', high: 8, low: 3,
    description: 'Overcast and damp with low clouds hanging over the Seine.',
  },
  sydney: {
    temperature: 26, condition: 'Partly Cloudy', feelsLike: 27, humidity: 63, windSpeed: 19, windDirection: 'NE',
    visibility: 10, pressure: 1012, uvIndex: 11, sunrise: '05:39', sunset: '20:01', high: 28, low: 19,
    description: 'Warm summer day with a sea breeze. Extreme UV – sun protection essential.',
  },
  toronto: {
    temperature: -3, condition: 'Snow', feelsLike: -9, humidity: 78, windSpeed: 24, windDirection: 'W',
    visibility: 4, pressure: 1009, uvIndex: 1, sunrise: '07:43', sunset: '16:42', high: -1, low: -7,
    description: 'Steady snowfall with gusty winds. Roads may be slippery.',
  },
};

/* ---------------------------------------------------------------
 * 3. Weekly (7-day) forecast
 *    Each row: [condition, high, low, rainChance %, humidity %, wind km/h, uvIndex]
 *    Day 0 is always "today" – dates are attached at runtime.
 * ------------------------------------------------------------- */
const weeklyRows = {
  lahore: [
    ['Haze', 21, 8, 5, 62, 8, 3], ['Sunny', 22, 9, 0, 55, 10, 4], ['Partly Cloudy', 20, 9, 10, 60, 9, 3],
    ['Fog', 17, 7, 5, 78, 6, 2], ['Haze', 19, 7, 0, 66, 7, 3], ['Sunny', 22, 8, 0, 52, 11, 4], ['Cloudy', 19, 10, 25, 64, 12, 2],
  ],
  karachi: [
    ['Sunny', 29, 15, 0, 45, 14, 5], ['Sunny', 30, 16, 0, 42, 15, 6], ['Partly Cloudy', 28, 16, 5, 50, 16, 5],
    ['Sunny', 29, 15, 0, 48, 13, 6], ['Haze', 27, 14, 0, 55, 12, 4], ['Sunny', 28, 15, 0, 47, 17, 6], ['Partly Cloudy', 27, 16, 10, 52, 18, 5],
  ],
  islamabad: [
    ['Partly Cloudy', 18, 4, 10, 55, 9, 3], ['Sunny', 19, 4, 0, 48, 8, 4], ['Cloudy', 16, 6, 30, 62, 12, 2],
    ['Light Rain', 13, 5, 65, 80, 15, 1], ['Partly Cloudy', 15, 3, 20, 64, 10, 3], ['Sunny', 18, 2, 0, 50, 7, 4], ['Sunny', 19, 3, 0, 47, 8, 4],
  ],
  london: [
    ['Light Rain', 9, 4, 70, 86, 22, 1], ['Rain', 10, 6, 85, 90, 28, 1], ['Cloudy', 8, 3, 35, 82, 18, 1],
    ['Partly Cloudy', 7, 1, 15, 76, 14, 1], ['Overcast', 8, 4, 30, 84, 16, 1], ['Light Rain', 9, 5, 60, 88, 21, 1], ['Partly Cloudy', 7, 2, 20, 79, 13, 1],
  ],
  'new-york': [
    ['Cloudy', 5, -2, 20, 60, 18, 1], ['Snow', 1, -4, 75, 82, 25, 1], ['Partly Cloudy', 2, -5, 10, 58, 20, 2],
    ['Sunny', 4, -3, 0, 50, 12, 2], ['Cloudy', 6, 0, 25, 64, 15, 1], ['Rain', 8, 3, 80, 88, 22, 1], ['Partly Cloudy', 5, -1, 15, 62, 16, 2],
  ],
  dubai: [
    ['Sunny', 27, 18, 0, 55, 13, 6], ['Sunny', 28, 19, 0, 52, 12, 6], ['Partly Cloudy', 26, 19, 5, 60, 18, 5],
    ['Windy', 25, 18, 0, 48, 32, 6], ['Sunny', 26, 17, 0, 50, 14, 6], ['Sunny', 27, 18, 0, 53, 11, 6], ['Partly Cloudy', 26, 18, 10, 58, 15, 5],
  ],
  tokyo: [
    ['Clear', 12, 3, 0, 45, 11, 2], ['Sunny', 13, 4, 0, 42, 10, 3], ['Partly Cloudy', 11, 4, 10, 50, 12, 2],
    ['Cloudy', 10, 5, 30, 60, 14, 1], ['Light Rain', 9, 5, 60, 75, 16, 1], ['Sunny', 12, 2, 0, 44, 9, 3], ['Clear', 13, 3, 0, 40, 10, 3],
  ],
  paris: [
    ['Overcast', 8, 3, 40, 84, 15, 1], ['Light Rain', 9, 5, 65, 88, 19, 1], ['Rain', 10, 6, 80, 91, 24, 1],
    ['Cloudy', 7, 2, 30, 80, 14, 1], ['Fog', 6, 1, 10, 92, 6, 1], ['Partly Cloudy', 8, 2, 15, 78, 11, 1], ['Overcast', 7, 3, 35, 83, 13, 1],
  ],
  sydney: [
    ['Partly Cloudy', 28, 19, 15, 63, 19, 11], ['Sunny', 30, 20, 5, 58, 17, 12], ['Thunderstorm', 27, 20, 75, 78, 26, 8],
    ['Partly Cloudy', 26, 19, 30, 70, 21, 10], ['Sunny', 27, 18, 5, 60, 18, 12], ['Sunny', 29, 19, 0, 55, 16, 12], ['Light Rain', 25, 19, 55, 76, 22, 7],
  ],
  toronto: [
    ['Snow', -1, -7, 80, 78, 24, 1], ['Cloudy', -2, -9, 30, 70, 20, 1], ['Sunny', -4, -12, 0, 60, 15, 1],
    ['Partly Cloudy', -1, -8, 10, 64, 14, 1], ['Snow', 0, -5, 70, 84, 22, 1], ['Cloudy', 1, -4, 25, 74, 18, 1], ['Partly Cloudy', -2, -8, 15, 68, 16, 1],
  ],
};

/** Convert compact rows into readable forecast objects. */
export const weeklyForecast = Object.fromEntries(
  Object.entries(weeklyRows).map(([id, rows]) => [
    id,
    rows.map(([condition, high, low, rainChance, humidity, windSpeed, uvIndex], dayOffset) => ({
      dayOffset,
      condition,
      high,
      low,
      rainChance,
      humidity,
      windSpeed,
      uvIndex,
    })),
  ])
);

/* ---------------------------------------------------------------
 * 4. Hourly forecast (generated)
 *    A smooth daily temperature curve between each day's low (≈ 6 AM)
 *    and high (≈ 3 PM), with small deterministic variation so the data
 *    looks realistic but never changes between page reloads.
 * ------------------------------------------------------------- */

// Conditions that can appear as "neighbours" of each condition within a day
const conditionNeighbours = {
  Sunny: 'Partly Cloudy',
  Clear: 'Partly Cloudy',
  'Partly Cloudy': 'Cloudy',
  Cloudy: 'Partly Cloudy',
  Overcast: 'Cloudy',
  'Light Rain': 'Cloudy',
  Rain: 'Light Rain',
  Thunderstorm: 'Rain',
  Snow: 'Cloudy',
  Fog: 'Haze',
  Haze: 'Partly Cloudy',
  Windy: 'Sunny',
};

/** Tiny deterministic pseudo-random generator (0..1) from a string + number. */
function seededRandom(seed, n) {
  let hash = 0;
  const text = `${seed}-${n}`;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) | 0;
  }
  const x = Math.sin(hash) * 10000;
  return x - Math.floor(x);
}

/** Convert "HH:MM" into decimal hours (e.g. "06:30" -> 6.5). */
function toDecimalHours(time) {
  const [h, m] = time.split(':').map(Number);
  return h + m / 60;
}

/** Temperature at a given hour following a smooth low→high→low curve. */
function temperatureAtHour(hour, low, high, nextLow) {
  if (hour >= 6 && hour <= 15) {
    const progress = (hour - 6) / 9; // warming phase
    return low + (high - low) * Math.sin((progress * Math.PI) / 2);
  }
  // cooling phase: from 15:00 today to 06:00 next morning
  const hoursSincePeak = hour > 15 ? hour - 15 : hour + 9;
  const progress = hoursSincePeak / 15;
  return high - (high - nextLow) * Math.sin((progress * Math.PI) / 2);
}

/**
 * Build the next 24 hours of forecast for a city.
 * @param {string} cityId
 * @param {number} startHour – current local hour in the city (0–23)
 */
export function generateHourlyForecast(cityId, startHour) {
  const current = currentWeather[cityId];
  const week = weeklyForecast[cityId];
  if (!current || !week) return [];

  const sunrise = toDecimalHours(current.sunrise);
  const sunset = toDecimalHours(current.sunset);

  return Array.from({ length: 24 }, (_, index) => {
    const absoluteHour = startHour + index;
    const hour = absoluteHour % 24;
    const dayIndex = Math.floor(absoluteHour / 24);
    // Before 6 AM the temperature still follows the previous day's curve
    const curveDay = hour < 6 ? Math.max(dayIndex - 1, 0) : dayIndex;
    const day = week[Math.min(curveDay, week.length - 1)];
    const nextDay = week[Math.min(curveDay + 1, week.length - 1)];
    const conditionDay = week[Math.min(dayIndex, week.length - 1)];
    const noise = seededRandom(cityId, absoluteHour);

    let temperature = temperatureAtHour(hour, day.low, day.high, nextDay.low) + (noise - 0.5);
    // The very first hour always matches "current" conditions exactly
    if (index === 0) temperature = current.temperature;

    const condition =
      index === 0
        ? current.condition
        : noise > 0.78
          ? conditionNeighbours[conditionDay.condition] || conditionDay.condition
          : conditionDay.condition;

    const rainChance = Math.max(0, Math.min(100, Math.round(conditionDay.rainChance + (noise - 0.5) * 24)));
    const windSpeed = Math.max(2, Math.round(conditionDay.windSpeed + (noise - 0.5) * 8));
    const humidity = Math.max(15, Math.min(100, Math.round(conditionDay.humidity + (hour < 8 || hour > 20 ? 6 : -4) + (noise - 0.5) * 6)));

    return {
      hour,
      dayIndex,
      time: `${String(hour).padStart(2, '0')}:00`,
      temperature: Math.round(temperature),
      condition,
      isDay: hour >= sunrise && hour < sunset,
      rainChance,
      windSpeed,
      humidity,
    };
  });
}

/* ---------------------------------------------------------------
 * 5. Climate normals – typical seasonal averages (winter in the north,
 *    summer in Sydney). Used for "this week vs. normal" comparisons.
 * ------------------------------------------------------------- */
export const climateNormals = {
  lahore: { avgHigh: 22, avgLow: 7, rainyDays: 2 },
  karachi: { avgHigh: 27, avgLow: 13, rainyDays: 1 },
  islamabad: { avgHigh: 19, avgLow: 3, rainyDays: 3 },
  london: { avgHigh: 9, avgLow: 4, rainyDays: 12 },
  'new-york': { avgHigh: 6, avgLow: -1, rainyDays: 10 },
  dubai: { avgHigh: 26, avgLow: 17, rainyDays: 1 },
  tokyo: { avgHigh: 12, avgLow: 4, rainyDays: 5 },
  paris: { avgHigh: 8, avgLow: 3, rainyDays: 11 },
  sydney: { avgHigh: 25, avgLow: 17, rainyDays: 8 },
  toronto: { avgHigh: 1, avgLow: -5, rainyDays: 12 },
};

/* ---------------------------------------------------------------
 * 6. Favorite cities for a first-time visitor
 * ------------------------------------------------------------- */
export const defaultFavorites = ['lahore', 'london', 'dubai'];

/** Default application settings (persisted to LocalStorage). */
export const defaultSettings = {
  temperatureUnit: 'C', // 'C' | 'F'
  windUnit: 'kmh', // 'kmh' | 'mph' | 'ms' | 'kn'
  theme: 'light', // 'light' | 'dark'
  defaultCity: 'lahore',
  timeFormat: '12h', // '12h' | '24h'
  dataSource: 'sample', // 'sample' | 'live'
  showFeelsLike: true,
  showSunTimes: true,
  showUvIndex: true,
  showDescription: true,
};

/** Quick lookup of a city by id. */
export function getCityById(id) {
  return cities.find((c) => c.id === id) || null;
}
