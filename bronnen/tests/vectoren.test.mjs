/* Vectoren en coördinaten: alle opgaven, uitlegstappen en animaties, en het rekenwerk los nagerekend uit de opgavetekst.
   Draai: node --test bronnen/tests/vectoren.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { laad, keurLab } from './meetkundelabs-laden.mjs';
const V = ['vKentallen', 'vSom', 'vLengte', 'vOntbinden', 'vInproduct', 'vHoek', 'vLijn', 'vAfstand', 'vCirkel', 'vRaak', 'vPool'], D = laad('vectoren', [...V, 'VECTORANIM', 'lijnV', 'cirkV']), G = Math.PI / 180;
const bijna = (a, b, t = '', e = 1e-6) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b} ${t}`), n = s => +s.replace('−', '-').replace(',', '.');
const punten = t => [...t.matchAll(/\((−?[\d,]+), (−?[\d,]+)\)/g)].map(m => [n(m[1]), n(m[2])]), a = (v, i, j = 0) => v.steps[i].velden[j].a, goed = s => s.opts.find(o => o.ok).t;
// los een lijn "px + qy = c" op uit tekst
const lijn = t => { const s = t.replace(/ /g, '').replace(/−/g, '-'), k = (l) => { const m = s.match(new RegExp(`([+-]?\\d*)${l}`)); return !m ? 0 : m[1] === '' || m[1] === '+' ? 1 : m[1] === '-' ? -1 : +m[1]; }; return [k('x'), k('y'), +(s.match(/=(-?\d+)/)?.[1])]; };
const cirkel = t => { const s = t.replace(/ /g, '').replace(/−/g, '-'), m = l => { const q = s.match(new RegExp(`\\(${l}([+-]\\d+)\\)²`)); return q ? -q[1] : 0; }; return [m('x'), m('y'), +s.match(/=(\d+)/)[1]]; };
const keer = (f, n = 250) => { for (let k = 0; k < n; k++) f(); };

test('elke vraag, uitlegstap en animatie is in orde', () => keurLab(D));
test('kentallen, som, lengte en richting', () => keer(() => {
  let v = D.vKentallen(); if (v.tag === 'kentallen aflezen') { const [A, B] = punten(v.ask); bijna(a(v, 0), B[0] - A[0]); bijna(a(v, 0, 1), B[1] - A[1]); } else { const [A] = punten(v.ask), [w] = punten(v.big), d = v.steps[0].tk.doel; bijna(d[0], A[0] + w[0]); bijna(d[1], A[1] + w[1]); }
  v = D.vSom(); const [p, q] = punten(v.ask), m = v.big.match(/Bereken (\d?)a ([−+]) (\d?)b/), k = +(m[1] || 1), l = +(m[3] || 1) * (m[2] === '+' ? 1 : -1), s = v.steps.at(-1); bijna(s.velden[0].a, k * p[0] + l * q[0], v.big); bijna(s.velden[1].a, k * p[1] + l * q[1], v.big);
  v = D.vLengte(); const [w] = punten(v.ask), L = a(v, 0), h = a(v, 2) * G; bijna(L * Math.cos(h), w[0], v.ask); bijna(L * Math.sin(h), w[1], v.ask);
}));
test('ontbinden, inproduct en hoek', () => keer(() => {
  let v = D.vOntbinden(); if (v.tag === 'ontbinden') bijna(Math.hypot(a(v, 0), a(v, 0, 1)), +v.ask.match(/(\d+) (N|m\/s|km)/)[1]); else { const [x, y] = [...v.ask.matchAll(/([\d,]+) km\/u/g)].map(m => n(m[1])); bijna(a(v, 0) * Math.cos(a(v, 1) * G), x); bijna(a(v, 0) * Math.sin(a(v, 1) * G), y); }
  v = D.vInproduct(); if (v.tag === 'inproduct') { const [p, q] = punten(v.ask), h = Math.abs(Math.atan2(p[0] * q[1] - p[1] * q[0], p[0] * q[0] + p[1] * q[1])) / G; bijna(a(v, 0), p[0] * q[0] + p[1] * q[1]); assert.match(goed(v.steps[1]), Math.abs(h - 90) < 1e-9 ? /^recht/ : h < 90 ? /^scherp/ : /^stomp/, v.ask); }
  else { const t = v.ask.replace('k', D.nl(a(v, 1))), [p, q] = punten(t); bijna(p[0] * q[0] + p[1] * q[1], 0, t); const g = goed(v.steps[0]).replace(/ /g, '').replace(/−/g, '-'), k = +(g.match(/([+-]?\d*)k/)[1].replace(/^([+-]?)$/, '$11')), c = +g.replace(/([+-]?\d*)k/, '').match(/[+-]?\d+/)[0]; bijna(k * a(v, 1) + c, 0, g + ' ' + v.ask); }
  v = D.vHoek(); const [p, q] = punten(v.ask); bijna(a(v, 2), Math.abs(Math.atan2(p[0] * q[1] - p[1] * q[0], p[0] * q[0] + p[1] * q[1])) / G, v.ask);
}));
test('lijnen en afstanden', () => keer(() => {
  let v = D.vLijn(), P = punten(v.ask + v.big); if (v.tag === 'punt op een lijn?') { const [A, r, Q] = P, op = Math.abs((Q[0] - A[0]) * r[1] - (Q[1] - A[1]) * r[0]) < 1e-9; assert.equal(goed(v.steps[1]).startsWith('ja'), op, v.ask + v.big); bijna(A[0] + a(v, 0) * r[0], Q[0]); }
  else { const [p, q] = lijn(v.big.split(': ')[1]), c = a(v, 2); for (const Q of P.slice(0, 2)) bijna(p * Q[0] + q * Q[1], c, v.ask + v.big); assert.equal(goed(v.steps[1]).replace(/−/g, '-'), `(${p}, ${q})`); }
  v = D.vAfstand(); P = punten(v.ask); if (v.tag === 'afstand en midden') { bijna(a(v, 0), Math.hypot(P[0][0] - P[1][0], P[0][1] - P[1][1])); bijna(a(v, 1), (P[0][0] + P[1][0]) / 2); }
  else { const [p, q, c] = lijn(v.ask.match(/vergelijking (.*?)\. V/)[1]); let best = 1e9; const o = p * p + q * q; for (let t = -30; t <= 30; t += .005) best = Math.min(best, Math.hypot(p * c / o - q * t - P[0][0], q * c / o + p * t - P[0][1])); bijna(a(v, 1), best, v.ask, .01); }
}, 150));
test('cirkels en raaklijnen', () => { const gezien = new Set(); keer(() => {
  let v = D.vCirkel(); gezien.add(v.tag); const P = punten(v.ask + v.big);
  if (v.tag === 'vergelijking opstellen') { const [x, y, k] = cirkel(goed(v.steps[1])); bijna(x, P[0][0]); bijna(y, P[0][1]); bijna((P[1][0] - x) ** 2 + (P[1][1] - y) ** 2, k); }
  else if (v.tag === 'punt en cirkel') { const [x, y, k] = cirkel(v.ask.split('vergelijking ')[1]), d = (P[0][0] - x) ** 2 + (P[0][1] - y) ** 2; bijna(a(v, 0), d); assert.equal(goed(v.steps[1]).split(' ')[0], d < k ? 'binnen' : d === k ? 'op' : 'buiten'); }
  else { const s = v.ask.split('vergelijking ')[1].replace(/ /g, '').replace(/−/g, '-').replace('x²+y²', '').replace(/=0\.$/, ''), co = l => { const m = s.match(new RegExp(`([+-]\\d*)${l}`)); return m ? +(m[1].length === 1 ? m[1] + 1 : m[1]) : 0; }, c = +(s.match(/[+-]\d+$/)?.[0] ?? 0), M = [a(v, 0), a(v, 0, 1)], r = a(v, 1); for (const g of [0, 40, 200]) { const x = M[0] + r * Math.cos(g), y = M[1] + r * Math.sin(g); bijna(x * x + y * y + co('x') * x + co('y') * y + c, 0, v.ask); } }
  v = D.vRaak(); gezien.add(v.tag); if (v.tag === 'raaklijn') { const [M, Q] = punten(v.ask), [p, q] = lijn(v.big.split(': ')[1]), c = a(v, 1); bijna(p * Q[0] + q * Q[1], c); bijna(Math.abs(p * M[0] + q * M[1] - c) / Math.hypot(p, q), Math.hypot(Q[0] - M[0], Q[1] - M[1]), v.ask + v.big); }
  else { const [l, k] = v.ask.split(' Cirkel: '), [p, q, c] = lijn(l.split(': ')[1]), [x, y, r2] = cirkel(k), d2 = (p * x + q * y - c) ** 2 / (p * p + q * q); assert.equal(v.steps[1].opts.findIndex(o => o.ok), d2 > r2 + 1e-9 ? 0 : d2 < r2 - 1e-9 ? 2 : 1, v.ask); }
}, 400); assert.equal(gezien.size, 5); });
test('poolcoördinaten en animaties', () => { keer(() => { const v = D.vPool(); if (v.tag === 'van pool naar x en y') { const [, r, h] = v.ask.match(/r = (\d+) en φ = (\d+)/).map(Number); bijna(a(v, 0), r * Math.cos(h * G)); bijna(a(v, 0, 1), r * Math.sin(h * G)); } else { const [p] = punten(v.ask); bijna(a(v, 0) * Math.cos(a(v, 1) * G), p[0]); bijna(a(v, 0) * Math.sin(a(v, 1) * G), p[1]); } });
  const X = D.VECTORANIM; bijna(X.schaduw(90), 0); assert.ok(X.schaduw(125) < 0); bijna(Math.hypot(...X.slee(37)), 50); });
