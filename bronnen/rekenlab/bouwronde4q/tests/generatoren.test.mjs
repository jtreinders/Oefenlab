import {test} from 'node:test';
import assert from 'node:assert/strict';
import {statisticsExample, statisticsPolicies, statisticsRows} from '../index.mjs';
import {barValue, serializeStatisticsAnswer, statisticsDraft} from '../invoer.mjs';
import {check} from '../../../../site/wiskunde/rekenlab/check.mjs';
import {mastery} from '../../../../site/wiskunde/rekenlab/adaptive.mjs';
import {rememberSignals, signalEvidence} from '../../../../site/wiskunde/rekenlab/evidence.mjs';
import {beginReview, recordReview, reviewDefaults} from '../../../../site/wiskunde/rekenlab/review.mjs';
import {defaults} from '../../../../site/wiskunde/rekenlab/skills.mjs';
import {solutionFor} from './orakel.mjs';

const seeds = [0, 123, 500, 37912, 2938185, 0x80000000, 0xabcdefff, 0xffffffff];
function question(id, tier, variant, seed) {
  return {
    ...statisticsExample(id, tier, variant, seed), skillId: id, tier, variant,
    questionId: `${id}:${tier}:${variant}:${seed}`, generatorVersion: '2.12.0',
    rules: {geometricTolerance: 0.12},
  };
}

function completed(q) {
  const solution = solutionFor[q.skillId](q, q.tier, q.variant);
  assert.deepEqual(Object.keys(solution).sort(), q.data.fields.map(field => field.id).sort());
  const draft = statisticsDraft(q.questionId, q.data);
  for (const [id, value] of Object.entries(solution)) {
    const group = Object.hasOwn(draft.bars, id) ? draft.bars : draft.values;
    group[id] = String(value);
  }
  return draft;
}

const answerOf = (q, draft = completed(q)) => serializeStatisticsAnswer(q.data, draft);
const testRows = [
  ['rk.b.003', ['ordenen', 'controleren']],
  ['rk.b.020', ['omrekenen', 'vergelijken']],
  ['rk.b.021', ['lezen', 'maken']],
  ['rk.b.026', ['berekenen', 'redeneren']],
];
assert.deepEqual(statisticsRows.map(row => [row.id, row.variants]), testRows);

for (const [id, variants] of testRows) for (const variant of variants) {
  for (const tier of [1, 2, 3, 4, 5]) test(`${id} tier ${tier} ${variant}: onafhankelijk orakel en velden`, () => {
    const cases = new Set();
    for (const seed of seeds) {
      const q = question(id, tier, variant, seed);
      assert.deepEqual(q, question(id, tier, variant, seed));
      assert.equal(q.answer.hints.length, 3);
      assert.equal(new Set(q.answer.hints).size, 3);
      assert(q.answer.hints.every(hint => hint.length > 0));
      assert(q.data.fields.every(field => !Object.hasOwn(field, 'value') && field.feedback.length > 0));
      assert.equal(q.features.coverageKey, variant);
      assert.equal(q.features.primaryEvidenceEligible, true);
      const draft = completed(q);
      const correct = check(q, answerOf(q, draft));
      assert(correct.correct, correct.feedback);
      assert.deepEqual(Object.values(correct.components), q.data.fields.map(() => true));
      assert.equal(check(q, answerOf(q, statisticsDraft(q.questionId, q.data))).correct, false);
      for (const {id, format} of q.data.fields) {
        const group = format === 'bar' ? draft.bars : draft.values;
        const original = group[id];
        for (const bad of ['', '??', '7;8']) {
          group[id] = bad;
          const checked = check(q, answerOf(q, draft));
          assert.equal(checked.correct, false);
          assert.equal(checked.components[id], false);
          assert.equal(Object.values(checked.components).filter(Boolean).length, q.data.fields.length - 1);
          assert(checked.feedback.length > 0);
        }
        group[id] = original;
      }
      cases.add(q.features.contentKey);
    }
    assert(cases.size >= 4);
  });
}

test('Frequenties: nul, hertelling ondanks gelijk totaal en categorieën uit de juiste lijst', () => {
  const tally = question('rk.b.003', 2, 'ordenen', 123);
  const zero = Object.entries(completed(tally).values).find(([id, value]) => id.startsWith('turf') && value === '0');
  assert(zero);
  const repair = question('rk.b.003', 4, 'controleren', 123);
  const rows = repair.data.visuals.at(-1).rows;
  assert.equal(rows.at(-1)[1], repair.data.visuals[0].items.length);
  const draft = completed(repair);
  for (const [, old, {field}] of rows.slice(0, -1)) draft.values[field] = String(old);
  const result = check(repair, answerOf(repair, draft));
  assert.equal(result.correct, false);
  assert.equal(result.components.totaal, true);
  assert.equal(Object.values(result.components).filter(value => !value).length, 2);
  const discovery = question('rk.b.003', 5, 'ordenen', 123);
  assert(discovery.data.visuals.at(-1).rows.slice(0, -1).every(row => row[0]?.field));
  assert.deepEqual(discovery.data.visuals.slice(0, 2).map(visual => visual.caption), ['Maandag', 'Dinsdag']);
});

test('Beelddiagram: hele of halve tekens tellen geeft een andere uitkomst dan omrekenen', () => {
  const q = question('rk.b.020', 3, 'omrekenen', 123);
  const {hele, halve, werkelijk} = solutionFor[q.skillId](q, 3, 'omrekenen');
  assert.equal(halve, 1);
  assert.notEqual(hele + halve, werkelijk);
  const result = check(q, `${hele};${halve};${hele + halve}`);
  assert.deepEqual(result.components, {hele: true, halve: true, werkelijk: false});
  assert.match(result.feedback, /legenda/);
  const different = question('rk.b.020', 5, 'vergelijken', 123);
  assert.notEqual(...different.data.visuals.map(visual => visual.unit));
});

test('Staafdiagram: een eindgetal vervangt de grafische plaatsing niet', () => {
  const q = question('rk.b.021', 1, 'maken', 123);
  const [id] = Object.keys(completed(q).bars);
  const height = completed(q).bars[id];
  assert.equal(check(q, height).correct, false);
  const draft = statisticsDraft(q.questionId, q.data);
  draft.values[id] = height;
  assert.equal(check(q, answerOf(q, draft)).correct, false);
  draft.bars[id] = height;
  assert.equal(check(q, answerOf(q, draft)).correct, true);
});

test('Staafdiagram: begrensde hoogtes, opgeslagen nul en een weggefilterd concept van een andere vraag', () => {
  assert.equal(barValue('0', 0, 150), 0);
  assert.equal(barValue('150', 0, 150), 150);
  assert.equal(barValue('151', 0, 150), null);
  assert.equal(barValue('-1', 0, 150), null);
  assert.equal(barValue('2,5', 0, 150), null);
  assert.equal(barValue('1e2', 0, 150), null);
  assert.equal(barValue('9007199254740991', 0, Number.MAX_SAFE_INTEGER), Number.MAX_SAFE_INTEGER);
  assert.equal(barValue('9007199254740992', 0, Number.MAX_SAFE_INTEGER), null);
  const q = question('rk.b.021', 2, 'maken', 123);
  const draft = statisticsDraft(q.questionId, q.data);
  draft.bars.staaf1 = '0';
  const stored = JSON.parse(JSON.stringify(draft));
  const restored = statisticsDraft(q.questionId, q.data, stored);
  assert.deepEqual(restored.bars, {staaf1: '0', staaf2: ''});
  assert.deepEqual(check(q, answerOf(q, restored)).components, {staaf1: true, staaf2: false});
  assert.deepEqual(statisticsDraft('nieuwe-vraag', q.data, stored).bars, {staaf1: '', staaf2: ''});
});

test('Staafdiagram: zowel A als B kan bij nul beginnen en een verkeerde aswaarde telt niet', () => {
  const found = new Set();
  for (const seed of seeds) {
    const q = question('rk.b.021', 4, 'lezen', seed);
    const [a, b] = q.data.visuals;
    assert.deepEqual(a.bars, b.bars);
    assert.notEqual(a.min, b.min);
    found.add(a.min > 0 ? 'B' : 'A');
  }
  assert.equal(found.size, 2);
  const q = question('rk.b.021', 5, 'lezen', 123);
  const {bars, ticks, step} = q.data.visuals[0];
  const draft = completed(q);
  draft.values.correctie = String(ticks[bars[0].value / step]);
  assert.deepEqual(check(q, answerOf(q, draft)).components, {correctie: false, hoogte: true});
});

test('Gemiddelde: exact rekenen, nul meetellen en geen fictieve waarneming registreren', () => {
  const q = question('rk.b.026', 3, 'berekenen', 123);
  const draft = completed(q);
  draft.values.gemiddelde = '5,8';
  assert(check(q, answerOf(q, draft)).correct);
  draft.values.gemiddelde = '5,799999999999';
  assert.equal(check(q, answerOf(q, draft)).components.gemiddelde, false);
  draft.values.gemiddelde = '29/5';
  draft.values.aantal = String(q.data.visuals[0].rows.length);
  assert.deepEqual(check(q, answerOf(q, draft)).components, {som: true, aantal: false, gemiddelde: true});
  const q2 = question('rk.b.026', 1, 'redeneren', 123);
  const d2 = completed(q2);
  d2.values.uitleg = 'gemeten';
  assert.deepEqual(check(q2, answerOf(q2, d2)).components, {gemiddelde: true, uitleg: false});
  const q3 = question('rk.b.026', 5, 'redeneren', 123);
  const d3 = completed(q3);
  const [[, leftCount, left], [, rightCount, right]] = q3.data.visuals[0].rows;
  assert.notEqual(leftCount, rightCount);
  d3.values.gemiddelde = `${left + right}/2`;
  assert.equal(check(q3, answerOf(q3, d3)).components.gemiddelde, false);
});

const config = {...defaults, ...reviewDefaults, coveragePolicies: statisticsPolicies};
const now = 2_000_000_000_000;
function stateFor(skillId, tier = 5) {
  return {skillId, tier, evidenceVersion: 2, history: [], lastPractice: now};
}
function attempt(state, q, raw, {at = now, first = true, helped = false, issuedAt = at, reviewId = null} = {}) {
  const correct = check(q, raw).correct;
  const row = {
    tier: q.tier, variant: q.variant, questionId: q.questionId, first, helped, at,
    correct, issuedAt, reviewId, ...q.features,
  };
  // Herpogingen komen in de engine niet in de beheersingshistorie.
  if (first) state.history.push(row);
  rememberSignals(state, row, config);
  return correct;
}

function creditRequiredSignals(state, options) {
  const rules = Object.values(statisticsPolicies[state.skillId].signalPolicy.signals);
  // Hergebruik één uitgifte wanneer een variant verscheidene signalen draagt.
  const routes = new Set(rules.map(({tier, variant}) => `${tier}:${variant}`));
  for (const route of routes) {
    const [tier, variant] = route.split(':');
    for (const seed of [123, 2938185]) {
      const q = question(state.skillId, Number(tier), variant, seed);
      attempt(state, q, answerOf(q), options);
    }
  }
}

test('G2: aflezen, correct eindgetal, hulp, herkansing en dubbele vraag leveren geen constructiebewijs', () => {
  const state = stateFor('rk.b.021', 3);
  const built = question(state.skillId, 3, 'maken', 123);
  for (let i = 1; i <= 12; i++) {
    const read = question(state.skillId, 3, 'lezen', seeds[i % seeds.length]);
    read.questionId += ':' + i;
    attempt(state, read, answerOf(read));
  }
  assert.equal(attempt(state, built, Object.values(completed(built).bars).join(';')), false);
  attempt(state, built, answerOf(built), {helped: true});
  attempt(state, built, answerOf(built), {first: false});
  assert(signalEvidence(state, config, now).missing.includes('construeren'));
  assert.equal(mastery(state, config, now), false);
  attempt(state, built, answerOf(built));
  attempt(state, built, answerOf(built));
  assert.equal(signalEvidence(state, config, now).counts.construeren, 1);
  const built2 = question(state.skillId, 3, 'maken', 2938185);
  attempt(state, built2, answerOf(built2));
  assert(!signalEvidence(state, config, now).missing.includes('construeren'));
});

for (const [id, variants] of testRows) test(`${id}: G2- en G3-beleid is met alle bronroutes haalbaar`, () => {
  const state = stateFor(id);
  for (let i = 0; i < 12; i++) {
    const q = question(id, 5, variants[i % variants.length], seeds[i % seeds.length] + i * 31337);
    attempt(state, q, answerOf(q));
  }
  assert.equal(mastery(state, config, now), id === 'rk.b.020');
  creditRequiredSignals(state);
  assert(signalEvidence(state, config, now).complete);
  assert(mastery(state, config, now));

  state.mastered = true;
  state.masteredAt = now;
  const later = now + 7 * 86400000;
  const review = beginReview(state, later, config);
  const issued = {issuedAt: later, reviewId: review.id};
  for (let i = 0; i < 3; i++) {
    const q = question(id, 5, variants[i % variants.length], seeds[i + 3]);
    const correct = attempt(state, q, answerOf(q), {at: later, ...issued});
    assert.equal(recordReview(state, q, {correct}, false, later, config, issued).status, 'pending');
  }
  creditRequiredSignals(state, {at: later + 1, issuedAt: now, reviewId: review.id});
  assert(!signalEvidence(state, config, later + 1, review.startedAt).complete);
  creditRequiredSignals(state, {at: later + 2, issuedAt: later + 1, reviewId: review.id});
  assert(signalEvidence(state, config, later + 2, review.startedAt).complete);
  const next = question(id, 5, variants[1], seeds[7]);
  const correct = attempt(state, next, answerOf(next), {at: later + 2, ...issued});
  assert.equal(recordReview(state, next, {correct}, false, later + 2, config, issued).status, 'passed');
});
