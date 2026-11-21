export const GJ_PER_KGOE = 0.041868;

const transforms = {
  source: value => value,
  perThousand: (value, population) => value * population / 1000,
  perHundredThousand: (value, population) => value * population / 100000,
  percent: (value, population) => value * population / 100,
  percentAboveThreshold: (value, population) => value > 2.5 ? value * population / 100 : null,
  aboveThreshold: value => value > 2.5 ? value : null,
  energyPer: value => value * GJ_PER_KGOE,
  energyTotal: (value, population) => value * GJ_PER_KGOE * population / 1000000,
};

export function history(data, indicator, area, mode = 'absolute') {
  const {series, calculation} = indicator.views[mode];
  if (calculation === 'solar') return [];

  const [primary, ...other] = series.map(code => data.snapshot.series[code].observations[area] ?? []);
  const lookup = other.map(rows => new Map(rows.map(([year, value]) => [year, value])));
  const result = [];
  for (const [year, value, low, high] of primary) {
    const inputs = lookup.map(values => values.get(year));
    if (inputs.includes(undefined)) continue;
    const calculated = transforms[calculation](value, ...inputs);
    if (calculated !== null) result.push({year, value: calculated, low, high});
  }
  return result;
}

export function compareAreas(data, indicator, mode, selectedAreas = Object.keys(data.catalog.areas)) {
  if (!indicator.compare) {
    return {years: [], rows: [], unavailable: [], blocked: true};
  }
  const rows = [];
  const unavailable = [];
  for (const area of new Set(selectedAreas)) {
    const points = history(data, indicator, area, mode);
    if (points.length) rows.push({area, values: new Map(points.map(point => [point.year, point]))});
    else unavailable.push(area);
  }
  if (rows.length < 2) return {years: [], rows: [], unavailable, blocked: false};
  const years = [...rows[0].values.keys()].filter(year => rows.every(row => row.values.has(year))).reverse();
  return {years, rows, unavailable, blocked: false};
}

export function recentHistory(points, years) {
  if (!points.length || years === 0) return points;
  const cutoff = points.at(-1).year - years + 1;
  return points.filter(({year}) => year >= cutoff);
}

const formatters = new Map();

export function formatNumber(number, digits = 0) {
  if (!formatters.has(digits)) {
    formatters.set(digits, new Intl.NumberFormat('nl-NL', {
      useGrouping: 'always',
      maximumFractionDigits: digits,
      minimumFractionDigits: digits,
    }));
  }
  return formatters.get(digits).format(number);
}

export function roundSignificant(number, digits, round = Math.round) {
  if (number === 0) return 0;
  const step = 10 ** (Math.floor(Math.log10(Math.abs(number))) - digits + 1);
  return round(number / step) * step;
}

export function showValue(view, value) {
  const derivedCounts = ['perThousand', 'perHundredThousand', 'percent', 'percentAboveThreshold'];
  const rounded = derivedCounts.includes(view.calculation) ? roundSignificant(value, 3) : value;
  return formatNumber(rounded, view.digits);
}

export function yearLabel(indicator, year) {
  return indicator.period === 'midden van het jaar' ? `Medio ${year}` : String(year);
}

export function populationBalance(start, births, deaths, immigration, emigration) {
  const values = [start, births, deaths, immigration, emigration];
  if (!values.every(value => Number.isSafeInteger(value) && value >= 0 && value <= 1e9)) return null;
  const natural = births - deaths;
  const migration = immigration - emigration;
  const end = start + natural + migration;
  return end < 0 ? null : {natural, migration, end};
}
