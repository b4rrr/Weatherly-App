import { getConditionMeta } from '../utils/weatherHelpers';

/**
 * Animated SVG weather illustration used on the main weather card.
 * Built from simple shapes (sun / moon, clouds, rain, snow, lightning, fog)
 * so no image files are required.
 */
export default function WeatherIllustration({ condition, isDay = true }) {
  const { theme } = getConditionMeta(condition, isDay);

  const showSun = isDay && ['sunny', 'cloudy'].includes(theme);
  const showMoon = !isDay && ['sunny', 'cloudy'].includes(theme);
  const showBackCloud = theme !== 'sunny';
  const showFrontCloud = theme !== 'sunny' && theme !== 'foggy';
  const showRain = theme === 'rainy' || theme === 'storm';
  const showSnow = theme === 'snowy';
  const showLightning = theme === 'storm';
  const showFog = theme === 'foggy';
  const sunIsMain = theme === 'sunny';

  return (
    <svg className="illustration" viewBox="0 0 200 170" role="img" aria-label={`${condition} illustration`}>
      <defs>
        <radialGradient id="ill-sun" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF4C2" />
          <stop offset="60%" stopColor="#FCD34D" />
          <stop offset="100%" stopColor="#F59E0B" />
        </radialGradient>
        <linearGradient id="ill-cloud" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#DCE6F5" />
        </linearGradient>
        <linearGradient id="ill-cloud-dark" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#CBD5E1" />
          <stop offset="100%" stopColor="#94A3B8" />
        </linearGradient>
      </defs>

      {/* Sun */}
      {showSun && (
        <g className="ill-sun" transform={sunIsMain ? 'translate(100 80)' : 'translate(70 58)'}>
          <g className="ill-rays">
            {Array.from({ length: 12 }, (_, i) => (
              <rect
                key={i}
                x="-3"
                y={sunIsMain ? -66 : -50}
                width="6"
                height="14"
                rx="3"
                fill="#FCD34D"
                opacity="0.85"
                transform={`rotate(${i * 30})`}
              />
            ))}
          </g>
          <circle r={sunIsMain ? 42 : 30} fill="url(#ill-sun)" />
        </g>
      )}

      {/* Moon */}
      {showMoon && (
        <g transform={sunIsMain ? 'translate(100 80)' : 'translate(72 56)'}>
          <g className="ill-float">
            <mask id="ill-moon-mask">
              <rect x="-50" y="-50" width="100" height="100" fill="#fff" />
              <circle r={sunIsMain ? 36 : 25} cx={sunIsMain ? 20 : 14} cy={sunIsMain ? -14 : -10} fill="#000" />
            </mask>
            <circle r={sunIsMain ? 40 : 28} fill="#F1F5F9" mask="url(#ill-moon-mask)" />
          </g>
        </g>
      )}

      {/* Back cloud */}
      {showBackCloud && (
        <g className="ill-drift-slow" opacity="0.9">
          <path
            d="M58 92 a22 22 0 0 1 4-43 a30 30 0 0 1 56-6 a22 22 0 0 1 22 30 a20 20 0 0 1-6 39z"
            fill={theme === 'storm' || theme === 'overcast' ? 'url(#ill-cloud-dark)' : 'url(#ill-cloud)'}
            transform="translate(30 -6) scale(0.9)"
          />
        </g>
      )}

      {/* Front cloud */}
      {showFrontCloud && (
        <g className="ill-drift">
          <path
            d="M40 120 a24 24 0 0 1 2-48 a34 34 0 0 1 64-10 a26 26 0 0 1 36 24 a22 22 0 0 1-4 44z"
            fill={theme === 'storm' ? 'url(#ill-cloud-dark)' : 'url(#ill-cloud)'}
            transform="translate(10 6)"
          />
        </g>
      )}

      {/* Lightning */}
      {showLightning && (
        <path className="ill-flash" d="M104 128 l-14 22 h12 l-8 18 l22-28 h-12 l10-12z" fill="#FDE047" />
      )}

      {/* Rain drops */}
      {showRain &&
        [60, 82, 126, 148].map((x, i) => (
          <line
            key={x}
            className="ill-drop"
            style={{ animationDelay: `${i * 0.25}s` }}
            x1={x}
            y1="134"
            x2={x - 5}
            y2="148"
            stroke="#93C5FD"
            strokeWidth="4"
            strokeLinecap="round"
          />
        ))}

      {/* Snow flakes */}
      {showSnow &&
        [58, 84, 110, 136, 158].map((x, i) => (
          <circle
            key={x}
            className="ill-flake"
            style={{ animationDelay: `${i * 0.35}s` }}
            cx={x}
            cy="138"
            r="4"
            fill="#FFFFFF"
          />
        ))}

      {/* Fog / haze bands */}
      {showFog &&
        [104, 120, 136].map((y, i) => (
          <rect
            key={y}
            className="ill-drift"
            style={{ animationDelay: `${i * 0.6}s` }}
            x={30 + i * 10}
            y={y}
            width={130 - i * 14}
            height="7"
            rx="3.5"
            fill="#E2E8F0"
            opacity={0.9 - i * 0.2}
          />
        ))}
    </svg>
  );
}
