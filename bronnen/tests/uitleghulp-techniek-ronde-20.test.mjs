/* Hulpknoppen in de technieklabs, ronde 20 van #2276: Gelijkrichten, PWM en omvormers.
   Controleert de animaties, de koppeling met de stappen en de getallen erin.
   Draai: node --test bronnen/tests/uitleghulp-techniek-ronde-20.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const T = '../../site/techniek/vermogenselektronicalab/';
const { hulp, registreerHulp } = await import(T + 'uitleghulp.js'); registreerHulp(window.UitlegHulp);
const namen = Object.keys(window.UitlegHulp.animaties);
const A = await import(T + 'uitleganimaties.js'), O = await import(T + 'uitleganimaties-omvormers.js');
const { modules } = await import(T + 'lessen.js'), { gateProef } = await import(T + 'gate.js');
const { keur } = await import('./animatie-keuring.mjs');
const rond = (a, b, e) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);

test('elke animatie: eigen zin per stilstaand beeld, leesbare letters, geen NaN', () => {
  const lijst = [A, O].flatMap(m => Object.values(m)).filter(a => a?.beeld);
  lijst.forEach(a => keur(a)); assert.equal(namen.length, lijst.length + 3);   // drie uit de tekening van het lab
});
test('elke animatie staat precies één keer in een hulptekst en elke hulptekst heeft een beeld', () => {
  const teksten = Object.values(hulp).flatMap(h => [h.snap, h.meer]).filter(Boolean), alles = teksten.join('');
  for (const n of namen) assert.equal(alles.split(`data-uh-anim="${n}"`).length, 2, n);
  for (const t of teksten) assert.equal(t.split('data-uh-anim=').length, 2, t);
  assert.equal(teksten.length, namen.length);
});
test('elke stap heeft een eigen vaste ID met hulp of een reden', () => {
  const ids = modules.flatMap(m => { assert.equal(m.stapIds.length, m.steps.length, m.id); return m.stapIds; });
  assert.equal(new Set(ids).size, ids.length);
  assert.deepEqual(Object.keys(hulp).filter(k => k !== 'vervolg').sort(), [...ids].sort());
});
test('getallen in de beelden kloppen met het lab', () => {
  rond(A.gemiddeld(.3, 10), 3, 1e-9); rond(O.STERSPANNING, 231, .1); rond(O.slip(10, 9), .1, 1e-9);
  rond(O.verlies(1, .1), .1, 1e-9); rond(O.verlies(2, .1) / O.verlies(1, .1), 4, 1e-9);
  assert.ok(A.schakelwarmte(.5) > A.schakelwarmte(.2)); assert.equal(A.schakelwarmte(0) + A.schakelwarmte(1), 0);
  assert.ok(A.ballonhoogte(.166, 6) > A.ballonhoogte(.499, 2) + .3); assert.equal(A.stepvaart(1.5, 1.9), 0); assert.ok(A.stepvaart(.49, .5) > 0);
  // dezelfde warmteweerstand als het lab: eindtemperatuur bij het verlies uit het model
  for (const [cooling, Rth] of [['sink', 9], ['none', 48]]) { const m = gateProef({ voltage: 24, current: 3, gateR: 33, frequency: 20000, cooling, losses: 'real' }).metrics; rond(O.eindtemp(m[1] + m[2], Rth), m[3], 1e-6); }
});
test('sinus-PWM: gemiddelde van de pulsen volgt de sinus', () => {
  const N = 9000; let som = 0; for (let i = 0; i < N / 9; i++) som += O.aan(i / N + 2 / 9) ? 1 : -1;
  rond(som / (N / 9), O.sinus(2.5 / 9), .06);
});
