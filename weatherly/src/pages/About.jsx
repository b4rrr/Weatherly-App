import { Link } from 'react-router-dom';
import {
  LayoutDashboard,
  Clock,
  CalendarDays,
  ChartColumn,
  Heart,
  Settings,
  Search,
  HardDrive,
  Code2,
  ArrowRight,
} from 'lucide-react';
import PageHeader from '../components/PageHeader';
import logo from '../assets/icons/logo.svg';

const features = [
  { icon: LayoutDashboard, title: 'Live dashboard', text: 'Current conditions, highlights, sun cycle and a quick look at the days ahead.' },
  { icon: Clock, title: 'Hourly forecast', text: 'The next 24 hours with rain chance and wind, plus day/night and rain filters.' },
  { icon: CalendarDays, title: '7-day forecast', text: 'A week at a glance with temperature range bars and a detail panel per day.' },
  { icon: ChartColumn, title: 'Analytics', text: 'Interactive Recharts graphs for temperature, humidity, rain and wind.' },
  { icon: Heart, title: 'Favorite cities', text: 'Save, sort and filter the places you follow, and jump to any of them.' },
  { icon: Settings, title: 'Personal settings', text: '°C/°F, wind units, light/dark mode, default city and display options.' },
];

const steps = [
  { icon: Search, title: 'Search a city', text: 'Type a name in the search bar and press Enter or pick a suggestion.' },
  { icon: HardDrive, title: 'Data is loaded locally', text: 'Weather comes from JavaScript sample data – or the free Open-Meteo API if you enable live mode.' },
  { icon: Code2, title: 'React updates every page', text: 'The selected city and your settings live in shared React state, so every page updates instantly.' },
];

const techStack = ['React 18', 'Vite', 'React Router', 'Recharts', 'Lucide React', 'CSS3', 'LocalStorage'];

/**
 * PAGE 7 – About Weatherly.
 */
export default function About() {
  return (
    <div className="page about">
      <section className="card about__hero">
        <img src={logo} alt="Weatherly logo" className="about__logo" />
        <div>
          <h2>Weatherly – Your Personal Weather Companion</h2>
          <p>
            Weatherly is a modern weather dashboard that shows current conditions, hourly and weekly forecasts, and weather
            analytics for cities around the world – in a clean interface that works on any screen size.
          </p>
          <Link to="/" className="btn btn--primary">
            Open the dashboard <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      <PageHeader title="Main features" />
      <div className="feature-grid">
        {features.map(({ icon: Icon, title, text }) => (
          <article key={title} className="card feature">
            <span className="feature__icon">
              <Icon size={22} />
            </span>
            <h3>{title}</h3>
            <p>{text}</p>
          </article>
        ))}
      </div>

      <PageHeader title="How it works" />
      <ol className="steps">
        {steps.map(({ icon: Icon, title, text }, index) => (
          <li key={title} className="card step">
            <span className="step__number">{index + 1}</span>
            <Icon size={22} className="step__icon" />
            <div>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
          </li>
        ))}
      </ol>

      <section className="card about__note">
        <h3>A frontend demonstration</h3>
        <p>
          Weatherly runs entirely in the browser. There is no backend, database or server-side login: weather data comes
          from realistic sample data for 10 cities (Lahore, Karachi, Islamabad, London, New York, Dubai, Tokyo, Paris,
          Sydney and Toronto), and your favorites and settings are stored in LocalStorage on this device. Sample values are
          illustrative and should not be used for real-world decisions.
        </p>
        <div className="tech-list">
          {techStack.map((tech) => (
            <span key={tech} className="tech-pill">
              {tech}
            </span>
          ))}
        </div>
      </section>
    </div>
  );
}
