/* Kegelsneden: alle opgaven, uitlegstappen en animaties, en het rekenwerk los nagerekend uit de opgavetekst.
   Draai: node --test bronnen/tests/kegelsneden.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { laad, keurLab } from './meetkundelabs-laden.mjs';
const D = laad('kegelsneden', ['vHerken', 'vParabool', 'vEllips', 'vBrand', 'vOpstel', 'vHyper', 'vExc', 'vVerschoven', 'vParam', 'vRaakK', 'vSnij', 'SNIJ', 'kegelP', 'naamM']);
const n = s => +String(s).replace(/−/g, '-').replace(',', '.'), bij = (a, b, t = '', e = 1e-6) => assert.ok(Math.abs(a - b) < e, `${a} ≠ ${b} ${t}`), keer = (f, k = 400) => { for (let i = 0; i < k; i++) f(); };
const w = (v, i) => v.steps[i].velden.map(x => x.a), goed = s => s.opts.find(o => o.ok).t, pt = t => t.match(/\((−?[\d,]+), (−?[\d,]+)\)/).slice(1).map(n);
/* Vergelijking als tekst uitrekenen in een punt: links min rechts. */
const reken = (t, x, y) => { const f = z => Function('x', 'y', `return ${z.replace(/−/g, '-').replace(/,/g, '.').replace(/²/g, '**2').replace(/(\d)(?=[xy(])/g, '$1*').replace(/-(\(?[xy(])/g, '-1*$1')}`)(x, y); const [l, r] = t.split(' = '); return f(l) - f(r); };
/* Getallen onder x² en y² met teken, uit "x²/9 − y²/16 = 1". */
const onder = t => { const m = l => { const k = t.match(new RegExp(`(− )?(?:${l}²|\\(${l} [−+] \\d+\\)²)(?:/(\\d+))?`)); return (k[1] ? -1 : 1) * (k[2] ? +k[2] : 1); }; return [m('x'), m('y')]; };
const verg = v => v.ask.match(/vergelijking (.*?)\.( |$)/)[1], cE = (A, B) => Math.sqrt(A > 0 && B > 0 ? Math.abs(A - B) : Math.abs(A) + Math.abs(B));

test('elke vraag, uitlegstap en animatie is in orde', () => keurLab(D));
test('herkennen: het antwoord klopt met de tekens', () => keer(() => {
  const v = D.vHerken(), t = v.ask, f = (x, y) => reken(t, x, y), A = (f(1, 0) + f(-1, 0)) / 2 - f(0, 0), B = (f(0, 1) + f(0, -1)) / 2 - f(0, 0);
  assert.equal(goed(v.steps[1]), A * B === 0 ? 'parabool' : A * B < 0 ? 'hyperbool' : A === B ? 'cirkel' : 'ellips', t);
}));
test('parabool: elk punt is even ver van F als van de richtlijn', () => keer(() => {
  const v = D.vParabool(); let F, r, p;
  if (v.tag === 'brandpunt en richtlijn') { F = w(v, 1); r = goed(v.steps[2]); p = verg(v); } else if (v.tag === 'vergelijking opstellen') { F = pt(v.ask); r = v.ask.match(/richtlijn (.*)\./)[1]; p = goed(v.steps[0]); } else { const [, q] = v.ask.match(/y² = (\d+)x/), x = +v.ask.match(/P is (\d+)/)[1]; bij(Math.hypot(x - q / 4, Math.sqrt(q * x)), w(v, 1)[0]); return; }
  const [as, c] = r.split(' = '), q = n(p.split(' = ')[1].replace(/[xy]$/, '')); for (const t of [1, 3, -5]) { const P = p[0] === 'x' ? [t, t * t / q] : [t * t / q, t]; bij(Math.hypot(P[0] - F[0], P[1] - F[1]), Math.abs(P[as === 'x' ? 0 : 1] - n(c)), v.ask + p + r); }
}));
test('ellips: halve assen, brandpunten en vaste som', () => keer(() => {
  let v = D.vEllips(); const m = v.steps.findIndex(s => s.t.startsWith('De halve')), [a, b] = w(v, m), V = verg(v); for (const g of [0, 1, 2.2, 4]) bij(reken(V, a * Math.cos(g), b * Math.sin(g)), 0, V, 1e-6); const T = pt(goed(v.steps[m + 1])); bij(reken(V, ...T), 0, V); assert.equal(Math.hypot(...T), Math.max(a, b));
  v = D.vBrand(); const [A, B] = onder(v.ask), L = Math.sqrt(Math.max(A, B)); if (v.tag === 'brandpunten') { bij(w(v, 1)[0], cE(A, B)); assert.equal(goed(v.steps[2]), A > B ? 'op de x-as' : 'op de y-as'); } else { const d = n(v.ask.match(/F₁ is ([\d,]+)\./)[1]); bij(d + w(v, 1)[0], 2 * L); assert.ok(d >= L - cE(A, B) - 1e-9 && d <= L + cE(A, B) + 1e-9, v.ask); }
}));
test('opstellen, hyperbool en excentriciteit', () => keer(() => {
  let v = D.vOpstel(); const T = pt(v.ask), F = pt(v.ask.split('brandpunt')[1]), V = goed(v.steps[1]); bij(reken(V, ...T), 0, V); let [A, B] = onder(V); bij(cE(A, B), Math.hypot(...F)); assert.equal(A > 0 && B > 0, Math.hypot(...F) < Math.hypot(...T));
  v = D.vHyper(); const H = verg(v), P = pt(goed(v.steps[0])); bij(reken(H, ...P), 0, H); [A, B] = onder(H); bij(w(v, 1)[0], Math.sqrt(Math.abs(B) / Math.abs(A))); bij(w(v, 2)[0], cE(A, B)); assert.ok(P[A > 0 ? 0 : 1] > 0);
  v = D.vExc(); if (v.tag === 'excentriciteit') { [A, B] = onder(v.ask); const a = Math.sqrt(A > 0 && B > 0 ? Math.max(A, B) : Math.max(A, B)); bij(w(v, 1)[0], cE(A, B) / a, v.ask); } else { const [a, e] = [...v.ask.matchAll(/ is ([\d,]+)/g)].map(m => n(m[1])); bij(w(v, 1)[0], a * (v.big.includes('grootste') ? 1 + e : 1 - e), v.ask); }
}));
test('verschoven krommen', () => keer(() => {
  const v = D.vVerschoven(), V = verg(v); if (v.tag === 'verschoven ellips') { const M = w(v, 0), T = w(v, 1); bij(reken(V, ...T), 0, V); bij(reken(V, 2 * M[0] - T[0], 2 * M[1] - T[1]), 0, V); bij(reken(V, ...M), -1, V); }
  else { const T = pt(v.steps[0].uit), F = w(v, 1), p = F[0] - T[0]; bij(reken(V, ...T), 0, V); for (const y of [2, -4, 6]) { const x = T[0] + y * y / 4 / p; bij(reken(V, x, T[1] + y), 0, V); bij(reken(goed(v.steps[0]), x, T[1] + y), 0, V); } }
}));
test('parametervoorstelling', () => keer(() => {
  const v = D.vParam(), D_ = Math.PI / 180, f = (t, g) => g === undefined ? null : Function(`return ${t.replace(/−/g, '-').replace(/(\d*) ?(cos|sin) t/g, (_, k, c) => `${k || 1}*Math.${c}(${g * D_})`)}`)(), xy = (t, g) => t.match(/x = (.*) en y = (.*)$/).slice(1).map(z => f(z, g));
  if (v.tag === 'punt bij een t') { const g = +v.big.match(/t = (\d+)/)[1]; xy(v.ask, g).forEach((x, i) => bij(x, w(v, 0)[i], v.ask)); }
  if (v.tag === 't wegwerken') for (const g of [10, 130, 300]) bij(reken(goed(v.steps[1]), ...xy(v.ask, g)), 0, v.ask);
  if (v.tag === 'parametervoorstelling opstellen') for (const g of [10, 130, 300]) bij(reken(verg(v), ...xy(goed(v.steps[0]), g)), 0, v.ask);
  if (v.tag === 'parabool met een parameter') { const P = w(v, 0); bij(P[1] ** 2, w(v, 1)[0] * P[0]); }
}));
test('raaklijn: P ligt op kromme en lijn, en de helling klopt met een kleine stap', () => keer(() => {
  const v = D.vRaakK(), P = pt(v.ask), V = v.ask.match(/(?:ellips|parabool) (.*)\.$/)[1], l = goed(v.steps[0]), h = w(v, 1)[0], e = 1e-5; bij(reken(V, ...P), 0, V); bij(reken(l, ...P), 0, l); bij(reken(l, P[0] + 1, P[1] + h), 0, l);
  const fx = (reken(V, P[0] + e, P[1]) - reken(V, P[0] - e, P[1])) / 2 / e, fy = (reken(V, P[0], P[1] + e) - reken(V, P[0], P[1] - e)) / 2 / e; bij(-fx / fy, h, V, 1e-3);
}));
test('snijpunten liggen op lijn en parabool; het aantal klopt', () => { const s = new Set(); assert.ok(D.SNIJ.length >= 15, String(D.SNIJ.length)); keer(() => {
  const v = D.vSnij(), [p, l] = v.ask.match(/Parabool: (.*)\. Lijn: (.*)\./).slice(1); if (v.tag === 'snijpunten berekenen') { const y = w(v, 1), x = w(v, 2); y.forEach((q, i) => { bij(reken(p, x[i], q), 0, v.ask); bij(reken(l, x[i], q), 0, v.ask); }); return; }
  const q = +p.match(/(\d+)x/)[1], c = reken(l, 0, 0), disc = q * q + 4 * q * c, i = Math.sign(disc) + 1; s.add(i); bij(w(v, 0)[0], disc, v.ask); assert.equal(v.steps[1].opts[i].ok, true, v.ask);
}); assert.equal(s.size, 3); });
test('kegel: de snede verandert op tijd van soort', () => { assert.equal([0, .5, 1, 1.5].map(D.naamM).join(), 'cirkel,ellips,parabool,hyperbool'); assert.equal(D.kegelP(.5).length, 1); assert.equal(D.kegelP(1.7).length, 2); });
