import { useEffect, useState } from 'react';
import { Droplets, Wind, Thermometer, Umbrella } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import HourlyForecast from '../components/HourlyForecast';
import WeatherChart from '../components/WeatherChart';
import WeatherIcon from '../components/WeatherIcon';
import WeatherCard from '../components/WeatherCard';
import { useApp } from '../context/AppContext';
import { convertTemperature, formatTemperature, formatWindSpeed } from '../utils/temperatureConverter';
import { formatHour, isRainy } from '../utils/weatherHelpers';

// Filter options for the hourly list
const filters = [
  { id: 'all', label: 'All hours', test: () => true },
  { id: 'day', label: 'Daytime', test: (h) => h.isDay },
  { id: 'night', label: 'Night', test: (h) => !h.isDay },
  { id: 'rain', label: 'Rain likely', test: (h) => h.rainChance >= 40 || isRainy(h.condition) },
];

/**
 * PAGE 2 – Hourly forecast for the next 24 hours.
 */
export default function Hourly() {
  const { weather, settings, selectedCityId } = useApp();
  const { current, hourly } = weather;
  const [filter, setFilter] = useState('all');
  const [selectedIndex, setSelectedIndex] = useState(0);

  // A new city starts with "now" / "today" selected
  useEffect(() => setSelectedIndex(0), [selectedCityId]);

  if (!current || !hourly?.length) {
    return <p className="empty-text">Hourly forecast is not available for this city.</p>;
  }

  const unit = settings.temperatureUnit;
  // Keep the original index so selection survives filtering
  const indexed = hourly.map((h, originalIndex) => ({ ...h, originalIndex }));
  const activeFilter = filters.find((f) => f.id === filter);
  const visibleHours = indexed.filter(activeFilter.test);
  const selected = hourly[selectedIndex] || hourly[0];

  const temps = hourly.map((h) => h.temperature);
  const peak = hourly.reduce((a, b) => (b.temperature > a.temperature ? b : a));
  const wettest = hourly.reduce((a, b) => (b.rainChance > a.rainChance ? b : a));

  const chartData = hourly.map((h, i) => ({
    label: i === 0 ? 'Now' : formatHour(h.hour, settings.timeFormat),
    temperature: convertTemperature(h.temperature, unit),
    rain: h.rainChance,
  }));

  return (
    <div className="page">
      <PageHeader
        eyebrow={`${current.city}, ${current.country}`}
        title="Next 24 hours"
        subtitle="Scroll through the hours, filter them, and tap a card to see more detail."
        actions={
          <div className="filter-group" role="group" aria-label="Filter hours">
            {filters.map((f) => (
              <button
                key={f.id}
                type="button"
                className={`filter-chip ${filter === f.id ? 'is-active' : ''}`}
                onClick={() => setFilter(f.id)}
                aria-pressed={filter === f.id}
              >
                {f.label}
                <span className="filter-chip__count">{indexed.filter(f.test).length}</span>
              </button>
            ))}
          </div>
        }
      />

      <section className="card">
        <HourlyForecast hours={visibleHours} selectedIndex={selectedIndex} onSelect={setSelectedIndex} />
      </section>

      <div className="hourly-detail">
        <section className="card hourly-detail__selected" aria-live="polite">
          <header className="card__header">
            <h3>{selectedIndex === 0 ? 'Right now' : `At ${formatHour(selected.hour, settings.timeFormat)}`}</h3>
            <span className="muted">{selected.dayIndex > 0 ? 'Tomorrow' : 'Today'}</span>
          </header>
          <div className="hourly-detail__main">
            <WeatherIcon condition={selected.condition} isDay={selected.isDay} size={56} badge />
            <div>
              <strong className="hourly-detail__temp">{formatTemperature(selected.temperature, unit)}</strong>
              <p>{selected.condition}</p>
            </div>
          </div>
          <ul className="detail-list">
            <li>
              <Umbrella size={16} /> Chance of rain <strong>{selected.rainChance}%</strong>
            </li>
            <li>
              <Wind size={16} /> Wind <strong>{formatWindSpeed(selected.windSpeed, settings.windUnit)}</strong>
            </li>
            <li>
              <Droplets size={16} /> Humidity <strong>{selected.humidity}%</strong>
            </li>
          </ul>
        </section>

        <div className="hourly-detail__stats">
          <WeatherCard
            icon={Thermometer}
            label="24h range"
            value={`${formatTemperature(Math.min(...temps), unit)} – ${formatTemperature(Math.max(...temps), unit)}`}
            note={`Warmest around ${formatHour(peak.hour, settings.timeFormat)}`}
            accent="#EA580C"
          />
          <WeatherCard
            icon={Umbrella}
            label="Highest rain chance"
            value={`${wettest.rainChance}%`}
            note={wettest.rainChance > 0 ? `Around ${formatHour(wettest.hour, settings.timeFormat)}` : 'Dry all day'}
            accent="#2563EB"
          />
        </div>
      </div>

      <section className="card">
        <header className="card__header">
          <h3>Hourly temperature</h3>
          <span className="muted">°{unit}</span>
        </header>
        <WeatherChart
          type="area"
          data={chartData}
          series={[{ key: 'temperature', name: 'Temperature', colorKey: 'primary' }]}
          unit="°"
          height={260}
        />
      </section>

      <section className="card">
        <header className="card__header">
          <h3>Chance of rain</h3>
          <span className="muted">%</span>
        </header>
        <WeatherChart
          type="bar"
          data={chartData}
          series={[{ key: 'rain', name: 'Rain chance', colorKey: 'primary' }]}
          unit="%"
          height={220}
          domain={[0, 100]}
        />
      </section>
    </div>
  );
}
