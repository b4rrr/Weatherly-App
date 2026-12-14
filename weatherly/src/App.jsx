import { useEffect, useRef, useState } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Sidebar from './components/Sidebar';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Toast from './components/Toast';
import Dashboard from './pages/Dashboard';
import Hourly from './pages/Hourly';
import Weekly from './pages/Weekly';
import Analytics from './pages/Analytics';
import Favorites from './pages/Favorites';
import Settings from './pages/Settings';
import About from './pages/About';
import NotFound from './pages/NotFound';
import { useApp } from './context/AppContext';
import { navItems } from './data/navigation';

const DRAWER_BREAKPOINT = 1024; // below this width the sidebar is a slide-in drawer

/**
 * App shell: sidebar + navbar + routed page content + footer.
 */
export default function App() {
  const { sidebarCollapsed, setSidebarCollapsed, weather } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const menuButtonRef = useRef(null);

  // On every page change: scroll to top, close the drawer and update the tab title
  useEffect(() => {
    window.scrollTo({ top: 0 });
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const page = navItems.find((item) => item.to === location.pathname);
    const city = weather?.current?.city;
    document.title = `${page ? page.label : 'Page not found'}${city ? ` · ${city}` : ''} – Weatherly`;
  }, [location.pathname, weather?.current?.city]);

  // Drawer: lock background scroll, close on Escape, close when resized to desktop
  useEffect(() => {
    if (!mobileOpen) return undefined;

    document.body.style.overflow = 'hidden';
    const handleKey = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    const handleResize = () => {
      if (window.innerWidth > DRAWER_BREAKPOINT) setMobileOpen(false);
    };
    document.addEventListener('keydown', handleKey);
    window.addEventListener('resize', handleResize);

    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKey);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const closeDrawer = () => {
    setMobileOpen(false);
    menuButtonRef.current?.focus(); // return focus to the menu button
  };

  return (
    <div className={`app ${sidebarCollapsed ? 'sidebar-collapsed' : ''}`}>
      <a href="#main-content" className="skip-link">
        Skip to content
      </a>

      <Sidebar
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed((c) => !c)}
        mobileOpen={mobileOpen}
        onCloseMobile={closeDrawer}
      />

      <div className="app__main">
        <Navbar onOpenMenu={() => setMobileOpen(true)} menuButtonRef={menuButtonRef} />

        <main className="content" id="main-content" tabIndex={-1}>
          {/* key replays the fade-in transition on every route change */}
          <div className="page-transition" key={location.pathname}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/hourly" element={<Hourly />} />
              <Route path="/weekly" element={<Weekly />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/favorites" element={<Favorites />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/about" element={<About />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </div>
        </main>

        <Footer />
      </div>

      <Toast />
    </div>
  );
}
