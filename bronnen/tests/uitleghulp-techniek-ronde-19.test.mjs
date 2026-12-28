/* Hulpknoppen in de technieklabs, ronde 19 van #2276: Ventilatie, riool en isolatie, met Lucht en warmte en Elektrische beveiliging.
   Controleert de animaties, de koppeling met de stappen en de getallen erin.
   Draai: node --test bronnen/tests/uitleghulp-techniek-ronde-19.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const T = '../../site/techniek/gebouwinstallatielab/';
const { HULP } = await import(T + 'uitleghulp.js');
const namen = Object.keys(window.UitlegHulp.animaties);
const G = await import(T + 'uitleganimaties.js'), L = await import(T + 'uitleganimaties-lucht.js'), B = await import(T + 'uitleganimaties-beveiliging.js');
const { materials } = await import(T + 'model.js');
const { modules } = await import(T + 'lessen.js'), { klimaatlessen } = await import(T + 'klimaatlessen.js'), { lessons } = await import(T + 'beveiligingslessen.js');
const { keur } = await import('./animatie-keuring.mjs');
const rond = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);

test('elke animatie: eigen zin per stilstaand beeld, leesbare letters, geen NaN', () => {
  const lijst = [G, L, B].flatMap(m => Object.values(m)).filter(a => a?.beeld);
  lijst.forEach(a => keur(a)); assert.equal(namen.length, lijst.length);
});
test('elke animatie staat precies één keer in een hulptekst', () => {
  const alles = Object.values(HULP).map(h => (h.snap ?? '') + (h.meer ?? '')).join('');
  for (const n of namen) assert.equal(alles.split(`data-uh-anim="${n}"`).length, 2, n);
  assert.equal(alles.split('data-uh-anim=').length - 1, namen.length);
});
test('elke stap van de drie pagina’s heeft een eigen vaste ID met hulp of een reden', () => {
  const delen = [...Object.values(modules), ...klimaatlessen, ...Object.values(lessons)], ids = delen.flatMap(d => { assert.equal(d.stapIds.length, d.steps.length); return d.stapIds; });
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(Object.keys(HULP).filter(k => k !== 'vervolg').sort(), [...ids].sort());
});
test('getallen in de beelden kloppen met het lab', () => {
  rond(G.oud(1), .37, .005); rond(G.oud(2), .14, .005); rond(G.oud(3), .05, .005); assert.equal(G.naWisselaar(0, 20, .8), 16);
  assert.equal(materials.steenwol.k, .037); rond(G.evenDik(10, .77, materials.steenwol.k), 208, .5);
  rond(L.vol(0), 4.85, .05); rond(L.vol(10), 9.4, .05); rond(L.vol(20), 17.3, .15); rond(L.vol(11.1), 10, .1); rond(L.dauwpunt(20, .5), 9.3, .1);
  assert.deepEqual(L.mengsel({ t: 34, g: 34 }, { t: 0, g: 4 }), { t: 17, g: 19 }); assert.ok(L.vol(34) > 34 && L.vol(0) > 4 && L.vol(17) < 14.6);
  assert.equal(L.grensvlak(20, 0, 1, 9), 18); assert.equal(L.grensvlak(20, 0, 9, 1), 2);
  assert.equal(B.lek(4600), 50); rond(B.lek(15000), 15.3, .05);
});
