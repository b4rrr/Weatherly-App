import { Sunrise, Sunset } from 'lucide-react';
import { useApp } from '../context/AppContext';
import useNow from '../hooks/useNow';
import { formatClockTime, getCityClock, getDaylightDuration, timeToHours } from '../utils/weatherHelpers';

/**
 * Sunrise / sunset card with an arc showing the sun's position today.
 */
export default function SunCycle({ current }) {
  const { settings } = useApp();
  const now = useNow(60000); // move the sun along the arc
  if (!current || !settings.showSunTimes) return null;

  const clock = getCityClock(current.timezone, now);
  const hoursNow = clock.hour + clock.minute / 60;
  const rise = timeToHours(current.sunrise);
  const set = timeToHours(current.sunset);
  const progress = Math.min(Math.max((hoursNow - rise) / (set - rise), 0), 1);
  const isUp = hoursNow >= rise && hoursNow <= set;

  // Position on a half-ellipse arc (viewBox 0 0 200 100)
  const angle = Math.PI * (1 - progress);
  const sunX = 100 + 84 * Math.cos(angle);
  const sunY = 92 - 76 * Math.sin(angle);

  return (
    <article className="card sun-card">
      <header className="card__header">
        <h3>Sunrise & Sunset</h3>
        <span className="muted">{getDaylightDuration(current.sunrise, current.sunset)} of daylight</span>
      </header>

      <svg viewBox="0 0 200 104" className="sun-card__arc" aria-hidden="true">
        <path d="M16 92 A84 76 0 0 1 184 92" className="sun-card__track" />
        <path
          d="M16 92 A84 76 0 0 1 184 92"
          className="sun-card__progress"
          pathLength="1"
          strokeDasharray={`${progress} 1`}
        />
        <line x1="6" y1="92" x2="194" y2="92" className="sun-card__horizon" />
        <circle cx={sunX} cy={sunY} r="8" className={`sun-card__sun ${isUp ? '' : 'is-down'}`} />
      </svg>

      <div className="sun-card__times">
        <div>
          <Sunrise size={20} color="#F59E0B" />
          <span className="muted">Sunrise</span>
          <strong>{formatClockTime(current.sunrise, settings.timeFormat)}</strong>
        </div>
        <div>
          <Sunset size={20} color="#EA580C" />
          <span className="muted">Sunset</span>
          <strong>{formatClockTime(current.sunset, settings.timeFormat)}</strong>
        </div>
      </div>
    </article>
  );
}
