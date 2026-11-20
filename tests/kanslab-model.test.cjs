// Gebruik: node --test tests/kanslab-model.test.cjs
'use strict';

const assert = require('node:assert/strict');
const {test} = require('node:test');
const M = require('../site/wiskunde/kanslab/model.js');
const B = require('../site/wiskunde/kanslab/beeld.js');
const Q = require('../site/wiskunde/kanslab/vragen.js');

const approx = (a, b) => assert.ok(Math.abs(a - b) < 1e-12, `${a} verschilt van ${b}`);
const percent = value => Math.round(10000 * value) / 100;
const choice = question => question.options[question.answer];
const fixed = values => {
  let i = 0;
  return () => {
    assert.ok(i < values.length, 'Onverwachte extra toevalstrekking');
    return values[i++];
  };
};

test('Muntkansen, inclusief de grenzen 0% en 100%', () => {
  for (let p = 0; p <= 100; p += 5) {
    const result = M.theorie('coin', {p});
    approx(result[0], (100 - p) / 100);
    approx(result[1], p / 100);
    approx(M.som(result), 1);
  }
  assert.equal(M.frequentie(0, 0), 0);
});

function diceCounts(k) {
  const counts = Array(5 * k + 1).fill(0);
  for (let i = 0; i < 6 ** k; i++) {
    const dice = i.toString(6).padStart(k, '0').split('').map(Number);
    counts[M.som(dice)]++;
  }
  return counts;
}

test('Alle kansen voor één, twee en drie dobbelstenen, via uitputtende enumeratie', () => {
  for (const k of [1, 2, 3]) {
    assert.deepEqual(M.theorie('dice', {k}), diceCounts(k).map(value => value / 6 ** k));
    approx(M.som(M.theorie('dice', {k})), 1);
  }
  assert.equal(M.ogenverdeling(2)[0], 1);
  assert.equal(M.ogenverdeling(2)[5], 6);
});

test('Alle Galtonkansen van 5 tot 12 rijen, inclusief grensgevallen en asymmetrie', () => {
  for (let rows = 5; rows <= 12; rows++) {
    for (let p = 0; p <= 100; p += 5) {
      const enumerated = Array(rows + 1).fill(0);
      for (let mask = 0; mask < 2 ** rows; mask++) {
        let rights = 0, probability = 1;
        for (let row = 0; row < rows; row++) {
          const right = Number(Boolean(mask & (1 << row)));
          probability *= (right ? p : 100 - p) / 100;
          rights += right;
        }
        enumerated[rights] += probability;
      }
      M.theorie('galton', {p, rows}).forEach((value, index) => approx(value, enumerated[index]));
      approx(M.som(enumerated), 1);
    }
  }
});

test('Vaste trekkingen leveren exacte worpen, ogen, routes en tellers op', () => {
  const coin = M.simulate('coin', {n: 4, p: 25}, fixed([.24, .25, .9, .01]));
  assert.deepEqual(coin.counts, [2, 2]);
  assert.deepEqual(coin.trace, [1, .5, 1 / 3, .5]);
  const dice = M.simulate('dice', {n: 2, k: 3}, fixed([0, .17, .99, .55, .7, .6]));
  assert.deepEqual(dice.laatste, {ogen: [4, 5, 4], index: 10});
  assert.equal(dice.counts[9 - 3], 1);
  assert.equal(dice.counts[13 - 3], 1);
  const galton = M.simulate('galton', {n: 1, rows: 5, p: 50}, fixed([.7, .1, .2, .8, .2]));
  assert.deepEqual(galton.laatste, {rechts: [0, 1, 1, 0, 1], index: 3});
  assert.deepEqual(galton.counts, [0, 0, 0, 1, 0, 0]);
  for (const p of [0, 100]) {
    const random = M.toevalMetZaad(42);
    assert.equal(M.simulate('coin', {n: 10, p}, random).counts[p / 100], 10);
    assert.equal(M.simulate('galton', {n: 10, rows: 12, p}, random).counts[p / 100 * 12], 10);
  }
});

test('Balletjes passeren de bijbehorende pinnen en landen in het geboekte vak', () => {
  const choices = [0, 1, 1, 0, 1];
  assert.deepEqual(M.route(choices).map(point => point.vak), [0, 0, 1, 2, 2, 3]);
  const s = {rows: 5};
  const result = {rechts: choices, index: 3};
  const points = Array.from({length: 8}, (_, i) => B.galtonPositie(s, result, i / 7).point);
  assert.deepEqual(points.map(point => point[0]), [224, 224, 209, 224, 239, 224, 239, 239]);
  assert.ok(points.every((point, i) => i === 0 || point[1] > points[i - 1][1]));
});

test('Pauze bevriest de route, Verder boekt dezelfde uitkomst precies één keer', () => {
  for (const [exp, s, draws] of [
    ['coin', {p: 50}, [.2]], ['dice', {k: 2}, [.2, .6]], ['galton', {rows: 5, p: 50}, [.1, .9, .3, .7, .9]]
  ]) {
    const proef = M.maakProef(exp, {...s, n: 1}, fixed(draws));
    M.stap(proef, 100);
    const shown = proef.onderweg;
    assert.ok(shown);
    assert.equal(proef.gedaan, 0);
    M.statusKnop(proef, 'pauze');
    M.stap(proef, 6000);
    assert.equal(proef.verstreken, 100);
    assert.equal(proef.onderweg, shown);
    M.statusKnop(proef, 'verder');
    M.stap(proef, M.duur(proef));
    M.stap(proef, M.duur(proef));
    assert.equal(proef.laatste, shown);
    assert.equal(proef.counts[shown.index], 1);
    assert.equal(proef.status, 'klaar');
  }
});

test('Animatie, gemengde modus en snelle modus leveren dezelfde deterministische reeks op', () => {
  for (const [exp, s] of [['coin', {p: 0}], ['dice', {k: 3}], ['galton', {p: 65, rows: 12}]]) {
    const settings = {...s, n: 10000};
    const animate = M.maakProef(exp, settings, M.toevalMetZaad(85));
    M.stap(animate, 10);
    const start = performance.now();
    while (animate.status !== 'klaar') M.stap(animate, M.duur(animate), {snelheid: 2});
    const snel = M.simulate(exp, settings, M.toevalMetZaad(85));
    assert.ok(performance.now() - start < 1000, 'Modelberekening van 10.000 proeven duurt te lang');
    for (const key of ['counts', 'trace', 'gedaan', 'laatste']) assert.deepEqual(animate[key], snel[key]);
    assert.equal(M.som(snel.counts), settings.n);
    const mixed = M.maakProef(exp, settings, M.toevalMetZaad(85));
    M.stap(mixed, 10);
    while (mixed.status !== 'klaar') M.stap(mixed, 0, {direct: true});
    assert.deepEqual(mixed.counts, snel.counts);
    assert.deepEqual(mixed.trace, snel.trace);
  }
});

const independentAnswers = {
  coin: [
    (p) => 100 - p.p,
    (p) => percent(p.count / p.total),
    (p) => p.count > p.total / 2 ? 'Kop kwam vaker voor dan munt.' : 'Munt kwam vaker voor dan kop.',
    (p) => p.p > 50 ? 'Vaker kop dan munt' : 'Vaker munt dan kop',
    () => 'Bij een grote proef',
    () => 'De kans blijft 50%.',
    (p) => p.large * p.p / 100,
    (p) => p.high ? percent(p.p * (100 - p.p) / 5000) : 4,
    () => 'De gemeten frequentie kan door toeval afwijken.',
    (_, q) => q.before.data.counts[1] === 50 ? 'Precies op de theoretische kans'
      : q.before.data.counts[1] > 50 ? 'Boven de theoretische kans' : 'Onder de theoretische kans'
  ],
  dice: [
    () => 16.67,
    (p) => 6 - Math.abs(p.sum - 7),
    (p) => percent(p.count / p.total),
    () => 'Som 7',
    (p, q) => percent(q.before.data.counts[p.sum - 2] / p.total),
    () => 'Sommen kunnen verschillende aantallen combinaties hebben.',
    (p) => p.high ? percent(diceCounts(3)[p.sum - 1] / 216) : percent((6 - Math.abs(p.sum - 7)) / 36),
    () => 'Bij een kleine proef',
    () => 5,
    (p) => p.high ? percent(diceCounts(2).slice(0, p.eye + 1).reduce((a, b) => a + b) / 36) : percent(p.eye / 6)
  ],
  galton: [
    (p) => p.route.filter(Boolean).length,
    (p) => 100 - p.p,
    (p) => percent(p.count / p.total),
    (p) => p.p > 50 ? 'Rechts van het midden' : 'Links van het midden',
    (p, q) => percent(q.before.data.counts[Math.floor(p.rows / 2)] / p.total),
    () => 'Bij een grote proef',
    (p) => p.high ? percent(1 / 2 ** p.rows) : p.rows,
    (p) => p.high ? p.rows * (p.rows - 1) / 2 : p.rows,
    () => 'Nee, want er leiden meer routes naar de middelste vakken.',
    (p) => p.high ? percent(p.rows * (p.rows - 1) / 2 ** (p.rows + 1)) : 'Meer naar rechts'
  ]
};

for (const [exp, oracle] of Object.entries(independentAnswers)) {
  test(`10 vraagtypen ${exp} op beide niveaus met 40 zaden per niveau`, () => {
    for (const level of ['vmbo', 'havo']) {
      for (let seed = 1; seed <= 40; seed++) {
        const questions = Q.maakRonde(exp, level, seed * 34567891);
        assert.equal(new Set(questions.map(q => q.id)).size, 10);
        questions.forEach((q, i) => {
          const expected = oracle[i](q.parameters, q);
          assert.equal(q.options ? choice(q) : q.answer, expected, q.id + ' ' + q.text);
          assert.ok(q.text && q.hint && q.uitleg);
          if (q.options) {
            assert.equal(new Set(q.options).size, q.options.length);
            assert.equal(Q.controleer(q, (q.answer + 1) % q.options.length).status, 'fout');
          } else assert.equal(Q.controleer(q, q.answer + 1).status, 'fout');
          assert.deepEqual(Q.controleer(q, ' ' + String(q.answer).replace('.', ',') + (q.eenheid || '') + ' '),
            {status: 'goed', uitleg: q.uitleg});
          assert.equal(Q.controleer(q, '').status, 'leeg');
          if (q.after) assert.equal(q.before, null);
          if (q.before?.data) assert.equal(M.som(q.before.data.counts), q.before.data.gedaan);
        });
      }
    }
  });
}

test('Antwoordcontrole aanvaardt getalnotatie en adaptieve hulp volgt 2/3/fout', () => {
  const q = {answer: 12.5, eenheid: '%', uitleg: 'Uitleg'};
  for (const value of [' 12,50 %', '12.50', '12,5']) assert.equal(Q.controleer(q, value).status, 'goed');
  for (const value of ['12,5% rommel', 'Infinity', '12.5.1']) assert.equal(Q.controleer(q, value).status, 'leeg');
  const aantal = {answer: 2000, uitleg: 'Uitleg'};
  for (const value of ['2.000', '2.000,00', '2 000', '2000']) assert.equal(Q.controleer(aantal, value).status, 'goed');
  assert.notEqual(Q.controleer(aantal, '2000%').status, 'goed');
  assert.deepEqual(Q.pasHulpAan(0, 1, true), {hulp: 1, reeks: 0});
  assert.deepEqual(Q.pasHulpAan(1, 2, true), {hulp: 2, reeks: 0});
  assert.deepEqual(Q.pasHulpAan(2, 4, false), {hulp: 1, reeks: 0});
  assert.equal(Q.grens, 8);
});
