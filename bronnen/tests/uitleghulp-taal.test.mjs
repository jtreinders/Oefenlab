/* Hulpknoppen in de taallabs (issue #2277): Engels, Frans, Duits en Nederlands op gedeeld/taallab.js.
   Draai: node --test bronnen/tests/uitleghulp-taal.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
import { maakItem, zinTekst } from '../../site/gedeeld/taallab-zin.js';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const SITE = new URL('../../site/', import.meta.url), A = window.UitlegHulp.animaties, LABS = [];
const { anim, Z, breedte } = await import('../../site/gedeeld/taalbeeld.js');
for (const map of ['engels/grammatica/', 'frans/grammatica/', 'duits/grammatica/', 'nederlands/spelling/']) {
  const hulp = new URL(map + 'hulp/', SITE); if (!existsSync(hulp)) continue;
  for (const f of readdirSync(hulp)) LABS.push({ id: map + f, map, d: (await import(new URL(map + f, SITE))).default });
}
const kaal = t => t.replace(/<[^>]+>/g, ' ').replace(/[’]/g, "'").toLowerCase().replace(/[^\p{L}\d' ]/gu, ' ').replace(/\s+/g, ' ').trim();
const teksten = h => Object.entries(h).filter(([k]) => k !== 'vervolg').flatMap(([k, v]) => ['snap', 'meer'].filter(w => v[w]).map(w => [k, w, v[w]]));

test('elk lab met een hulpbestand gebruikt het, en elke stap heeft een tekst of een reden', () => {
  assert.ok(LABS.length);
  for (const { id, d } of LABS) {
    assert.ok(d.hulp, id); const stappen = ['wat', ...d.uitleg.voorbeelden.map(v => v.id), 'zo-doe-je-het', ...(d.uitleg.boom ? ['boom'] : [])];
    assert.deepEqual(Object.keys(d.hulp).filter(k => k !== 'vervolg').sort(), stappen.sort(), id); assert.ok(teksten(d.hulp).length, `${id}: geen enkele hulptekst`);
  }
});
test('hulpteksten zijn kort en hebben een animatie', () => {
  for (const { id, d } of LABS) for (const [k, w, t] of teksten(d.hulp)) {
    const n = kaal(t).split(' ').length; assert.ok(n >= 25 && n <= 100, `${id} ${k} ${w}: ${n} woorden`);
    assert.match(t, /data-uh-anim="/, `${id} ${k} ${w}: geen animatie`);
  }
});
test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN, en ze wordt één keer gebruikt', () => {
  const gebruikt = LABS.flatMap(l => teksten(l.d.hulp).flatMap(([, , t]) => [...t.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1])));
  assert.equal(new Set(gebruikt).size, gebruikt.length); assert.deepEqual(Object.keys(A).sort(), gebruikt.sort());
  for (const [k, a] of Object.entries(A)) {
    const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst);
    try { keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); } catch (e) { throw new Error(`${k}: ${e.message}`); }
  }
});
test('kaartjes blijven op het vel', () => {
  for (const [k, a] of Object.entries(A)) for (let i = 0; i < a.fasen; i++)
    for (const [, x, , b] of a.teken(i / (a.fasen - 1)).svg.matchAll(/data-soort="woord"[^>]*translate\(([\d.-]+) ([\d.-]+)\)"><rect x="-([\d.]+)"/g)) assert.ok(+x - b >= 0 && +x + +b <= 360, `${k} beeld ${i + 1}: kaartje buiten beeld`);
});
test('een hulptekst of animatie verklapt geen oefenzin', () => {
  const mis = [];
  for (const { id, d } of LABS) {
    const tekst = ` ${teksten(d.hulp).map(([, , t]) => { const n = [...t.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1]).filter(k => A[k]); return kaal(t) + ' | ' + n.flatMap(k => Array.from({ length: A[k].fasen }, (_, i) => { const b = A[k].teken(i / (A[k].fasen - 1)); return kaal(b.tekst) + ' | ' + rijen(b.svg); })).join(' | '); }).join(' | ')} `;
    for (const s of d.stappen) s.zinnen.forEach((z, i) => { const zin = kaal(zinTekst(maakItem(s, z, i), true)); if (zin.split(' ').length >= 3 && tekst.includes(` ${zin} `)) mis.push(`${id}: ${zin}`); });
  }
  assert.deepEqual(mis, [], 'oefenzinnen die in de hulp staan');
});
/* De woordkaartjes per rij, van links naar rechts, als zin. Vaste stukjes (een uitgang) horen aan het vorige kaartje. */
function rijen(svg) {
  const r = {}; for (const [, x, y, b, t] of svg.matchAll(/data-soort="woord"[^>]*translate\(([\d.-]+) ([\d.-]+)\)"><rect x="-([\d.]+)"[^>]*\/>(?:<text[^>]*>([^<]*)<)?/g)) (r[y] ??= []).push([+x - b, +x + +b, t || '']);
  return Object.values(r).map(l => { l.sort((p, q) => p[0] - q[0]); return kaal(l.reduce((s, [a, , t], i) => s + (i && a - l[i - 1][1] > 2 ? ' ' : '') + t, '')); }).join(' | ');
}
test('de tekenhulp: rijen passen, dubbele kaartjes worden gemeld en een passerend kaartje springt', () => {
  const r = Z(40, 'She sing +s*2'); assert.equal(r['w.s'][1] - r['w.s'][3].b / 2, r['w.sing'][1] + r['w.sing'][3].b / 2); assert.ok(breedte('mmm', 17) > breedte('iii', 17));
  assert.throws(() => Z(40, 'een_heel_lang_kaartje_dat_echt_nooit_kan_passen_op_een_telefoonscherm_van_niks'), /te breed/);
  assert.throws(() => anim('proef-dubbel', 'x', [['a', { ...Z(30, 'a b'), ...Z(80, 'a c') }], ['b', Z(30, 'a')]]), /dubbel/);
  anim('proef-sprong', 'x', [['een', Z(80, 'she is late')], ['twee', Z(80, 'is she late')]]);
  const hoogte = t => Math.min(...[...A['proef-sprong'].teken(t).svg.matchAll(/data-soort="woord"[^>]*translate\([\d.-]+ ([\d.-]+)\)/g)].map(m => +m[1]));
  assert.equal(hoogte(1), 80); assert.ok(hoogte(.72) < 60); delete A['proef-sprong'];
});
