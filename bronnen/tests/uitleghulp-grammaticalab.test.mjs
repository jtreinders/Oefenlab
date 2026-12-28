/* Hulpknoppen in het Grammaticalab (issue #2277). Draai: node --test bronnen/tests/uitleghulp-grammaticalab.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const LAB = new URL('../../site/nederlands/grammaticalab/', import.meta.url), A = window.UitlegHulp.animaties;
const { HULP, PLEKKEN } = await import(new URL('uitleghulp.js', LAB));
const { ONDERWERPEN, VOORBEELDEN } = await import(new URL('uitleg.js', LAB));
const kaal = t => t.replace(/<[^>]+>/g, ' ').toLowerCase().replace(/[^\p{L}\d ]/gu, ' ').replace(/\s+/g, ' ').trim();
const teksten = Object.entries(HULP).flatMap(([o, h]) => PLEKKEN.flatMap(p => ['snap', 'meer'].filter(w => h[p][w]).map(w => [`${o} ${p} ${w}`, h[p][w]])));
const naam = t => [...t.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1]);

test('elk onderwerp heeft op elke plek hulp of een reden', () => {
  assert.deepEqual(Object.keys(HULP).sort(), ONDERWERPEN.map(o => o.id).sort());
  for (const [o, h] of Object.entries(HULP)) assert.deepEqual(Object.keys(h).filter(k => k !== 'vervolg').sort(), [...PLEKKEN].sort(), o);
});
test('app.js tekent de knoppen bij de uitleg en bij het stappenplan', () => {
  const app = readFileSync(new URL('app.js', LAB), 'utf8');
  for (const p of PLEKKEN.filter(p => Object.values(HULP).some(h => h[p].snap || h[p].meer))) assert.ok(app.includes(`hulp('${p}'`), p);
});
test('hulpteksten zijn kort en hebben elk een eigen animatie', () => {
  for (const [waar, t] of teksten) { const n = kaal(t).split(' ').length; assert.ok(n >= 25 && n <= 100, `${waar}: ${n} woorden`); assert.equal(naam(t).length, 1, waar); }
  assert.deepEqual(teksten.flatMap(([, t]) => naam(t)).sort(), Object.keys(A).sort());
});
test('elke animatie: eigen zin per beeld, letters groot genoeg, kaartjes op het vel', () => {
  for (const [k, a] of Object.entries(A)) {
    const B = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)));
    try { keur({ FASEN: a.fasen, teksten: () => B.map(b => b.tekst), beeld: a.teken }); } catch (e) { throw new Error(`${k}: ${e.message}`); }
    for (const b of B) for (const [, x, h] of b.svg.matchAll(/data-soort="woord"[^>]*translate\(([\d.-]+) [\d.-]+\)"><rect x="-([\d.]+)"/g)) assert.ok(+x - h >= 0 && +x + +h <= 360, k);
  }
});
test('een hulptekst gebruikt geen oefenzin en geen voorbeeldzin uit de uitleg', async () => {
  const zinnen = new Set(Object.values(VOORBEELDEN).flat().map(v => kaal(v.zin)));
  for (const n of ['1F', '2F', '3F']) for (const r of (await import(new URL(`zinnen-${n}.js`, LAB))).default) zinnen.add(kaal(Array.isArray(r.t) ? r.t.join(' ') : r.t.replaceAll('|', ' ')));
  assert.ok(zinnen.size > 1000);
  const mis = [];
  for (const [waar, t] of teksten) {
    const beelden = naam(t).flatMap(k => Array.from({ length: A[k].fasen }, (_, i) => A[k].teken(i / (A[k].fasen - 1)).tekst));
    for (const stuk of [...t.split(/<\/?(?:p|i)>/), ...beelden].flatMap(s => s.replace(/<[^>]+>/g, '').split(/[.?!:]/)).map(kaal)) if (stuk.split(' ').length >= 3 && zinnen.has(stuk)) mis.push(`${waar}: ${stuk}`);
  }
  assert.deepEqual(mis, []);
});
