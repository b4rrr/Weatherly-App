import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Droplets, Wind } from 'lucide-react';
import WeatherIcon from './WeatherIcon';
import { useApp } from '../context/AppContext';
import { convertWindSpeed, formatTemperature, windUnits } from '../utils/temperatureConverter';
import { formatHour } from '../utils/weatherHelpers';

/**
 * Horizontally scrollable strip of hourly forecast cards.
 *
 * @param {Array}    hours        – hourly forecast items
 * @param {number}   selectedIndex – index (in the full 24-hour list) of the selected card
 * @param {Function} onSelect     – called with the item index when a card is clicked
 * @param {boolean}  showDetails  – show wind on each card
 */
export default function HourlyForecast({ hours, selectedIndex = null, onSelect, showDetails = true }) {
  const { settings } = useApp();
  const scrollerRef = useRef(null);
  const [canScroll, setCanScroll] = useState({ left: false, right: false });

  // Track whether the arrow buttons should be enabled (only update state when it changes)
  const updateScrollState = () => {
    const el = scrollerRef.current;
    if (!el) return;
    const left = el.scrollLeft > 4;
    const right = el.scrollLeft + el.clientWidth < el.scrollWidth - 4;
    setCanScroll((prev) => (prev.left === left && prev.right === right ? prev : { left, right }));
  };

  // A different set of hours (new city or filter) starts from the beginning
  const listKey = hours?.map((h) => `${h.dayIndex}-${h.hour}`).join('|');
  useEffect(() => {
    if (scrollerRef.current) scrollerRef.current.scrollLeft = 0;
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [listKey]);

  const scrollBy = (direction) => {
    scrollerRef.current?.scrollBy({ left: direction * 320, behavior: 'smooth' });
  };

  if (!hours?.length) {
    return <p className="empty-text">No hours match this filter.</p>;
  }

  return (
    <div className="hourly">
      <button
        type="button"
        className="hourly__arrow hourly__arrow--left"
        onClick={() => scrollBy(-1)}
        disabled={!canScroll.left}
        aria-label="Scroll to earlier hours"
      >
        <ChevronLeft size={20} />
      </button>

      <div className="hourly__scroller" ref={scrollerRef} onScroll={updateScrollState}>
        {hours.map((item, index) => {
          const isNow = item.originalIndex === 0 || (item.originalIndex === undefined && index === 0);
          const isSelected = selectedIndex !== null && selectedIndex === (item.originalIndex ?? index);
          const Tag = onSelect ? 'button' : 'div';

          return (
            <Tag
              key={`${item.dayIndex}-${item.hour}`}
              type={onSelect ? 'button' : undefined}
              className={`hour-card ${isNow ? 'is-now' : ''} ${isSelected ? 'is-selected' : ''} ${onSelect ? 'is-clickable' : ''}`}
              onClick={onSelect ? () => onSelect(item.originalIndex ?? index) : undefined}
              aria-pressed={onSelect ? isSelected : undefined}
            >
              <span className="hour-card__time">{isNow ? 'Now' : formatHour(item.hour, settings.timeFormat)}</span>
              {item.hour === 0 && !isNow && <span className="hour-card__day">Tomorrow</span>}
              <WeatherIcon condition={item.condition} isDay={item.isDay} size={30} />
              <span className="hour-card__temp">{formatTemperature(item.temperature, settings.temperatureUnit)}</span>
              <span className={`hour-card__rain ${item.rainChance >= 50 ? 'is-high' : ''}`}>
                <Droplets size={13} /> {item.rainChance}%
              </span>
              {showDetails && (
                <span className="hour-card__wind">
                  <Wind size={13} /> {convertWindSpeed(item.windSpeed, settings.windUnit)}{' '}
                  {windUnits[settings.windUnit].label}
                </span>
              )}
            </Tag>
          );
        })}
      </div>

      <button
        type="button"
        className="hourly__arrow hourly__arrow--right"
        onClick={() => scrollBy(1)}
        disabled={!canScroll.right}
        aria-label="Scroll to later hours"
      >
        <ChevronRight size={20} />
      </button>
    </div>
  );
}
