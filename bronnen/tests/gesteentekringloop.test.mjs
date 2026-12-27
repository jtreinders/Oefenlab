// Rekenmodel, vragen, uitleg en tekeningen van het lab Gesteentekringloop.
import test from 'node:test'; import assert from 'node:assert/strict';
import { STAAT, PROCES, OPDRACHT, stap, route, KOEL, tempOp, omvorm, daling, hoogteNa } from '../../site/aardrijkskunde/gesteentekringloop/model.js';
import { UITLEG, ONDERDELEN, STENEN, ONTSTAAN, PLEKKEN } from '../../site/aardrijkskunde/gesteentekringloop/inhoud.js';
import { FOTO } from '../../site/aardrijkskunde/gesteentekringloop/foto.js';
import { landschap, stolling, pers, veer } from '../../site/aardrijkskunde/gesteentekringloop/beeld.js';
test('elk proces leidt naar een bestaande toestand; verweren kan niet in de diepte', () => {
  for (const p of Object.values(PROCES)) for (const [a, b] of Object.entries(p.naar)) assert.ok(STAAT[a] && STAAT[b]);
  assert.equal(stap('graniet_d', 'verweer'), null); assert.equal(stap('magma', 'stollen'), 'graniet_d');
});
test('elke opdracht heeft een oplossing van minstens twee stappen', () => { for (const o of OPDRACHT) assert.ok(route(o.van, o.doel).length >= 2, o.id); });
test('langzamer stollen geeft minder en dus grotere kristallen', () => { for (let i = 2; i < KOEL.length; i++) assert.ok(KOEL[i].n < KOEL[i - 1].n); });
test('een duikende plaat blijft koeler; klei doorloopt de hele reeks', () => {
  assert.ok(tempOp('subductie', 30) < tempOp('gewoon', 30));
  assert.deepEqual([4, 10, 18, 26, 30].map(k => omvorm('klei', k, tempOp('gewoon', k)).naam), ['schalie', 'leisteen', 'schist', 'gneis', 'magma']);
});
test('opveren: 1 km erosie geeft ongeveer 0,15 km daling', () => { assert.ok(Math.abs(daling(1) - .1515) < .001); assert.ok(hoogteNa(32) < .2); });
test('vragen en beelden zijn compleet', () => {
  for (const o of ONDERDELEN) { if (o.id !== 'mix') assert.ok(o.vragen.length >= 6, o.id); for (const v of o.vragen) { assert.equal(new Set(v.opties).size, v.opties.length); assert.ok(!v.foto || FOTO[v.foto], v.foto); assert.ok(v.hint && v.uitleg); } }
  for (const s of STENEN) { assert.ok(FOTO[s.id]); assert.ok(!s.fout.includes(s.naam)); assert.ok(!new RegExp(`\\b${s.naam}\\b`, 'i').test(FOTO[s.id].zie), s.id + ': naam in de alt-tekst'); }
  for (const o of ONTSTAAN) assert.ok(PLEKKEN[o.plek] && FOTO[o.foto]);
  for (const u of UITLEG) assert.ok(u.film || FOTO[u.foto], u.t);
});
test('tekeningen bevatten geen NaN of undefined', () => {
  const alles = []; for (let t = 0; t < 12; t += 1.7) { alles.push(landschap(t, { van: 'magma', naar: 'basalt_b', sinds: t }), landschap(t, { plekken: PLEKKEN, gekozen: '2', goed: '2' }), veer(t * 2.6, t)); for (const k of KOEL) for (const s of ['zuur', 'basisch']) alles.push(stolling(k, s, k.id === 1, t)); for (const s of ['klei', 'kalk', 'zand']) for (const km of [0, 8, 20, 40]) alles.push(pers(s, omvorm(s, km, tempOp('gewoon', km)), km, tempOp('gewoon', km), t)); }
  for (const a of alles) assert.ok(!/NaN|undefined/.test(a));
});
