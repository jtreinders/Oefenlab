/* Energiebronnen en opslag: rekenmodel, opgaven, uitleg en beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
const map = '../../site/natuurkunde/energiebronnen/';
const K = await import(map + 'kern.js'), {teken} = await import(map + 'beeld.js'), {WALK} = await import(map + 'uitleg.js');
const bijna = (a, b, d) => assert.ok(Math.abs(a - b) <= d, `${a} is niet ${b}`);
const toeval = s => () => (s = s * 16807 % 2147483647) / 2147483647;

test('accu, brandstof en stuwmeer', () => {
  bijna(K.tijd(12, 3), 4, 1e-9); bijna(K.accuWh(36, 14), 504, 1e-9); bijna(K.verbranding(32, 3), 96, 1e-9);
  bijna(K.meerKWh(2000, 120), 654, 1); bijna(K.meerKWh(21.4, 120), 7, .01); bijna(K.URAAN / 1e6, 82, 1);
});
test('de getallen in de uitleg kloppen', () => {
  bijna(K.DRAGER.benzine.l / K.DRAGER.waterstof.l, 7, .2); bijna(K.DRAGER.benzine.kg / K.DRAGER.lithium.kg, 63, 1); bijna(3.7 * 4.5, 17, .5);
  bijna(9.81 * 100 / 1e6, .001, 1e-4); bijna(10 * K.OPSLAG.waterstof.eta, 3.5, 1e-9); assert.ok(7 * 3.6e6 / (9.81 * 120) / 150 > 100);
});
test('een dag met zonnepanelen: energie klopt en een accu helpt', () => {
  for (const p of [0, 1, 3, 5]) { let v = -1; for (const c of [0, 2, 5, 10, 15]) { const D = K.dag(p, c); assert.ok(D.eigen >= v - 1e-9 && D.eigen <= 1 + 1e-9); v = D.eigen; assert.ok(D.rij.every(r => r.vol >= -1e-9 && r.vol <= c + 1e-9)); } }
  bijna(K.dag(0, 10).eigen, 0, 1e-9); bijna(K.dag(3, 0).tot, 10.5, .2); assert.equal(K.zon(23, 5), 0);
});
test('bronnen: hernieuwbaar raakt niet op en elke keten eindigt goed', () => {
  for (const [id, b] of Object.entries(K.BRON)) { assert.ok(b.keten.every(([, v]) => K.VORM[v]), id); if (b.soort === 'hernieuwbaar') assert.equal(b.op, false); if (b.keten.length > 1) assert.equal(b.keten.at(-1)[0], 'generator'); }
  assert.ok(K.BRON.kolen.co2 > K.BRON.gas.co2 && K.BRON.gas.co2 > 5 * K.BRON.zon.co2);
});
for (const nv of ['vmbo', 'hv']) test(`opgaven ${nv}`, () => {
  const r = toeval(nv === 'hv' ? 11 : 7);
  for (const l of K.levelsVoor(nv)) for (let i = 0; i < 400; i++) {
    const v = K.maakVraag(l.id, nv, r); let B = v.beeld;
    assert.ok(v.prompt && v.samen && v.stappen.length, l.id); assert.doesNotMatch(JSON.stringify(v), /NaN|undefined|Infinity/);
    for (const s of v.stappen) {
      if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed)); assert.ok(s.opties.length > 1 && new Set(s.opties).size === s.opties.length); }
      else { assert.ok(K.kloptStap(s, K.leesGetal(K.komma(s.antwoord))), `${l.id}: ${s.antwoord}`); for (const [x] of s.fouten) assert.ok(!K.kloptStap(s, x)); }
      if (s.toon) B = {...B, ...s.toon};
      if (i < 60) for (const q of [v.beeld, B]) { const T = teken(q); assert.doesNotMatch(T.vast + (T.los ? T.los(1.7) : '') + T.label, /NaN|undefined/); }
    }
  }
});
test('elke uitlegstap heeft een beeld', () => {
  for (const w of WALK) for (const t of [0, .4, 3, 6, 8.8]) { const T = teken(w.b); assert.doesNotMatch(T.vast + (T.los ? T.los(t) : ''), /NaN|undefined/); assert.ok(T.label.length > 20); }
  assert.ok(!K.levelsVoor('vmbo').some(l => l.id === 'meer') && K.levelsVoor('hv').some(l => l.id === 'meer'));
});
test('koelwater: opwarming, zuurstof en grenzen', () => {
  assert.ok(K.opwarming(60) > 3.5 && K.opwarming(60) < 3.7); assert.ok(K.opwarming(120) < K.opwarming(60));
  assert.ok(Math.abs(K.zuurstof(20) - 9.1) < .1); assert.ok(K.zuurstof(28) < K.zuurstof(20));
  assert.equal(K.teWarm(60, 15), true); assert.equal(K.teWarm(400, 15), false); assert.equal(K.teWarm(400, 27.9), true);
  for (const q of [40, 400]) assert.doesNotMatch(teken({scene: 'koelwater', q, T: 22}).vast, /NaN|undefined/);
});
