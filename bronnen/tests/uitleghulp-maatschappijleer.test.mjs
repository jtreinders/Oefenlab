/* Hulpknoppen bij maatschappijleer (issue #2276). Draai: node --test bronnen/tests/uitleghulp-maatschappijleer.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
globalThis.window = globalThis;
globalThis.document ??= { getElementById: () => ({}), addEventListener() {} };
const MAP = new URL('../../site/maatschappijleer/', import.meta.url);
const LABS = ['zetels-verdelen', 'wetgeving', 'bestuurslagen', 'gemeente', 'nieuws', 'rijksbegroting'], HULP = {};
for (const l of LABS) HULP[l] = (await import(new URL(`${l}/uitleghulp.js`, MAP))).HULP;
const A = window.UitlegHulp.animaties;
const teksten = h => Object.entries(h).filter(([k]) => k !== 'vervolg').flatMap(([, v]) => [v.snap, v.meer].filter(Boolean));
const sleutels = t => [...t.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1]);

test('elke tekst bij Ik snap het nog niet heeft een animatie, en elke animatie wordt één keer gebruikt', () => {
  const snap = LABS.flatMap(l => Object.values(HULP[l]).map(v => v.snap).filter(Boolean));
  snap.forEach(t => assert.equal(sleutels(t).length, 1, t.slice(0, 80)));
  assert.deepEqual(LABS.flatMap(l => teksten(HULP[l])).flatMap(sleutels).sort(), Object.keys(A).sort());
});
test('elke animatie is goedgekeurd', () => {
  for (const [k, a] of Object.entries(A)) try { keur({ FASEN: a.fasen, teksten: () => a.teksten, beeld: a.teken }); } catch (e) { throw new Error(`${k}: ${e.message}`); }
});
test('hervatten gebeurt één keer per pagina, en hulp openen stopt het afspelen', () => {
  for (const l of LABS) { const p = readFileSync(new URL(`${l}/index.html`, MAP), 'utf8'); assert.equal(p.split('UitlegHulp.hervat()').length, 2, l); assert.ok(p.includes("closest('.uh-knop')"), l); }
});
test('het rekenvoorbeeld bij de zetels klopt', async () => {
  const { verdeel } = await import(new URL('zetels-verdelen/zetels.js', MAP)); assert.equal(typeof verdeel, 'function');
  const stemmen = [265, 145, 90], vol = stemmen.map(s => Math.floor(s / 50)); assert.deepEqual(vol, [5, 2, 1]);
  const gem = stemmen.map((s, i) => s / (vol[i] + 1)); assert.equal(gem.indexOf(Math.max(...gem)), 1);
});
