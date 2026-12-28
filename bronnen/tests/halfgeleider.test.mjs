import test from 'node:test';
import assert from 'node:assert/strict';
import { Kristal, Junctie, BINDINGEN, KOL, RIJ, IONEN, ontbloot, doorlaat, bandrand, warmteparen } from '../../site/gedeeld/halfgeleider.js';

const loop = (s, sec, kijk = () => {}) => { for (let i = 0; i < sec * 40; i++) { s.stap(.025); kijk(s); } return s; };

test('kristal: elk atoom heeft vier bindingen', () => {
  for (let k = 0; k < KOL; k++) for (let r = 0; r < RIJ; r++) assert.equal(BINDINGEN.filter(b => b.a.some(p => p[0] === k && p[1] === r)).length, 4);
});
test('kristal: de netto lading is altijd 0, ook met spanning en bij verwarmen', () => {
  for (const dop of ['geen', 'n', 'p']) for (const U of [0, 2]) for (const T of [100, 300, 450]) {
    const s = new Kristal({ dop, U, T, aantal: 4 }); loop(s, 25, q => assert.equal(q.lading, 0, `${dop} ${U} ${T} t=${q.t}`));
  }
});
test('kristal: doteren geeft per vreemd atoom één drager; koud en zuiver geeft niets', () => {
  assert.deepEqual(loop(new Kristal({ dop: 'geen', T: 100 }), 8).dragers, { elektronen: 0, gaten: 0 });
  assert.deepEqual(loop(new Kristal({ dop: 'n', aantal: 4, T: 100 }), 8).dragers, { elektronen: 4, gaten: 0 });
  assert.deepEqual(loop(new Kristal({ dop: 'p', aantal: 4, T: 100 }), 8).dragers, { elektronen: 0, gaten: 4 });
});
test('kristal: warmte geeft steeds evenveel elektronen als gaten', () => {
  const s = loop(new Kristal({ dop: 'geen', T: 450 }), 12); assert.equal(s.dragers.elektronen, s.dragers.gaten); assert.ok(s.dragers.elektronen >= 3 && s.dragers.elektronen <= warmteparen(450));
});
test('kristal: alleen met spanning en dragers loopt er stroom door de draad', () => {
  const d = o => loop(new Kristal({ T: 100, aantal: 4, ...o }), 25).draadDoel;
  assert.equal(d({ dop: 'n', U: 0 }), 0); assert.equal(d({ dop: 'geen', U: 2 }), 0);
  const n = d({ dop: 'n', U: 2 }), p = d({ dop: 'p', U: 2 }); assert.ok(n > 3, 'n ' + n); assert.ok(p > 1, 'p ' + p);
});
test('pn: de grenslaag ontstaat door oversteken en stopt vanzelf; de ladingen blijven gelijk', () => {
  const s = new Junctie({ klaar: false }); assert.equal(s.N, 0);
  loop(s, 20, q => { assert.equal(q.lading.n, q.N); assert.equal(q.lading.p + q.N, 0); });
  assert.equal(s.N, 8); assert.equal(s.recombinaties, 8); assert.ok(s.gevormd); assert.equal(s.draadDoel, 0);
  loop(s, 5); assert.equal(s.recombinaties, 8);
});
test('pn: losse stukken wisselen niets uit', () => { const s = loop(new Junctie({ los: true }), 5); assert.equal(s.N, 0); assert.equal(s.recombinaties, 0); });
test('pn: sper maakt de grenslaag breder en geeft daarna geen stroom', () => {
  const s = new Junctie({}); s.zet({ U: -4 }); loop(s, 6); assert.equal(s.N, ontbloot(-4)); assert.ok(s.N > 15); const d = s.draadDoel; loop(s, 6, q => assert.equal(q.lading.n, q.N)); assert.equal(s.draadDoel, d); assert.ok(d < 0);
});
test('pn: doorlaat maakt de grenslaag smal en geeft blijvend stroom, een elektron per recombinatie', () => {
  const s = new Junctie({ soort: 'led' }); s.zet({ U: .75 }); loop(s, 4); assert.ok(s.N < 4); const d = s.draadDoel, r = s.recombinaties; loop(s, 10, q => assert.equal(q.lading.n, q.N));
  assert.equal(s.draadDoel - d, s.recombinaties - r); assert.ok(s.draadDoel - d > 15); assert.ok(s.foton.length > 0);
  s.zet({ U: .3 }); loop(s, 3); const e = s.draadDoel; loop(s, 6); assert.ok(s.draadDoel - e <= 1, 'bij 0,3 V bijna niets');
});
test('zonnecel: licht geeft stroom de andere kant op, zonder licht niet', () => {
  const s = new Junctie({ soort: 'zonnecel', licht: 1 }); loop(s, 20, q => { assert.ok(q.e.length > 0 && q.h.length > 0); assert.equal(q.e.length, IONEN - q.N); }); assert.ok(s.draadDoel < -5, s.draadDoel);
  const n = new Junctie({ soort: 'zonnecel', licht: 0 }); loop(n, 10); assert.equal(n.draadDoel, 0);
});
test('modelfuncties: drempel, stroom en banden', () => {
  assert.equal(ontbloot(0), 8); assert.ok(ontbloot(-5) > ontbloot(-1)); assert.equal(doorlaat(-3), 0); assert.ok(doorlaat(.7) > 100 * doorlaat(.4));
  assert.equal(bandrand(0, .1, .7), .7); assert.equal(bandrand(1, .1, .7), 0); assert.ok(Math.abs(bandrand(.5, .1, .7) - .35) < 1e-9);
});
test('deeltjes blijven in hun eigen gebied', () => {
  const s = new Junctie({}); loop(s, 4); for (const U of [-5, .5, 0]) { s.zet({ U }); loop(s, 4); const [a, b] = s.gebied('n'); s.e.forEach(e => assert.ok(e.x > a - .02 && e.x < b + .02)); }
});
