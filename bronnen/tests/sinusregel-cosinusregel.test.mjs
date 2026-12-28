/* Sinusregel en cosinusregel: alle opgaven, uitlegstappen en animaties, en het rekenwerk nog eens los nagerekend.
   Draai: node --test bronnen/tests/sinusregel-cosinusregel.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { laad, keurLab } from './meetkundelabs-laden.mjs';
const D = laad('sinusregel-cosinusregel', ['metHoeken', 'metZijden', 'metZHZ', 'hoekpunten', 'vAantal', 'vPraktijk', 'vZijde', 'vHoek', 'vCosZijde', 'vCosHoek', 'vOpp', 'SINUSANIM']), G = Math.PI / 180;
const bijna = (a, b, e = 1e-6, t = '') => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b} ${t}`), afst = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]);
const eind = v => v.steps.at(-1).velden[0].a, num = (t, re) => { const m = t.match(re); return m && +m[1].replace(',', '.'); };

test('elke vraag, uitlegstap en animatie is in orde', () => keurLab(D));
test('driehoeken: hoeken en zijden horen bij de getekende punten', () => {
  for (const d of [D.metHoeken(50, 60, 2, 8), D.metZijden([7, 6, 8]), D.metZHZ(5, 8, 120)]) { const P = D.hoekpunten(d, 33, -1); [0, 1, 2].forEach(i => bijna(afst(P[(i + 1) % 3], P[(i + 2) % 3]), d.z[i])); bijna(d.h[0] + d.h[1] + d.h[2], 180); }
  bijna(D.metZHZ(5, 8, 60).z[0], 7); bijna(D.metZHZ(5, 8, 120).z[0] ** 2, 129);
});
test('zijden en hoeken: de driehoek uit de opgave voldoet aan de gegevens', () => {
  for (let k = 0; k < 300; k++) {
    let v = D.vCosZijde(), [, b, c, al] = v.ask.match(/= (\d+), . = (\d+) en ∠. = (\d+)°/).map(Number); bijna(eind(v), Math.hypot(b - c * Math.cos(al * G), c * Math.sin(al * G)), 1e-6, v.ask);
    v = D.vZijde(); const h = [...v.ask.matchAll(/∠(.) = (\d+)°/g)].map(m => [m[1], +m[2]]), H = Object.fromEntries(h), L = [...v.ask.match(/driehoek (...)/)[1]], rest = L.find(x => !(x in H)); H[rest] = 180 - h[0][1] - h[1][1];
    const [, zn, zw] = v.ask.match(/en (.) = ([\d,]+)\./), doel = v.big.match(/Bereken (.)\./)[1].toUpperCase(); bijna(eind(v) / Math.sin(H[doel] * G), +zw.replace(',', '.') / Math.sin(H[zn.toUpperCase()] * G), 1e-6, v.ask);
    v = D.vCosHoek(); const Z = Object.fromEntries([...v.ask.matchAll(/([a-z]) = (\d+)/g)].map(m => [m[1].toUpperCase(), +m[2]])), dh = v.big.match(/∠(.)/)[1], [p, q] = Object.keys(Z).filter(x => x !== dh).map(x => Z[x]); bijna(Z[dh], Math.hypot(p - q * Math.cos(eind(v) * G), q * Math.sin(eind(v) * G)), 1e-6, v.ask);
  }
});
test('aantal driehoeken: tel de snijpunten van de cirkel om C met de onderlijn', () => {
  for (let k = 0; k < 300; k++) { const v = D.vAantal(), al = num(v.ask, /∠A = (\d+)/), a = num(v.ask, /a = ([\d,]+)/), b = num(v.ask, /b = ([\d,]+)/), h = b * Math.sin(al * G), x = b * Math.cos(al * G), w = Math.sqrt(a * a - h * h); const n = Number.isNaN(w) ? 0 : [x - w, x + w].filter(q => q > 0).length;
    assert.equal(v.steps[1].opts.findIndex(o => o.ok), n, v.ask); if (n === 2) bijna(v.steps[2].velden[0].a + v.steps[2].velden[1].a, 180); }
});
test('praktijk: toren, boot en rivier nagerekend met coördinaten', () => {
  const gezien = new Set();
  for (let k = 0; k < 200; k++) { const v = D.vPraktijk(), x = eind(v); gezien.add(v.tag);
    if (v.tag === 'hoogte') { const [al, d, be] = v.ask.match(/\d+/g).map(Number); bijna(x / Math.tan(al * G) - x / Math.tan(be * G), d, 1e-6); }
    else if (v.tag === 'koers') { const [s1, k1, s2, k2] = v.ask.match(/\d+/g).map(Number); bijna(x, Math.hypot(s1 * Math.sin(k1 * G) + s2 * Math.sin(k2 * G), s1 * Math.cos(k1 * G) + s2 * Math.cos(k2 * G)), 1e-6); }
    else { const [c, al, be] = v.ask.match(/\d+/g).map(Number); bijna(x / Math.tan(al * G) + x / Math.tan(be * G), c, 1e-6); } }
  assert.equal(gezien.size, 3);
});
test('animaties: scharnier, zwaaiende zijde, hoogtelijn en omgeschreven cirkel', () => {
  const X = D.SINUSANIM; bijna(X.kwad(60), 49); bijna(X.kwad(90), 89); bijna(X.kwad(120), 129);
  bijna(X.hoogte.h, X.hoogte.a * Math.sin(X.hoogte.be * G)); bijna(X.zwaai.b1 + X.zwaai.b2, 180); bijna(X.binnen(40, 110), 110);
});
