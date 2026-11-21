import {formatNumber, roundSignificant, showValue, yearLabel} from './berekeningen.js';

export function utcYear(timestamp) {
  const year = new Date(timestamp).getUTCFullYear();
  const start = Date.UTC(year, 0, 1);
  const end = Date.UTC(year + 1, 0, 1);
  return {year, start, end, elapsed: timestamp - start};
}

export function annualEstimate(baseline, year) {
  return baseline.value * year.elapsed / (year.end - year.start);
}

export function annualBaseline(points, year) {
  for (let index = points.length - 1; index >= 0; index--) {
    const point = points[index];
    if (point.year < year.year && point.year >= year.year - 3) return point;
  }
  return null;
}

const hourMs = 3600000;
const flowSteps = {NLD: 1, EUU: 10, WLD: 100};

export function describeEstimate(value, perHour, step) {
  // Rond pas af bij het tonen. Een saldo mag ook negatief zijn.
  const rounded = Math.trunc(value / step) * step || 0;
  return {value: formatNumber(rounded), perHour, step};
}

export function annualReading(area, baseline, year) {
  return {
    ...describeEstimate(annualEstimate(baseline, year), baseline.value * hourMs / (year.end - year.start), flowSteps[area]),
    period: `Sinds 1 januari ${year.year} (UTC)`,
    type: 'estimate',
    base: baseline.year,
  };
}

export function estimateDescription({perHour, step}) {
  const pace = Math.abs(perHour);
  if (pace === 0) return `Gelijkblijvend model · rekenstap ${formatNumber(step)}`;
  const magnitude = pace < 1 ? 'minder dan 1' : formatNumber(roundSignificant(pace, 2));
  return `Modeltempo ${perHour > 0 ? '+' : '−'}${magnitude} per uur · rekenstap ${formatNumber(step)}`;
}

export function currentPopulationReading(points, timestamp) {
  const [previous, latest] = points.slice(-2);
  if (!latest || latest.year !== previous.year + 1 || previous.value <= 0 || latest.value <= 0) return null;
  // WDI beschrijft de standen als medio jaar. Gebruik 1 juli als modelanker.
  const reference = Date.UTC(latest.year, 6, 1);
  const span = reference - Date.UTC(previous.year, 6, 1);
  if (timestamp < reference || timestamp >= Date.UTC(latest.year + 2, 0, 1)) return null;
  const rate = (latest.value - previous.value) / span;
  const value = latest.value + rate * (timestamp - reference);
  if (value < 0) return null;
  return {...describeEstimate(value, rate * hourMs, 100), base: latest.year, previous: previous.year};
}

export function solarEstimate({irradianceWm2, radiusKm}, elapsedMs) {
  const watts = irradianceWm2 * Math.PI * (radiusKm * 1000) ** 2;
  return watts * (elapsedMs / 1000) / 1e15;
}

export function counterReading(data, indicator, area, points, timestamp) {
  const year = utcYear(timestamp);
  const view = indicator.views.absolute;
  const period = `Sinds 1 januari ${year.year} (UTC)`;
  if (indicator.counter === 'solar' && area === 'WLD') {
    const value = solarEstimate(data.snapshot.series.solar.parameters, year.elapsed);
    return {value: showValue(view, roundSignificant(value, 4, Math.floor)), period, type: 'estimate', base: null};
  }
  const latest = points.at(-1);
  if (indicator.code === 'undernourishment') {
    const raw = data.snapshot.series.undernourishment.observations[area]?.at(-1);
    if (raw?.[1] === 2.5) {
      return {value: null, period: String(raw[0]), type: 'bounded', base: raw[0]};
    }
  }
  if (indicator.counter === 'annual') {
    const baseline = annualBaseline(points, year);
    if (baseline) return annualReading(area, baseline, year);
  }
  if (!latest) return {value: null, period: '', type: 'missing', base: null};
  return {
    value: showValue(view, latest.value),
    period: yearLabel(indicator, latest.year),
    type: indicator.estimate ? 'source-estimate' : 'source',
    base: latest.year,
  };
}

export function makeClock(onTick, pauseButton) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = preference.matches;
  let timer;

  function sync() {
    clearInterval(timer);
    pauseButton.textContent = paused ? 'Tellers laten lopen' : 'Tellers pauzeren';
    if (!document.hidden && !paused) {
      onTick(Date.now());
      timer = setInterval(() => onTick(Date.now()), 1000);
    }
  }

  pauseButton.addEventListener('click', () => {
    paused = !paused;
    sync();
  });
  document.addEventListener('visibilitychange', sync);
  function motionChanged(event) {
    paused = event.matches;
    sync();
  }
  if (preference.addEventListener) preference.addEventListener('change', motionChanged);
  else preference.addListener(motionChanged);
  sync();
}
