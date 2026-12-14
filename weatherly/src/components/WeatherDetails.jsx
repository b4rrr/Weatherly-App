import { Thermometer, Droplets, Wind, Eye, Gauge, SunMedium, Navigation2 } from 'lucide-react';
import WeatherCard from './WeatherCard';
import { useApp } from '../context/AppContext';
import { formatTemperature, formatWindSpeed } from '../utils/temperatureConverter';
import { getHumidityLevel, getPressureLevel, getUvLevel, getVisibilityLevel } from '../utils/weatherHelpers';

// Compass direction → rotation for the wind arrow
const directionDegrees = { N: 0, NE: 45, E: 90, SE: 135, S: 180, SW: 225, W: 270, NW: 315 };

/**
 * "Today's highlights" grid: feels like, humidity, wind,
 * visibility, pressure and UV index.
 */
export default function WeatherDetails({ current }) {
  const { settings } = useApp();
  if (!current) return null;

  const unit = settings.temperatureUnit;
  const uv = getUvLevel(current.uvIndex);
  const feelsDiff = current.feelsLike - current.temperature;
  const windRotation = directionDegrees[current.windDirection];

  // Cards hidden in Settings change the count – pick column counts that keep rows even
  const cardCount = 4 + (settings.showFeelsLike ? 1 : 0) + (settings.showUvIndex ? 1 : 0);
  const gridStyle = {
    '--detail-cols': cardCount,
    '--detail-cols-tablet': cardCount % 3 === 0 ? 3 : 2,
  };

  return (
    <div className={`details-grid ${cardCount === 5 ? 'span-last' : ''}`} style={gridStyle}>
      {settings.showFeelsLike && (
        <WeatherCard
          icon={Thermometer}
          label="Feels like"
          value={formatTemperature(current.feelsLike, unit)}
          accent="#EA580C"
          note={
            feelsDiff === 0
              ? 'Same as the actual temperature.'
              : feelsDiff < 0
                ? 'Wind makes it feel colder.'
                : 'Humidity makes it feel warmer.'
          }
        />
      )}

      <WeatherCard
        icon={Droplets}
        label="Humidity"
        value={`${current.humidity}%`}
        accent="#0891B2"
        note={getHumidityLevel(current.humidity)}
      >
        <div className="meter" aria-hidden="true">
          <span style={{ width: `${current.humidity}%`, backgroundColor: '#0891B2' }} />
        </div>
      </WeatherCard>

      <WeatherCard
        icon={Wind}
        label="Wind"
        value={formatWindSpeed(current.windSpeed, settings.windUnit)}
        accent="#0D9488"
        note={current.windDirection ? `From the ${current.windDirection}` : 'Wind speed at 10 m'}
        badge={
          windRotation !== undefined && (
            <span className="wind-arrow" style={{ transform: `rotate(${windRotation + 180}deg)` }} aria-hidden="true">
              <Navigation2 size={14} fill="currentColor" />
            </span>
          )
        }
      />

      <WeatherCard
        icon={Eye}
        label="Visibility"
        value={`${current.visibility} km`}
        accent="#7C3AED"
        note={getVisibilityLevel(current.visibility)}
      />

      <WeatherCard
        icon={Gauge}
        label="Pressure"
        value={`${current.pressure} hPa`}
        accent="#2563EB"
        note={`${getPressureLevel(current.pressure)} pressure`}
      />

      {settings.showUvIndex && (
        <WeatherCard
          icon={SunMedium}
          label="UV index"
          value={current.uvIndex}
          accent={uv.color}
          note={uv.advice}
          badge={
            <span className="uv-label" style={{ color: uv.color, backgroundColor: `${uv.color}1a` }}>
              {uv.label}
            </span>
          }
        >
          <div className="uv-scale" aria-hidden="true">
            <span className="uv-scale__marker" style={{ left: `${Math.min(current.uvIndex / 11, 1) * 100}%` }} />
          </div>
        </WeatherCard>
      )}
    </div>
  );
}
