import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Plus, Heart, Search } from 'lucide-react';
import PageHeader from '../components/PageHeader';
import FavoriteCityCard from '../components/FavoriteCityCard';
import { useApp } from '../context/AppContext';
import { cities, getCityById } from '../data/weatherData';
import { getBestWeather } from '../hooks/useWeather';

const cityName = (id) => getCityById(id)?.city || '';

// Each sort receives the list of ids and a temperature lookup for the active data source
const sortOptions = {
  added: { label: 'Date added', sort: (list) => list },
  name: { label: 'Name (A–Z)', sort: (list) => [...list].sort((a, b) => cityName(a).localeCompare(cityName(b))) },
  warmest: { label: 'Warmest first', sort: (list, temp) => [...list].sort((a, b) => temp(b) - temp(a)) },
  coldest: { label: 'Coldest first', sort: (list, temp) => [...list].sort((a, b) => temp(a) - temp(b)) },
};

/**
 * PAGE 5 – Favorite cities: add, remove, sort, filter and open a city.
 */
export default function Favorites() {
  const { favorites, addFavorite, removeFavorite, selectCity, selectedCityId, settings } = useApp();
  const [cityToAdd, setCityToAdd] = useState('');
  const [filterText, setFilterText] = useState('');
  const [sortBy, setSortBy] = useState('added');
  const navigate = useNavigate();

  const available = cities.filter((c) => !favorites.includes(c.id));
  const temperatureOf = (id) => getBestWeather(id, settings.dataSource)?.current.temperature ?? 0;
  const term = filterText.trim().toLowerCase();
  const visible = sortOptions[sortBy]
    .sort(favorites, temperatureOf)
    .filter((id) => {
      const city = getCityById(id);
      return city && `${city.city} ${city.country}`.toLowerCase().includes(term);
    });

  const handleAdd = (event) => {
    event.preventDefault();
    if (!cityToAdd) return;
    addFavorite(cityToAdd);
    setCityToAdd('');
  };

  const handleView = (cityId) => {
    selectCity(cityId);
    navigate('/');
  };

  return (
    <div className="page">
      <PageHeader
        eyebrow={`${favorites.length} saved ${favorites.length === 1 ? 'city' : 'cities'}`}
        title="Favorite cities"
        subtitle="Keep an eye on the places you care about. Favorites are saved in your browser."
      />

      <section className="card toolbar">
        <form className="toolbar__add" onSubmit={handleAdd}>
          <label htmlFor="add-city" className="sr-only">
            City to add
          </label>
          <select
            id="add-city"
            className="input"
            value={cityToAdd}
            onChange={(e) => setCityToAdd(e.target.value)}
            disabled={available.length === 0}
          >
            <option value="">{available.length ? 'Choose a city to add…' : 'All cities are already saved'}</option>
            {available.map((c) => (
              <option key={c.id} value={c.id}>
                {c.city}, {c.country}
              </option>
            ))}
          </select>
          <button type="submit" className="btn btn--primary" disabled={!cityToAdd}>
            <Plus size={18} /> Add city
          </button>
        </form>

        <div className="toolbar__filters">
          <div className="input-icon">
            <Search size={16} />
            <input
              type="text"
              className="input"
              placeholder="Filter saved cities"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              aria-label="Filter saved cities"
            />
          </div>
          <select className="input" value={sortBy} onChange={(e) => setSortBy(e.target.value)} aria-label="Sort cities">
            {Object.entries(sortOptions).map(([key, option]) => (
              <option key={key} value={key}>
                {option.label}
              </option>
            ))}
          </select>
        </div>
      </section>

      {favorites.length === 0 ? (
        <div className="empty-state card">
          <span className="empty-state__icon">
            <Heart size={30} />
          </span>
          <h3>No favorite cities yet</h3>
          <p>Choose a city above, or tap the heart on the dashboard weather card to save it here.</p>
        </div>
      ) : visible.length === 0 ? (
        <div className="empty-state card">
          <span className="empty-state__icon">
            <Search size={30} />
          </span>
          <h3>No saved city matches “{filterText}”</h3>
          <button type="button" className="btn btn--ghost" onClick={() => setFilterText('')}>
            Clear filter
          </button>
        </div>
      ) : (
        <div className="fav-grid">
          {visible.map((id) => (
            <FavoriteCityCard
              key={id}
              cityId={id}
              onView={handleView}
              onRemove={removeFavorite}
              isSelected={id === selectedCityId}
            />
          ))}
        </div>
      )}
    </div>
  );
}
