/**
 * Unit conversion helpers.
 * All sample data is stored in °C and km/h – these helpers convert
 * values for display based on the user's settings.
 */

/** Celsius → Fahrenheit */
export function celsiusToFahrenheit(celsius) {
  return (celsius * 9) / 5 + 32;
}

/** Fahrenheit → Celsius */
export function fahrenheitToCelsius(fahrenheit) {
  return ((fahrenheit - 32) * 5) / 9;
}

/** Convert a Celsius value to the selected unit and round it. */
export function convertTemperature(celsius, unit = 'C') {
  if (celsius === null || celsius === undefined || Number.isNaN(celsius)) return null;
  const value = unit === 'F' ? celsiusToFahrenheit(celsius) : celsius;
  return Math.round(value);
}

/** Display string, e.g. "28°" or "28°C". */
export function formatTemperature(celsius, unit = 'C', withUnit = false) {
  const value = convertTemperature(celsius, unit);
  if (value === null) return '--';
  return withUnit ? `${value}°${unit}` : `${value}°`;
}

/** Wind speed units available in Settings. */
export const windUnits = {
  kmh: { label: 'km/h', factor: 1 },
  mph: { label: 'mph', factor: 0.621371 },
  ms: { label: 'm/s', factor: 1 / 3.6 },
  kn: { label: 'knots', factor: 0.539957 },
};

/** Convert km/h into the selected wind unit. */
export function convertWindSpeed(kmh, unit = 'kmh') {
  const { factor } = windUnits[unit] || windUnits.kmh;
  const value = kmh * factor;
  // m/s reads better with one decimal place
  return unit === 'ms' ? Math.round(value * 10) / 10 : Math.round(value);
}

/** Display string, e.g. "12 km/h". */
export function formatWindSpeed(kmh, unit = 'kmh') {
  if (kmh === null || kmh === undefined) return '--';
  return `${convertWindSpeed(kmh, unit)} ${(windUnits[unit] || windUnits.kmh).label}`;
}
