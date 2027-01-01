/* Rekencontroles bij de vier labs Thermodynamica (hoger onderwijs): bekende waarden, vragen, beelden en hulpanimaties.
   Draai: node --test bronnen/tests/thermodynamica.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import {keur} from './animatie-keuring.mjs';
globalThis.window = globalThis;
globalThis.document = {getElementById: () => ({}), head: {appendChild() {}}, createElement: () => ({}), addEventListener() {}};
const S = '../../site/hoger-onderwijs/';
await import('../../site/gedeeld/uitleghulp.js');
const toeval = s => () => (s = (s * 16807) % 2147483647) / 2147483647, bijna = (a, b, p = .005) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p + 1e-9, `${a} ≠ ${b}`);
const LABS = ['kinetische-gastheorie', 'kringprocessen', 'entropie', 'fasediagrammen'], M = {};
for (const l of LABS) M[l] = {K: await import(`${S}${l}/kern.js`), ...await import(`${S}${l}/beeld.js`), ...await import(`${S}${l}/uitleg.js`), ...await import(`${S}${l}/uitleghulp.js`)};
const heel = (teken, b) => { const T = teken(b), s = T.vast + (T.boven || '') + [0, .7, 1.9, 3.4, 7.3].map(t => T.los ? T.los(t) : '').join('') + T.label; assert.ok(!/NaN|undefined|Infinity/.test(s), JSON.stringify(b)); assert.ok(T.label.length > 20); return T; };

test('kinetische gastheorie: bekende waarden', () => {
  const {K} = M['kinetische-gastheorie'];
  bijna(K.vrms('N2', 300), 517); bijna(K.vrms('He', 300), 1367); bijna(K.vgem('N2', 300) / K.vtop('N2', 300), 2 / Math.sqrt(Math.PI)); bijna(K.onder('N2', 300, 5000), 1);
  bijna(K.Cv(3), 12.47); bijna(K.Cp(5) - K.Cv(5), K.R); bijna(K.gamma(5), 1.4); bijna(K.weglengte(.364, 300, 1e5) * 1e9, 70.4);
  const v = K.snelheden('N2', 300, 400); bijna(Math.sqrt(v.reduce((s, x) => s + x * x, 0) / 400), 517, .02);   // de getekende moleculen volgen de verdeling
});
test('kringprocessen: elke kring sluit en klopt met de formule', () => {
  const {K} = M.kringprocessen, O = {recht: {p1: 100, p2: 300, V1: 10, V2: 30}, carnot: {Th: 600, Tk: 300, r: 2}, stirling: {Th: 600, Tk: 300, r: 2}, otto: {r: 9, T3: 2200}, diesel: {r: 18, rc: 2}};
  for (const [t, o] of Object.entries(O)) { const C = K.kring(t, o), A = C.L[0].A, B = C.L.at(-1).B; bijna(A.p, B.p, 1e-6); bijna(A.V, B.V, 1e-6); bijna(C.W, C.Qin - C.Quit, 1e-6); assert.ok(C.W / C.Qin <= K.carnot(C.Tmax, C.Tmin) + 1e-9); for (const P of C.L) bijna(P.dU, P.Q - P.W, 1e-6); }
  const e = (t, o) => { const C = K.kring(t, o); return C.W / C.Qin; }; bijna(e('carnot', O.carnot), .5); bijna(e('otto', O.otto), K.otto(9)); bijna(e('diesel', O.diesel), K.diesel(18, 2)); bijna(K.otto(9), .5848);
  const P = K.proces('adiabaat', K.toestand(.8, {p: 100, V: 20}), {V: 5}, 5); bijna(P.B.p * P.B.V ** 1.4, 100 * 20 ** 1.4); assert.equal(Math.abs(P.Q) < 1e-9, true);
});
test('entropie: bekende waarden en de tweede hoofdwet', () => {
  const {K} = M.entropie; assert.equal(K.manieren(6, 3), 20); assert.equal(K.manieren(40, 20), 137846528820); bijna(K.dSwarm(1, 4180, 293, 373), 1009, .002); bijna(K.dSgas(1, 3, 1, 2), 5.763);
  for (const [a, b] of [[280, 360], [360, 280], [300, 301]]) { const E = K.eind(1, a, 2, b); assert.ok(K.dSwarm(1, 4180, a, E) + K.dSwarm(2, 4180, b, E) > 0); }
  bijna(K.dSbronnen(1200, 600, 300), 2); assert.ok(Math.abs(K.dSbronnen(1000, 600, 300, 500)) < 1e-9);
});
test('fasediagrammen: tripelpunt, kookpunt, Maxwell en Raoult', () => {
  const {K} = M.fasediagrammen; bijna(K.overgang('water', 101325), 373.12, .0005); bijna(K.overgang('co2', 101325), 194.69, .0005); bijna(K.STOF.co2.damp(293.15), 5.73e6);
  for (const s of ['water', 'co2']) { const Q = K.STOF[s]; bijna(Q.damp(Q.Tt), Q.pt, .002); bijna(Q.sub(Q.Tt), Q.pt, .002); bijna(Q.smelt(Q.Tt), Q.pt, .01); bijna(Q.damp(Q.Tc), Q.pc, .002); }
  const X = K.maxwell(.9); bijna(X.p, .647); bijna(X.vl, .603); bijna(X.vg, 2.349); bijna(K.pred(1, 1), 1);
  assert.equal(K.fase('co2', 180, 101325), 'vast'); assert.equal(K.fase('co2', 300, 101325), 'gas'); assert.equal(K.fase('water', 300, 101325), 'vloeibaar'); assert.equal(K.fase('water', 700, 3e7), 'superkritisch');
  bijna(K.kookmengsel(1), 80.1); bijna(K.kookmengsel(0), 110.6); for (const x of [.2, .5, .8]) { const T = K.kookmengsel(x); bijna(K.vloei(T), x); assert.ok(K.damp(T) > x); }
});
for (const l of LABS) {
  const {K, teken, WALK, HULP, SCENES} = M[l];
  test(`${l}: vragen kloppen, opties uniek, beeld is te tekenen`, () => {
    for (const L of K.LEVELS) { const r = toeval(47); for (let i = 0; i < 80; i++) { const Q = K.maakVraag(L.id, 'hbo', r), t = JSON.stringify(Q); assert.ok(!/NaN|undefined|Infinity|null/.test(t), t);
      let b = {...Q.beeld, open: true}; heel(teken, b);
      for (const s of Q.stappen) {
        if (s.soort === 'keuze') { assert.ok(s.opties.includes(s.goed) && s.opties.length > 1, t); assert.equal(new Set(s.opties).size, s.opties.length, t); }
        else { assert.ok(K.kloptStap(s, K.leesGetal(K.komma(s.antwoord)), 'hbo'), t); for (const [w, u] of s.fouten || []) assert.ok(!K.kloptStap(s, w, 'hbo') && u, `${s.vraag} ${w}`); }
        b = {...b, ...s.toon}; heel(teken, b); } } }
  });
  test(`${l}: elke uitlegstap is te tekenen en het beeld verraadt niets`, () => {
    for (const w of WALK) { assert.ok(SCENES.includes(w.b.scene)); heel(teken, w.b); assert.ok(HULP[w.id]?.snap && HULP[w.id]?.meer, w.id); }
    for (const L of K.LEVELS) { const Q = K.maakVraag(L.id, 'hbo', toeval(5)); if (Q.beeld.dicht) { const d = heel(teken, {...Q.beeld, open: true}), o = heel(teken, {...Q.beeld, dicht: false}); assert.notEqual(d.vast + d.label + (d.los?.(1) || ''), o.vast + o.label + (o.los?.(1) || ''), L.id); }; }
  });
  test(`${l}: hulpanimaties`, async () => {
    const A = window.UitlegHulp.animaties, namen = [...new Set(Object.values(HULP).flatMap(h => [h.snap, h.meer]).filter(Boolean).flatMap(h => [...h.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1])))];
    assert.ok(namen.length >= 4); for (const n of namen) { const a = A[n]; assert.ok(a, n); const T = Array.from({length: a.fasen}, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({FASEN: a.fasen, teksten: () => T, beeld: a.teken}); }
  });
}
