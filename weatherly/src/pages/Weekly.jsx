import { useEffect, useState } from 'react';
import { Droplets, Wind, SunMedium, Sunrise, Sunset, Umbrella, ArrowUp, ArrowDown } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import WeeklyForecast from '../components/WeeklyForecast';
import WeatherIcon from '../components/WeatherIcon';
import { useApp } from '../context/AppContext';
import { formatTemperature, formatWindSpeed } from '../utils/temperatureConverter';
import { formatClockTime, formatISODate, getUvLevel } from '../utils/weatherHelpers';

/**
 * PAGE 3 – 7-day forecast with a detail panel for the selected day.
 */
export default function Weekly() {
  const { weather, settings, selectedCityId } = useApp();
  const { current, weekly } = weather;
  const [selectedIndex, setSelectedIndex] = useState(0);

  // A new city starts with "now" / "today" selected
  useEffect(() => setSelectedIndex(0), [selectedCityId]);

  if (!current || !weekly?.length) {
    return <p className="empty-text">The 7-day forecast is not available for this city.</p>;
  }

  const day = weekly[selectedIndex] || weekly[0];
  const unit = settings.temperatureUnit;
  const uv = getUvLevel(day.uvIndex);

  // Move between days with the arrow buttons
  const goTo = (index) => setSelectedIndex(Math.min(Math.max(index, 0), weekly.length - 1));

  return (
    <div className="page">
      <PageHeader
        eyebrow={`${current.city}, ${current.country}`}
        title="7-day forecast"
        subtitle="Select a day to see its full details. Today is highlighted."
      />

      <div className="weekly-layout">
        <section className="card">
          <WeeklyForecast days={weekly} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
        </section>

        <aside className="card day-detail" aria-live="polite">
          <header className="day-detail__header">
            <div>
              <span className="page-header__eyebrow">{day.dayOffset === 0 ? 'Today' : 'Forecast'}</span>
              <h3>{formatISODate(day.date, { weekday: 'long', month: 'long', day: 'numeric' })}</h3>
            </div>
            <div className="day-detail__nav">
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => goTo(selectedIndex - 1)}
                disabled={selectedIndex === 0}
              >
                Previous
              </button>
              <button
                type="button"
                className="btn btn--ghost btn--sm"
                onClick={() => goTo(selectedIndex + 1)}
                disabled={selectedIndex === weekly.length - 1}
              >
                Next
              </button>
            </div>
          </header>

          <div className="day-detail__main">
            <WeatherIcon condition={day.condition} size={64} badge />
            <div>
              <p className="day-detail__condition">{day.condition}</p>
              <p className="day-detail__temps">
                <span>
                  <ArrowUp size={18} /> {formatTemperature(day.high, unit)}
                </span>
                <span className="muted">
                  <ArrowDown size={18} /> {formatTemperature(day.low, unit)}
                </span>
              </p>
            </div>
          </div>

          <ul className="detail-grid">
            <li>
              <Umbrella size={18} />
              <span className="muted">Rain chance</span>
              <strong>{day.rainChance}%</strong>
            </li>
            <li>
              <Droplets size={18} />
              <span className="muted">Humidity</span>
              <strong>{day.humidity}%</strong>
            </li>
            <li>
              <Wind size={18} />
              <span className="muted">Wind</span>
              <strong>{formatWindSpeed(day.windSpeed, settings.windUnit)}</strong>
            </li>
            <li>
              <SunMedium size={18} />
              <span className="muted">UV index</span>
              <strong>
                {day.uvIndex} <small style={{ color: uv.color }}>{uv.label}</small>
              </strong>
            </li>
            {settings.showSunTimes && (
              <>
                <li>
                  <Sunrise size={18} />
                  <span className="muted">Sunrise</span>
                  <strong>{formatClockTime(day.sunrise, settings.timeFormat)}</strong>
                </li>
                <li>
                  <Sunset size={18} />
                  <span className="muted">Sunset</span>
                  <strong>{formatClockTime(day.sunset, settings.timeFormat)}</strong>
                </li>
              </>
            )}
          </ul>

          <p className="day-detail__tip">
            {day.rainChance >= 50
              ? 'Rain is likely – take an umbrella and allow extra travel time.'
              : day.windSpeed >= 25
                ? 'A windy day – secure loose items outdoors.'
                : day.uvIndex >= 8
                  ? 'Very strong sun – wear sunscreen and a hat.'
                  : 'Good conditions for outdoor plans.'}
          </p>
        </aside>
      </div>
    </div>
  );
}
