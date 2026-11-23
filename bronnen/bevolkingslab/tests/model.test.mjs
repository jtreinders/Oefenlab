import { test } from 'node:test';
import assert from 'node:assert/strict';
import { START, END, SCENARIOS, advance, ageBands, emptyPopulation, initialPopulation,
  fertilityProfile, mortality, immigrationProfile, emigrationProfile, settingsFor, simulate
} from '../../../site/aardrijkskunde/bevolkingslab/model.mjs';
import { bandValues, lineChart } from '../../../site/aardrijkskunde/bevolkingslab/charts.mjs';

const zero = { fertility: 0, mortality: 0, immigration: 0, emigration: 0 };
const sum = array => array.flat().reduce((total, value) => total + value, 0);

test('Nulbevolking, nulstromen en ouderen in de open groep', () => {
  const blank = emptyPopulation();
  assert.deepEqual(advance(blank, zero).population, blank);
  const begin = emptyPopulation();
  begin[0][99] = 8;
  begin[0][100] = 20;
  begin[1][4] = 15;
  const after = advance(begin, zero, begin);
  assert.equal(after.population[0][100], 28);
  assert.equal(after.population[1][5], 15);
  assert.deepEqual(after.tracked, after.population);
  assert.equal(sum(after.population), 43);
  assert.deepEqual(after.flows, { births: 0, deaths: 0, immigration: 0, emigration: 0 });
});

test('Geboorten komen van vrouwelijke vruchtbare leeftijden, met een vaste geslachtsverdeling', () => {
  const population = emptyPopulation();
  population[0][30] = 20000;
  population[1][14] = 20000;
  population[1][50] = 20000;
  assert.equal(advance(population, { ...zero, fertility: 6 }).flows.births, 0);
  population[1][30] = 20000;
  const after = advance(population, { ...zero, fertility: 2.1 });
  // Independent normalizing sum of Gaussian weights on ages 15–49.
  const weight = Array.from({ length: 35 }, (_, i) => Math.exp(-((i - 15) ** 2) / 72)).reduce((a,b) => a+b);
  const expected = Math.round(20000 * 2.1 / weight);
  assert.equal(after.flows.births, expected);
  assert.equal(after.population[0][0], Math.round(expected * 0.512));
  assert.equal(sum(after.population.map(sex => [sex[0]])), expected);
});

test('Sterfte varieert naar leeftijd en geslacht en verdubbelt bij 2× tot de kans 1 bereikt', () => {
  const population = emptyPopulation();
  population[0][80] = population[1][80] = 10000;
  population[0][25] = 10000;
  const after = advance(population, { ...zero, mortality: 2 });
  const risk80Male = 0.00012 + 0.000029 * Math.exp(80 / 11);
  assert.ok(Math.abs(after.population[0][81] - (10000 - 20000 * risk80Male)) < 1);
  assert.ok(after.population[1][81] > after.population[0][81]);
  assert.ok(after.population[0][26] > after.population[1][81]);
  assert.equal(mortality(100, 0, 3), 1);
  const oldest = emptyPopulation();
  oldest[0][100] = 100;
  assert.equal(advance(oldest, { ...zero, mortality: 3 }).flows.deaths, 100);
  assert.equal(mortality(60, 1, 2), 2 * mortality(60, 1, 1));
});

test('Instroom heeft een eindleeftijd, uitstroom is begrensd en kan dezelfde instroom nog niet meenemen', () => {
  const empty = emptyPopulation();
  const after = advance(empty, { ...zero, immigration: 6000, emigration: 6000 });
  assert.equal(after.flows.immigration, 6000);
  assert.equal(after.flows.emigration, 0);
  assert.equal(sum(after.population), 6000);
  assert.ok(after.population[0][27] > after.population[1][27]);
  assert.ok(after.population[0][27] > after.population[0][72]);
  empty[0][32] = 2;
  const limited = advance(empty, { ...zero, emigration: 6000 }, empty);
  assert.equal(limited.flows.emigration, 2);
  assert.equal(limited.cohortLoss.emigration, 2);
  assert.equal(sum(limited.population), 0);
});

test('Leeftijdsprofielen zijn genormaliseerd en instellingen worden begrensd', () => {
  for (const profile of [fertilityProfile, immigrationProfile, emigrationProfile])
    assert.ok(Math.abs(sum(profile) - 1) < 1e-12);
  assert.equal(fertilityProfile[30], Math.max(...fertilityProfile));
  assert.equal(immigrationProfile[27], Math.max(...immigrationProfile));
  assert.equal(emigrationProfile[32], Math.max(...emigrationProfile));
  assert.deepEqual(settingsFor({ fertility: -2, mortality: Infinity, immigration: 1e30, emigration: 1.6 }),
    { fertility: 0, mortality: 3, immigration: 6000, emigration: 2 });
  assert.equal(settingsFor({ fertility: NaN }).fertility, 2.1);
});

test('Elk scenario en extreme instellingen sluiten ieder jaar exact en zijn reproduceerbaar', () => {
  for (const scenario of SCENARIOS) {
    const population = initialPopulation(scenario.shape);
    assert.equal(sum(population), 100000);
    for (const config of [scenario.settings, zero, { fertility: 6, mortality: 3, immigration: 6000, emigration: 6000 }]) {
      const series = simulate(population, config, 2, START + 5);
      assert.deepEqual(series, simulate(population, config, 2, START + 5));
      assert.equal(series.at(-1).year, END);
      for (const [i, state] of series.entries()) {
        assert.ok(state.population.flat().every(value => Number.isSafeInteger(value) && value >= 0));
        assert.equal(sum(state.population), state.total);
        assert.equal(sum(state.ages), state.total);
        assert.deepEqual(state.bands, ageBands(state.population));
        assert.equal(sum(state.bands.slice(0, 4)), state.ages[0]);
        assert.equal(sum(state.bands.slice(4, 13)), state.ages[1]);
        assert.equal(sum(state.bands.slice(13)), state.ages[2]);
        assert.ok(Math.abs(sum(state.shares) - (state.total ? 100 : 0)) < 1e-8);
        assert.ok(Math.abs(sum(bandValues(state, 'share')) - sum(state.shares)) < 1e-8);
        assert.deepEqual(bandValues(state, 'count'), state.bands);
        if (!i) continue;
        const earlier = series[i - 1];
        const { births, deaths, immigration, emigration } = state.flows;
        assert.equal(state.total, earlier.total + births - deaths + immigration - emigration);
        assert.equal(state.natural, births - deaths);
        assert.equal(state.netMigration, immigration - emigration);
        assert.ok(emigration <= config.emigration);
        if (state.year > START + 5) {
          assert.equal(sum(state.tracked), sum(earlier.tracked) - state.cohortLoss.deaths - state.cohortLoss.emigration);
        }
        assert.ok(state.tracked.every((sex, n) => sex.every((count, age) => count <= state.population[n][age])));
      }
    }
  }
});

test('Cohort ligt eerst in één balk, dan in twee, en vijf jaar later in de volgende balk', () => {
  const series = simulate(initialPopulation('evenwichtig'), { ...zero, immigration: 6000 }, 2, START + 1);
  assert.equal(sum(series[0].tracked), 0);
  assert.deepEqual(series[1].trackedBands.map((row, i) => sum(row) && i).filter(Boolean), [2]);
  assert.deepEqual(series[2].trackedBands.map((row, i) => sum(row) && i).filter(Boolean), [2, 3]);
  assert.deepEqual(series[6].trackedBands[3], series[1].trackedBands[2]);
});

test('Alle voorbeeldverhalen zijn herkenbaar bij hun vaste beginsituatie', () => {
  const [stable, aging, growth, decline, arriving, leaving] = SCENARIOS.map(scenario =>
    simulate(initialPopulation(scenario.shape), scenario.settings));
  assert.ok(Math.abs(stable.at(-1).total - stable[0].total) < 5000);
  assert.ok(aging.at(-1).shares[2] > aging[0].shares[2] + 10);
  assert.ok(growth.at(-1).total > 160000);
  assert.ok(decline.at(-1).total < 65000);
  assert.ok(arriving[5].ages[1] > stable[5].ages[1]);
  assert.ok(leaving[5].ages[1] < stable[5].ages[1]);
  assert.deepEqual(stable[0].population, arriving[0].population);
});

test('Tijdgrafiek gebruikt gemodelleerde jaren en kan een ontbrekend basisjaar voor stromen tonen', () => {
  const series = simulate(initialPopulation('evenwichtig'), SCENARIOS[0].settings);
  const definition = { read: s => s.flows?.births, color: 'black' };
  const chart = lineChart(series, series[4], [definition], { label: 'Geboorten' });
  assert.match(chart, /aria-label="Geboorten, modeljaar 2029"/);
  assert.equal(chart.match(/points="([^"]+)/)[1].split(' ').length, END - START);
  assert.doesNotMatch(chart, /NaN|Infinity/);
});
