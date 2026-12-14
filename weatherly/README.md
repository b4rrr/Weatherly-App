# Weatherly – Your Personal Weather Companion

A modern, fully responsive weather dashboard built with **React + Vite** (JavaScript).
It runs entirely in the browser: no backend, no database, no API key required.

## Getting started

```bash
npm install
npm install react-router-dom lucide-react recharts   # already listed in package.json
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

Production build: `npm run build`, preview it with `npm run preview`.

## Pages

| Route        | Page            | Highlights |
|--------------|-----------------|------------|
| `/`          | Dashboard       | Main weather card, highlights, sunrise/sunset arc, next 12 hours, trend chart, 7-day preview, favorite city switcher |
| `/hourly`    | Hourly Forecast | 24 scrollable hour cards, day/night/rain filters, selected-hour detail, temperature & rain charts |
| `/weekly`    | 7-Day Forecast  | Week list with range bars, today highlighted, detail panel with previous/next |
| `/analytics` | Analytics       | Weekly statistics, 4 Recharts charts (7 days / 24 hours), seasonal comparison, city comparison, data table |
| `/favorites` | Favorite Cities | Add, remove, filter and sort saved cities, open any city on the dashboard |
| `/settings`  | Settings        | °C/°F, wind unit, light/dark, 12/24-hour, default city, data source, display toggles, reset |
| `/about`     | About           | What Weatherly does and how it works |

## Features

- City search with suggestions, keyboard support (↑ ↓ Enter Esc, and `/` to focus), clear button and a friendly message for unsupported cities
- Sample data for 10 cities: Lahore, Karachi, Islamabad, London, New York, Dubai, Tokyo, Paris, Sydney, Toronto
- Live local time for each city (uses its own timezone)
- Light and dark mode (applied before the page loads, so no flash), collapsible sidebar, mobile drawer (closes with Esc, overlay or link)
- Settings, favorites, recent searches and sidebar state saved in LocalStorage, validated on load and synced across browser tabs
- Clocks, the sun position and the 24-hour forecast refresh automatically while the page is open
- Optional live data from [Open-Meteo](https://open-meteo.com) (free, no API key, called straight from the browser). Falls back to sample data automatically if it can't be reached.

## Project structure

```
src/
├── assets/            logo + image folder
├── components/        Navbar, Sidebar, SearchBar, CurrentWeather, WeatherDetails,
│                      WeatherCard, HourlyForecast, WeeklyForecast, WeatherChart,
│                      FavoriteCityCard, Footer, SunCycle, WeatherIcon,
│                      WeatherIllustration, PageHeader, Toast
├── context/           AppContext.js (context + useApp hook), AppProvider.jsx (shared state)
├── data/              weatherData.js (all sample data), navigation.js
├── hooks/             useLocalStorage.js, useWeather.js, useNow.js
├── pages/             Dashboard, Hourly, Weekly, Analytics, Favorites, Settings, About, NotFound
├── styles/            global.css, components.css, dashboard.css, responsive.css
├── utils/             weatherHelpers.js, temperatureConverter.js, weatherApi.js,
│                      chartTheme.js, storageValidators.js
├── App.jsx
└── main.jsx
```

## Tech stack

React 18 · Vite · React Router DOM · Recharts · Lucide React · CSS3 · LocalStorage

> Sample weather values are illustrative and meant for demonstration only.
