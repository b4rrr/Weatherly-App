import { useState } from 'react';
import { Thermometer, Wind, Palette, MapPin, LayoutGrid, Database, RotateCcw, Sun, Moon, Clock } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import { useApp } from '../context/AppContext';
import { cities } from '../data/weatherData';
import { windUnits } from '../utils/temperatureConverter';

/** Small reusable toggle switch. */
function Toggle({ id, checked, onChange, label, description }) {
  return (
    <label className="toggle-row" htmlFor={id}>
      <span>
        <strong>{label}</strong>
        {description && <small>{description}</small>}
      </span>
      <input id={id} type="checkbox" className="toggle" checked={checked} onChange={(e) => onChange(e.target.checked)} />
    </label>
  );
}

/** A labelled settings group. */
function SettingsSection({ icon: Icon, title, description, children }) {
  return (
    <section className="card settings-section">
      <header className="settings-section__header">
        <span className="settings-section__icon">
          <Icon size={20} />
        </span>
        <div>
          <h3>{title}</h3>
          <p className="muted">{description}</p>
        </div>
      </header>
      <div className="settings-section__body">{children}</div>
    </section>
  );
}

/** A row of mutually-exclusive option buttons (aria-pressed shows the active one). */
function OptionGroup({ options, value, onChange, label }) {
  return (
    <div className="option-group" role="group" aria-label={label}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          className={`option ${value === option.value ? 'is-active' : ''}`}
          onClick={() => onChange(option.value)}
        >
          {option.icon && <option.icon size={16} />}
          {option.label}
        </button>
      ))}
    </div>
  );
}

/**
 * PAGE 6 – Settings, all persisted to LocalStorage.
 */
export default function Settings() {
  const { settings, updateSetting, resetSettings, showToast, selectCity } = useApp();
  const [confirmReset, setConfirmReset] = useState(false);

  const change = (key, value, message) => {
    if (settings[key] === value) return;
    updateSetting(key, value);
    if (message) showToast(message);
  };

  const handleReset = () => {
    if (!confirmReset) {
      setConfirmReset(true);
      return;
    }
    resetSettings();
    setConfirmReset(false);
    showToast('All saved preferences were cleared', 'info');
  };

  return (
    <div className="page">
      <PageHeader
        eyebrow="Preferences"
        title="Settings"
        subtitle="Changes are applied instantly and saved in your browser's LocalStorage."
      />

      <div className="settings-grid">
        <SettingsSection icon={Thermometer} title="Temperature unit" description="Used across every page and chart.">
          <OptionGroup
            label="Temperature unit"
            value={settings.temperatureUnit}
            onChange={(v) => change('temperatureUnit', v, `Temperatures now in °${v}`)}
            options={[
              { value: 'C', label: 'Celsius (°C)' },
              { value: 'F', label: 'Fahrenheit (°F)' },
            ]}
          />
        </SettingsSection>

        <SettingsSection icon={Wind} title="Wind speed unit" description="How wind speeds are displayed.">
          <OptionGroup
            label="Wind speed unit"
            value={settings.windUnit}
            onChange={(v) => change('windUnit', v, `Wind speed now in ${windUnits[v].label}`)}
            options={Object.entries(windUnits).map(([value, { label }]) => ({ value, label }))}
          />
        </SettingsSection>

        <SettingsSection icon={Palette} title="Appearance" description="Choose a light or dark interface.">
          <OptionGroup
            label="Theme"
            value={settings.theme}
            onChange={(v) => change('theme', v)}
            options={[
              { value: 'light', label: 'Light', icon: Sun },
              { value: 'dark', label: 'Dark', icon: Moon },
            ]}
          />
        </SettingsSection>

        <SettingsSection icon={Clock} title="Time format" description="For hours, sunrise and sunset.">
          <OptionGroup
            label="Time format"
            value={settings.timeFormat}
            onChange={(v) => change('timeFormat', v)}
            options={[
              { value: '12h', label: '12-hour (3 PM)' },
              { value: '24h', label: '24-hour (15:00)' },
            ]}
          />
        </SettingsSection>

        <SettingsSection icon={MapPin} title="Default city" description="The city shown when Weatherly opens.">
          <div className="field-row">
            <select
              className="input"
              value={settings.defaultCity}
              onChange={(e) => {
                const city = cities.find((c) => c.id === e.target.value);
                change('defaultCity', e.target.value, `${city.city} is now your default city`);
              }}
              aria-label="Default city"
            >
              {cities.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.city}, {c.country}
                </option>
              ))}
            </select>
            <button type="button" className="btn btn--ghost" onClick={() => selectCity(settings.defaultCity)}>
              Show it now
            </button>
          </div>
        </SettingsSection>

        <SettingsSection icon={Database} title="Data source" description="Sample data works offline and needs no setup.">
          <OptionGroup
            label="Data source"
            value={settings.dataSource}
            onChange={(v) =>
              change('dataSource', v, v === 'live' ? 'Switched to live data from Open-Meteo' : 'Switched to sample data')
            }
            options={[
              { value: 'sample', label: 'Sample data' },
              { value: 'live', label: 'Live (Open-Meteo)' },
            ]}
          />
          <p className="settings-note">
            Live mode calls the free Open-Meteo API directly from your browser – no API key and no backend. If it can't be
            reached, Weatherly automatically falls back to sample data. Favorite city summaries always use sample data.
          </p>
        </SettingsSection>

        <SettingsSection
          icon={LayoutGrid}
          title="Display preferences"
          description="Show or hide details on the dashboard."
        >
          <Toggle
            id="pref-feels"
            label="Feels-like temperature"
            description="Shown on the weather card and highlights."
            checked={settings.showFeelsLike}
            onChange={(v) => change('showFeelsLike', v)}
          />
          <Toggle
            id="pref-sun"
            label="Sunrise & sunset"
            description="Sun cycle card and daily sun times."
            checked={settings.showSunTimes}
            onChange={(v) => change('showSunTimes', v)}
          />
          <Toggle
            id="pref-uv"
            label="UV index"
            description="UV card with protection advice."
            checked={settings.showUvIndex}
            onChange={(v) => change('showUvIndex', v)}
          />
          <Toggle
            id="pref-desc"
            label="Weather description"
            description="A short summary on the main card."
            checked={settings.showDescription}
            onChange={(v) => change('showDescription', v)}
          />
        </SettingsSection>

        <SettingsSection
          icon={RotateCcw}
          title="Reset"
          description="Clear settings, favorites and recent searches."
        >
          <div className="field-row">
            <button type="button" className={`btn ${confirmReset ? 'btn--danger-solid' : 'btn--danger-outline'}`} onClick={handleReset}>
              <RotateCcw size={16} /> {confirmReset ? 'Yes, clear everything' : 'Clear saved preferences'}
            </button>
            {confirmReset && (
              <button type="button" className="btn btn--ghost" onClick={() => setConfirmReset(false)}>
                Cancel
              </button>
            )}
          </div>
        </SettingsSection>
      </div>
    </div>
  );
}
