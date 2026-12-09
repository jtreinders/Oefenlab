import {createHash} from 'node:crypto';
import {v226Variants} from '../../../site/wiskunde/rekenlab/skills.mjs';
import {check} from '../../../site/wiskunde/rekenlab/check.mjs';
import test from 'node:test';
import assert from 'node:assert/strict';
import {generate} from '../../../site/wiskunde/rekenlab/generators.mjs';
import {newLearner, skillState} from '../../../site/wiskunde/rekenlab/adaptive.mjs';
import {Practice} from '../../../site/wiskunde/rekenlab/session.mjs';
import {recover} from '../../../site/wiskunde/rekenlab/recovery.mjs';

test('Herlaad een herhaalreeks met inhoudsbewijs uit een lange tabel', () => {
  const skillId = 'rk.b.014';
  const learner = newLearner();
  const state = skillState(learner, skillId);
  Object.assign(state, {mastered: true, masteredAt: 0, lastPractice: 0});
  learner.firstMastery[skillId] = {skillId, at: 0, eventId: 'eerste-beheersing'};
  const now = 8 * 86400000;
  const practice = new Practice(learner);
  practice.start({skillIds: [skillId], sessionId: 'herhaling-tabel', now});
  const question = generate(practice.session.pending);
  assert.ok(question.features.contentKey.length > 200);
  practice.submit(question.questionId, question.answer.oplossingen[0], now);
  const review = structuredClone(state.review);
  assert.deepEqual(review.contents, [question.features.contentKey]);
  const restored = recover(JSON.parse(JSON.stringify(practice.snapshot())));
  assert.equal(restored.warning, null);
  assert.deepEqual(restored.practice.learner.skills[skillId].review, review);
});

test('2.26.0 behoudt de oorspronkelijke opgaven van alle actieve vaardigheden', () => {
  const hash = createHash('sha256');
  for (const [skillId, variants] of Object.entries(v226Variants)) {
    for (const variant of variants) for (const tier of [1, 2, 3, 4, 5]) {
      for (const seed of [0, 41, 123456789]) {
        hash.update(JSON.stringify(generate({skillId, variant, tier, seed, generatorVersion: '2.26.0'})) + '\n');
      }
    }
  }
  assert.equal(hash.digest('hex'), '14899402a66614137afd7880ba3c37979cfa6054467f9ca94142b4855512a6b2');
});

test('Machten met negatief grondtal vragen om de pariteit van de exponent', () => {
  const tekens = new Set();
  for (let seed = 0; seed < 32; seed++) {
    const q = generate({skillId: 'rk.g.047', tier: 4, variant: 'waarde', seed});
    const match = /\((-\d+)\)\^\((\d+)\)/.exec(q.prompt);
    if (!match) continue;
    const [, grondtal, exponent] = match;
    const waarde = Array.from({length: Number(exponent)}, () => Number(grondtal)).reduce((a, b) => a * b, 1);
    tekens.add(Math.sign(waarde));
    assert.equal(check(q, {antwoord: waarde}).correct, true);
    assert.equal(check(q, {antwoord: -waarde}).correct, false);
  }
  assert.deepEqual(tekens, new Set([-1, 1]));
});

test('Een breuk met het wiskundige minteken houdt de gevraagde breuknotatie', () => {
  const question = {rules: {}, answer: {kind: 'fraction', value: '-1/2', simplified: true}};
  assert.equal(check(question, '−1/2').correct, true);
  assert.equal(check(question, '−2/4').correct, false);
  const metNoemer = {...question, answer: {kind: 'fraction', value: '-1/2', denominator: 4}};
  assert.equal(check(metNoemer, '−2/4').correct, true);
  assert.equal(check(metNoemer, '−1/2').correct, false);
});

test('Op de hoogste tier volgt een oppervlakte- of inhoudsfactor uit overeenkomstige lengtes', () => {
  for (const [variant, macht] of [['oppervlakte', 2], ['inhoud', 3]]) {
    const richtingen = new Set();
    for (let seed = 0; seed < 24; seed++) {
      const q = generate({skillId: 'rk.v.021', variant, tier: 5, seed});
      const [, oud, nieuw, maat] = q.prompt.match(/origineel (\d+) cm en in de kopie (\d+) cm\. De oorspronkelijke \w+ is (\d+)/).map(Number);
      assert.equal(check(q, {factor: `${nieuw ** macht}/${oud ** macht}`, maat: `${maat * nieuw ** macht}/${oud ** macht}`}).correct, true);
      assert.equal(check(q, {factor: `${nieuw}/${oud}`, maat: `${maat * nieuw ** macht}/${oud ** macht}`}).correct, false);
      richtingen.add(Math.sign(nieuw - oud));
    }
    assert.deepEqual(richtingen, new Set([-1, 1]));
  }
});

test('De eerste hint bij wisselen naar vreemde valuta noemt de kosten vóór de omrekening', () => {
  const q = generate({skillId: 'rk.v.026', variant: 'vaste-kosten', tier: 1, seed: 8});
  const getallen = q.prompt.match(/\d+,\d+/g).map(s => Number(s.replace(',', '')));
  const [koersCent, budgetCent, kostenCent] = getallen;
  assert.match(q.answer.hints[0], /voordat de rest wordt gewisseld/);
  assert.equal(check(q, {bedrag: `${(budgetCent - kostenCent) * koersCent}/10000`}).correct, true);
  assert.equal(check(q, {bedrag: `${budgetCent * koersCent - kostenCent * 100}/10000`}).correct, false);
});

test('Pythagoras rondt pas af nadat alle lengtes in centimeters staan', () => {
  for (const tier of [4, 5]) for (const variant of ['schuine-zijde', 'rechthoekszijde']) {
    for (let seed = 0; seed < 24; seed++) {
      const q = generate({skillId: 'rk.m.037', tier, variant, seed});
      const lengtes = [...q.prompt.matchAll(/(\d+) (mm|cm)/g)].map(([, n, eenheid]) => Number(n) / (eenheid === 'mm' ? 10 : 1));
      const [a, b] = lengtes;
      assert.equal(lengtes.length, 2);
      const waarde = (variant === 'schuine-zijde' ? Math.hypot(a, b) : Math.sqrt((a + b) * (a - b))).toFixed(1);
      assert.equal(check(q, {waarde}).correct, true, q.prompt);
    }
  }
});

test('Goniometrie laat bij een gegeven teller ook de noemer berekenen', () => {
  const delen = new Set();
  for (let seed = 0; seed < 64; seed++) {
    const q = generate({skillId: 'rk.m.038', tier: 5, variant: 'zijde', seed});
    const [, graden, bekend, maat, onbekend] = q.prompt.match(/(\d+)°\. De (\w+) zijde bij A is (\d+) cm\. Bereken de (\w+) zijde/);
    const hoek = Number(graden) * Math.PI / 180;
    const zijden = {schuine: 1, aanliggende: Math.cos(hoek), overstaande: Math.sin(hoek)};
    const waarde = (Number(maat) * zijden[onbekend] / zijden[bekend]).toFixed(1);
    assert.equal(check(q, {waarde}).correct, true, q.prompt);
    if (q.answer.explanation.includes('÷')) delen.add(onbekend);
  }
  assert.deepEqual(delen, new Set(['schuine', 'aanliggende']));
});

test('Een schuin geconstrueerde zijde heeft de juiste afstand, loodlijn en richting', () => {
  for (const tier of [4, 5]) for (let seed = 0; seed < 24; seed++) {
    const q = generate({skillId: 'rk.m.042', tier, variant: 'loodrecht-construeren', seed});
    const [a, b] = q.data.meetbeeld.punten.map(p => p.positie);
    const [, afstand, richting] = q.prompt.match(/BC is (\d+) eenheden lang en C ligt (boven|onder)/);
    const antwoorden = [];
    for (let dx = -afstand; dx <= afstand; dx++) for (let dy = -afstand; dy <= afstand; dy++) {
      if (dx ** 2 + dy ** 2 !== Number(afstand) ** 2 || (b[0] - a[0]) * dx + (b[1] - a[1]) * dy !== 0) continue;
      if ((richting === 'boven' && dy > 0) || (richting === 'onder' && dy < 0)) antwoorden.push({x: b[0] + dx, y: b[1] + dy});
    }
    assert.equal(antwoorden.length, 1);
    assert.equal(check(q, antwoorden[0]).correct, true, q.prompt);
  }
});
