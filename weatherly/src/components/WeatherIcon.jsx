import { getConditionMeta } from '../utils/weatherHelpers';

/**
 * Coloured Lucide icon for a weather condition.
 * `badge` wraps it in a softly tinted circle.
 */
export default function WeatherIcon({ condition, isDay = true, size = 28, badge = false, className = '' }) {
  const { Icon, color } = getConditionMeta(condition, isDay);

  const icon = <Icon size={size} color={color} strokeWidth={1.8} aria-hidden="true" />;

  if (!badge) {
    return (
      <span className={`weather-icon ${className}`} title={condition}>
        {icon}
      </span>
    );
  }

  return (
    <span
      className={`weather-icon weather-icon--badge ${className}`}
      style={{ backgroundColor: `${color}1f` }}
      title={condition}
    >
      {icon}
    </span>
  );
}
