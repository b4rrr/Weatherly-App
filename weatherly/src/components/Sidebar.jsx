import { useEffect, useRef } from 'react';
import { NavLink } from 'react-router-dom';
import { PanelLeftClose, PanelLeftOpen, X, Database, Wifi } from 'lucide-react';
import { useApp } from '../context/AppContext';
import { navItems } from '../data/navigation';
import logo from '../assets/icons/logo.svg';

/**
 * Sidebar navigation.
 * - Desktop: can be collapsed to an icon rail.
 * - Mobile:  slides in as a drawer with a dim overlay.
 */
export default function Sidebar({ collapsed, onToggleCollapse, mobileOpen, onCloseMobile }) {
  const { settings, favorites } = useApp();
  const closeButtonRef = useRef(null);

  // Move keyboard focus into the drawer when it opens
  useEffect(() => {
    if (mobileOpen) closeButtonRef.current?.focus();
  }, [mobileOpen]);

  return (
    <>
      <div className={`sidebar-overlay ${mobileOpen ? 'is-visible' : ''}`} onClick={onCloseMobile} aria-hidden="true" />

      <aside
        className={`sidebar ${collapsed ? 'is-collapsed' : ''} ${mobileOpen ? 'is-open' : ''}`}
        aria-label="Main navigation"
        id="app-sidebar"
      >
        <div className="sidebar__brand">
          <img src={logo} alt="" className="sidebar__logo" />
          <div className="sidebar__brand-text">
            <span className="sidebar__name">Weatherly</span>
            <span className="sidebar__tagline">Your Personal Weather Companion</span>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            className="icon-btn sidebar__close"
            onClick={onCloseMobile}
            aria-label="Close menu"
          >
            <X size={20} />
          </button>
        </div>

        <nav className="sidebar__nav">
          <span className="sidebar__section-label">Menu</span>
          {navItems.map(({ to, label, icon: Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === '/'}
              className={({ isActive }) => `sidebar__link ${isActive ? 'is-active' : ''}`}
              onClick={onCloseMobile}
              title={collapsed ? label : undefined}
            >
              <Icon size={20} strokeWidth={1.9} />
              <span className="sidebar__link-label">{label}</span>
              {to === '/favorites' && favorites.length > 0 && <span className="sidebar__count">{favorites.length}</span>}
            </NavLink>
          ))}
        </nav>

        <div className="sidebar__footer">
          <div className="sidebar__source" title="Change the data source in Settings">
            {settings.dataSource === 'live' ? <Wifi size={18} /> : <Database size={18} />}
            <div className="sidebar__source-text">
              <strong>{settings.dataSource === 'live' ? 'Live data' : 'Sample data'}</strong>
              <span>{settings.dataSource === 'live' ? 'Open-Meteo, no key' : 'Works fully offline'}</span>
            </div>
          </div>

          <button
            type="button"
            className="sidebar__collapse"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed ? <PanelLeftOpen size={18} /> : <PanelLeftClose size={18} />}
            <span className="sidebar__link-label">Collapse</span>
          </button>
        </div>
      </aside>
    </>
  );
}
