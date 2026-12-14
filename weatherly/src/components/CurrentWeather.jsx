import { MapPin, Heart, Droplets, Wind, Umbrella, ArrowUp, ArrowDown, Loader2 } from 'lucide-react';
import WeatherIllustration from './WeatherIllustration';
import { useApp } from '../context/AppContext';
import useNow from '../hooks/useNow';
import { formatTemperature, formatWindSpeed } from '../utils/temperatureConverter';
import { getCityClock, getConditionMeta, getGreeting, timeToHours } from '../utils/weatherHelpers';

/**
 * The large hero card on the dashboard: city, live local time,
 * big temperature, condition, high/low and an animated illustration.
 */
export default function CurrentWeather({ current, todayRain, loading, source }) {
  const { settings, isFavorite, toggleFavorite } = useApp();
  const now = useNow(15000); // keeps the clock ticking

  if (!current) return null;

  const clock = getCityClock(current.timezone, now);
  const hoursNow = clock.hour + clock.minute / 60;
  const isDay =
    current.isDay ?? (hoursNow >= timeToHours(current.sunrise) && hoursNow < timeToHours(current.sunset));
  const { theme } = getConditionMeta(current.condition, isDay);
  const unit = settings.temperatureUnit;

  const dateText = new Intl.DateTimeFormat('en-US', {
    timeZone: current.timezone,
    weekday: 'long',
    day: 'numeric',
    month: 'long',
  }).format(now);
  const timeText = new Intl.DateTimeFormat('en-US', {
    timeZone: current.timezone,
    hour: 'numeric',
    minute: '2-digit',
    hour12: settings.timeFormat === '12h',
  }).format(now);
  const favorite = isFavorite(current.id);

  return (
    <section className={`hero hero--${theme} ${isDay ? 'is-day' : 'is-night'}`} aria-label="Current weather">
      <div className="hero__top">
        <div className="hero__location">
          <MapPin size={18} />
          <div>
            <h2>{current.city}</h2>
            <span>{current.country}</span>
          </div>
        </div>
        <div className="hero__top-actions">
          <span className="hero__badge">
            {loading ? <Loader2 size={14} className="spin" /> : <span className="hero__dot" />}
            {source === 'live' ? 'Live' : 'Sample'}
          </span>
          <button
            type="button"
            className={`hero__fav ${favorite ? 'is-active' : ''}`}
            onClick={() => toggleFavorite(current.id)}
            aria-pressed={favorite}
            aria-label={favorite ? 'Remove from favorites' : 'Add to favorites'}
            title={favorite ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart size={18} fill={favorite ? 'currentColor' : 'none'} />
          </button>
        </div>
      </div>

      <p className="hero__date">
        {getGreeting(clock.hour)} · {dateText} · <time>{timeText}</time>
      </p>

      <div className="hero__body">
        <div className="hero__main">
          <div className="hero__temp">
            {formatTemperature(current.temperature, unit)}
            <span className="hero__unit">{unit}</span>
          </div>
          <p className="hero__condition">{current.condition}</p>
          <div className="hero__range">
            <span>
              <ArrowUp size={16} /> H: {formatTemperature(current.high, unit)}
            </span>
            <span>
              <ArrowDown size={16} /> L: {formatTemperature(current.low, unit)}
            </span>
            {settings.showFeelsLike && <span>Feels like {formatTemperature(current.feelsLike, unit)}</span>}
          </div>
        </div>
        <div className="hero__art">
          <WeatherIllustration condition={current.condition} isDay={isDay} />
        </div>
      </div>

      {settings.showDescription && <p className="hero__description">{current.description}</p>}

      <div className="hero__chips">
        <span className="chip">
          <Droplets size={16} /> {current.humidity}% humidity
        </span>
        <span className="chip">
          <Wind size={16} /> {formatWindSpeed(current.windSpeed, settings.windUnit)} {current.windDirection}
        </span>
        <span className="chip">
          <Umbrella size={16} /> {todayRain ?? 0}% rain
        </span>
      </div>
    </section>
  );
}
