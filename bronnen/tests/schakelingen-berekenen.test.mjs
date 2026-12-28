import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/natuurkunde/schakelingen-berekenen/kern.js';
const {w, serie, par, Rv, verdeel, routes, routeVan} = K;
const dicht = (a, b, m = 1e-9) => assert.ok(Math.abs(a - b) <= m * Math.max(1, Math.abs(b)), `${a} ≠ ${b}`);
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

test('vervangingsweerstand en verdeling: serie, parallel, gemengd', () => {
  dicht(Rv(serie(w(1, 10), w(2, 20))), 30); dicht(Rv(par(w(1, 20), w(2, 30))), 12);
  const b = serie(w(1, 8), par(w(2, 20), w(3, 30))), D = verdeel(b, 24);
  dicht(D[1].I, 1.2); dicht(D[1].U, 9.6); dicht(D[2].U, 14.4); dicht(D[2].I + D[3].I, 1.2);
  dicht(D[1].P + D[2].P + D[3].P, 24 * 1.2);
});
test('losse draad: in serie stopt alles, parallel blijft de rest werken', () => {
  const s = verdeel(serie(w(1, Infinity), w(2, 20)), 12); assert.equal(s[2].I, 0); assert.equal(s[1].I, 0); assert.equal(s[2].U, 0); assert.equal(s[1].U, 12);
  const p = verdeel(par(w(1, Infinity), w(2, 20)), 12); assert.equal(p[1].I, 0); dicht(p[2].I, .6);
  assert.ok(Array.from({length: 200}, (_, k) => routeVan(routes(par(w(1, Infinity), w(2, 20))), k)).every(r => r.via[0] === 2));
});
test('bolletjes verdelen zich volgens de takstromen', () => {
  const b = par(w(1, 10), serie(w(2, 10), w(3, 20))), R = routes(b), n = {}; dicht(R.reduce((s, r) => s + r.deel, 0), 1);
  for (let k = 0; k < 4000; k++) n[routeVan(R, k).via[0]] = (n[routeVan(R, k).via[0]] || 0) + 1;
  dicht(n[1] / 4000, .75, .01);
});
test('draadweerstand en getallen', () => {
  dicht(K.Rdraad(K.STOFFEN.koper, 50, 2.5), .34); assert.equal(K.rhoTekst('koper', 'hv'), '17·10⁻⁹ Ω·m');
  assert.equal(K.komma(2.5e-6), '2,5·10⁻⁶'); dicht(K.leesGetal(K.komma(2.5e-6)), 2.5e-6); assert.equal(K.komma(12000), '12 000'); assert.equal(K.komma(1000), '1000');
});
for (const n of K.NIVEAUS) test(`vragen ${n.id}: antwoorden kloppen, opties uniek, schrijfwijze klopt`, () => {
  for (const L of K.levelsVoor(n.id)) { const r = toeval(77); for (let i = 0; i < 200; i++) {
    const Q = K.maakVraag(L.id, n.id, r), t = JSON.stringify(Q);
    assert.ok(!/NaN|undefined|oneindig|null/.test(t), t);
    if (n.id === 'bb') assert.ok(!/ · | \/ |1\/R/.test(t), t);
    for (const s of Q.stappen) {
      if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed)); assert.equal(new Set(s.opties).size, s.opties.length); }
      else { assert.ok(s.antwoord > 0); assert.ok(K.kloptStap(s, K.leesGetal(K.komma(s.antwoord)), n.id), `${s.vraag} ${s.antwoord}`); for (const [f] of s.fouten) assert.ok(!K.kloptStap(s, f, n.id), `${s.vraag} ${s.antwoord} ${f}`); }
    }
    const b = Q.beeld; if (b.boom) { const D = verdeel(b.boom, b.U); for (const x of Object.values(D)) dicht(x.U, x.I * x.R, 1e-9); }
  } }
});
test('na de laatste stap toont het beeld het gevraagde', () => {
  const r = toeval(5); for (const L of K.levelsVoor('hv')) for (let i = 0; i < 40; i++) { const Q = K.maakVraag(L.id, 'hv', r), b = Object.assign({}, Q.beeld, ...Q.stappen.map(s => s.toon || {})); assert.ok(!(b.weg || []).some(x => !['Q', 'E'].includes(x)), JSON.stringify(b)); }
});
test('bolletjes blijven op de draad: elk stukje route loopt recht', async () => {
  const {teken} = await import('../../site/natuurkunde/schakelingen-berekenen/beeld.js');
  for (const b of [par(w(1, 20), w(2, 30)), serie(w(1, 8), par(w(2, 20), w(3, 30))), par(serie(w(1, 10), w(2, 20)), w(3, 30)), par(w(1, 20), w(2, 30), w(3, 60))]) {
    const B = teken({scene: 'schema', boom: b, U: 12, vrij: true}, 'gt'), seg = [];
    for (const [, d] of B.vast.matchAll(/<path d="M([\d. L]+)" fill="none"/g)) { const p = d.split('L').map(q => q.trim().split(' ').map(Number)); for (let i = 1; i < p.length; i++) seg.push([p[i - 1], p[i]]); }
    for (const [, x, y] of B.vast.matchAll(/<rect x="([\d.]+)" y="([\d.]+)" width="56"/g)) seg.push([[+x, +y + 11], [+x + 56, +y + 11]]);
    seg.push([[225, 286], [255, 286]]);
    for (const t of [0, .7, 3.1]) for (const [, x, y] of B.los(t).matchAll(/cx="([\d.]+)" cy="([\d.]+)"/g)) assert.ok(seg.some(([p, q]) => +x >= Math.min(p[0], q[0]) - 1 && +x <= Math.max(p[0], q[0]) + 1 && +y >= Math.min(p[1], q[1]) - 1 && +y <= Math.max(p[1], q[1]) + 1), `bolletje naast de draad: ${x},${y}`);
  }
});
test('draad: elektronen trager in een langere draad en in een metaal met grotere ρ, dikte telt niet', async () => {
  const {teken, driftsnelheid: v} = await import('../../site/natuurkunde/schakelingen-berekenen/beeld.js');
  assert.ok(v('koper', 10) > v('koper', 25) && v('koper', 25) > v('ijzer', 25) && v('ijzer', 25) > v('constantaan', 25));
  const tel = A => { const B = teken({scene: 'draad', stof: 'koper', l: 25, A, vrij: true}, 'gt'); assert.ok(!/NaN/.test(B.los(0) + B.los(7.3))); return (B.los(1).split('<clipPath')[0].match(/<circle/g) || []).length; };
  assert.ok(tel(2.5) > tel(.5));   // dikker: meer elektronen naast elkaar
});
