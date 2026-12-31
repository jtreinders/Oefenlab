/* Stemrecht en grondwet. Draai: node --test bronnen/tests/stemrecht-en-grondwet.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import {existsSync, readFileSync} from 'node:fs';
import {stapKlopt, puntenKloppen, klikNamen} from './geschiedenis-hulp.mjs';
import {keur} from './animatie-keuring.mjs';
globalThis.window = globalThis;
globalThis.document ??= {getElementById: () => ({}), addEventListener() {}};
const MAP = new URL('../../site/geschiedenis/stemrecht-en-grondwet/', import.meta.url), laad = f => import(new URL(f, MAP));
const K = await laad('kern.js'), {teken} = await laad('beeld.js'), {WALK, DELEN} = await laad('uitleg.js'), {HULP} = await laad('uitleghulp.js');
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, NV = K.NIVEAUS.map(n => n.id);
const goed = b => { const T = teken(b); for (const t of [0, .5, 2.5, 6, 30]) { const s = T.vast + (T.los?.(t) || '') + T.label; assert.ok(!/NaN|undefined|Infinity|null/.test(s), JSON.stringify(b)); for (const [, px] of s.matchAll(/font-size="([\d.]+)"/g)) assert.ok(+px >= 15); } assert.ok(T.label.length > 20); };
const man = (leeftijd, stand, plaats = 'dorp') => ({sexe: 'm', leeftijd, stand, plaats}), vrouw = (...a) => ({...man(...a), sexe: 'v'});

test('kiesrecht per jaar', () => {
  assert.equal(K.mag(man(23, 2), 1850).stem, true); assert.equal(K.mag(man(22, 3), 1850).stem, false); assert.equal(K.mag(man(40, 2, 'stad'), 1850).stem, false); assert.equal(K.mag(vrouw(40, 3), 1850).stem, false);
  assert.equal(K.mag(man(25, 1), 1900).stem, true); assert.equal(K.mag(man(25, 0), 1900).stem, false); assert.equal(K.mag(man(24, 3), 1900).stem, false);
  assert.equal(K.mag(man(25, 0), 1918).stem, true); assert.deepEqual([K.mag(vrouw(30, 0), 1918).stem, K.mag(vrouw(30, 0), 1918).kiesbaar], [false, true]);
  assert.equal(K.mag(vrouw(25, 0), 1922).stem, true); assert.equal(K.mag(vrouw(22, 0), 1946).stem, false); assert.equal(K.mag(vrouw(21, 0), 1967).stem, true); assert.equal(K.mag(vrouw(18, 0), 'nu').stem, true); assert.equal(K.mag(man(17, 3), 'nu').stem, false);
});
test('honderd volwassenen en zetels', () => {
  assert.deepEqual(K.TELLING.map(t => K.kiezers(t).m + K.kiezers(t).v), [5, 6, 7, 25, 33, 50, 100]);
  assert.deepEqual([K.zetels(20, 'gelijk').district, K.zetels(20, 'gelijk').evenredig, K.zetels(20, 'bijelkaar').district], [0, 4, 4]);
  for (let n = 0; n <= 50; n++) for (const v of ['gelijk', 'bijelkaar']) assert.equal(K.zetels(n, v).d.reduce((a, b) => a + b), n);
});
for (const nv of NV) for (const L of K.levelsVoor(nv)) test(`vragen ${nv} ${L.id}`, () => {
  const r = toeval(41), gezien = new Set();
  for (let i = 0; i < 150; i++) {
    const Q = K.maakVraag(L.id, nv, r), t = JSON.stringify(Q); gezien.add(Q.prompt + (Q.groot || ''));
    assert.ok(!/NaN|undefined|Infinity/.test(t) && Q.samen && Q.tag, t);
    for (const s of Q.stappen) { assert.ok(s.hint, t);
      if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed) && s.opties.length > 1, t); assert.equal(new Set(s.opties).size, s.opties.length, t); }
      else if (s.soort === 'sorteer' || s.soort === 'klik') stapKlopt(teken, s, {...Q.beeld, open: true}, nv, t);
      else if (s.soort === 'volgorde') assert.ok(s.items.length > 3); else assert.ok(Number.isFinite(s.antwoord), t); }
    let b = {...Q.beeld, open: true}; for (const s of [...Q.stappen, {}]) { goed(b); b = {...b, ...s.toon}; } goed({...b, open: false});
  }
  assert.ok(gezien.size >= 6, `${gezien.size} verschillende vragen`);
});
test('uitleg: elke stap is te tekenen, heeft een onderdeel en hulp', () => {
  assert.equal(new Set(WALK.map(w => w.id)).size, WALK.length);
  for (const w of WALK) { goed(w.b); assert.ok(DELEN.some(d => d.id === w.deel)); const h = HULP[w.id]; assert.ok(h?.snap || h?.meer || h?.geen, w.id); }
  for (const j of K.JAREN) for (const s of ['m', 'v']) for (const st of K.STAND) goed({s: 'persoon', p: {sexe: s, leeftijd: 52, stand: st.id, plaats: 'stad'}, jaar: j.jaar});
  for (const na of [true, false]) goed({s: 'bestuur', na, kies: null}); for (const z of K.ZAKEN) for (const apart of [true, false]) goed({s: 'trias', apart, zaak: z.id});
  for (const x of K.RECHTEN) goed({s: 'recht', id: x.id}); for (const x of K.BOTSING) goed({s: 'bots', id: x.id});
});
test('beelden staan in de map en in bronnen.csv', () => {
  const csv = readFileSync(new URL('beeld/bronnen.csv', MAP), 'utf8');
  for (const f of [...Object.values(K.FOTO).map(f => f.src), 'troelstra', 'kuyper', 'schaepman', 'aletta-jacobs']) { assert.ok(existsSync(new URL(`beeld/${f}.webp`, MAP)), f); assert.ok(csv.includes(`beeld/${f}.webp`), f); }
});
test('hulpanimaties: goedgekeurd en elk precies één keer gebruikt', () => {
  const A = window.UitlegHulp.animaties, tekst = JSON.stringify(HULP).replace(/\\"/g, '"');
  assert.deepEqual([...tekst.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1]).sort(), Object.keys(A).sort());
  for (const [k, a] of Object.entries(A)) try { keur({FASEN: a.fasen, teksten: () => a.teksten, beeld: a.teken}); } catch (e) { throw new Error(`${k}: ${e.message}`); }
});
test('bij de stembus: elk jaar komt er één persoon bij', () => {
  assert.deepEqual(K.RIJJAREN.map(j => K.RIJ.filter(p => K.mag(p, j).stem).length), [2, 3, 4, 5, 6]);
  for (const jaar of K.RIJJAREN) { for (const p of K.RIJ) assert.equal(Boolean(K.waaromNiet(p, jaar)), !K.mag(p, jaar).stem); goed({s: 'rij', jaar, mee: [0, 4], klaar: true, klik: true}); }
});
test('weegschaal en schema zijn te bedienen', () => {
  for (const b of K.BOTSING) { assert.equal(K.ARGUMENT[b.id].a.length, 3); assert.equal(K.ARGUMENT[b.id].b.length, 3); for (const gewicht of [[0, 0], [3, 0], [1, 3]]) goed({s: 'bots', id: b.id, gewicht}); }
  for (const na of [true, false]) assert.equal(klikNamen(teken({s: 'bestuur', na, klik: true})).length, 11);
});
puntenKloppen(teken, K.PUNT, 'gt', foto => ({s: 'foto', foto}));
