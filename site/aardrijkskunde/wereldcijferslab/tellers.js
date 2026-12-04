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

export function annualBaseline(points, year, maxAge = 3) {
  for (let index = points.length - 1; index >= 0; index--) {
    const point = points[index];
    if (point.year < year.year && point.year >= year.year - maxAge) return point;
  }
  return null;
}

const hourMs = 3600000;
const paces = [['seconde', 1 / 3600], ['minuut', 1 / 60], ['uur', 1], ['dag', 24]];

// Toon zoveel decimalen dat het laatste cijfer zichtbaar meeloopt, met hooguit twee.
function liveDigits(perHour, whole) {
  if (whole) return 0;
  const perSecond = Math.abs(perHour) / 3600;
  if (perSecond >= 10) return 0;
  return perSecond >= 1 ? 1 : 2;
}

export function describeEstimate(value, perHour, {whole = true, unit} = {}) {
  // Rond pas af bij het tonen. Een saldo mag ook negatief zijn.
  const digits = liveDigits(perHour, whole);
  const step = 10 ** -digits;
  const rounded = Math.trunc(value / step) * step || 0;
  return {value: formatNumber(rounded, digits), perHour, unit};
}

export function annualReading(area, baseline, year, options) {
  return {
    ...describeEstimate(annualEstimate(baseline, year), baseline.value * hourMs / (year.end - year.start), options),
    period: `Sinds 1 januari ${year.year} (UTC)`,
    type: 'estimate',
    base: baseline.year,
  };
}

export function estimateDescription({perHour, unit}) {
  if (perHour === 0) return 'Gelijkblijvend model';
  const [label, factor] = paces.find(([, factor]) => Math.abs(perHour * factor) >= 1) ?? paces.at(-1);
  const pace = Math.abs(perHour * factor);
  const rounded = roundSignificant(pace, 2);
  const magnitude = pace < 1 ? 'minder dan 1' : formatNumber(rounded, Number.isInteger(rounded) ? 0 : 1);
  return `Modeltempo ${perHour > 0 ? '+' : '−'}${magnitude}${unit ? ` ${unit}` : ''} per ${label}`;
}

// Trek de verandering tussen twee opeenvolgende jaarstanden door. Peildatum: 1 juli.
// maxYears bepaalt hoe lang na de laatste stand het model nog doorloopt.
export function currentPopulationReading(points, timestamp, maxYears = 2, options) {
  const [previous, latest] = points.slice(-2);
  if (!latest || latest.year !== previous.year + 1 || previous.value <= 0 || latest.value <= 0) return null;
  const reference = Date.UTC(latest.year, 6, 1);
  const span = reference - Date.UTC(previous.year, 6, 1);
  if (timestamp < reference || timestamp >= Date.UTC(latest.year + maxYears, 0, 1)) return null;
  const rate = (latest.value - previous.value) / span;
  const value = latest.value + rate * (timestamp - reference);
  if (value < 0) return null;
  return {...describeEstimate(value, rate * hourMs, options), base: latest.year, previous: previous.year};
}

export function solarEstimate({irradianceWm2, radiusKm}, elapsedMs) {
  const watts = irradianceWm2 * Math.PI * (radiusKm * 1000) ** 2;
  return watts * (elapsedMs / 1000) / 1e15;
}

function liveOptions(indicator) {
  const view = indicator.views.absolute;
  return {whole: !indicator.live && view.digits === 0, unit: indicator.live?.unit ?? view.unit, factor: indicator.live?.factor ?? 1};
}

export function counterReading(data, indicator, area, points, timestamp) {
  const year = utcYear(timestamp);
  const view = indicator.views.absolute;
  const period = `Sinds 1 januari ${year.year} (UTC)`;
  if (indicator.counter === 'solar' && area === 'WLD') {
    const parameters = data.snapshot.series.solar.parameters;
    const value = solarEstimate(parameters, year.elapsed);
    const perHour = solarEstimate(parameters, hourMs);
    return {...describeEstimate(value, perHour, {unit: view.unit}), period, type: 'estimate', base: null};
  }
  const latest = points.at(-1);
  if (indicator.code === 'undernourishment') {
    const raw = data.snapshot.series.undernourishment.observations[area]?.at(-1);
    if (raw?.[1] === 2.5) {
      return {value: null, period: String(raw[0]), type: 'bounded', base: raw[0]};
    }
  }
  const options = liveOptions(indicator);
  const scale = point => point && {...point, value: point.value * options.factor};
  if (indicator.counter === 'annual') {
    const baseline = annualBaseline(points, year, indicator.counterMaxAge);
    if (baseline) return {...annualReading(area, scale(baseline), year, options), unit: options.unit};
  }
  if (indicator.counter === 'trend') {
    const scaled = points.slice(-2).map(scale);
    const reading = currentPopulationReading(scaled, timestamp, indicator.code === 'population' ? 2 : 3, options);
    if (reading) {
      return {...reading, unit: options.unit, type: 'estimate', base: reading.base,
        period: `Nu · doorgetrokken uit ${yearLabel(indicator, reading.previous).toLowerCase()} en ${yearLabel(indicator, reading.base).toLowerCase()}`};
    }
  }
  if (!latest) return {value: null, period: '', type: 'missing', base: null};
  return {
    value: showValue(view, latest.value),
    unit: view.unit,
    period: yearLabel(indicator, latest.year),
    type: indicator.estimate ? 'source-estimate' : 'source',
    base: latest.year,
  };
}

// Tien keer per seconde: snel genoeg om vloeiend te lopen, licht genoeg voor een oude laptop.
const tickMs = 100;

export function makeClock(onTick, pauseButton) {
  const preference = matchMedia('(prefers-reduced-motion: reduce)');
  let paused = preference.matches;
  let timer;

  function sync() {
    clearInterval(timer);
    pauseButton.textContent = paused ? 'Tellers laten lopen' : 'Tellers pauzeren';
    if (!document.hidden && !paused) {
      onTick(Date.now());
      timer = setInterval(() => onTick(Date.now()), tickMs);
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
