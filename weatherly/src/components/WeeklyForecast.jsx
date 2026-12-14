import { Droplets } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { useApp } from '../context/AppContext';
import { formatTemperature } from '../utils/temperatureConverter';
import { formatISODate } from '../utils/weatherHelpers';

/**
 * 7-day forecast list. Each row shows the day, icon, rain chance and a
 * temperature range bar scaled to the whole week (Apple Weather style).
 *
 * @param {Array}    days          – weekly forecast items
 * @param {number}   selectedIndex – highlighted row (optional)
 * @param {Function} onSelect      – row click handler (optional)
 * @param {boolean}  compact       – smaller version for the dashboard
 */
export default function WeeklyForecast({ days, selectedIndex = null, onSelect, compact = false }) {
  const { settings } = useApp();
  if (!days?.length) return <p className="empty-text">No forecast available.</p>;

  const unit = settings.temperatureUnit;
  const weekMin = Math.min(...days.map((d) => d.low));
  const weekMax = Math.max(...days.map((d) => d.high));
  const span = Math.max(weekMax - weekMin, 1);

  return (
    <ul className={`weekly ${compact ? 'weekly--compact' : ''}`}>
      {days.map((day, index) => {
        const isToday = day.dayOffset === 0;
        const left = ((day.low - weekMin) / span) * 100;
        const width = ((day.high - day.low) / span) * 100;
        const Tag = onSelect ? 'button' : 'div';

        return (
          <li key={day.date}>
            <Tag
              type={onSelect ? 'button' : undefined}
              className={`day-row ${isToday ? 'is-today' : ''} ${selectedIndex === index ? 'is-selected' : ''} ${onSelect ? 'is-clickable' : ''}`}
              onClick={onSelect ? () => onSelect(index) : undefined}
              aria-pressed={onSelect ? selectedIndex === index : undefined}
            >
              <span className="day-row__day">
                <strong>
                  {isToday ? (
                    'Today'
                  ) : compact ? (
                    formatISODate(day.date, { weekday: 'short' })
                  ) : (
                    <>
                      <span className="day-name--long">{formatISODate(day.date, { weekday: 'long' })}</span>
                      <span className="day-name--short">{formatISODate(day.date, { weekday: 'short' })}</span>
                    </>
                  )}
                </strong>
                {!compact && <small>{formatISODate(day.date, { month: 'short', day: 'numeric' })}</small>}
              </span>

              <span className="day-row__condition">
                <WeatherIcon condition={day.condition} size={compact ? 24 : 28} />
                {!compact && <span className="day-row__condition-text">{day.condition}</span>}
              </span>

              <span className={`day-row__rain ${day.rainChance >= 50 ? 'is-high' : ''}`}>
                <Droplets size={14} /> {day.rainChance}%
              </span>

              <span className="day-row__temps">
                <span className="day-row__low">{formatTemperature(day.low, unit)}</span>
                <span className="range-bar" aria-hidden="true">
                  <span className="range-bar__fill" style={{ left: `${left}%`, width: `${Math.max(width, 6)}%` }} />
                </span>
                <span className="day-row__high">{formatTemperature(day.high, unit)}</span>
              </span>
            </Tag>
          </li>
        );
      })}
    </ul>
  );
}
