/* Hulpknoppen bij geschiedenis en Weer en klimaat (issue #2276). Draai: node --test bronnen/tests/uitleghulp-geschiedenis-weer.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
globalThis.window = globalThis;
globalThis.document ??= { getElementById: () => ({}), addEventListener() {} };
const MAP = new URL('../../site/', import.meta.url);
const LABS = ['geschiedenis/tijdreislab', 'geschiedenis/handelslab', 'geschiedenis/industriele-revolutie', 'geschiedenis/koude-oorlog', 'aardrijkskunde/weerlab'], HULP = {};
await import(new URL('gedeeld/uitleghulp.js', MAP)); await import(new URL('gedeeld/scenebeeld.js', MAP));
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
test('hervatten gebeurt één keer, en hulp openen stopt het afspelen', () => {
  const lab = readFileSync(new URL('geschiedenis/lab.js', MAP), 'utf8'), weer = readFileSync(new URL('aardrijkskunde/weerlab/app.js', MAP), 'utf8');
  assert.equal(lab.split('UitlegHulp.hervat()').length, 2); assert.equal(weer.split('UitlegHulp.hervat()').length, 2); assert.ok(lab.includes("matches('.uh-knop')"));
});
test('bij Banda staat bewust geen vergelijking', () => assert.ok(HULP['geschiedenis/handelslab']['hr-banda'].geen));
