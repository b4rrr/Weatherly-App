import { LayoutDashboard, Clock, CalendarDays, ChartColumn, Heart, Settings, Info } from 'lucide-react';

/** Navigation items used by the sidebar and for page titles in the navbar. */
export const navItems = [
  { to: '/', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/hourly', label: 'Hourly Forecast', icon: Clock },
  { to: '/weekly', label: '7-Day Forecast', icon: CalendarDays },
  { to: '/analytics', label: 'Analytics', icon: ChartColumn },
  { to: '/favorites', label: 'Favorite Cities', icon: Heart },
  { to: '/settings', label: 'Settings', icon: Settings },
  { to: '/about', label: 'About', icon: Info },
];
