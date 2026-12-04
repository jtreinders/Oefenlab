import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import {test} from 'node:test';
import {validateData, getIndicator} from '../../../site/aardrijkskunde/wereldcijferslab/data.js';
import {history, compareAreas, recentHistory, showValue, formatNumber, populationBalance} from '../../../site/aardrijkskunde/wereldcijferslab/berekeningen.js';
import {annualEstimate, annualReading, counterReading, currentPopulationReading, estimateDescription, solarEstimate, utcYear} from '../../../site/aardrijkskunde/wereldcijferslab/tellers.js';
import {formatAxis, plotDomain} from '../../../site/aardrijkskunde/wereldcijferslab/grafieken.js';
import {buildQuestions, checkAnswer} from '../../../site/aardrijkskunde/wereldcijferslab/opdrachten.js';
import {bevolkingslabHref} from '../../../site/aardrijkskunde/wereldcijferslab/bevolking.js';

const lab = new URL('../../../site/aardrijkskunde/wereldcijferslab/', import.meta.url);
const json = name => JSON.parse(readFileSync(new URL(name, lab)));
const catalog = json('indicatoren.json');
const snapshot = json('momentopname.json');
const data = validateData(catalog, snapshot);
const pick = id => getIndicator(data, id);
const areas = Object.keys(catalog.areas);

function raw(series, area, year) {
  return snapshot.series[series].observations[area]?.find(row => row[0] === year)?.[1];
}

function near(actual, expected) {
  assert.ok(Math.abs(actual - expected) <= Math.max(Math.abs(expected) * 1e-12, 1e-12), `${actual} ≉ ${expected}`);
}

const expected = {
  population: ['inwoners', 'population'],
  births: ['personen', 'birth-rate', (value, pop) => value * pop / 1000],
  deaths: ['personen', 'death-rate', (value, pop) => value * pop / 1000],
  immigration: ['personen', 'immigration'],
  emigration: ['personen', 'emigration'],
  age65: ['% van de bevolking', 'age65'],
  health: ['% van het bbp', 'health'],
  education: ['% van het bbp', 'education'],
  defence: ['% van het bbp', 'defence'],
  cars: ['personenauto’s', 'cars'],
  books: ['nieuwe titels', 'books'],
  co2: ['Mt CO₂', 'co2'],
  energy: ['PJ', 'energy', (value, pop) => (value * pop * 41.868e6) / 1e15],
  renewable: ['% van het finale verbruik', 'renewable'],
  water: ['km³ zoetwater', 'water'],
  forest: ['hectare', 'forest'],
  traffic: ['personen', 'traffic-rate', (value, pop) => value * pop / 1e5],
  'child-mortality': ['kinderen', 'child-deaths'],
  obesity: ['% van de volwassenen', 'obesity'],
  internet: ['personen', 'internet', (value, pop) => value * pop / 100],
  undernourishment: ['personen', 'undernourishment', (value, pop) => value * pop / 100],
};

for (const [code, [unit, series, calculate = value => value]] of Object.entries(expected)) {
  test(`${code} gebruikt de juiste eenheid en bronberekening`, () => {
    const indicator = pick(code);
    assert.equal(indicator.views.absolute.unit, unit);
    let observations = 0;
    for (const area of areas) {
      const points = history(data, indicator, area);
      observations += points.length;
      for (const {year, value} of points) {
        const input = raw(series, area, year);
        if (code === 'undernourishment') assert.ok(input > 2.5);
        near(value, calculate(input, raw('population', area, year)));
      }
    }
    assert.ok(observations > 0);
  });
}

test('relatieve waarden komen uit dezelfde jaarreeks en blijven de juiste eenheid houden', () => {
  const units = {
    co2: ['ton CO₂ per inwoner', 'co2-per'],
    energy: ['GJ per inwoner', 'energy', 0.041868],
    internet: ['% van de bevolking', 'internet'],
    undernourishment: ['% van de bevolking', 'undernourishment'],
    traffic: ['per 100.000 inwoners', 'traffic-rate'],
    births: ['per 1.000 inwoners', 'birth-rate'],
    deaths: ['per 1.000 inwoners', 'death-rate'],
    'child-mortality': ['per 1.000 levendgeborenen', 'child-mortality'],
  };
  for (const [code, [unit, series, factor = 1]] of Object.entries(units)) {
    assert.equal(pick(code).views.relative.unit, unit);
    for (const area of areas) {
      for (const {year, value} of history(data, pick(code), area, 'relative')) {
        near(value, factor * raw(series, area, year));
      }
    }
  }
});

test('de momentopname legt bronmetadata en de samenstelling van de EU-27 vast', () => {
  assert.equal(catalog.indicators.length, Object.keys(expected).length + 1);
  const check = snapshot.series.population.provenance.euVerification;
  assert.deepEqual(check.members, 'AUT BEL BGR HRV CYP CZE DNK EST FIN FRA DEU GRC HUN IRL ITA LVA LTU LUX MLT NLD POL PRT ROU SVK SVN ESP SWE'.split(' '));
  assert.equal(check.year, history(data, pick('population'), 'EUU').at(-1).year);
  for (const key of Object.keys(catalog.sources)) {
    assert.ok(new URL(catalog.sources[key].url).hostname);
    assert.ok(new URL(catalog.sources[key].licenseUrl).hostname);
    assert.ok(Number.isFinite(Date.parse(snapshot.series[key].provenance.retrieved)));
  }
});

test('beschadigde of onvolledige gegevens worden afgekeurd', () => {
  const broken = structuredClone(snapshot);
  broken.series.population.observations.NLD.push(broken.series.population.observations.NLD[0]);
  assert.throws(() => validateData(catalog, broken), /Ongeldige bronwaarde/);
  const missing = structuredClone(snapshot);
  delete missing.series.health;
  assert.throws(() => validateData(catalog, missing), /Brongegevens ontbreken/);
  const incorrect = structuredClone(catalog);
  incorrect.indicators[0].views.absolute.unit = '';
  assert.throws(() => validateData(incorrect, snapshot), /eenheid/);
});

test('vergelijkingen gebruiken alleen gemeenschappelijke jaren, definities en eenheden', () => {
  const compare = (code, mode = 'absolute', selected = areas) => compareAreas(data, pick(code), mode, selected);
  for (const indicator of catalog.indicators) {
    for (const mode of Object.keys(indicator.views)) {
      const result = compare(indicator.code, mode);
      assert.equal(result.blocked, !indicator.compare);
      for (const year of result.years) {
        assert.ok(result.rows.length >= 2);
        for (const row of result.rows) assert.equal(row.values.get(year).year, year);
      }
    }
  }
  assert.equal(compare('co2', 'relative').rows.length, 3);
  const commonRenewable = snapshot.series.renewable.observations.NLD
    .map(([year]) => year)
    .filter(year => raw('renewable', 'EUU', year) !== undefined && raw('renewable', 'WLD', year) !== undefined);
  assert.equal(compare('renewable').years[0], Math.max(...commonRenewable));
  assert.deepEqual(compare('internet', 'relative').unavailable, ['EUU']);
  assert.deepEqual(compare('internet', 'relative', ['EUU', 'NLD']).years, []);
  assert.equal(compare('cars').blocked, true);
  assert.equal(compare('solar').blocked, true);
  assert.equal(compare('books').blocked, true);
  assert.equal(compare('immigration').rows.length, 0);
});

test('kalenderinterpolatie rekent vanaf het referentiemoment, inclusief schrikkeljaar en nieuwjaar', () => {
  const start = Date.UTC(2024, 0, 1);
  const leap = Date.UTC(2024, 1, 29);
  const newYear = Date.UTC(2025, 0, 1);
  assert.deepEqual(utcYear(start), {year: 2024, start, end: newYear, elapsed: 0});
  assert.equal(annualEstimate({value: 366}, utcYear(leap)), 59);
  assert.equal(annualEstimate({value: 365}, utcYear(Date.UTC(2025, 1, 28))), 58);
  assert.equal(annualEstimate({value: 365}, utcYear(newYear)), 0);
  assert.equal(utcYear(Date.parse('2025-01-01T00:30:00+01:00')).year, 2024);
  near(annualEstimate({value: 1234567890123}, utcYear(start + (newYear - start) / 2)), 617283945061.5);
});

test('broncijfers blijven vast en verouderde jaartotalen stoppen met doorlopen', () => {
  const read = (code, area, year, month = 0) =>
    counterReading(data, pick(code), area, history(data, pick(code), area), Date.UTC(year, month, 1));
  assert.equal(read('births', 'NLD', 2026).value, '0');
  assert.equal(read('births', 'NLD', 2026, 6).type, 'estimate');
  assert.equal(read('births', 'NLD', 2100).type, 'source-estimate');
  assert.equal(read('population', 'NLD', 2026, 6).type, 'estimate');
  assert.equal(read('population', 'NLD', 2027).type, 'source');
  assert.deepEqual(read('population', 'NLD', 2027), read('population', 'NLD', 2028));
  assert.equal(read('age65', 'NLD', 2026, 6).type, 'source-estimate');
  assert.equal(read('co2', 'NLD', 2026, 6).unit, 'ton CO₂');
  assert.equal(read('co2', 'NLD', 2100).unit, 'Mt CO₂');
  assert.equal(read('traffic', 'WLD', 2026, 6).base, 2019);
  assert.notEqual(read('traffic', 'WLD', 2028).type, 'estimate');
  assert.equal(read('immigration', 'WLD', 2026).type, 'missing');
  assert.equal(read('undernourishment', 'EUU', 2026).type, 'bounded');
  assert.equal(read('solar', 'NLD', 2026).type, 'missing');
  assert.equal(formatNumber(8215424893), '8.215.424.893');
  assert.equal(formatNumber(3.4, 1), '3,4');
});

test('wereldgeboorten en sterfte veranderen zichtbaar binnen één seconde, met een vast bronjaar', () => {
  const start = Date.UTC(2026, 0, 1);
  const end = Date.UTC(2027, 0, 1);
  const time = Date.UTC(2026, 10, 20, 12);
  for (const code of ['births', 'deaths']) {
    const indicator = pick(code);
    const points = history(data, indicator, 'WLD');
    const baseline = points.at(-1);
    const before = counterReading(data, indicator, 'WLD', points, time);
    const after = counterReading(data, indicator, 'WLD', points, time + 60000);
    const expected = Math.trunc(baseline.value * (time - start) / (end - start));
    assert.equal(before.value, formatNumber(expected));
    assert.equal(before.base, baseline.year);
    assert.ok(Number(after.value.replaceAll('.', '')) > expected);
    const second = counterReading(data, indicator, 'WLD', points, time + 1000);
    assert.ok(Number(second.value.replaceAll('.', '')) > expected, 'verandert binnen één seconde');
  }
  const year = utcYear(Date.UTC(2026, 6, 1));
  const net = annualReading('NLD', {year: 2024, value: -8760}, year);
  assert.equal(net.perHour, -1);
  assert.match(net.value, /-4\.344/);
  assert.equal(estimateDescription(net), 'Modeltempo −1 per uur');
  assert.equal(estimateDescription({perHour: 7200, unit: 'ton'}), 'Modeltempo +2 ton per seconde');
  assert.equal(annualReading('NLD', {year: 2025, value: -8760}, utcYear(end)).value, '0');
});

test('huidige stand volgt twee opeenvolgende medio-jaarstanden en verloopt na anderhalf jaar', () => {
  for (const area of ['NLD', 'EUU', 'WLD']) {
    const points = history(data, pick('population'), area);
    const [previous, latest] = points.slice(-2);
    const reference = Date.UTC(latest.year, 6, 1);
    const elapsed = 60 * 24 * 3600000;
    const span = reference - Date.UTC(previous.year, 6, 1);
    const expected = latest.value + (latest.value - previous.value) * elapsed / span;
    const reading = currentPopulationReading(points, reference + elapsed);
    assert.equal(reading.value, formatNumber(Math.trunc(expected)));
    assert.equal(reading.base, latest.year);
    assert.equal(reading.previous, previous.year);
    assert.equal(currentPopulationReading(points, reference - 1), null);
    const cutoff = Date.UTC(latest.year + 2, 0, 1);
    assert.ok(currentPopulationReading(points, cutoff - 1));
    assert.equal(currentPopulationReading(points, cutoff), null);
    assert.equal(currentPopulationReading([latest], reference), null);
    assert.equal(currentPopulationReading([{...previous, year: previous.year - 1}, latest], reference), null);
  }
});

test('zonne-energie volgt uit vermogen × duur en heeft geen historische metingen', () => {
  const parameters = snapshot.series.solar.parameters;
  assert.equal(pick('solar').views.absolute.unit, 'PJ');
  const power = 1361 * Math.PI * 6371000 ** 2;
  near(solarEstimate(parameters, 1000), power / 1e15);
  const time = Date.UTC(2026, 0, 1, 0, 1, 0);
  const first = counterReading(data, pick('solar'), 'WLD', [], time);
  const second = counterReading(data, pick('solar'), 'WLD', [], time + 60000);
  assert.equal(first.type, 'estimate');
  assert.ok(Number(second.value.replaceAll('.', '')) > Number(first.value.replaceAll('.', '')));
  assert.deepEqual(history(data, pick('solar'), 'WLD'), []);
});

test('grafieken gebruiken kalenderjaren inclusief gaten, en staven beginnen bij nul', () => {
  const points = [{year: 2000, value: 12}, {year: 2010, value: 14}, {year: 2012, value: 18}];
  assert.deepEqual(recentHistory(points, 5), points.slice(1));
  assert.equal(recentHistory(points, 0), points);
  assert.deepEqual(recentHistory([], 5), []);
  assert.equal(plotDomain(points, true).min, 0);
  assert.ok(plotDomain(points, false).min > 0);
  assert.ok(plotDomain(points, false).max >= 18);
  assert.ok(plotDomain([{year: 2000, value: 0}], false).max > 0);
  assert.equal(formatAxis(8000000000, 250000000), '8 mld');
  assert.equal(showValue(pick('population').views.absolute, raw('population', 'WLD', 2025)),
    formatNumber(raw('population', 'WLD', 2025)));
});

test('alle opdrachten hebben een unieke code, inhoudelijke feedback en werkende antwoordcontrole', () => {
  const groups = buildQuestions(data);
  const tasks = Object.values(groups).flat();
  assert.ok(tasks.length >= 25);
  assert.ok(groups.vmbo.length >= 10 && groups.advanced.length >= 10);
  assert.equal(new Set(tasks.map(task => task.id)).size, tasks.length);
  for (const task of tasks) {
    assert.ok(task.prompt && task.hint && task.explanation && pick(task.indicator));
    assert.equal(checkAnswer(task, ''), 'empty');
    if ('solution' in task) {
      assert.equal(checkAnswer(task, formatNumber(task.solution, task.digits)), 'correct');
      assert.equal(checkAnswer(task, String(task.solution + 1)), 'incorrect');
      assert.equal(checkAnswer(task, 'veel'), 'invalid');
    } else {
      assert.equal(checkAnswer(task, task.correct), 'correct');
      assert.equal(new Set([task.correct, ...task.distractors]).size, 3);
      for (const other of task.distractors) assert.equal(checkAnswer(task, other), 'incorrect');
    }
  }
  const keyed = Object.fromEntries(tasks.map(task => [task.id, task]));
  assert.equal(keyed['renewable-calc'].solution, 200 / 800 * 100);
  assert.equal(keyed['net-migration'].solution, raw('immigration', 'NLD', 2024) - raw('emigration', 'NLD', 2024));
  const displayedTonnes = area => Math.round(raw('co2-per', area, 2024) * 10);
  const gap = (displayedTonnes('NLD') - displayedTonnes('EUU')) / 10;
  assert.equal(keyed['co2-compare'].solution, gap);
  assert.equal(checkAnswer(keyed['co2-compare'], String(gap)), 'correct');
});

test('het fictieve model volgt de jaarbalans en het Bevolkingslab-doel bestaat', () => {
  assert.deepEqual(populationBalance(10000, 110, 90, 120, 80), {end: 10060, natural: 20, migration: 40});
  assert.deepEqual(populationBalance(20, 0, 10, 0, 10), {end: 0, natural: -10, migration: -10});
  assert.equal(populationBalance(0, 0, 1, 0, 0), null);
  assert.equal(populationBalance(1.5, 0, 0, 0, 0), null);
  const target = new URL(bevolkingslabHref, lab);
  assert.ok(existsSync(target));
  assert.match(readFileSync(target, 'utf8'), /aria-selected="true" aria-controls="free"/);
});
