/* Hulpknoppen ronde 17 van #2276: de animaties bij de drie labs over complexe getallen, de losse aanvullingen in zeven andere
   wiskundelabs, en elk rekenvoorbeeld daarin. Draai: node --test bronnen/tests/uitleghulp-ronde-17.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
globalThis.document = { addEventListener() {} };
const lees = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
['uitlegbeeld.js', 'uitlegvlak.js', 'meetinstrumenten.js'].forEach(p => (0, eval)(lees('site/wiskunde/' + p)));
const LABS = { cg: ['complexe-getallen', 'CGANIM', 13], cv: ['complexe-vergelijkingen', 'CVANIM', 14], pe: ['poolvorm-euler', 'PEANIM', 17] }, X = {}, HULP = {};
for (const [k, [map, naam]] of Object.entries(LABS)) { const r = new Function(lees(`bronnen/wiskundelab/labs/${map}/hulp.js`) + `;return { HULP, X: ${naam}.X };`)(); X[k] = r.X; HULP[k] = r.HULP; }
const pyth = new Function(lees('bronnen/wiskundelab/labs/pythagoraslab/hulp.js') + ';return { HULP, X: PYTHANIM };')();
const LOS = { 'site/wiskunde/geodriehoek-uitleghulp.js': ['geo-schuif', 'geo-samen'], 'site/wiskunde/kanslab/uitleghulp.js': ['ka-enveloppen'],
  'site/wiskunde/oppervlaktelab-uitleghulp.js': ['op-hectare', 'op-knippen', 'op-lijst', 'op-eenheid'], 'site/wiskunde/statistieklab-uitleghulp.js': ['st-ruimte', 'st-blaadjes', 'st-schoenen', 'st-doormidden', 'st-diepte'],
  'bronnen/vlakke-figuren/uitleghulp.js': ['vf-rails', 'vf-schuin', 'vf-verdeel', 'vf-naast'], 'bronnen/vergelijkingen/uitleghulp.js': ['ve-spiegel'], 'bronnen/wiskundelab/labs/pythagoraslab/hulp.js': ['py-tegels', 'py-wortel'] };
for (const p of Object.keys(LOS)) if (!p.includes('pythagoraslab')) (0, eval)(lees(p));
const A = window.UitlegHulp.animaties, bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`), pool = WisVlak.pool, G = Math.PI / 180;
const maal = X.cg.maal, gelijk = (p, q, e = 1e-9) => { bijna(p[0], q[0], e); bijna(p[1], q[1], e); }, macht = (z, n) => Array.from({ length: n }).reduce(r => maal(r, z), [1, 0]);
const goed = k => { const a = A[k]; assert.ok(a, k); const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); };

test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN, en ze wordt gebruikt', () => {
  for (const [k, [, , n]] of Object.entries(LABS)) {
    const eigen = Object.keys(A).filter(a => a.startsWith(k + '-')), tekst = JSON.stringify(HULP[k]); assert.equal(eigen.length, n, k);
    for (const a of eigen) { goed(a); assert.ok(tekst.includes(`data-uh-anim=\\"${a}\\"`), `${a} staat in geen hulptekst`); }
    for (const [, a] of tekst.matchAll(/data-uh-anim=\\"([^"\\]+)/g)) assert.ok(A[a], `${a} bestaat niet`);
  }
  for (const [p, l] of Object.entries(LOS)) for (const k of l) { goed(k); assert.ok(lees(p).includes(`anim('${k}')`) || lees(p).includes(`data-uh-anim="${k}"`), k); }
});
test('de pagina’s laden de tekenhulp die ze nodig hebben', () => {
  for (const [map] of Object.values(LABS)) { const h = lees(`site/wiskunde/${map}.html`); assert.ok(h.includes('src="uitlegbeeld.js"') && h.includes('src="uitlegvlak.js"'), map); }
  assert.ok(lees('site/wiskunde/geodriehoek.html').includes('src="meetinstrumenten.js"'));
});
test('rekenen met complexe getallen: elk voorbeeld nagerekend', () => {
  const x = X.cg; gelijk(x.loop.at(-1), [2 + 1, 1 + 3]); gelijk([x.min.z[0] - x.min.w[0], x.min.z[1] - x.min.w[1]], [2, 4]); gelijk(maal(x.vakken.a, x.vakken.b), x.vakken.uit);
  gelijk(maal(x.kwart.z, x.kwart.z), x.kwart.kwadraat); gelijk(maal(x.rek.z, x.rek.w), x.rek.uit); gelijk(maal(x.weg.z, [1, -2]), [x.weg.uit, 0]); assert.equal(Math.hypot(...x.afsnijden.z), x.afsnijden.recht);
  bijna(Math.atan2(2, 3) / G, x.rondje[0], .05); gelijk(maal(x.recht.teller, x.recht.maal), x.recht.nTeller); gelijk(maal(x.recht.noemer, x.recht.maal), x.recht.nNoemer); gelijk(x.recht.nTeller.map(v => v / 10), x.recht.uit);
  gelijk(maal(x.terug.uit, x.terug.w), x.terug.z); bijna(Math.atan2(2, 1) / G, 63.4, .05); bijna(45 - 63.4, -18.4); gelijk(maal(pool(x.omgekeerd.r, x.omgekeerd.g), pool(...x.omgekeerd.uit)), [1, 0]);
});
test('vergelijkingen met complexe oplossingen: elk voorbeeld nagerekend', () => {
  const x = X.cv, z = [4, 5]; gelijk(maal([0, 2], [0, 2]), [x.slag.uit, 0]); assert.equal(x.wip.b2 - x.wip.vier, x.wip.D); assert.deepEqual([8 ** 2, 4 * 41], [x.wip.b2, x.wip.vier]); gelijk(x.half.heel.map(v => v / 2), x.half.goed);
  gelijk(maal(z, z), x.keten[0]); gelijk(z.map(v => -8 * v), x.keten[1]); gelijk(x.keten.reduce((a, b) => [a[0] + b[0], a[1] + b[1]]), [0, 0]); assert.equal((x.hoek.z - 4) ** 2, x.hoek.z ** 2 - 8 * x.hoek.z + x.hoek.over);
  gelijk(maal(x.schuif.iets, x.schuif.iets), [-25, 0]); assert.equal(x.dal.f(5), 0); assert.equal(x.dal.f(0), x.dal.h); assert.equal(x.top.im ** 2, x.top.y); assert.equal(4 ** 2 - 8 * 4 + 41, x.top.y);
  assert.equal(x.som.z[0] * 2, x.som.som); gelijk(maal(x.vouw.z, x.vouw.zz), [x.som.product, 0]); for (const h of x.vier.hoeken) gelijk(macht(pool(5, h), 4), [625, 0], 1e-6);
});
test('poolvorm en Euler: elk voorbeeld nagerekend', () => {
  const x = X.pe; assert.equal(Math.hypot(...x.route.z), x.route.r); bijna(x.route.hoek, 61.9, .05); gelijk(pool(17, x.route.hoek), x.route.z); bijna(x.rondje[1] - x.rondje[0], 360); bijna(x.schaduw.a, 4.7, .005); bijna(x.schaduw.b, 1.71, .005);
  gelijk(maal(x.kwart.z, [0, 1]), x.kwart.uit); assert.equal(x.taart.stuk * x.taart.aantal, 180); bijna(x.radiaal.graden, 57.3, .05); assert.equal(x.baan.a.toFixed(2), '0.91'); assert.equal(x.baan.b.toFixed(2), '0.42'); bijna(x.rek.rad, 1.08, .005);
  gelijk(maal(pool(...x.maal.z), pool(...x.maal.w)), pool(...x.maal.uit)); assert.deepEqual(x.waaier.moduli, [1, 2, 3, 4].map(n => 3 ** n)); assert.ok(x.spiraal.r[0] > 1 && x.spiraal.r[1] < 1 && x.spiraal.r[2] === 1);
  gelijk(macht(pool(2, 5), 8), pool(x.klok.macht, 40), 1e-6); assert.equal(x.klok.stap * x.klok.n, 360); bijna((40 + 360) / 8, 50); gelijk(Array.from({ length: 8 }, (_, i) => pool(1, 45 * i)).reduce((a, b) => [a[0] + b[0], a[1] + b[1]]), [0, 0]);
});
test('losse aanvullingen: elk voorbeeld nagerekend', () => {
  assert.equal(105 * 68, 7140); bijna(2860 / 7140, .4, .005); assert.equal(100 * 100 - 7140, 2860); assert.equal((180 - 24) / 2, 78); assert.deepEqual([2, 4, 5, 8, 9, 13, 14].filter((_, i) => i % 2), [4, 8, 13]);
  assert.equal((-3 + 5 - 9 + 1) / 4, -1.5); assert.deepEqual([-(9 - 2), -9 + 2], [-7, -7]); assert.equal(7 ** 2, 49); assert.equal(Math.sqrt(81), 9);
});
