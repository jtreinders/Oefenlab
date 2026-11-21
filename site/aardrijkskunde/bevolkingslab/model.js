export const START = 2025;
export const END = 2055;
export const OLDEST = 100;
export const AGES = Array.from({ length: OLDEST + 1 }, (_, age) => age);
export const LABELS = Array.from({ length: 21 }, (_, group) =>
  group === 20 ? '100+' : `${group * 5}–${group * 5 + 4}`);
const sum = values => values.reduce((total, value) => total + value, 0);
const bell = (age, peak, spread) => Math.exp(-0.5 * ((age - peak) / spread) ** 2);
const normalize = values => {
  const total = sum(values);
  return values.map(value => total ? value / total : 0);
};

export const fertilityProfile = normalize(AGES.map(age =>
  age >= 15 && age <= 49 ? bell(age, 30, 6) : 0));
export const mortality = (age, sex, factor) => {
  // Use age 104 as an effective age for the open 100+ group.
  const effectiveAge = age === OLDEST ? 104 : age;
  const base = age === 0 ? 0.004 : 0.00012 + 0.00045 * bell(age, 24, 7)
    + (sex === 0 ? 0.000029 : 0.000018) * Math.exp(effectiveAge / 11);
  return Math.min(1, base * factor);
};
export function migrationProfile(peak, spread, maleShare) {
  const byAge = normalize(AGES.map(age => bell(age, peak, spread) + 0.18 * bell(age, 8, 5)
    + 0.09 * bell(age, 55, 12)));
  return [...byAge.map(weight => weight * maleShare), ...byAge.map(weight => weight * (1 - maleShare))];
}
export const immigrationProfile = migrationProfile(27, 8, 0.52);
export const emigrationProfile = migrationProfile(32, 9, 0.51);

export const PARAMETERS = {
  fertility: { label: 'Vruchtbaarheid', min: 0, max: 6, step: 0.1, unit: 'kinderen per vrouw' },
  mortality: { label: 'Sterftekansen', min: 0, max: 3, step: 0.05, unit: '× de basissterfte' },
  immigration: { label: 'Immigratie', min: 0, max: 6000, step: 50, unit: 'inwoners per jaar' },
  emigration: { label: 'Emigratie', min: 0, max: 6000, step: 50, unit: 'inwoners per jaar' }
};
const stable = { fertility: 2.1, mortality: 1, immigration: 500, emigration: 500 };
export const SCENARIOS = [
  ['stabiel', 'Stabiele bevolking', 'Linderdam', 'evenwichtig', {}, 'Onderzoek hoe groot het verschil tussen geboorte en sterfte blijft.'],
  ['vergrijzing', 'Vergrijzing', 'Elzenwaard', 'ouder', { fertility: 1.4, mortality: 0.7 }, 'Weinig geboorten en lage sterftekansen veranderen het aandeel ouderen.'],
  ['groei', 'Snelle bevolkingsgroei', 'Zilverbeek', 'jong', { fertility: 3.8 }, 'Veel geboorten geven de piramide een brede basis.'],
  ['krimp', 'Bevolkingskrimp', 'Veenrade', 'ouder', { fertility: 0.9, immigration: 100 }, 'Volg wat er gebeurt bij weinig geboorten en weinig immigratie.'],
  ['immigratie', 'Immigratie', 'Merenburg', 'evenwichtig', { immigration: 3500 }, 'Bekijk vooral de leeftijdsgroepen rond 20–35 jaar.'],
  ['emigratie', 'Emigratie', 'Berkenkust', 'evenwichtig', { emigration: 3500 }, 'Bekijk welke leeftijdsgroepen kleiner worden door vertrek.']
].map(([id, name, place, shape, overrides, description]) => ({
  id, name, place, shape, settings: { ...stable, ...overrides }, description
}));

// Largest remainder. Preserve the rounded total, with age/sex order breaking ties.
function apportion(expected, total = Math.round(sum(expected))) {
  const counts = expected.map(Math.floor);
  const remainder = total - sum(counts);
  const order = expected.map((value, index) => [index, value - counts[index]])
    .sort((a, b) => b[1] - a[1] || a[0] - b[0]);
  for (let i = 0; i < remainder; i++) counts[order[i][0]]++;
  return counts;
}
const flat = population => [...population[0], ...population[1]];
const split = counts => [counts.slice(0, 101), counts.slice(101)];
export const emptyPopulation = () => [AGES.map(() => 0), AGES.map(() => 0)];

export function initialPopulation(shape) {
  const weights = [0, 1].map(sex => {
    let survival = 1;
    return AGES.map(age => {
      const shapeWeight = shape === 'jong' ? Math.exp(-age / 55)
        : shape === 'ouder' ? 0.65 + 0.65 * bell(age, 59, 19) : 1;
      const count = survival * shapeWeight * (sex === 0 ? 0.512 : 0.488)
        / (age === 100 ? mortality(age, sex, 1) : 1);
      survival *= 1 - mortality(age, sex, 1);
      return count;
    });
  });
  return split(apportion(normalize(flat(weights)).map(weight => weight * 100000), 100000));
}

export function settingsFor(input = {}) {
  return Object.fromEntries(Object.entries(PARAMETERS).map(([key, { min, max }]) => {
    const requested = Number(input[key] ?? stable[key]);
    const bounded = Number.isNaN(requested) ? stable[key] : Math.max(min, Math.min(max, requested));
    return [key, key.endsWith('ation') ? Math.round(bounded) : bounded];
  }));
}

export function advance(population, input, tracked = emptyPopulation()) {
  const { fertility, mortality: factor, immigration, emigration } = settingsFor(input);
  const begin = flat(population);
  const tagged = flat(tracked);
  const births = Math.round(sum(population[1].map((count, age) => count * fertilityProfile[age] * fertility)));
  const boys = Math.round(births * 0.512);
  const deaths = apportion(begin.map((count, index) => count * mortality(index % 101, Math.floor(index / 101), factor)));
  const arrivals = apportion(immigrationProfile.map(weight => weight * immigration), immigration);
  const requestedDepartures = apportion(emigrationProfile.map(weight => weight * emigration), emigration);
  const next = split(arrivals);
  const nextTracked = emptyPopulation();
  const trackedDeaths = [];
  const trackedDepartures = [];
  const departed = begin.map((count, index) => {
    const survivors = count - deaths[index];
    const leaving = Math.min(survivors, requestedDepartures[index]);
    const sex = Math.floor(index / 101);
    const age = Math.min(OLDEST, index % 101 + 1);
    next[sex][age] += survivors - leaving;
    // Allocate each outflow proportionally between tagged and other residents.
    const lost = count ? Math.round(tagged[index] * deaths[index] / count) : 0;
    const survivingTracked = tagged[index] - lost;
    const moved = survivors ? Math.round(survivingTracked * leaving / survivors) : 0;
    trackedDeaths.push(lost);
    trackedDepartures.push(moved);
    nextTracked[sex][age] += survivingTracked - moved;
    return leaving;
  });
  next[0][0] += boys;
  next[1][0] += births - boys;
  const flows = { births, deaths: sum(deaths), immigration, emigration: sum(departed) };
  const total = sum(flat(next));
  const natural = births - flows.deaths;
  const netMigration = immigration - flows.emigration;
  if (total !== sum(begin) + natural + netMigration || flat(next).some(count => count < 0)) {
    throw new Error('De bevolkingsbalans klopt niet.');
  }
  return { population: next, flows, natural, netMigration, tracked: nextTracked,
    cohortLoss: { deaths: sum(trackedDeaths), emigration: sum(trackedDepartures) } };
}

export function ageBands(population) {
  return LABELS.map((_, group) => population.map(counts => sum(counts.slice(group * 5, group * 5 + 5))));
}
export const percent = (count, total) => total ? 100 * count / total : 0;

function snapshot(year, state) {
  const bands = ageBands(state.population);
  const count = rows => sum(rows.flat());
  const total = count(bands);
  const ages = [count(bands.slice(0, 4)), count(bands.slice(4, 13)), count(bands.slice(13))];
  return { year, ...state, bands, trackedBands: ageBands(state.tracked), total, ages,
    shares: ages.map(value => percent(value, total)) };
}

export function simulate(population, settings, cohort = null, selectedYear = START) {
  const trackedAt = state => state.map(counts => counts.map((count, age) =>
    Math.floor(age / 5) === cohort ? count : 0));
  const first = { population, tracked: emptyPopulation(), flows: null };
  if (selectedYear === START) first.tracked = trackedAt(population);
  const series = [snapshot(START, first)];
  for (let year = START + 1; year <= END; year++) {
    const previous = series[series.length - 1];
    const state = advance(previous.population, settings, previous.tracked);
    if (year === selectedYear) state.tracked = trackedAt(state.population);
    series.push(snapshot(year, state));
  }
  return series;
}
