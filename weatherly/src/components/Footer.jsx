import { Link } from 'react-router-dom';
import { useApp } from '../context/AppContext';

/** Page footer with data-source note. */
export default function Footer() {
  const { settings } = useApp();
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <p>
        © {year} <strong>Weatherly</strong> – Your Personal Weather Companion
      </p>
      <p className="footer__meta">
        {settings.dataSource === 'live' ? 'Live data by Open-Meteo.com' : 'Demo build using sample weather data'} ·{' '}
        <Link to="/about">About this project</Link>
      </p>
    </footer>
  );
}
