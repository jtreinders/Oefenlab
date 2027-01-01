/* Argumenteren (Nederlands). Draai: node --test bronnen/tests/argumenteren.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {stapKlopt} from './geschiedenis-hulp.mjs';
import {keur} from './animatie-keuring.mjs';
globalThis.window = globalThis;
globalThis.document ??= {getElementById: () => ({}), addEventListener() {}};
const MAP = new URL('../../site/nederlands/argumenteren/', import.meta.url), laad = f => import(new URL(f, MAP));
const K = await laad('kern.js'), {teken, PUNT} = await laad('beeld.js'), {WALK, DELEN, breuk} = await laad('uitleg.js'), {HULP} = await laad('uitleghulp.js');
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, NV = K.NIVEAUS.map(n => n.id);
/** Tekenbaar op elk moment, letters van 15 px of meer, tekst binnen het beeld (geschatte breedte). */
const goed = b => { const T = teken(b); for (const t of [0, .5, 1.2, 2.5, 6, 30]) { const s = T.vast + (T.los?.(t) || '') + (T.boven || '') + T.label; assert.ok(!/NaN|undefined|Infinity|null/.test(s), JSON.stringify(b) + s.match(/.{60}(NaN|undefined|Infinity|null).{20}/)?.[0]);
  for (const [, x, y, px, a, t] of s.matchAll(/<text x="([\d.-]+)" y="([\d.-]+)" font-size="([\d.]+)" text-anchor="(\w+)"[^>]*>([^<]*)/g)) { assert.ok(+px >= 15); const w = t.length * px * .5, l = a === 'start' ? +x : a === 'end' ? x - w : x - w / 2; if (!(b.s === 'doel' && +x < 0)) assert.ok(l > -3 && l + w < 484 && +y < 332, `${t} valt buiten beeld: ${JSON.stringify(b)}`); } }
  assert.ok(T.label.length > 20); };

test('een argument weghalen: wat blijft er staan?', () => {
  assert.equal(K.valt('enkel', 1, [0]).staat, false);
  assert.deepEqual([K.valt('los', 2, [0]).staat, K.valt('los', 2, [0, 1]).staat], [true, false]);
  assert.deepEqual(K.valt('samen', 2, [1]), {weg: [0, 1], staat: false});
  assert.deepEqual(K.valt('onder', 2, [1]), {weg: [0, 1], staat: false});
  for (const s of Object.keys(K.STRUCT)) assert.equal(K.valt(s, 2, []).staat, true);
});
test('drogredenen: twaalf, elk met drie gesprekken; vmbo krijgt er vier', () => {
  assert.equal(Object.keys(K.DROG).length, 12); assert.equal(K.drogVoor('vmbo').length, 4); assert.equal(K.drogVoor('hv').length, 12);
  for (const k of Object.keys(K.DROG)) { assert.equal(K.GESPREK.filter(g => g.s === k).length, 3, k); for (const nv of NV) if (K.drogVoor(nv).includes(k)) assert.ok(K.drogVoor(nv).filter(x => x !== k && !K.DROG[k].mijd.includes(x)).length >= 2, `${nv} ${k}: te weinig foute antwoorden`); }
});
for (const nv of NV) for (const L of K.levelsVoor(nv)) test(`vragen ${nv} ${L.id}`, () => {
  const r = toeval(41), gezien = new Set();
  for (let i = 0; i < 200; i++) {
    const Q = K.maakVraag(L.id, nv, r), t = JSON.stringify(Q); gezien.add(Q.prompt);
    assert.ok(!/NaN|undefined|Infinity/.test(t) && Q.samen && Q.tag, t);
    for (const s of Q.stappen) { assert.ok(s.hint, t);
      if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed) && s.opties.length === 3, t); assert.equal(new Set(s.opties).size, 3, t); }
      else if (s.soort === 'volgorde') assert.equal(s.items.length, 4); else stapKlopt(teken, s, {...Q.beeld, open: true}, nv, t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { goed(b); b = {...b, ...s.toon}; } goed({...b, open: false});
  }
  assert.ok(gezien.size >= 6, `${gezien.size} verschillende vragen`);
});
test('uitleg: elke stap is te tekenen, heeft een onderdeel en hulp', () => {
  assert.equal(new Set(WALK.map(w => w.id)).size, WALK.length);
  for (const w of WALK) { goed(w.b); const d = DELEN.find(x => x.id === w.deel); assert.ok(d); if (d.min) assert.equal(w.min, d.min, w.id); const h = HULP[w.id]; assert.ok(h?.snap || h?.meer || h?.geen, w.id); }
  for (const k of Object.keys(HULP)) assert.ok(k === 'vervolg' || WALK.some(w => w.id === k), k);
});
test('vrij proberen: elke stand is te tekenen', () => {
  for (const S of K.BOUWSET) for (let i = 0; i < 5; i++) for (let j = 0; j < 5; j++) { const A = [...new Set([i, j, 4])].map(n => S.args[n]); goed({s: 'bouw', st: S.st, args: A.map(([t]) => ({t})), vorm: 'dicht'}); goed({s: 'bouw', st: S.st, args: A.map(([t, k]) => ({t, ...(k === 'sterk' ? {} : {zwak: true, kop: K.KEUR[k][0]})})), weg: A.flatMap((a, n) => a[1] === 'sterk' ? [] : [n])}); }
  for (const u of K.UITSPRAAK) goed({s: 'feit', t: u.t, soort: u.soort});
  for (const x of K.TEGEN) { for (const stand of [undefined, 'raak', 'weer']) goed({s: 'tegen', x, stand}); goed({s: 'gesprek', r: [[0, `${K.zonderPunt(x.st)}, want ${K.klein(x.arg)}`], [1, x.nee]]}); }
  for (const f of K.FRAME) for (const k of ['neutraal', 'boos', 'blij']) goed({s: 'kop', f, k});
  for (const kies of [null, ...PUNT.keys()]) goed({s: 'foto', punten: true, kies: kies ?? undefined});
  for (const k of Object.keys(K.SCHEMA)) goed(breuk(k)); for (const d of Object.values(K.DROG)) assert.ok(d.doel || K.SCHEMA[d.schema]);
  for (const x of K.STRUCTVB) for (const weg of [[], [0], [x.a.length - 1]]) goed({s: 'bouw', st: x.st, args: x.a.map(t => ({t})), vorm: x.s, weg, klik: true});
});
test('beelden staan in de map en in bronnen.csv', () => {
  assert.ok(existsSync(new URL(`img/${K.FOTO.src}.webp`, MAP))); assert.ok(readFileSync(new URL('img/bronnen.csv', MAP), 'utf8').includes(`${K.FOTO.src}.webp`));
});
test('hulpanimaties: goedgekeurd en elk precies één keer gebruikt', () => {
  const A = window.UitlegHulp.animaties, tekst = JSON.stringify(HULP).replace(/\\"/g, '"');
  assert.deepEqual([...tekst.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1]).sort(), Object.keys(A).sort());
  const mis = []; for (const [k, a] of Object.entries(A)) try { keur({FASEN: a.fasen, teksten: () => a.teksten, beeld: a.teken}); } catch (e) { mis.push(`${k}: ${e.message}`); } assert.deepEqual(mis, []);
});
