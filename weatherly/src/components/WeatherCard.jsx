/**
 * Reusable stat card used for weather details and statistics.
 *
 * @param {Component} icon   – Lucide icon component
 * @param {string}    label  – small title, e.g. "Humidity"
 * @param {ReactNode} value  – main value, e.g. "65%"
 * @param {string}    note   – short helper text under the value
 * @param {string}    accent – icon colour
 * @param {ReactNode} badge  – small element shown at the right of the header
 * @param {ReactNode} children – optional extra content (bars, meters…)
 */
export default function WeatherCard({ icon: Icon, label, value, note, accent = '#2563EB', badge, children, className = '' }) {
  return (
    <article className={`card stat-card ${className}`}>
      <header className="stat-card__header">
        {Icon && (
          <span className="stat-card__icon" style={{ color: accent, backgroundColor: `${accent}1a` }}>
            <Icon size={18} strokeWidth={2} />
          </span>
        )}
        <h3 className="stat-card__label">{label}</h3>
        {badge && <span className="stat-card__badge">{badge}</span>}
      </header>
      <p className="stat-card__value">{value}</p>
      {children}
      {note && <p className="stat-card__note">{note}</p>}
    </article>
  );
}
