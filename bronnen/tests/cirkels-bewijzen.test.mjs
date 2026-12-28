/* Cirkels en bewijzen: alle opgaven, uitlegstappen en animaties, en de hoeken nagemeten met echte coördinaten.
   Draai: node --test bronnen/tests/cirkels-bewijzen.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { laad, keurLab } from './meetkundelabs-laden.mjs';
const D = laad('cirkels-bewijzen', ['vHelft', 'vBoog', 'vThales', 'vKoorden', 'vStraal', 'vCongruent', 'vReden', 'vBewijs', 'vCeva', 'vNegen', 'KENMERK', 'BEWIJS', 'boogP', 'tweeBoven', 'bogen', 'co', 'tweeling', 'bijzonder', 'driehoekZ', 'CIRKELANIM', 'foutloosSchema']), G = Math.PI / 180;
const bijna = (a, b, t = '', e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b} ${t}`), af = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const hoek = (p, a, b) => { const x = af(p, a), y = af(p, b), z = af(a, b); return Math.acos((x * x + y * y - z * z) / (2 * x * y)) / G; }, keer = (f, n = 300) => { for (let k = 0; k < n; k++) f(); };
const goed = s => s.opts.find(o => o.ok).t, a = (v, i, j = 0) => v.steps[i].velden[j].a, num = t => (t.match(/\d+/g) || []).map(Number);

test('elke vraag, uitlegstap en animatie is in orde', () => keurLab(D));
test('tekeningen: punten op de cirkel geven de hoeken uit de opgave', () => keer(() => {
  const m = 40 + Math.floor(Math.random() * 110), w = D.boogP(m), t = D.tweeBoven(m); bijna(hoek([0, 0], D.co(w.a), D.co(w.b)), m); bijna(hoek(D.co(w.p), D.co(w.a), D.co(w.b)), m / 2); bijna(hoek(D.co(t.p), D.co(t.a), D.co(t.b)), m / 2); bijna(hoek(D.co(t.q), D.co(t.a), D.co(t.b)), m / 2);
  const { g, h } = D.bogen(), P = g.map(D.co); h.forEach((x, i) => bijna(hoek(P[i], P[(i + 3) % 4], P[(i + 1) % 4]), x)); bijna(h[0] + h[2], 180);
}));
test('hoeken berekenen: antwoorden voldoen aan de stellingen', () => { const gezien = new Set(); keer(() => {
  let v = D.vHelft(); gezien.add(v.tag); if (v.tag === 'deel van de cirkel') { const n = +v.ask.match(/1\/(\d+)/)[1]; bijna(a(v, 0) * n, 360); bijna(a(v, 1) * 2, a(v, 0)); } else { const g = +v.ask.match(/= (\d+)°/)[1]; bijna(a(v, 1), v.ask.includes('∠AMB') ? g / 2 : g * 2); }
  v = D.vBoog(); gezien.add(v.tag); { const o = num(v.ask)[0]; bijna(a(v, 1), goed(v.steps[0]).startsWith('elk') ? 180 - o : o); }
  v = D.vThales(); gezien.add(v.tag); if (v.tag === 'halve cirkel') bijna(a(v, 1) + num(v.ask)[0], 90); else { const [x, y] = num(v.ask); bijna((2 * a(v, 2)) ** 2, x * x + y * y); }
  v = D.vKoorden(); gezien.add(v.tag); { const h = num(v.ask); if (v.tag === 'koordenvierhoek') { bijna(a(v, 0) + h[0], 180); bijna(a(v, 0, 1) + h[1], 180); } else assert.equal(goed(v.steps[1]) === 'ja', h[0] + h[2] === 180); }
  v = D.vStraal(); gezien.add(v.tag); { const g = num(v.ask)[0]; if (v.tag === 'stralen') { bijna(a(v, 0) + 2 * g, 180); bijna(a(v, 1) + g, 90); } else { bijna(a(v, 0) + g, 90); bijna(a(v, 1), 2 * g); } }
}, 400); assert.equal(gezien.size, 11); });
test('congruentie: de getekende driehoeken zijn echt congruent, of juist niet bepaald', () => { keer(() => {
  for (const k of Object.keys(D.KENMERK)) { const T = D.tweeling(k, k === 'HHH' ? .7 : 1), z = P => [0, 1, 2].map(i => af(P[(i + 1) % 3], P[(i + 2) % 3])), p = z(T.P), q = z(T.Q); p.forEach((x, i) => bijna(q[i], k === 'HHH' ? x * .7 : x)); T.h.forEach((x, i) => bijna(hoek(T.P[i], T.P[(i + 1) % 3], T.P[(i + 2) % 3]), x)); if (k === 'ZZR') bijna(T.h[1], 90); if (k === 'ZZH') assert.ok(p[0] < p[2], 'ZZH moet twee driehoeken toelaten'); }
}, 60); keer(() => { const v = D.vCongruent(), z = (v.ask.match(/[A-Z]{2} = [A-Z]{2}/g) || []).map(t => t.split(' = ')), h = (v.ask.match(/∠[A-Z]/g) || []).map(t => t[1]), g = goed(v.steps[0]).replace('ja: ', ''), h1 = h.filter((_, i) => i % 2 === 0);
    // zelf het kenmerk bepalen uit de tekst
    const recht = v.ask.includes('90°'), n = z.length, H = h1.length, [x, y] = z.map(q => q[0]); let k; if (n === 3) k = 'ZZZ'; else if (n === 2 && recht) k = x.includes(h1[0]) && y.includes(h1[0]) ? 'ZHZ' : 'ZZR'; else if (n === 2) k = x.includes(h1[0]) && y.includes(h1[0]) ? 'ZHZ' : 'niet'; else if (n === 1) k = h1.every(c => x.includes(c)) ? 'HZH' : 'ZHH'; else k = 'niet'; if (k === 'niet') assert.match(g, /^nee/); else assert.equal(g, k, v.ask); assert.ok(H + n === 3);
    if (v.steps[1] && v.steps[1].t.startsWith('Welke zijde')) { const f = Object.fromEntries([...z.flatMap(([p, q]) => [[p[0], q[0]], [p[1], q[1]]]), ...h1.map((c, i) => [c, h[2 * i + 1]])]), _ = [...'ABC'].filter(c => !f[c]).forEach(c => { f[c] = [...v.big.match(/driehoek (?!ABC)([A-Z]{3})/)[1]].find(q => !Object.values(f).includes(q)); }), [p, q] = v.steps[1].t.match(/als ([A-Z]{2})/)[1]; assert.equal(goed(v.steps[1]), [f[p], f[q]].sort().join('')); } }); });
test('schets van een vierhoek heeft de gegeven hoeken', () => keer(() => { const v = D.vKoorden(); if (v.tag === 'koordenvierhoek') return; const h = num(v.ask), s = v.scene(0).svg, P = s.match(/<polygon class="m-vlak" points="([^"]+)"/)[1].split(' ').map(p => p.split(',').map(Number)); h.forEach((x, i) => bijna(hoek(P[i], P[(i + 3) % 4], P[(i + 1) % 4]), x, v.ask, .3)); }));
test('Ceva en Menelaos: product is 1 en de tekening klopt', () => keer(() => { const v = D.vCeva(), [AF, FB, BD, DC, EA] = num(v.ask), CE = a(v, 1), men = v.tag === 'Menelaos'; bijna(AF / FB * BD / DC * CE / EA, 1);
  const [A, B, C] = D.driehoekZ(AF + FB, BD + DC, men ? EA - CE : EA + CE), op = (p, q, x, y) => [p[0] + (q[0] - p[0]) * x / (x + y), p[1] + (q[1] - p[1]) * x / (x + y)], F = op(A, B, AF, FB), E = men ? op(A, C, EA, -CE) : op(C, A, CE, EA), Q = op(B, C, BD, DC), o = (p, q, r) => (q[0] - p[0]) * (r[1] - p[1]) - (q[1] - p[1]) * (r[0] - p[0]);
  if (men) bijna(o(F, Q, E), 0, v.ask); else { const s = (p, q, r, t) => { const n = o(r, t, p), m = o(r, t, q); return op(p, q, n, -m); }, S = s(A, Q, B, E); bijna(o(C, F, S), 0, v.ask); } }));
test('negenpuntscirkel: negen punten op één cirkel, en de lijn van Euler', () => { keer(() => { const r = () => Math.random() * 12 - 6, P = [[r(), r()], [r(), r()], [r(), r()]]; if (Math.abs((P[1][0] - P[0][0]) * (P[2][1] - P[0][1]) - (P[1][1] - P[0][1]) * (P[2][0] - P[0][0])) < 4) return; const X = D.bijzonder(P); [...X.mid, ...X.voet, ...X.half].forEach(p => bijna(af(p, X.N), X.R / 2, '', 1e-6)); bijna(af(X.H, X.Z), 2 * af(X.Z, X.M)); });
  const n = D.CIRKELANIM.negen; [...n.m, ...n.v, ...n.h].forEach(p => bijna(af(p, n.N), n.r, 'animatie')); bijna(D.CIRKELANIM.ceva([170, 124], [[40, 176], [320, 176], [150, 20]]).v.reduce((x, y) => x * y), 1); });
test('bewijzen: latere stappen worden nooit als onwaar genoemd en de conclusie staat achteraan', () => { for (const [k, B] of Object.entries(D.BEWIJS)) { B.st.forEach((s, i) => { (s.v || []).forEach(j => assert.ok(j > i && j < B.st.length, k)); assert.ok(s.x.length + (s.v || []).length >= 1, `${k} ${i}`); }); keer(() => D.vBewijs(k), 5); } });
