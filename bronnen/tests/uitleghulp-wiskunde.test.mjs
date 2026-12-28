/* Hulpknoppen ronde 5 van #2276: de animaties en elk rekenvoorbeeld in de hulpteksten van Geodriehoek, Vlakke figuren, Oppervlakte,
   Stelling van Pythagoras, Statistiek en Kans. Draai: node --test bronnen/tests/uitleghulp-wiskunde.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import { keur, tel } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} }; globalThis.document = { addEventListener() {} };
const lees = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8'), draai = p => vm.runInThisContext(lees(p));
['site/wiskunde/uitlegbeeld.js', 'site/wiskunde/meetinstrumenten.js', 'site/wiskunde/geodriehoek-uitleghulp.js', 'site/wiskunde/vlakke-figuren/uitleghulp.js', 'site/wiskunde/oppervlaktelab-uitleghulp.js', 'site/wiskunde/statistieklab-uitleghulp.js', 'site/wiskunde/kanslab/uitleghulp.js'].forEach(draai);
const PY = new Function(lees('bronnen/wiskundelab/labs/pythagoraslab/hulp.js') + ';return { HULP, PYTHANIM };')();
const A = window.UitlegHulp.animaties, bij = (k, i) => A[k].teken(i / (A[k].fasen - 1)).svg, zin = (k, i) => A[k].teken(i / (A[k].fasen - 1)).tekst;
const plat = h => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const staat = (h, ...s) => s.forEach(x => assert.ok(plat(h).includes(x), `"${x}" staat er niet`));
const bijna = (a, b, e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);
const afst = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), opp = p => Math.abs(p.reduce((s, q, i) => { const r = p[(i + 1) % p.length]; return s + q[0] * r[1] - r[0] * q[1]; }, 0)) / 2;
const gem = a => a.reduce((x, y) => x + y, 0) / a.length, med = a => { const s = a.slice().sort((x, y) => x - y), n = s.length; return n % 2 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2; };
const HULPEN = { geo: window.HULP_GEODRIEHOEK, vf: window.HULP_VLAKKE_FIGUREN, op: window.HULP_OPPERVLAKTE, py: PY.HULP, st: window.HULP_STATISTIEK, ka: window.HULP_KANS };

test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN, en ze wordt gebruikt', () => {
  const alles = Object.values(HULPEN).map(h => JSON.stringify(h)).join('');
  for (const [k, a] of Object.entries(A)) { const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); assert.ok(alles.includes(`data-uh-anim=\\"${k}\\"`), `${k} staat in geen enkele hulptekst`); }
});
test('uitlegbeeld: getallen lopen in elkaar over, het afgelegde stuk klopt', () => {
  const W = window.WisBeeld, B = W.maak({ naam: 'x', scenes: [['a', { p: 0, q: 5 }], ['b', { p: 10 }]], teken: s => String(s.p) });
  assert.deepEqual([0, 1].map(t => B.toestand(t).s), [{ p: 0, q: 5 }, { p: 10, q: 5 }]);
  assert.deepEqual(W.loop([[0, 0], [10, 0], [10, 10]], .75).at(-1), [10, 5]);
});
test('geodriehoek: twee getallen op één plek zijn samen 180', () => { assert.equal(60 + 120, 180); assert.equal(30 + 150, 180); staat(HULPEN.geo.getallenbogen.meer, '60 staat, staat ook 120', '30 staat, staat ook 150'); });

test('vlakke figuren: driehoek met bijzondere lijnen', () => {
  const { A: a, B: b, C: c, M, H, D } = window.VF_LIJNEN; bijna(afst(a, M), afst(M, b)); assert.equal(H[0], c[0]);
  const hoek = (p, q, r) => Math.acos(((p[0] - q[0]) * (r[0] - q[0]) + (p[1] - q[1]) * (r[1] - q[1])) / afst(p, q) / afst(r, q)); bijna(hoek(a, c, D), hoek(D, c, b));
});
test('vlakke figuren: krijtje, brug, ladder, waaier en latjes', () => {
  const K = window.VF_KRIJT; bijna(afst(K.A, K.C) / K.m, 5); bijna(afst(K.B, K.C) / K.m, 4); bijna(afst(K.A, K.B) / K.m, 7);
  const B = window.VF_BRUG, g = Math.PI / 180, [p, q] = B.lang; bijna(p * Math.cos(B.hl * g) + q * Math.cos(B.hr * g), 10); bijna(p * Math.sin(B.hl * g), q * Math.sin(B.hr * g)); assert.equal(10 - B.kort[0] - B.kort[1], 3); staat(zin('vf-brug', 1), 'gat van 3 m');
  const R = window.VF_ROOSTER; assert.deepEqual([R.C[0] - R.B[0], R.C[1] - R.B[1]], [R.D[0] - R.A[0], R.D[1] - R.A[1]]);
  const P = window.VF_NEGEN; let s = 0; for (let i = 1; i < 8; i++) s += opp([P[0], P[i], P[i + 1]]); bijna(s, opp(P)); assert.equal((9 - 2) * 180, 1260); staat(zin('vf-waaier', 3), '7 × 180 = 1260°');
  assert.ok(bij('vf-latjes', 0).includes('16,0 cm²') && bij('vf-latjes', 2).includes('8,0 cm²'));
  assert.equal((180 - 24) / 2, 78); staat(HULPEN.vf['vf-driehoek-bijzonder'].snap, '180 − 24 = 156', '156 : 2 = 78°'); staat(zin('vf-klok', 2), '360 − 60 = 300');
});

test('oppervlakte: de tuin, de strookjes en de hectare', () => {
  assert.equal(2 * (10 + 4), 28); assert.ok(bij('op-tuin', 2).includes('hek: 28 m') && bij('op-tuin', 2).includes('gras: 40 m²')); assert.equal(30 * 20, 600);
  bijna(105 * 68 / 1e4, .7, .02); assert.equal(105 * 68, 7140); assert.ok(1e4 / 7140 > 1.35 && 1e4 / 7140 < 1.5);
});
test('oppervlakte: gedraaide stukken vullen precies de lege hoeken', () => {
  const W = window.WisBeeld, mid = (p, q) => [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], heeft = (v, x) => assert.ok(v.some(p => afst(p, x) < 1e-6));
  const { A: a, B: b, C: c } = window.OP_DRIE, H = [c[0], a[1]]; heeft(W.draai([a, H, c], mid(a, c), 180), [a[0], c[1]]); heeft(W.draai([H, b, c], mid(b, c), 180), [b[0], c[1]]); assert.equal(opp([a, b, c]) / 24 / 24, .5 * 10 * 5);
  const { x, y, b: br, h, k } = window.OP_VLIEGER, K = [x, y + h / 2], M = [x + br, y + h / 2], N = [x + k, y], O = [x + k, y + h], S = [x + k, y + h / 2];
  for (const [p, q, r] of [[[x, y], K, N], [[x, y + h], K, O], [[x + br, y], M, N], [[x + br, y + h], M, O]]) heeft(W.draai([p, q, r], mid(q, r), 180), S); assert.equal(opp([K, N, M, O]) * 2, br * h);
});
test('oppervlakte: wiel, etiket, klimmer en bol', () => {
  assert.equal((Math.PI * 70).toFixed(1), '219.9'); assert.equal((Math.PI * 8).toFixed(1), '25.1'); bijna(window.OP_ETIKET.d / 9, 8); bijna(window.OP_ETIKET.h / 9, 11); assert.equal(Math.hypot(5, 12), 13); assert.equal(Math.floor(Math.PI), 3);
  assert.ok(window.OP_WIEL.x + Math.PI * window.OP_WIEL.d + 40 <= 360);
});

test('Pythagoras: bewijs, touw, water, gras, afstand en paal', () => {
  const { a, b } = PY.PYTHANIM.bewijs; assert.equal((a + b) ** 2 - 4 * .5 * a * b, a * a + b * b);
  const T = PY.PYTHANIM.touw.hoek; assert.equal(T.length, 13); T.slice(1).forEach((p, i) => bijna(afst(p, T[i]), 25)); assert.deepEqual(T[0], T[12]);
  assert.equal(17 ** 2 - 8 ** 2, 15 ** 2); staat(zin('py-water', 1), '289 − 64 = 225'); assert.ok(bij('py-water', 2).includes('bak: 0')); assert.equal(Math.hypot(12, 9), 15); assert.equal(8 - -4, 12); assert.equal(9 * 9, 81);
  const P = PY.PYTHANIM.paal, d = Math.atan2(3, 2) * 180 / Math.PI, [p, q, r] = [[0, 0, 0], [2, 3, 0], [2, 3, 6]].map(v => P.plek(v, d, 0)); bijna(p[1], q[1]); bijna(q[0], r[0]); bijna(afst(p, q) / P.m, Math.sqrt(13)); bijna(afst(p, r) / P.m, 7);
});

test('statistiek: elke som en elk beeld', () => {
  assert.equal((52 - 46) / (48 - 46), 3); assert.deepEqual(window.ST_LADEN.map(([g, l]) => Math.floor(g / 10) - 2 === l), [true, true, true, true]);
  const N = window.ST_NACHT; assert.equal(N.lijn(.5), 15.5); [0, 1, 2].forEach(d => bijna(N.echt(d), N.t[d])); assert.ok(N.echt(.5) < N.lijn(.5) - 5);
  const D = window.ST_DELEN; assert.equal(gem(D), 5); assert.equal(tel(bij('st-delen', 2), '<circle'), 20); assert.equal(3 * 2 + 2 * 5, 16); assert.equal(gem([8, 8, 8, 4]), 7);
  const L = window.ST_LENGTE; assert.equal(med(L), 158); assert.equal(L[2], Math.min(...L));
  const Z = window.ST_ZAKGELD; assert.deepEqual([gem(Z.voor), med(Z.voor), gem(Z.na), med(Z.na)], [6.25, 6, 24, 6]); assert.equal(tel(bij('st-elastiek', 1), '<circle'), 20); bijna(35 * 3.6, 126);
  const H = HULPEN.st; assert.equal(-3 + 5 - 9 + 1, -6); staat(H['gem-negatief'].snap, '−6 : 4 = −1,5'); assert.deepEqual([med([2, 4, 5, 8, 9, 13, 14]), med([2, 4, 5]), med([9, 13, 14])], [8, 4, 13]);
  const p = [197, 83, 158, 121, 41].map(x => Math.round(x / 600 * 1000) / 10); bijna(p.reduce((x, y) => x + y), 99.9); staat(H['cirkel-procent'].meer, '99,9%');
});
test('kans: som 3, letters, handen, routes en enveloppen', () => {
  let n = 0; for (let a = 1; a < 7; a++) for (let b = 1; b < 7; b++) n += a + b === 3; assert.equal(n, 2); assert.equal(5 * 4, 20); assert.equal(3 * 2 / 2, 3); assert.equal(3 / 12, .25); assert.equal(9 / 12, .75);
  const G = window.KA_ROUTES, alle = Array.from({ length: 8 }, (_, i) => [4, 2, 1].map(b => i & b ? 'R' : 'L').join('')).filter(r => r.split('R').length === 2); assert.deepEqual(alle.sort(), G.vak1.slice().sort()); G.vak1.forEach(r => bijna(G.pad(r).at(-1)[0], 78 + 68)); bijna(G.pad('LLL').at(-1)[0], 78);
});
test('de voorbeelden komen niet in Oefenen voor', () => {
  const v = lees('site/wiskunde/kanslab/vragen.js'); assert.ok(/sum: kies\(\[4, 5, 6, 7, 8, 9\]\)/.test(v)); assert.ok(/rows = kies\(high \? \[7, 8, 9, 10\] : \[5, 6, 7\]\)/.test(v)); assert.ok(!/envelop|letters? /.test(v));
  assert.ok(lees('bronnen/vlakke-figuren/vf4.js').includes('n=reg?pick([5,6,8])')); assert.ok(!/snoep|zakgeld|knikker/i.test(lees('site/wiskunde/statistieklab.html')));
  assert.ok(lees('bronnen/wiskundelab/labs/pythagoraslab/lab.js').includes('x1=rnd(-6,3)'));
});
