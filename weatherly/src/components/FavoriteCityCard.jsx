import { ArrowRight, Droplets, Trash2, Wind } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { useApp } from '../context/AppContext';
import useNow from '../hooks/useNow';
import useWeather from '../hooks/useWeather';
import { formatTemperature, formatWindSpeed } from '../utils/temperatureConverter';
import { getCityClock, getConditionMeta, timeToHours } from '../utils/weatherHelpers';

/**
 * Summary card for a saved city with "View" and "Remove" actions.
 */
export default function FavoriteCityCard({ cityId, onView, onRemove, isSelected }) {
  const { settings } = useApp();
  const now = useNow(30000);
  // Same source as the dashboard: sample data, or live data when enabled
  const { current, weekly, loading } = useWeather(cityId, settings.dataSource);
  if (!current) return null;

  const clock = getCityClock(current.timezone, now);
  const hoursNow = clock.hour + clock.minute / 60;
  const isDay =
    current.isDay ?? (hoursNow >= timeToHours(current.sunrise) && hoursNow < timeToHours(current.sunset));
  const { theme } = getConditionMeta(current.condition, isDay);
  const unit = settings.temperatureUnit;
  const localTime = new Intl.DateTimeFormat('en-US', {
    timeZone: current.timezone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: settings.timeFormat === '12h',
  }).format(now);

  return (
    <article
      className={`card fav-card fav-card--${theme} ${isSelected ? 'is-selected' : ''} ${loading ? 'is-loading' : ''}`}
      aria-busy={loading}
    >
      <div className="fav-card__top">
        <div>
          <h3>{current.city}</h3>
          <span className="muted">
            {current.country} · {localTime}
          </span>
        </div>
        <WeatherIcon condition={current.condition} isDay={isDay} size={34} badge />
      </div>

      <div className="fav-card__temp">
        <strong>{formatTemperature(current.temperature, unit)}</strong>
        <div>
          <span>{current.condition}</span>
          <span className="muted">
            H {formatTemperature(current.high, unit)} · L {formatTemperature(current.low, unit)}
          </span>
        </div>
      </div>

      <div className="fav-card__meta">
        <span>
          <Droplets size={14} /> {current.humidity}%
        </span>
        <span>
          <Wind size={14} /> {formatWindSpeed(current.windSpeed, settings.windUnit)}
        </span>
        <span className="muted">Rain {weekly[0].rainChance}%</span>
      </div>

      <div className="fav-card__actions">
        <button type="button" className="btn btn--primary btn--sm" onClick={() => onView(cityId)}>
          {isSelected ? 'Viewing' : 'View weather'} <ArrowRight size={16} />
        </button>
        <button
          type="button"
          className="btn btn--ghost btn--sm btn--danger"
          onClick={() => onRemove(cityId)}
          aria-label={`Remove ${current.city} from favorites`}
        >
          <Trash2 size={16} /> Remove
        </button>
      </div>
    </article>
  );
}
