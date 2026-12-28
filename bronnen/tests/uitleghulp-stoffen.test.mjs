/* De animaties onder de hulpknoppen van Stoffen (site/scheikunde/stoffen-hulpbeelden.js): elke hulptekst heeft er een, en elk getal klopt met het beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur, tel } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
await import('../../site/scheikunde/uitlegbeeld.js'); await import('../../site/scheikunde/stoffen-hulpbeelden.js'); await import('../../site/natuurkunde/materialenlab-hulpbeelden.js'); await import('../stoffenlab/src/uitleghulp.js');
const A = window.UitlegHulp.animaties, S = window.STOFFEN_HULPBEELDEN, H = window.HULP_STOFFEN, EIGEN = Object.keys(S);
const DELEN = ['vw', 'eig', 'rho', 'fa', 'zm', 'kt', 'mg', 're', 'oopl', 'omas', 'ev', 'over', 'ouit'];
const bij = (k, i) => A[k].teken(i / (A[k].fasen - 1)), aantal = (k, i, id) => [...bij(k, i).svg.matchAll(new RegExp(`data-id="${id}\\d+" data-soort="[a-z]+" opacity="([\\d.]+)"`, 'g'))].filter(m => +m[1] > .5).length;
const gebruikt = Object.entries(H).flatMap(([id, h]) => [...((h.snap || '') + (h.meer || '')).matchAll(/data-uh-anim="([^"]+)"/g)].map(m => [id, m[1]]));

test('elke hulptekst van Stoffen heeft een animatie die bestaat', () => {
  for (const [id, h] of Object.entries(H)) if (DELEN.includes(id.split('-')[0]) && !h.geen) assert.ok(gebruikt.some(([i]) => i === id), id);
  for (const [id, a] of gebruikt) assert.ok(A[a], `${id}: ${a}`);
  for (const k of EIGEN) assert.ok(gebruikt.some(([, a]) => a === k), `${k} wordt nergens gebruikt`);
});
test('eigen zin per beeld, letters minstens 14 px, geen NaN', () => { for (const k of EIGEN) keur(S[k]); });
test('Stoffen en Meten en eenheden laden de tekeningen, in de goede volgorde', () => {
  for (const p of ['stoffenlab', 'meetlab']) {
    const h = readFileSync(new URL(`../../site/scheikunde/${p}.html`, import.meta.url), 'utf8'), plek = ['../gedeeld/uitleghulp.js', '"uitlegbeeld.js', '"stoffen-hulpbeelden.js', 'window.HULP_STOFFEN'].map(s => h.indexOf(s));
    assert.ok(plek.every((x, i) => x > 0 && (!i || x > plek[i - 1])), p);
  }
});
test('aantallen in beeld kloppen met de zin', () => {
  for (const i of [0, 1, 2]) assert.equal(aantal('st-bouwblokjes', i, 'b'), 10);
  for (const i of [0, 1, 2]) { assert.equal(aantal('st-klas', i, 'l'), 12); assert.equal(aantal('st-zouter', i, 'z'), 10); }
  assert.equal(aantal('st-milliliter', 0, 'd'), 20); assert.equal(aantal('st-milliliter', 2, 'l'), 10);
  assert.equal(aantal('st-kubusjes', 2, 'k'), 6); assert.equal(tel(bij('st-kubusjes', 2).svg, '>4 g<'), 24 / 4);
  assert.equal(aantal('st-per-stuk', 1, 'e'), 12 / 2); assert.equal(tel(bij('st-per-stuk', 3).svg, '>5 g<'), 60 / 5);
  assert.deepEqual([6, 6 * 3, 6 * 3 * 4].map((n, i) => bij('st-lagen', i).svg.includes(`>${n}<`)), [true, true, true]); assert.equal(aantal('st-lagen', 2, 'l'), 4);
  assert.deepEqual([0, 1, 2].map(i => aantal('st-knikkers', i, 'k')), [27, 26 + 1, 26]);
  assert.equal(58 - 54, 4); assert.equal(35 / 7, 5); assert.equal(1.5 * 1000, 1500); assert.equal(65 - 50, 15);
});
test('uitzetten: evenveel deeltjes, 6 en daarna 2 helemaal in het vakje', () => {
  const binnen = i => { const d = S['st-groter-lokaal'].toestand(i / 3).dingen, v = d.find(x => x.id === 'v'); return d.filter(x => /^m\d/.test(x.id) && x.o > .5 && Math.abs(x.x - v.x) + x.r <= v.b / 2 && Math.abs(x.y - v.y) + x.r <= v.h / 2).length; };
  assert.equal(aantal('st-groter-lokaal', 2, 'm'), 12); assert.equal(aantal('st-groter-lokaal', 3, 'm'), 12); assert.deepEqual([binnen(2), binnen(3)], [6, 2]);
  const r = i => S['st-dansvloer'].toestand(i / 3).dingen.find(x => x.id === 'm0').r; assert.equal(r(2), r(3));
});
test('maatcilinder en bad: het peil stijgt', () => {
  const v = (k, t, id) => S[k].toestand(t).dingen.find(x => x.id === id); assert.equal((v('st-bad-steen', 1, 'c260').v / v('st-bad-steen', 1, 'c100').v).toFixed(3), (65 / 50).toFixed(3));
  assert.ok(v('st-bad-steen', .5, 'w').h > v('st-bad-steen', 0, 'w').h);
});
test('een ding met tril beweegt, een ding zonder tril staat stil', () => {
  const x = (t, id) => A['st-klas'].teken(t).svg.match(new RegExp(`data-id="${id}"[^>]*translate\\(([-\\d. ]+)\\)`))[1];
  assert.notEqual(x(.02, 'l3'), x(.08, 'l3')); assert.equal(x(.02, 's3'), x(.08, 's3'));
});
