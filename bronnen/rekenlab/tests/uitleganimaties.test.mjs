// Animaties in Uitleg: elke scène past op het tekenvel, elke stap heeft een beeld, en wat gekleurd is blijft kloppen met de som.
import test from 'node:test';
import assert from 'node:assert/strict';
import {stappenbeelden, uitlegPerVaardigheid} from '../../../site/wiskunde/rekenlab/uitleg/index.mjs';
import {tekenScene, mengScenes} from '../../../site/wiskunde/rekenlab/uitleg/beelden.mjs';
import {ANIMATIES} from '../../../site/wiskunde/rekenlab/uitleg/hulp-animaties.mjs';
import {HULP} from '../../../site/wiskunde/rekenlab/uitleg/hulp.mjs';

const reeksen = [];
for(const [id, b] of stappenbeelden) for(const [model, lijst] of Object.entries(Array.isArray(b) ? {'': b} : b)) reeksen.push({naam:`${id} ${model}`, id, lijst, maat:lijst[0].maat || [600, 240]});
const groot = reeksen.filter(r => r.lijst[0].maat);
const hulp = Object.entries(ANIMATIES).map(([naam, a]) => ({naam, lijst:a.scenes, maat:[400, 240]}));

test('elke stappenspeler heeft één beginbeeld plus één beeld per stap', () => {
 for(const r of reeksen) assert.equal(r.lijst.length, uitlegPerVaardigheid.get(r.id).stappen.length + 1, r.naam);
});

test('uitgebreide animaties: geen dubbele id, geen kapotte getallen en alles op het vel', () => {
 for(const r of [...groot, ...hulp]) r.lijst.forEach((s, i) => {
  const ids = s.items.map(it => it.id);
  assert.equal(new Set(ids).size, ids.length, `${r.naam} scène ${i}: dubbele id`);
  for(const t of [.25, .5, .75, 1]) assert.doesNotMatch(tekenScene(i ? mengScenes(r.lijst[i - 1], s, t) : s), /NaN|undefined|Infinity/, `${r.naam} scène ${i}`);
  for(const it of s.items){
   const x = it.soort === 'stuk' ? [it.x, it.x + it.b] : it.soort === 'taartpunt' ? [it.cx, it.cx] : [it.x ?? it.cx ?? it.x1], y = it.soort === 'stuk' ? [it.y, it.y + it.h] : [it.y ?? it.cy ?? it.y1];
   assert.ok(x.every(v => v >= 0 && v <= r.maat[0]) && y.every(v => v >= 0 && v <= r.maat[1]), `${r.naam} scène ${i}: ${it.id} valt buiten het vel`);
  }
 });
});

test('de gekleurde stukken horen bij de breuk ernaast', () => {
 const vlak = it => it.soort === 'stuk' ? it.b * it.h : (it.tot - it.van) / 360;
 const deel = (s, begin) => { const a = s.items.filter(it => begin.test(it.id)); return a.filter(it => it.kleur).reduce((n, it) => n + vlak(it), 0) / a.reduce((n, it) => n + vlak(it), 0); };
 const gelijk = (a, b, naam) => assert.ok(Math.abs(a - b) < 1e-6, `${naam}: ${a} is niet ${b}`);
 for(const m of ['strook', 'taart']){
  stappenbeelden.get('b.recognize')[m].filter((s, i) => i !== 1).forEach(s => gelijk(deel(s, /^s\d/), 3 / 5, 'herkennen'));
  stappenbeelden.get('b.equivalent')[m].forEach(s => gelijk(deel(s, /^f\d/), 1 / 4, 'gelijkwaardig'));
  assert.equal(stappenbeelden.get('rk.g.054')[m][4].items.filter(it => /^s\d-0$/.test(it.id)).length, 3);
  const om = stappenbeelden.get('rk.g.026')[m];
  assert.deepEqual([om[2], om[3], om[4]].map(s => s.items.filter(it => /^v\d/.test(it.id)).length), [13, 17, 17]);
 }
 ANIMATIES['rk-doorsnijden'].scenes.forEach(s => gelijk(deel(s, /^p\d/), 1 / 2, 'doorsnijden'));
 ANIMATIES['rk-plakken'].scenes.forEach(s => gelijk(deel(s, /^p\d/), 3 / 4, 'plakken'));
});

test('hele getallen en procenten: aantallen in het beeld kloppen', () => {
 const n = (s, begin, vol) => s.items.filter(it => begin.test(it.id) && (!vol || it.kleur === 1)).length;
 const pw = stappenbeelden.get('rk.g.003');
 pw.forEach(s => assert.deepEqual([n(s, /^d\d/), n(s, /^t\d/), n(s, /^e\d/)], [3, 12, 6], 'er komt niets bij en er gaat niets af'));
 assert.equal(n(stappenbeelden.get('rk.v.009')[2], /^h\d/, true), 75);
 assert.equal(n(stappenbeelden.get('rk.v.009')[4], /^m\d/, true), 45);
 assert.equal(n(stappenbeelden.get('rk.v.010')[1], /^v\d/, true), 17);
 assert.equal(n(stappenbeelden.get('rk.v.011')[3], /^h\d/, true), 75);
 assert.deepEqual([0, 4].map(i => n(stappenbeelden.get('rk.v.013')[i], /^h\d/)), [75, 100]);
 const A = (naam, k) => ANIMATIES[naam].scenes[k];
 assert.deepEqual([0, 3].map(k => 100 * n(A('rk-wisselen', k), /^h\d/) + 10 * n(A('rk-wisselen', k), /^t\d/)), [440, 440]);
 assert.deepEqual([n(A('rk-helft', 2), /^a\d/, true), n(A('rk-helft', 2), /^b\d/, true)], [5, 15]);
 assert.equal(n(A('rk-euro', 2), /^c\d/, true), 25);
 assert.equal(n(A('rk-bus', 0), /^s\d/, true), 7);
});

test('optellen, rekenregels en delers: er komt niets bij en er verdwijnt niets', () => {
 const n = (s, begin) => s.items.filter(it => begin.test(it.id)).length, B = id => stappenbeelden.get(id);
 const waarde = s => 100 * n(s, /^h\d/) + 10 * n(s, /^t\d/) + n(s, /^e\d/);
 B('rk.g.008').forEach(s => assert.equal(waarde(s), 333));
 assert.deepEqual(B('rk.g.009').map(waarde), [500, 500, 500, 500, 500, 500, 432]);
 assert.deepEqual([0, 3].map(i => n(B('rk.g.007')[i], /^f\d/)), [15, 15]);
 B('a.order').forEach(s => assert.equal(n(s, /^[ab]\d/), 27));
 assert.deepEqual([2, 4].map(i => n(B('rk.g.019')[i], /^[abn]\d/)), [23, 35]);
 B('rk.g.020').forEach(s => assert.equal(n(s, /^k\d/), 63));
 assert.deepEqual([0, 3].map(i => n(B('rk.g.022')[i], /^f\d/)), [44, 48]);
 const A = naam => ANIMATIES[naam].scenes, tien = s => 10 * n(s, /^(t\d|nieuw)/) + n(s, /^m\d/);
 assert.deepEqual(A('rk-wissel-munten').map(tien), [63, 63, 63, 63, 63]);
 assert.deepEqual(A('rk-lenen').slice(1).map(tien), [100, 100, 100, 63]);
 assert.deepEqual([0, 4].map(i => n(A('rk-tegels')[i], /^t\d/)), [15, 15]);
});

test('elke animatie onder de knop wordt gebruikt en geeft per fase precies het beeld van die scène', () => {
 const gebruikt = [...Object.values(HULP).map(h => h.snap || '').join('').matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1]);
 assert.deepEqual(gebruikt.sort(), Object.keys(ANIMATIES).sort());
 for(const [naam, a] of Object.entries(ANIMATIES)) a.scenes.forEach((s, k) => {
  const r = a.teken(k / (a.fasen - 1));
  assert.equal(r.tekst, s.tekst, naam);
  assert.ok(r.svg.includes(tekenScene(s)), `${naam} fase ${k}`);
 });
});
