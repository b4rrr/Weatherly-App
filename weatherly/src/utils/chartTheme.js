/**
 * Chart colours per theme.
 * Two-series pairs (high/low) were checked for colour-blind separation and
 * contrast against each theme's card background.
 */
export const chartColors = {
  light: {
    high: '#EA580C',
    low: '#2563EB',
    primary: '#2563EB',
    humidity: '#0891B2',
    wind: '#0D9488',
    grid: '#E6ECF4',
    axis: '#8491A5',
    surface: '#FFFFFF',
  },
  dark: {
    high: '#EA6A1A',
    low: '#3B82F6',
    primary: '#3B82F6',
    humidity: '#22A6C7',
    wind: '#14A89A',
    grid: '#26324A',
    axis: '#8491A5',
    surface: '#182235',
  },
};

export const getChartColors = (theme) => chartColors[theme] || chartColors.light;
