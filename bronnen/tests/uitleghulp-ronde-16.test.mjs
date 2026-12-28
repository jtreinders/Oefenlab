/* Hulpknoppen ronde 16 van #2276: de animaties en elk rekenvoorbeeld in de hulpteksten van Periodieke functies en machten, Gelijkvormigheid
   en Sinus, cosinus, tangens. Draai: node --test bronnen/tests/uitleghulp-ronde-16.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur, tel } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
globalThis.document = { addEventListener() {} };
const lees = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
['site/wiskunde/uitlegbeeld.js', 'site/wiskunde/uitlegrooster.js'].forEach(p => (0, eval)(lees(p)));
const lab = (id, extra) => new Function(lees(`bronnen/wiskundelab/labs/${id}/hulp.js`) + `;return { HULP, X: ${extra} };`)();
const VE = lab('verbandenlab', 'VERBANDANIM'), GE = lab('gelijkvormigheidslab', 'GELIJKANIM'), GO = lab('goniometrielab', 'GONIOANIM');
const A = window.UitlegHulp.animaties, bij = (k, i) => A[k].teken(i / (A[k].fasen - 1)).svg;
const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`), rond = (x, d) => (+x).toFixed(d);
const LABS = { verbandenlab: VE, gelijkvormigheidslab: GE, goniometrielab: GO };

test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN, en ze wordt gebruikt', () => {
  const alles = Object.values(LABS).map(l => JSON.stringify(l.HULP)).join('');
  assert.equal(Object.keys(A).length, 30);
  for (const [k, a] of Object.entries(A)) { const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); assert.ok(alles.includes(`data-uh-anim=\\"${k}\\"`), `${k} staat in geen hulptekst`); }
  for (const [, k] of alles.matchAll(/data-uh-anim=\\"([^"\\]+)/g)) assert.ok(A[k], `${k} bestaat niet`);
});
test('elke stap van de uitleg heeft een hulptekst of een reden, en de teksten blijven kort', () => {
  for (const [id, l] of Object.entries(LABS)) {
    const bron = lees(`bronnen/wiskundelab/labs/${id}/lab.js`), walks = bron.slice(bron.indexOf('const WALKS=['), bron.indexOf('const LAB='));
    const ids = [...walks.matchAll(/\{id:'([^']+)',t:/g)].map(m => m[1]); assert.ok(ids.length > 10); assert.equal(new Set(ids).size, ids.length);
    assert.deepEqual(Object.keys(l.HULP).filter(k => k !== 'vervolg').sort(), [...ids].sort(), id);
    for (const [k, v] of Object.entries(l.HULP)) for (const w of ['snap', 'meer']) if (v[w]) { const n = v[w].replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length; assert.ok(n >= 25 && n <= 80, `${id} ${k}: ${n} woorden`); }
    for (const v of [...l.HULP.vervolg, ...Object.values(l.HULP).flatMap(h => h.voorkennis || [])]) if (v.naar) lees('site/wiskunde/' + v.naar);
  }
});
test('periodieke functies en machten: elk voorbeeld nagerekend', () => {
  const X = VE.X, R = X.rad; assert.deepEqual([R.top, R.dal, (R.top + R.dal) / 2, R.top - R.as], [10, 2, 6, 4]);
  for (const [t, h] of [[0, 6], [2, 10], [4, 6], [6, 2], [8, 6], [16, 6]]) bijna(R.h(t), h); for (const t of [1, 3.5, 7]) bijna(R.h(t + R.periode), R.h(t));
  assert.deepEqual([X.sprong.heel, X.sprong.rest], [6, 2]); assert.equal(6 * 8 + 2, 50); bijna(R.h(50), R.h(2));
  assert.equal(rond(X.macht.f(.5, 2), 2), '0.25'); assert.equal(rond(X.macht.f(.5, 4), 2), '0.06'); assert.equal(rond(X.macht.f(1.5, 4), 2), '5.06'); assert.equal(X.macht.f(1.5, 2), 2.25); for (const n of [2, 4, 6]) { assert.equal(X.macht.f(1, n), 1); assert.equal(X.macht.f(-1, n), 1); }
  assert.deepEqual(X.draai.Q, [-2, -8]); assert.equal(X.draai.f(X.draai.P[0]), X.draai.P[1]); assert.equal(X.draai.f(X.draai.Q[0]), X.draai.Q[1]); assert.equal((-2) ** 4, 16);
  assert.deepEqual(X.snij.even.opl(16), [-2, 2]); assert.deepEqual(X.snij.even.opl(-16), []); assert.deepEqual(X.snij.oneven.opl(8), [2]); assert.deepEqual(X.snij.oneven.opl(-8), [-2]);
  assert.equal(3 ** 4, 81); assert.equal((-3) ** 4, 81); assert.equal((-4) ** 3, -64); assert.equal(2 * 0 ** 4 + 1, 1);
  assert.deepEqual(X.terras.d.map(X.terras.b), [12, 6, 3]); X.terras.d.forEach(d => assert.equal(d * X.terras.b(d), 24));
  assert.deepEqual([.5, 1, 1.5, 2.5, 3, 3.01].map(X.parkeer.prijs), [2, 2, 3.5, 5, 5, 6.5]);
});
test('gelijkvormigheid: elk voorbeeld nagerekend', () => {
  const X = GE.X; assert.deepEqual(X.groei.groot, [6, 8, 10]); assert.equal(3 ** 2 + 4 ** 2, 5 ** 2); assert.equal(rond(X.groei.hoek, 0), '37');
  assert.deepEqual([X.tabel.keer, X.tabel.x], [2.5, 15]); assert.equal(4 * 15, 6 * 10);
  const E = X.evenwijdig; bijna(Math.atan2(E.P[1] - E.Q[1], E.Q[0] - E.P[0]) * 180 / Math.PI, 60, 1e-9);
  assert.deepEqual([X.zandloper.k, X.zandloper.CD], [1.5, 9]); assert.deepEqual([X.snavel.AB, X.snavel.k, X.snavel.BC], [10, 2.5, 12.5]);
  assert.deepEqual([X.tegels.opp, X.tegels.groot, X.tegels.groot / X.tegels.opp], [4, 36, 9]); assert.equal(tel(bij('ge-tegels', 2), '<polygon'), 9); assert.equal(X.kubus.aantal, 8); assert.equal(tel(bij('ge-kubus', 3), '<polygon'), 24);
  const Z = X.zwaar, M = Z.mid(Z.A, Z.B), d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]); bijna(d(Z.C, Z.Z) / d(Z.Z, M), 2, 1e-9); assert.deepEqual([Z.CZ, Z.ZM], [8, 4]);
  for (const [p, m] of [[Z.A, Z.mid(Z.B, Z.C)], [Z.B, Z.mid(Z.A, Z.C)]]) bijna(d(p, Z.Z) / d(Z.Z, m), 2, 1e-9);
  assert.equal(180 - 50 - 60, 70); assert.equal(6 * 25000, 150000); assert.equal(150000 / 100, 1500); assert.equal(1500 / 1000, 1.5);
});
test('sinus, cosinus, tangens: elk voorbeeld nagerekend', () => {
  const X = GO.X, g = Math.PI / 180; assert.deepEqual(X.helling.omhoog.map(v => rond(X.helling.hoek(v), 1)), ['3.4', '26.6', '45.0']);
  assert.deepEqual(X.vast.a.map(a => rond(X.vast.o(a), 1)), ['2.8', '5.6', '4.2']); X.vast.a.forEach(a => assert.equal(rond(X.vast.o(a) / a, 2), '0.70'));
  assert.deepEqual(X.ladder.hoeken.map(h => [rond(X.ladder.sin(h), 2), rond(X.ladder.cos(h), 2)]), [['0.64', '0.77'], ['0.94', '0.34'], ['0.34', '0.94']]);
  assert.deepEqual(X.ladder.zoek.map(h => rond(X.ladder.sin(h), 3)), ['0.342', '0.766', '0.571']); assert.equal(rond(X.ladder.doel, 3), '0.571'); assert.equal(rond(Math.asin(4 / 7) / g, 1), '34.8');
  assert.equal(X.toren.verschil, 20); assert.equal(rond(X.toren.hoek, 1), '33.7'); assert.equal(rond(X.vouw.AD, 2), '7.66'); assert.equal(rond(X.vouw.AB, 1), '15.3');
  assert.equal(X.balk.AC, 5); assert.equal(rond(X.balk.hoek, 1), '31.0'); assert.equal(2 * 5, 10); assert.equal(10 / 2, 5); assert.equal(rond(45 / (2 * Math.PI), 1), '7.2'); assert.equal(rond(2 * Math.PI, 2), '6.28');
  const V = X.driehoek.vanuit; assert.equal(V.A.overstaand, V.B.aanliggend); assert.equal(V.A.aanliggend, V.B.overstaand); assert.equal(V.A.schuin, V.B.schuin);
});
