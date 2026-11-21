import {roundSignificant, showValue, yearLabel} from './berekeningen.js';

export function utcYear(timestamp) {
  const year = new Date(timestamp).getUTCFullYear();
  const start = Date.UTC(year, 0, 1);
  const end = Date.UTC(year + 1, 0, 1);
  return {year, start, end, elapsed: timestamp - start};
}

export function annualEstimate(baseline, year) {
  return baseline.value * year.elapsed / (year.end - year.start);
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
    const baseline = points.findLast(point => point.year < year.year && point.year >= year.year - 3);
    if (baseline) {
      const value = roundSignificant(annualEstimate(baseline, year), 3, Math.floor);
      return {value: showValue(view, Math.floor(value)), period, type: 'estimate', base: baseline.year};
    }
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
  preference.addEventListener('change', event => {
    paused = event.matches;
    sync();
  });
  sync();
}
