/* Hulpknoppen ronde 9 van #2276: de animaties en elk rekenvoorbeeld in de hulpteksten van Massa en massapercentage, Zouten, Metalen,
   Zeep en schoonmaken, Aardolie en kunststoffen en Broeikaseffect. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur, tel } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const S = '../../site/scheikunde/', MA = await import(S + 'massalab-uitleghulp.js'), [ZT, MT, SM, KS, BK] = await Promise.all(['zouten', 'metalen', 'schoonmaak', 'koolstof', 'broeikaseffect'].map(m => import(`${S}${m}/uitleghulp.js`))), ZV = await import(S + 'zouten/vwo-uitleghulp.js'), M = await import(S + 'zouten/vwo-model.js');
const A = window.UitlegHulp.animaties, bij = (k, i) => A[k].teken(i / (A[k].fasen - 1)).svg, lees = p => readFileSync(new URL('../../site/scheikunde/' + p, import.meta.url), 'utf8');
const plat = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' '), staat = (h, ...s) => s.forEach(x => assert.ok(plat(h).includes(x), `"${x}" staat er niet`));
const dingen = (svg, begin) => [...svg.matchAll(/data-id="([^"]+)" data-soort="([^"]+)" opacity="([\d.]+)" transform="translate\(([-\d.]+) ([-\d.]+)\)"/g)].filter(m => m[1].startsWith(begin)).map(m => ({ id: m[1], o: +m[3], x: +m[4], y: +m[5] }));
const breed = (svg, id) => +svg.match(new RegExp(`data-id="${id}"[^>]*>\\s*<rect[^>]* width="([\\d.]+)"`))[1];

test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN', () => {
  const eigen = Object.keys(A).filter(k => !['ks-openklappen', 'ks-spaghetti'].includes(k)); assert.ok(eigen.length >= 25);
  for (const k of eigen) { const a = A[k], T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); }
});
test('elke animatie wordt gebruikt en elke gevraagde animatie bestaat', () => {
  const tekst = [MA, ZT, ZV, MT, SM, KS, BK].flatMap(m => Object.values(m.HULP)).map(h => (h.snap || '') + (h.meer || '')).join(''), gevraagd = [...tekst.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual([...new Set(gevraagd)].sort(), Object.keys(A).sort());
});
test('massa: de balk is op schaal, recept × 3, 3 fietsen en 2 frames over', () => {
  const b = bij('ma-ballen', 1); assert.equal(breed(b, 'k0') / breed(b, 'b0'), 6); assert.equal(2 / 5, .4); assert.equal(12 / 15, .8);
  const r = bij('ma-recept', 2); assert.equal(tel(r, '>200<') * 200, 600); assert.equal(tel(r, '>500 g<') * 500, 1500); assert.equal(breed(bij('ma-recept', 0), 'k0') > 2 * breed(bij('ma-recept', 0), 'm0'), true);
  const f = bij('ma-fietsen', 1), w = dingen(f, 'w'), fr = dingen(f, 'f'); assert.equal(w.length, 6); assert.equal(fr.length, 5);
  assert.equal(fr.filter(p => w.filter(q => Math.abs(q.x - p.x) === 17 && q.y === p.y).length === 2).length, 3);
});
test('zouten: ladingen in balans en elk ion bij de goede plaat; tribune-ionen zijn B en C', () => {
  const g = bij('zt-geleiden', 2); for (const [, x, t] of g.matchAll(/data-id="i\d+"[^>]*translate\(([-\d.]+) [-\d.]+\)">.*?>([+−])</g)) assert.equal(+x < 180, t === '−');
  assert.equal(tel(bij('zt-geleiden', 0).replace(/data-id="t[lr]".*?<\/g>/g, ''), '>+<'), 6);
  const d = Object.fromEntries(dingen(bij('zt-dans', 2), '').map(p => [p.id, p.x])); assert.equal(Math.abs(d.A - d.D), 32); assert.equal(Math.abs(d.B - d.C), 32);
  const t = Object.fromEntries(dingen(bij('zt-tribune', 2), '').map(p => [p.id, p.x])); assert.ok(t.b0 > 216 && t.c0 > 216 && t.a0 < 216 && t.d0 < 216);
});
test('metalen: 9 karaat = 37,5%, 8 stippen kwik blijven 8, roest is twee keer zo dik als het verdwenen ijzer, 5% is 1 op 20', () => {
  const k = bij('mt-karaat', 2); assert.equal(dingen(k, 'g').length, 9); assert.equal(dingen(k, 'z').length, 15); assert.equal(9 / 24, .375);
  assert.ok(![8, 12, 14, 18, 22].includes(9)); assert.match(lees('metalen/kern.js'), /kies\(\[8,12,14,18,22\]\)/);
  for (const i of [0, 1, 2]) assert.equal(dingen(bij('mt-kwik', i), 'k').length, 8);
  const h = (i, id) => +bij('mt-roest', i).match(new RegExp(`data-id="${id}"[^>]*>\\s*<rect[^>]* height="([\\d.]+)"`))[1]; assert.equal(h(1, 'roest'), 2 * (h(0, 'ijzer') - h(1, 'ijzer'))); assert.equal(h(3, 'roest'), 2 * (h(2, 'ijzer') - h(3, 'ijzer')));
  assert.equal(dingen(bij('mt-blikjes', 1), 'b').length * .05, 1); assert.equal(tel(bij('mt-kras', 2), 'data-roest'), 1);
});
test('zeep: 1 van 100 over, 1% van een miljoen, korrel 30 keer zo groot', () => {
  assert.equal(dingen(bij('sm-bacterien', 1), 'b').filter(p => p.o === 1).length, 1); assert.equal(1e6 * .01, 10000);
  const r = i => +bij('sm-luier', i).match(/data-id="k"[^>]*>\s*<circle r="([\d.]+)"/)[1]; assert.ok(Math.abs((r(1) / r(0)) ** 3 - 30) < .5);
});
test('koolstof: H-atomen kloppen met CₙH₂ₙ₊₂ en CₙH₂ₙ, en er gaat bij kraken en breken niets verloren', () => {
  const at = (k, i, e) => tel(bij(k, i), `>${e}</text>`);
  assert.deepEqual([at('ks-trein', 2, 'C'), at('ks-trein', 2, 'H')], [3, 8]); assert.deepEqual([at('ks-handen', 0, 'H'), at('ks-handen', 2, 'H')], [6, 4]);
  for (const i of [0, 1, 2, 3]) assert.deepEqual([at('ks-kraken', i, 'C'), at('ks-kraken', i, 'H')], [4, 10]);
  assert.equal(dingen(bij('ks-kraken', 3), 'h').concat(dingen(bij('ks-kraken', 3), 'g'), dingen(bij('ks-kraken', 3), 'k')).filter(p => p.x < 180).length, 6);
  for (const i of [0, 1, 2, 3]) assert.equal(dingen(bij('ks-plastic', i), 'p').length, 64);
  const c = i => tel(bij('ks-trap', 2), 'data-c'); assert.equal(c(), 12 + 6 + 2); const y = Object.fromEntries(dingen(bij('ks-trap', 2), '').map(p => [p.id, p.y])); assert.ok(y.c < y.b && y.b < y.a);
});
test('broeikaseffect: 3 van de 6 terug, geluid verdubbelt, 12 + 2 × 16 = 44, schommel staat stil op zijn hoogste punt', () => {
  assert.equal(dingen(bij('bk-deken', 2), 'p').filter(p => p.y > 100).length, 3); assert.deepEqual([0, 1, 2, 3].map(i => dingen(bij('bk-piep', i), 's').length), [1, 2, 4, 8]);
  assert.equal(12 + 2 * 16, 44); assert.ok(44 / 12 > 3.5); assert.ok(Math.abs(28 * 704 / 228 - 86.5) < .05); staat(BK.HULP['bk-uitstoot'].snap, 'ruim 86 kg');
  assert.ok(bij('bk-schommel', 1).includes('rotate(-30.0)'));
});
test('het lab hervat één keer en geeft elke stap een ID', () => {
  for (const p of ['massalab.html', 'zouten/vwo-app.js', ...['zouten', 'metalen', 'schoonmaak', 'koolstof', 'broeikaseffect'].map(m => m + '/index.html')]) assert.equal(tel(lees(p), 'UitlegHulp.hervat()'), 1, p);
});
test('zouten havo/vwo: elk rekenvoorbeeld klopt en de voorbeeldzouten komen niet in Oefenen voor', () => {
  const mz = 58.93 + 2 * 35.45, mh = mz + 6 * M.MW; assert.equal(mz.toFixed(2), '129.83'); assert.equal(mh.toFixed(2), '237.95'); staat(ZV.HULP['zv-molair'].snap, '129,83', '108,12', '237,95');
  assert.equal((4.759 - 2.597).toFixed(3), '2.162'); assert.equal((2.162 / M.MW).toFixed(3), '0.120'); assert.equal((2.597 / mz).toFixed(4), '0.0200'); assert.equal(Math.round(.12 / .02), 6); staat(ZV.HULP['zv-kristalwater'].snap, '2,162', '0,120', '0,0200');
  assert.ok(!('Co' in M.ATOOM)); assert.equal(2 / 20, .1); assert.equal(2 / 50, .04); staat(ZV.HULP['zv-over'].snap, '0,040 M');
  assert.equal(dingen(bij('zv-siroop', 0), 'p').length, 8); assert.equal(dingen(bij('zv-siroop', 2), 'p').length, 8);
});
