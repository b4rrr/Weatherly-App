import { useState } from 'react';
import { ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Cell } from 'recharts';
import { Thermometer, ThermometerSnowflake, Droplets, Umbrella, Wind, TrendingUp, TrendingDown } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import WeatherChart from '../components/WeatherChart';
import { getChartColors } from '../utils/chartTheme';
import WeatherCard from '../components/WeatherCard';
import WeatherIcon from '../components/WeatherIcon';
import { useApp } from '../context/AppContext';
import { cities, climateNormals } from '../data/weatherData';
import { convertTemperature, convertWindSpeed, formatTemperature, windUnits } from '../utils/temperatureConverter';
import { formatHour, formatISODate, getWeeklyStats } from '../utils/weatherHelpers';
import { getBestWeather } from '../hooks/useWeather';

const periods = [
  { id: 'week', label: '7 days' },
  { id: 'day', label: '24 hours' },
];

/**
 * PAGE 4 – Weather analytics: statistics, four trend charts,
 * comparison with seasonal normals and with other cities.
 */
export default function Analytics() {
  const { weather, settings, selectedCityId } = useApp();
  const { current, hourly, weekly } = weather;
  const [period, setPeriod] = useState('week');

  const unit = settings.temperatureUnit;
  const windLabel = windUnits[settings.windUnit].label;
  const colors = getChartColors(settings.theme);
  const stats = getWeeklyStats(weekly);
  const normals = climateNormals[selectedCityId];

  /* ----- Chart data for the selected period ----- */
  const data =
    period === 'week'
      ? weekly.map((d) => ({
          label: d.dayOffset === 0 ? 'Today' : formatISODate(d.date, { weekday: 'short' }),
          high: convertTemperature(d.high, unit),
          low: convertTemperature(d.low, unit),
          humidity: d.humidity,
          rain: d.rainChance,
          wind: convertWindSpeed(d.windSpeed, settings.windUnit),
        }))
      : hourly.map((h, i) => ({
          label: i === 0 ? 'Now' : formatHour(h.hour, settings.timeFormat),
          temperature: convertTemperature(h.temperature, unit),
          humidity: h.humidity,
          rain: h.rainChance,
          wind: convertWindSpeed(h.windSpeed, settings.windUnit),
        }));

  const temperatureSeries =
    period === 'week'
      ? [
          { key: 'high', name: 'High', colorKey: 'high' },
          { key: 'low', name: 'Low', colorKey: 'low' },
        ]
      : [{ key: 'temperature', name: 'Temperature', colorKey: 'primary' }];

  /* ----- Comparison: this week vs seasonal normal ----- */
  const highDiff = stats.avgHigh - normals.avgHigh;
  const lowDiff = stats.avgLow - normals.avgLow;
  const diffText = (diff) => {
    // a difference in °C converts to °F by ×1.8 (no offset)
    const value = Math.round(Math.abs(unit === 'F' ? diff * 1.8 : diff));
    if (value === 0) return 'In line with normal';
    return `${value}° ${diff > 0 ? 'warmer' : 'cooler'} than normal`;
  };

  /* ----- Comparison: current temperature in every city ----- */
  const cityComparison = cities
    .map((c) => ({
      id: c.id,
      label: c.city,
      temperature: convertTemperature(getBestWeather(c.id, settings.dataSource).current.temperature, unit),
    }))
    .sort((a, b) => b.temperature - a.temperature);

  return (
    <div className="page">
      <PageHeader
        eyebrow={`${current.city}, ${current.country}`}
        title="Weather analytics"
        subtitle="Trends, weekly statistics and comparisons. Hover over a chart to see exact values."
        actions={
          <div className="segmented segmented--lg" role="group" aria-label="Chart period">
            {periods.map((p) => (
              <button
                key={p.id}
                type="button"
                className={period === p.id ? 'is-active' : ''}
                onClick={() => setPeriod(p.id)}
                aria-pressed={period === p.id}
              >
                {p.label}
              </button>
            ))}
          </div>
        }
      />

      {/* Weekly statistics */}
      <div className="stats-grid">
        <WeatherCard
          icon={Thermometer}
          label="Warmest day"
          value={formatTemperature(stats.warmest.high, unit)}
          note={stats.warmest.dayOffset === 0 ? 'Today' : formatISODate(stats.warmest.date, { weekday: 'long' })}
          accent="#EA580C"
        />
        <WeatherCard
          icon={ThermometerSnowflake}
          label="Coldest night"
          value={formatTemperature(stats.coldest.low, unit)}
          note={stats.coldest.dayOffset === 0 ? 'Tonight' : formatISODate(stats.coldest.date, { weekday: 'long' })}
          accent="#2563EB"
        />
        <WeatherCard
          icon={Droplets}
          label="Avg. humidity"
          value={`${stats.avgHumidity}%`}
          note="Across the next 7 days"
          accent="#0891B2"
        />
        <WeatherCard
          icon={Umbrella}
          label="Rainy days"
          value={`${stats.rainyDays} of 7`}
          note={`Wettest: ${formatISODate(stats.wettest.date, { weekday: 'short' })} (${stats.wettest.rainChance}%)`}
          accent="#7C3AED"
        />
        <WeatherCard
          icon={Wind}
          label="Windiest day"
          value={`${convertWindSpeed(stats.windiest.windSpeed, settings.windUnit)} ${windLabel}`}
          note={formatISODate(stats.windiest.date, { weekday: 'long' })}
          accent="#0D9488"
        />
      </div>

      {/* Four trend charts */}
      <div className="charts-grid">
        <section className="card">
          <header className="card__header">
            <h3>Temperature trend</h3>
            <span className="muted">°{unit}</span>
          </header>
          <WeatherChart type="area" data={data} series={temperatureSeries} unit="°" />
        </section>

        <section className="card">
          <header className="card__header">
            <h3>Humidity trend</h3>
            <span className="muted">%</span>
          </header>
          <WeatherChart
            type="line"
            data={data}
            series={[{ key: 'humidity', name: 'Humidity', colorKey: 'humidity' }]}
            unit="%"
            domain={[0, 100]}
          />
        </section>

        <section className="card">
          <header className="card__header">
            <h3>Rainfall probability</h3>
            <span className="muted">%</span>
          </header>
          <WeatherChart
            type="bar"
            data={data}
            series={[{ key: 'rain', name: 'Rain chance', colorKey: 'primary' }]}
            unit="%"
            domain={[0, 100]}
          />
        </section>

        <section className="card">
          <header className="card__header">
            <h3>Wind speed</h3>
            <span className="muted">{windLabel}</span>
          </header>
          <WeatherChart
            type="line"
            data={data}
            series={[{ key: 'wind', name: 'Wind speed', colorKey: 'wind' }]}
            unit={` ${windLabel}`}
            domain={[0, 'auto']}
          />
        </section>
      </div>

      {/* Comparisons */}
      <div className="charts-grid">
        <section className="card">
          <header className="card__header">
            <h3>This week vs. seasonal normal</h3>
          </header>
          <div className="compare">
            <div className="compare__row">
              <span className="compare__icon">{highDiff >= 0 ? <TrendingUp size={20} /> : <TrendingDown size={20} />}</span>
              <div>
                <span className="muted">Average high</span>
                <strong>
                  {formatTemperature(stats.avgHigh, unit)} <small>vs {formatTemperature(normals.avgHigh, unit)} normal</small>
                </strong>
                <span className={`compare__tag ${highDiff > 0 ? 'is-warm' : highDiff < 0 ? 'is-cool' : ''}`}>
                  {diffText(highDiff)}
                </span>
              </div>
            </div>
            <div className="compare__row">
              <span className="compare__icon">{lowDiff >= 0 ? <TrendingUp size={20} /> : <TrendingDown size={20} />}</span>
              <div>
                <span className="muted">Average low</span>
                <strong>
                  {formatTemperature(stats.avgLow, unit)} <small>vs {formatTemperature(normals.avgLow, unit)} normal</small>
                </strong>
                <span className={`compare__tag ${lowDiff > 0 ? 'is-warm' : lowDiff < 0 ? 'is-cool' : ''}`}>
                  {diffText(lowDiff)}
                </span>
              </div>
            </div>
            <div className="compare__row">
              <span className="compare__icon">
                <Umbrella size={20} />
              </span>
              <div>
                <span className="muted">Rainy days this week</span>
                <strong>
                  {stats.rainyDays} <small>vs about {Math.round((normals.rainyDays / 31) * 7)} in a typical week</small>
                </strong>
              </div>
            </div>
          </div>
        </section>

        <section className="card">
          <header className="card__header">
            <h3>Current temperature by city</h3>
            <span className="muted">°{unit}</span>
          </header>
          <div className="chart" style={{ height: 300 }}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={cityComparison} layout="vertical" margin={{ top: 0, right: 16, left: 8, bottom: 0 }}>
                <CartesianGrid stroke={colors.grid} strokeDasharray="4 4" horizontal={false} />
                <XAxis type="number" tick={{ fill: colors.axis, fontSize: 12 }} axisLine={false} tickLine={false} unit="°" />
                <YAxis
                  type="category"
                  dataKey="label"
                  width={78}
                  tick={{ fill: colors.axis, fontSize: 12 }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  cursor={{ fill: colors.grid, opacity: 0.5 }}
                  content={({ active, payload }) =>
                    active && payload?.length ? (
                      <div className="chart-tooltip">
                        <p className="chart-tooltip__label">{payload[0].payload.label}</p>
                        <p className="chart-tooltip__row">
                          <span>Now</span>
                          <strong>{payload[0].value}°</strong>
                        </p>
                      </div>
                    ) : null
                  }
                />
                <Bar dataKey="temperature" radius={4} maxBarSize={18}>
                  {cityComparison.map((c) => (
                    <Cell key={c.id} fill={c.id === selectedCityId ? colors.primary : colors.axis} fillOpacity={c.id === selectedCityId ? 1 : 0.45} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="muted chart-note">
            <span className="chart-note__swatch" style={{ backgroundColor: colors.primary }} /> {current.city} (selected)
            {settings.dataSource === 'live' && ' · cities you have not opened yet show sample values'}
          </p>
        </section>
      </div>

      {/* Table view of the weekly data */}
      <section className="card">
        <header className="card__header">
          <h3>Weekly statistics table</h3>
        </header>
        <div className="table-wrap">
          <table className="data-table">
            <thead>
              <tr>
                <th scope="col">Day</th>
                <th scope="col">Condition</th>
                <th scope="col">High</th>
                <th scope="col">Low</th>
                <th scope="col">Rain</th>
                <th scope="col">Humidity</th>
                <th scope="col">Wind</th>
                <th scope="col">UV</th>
              </tr>
            </thead>
            <tbody>
              {weekly.map((d) => (
                <tr key={d.date} className={d.dayOffset === 0 ? 'is-today' : ''}>
                  <th scope="row">{d.dayOffset === 0 ? 'Today' : `${formatISODate(d.date, { weekday: 'short' })} ${formatISODate(d.date, { day: 'numeric' })}`}</th>
                  <td>
                    <span className="table-condition">
                      <WeatherIcon condition={d.condition} size={18} /> {d.condition}
                    </span>
                  </td>
                  <td>{formatTemperature(d.high, unit)}</td>
                  <td>{formatTemperature(d.low, unit)}</td>
                  <td>{d.rainChance}%</td>
                  <td>{d.humidity}%</td>
                  <td>
                    {convertWindSpeed(d.windSpeed, settings.windUnit)} {windLabel}
                  </td>
                  <td>{d.uvIndex}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
}
