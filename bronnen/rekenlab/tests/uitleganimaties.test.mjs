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
   const x = it.punten && !it.x ? it.punten.map(p => p[0]) : it.soort === 'stuk' ? [it.x, it.x + it.b] : it.soort === 'taartpunt' ? [it.cx, it.cx] : [it.x ?? it.cx ?? it.x1], y = it.punten && !it.x ? it.punten.map(p => p[1]) : it.soort === 'stuk' ? [it.y, it.y + it.h] : [it.y ?? it.cy ?? it.y1];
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

test('rekenen met breuken: de stukken in beeld kloppen met de som', () => {
 const n = (s, begin, vol) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst' && (!vol || (it.kleur === 1 && (it.zicht ?? 1) === 1))).length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes;
 for(const m of ['strook', 'taart']){
  B('b.add')[m].forEach(s => assert.equal(n(s, /^[ab]\d/, true), 5));                                     // 3 + 2 twaalfden, er komt niets bij
  assert.equal(n(B('b.add')[m][5], /^fc\d/), 12);
  B('b.subtract')[m].forEach(s => assert.equal(n(s, /^a\d/, true), 9));                                  // 7 blijven, 2 verhuizen
  assert.deepEqual(B('rk.g.033')[m].map(s => n(s, /^s\d-/)), [13, 13, 13, 52, 52, 52]);
  assert.deepEqual([1, 2, 3, 4].map(k => n(B('rk.g.035')[m][k], /^p\d/, true)), [8, 6, 6, 6]);
 }
 const k = B('rk.g.034');
 assert.deepEqual([k[3], k[4], k[6], k[7]].map(s => s.items.filter(it => /^[hz]\d/.test(it.id) && it.kleur === 1 && it.tint === 2 && it.zicht !== 0).length), [6, 6, 6, 6]);
 assert.deepEqual([n(A('rk-munten-wisselen')[3], /^m\d/), n(A('rk-munten-wisselen')[3], /^e\d/)], [7, 10]);
 assert.deepEqual([3, 4].map(i => n(A('rk-klok-af')[i], /^p\d/, true)), [9, 5]);
 [1, 2, 3, 4].forEach(i => assert.equal(n(A('rk-bekers')[i], /^l\d/), 8));
 A('rk-porties').forEach(s => assert.equal(n(s, /^s\d/), 12));
});

test('kommagetallen en negatieve getallen: aantallen en plekken kloppen', () => {
 const n = (s, begin, vol) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst' && (!vol || (it.kleur === 1 && (it.zicht ?? 1) === 1))).length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes, item = (s, id) => s.items.find(it => it.id === id);
 assert.deepEqual([4, 5].map(i => n(B('rk.g.039')[i], /^e\d/)), [18, 18]);
 assert.deepEqual([3, 4, 5, 6].map(i => n(B('rk.g.040')[i], /^c\d/)), [75, 75, 75, 75]);
 const s = B('rk.g.041')[5]; assert.ok(Math.abs(s.items.filter(it => /^(t\d|extra)/.test(it.id)).reduce((t, it) => t + it.b, 0) - item(s, 'ba').b) < 1e-6, '11 stukken van 5,4 zijn samen 59,4');
 assert.deepEqual(A('rk-repen-tiende').map(s => n(s, /^b\d/, true)), [0, 15, 15, 15, 15]);
 assert.deepEqual([1, 2, 3, 4].map(i => n(A('rk-pennen')[i], /^f\d/)), [24, 24, 24, 24]);
 assert.deepEqual([1, 2, 3].map(i => n(B('rk.g.045')[i], /^m\d/, true)), [6, 4, 4]);
 // Getallenlijnen: elke bal staat op het getal waar het om gaat.
 const op = (s, id) => { const [a, b] = ['asl-', 'as-'].map(k => s.items.filter(it => it.id.startsWith(k))), l = a[0], r = a.at(-1), v = it => Number(it.t.replace('−', '-')); const it = item(s, id), x = it.soort === 'hop' ? it.x2 : it.x; return Math.round((v(l) + (x - l.x) / (r.x - l.x) * (v(r) - v(l))) * 100) / 100 + 0; };
 assert.deepEqual([-6, -5, 4, 6].map(v => op(B('rk.g.044')[5], 'p' + v)), [-6, -5, 4, 6]);
 assert.equal(op(B('rk.g.045')[6], 'h'), -4);
 assert.deepEqual([op(B('rk.g.046')[2], 'h'), op(B('rk.g.046')[5], 'q'), item(B('rk.g.046')[5], 'q').n], [-32, -32, 8]);
 assert.deepEqual(A('rk-patroon-min').map(s => op(s, 'p')), [-6, -2, 0, 2, 4]);
 assert.equal(n(B('rk.m.009')[4], /^g\d/), 8);
});

test('machten, schatten en meten: aantallen en maten in het beeld kloppen', () => {
 const n = (s, begin, vol) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst' && (!vol || (it.kleur === 1 && (it.zicht ?? 1) === 1))).length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes, item = (s, id) => s.items.find(it => it.id === id);
 assert.deepEqual([2, 3, 4, 5].map(i => n(B('rk.g.047')[i], /^h\d/)), [3, 9, 27, 81]);
 assert.deepEqual([6, 7].map(i => n(B('rk.g.047')[i], /^z\d/)), [6, 36]);
 assert.deepEqual([0, 1, 2, 3].map(i => n(B('rk.g.048')[i], /^h\d/)), [29, 29, 29, 29]);
 assert.equal(n(B('rk.g.048')[3], /^hl\d/) + 29, 36);
 assert.equal(B('rk.g.049')[7].items.map(it => it).filter(it => it.id !== 'k5').sort((a, b) => a.x - b.x).map(it => it.t).join(''), '0,0000189');
 assert.equal(B('rk.g.049')[4].items.filter(it => it.id !== 'k3').sort((a, b) => a.x - b.x).map(it => it.t).join(''), '1890000');
 assert.equal(n(B('rk.g.050')[3], /^d\d/) * 1000, 12000);
 [1, 2, 3, 4, 5].forEach(i => assert.equal(n(B('rk.g.052')[i], /^f\d/), 36));
 assert.deepEqual([2, 4].map(i => n(B('rk.g.053')[i], /^kg\d/)), [21, 20]);
 assert.deepEqual(A('rk-bacterie').map((s, k) => n(s, new RegExp(`^r${k}-`))), [1, 2, 4, 8, 16]);
 A('rk-vierkant').forEach(s => assert.equal(n(s, /^t\d/), 16));
 assert.deepEqual([n(A('rk-tientjes')[1], /^b\d/), n(A('rk-tientjes')[3], /^h\d/)], [60, 6]);
 A('rk-rekening').forEach(s => assert.equal(n(s, /^m\d/), 20));
 A('rk-busjes').forEach(s => assert.equal(n(s, /^l\d/), 26));
 // Meetprecisie: de banden staan op 12,45 – 12,75 – 13,25 – 13,55 g.
 const s = B('rk.m.010')[5], x = v => item(s, 'as-0').x1 + (v - 12) * (item(s, 'as-4').x1 - item(s, 'as-0').x1) / 2, dicht = (a, b) => assert.ok(Math.abs(a - b) < 1e-6);
 dicht(item(s, 'il').x, x(12.45)); dicht(item(s, 'l').x, x(12.75)); dicht(item(s, 'r').x + item(s, 'r').b, x(13.25)); dicht(item(s, 'ir').x + item(s, 'ir').b, x(13.55));
 const o = B('rk.m.041')[5], breed = id => item(o, id).b; dicht((breed('g1') + breed('x1') + breed('g2') + breed('x2')) / (breed('h1') + breed('h2')), 1536 / 1500);
 const v = A('rk-1024')[3].items.find(it => it.id === 'veld'); assert.equal(Math.round(v.b / 5.6) * Math.round(v.h / 5.6), 1024);
});

test('formules en vergelijkingen: punten, tabellen en aantallen kloppen met de formule', () => {
 const n = (s, begin, vol) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst' && (!vol || (it.kleur === 1 && (it.zicht ?? 1) === 1))).length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes;
 // Alle fiches [x, y] op een grafiek, teruggerekend uit hun plek op het vel.
 const punten = (s, begin) => { const g = s.items.find(it => it.soort === 'grafiek'); return s.items.filter(it => it.soort === 'fiche' && begin.test(it.id)).map(it => [(it.x - g.x) / g.b * (g.maxx - g.minx), (g.y + g.h - it.y) / g.h * (g.maxy - g.miny)].map(v => Math.round(v * 100) / 100)); };
 const volgt = (s, begin, f, aantal, naam) => { const p = punten(s, begin); assert.equal(p.length, aantal, naam); p.forEach(([x, y]) => assert.equal(y, f(x), `${naam} bij x = ${x}`)); };
 [2, 3, 4, 5].forEach((i, k) => assert.equal(n(B('c.formula')[i], /^(a\d+-|vier)/), [10, 13, 19, 28][k]));
 volgt(B('c.graph')[5], /^p/, x => 3 * x + 4, 4, 'c.graph'); volgt(B('rk.b.009')[5], /^p/, x => 4 * x + 4, 3, 'rk.b.009'); volgt(B('rk.b.014')[5], /^q/, x => 2 + 3 * x, 3, 'rk.b.014');
 [1, 2, 3, 4].forEach(i => { volgt(B('rk.b.015')[i], /^pa/, x => 2 * x, 1, 'tarief A'); volgt(B('rk.b.015')[i], /^pb/, x => 3 + x, 1, 'tarief B'); });
 volgt(A('rk-spaarpot')[3], /^q/, x => 6 + 2 * x, 4, 'spaarpot'); assert.deepEqual(A('rk-spaarpot').map(s => n(s, /^m\d/)), [6, 8, 10, 12]);
 assert.deepEqual([2, 3, 5].map(i => n(B('rk.b.008')[i], /^h\d/)), [16, 40, 34]);
 assert.deepEqual([0, 2, 4, 5].map(i => [n(B('rk.b.035')[i], /^l\d/), n(B('rk.b.035')[i], /^r\d/, true)]), [[4, 19], [0, 15], [0, 5], [4, 19]]);
 const k = B('rk.b.036')[4].items, breed = id => k.filter(it => id.test(it.id)).reduce((t, it) => t + it.b, 0); assert.equal(breed(/^(v|u\d)$/), breed(/^b$/));
 assert.deepEqual([1, 2].map(i => [n(B('rk.b.038')[i], /^d\d/), n(B('rk.b.038')[i], /^a\d/)]), [[3, 6], [3, 6]]);
 assert.deepEqual([1, 2].map(i => [n(A('rk-terrassen')[i], /^t\d/), n(A('rk-terrassen')[i], /^g\d/)]), [[18, 0], [18, 36]]);
});

test('tafels, delen en kommagetallen: groepen, resten en hokjes kloppen', () => {
 const n = (s, begin, vol) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst' && (!vol || (it.kleur === 1 && (it.zicht ?? 1) === 1))).length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes, elk = (id, begin, aantal, vol) => B(id).forEach((s, i) => assert.equal(n(s, begin, vol), aantal, `${id} scène ${i}`));
 elk('a.mul', /^f\d-/, 56); elk('rk.g.010', /^h\d-/, 20); elk('a.missing', /^c\d/, 126); elk('rk.g.013', /^s\d/, 28); elk('rk.g.017', /^m\d/, 65);
 elk('a.remainder', /^k\d/, 80, true); assert.deepEqual([2, 4].map(i => n(B('a.remainder')[i], /^p\d/)), [13, 13]);
 assert.deepEqual([1, 3].map(i => n(B('rk.g.014')[i], /^k\d/)), [30, 34]);
 assert.deepEqual([3, 4].map(i => n(B('rk.g.013')[i], i === 3 ? /^a\d/ : /^b\d/)), [4, 7]);
 assert.deepEqual([n(B('rk.g.037')[3], /^v\d/, true), n(B('rk.g.037')[3], /^w\d/, true)], [7, 70]);
 assert.equal(n(B('rk.g.036')[4], /^f\d/, true), 4);
 [2, 3, 4, 5].forEach(i => assert.deepEqual([n(B('rk.g.043')[i], /^h\d/), n(B('rk.g.043')[i], /^h\d/, true)], [100, 12]));
 assert.deepEqual(A('rk-eierdozen').map(s => n(s, /^e\d-/, true)), [60, 60, 54, 54]);
 A('rk-broodjes').forEach(s => assert.equal(n(s, /^b\d/), 30)); A('rk-koekjes').forEach(s => assert.equal(n(s, /^k\d/), 12));
 A('rk-samen-delen').forEach(s => assert.equal(10 * n(s, /^t\d/) + n(s, /^e\d/), 84));
 A('rk-rest-te-groot').forEach(s => assert.equal(n(s, /^e\d/), 23)); A('rk-fotoalbum').forEach(s => assert.equal(n(s, /^f\d/), 22));
});

test('verhoudingen en procenten: aantallen en lengtes kloppen met de verhouding', () => {
 const n = (s, begin, vol) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst' && (!vol || (it.kleur === 1 && (it.zicht ?? 1) === 1))).length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes, breed = (s, begin) => s.items.filter(it => begin.test(it.id) && it.soort === 'stuk').reduce((t, it) => t + it.b, 0), kleur = (s, begin, tint) => s.items.filter(it => begin.test(it.id) && it.soort === 'fiche' && (it.tint || 1) === tint).length;
 const gelijk = (a, b, naam) => assert.ok(Math.abs(a - b) < 1e-6, `${naam}: ${a} is niet ${b}`);
 B('rk.v.001').forEach(s => assert.deepEqual([n(s, /^r\d/), n(s, /^b\d/)], [6, 9]));
 assert.deepEqual([0, 1, 2, 3, 4].map(i => [1, 2].map(t => kleur(B('rk.v.002')[i], /^[fepx]/, t))), [[6, 9], [30, 45], [30, 45], [11, 14], [11, 14]]);
 assert.deepEqual([0, 3, 4].map(i => [n(B('rk.v.003')[i], /^s\d/), n(B('rk.v.003')[i], /^m\d/)]), [[4, 6], [12, 18], [6, 9]]);
 assert.deepEqual([n(B('rk.v.004')[1], /^b\d/), n(B('rk.v.004')[3], /^m\d/), n(B('rk.v.004')[4], /^b\d/, true)], [12, 9, 5]);
 const hoog = (s, k) => s.items.filter(it => new RegExp(`^(s|u)${k}`).test(it.id)).reduce((t, it) => t + it.h, 0), f = B('rk.v.005')[3]; gelijk(hoog(f, 'b') / hoog(f, 'a'), 33 / 19, 'fietshuur'); gelijk((hoog(f, 'c') + hoog(f, 'd')) / hoog(f, 'a'), 2, 'dubbel');
 assert.equal(n(B('rk.v.022')[2], /^d\d/) * 375, 1875);
 B('b.quantity').forEach(s => assert.equal(n(s, /^g\d/), 12)); assert.equal(n(B('b.quantity')[3], /^g\d/, true), 3);
 assert.deepEqual([1, 3].map(i => n(B('rk.v.007')[i], /^k\d/)), [35, 49]);
 gelijk(breed(B('rk.v.008')[1], /^q\d/) / breed(B('rk.v.008')[1], /^p\d/), 24 / 40, 'plank');
 gelijk(breed(B('rk.v.014')[3], /^b\d/) / breed(B('rk.v.014')[3], /^oud$/), 1.375, 'toename'); gelijk(breed(B('rk.v.015')[1], /^n\d/) / breed(B('rk.v.015')[1], /^o\d/), 26400 / 19200, 'bepalen'); gelijk(breed(B('rk.v.016')[3], /^nw|^o$/) * 1.375, breed(B('rk.v.016')[3], /^n\d/), 'terugrekenen');
 const q = B('rk.v.017'); gelijk(breed(q[3], /^c$/) / breed(q[3], /^a$/), .9375, 'na elkaar'); gelijk(breed(q[3], /^bh$/) / breed(q[3], /^a$/), 1.25, 'eerst + 25%');
 assert.deepEqual([n(B('rk.v.018')[2], /^h\d/), n(B('rk.v.018')[2], /^h\d/, true), n(B('rk.v.018')[4], /^h\d/)], [100, 25, 40]);
 assert.deepEqual([0, 3].map(i => [n(A('rk-pizzatafels')[i], /^m\d/), n(A('rk-pizzatafels')[i], /^p\d/)]), [[5, 2], [15, 6]]);
 A('rk-kaarten-delen').forEach(s => assert.equal(n(s, /^k\d/), 18)); assert.equal(A('rk-reep-stroken')[2].items.filter(it => /^c\d/.test(it.id) && it.tint === 2).length, 20);
 assert.deepEqual([n(A('rk-verfpotjes')[3], /^v\d/), n(A('rk-verfpotjes')[3], /^v\d/, true)], [12, 3]);
 const bal = A('rk-sneeuwbal')[3].items, vlak = id => bal.find(it => it.id === id).straal ** 2; gelijk(vlak('b2') / vlak('b0'), 9 / 4, 'sneeuwbal');
 A('rk-robothond').forEach(s => assert.equal(n(s, /^h\d/), 100));
});

test('snelheid, geld en schaal: lengtes, munten en blokken kloppen', () => {
 const n = (s, begin) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst').length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes, item = (s, id) => s.items.find(it => it.id === id), breed = (s, begin) => s.items.filter(it => begin.test(it.id) && it.soort === 'stuk').reduce((t, it) => t + it.b, 0);
 const gelijk = (a, b, naam) => assert.ok(Math.abs(a - b) < 1e-6, `${naam}: ${a} is niet ${b}`), munten = (s, begin) => Math.round(s.items.filter(it => begin.test(it.id) && it.soort === 'fiche').reduce((t, it) => t + Number(it.t.replace('€ ', '').replace(',', '.')), 0) * 100) / 100;
 gelijk(breed(B('rk.v.024')[3], /^t0$/) / breed(B('rk.v.024')[3], /^o1$/), 20 / 60, 'tijd');
 B('rk.v.025').forEach(s => assert.equal(n(s, /^n\d/), 16));
 gelijk(breed(B('rk.v.023')[2], /^a\d/) / breed(B('rk.v.023')[2], /^bo$/), 1500 / 750, 'havermout'); assert.equal(n(B('rk.v.023')[4], /^b\d/), 4);
 gelijk(breed(B('rk.v.026')[2], /^d\d/) / breed(B('rk.v.026')[2], /^e$/), 1.1, 'koers'); gelijk(breed(B('rk.v.026')[3], /^od$/) / breed(B('rk.v.026')[1], /^(e|k)$/), 52.25 / 50, 'dollar');
 assert.equal(munten(B('rk.m.023')[3], /^m\d/), 3.65); assert.equal(munten(A('rk-doortellen')[3], /^m\d/), 3.2);
 const b = B('rk.m.024'); gelijk(breed(b[1], /^[bi]$/) / breed(b[0], /^b$/), 53.5 / 35, 'inkomsten'); gelijk(breed(b[3], /^(b|v|d)$/), breed(b[1], /^[bi]$/), 'niets verdwenen'); gelijk(breed(b[4], /^pr$/) / breed(b[4], /^b$/), 24 / 21.5, 'proefdruk');
 assert.equal(n(B('rk.v.019')[2], /^(e\d|echt)/) * 25000, 100000);
 const d = B('rk.v.020')[3], lang = id => { const l = item(d, id); return Math.hypot(l.x2 - l.x1, l.y2 - l.y1); }; gelijk(lang('de') / lang('ab'), 1.5, 'DE : AB'); gelijk(lang('ef') / lang('bc'), 1.5, 'EF : BC'); gelijk((lang('kop') + lang('half')) / lang('ef'), 1, 'EF');
 assert.deepEqual([1, 2, 3].map(i => n(B('rk.v.021')[i], /^b\d/)), [3, 9, 27]);
 const k = B('rk.m.036')[4], f = id => item(k, id); assert.deepEqual([f('k').b / f('g').b, f('k').h / f('g').h, f('f').b / f('g').b, f('f').h / f('g').h].map(v => Math.round(v * 100) / 100), [.5, .5, .5, .7]);
 assert.deepEqual([1, 2].map(i => n(A('rk-speelgoedauto')[i], /^a\d/)), [50, 50]); assert.equal(n(A('rk-tegelfactor')[3], /^t\d/), 16); assert.equal(n(A('rk-festivalmunten')[3], /^e\d/), 12);
});

test('maten en tijd: blokjes, peilen en wijzers kloppen', () => {
 const n = (s, begin) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst').length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes, item = (s, id) => s.items.find(it => it.id === id), gelijk = (a, b, naam) => assert.ok(Math.abs(a - b) < 1e-6, `${naam}: ${a} is niet ${b}`);
 const som = (s, begin) => s.items.filter(it => begin.test(it.id) && it.soort === 'stuk').reduce((t, it) => t + Number(it.t), 0);
 assert.equal(som(B('rk.m.003')[2], /^d\d/), 160); assert.equal(som(B('rk.m.003')[3], /^c\d/), 80); assert.equal(som(B('rk.m.004')[1], /^h\d/), 1000); assert.equal(som(B('rk.m.004')[2], /^g\d/), 16000);
 const v = B('rk.m.005')[3]; gelijk(item(v, 'a').v + item(v, 'bij').h / item(v, 'a').h, .9275, 'liter');
 assert.equal(n(B('rk.m.006')[1], /^c\d/), 100); assert.equal(som(B('rk.m.006')[2], /^d\d/), 1600); assert.equal(som(B('rk.m.006')[3], /^o\d/), 800);
 assert.equal(n(B('rk.m.007')[0], /^k\d/), 16); gelijk(item(B('rk.m.007')[3], 'h').v / item(B('rk.m.007')[3], 'g').v, 2, 'ml');
 // Wijzers: de hoek in graden vanaf de 12, met de klok mee.
 const hoek = (s, id) => { const l = item(s, id); return Math.round(((Math.atan2(l.x2 - l.x1, l.y1 - l.y2) * 180 / Math.PI + 360) % 360) * 10) / 10; };
 assert.deepEqual([hoek(B('rk.m.020')[0], 'klku'), hoek(B('rk.m.020')[0], 'klkm')], [97.5, 90]);
 assert.deepEqual(A('rk-lesuur').map(s => hoek(s, 'klkm')), [300, 300, 0, 120]); A('rk-rondjes').forEach(s => assert.equal(hoek(s, 'klku'), 240));
 const L = B('rk.m.021')[4], px = (item(L, 'h2').x2 - item(L, 'h2').x1) / 120, duur = id => (item(L, id).x2 - item(L, id).x1) / px; gelijk(duur('h1'), 19, 'sprong 1'); gelijk(duur('h3'), 14, 'sprong 3');
 B('rk.m.022').forEach(s => assert.deepEqual(s.items.filter(it => /^c1-/.test(it.id)).map(it => it.t), ['28', '29', '1', '2', '3', '4', '5']));
 assert.equal(new Date(Date.UTC(2028, 1, 27)).getUTCDay(), 0); assert.equal(new Date(Date.UTC(2028, 1, 32)).getUTCDate(), 3);
 assert.deepEqual([2, 3].map(i => n(A('rk-plaatsje')[i], /^t\d/)), [100, 100]); assert.equal(n(A('rk-meetstokken')[2], /^d\d/), 30); assert.equal(n(A('rk-literpak')[1], /^l\d/), 10); assert.deepEqual([1, 2].map(i => [n(A('rk-pannetje')[i], /^b\d/), item(A('rk-pannetje')[i], 'pan').v]), [[10, 1], [4, .4]]);
});

test('omtrek, oppervlakte en cirkel: vakjes tellen en randen meten', () => {
 const n = (s, begin, f = () => true) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst' && f(it)).length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes, item = (s, id) => s.items.find(it => it.id === id), gelijk = (a, b, naam) => assert.ok(Math.abs(a - b) < 1e-6, `${naam}: ${a} is niet ${b}`);
 const lang = l => Math.hypot(l.x2 - l.x1, l.y2 - l.y1), rand = (s, begin) => s.items.filter(it => begin.test(it.id) && it.soort === 'lijn').reduce((t, l) => t + lang(l), 0);
 const vlak = p => Math.abs(p.reduce((t, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return t + x * b - a * y; }, 0)) / 2;
 const o = B('rk.m.011'); gelijk(rand(o[3], /^w/) / lang(item(o[3], 'wo')), 38 / 11, 'omtrek'); gelijk(rand(o[1], /^[or]2$/), rand(o[3], /^w/) / 2, 'halve omtrek');
 assert.deepEqual([n(B('rk.m.012')[1], /^v\d/), n(B('rk.m.012')[3], /^v\d/, it => it.tint === 2)], [35, 14]);
 const d = B('rk.m.013'), heel = d[2].items.filter(it => it.soort === 'veelhoek').reduce((t, it) => t + vlak(it.punten), 0), u = d[1].items.find(it => it.id === 'd1').punten; gelijk(vlak(u) / heel, .5, 'driehoek'); gelijk(vlak(item(d[1], 'd2').punten), vlak(u), 'gelijke driehoeken'); gelijk(item(d[2], 'rh').b * item(d[2], 'rh').h, heel, 'rechthoek');
 assert.deepEqual([n(B('rk.m.014')[0], /^v\d/, it => it.kleur), n(B('rk.m.014')[1], /^v\d/, it => it.tint === 2), n(B('rk.m.014')[3], /^v\d/, it => it.kleur && it.tint === 2)], [42, 6, 10]);
 const z = B('rk.m.015')[2]; gelijk(item(z, 'k1').b / item(z, 'l1').b, 7 / 12, 'lint');
 const v = B('rk.m.016')[3]; assert.deepEqual([n(v, /^a\d/), n(v, /^b\d/)], [24, 24]); gelijk(rand(v, /^ra/) / rand(v, /^rb/), 22 / 20, 'randen');
 const r = B('rk.m.029')[4]; gelijk(item(r, 'c').straal / item(r, 'c2').straal, 9 / 10, 'stralen');
 const c = B('rk.m.039'); gelijk(lang(item(c[1], 'uit')) / lang(item(c[1], 'd')), Math.PI, 'omtrek cirkel'); assert.equal(n(c[4], /^p\d/), 12); gelijk(item(c[4], 'rh').b * item(c[4], 'rh').h, Math.PI * item(c[4], 'p0').straal ** 2, 'oppervlakte cirkel');
 assert.equal(n(A('rk-gymmatten')[3], /^m\d/), 18); assert.equal(n(A('rk-zwembad')[3], /^g\d/, it => it.tint !== 2), 24); A('rk-tegelpad').forEach(s => assert.equal(n(s, /^t\d/), 24));
 const w = A('rk-weitje'); [5, 8, 9].forEach((k, i) => { assert.equal(n(w[i], /^w\d/, it => it.zicht !== 0), k); gelijk(rand(w[i], /^h/), 12 * 30, 'hek'); });
 const b = A('rk-boterham'); gelijk(vlak(item(b[2], 'd1').punten), vlak(item(b[3], 'd1').punten), 'boterham');
});

test('inhoud en ruimtefiguren: blokken, plakken en vlakken kloppen', () => {
 const n = (s, begin, f = () => true) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst' && f(it)).length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes, item = (s, id) => s.items.find(it => it.id === id), gelijk = (a, b, naam) => assert.ok(Math.abs(a - b) < 1e-6, `${naam}: ${a} is niet ${b}`);
 const vlak = p => Math.abs(p.reduce((t, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return t + x * b - a * y; }, 0)) / 2, breed = it => it.punten[1][0] - it.punten[0][0], hoog = it => it.punten[1][1] - it.punten[2][1];
 assert.equal(n(B('rk.m.017')[1], /^k\dv$/), 10); assert.equal(n(B('rk.m.017')[3], /^s\dv$/), 2); gelijk(breed(item(B('rk.m.017')[0], 'dv')) / hoog(item(B('rk.m.017')[0], 'dv')), 2.5 / 2, 'balk');
 [0, 3].forEach(i => assert.equal(n(B('rk.m.018')[i], /^t\d/), 6)); const t = item(B('rk.m.018')[1], 't0').punten; gelijk((t[1][0] - t[0][0]) / (t[0][1] - t[2][1]), 5 / 3, 'driehoek');
 assert.deepEqual([n(B('rk.m.019')[1], /^u\d/), n(B('rk.m.019')[2], /^w\d/)], [6, 6]); gelijk(vlak(item(B('rk.m.019')[0], 'gv').punten) / vlak(item(B('rk.m.019')[0], 'kv').punten), 16 / 4, 'kubussen'); gelijk(vlak(item(B('rk.m.019')[3], 'vl').punten), vlak(item(B('rk.m.019')[3], 'kb').punten), 'plek onder de kleine kubus');
 const k = item(B('rk.m.040')[0], 'kl').punten; gelijk((k[0][1] - k[1][1]) / (k[2][0] - k[1][0]), 8 / 3, 'kegel'); assert.equal(n(B('rk.m.040')[3], /^p\d/), 3);
 B('rk.m.031').slice(1).forEach((s, i) => assert.deepEqual([n(s, /^p0-/), n(s, /^p1-/)], [3, i ? 2 : 0])); assert.deepEqual(['a', 'b', 'c'].map(q => n(B('rk.m.031')[0], new RegExp(`^${q}\\dv$`))), [3, 1, 2]);
 // De uitslag heeft 6 vlakken. Dicht hebben ze alle zes een andere plek.
 B('rk.m.032').forEach(s => assert.equal(n(s, /^[a-f]$/), 6)); const plek = B('rk.m.032')[4].items.filter(it => /^[a-f]$/.test(it.id)).map(it => it.punten.map(p => p.map(Math.round).join()).sort().join(' ')); assert.equal(new Set(plek).size, 6);
 const mis = A('rk-vouw-mislukt')[3], pl = id => item(mis, id).punten.map(p => p.map(Math.round).join()).sort().join(' '); assert.equal(pl('D'), pl('C'));
 assert.deepEqual(A('rk-suikerklontjes').map(s => n(s, /^k\d+v$/)), [5, 15, 30, 30]); assert.equal(n(A('rk-sneetjes')[3], /^p\dv$/), 10);
 gelijk(A('rk-cadeau')[2].items.filter(it => /^u/.test(it.id)).reduce((q, it) => q + it.b * it.h, 0) / 26 ** 2, 22, 'papier');
});

test('hoeken, symmetrie en Pythagoras: graden, plekken en oppervlaktes kloppen', () => {
 const n = (s, begin, f = () => true) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst' && f(it)).length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes, item = (s, id) => s.items.find(it => it.id === id), gelijk = (a, b, naam) => assert.ok(Math.abs(a - b) < 1e-6, `${naam}: ${a} is niet ${b}`);
 const vlak = p => Math.abs(p.reduce((t, [x, y], i) => { const [a, b] = p[(i + 1) % p.length]; return t + x * b - a * y; }, 0)) / 2, lang = l => Math.hypot(l.x2 - l.x1, l.y2 - l.y1), graden = s => Math.round((s.tot - s.van) * 100) / 100;
 // Plek op het rooster, teruggerekend uit de plek op het vel.
 const plek = (s, id) => { const a = item(s, 'as'), p = item(s, id); return [(p.x - a.x) / a.cel + a.minx, a.maxy - (p.y - a.y) / a.cel].map(v => Math.round(v * 100) / 100); };
 assert.deepEqual([graden(item(B('rk.m.026')[0], 's1')), graden(item(B('rk.m.026')[0], 's2')), graden(item(B('rk.m.026')[3], 's2'))], [80, 40, 40]);
 const b2 = item(B('rk.m.027')[3], 'b2'); gelijk(Math.atan2(b2.y1 - b2.y2, b2.x1 - b2.x2) * 180 / Math.PI, 35, 'gemeten hoek'); assert.equal(graden(item(B('rk.m.027')[3], 's')), 35);
 const h = B('rk.m.028')[1]; assert.deepEqual(['m1', 'm2', 'm3'].map(id => graden(item(h, id))), [48, 57, 75]); const d = item(h, 'd').punten, hk = (p, q, r) => { const a = Math.atan2(q[1] - p[1], q[0] - p[0]), b = Math.atan2(r[1] - p[1], r[0] - p[0]); return Math.abs(a - b) * 180 / Math.PI; }; gelijk(hk(d[0], d[1], d[2]), 48, 'hoek A');
 assert.deepEqual(['a', 'b', 'c'].map(id => plek(B('rk.m.042')[3], id)), [[1, 1], [5, 1], [5, 4]]);
 assert.equal(n(B('rk.m.033')[3], /^s\d/, it => it.tint === 1), 3); assert.equal(n(B('rk.m.033')[3], /^s\d/, it => it.tint === 2), 2);
 assert.deepEqual(['p', 'q'].map(id => plek(B('rk.m.034')[3], id)), [[6, 2], [2, 2]]); assert.deepEqual(['p', 'q'].map(id => plek(B('rk.m.035')[3], id)), [[4, 1], [-1, 4]]); gelijk(lang(item(B('rk.m.035')[3], 's1')), lang(item(B('rk.m.035')[3], 's2')), 'afstand tot het draaipunt');
 const p = B('rk.m.037')[2], q = id => vlak(item(p, id).punten); gelijk(q('qa') + q('qb'), q('qc'), 'Pythagoras'); gelijk(q('qa') / q('qb'), 81 / 144, 'vierkanten');
 const t = B('rk.m.038')[3]; gelijk(lang(item(t, 'ov')) / lang(item(t, 'aa')), 5 / 12, 'tangens'); assert.ok(Math.abs(graden(item(t, 's')) - Math.atan(5 / 12) * 180 / Math.PI) < .01);
 assert.deepEqual(A('rk-laptop').map(s => graden(item(s, 's'))), [40, 90, 130, 180]); assert.deepEqual(['p1', 'p2', 'r'].map(id => graden(item(A('rk-taart-360')[2], id))), [90, 150, 120]);
 const l = A('rk-latjes')[2]; gelijk(lang(item(l, 'a')) / lang(item(l, 'c')), 3 / 6, 'latje a'); gelijk(lang(item(l, 'b')) / lang(item(l, 'c')), 5 / 6, 'latje b');
 A('rk-tegels-verhuizen').forEach(s => assert.deepEqual([n(s, /^a\d/), n(s, /^b\d/)], [9, 16])); assert.equal(n(A('rk-stappen-tellen')[2], /^p\d/), 4);
 A('rk-inktvlek').slice(1).forEach(s => [0, 1, 2].forEach(i => gelijk(200 - item(s, 'l' + i).x, item(s, 'r' + i).x - 200, 'vlek')));
});

test('tabellen, groei en patronen: cellen, stapels en balken kloppen', () => {
 const n = (s, begin) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst').length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes, item = (s, id) => s.items.find(it => it.id === id), gelijk = (a, b, naam) => assert.ok(Math.abs(a - b) < 1e-6, `${naam}: ${a} is niet ${b}`), getal = t => Number(t.replace('−', '-'));
 B('c.read').forEach(s => [1, 2, 3, 4, 5, 6].forEach(k => assert.equal(getal(item(s, `t1-${k}`).t), 2 * getal(item(s, `t0-${k}`).t)))); assert.equal(item(B('rk.b.001')[3], 'c2-0').t + item(B('rk.b.001')[3], 'c2-1').t, '09:3514');
 gelijk(item(B('rk.b.002')[2], 'bd').b / item(B('rk.b.002')[2], 'bv').b, 128 / 213, 'bezoekers'); gelijk(item(B('rk.b.002')[3], 'gat').b / item(B('rk.b.002')[3], 'bv').b, 85 / 213, 'verschil');
 const rij = {}; B('rk.b.003')[3].items.filter(it => /^s\d/.test(it.id)).forEach(it => { rij[it.y1] = (rij[it.y1] || 0) + 1; }); assert.deepEqual(Object.keys(rij).map(Number).sort((a, b) => a - b).map(y => rij[y]), [2, 1, 2]);
 assert.deepEqual([1, 2, 3, 4].map(k => getal(item(B('c.fill')[3], `t1-${k}`).t)), [2, -3, -8, -13]);
 const g = B('rk.b.016')[3]; [1, 2, 3].forEach(i => gelijk(item(g, 'g' + i).v / item(g, 'g' + (i - 1)).v, .5, 'halveren'));
 assert.deepEqual([1, 2].map(i => n(B('rk.b.017')[i], /^k\d-/)), [8, 16]); assert.deepEqual([0, 1, 2, 3].map(i => Math.round(item(B('rk.b.017')[4], 's' + i).h / 8.5)), [2, 16, 2, 4]);
 B('rk.b.018').forEach(s => assert.equal(n(s, /^b\d/), 36)); assert.deepEqual([1, 2].map(i => n(B('rk.b.018')[i], /^m\d/)), [3, 6]);
 assert.deepEqual([0, 1, 2, 3].map(k => n(B('rk.b.033')[2], new RegExp(`^f${k}-`))), [6, 9, 12, 15]); assert.deepEqual([0, 1, 2, 3].map(k => n(B('rk.b.034')[3], new RegExp(`^t${k}-`))), [4, 7, 10, 13]);
 const w = B('rk.b.040')[3], lang = b => w.items.filter(it => b.test(it.id) && it.soort === 'stuk').reduce((t, it) => t + it.b, 0); gelijk(lang(/^b\d/) / lang(/^c\d/), 11 / 9, 'routes');
 assert.deepEqual(A('rk-lucifers').map(s => n(s, /^(l0|[abc]\d)$/)), [4, 7, 10, 13]); A('rk-koekjes-delen').forEach(s => assert.equal(n(s, /^ko\d/), 12)); assert.deepEqual([1, 2, 3, 4].map(k => n(A('rk-kwadraten')[1], new RegExp(`^q${k}-`))), [1, 4, 9, 16]);
 assert.deepEqual(A('rk-emmer').map(s => Math.round(item(s, 'em').v * 13)), [2, 5, 8, 11, 11]);
});

test('grafieken en kans: punten staan goed en uitkomsten zijn te tellen', () => {
 const n = (s, begin, f = () => true) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst' && f(it)).length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes, item = (s, id) => s.items.find(it => it.id === id), gelijk = (a, b, naam) => assert.ok(Math.abs(a - b) < 1e-6, `${naam}: ${a} is niet ${b}`), rond = v => Math.round(v * 100) / 100;
 const op = (s, x, y) => { const g = s.items.find(it => it.soort === 'grafiek'); return [g.minx + (x - g.x) / g.b * (g.maxx - g.minx), g.miny + (g.y + g.h - y) / g.h * (g.maxy - g.miny)].map(rond); }, punt = (s, id) => op(s, item(s, id).x, item(s, id).y);
 assert.equal(n(B('rk.b.005')[1], /^r\d/), 6); assert.equal(n(B('rk.b.005')[1], /^s\d/), 7); assert.deepEqual(punt(B('rk.b.006')[3], 'p'), [4, 2]); assert.deepEqual([1, 2, 3].map(i => punt(B('c.point')[i], 'b')), [[0, 0], [5, 0], [5, 3]]);
 // De grafiek van c.interpret gaat echt door (4, 4) en de hoogste waarde tussen 8 en 20 is 7.
 const eind = (s, begin) => s.items.filter(it => begin.test(it.id) && it.soort === 'lijn').flatMap(l => [op(s, l.x1, l.y1), op(s, l.x2, l.y2)]); assert.ok(eind(B('c.interpret')[3], /^k\d/).some(([x, y]) => x === 4 && y === 4));
 const t = B('rk.b.011')[3], alle = eind(t, /^k\d/); assert.equal(Math.max(...alle.filter(([x]) => x >= 8 && x <= 20).map(q => q[1])), 7); assert.ok(Math.max(...alle.map(q => q[1])) > 7); assert.deepEqual(punt(t, 't'), [14, 7]);
 assert.deepEqual([0, 1, 2].map(i => punt(B('rk.b.012')[2], 't' + i)[0]), [2, 6, 10]); const top = Math.max(...eind(B('rk.b.012')[2], /^k\d/).map(q => q[1])); [0, 1, 2].forEach(i => assert.equal(punt(B('rk.b.012')[2], 't' + i)[1], top));
 const v = B('rk.b.013')[3]; assert.deepEqual([punt(v, 'a'), punt(v, 'b')], [[12, 30], [20, 18]]); assert.equal(n(v, /^sv\d/), 8); const a = B('rk.b.019')[4]; assert.deepEqual(['t1', 't2', 'd'].map(id => punt(a, id)), [[4, 12], [16, 12], [10, 4]]); assert.deepEqual([eind(a, /^am$/), eind(a, /^mid$/)[0][1]], [[[16, 8], [16, 12]], 8]);
 assert.deepEqual(['p1', 's', 'p2'].map(id => punt(B('rk.b.022')[3], id)), [[10, 12], [10.5, 14], [11, 16]]);
 [0, 1, 2].forEach(i => assert.deepEqual([n(B('rk.b.030')[i], /^f\d/), n(B('rk.b.030')[i], /^f\d/, it => it.t === '★')], [12, 3])); gelijk(item(B('rk.b.030')[3], 'b1').b / item(B('rk.b.030')[3], 'b0').b, 3 / 12, 'kans');
 assert.deepEqual([n(B('rk.b.031')[2], /^h\d/), n(B('rk.b.031')[2], /^h\d/, it => it.t === '8' && it.tint === 3), n(B('rk.b.031')[2], /^h\d/, it => it.t === '8')], [36, 5, 5]); [2, 3].forEach(i => assert.equal(n(B('rk.b.032')[i], /^m\d/), 12));
 const berg = A('rk-bergtocht')[2], bg = berg.items.filter(it => /^bg\d/.test(it.id)); assert.ok(bg.some(l => l.x1 === item(berg, 'op').x2 && l.y1 === item(berg, 'op').y2)); assert.deepEqual([1, 2].map(i => n(A('rk-loten')[i], /^eu\d/)), [20, 20]);
 assert.equal(n(A('rk-bad-leeg')[3], /^m\d/), 6); assert.deepEqual(A('rk-ladders').map(s => [n(s, /^a\d/), n(s, /^b\d/)])[0], [8, 4]);
});

test('diagrammen en gemiddelde: staven, sectoren en stapels kloppen', () => {
 const n = (s, begin, f = () => true) => s.items.filter(it => begin.test(it.id) && it.soort !== 'tekst' && f(it)).length, B = id => stappenbeelden.get(id), A = naam => ANIMATIES[naam].scenes, item = (s, id) => s.items.find(it => it.id === id), gelijk = (a, b, naam) => assert.ok(Math.abs(a - b) < 1e-6, `${naam}: ${a} is niet ${b}`), som = (s, begin) => s.items.filter(it => begin.test(it.id) && it.soort === 'fiche').reduce((t, it) => t + Number(it.t), 0);
 assert.deepEqual([som(B('rk.b.020')[3], /^d\d/), som(B('rk.b.020')[3], /^t\d/)], [35, 40]);
 const st = (id, i) => item(B(id)[i], 'st1').h / item(B(id)[i], 'st0').h; gelijk(st('rk.b.021', 0), 5, 'as vanaf 40'); gelijk(st('rk.b.021', 3), 50 / 42, 'as vanaf 0'); gelijk(st('rk.b.025', 0), 3, 'as vanaf 96'); gelijk(st('rk.b.025', 3), 102 / 98, 'as vanaf 0');
 const hoek = (s, id) => item(s, id).tot - item(s, id).van; gelijk(hoek(B('rk.b.023')[1], 'p0') / 360, .2, 'sector'); assert.equal(n(B('rk.b.023')[1], /^p\d/), 5); [40, 30, 20, 10].forEach((v, i) => { gelijk(hoek(B('rk.b.024')[3], 't' + i), v * 3.6, 'genre'); gelijk(item(B('rk.b.024')[2], 's' + i).h, v * 3.2, 'genre'); });
 const g = B('rk.b.026'), kol = s => { const q = {}; s.items.filter(it => /^b\d-/.test(it.id)).forEach(it => { q[it.x] = (q[it.x] || 0) + 1; }); return Object.keys(q).map(Number).sort((a, b) => a - b).map(x => q[x]); }; assert.deepEqual(kol(g[3]), [10, 7, 11, 9, 8]); assert.deepEqual(kol(g[4]), [9, 9, 9, 9, 9]); assert.equal(n(g[1], /^v\d/), 45); assert.equal(new Set(g[4].items.filter(it => /^b\d-/.test(it.id)).map(it => `${it.x} ${it.y}`)).size, 45);
 const opp = s => s.items.filter(it => /^[ke]\d$/.test(it.id)).reduce((t, it) => t + it.h, 0); gelijk(opp(B('rk.b.027')[3]), opp(B('rk.b.027')[0]), 'minuten samen'); gelijk(opp(B('rk.b.027')[0]) / 9, 138, 'minuten');
 assert.deepEqual(B('rk.b.028')[1].items.filter(it => /^k\d/.test(it.id)).sort((a, b) => a.x - b.x).map(it => it.t), ['3', '4', '5', '7', '8', '10']);
 const s = B('rk.b.029')[0], x0 = item(s, 'as-0').x1, u = (item(s, 'as-20').x1 - x0) / 20, w = k => s.items.filter(it => it.soort === 'fiche' && it.id[0] === k).map(it => Math.round(4 + (it.x - x0) / u)); assert.deepEqual([w('a'), w('b')], [[5, 6, 8, 9, 22], [6, 7, 8, 9, 10]]);
 B('rk.b.039').forEach(q => assert.deepEqual([n(q, /^l\d/), n(q, /^l\d/, it => it.tint === 1)], [25, 18]));
 assert.equal(n(A('rk-kring')[1], /^l\d/, it => it.tint === 2) / 20, 90 / 360); A('rk-snoepzakjes').forEach(q => assert.equal(n(q, /^s\d-/), 15)); A('rk-soep').forEach(q => assert.equal(n(q, /^zo\d/), 24)); gelijk(['ma', 'di', 'wo', 'do'].reduce((t, _, i) => t + hoek(A('rk-drie-vragen')[3], 't' + i), 0), 360, 'hele cirkel');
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
