import { Link } from 'react-router-dom';
import { ArrowRight, AlertTriangle, Heart } from 'lucide-react';
import CurrentWeather from '../components/CurrentWeather';
import WeatherDetails from '../components/WeatherDetails';
import SunCycle from '../components/SunCycle';
import HourlyForecast from '../components/HourlyForecast';
import WeeklyForecast from '../components/WeeklyForecast';
import WeatherChart from '../components/WeatherChart';
import WeatherIcon from '../components/WeatherIcon';
import { useApp } from '../context/AppContext';
import { convertTemperature, formatTemperature } from '../utils/temperatureConverter';
import { formatHour } from '../utils/weatherHelpers';
import { getBestWeather } from '../hooks/useWeather';

/**
 * PAGE 1 – Main dashboard: hero card, today's highlights, sun cycle,
 * hourly preview, temperature chart, weekly preview and quick city switcher.
 */
export default function Dashboard() {
  const { weather, settings, favorites, selectCity, selectedCityId } = useApp();
  const { current, hourly, weekly, loading, error, source } = weather;

  if (!current) {
    return <p className="empty-text">Weather data is not available for this city.</p>;
  }

  const unit = settings.temperatureUnit;
  const chartData = hourly.slice(0, 12).map((h, i) => ({
    label: i === 0 ? 'Now' : formatHour(h.hour, settings.timeFormat),
    temperature: convertTemperature(h.temperature, unit),
  }));

  return (
    <div className="dashboard">
      {error && (
        <div className="alert" role="alert">
          <AlertTriangle size={18} /> {error}
        </div>
      )}

      {/* Row 1: hero + sun cycle */}
      <div className="dashboard__top">
        <CurrentWeather current={current} todayRain={weekly?.[0]?.rainChance} loading={loading} source={source} />
        <SunCycle current={current} />
      </div>

      {/* Row 2: highlights */}
      <section aria-labelledby="highlights-title">
        <div className="section-title">
          <h2 id="highlights-title">Today&apos;s highlights</h2>
        </div>
        <WeatherDetails current={current} />
      </section>

      {/* Row 3: hourly strip */}
      <section className="card" aria-labelledby="hourly-title">
        <header className="card__header">
          <h3 id="hourly-title">Next 12 hours</h3>
          <Link to="/hourly" className="link-btn">
            Full 24 hours <ArrowRight size={16} />
          </Link>
        </header>
        <HourlyForecast hours={hourly.slice(0, 12)} showDetails={false} />
      </section>

      {/* Row 4: chart + weekly */}
      <div className="dashboard__split">
        <section className="card" aria-labelledby="trend-title">
          <header className="card__header">
            <h3 id="trend-title">Temperature trend</h3>
            <span className="muted">Next 12 hours · °{unit}</span>
          </header>
          <WeatherChart
            type="area"
            data={chartData}
            series={[{ key: 'temperature', name: 'Temperature', colorKey: 'primary' }]}
            unit="°"
            height={240}
          />
        </section>

        <section className="card" aria-labelledby="week-title">
          <header className="card__header">
            <h3 id="week-title">7-day forecast</h3>
            <Link to="/weekly" className="link-btn">
              Details <ArrowRight size={16} />
            </Link>
          </header>
          <WeeklyForecast days={weekly} compact />
        </section>
      </div>

      {/* Row 5: favorite cities quick switch */}
      <section className="card" aria-labelledby="cities-title">
        <header className="card__header">
          <h3 id="cities-title">Your cities</h3>
          <Link to="/favorites" className="link-btn">
            Manage <ArrowRight size={16} />
          </Link>
        </header>
        {favorites.length === 0 ? (
          <div className="empty-inline">
            <Heart size={18} />
            <span>
              No favorite cities yet. Tap the heart on the weather card or visit <Link to="/favorites">Favorites</Link>.
            </span>
          </div>
        ) : (
          <div className="city-strip">
            {favorites.map((id) => {
              const data = getBestWeather(id, settings.dataSource);
              if (!data) return null;
              return (
                <button
                  key={id}
                  type="button"
                  className={`city-pill ${id === selectedCityId ? 'is-active' : ''}`}
                  onClick={() => selectCity(id)}
                >
                  <WeatherIcon condition={data.current.condition} size={22} />
                  <span className="city-pill__name">{data.current.city}</span>
                  <strong>{formatTemperature(data.current.temperature, unit)}</strong>
                </button>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
