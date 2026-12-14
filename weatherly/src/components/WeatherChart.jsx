import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from 'recharts';
import { useApp } from '../context/AppContext';
import { getChartColors } from '../utils/chartTheme';


/** Tooltip card that matches the app's styling. */
function ChartTooltip({ active, payload, label, unit }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="chart-tooltip">
      <p className="chart-tooltip__label">{label}</p>
      {payload.map((entry) => (
        <p key={entry.dataKey} className="chart-tooltip__row">
          <span className="chart-tooltip__swatch" style={{ backgroundColor: entry.color }} />
          <span>{entry.name}</span>
          <strong>
            {entry.value}
            {unit}
          </strong>
        </p>
      ))}
    </div>
  );
}

/**
 * Reusable Recharts wrapper.
 *
 * @param {'area'|'line'|'bar'} type
 * @param {Array}  data   – chart rows
 * @param {string} xKey   – key for the x-axis labels
 * @param {Array}  series – [{ key, name, colorKey }]
 * @param {string} unit   – suffix for tooltip values (e.g. "°", "%")
 * @param {number} height
 */
export default function WeatherChart({ type = 'area', data, xKey = 'label', series, unit = '', height = 260, domain }) {
  const { settings } = useApp();
  const colors = getChartColors(settings.theme);
  const showLegend = series.length > 1;

  const axisProps = {
    stroke: colors.axis,
    tick: { fill: colors.axis, fontSize: 12 },
    tickLine: false,
    axisLine: false,
  };

  const common = (
    <>
      <CartesianGrid stroke={colors.grid} strokeDasharray="4 4" vertical={false} />
      <XAxis dataKey={xKey} {...axisProps} interval="preserveStartEnd" minTickGap={16} />
      <YAxis {...axisProps} width={40} domain={domain || ['auto', 'auto']} unit={unit === '°' ? '°' : ''} />
      <Tooltip
        content={<ChartTooltip unit={unit} />}
        cursor={type === 'bar' ? { fill: colors.grid, opacity: 0.5 } : { stroke: colors.axis, strokeDasharray: '4 4' }}
      />
      {showLegend && <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: 13, paddingTop: 8 }} />}
    </>
  );

  let chart;
  if (type === 'bar') {
    chart = (
      <BarChart data={data} margin={{ top: 10, right: 8, left: -8, bottom: 0 }} barCategoryGap="22%">
        {common}
        {series.map((s) => (
          <Bar key={s.key} dataKey={s.key} name={s.name} fill={colors[s.colorKey]} radius={[4, 4, 0, 0]} maxBarSize={36} animationDuration={700} />
        ))}
      </BarChart>
    );
  } else if (type === 'line') {
    chart = (
      <LineChart data={data} margin={{ top: 10, right: 8, left: -8, bottom: 0 }}>
        {common}
        {series.map((s) => (
          <Line
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.name}
            stroke={colors[s.colorKey]}
            strokeWidth={2}
            dot={false}
            animationDuration={700}
            activeDot={{ r: 5, strokeWidth: 2, stroke: colors.surface }}
          />
        ))}
      </LineChart>
    );
  } else {
    chart = (
      <AreaChart data={data} margin={{ top: 10, right: 8, left: -8, bottom: 0 }}>
        <defs>
          {series.map((s) => (
            <linearGradient key={s.key} id={`grad-${s.key}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={colors[s.colorKey]} stopOpacity={0.28} />
              <stop offset="100%" stopColor={colors[s.colorKey]} stopOpacity={0} />
            </linearGradient>
          ))}
        </defs>
        {common}
        {series.map((s) => (
          <Area
            key={s.key}
            type="monotone"
            dataKey={s.key}
            name={s.name}
            stroke={colors[s.colorKey]}
            strokeWidth={2}
            fill={`url(#grad-${s.key})`}
            animationDuration={700}
            activeDot={{ r: 5, strokeWidth: 2, stroke: colors.surface }}
          />
        ))}
      </AreaChart>
    );
  }

  return (
    <div className="chart" style={{ height }}>
      <ResponsiveContainer width="100%" height="100%" debounce={60}>
        {chart}
      </ResponsiveContainer>
    </div>
  );
}
