// De bewegende vakken bij Zes faseovergangen en Neerslag: moleculen verdwijnen niet en gaan de goede kant op.
import test from 'node:test';
import assert from 'node:assert/strict';
import { N, DUUR, VAK, moleculen, voortgang, overgangVak } from '../../../site/natuurkunde/waterlab/faseovergangbeeld.js';
import { SOORTEN, hagelbeweging, dauwdruppel, neerslagVak } from '../../../site/natuurkunde/waterlab/neerslagbeeld.js';

const ROUTES = { smelten: ['vast', 'vloeibaar'], stollen: ['vloeibaar', 'vast'], verdampen: ['vloeibaar', 'gas'], condenseren: ['gas', 'vloeibaar'], rijpen: ['gas', 'vast'], vervluchtigen: ['vast', 'gas'] };
const eind = DUUR.begin + DUUR.over + DUUR.eind - .01;
for (const [naam, [van, naar]] of Object.entries(ROUTES)) test(`${naam}: van ${van} naar ${naar}`, () => {
  assert.ok(moleculen(naam, 0).every(m => m.fase === van));
  assert.ok(moleculen(naam, eind).every(m => m.fase === naar));
  let klaar = 0;
  for (let t = 0; t < eind; t += .05) {
    const m = moleculen(naam, t), nu = m.filter(p => p.fase === naar).length;
    assert.equal(m.length, N);
    assert.ok(nu >= klaar, 'niet terug'); klaar = nu;
    assert.ok(m.every(p => p.x > VAK.x && p.x < VAK.x + VAK.w && p.y > VAK.y && p.y < VAK.y + VAK.h - 20), 'binnen het vak');
    if (nu > 0 && nu < N - 6) assert.ok(m.some(p => p.fase === van), 'geleidelijk');
  }
});
test('voortgang loopt van 0 naar 1 en begint opnieuw', () => {
  assert.equal(voortgang(0), 0); assert.equal(voortgang(eind), 1); assert.equal(voortgang(eind + .02), 0);
});
test('hagel krijgt er laag voor laag ijs bij, dauwdruppels groeien', () => {
  let l = 0, d = 0;
  for (let u = 0; u <= 1; u += .01) { const h = hagelbeweging(u); assert.ok(h.lagen >= l && h.r === 4 + 4 * h.lagen); l = h.lagen; assert.ok(dauwdruppel(0, u) >= d); d = dauwdruppel(0, u); }
  assert.equal(l, 3);
});
test('elk beeld is op elk moment geldig, ook stilstaand', () => {
  const mol = (x, y) => `<circle cx="${x}" cy="${y}" r="1"/>`;
  for (const n of SOORTEN) for (let t = 0; t < 10; t += .1) assert.doesNotMatch(neerslagVak(n, t), /NaN|undefined|r="-|Infinity/);
  for (const n of Object.keys(ROUTES)) assert.doesNotMatch(overgangVak({ n, van: 'a', naar: 'b', w: 'erbij' }, 3, mol, true), /NaN|undefined/);
});
