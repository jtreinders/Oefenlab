import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
await import('../stoffenlab/src/uitleghulp.js');
test('Kubus: het getal in beeld is steeds het aantal getekende kubusjes', () => {
  const A = window.UitlegHulp.animaties.kubus, wil = [1, 10, 100, 500, 1000];
  assert.equal(A.fasen, wil.length);
  wil.forEach((n, i) => assert(A.teken(i / (wil.length - 1)).svg.includes(`>${n}<`)));
  let vorig = 0; for (let t = 0; t <= 1.0001; t += .01) { const n = +A.teken(t).svg.match(/>(\d+)<\/text>/)[1]; assert(n >= vorig); vorig = n; }
  assert.equal(vorig, 1000);
});
test('Alleen de drie labs met hulpteksten laden de knoppen', () => {
  const heeft = f => readFileSync(new URL(`../../site/${f}.html`, import.meta.url), 'utf8').includes('window.HULP_STOFFEN = {');
  for (const f of ['scheikunde/stoffenlab', 'scheikunde/scheidingslab', 'scheikunde/meetlab']) assert(heeft(f), f);
  for (const f of ['scheikunde/deeltjeslab', 'natuurkunde/gaslab', 'natuurkunde/materialenlab']) assert(!heeft(f), f);
});
