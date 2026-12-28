/* Hulpknoppen in NT2, Gesprekken voeren, Uitspraak en Klankmaker (issue #2277). Draai: node --test bronnen/taallabs/uitleghulp.test.mjs */
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { keur } from '../tests/animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const MAP = new URL('../../site/nederlands/taallabs/', import.meta.url), A = window.UitlegHulp.animaties;
const LABS = await Promise.all(['nt2', 'gesprek', 'uitspraak', 'klankmaker'].map(async m => [m, (await import(new URL(`${m}/uitleghulp.js`, MAP))).HULP]));
const { lessen } = await import(new URL('nt2/lessen.js', MAP));
const kaal = t => t.replace(/<[^>]+>/g, ' ').toLowerCase().replace(/[^\p{L}\d ]/gu, ' ').replace(/\s+/g, ' ').trim();
const teksten = LABS.flatMap(([m, H]) => Object.entries(H).filter(([k, h]) => k !== 'vervolg' && h.snap).map(([k, h]) => [`${m} ${k}`, h.snap]));
const naam = t => [...t.matchAll(/data-uh-anim="([^"]+)"/g)].map(x => x[1]);

test('hulpteksten zijn kort en hebben een animatie', () => {
  for (const [waar, t] of teksten) { const n = kaal(t).split(' ').length; assert.ok(n >= 25 && n <= 100, `${waar}: ${n} woorden`); assert.equal(naam(t).length, 1, waar); }
  assert.deepEqual([...new Set(teksten.flatMap(([, t]) => naam(t)))].sort(), Object.keys(A).sort());
});
test('elke animatie heeft per beeld een eigen zin en leesbare letters', () => {
  for (const [k, a] of Object.entries(A)) {
    const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst);
    try { keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); } catch (e) { throw new Error(`${k}: ${e.message}`); }
  }
});
test('de hulp bij NT2 gebruikt geen oefenzin', () => {
  const alles = teksten.map(([, t]) => ` ${kaal(t)} | ${naam(t).flatMap(k => Array.from({ length: A[k].fasen }, (_, i) => kaal(A[k].teken(i / (A[k].fasen - 1)).tekst))).join(' | ')} `).join('|');
  assert.deepEqual(lessen.flatMap(l => l.kaarten.map(k => kaal(k.voorbeeld))).filter(z => z.split(' ').length >= 3 && alles.includes(` ${z} `)), []);
});
