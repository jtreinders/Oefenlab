/* Hulpknoppen ronde 16 van #2276: de animaties en elk rekenvoorbeeld in de hulpteksten van Periodieke functies en machten, Gelijkvormigheid,
   Sinus/cosinus/tangens, Kwadratische vergelijkingen en Meetkundig construeren. Draai: node --test bronnen/tests/uitleghulp-ronde-16.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
globalThis.document = { addEventListener() {} };
const lees = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
['uitlegbeeld.js', 'uitlegrooster.js', 'kwadratische-vergelijkingen/uitleghulp.js'].forEach(p => (0, eval)(lees('site/wiskunde/' + p)));
const lab = (id, extra) => new Function(lees(`bronnen/wiskundelab/labs/${id}/hulp.js`) + `;return { HULP, X: ${extra} };`)();
const VB = lab('verbandenlab', 'VERBANDANIM'), GV = lab('gelijkvormigheidslab', 'GELIJKANIM'), GO = lab('goniometrielab', 'GONIOANIM');
const mc = await import('../../site/wiskunde/construeren/uitleghulp.js'), KV = { HULP: globalThis.HULP_KWADRATISCH, X: globalThis.HULP_KWADRATISCH_MODEL }, MC = { HULP: mc.HULP, X: mc.MODEL };
const A = window.UitlegHulp.animaties, STAPPEN = globalThis.HULP_KWADRATISCH_STAPPEN;
const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`), stuk = (t, a, b) => t.slice(t.indexOf(a), t.indexOf(b, t.indexOf(a)));
const walks = id => [...stuk(lees(`bronnen/wiskundelab/labs/${id}/lab.js`), 'const WALKS=[', 'const LAB=').matchAll(/\{id:'([^']+)',t:/g)].map(m => m[1]);
const LABS = { verbandenlab: [VB, walks('verbandenlab'), ''], gelijkvormigheidslab: [GV, walks('gelijkvormigheidslab'), ''], goniometrielab: [GO, walks('goniometrielab'), ''],
  kwadratisch: [KV, Object.values(STAPPEN).flat(), 'kwadratische-vergelijkingen/'],
  construeren: [MC, [...stuk(lees('site/wiskunde/construeren/app.js'), 'const WALK = [', '\n];').matchAll(/\{id: '([^']+)', t:/g)].map(m => m[1]), 'construeren/'] };

test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN, en ze wordt gebruikt', () => {
  const alles = Object.values(LABS).map(([l]) => JSON.stringify(l.HULP)).join('');
  assert.equal(Object.keys(A).length, 87);
  for (const [k, a] of Object.entries(A)) { const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); assert.ok(alles.includes(`data-uh-anim=\\"${k}\\"`), `${k} staat in geen hulptekst`); }
  for (const [, k] of alles.matchAll(/data-uh-anim=\\"([^"\\]+)/g)) assert.ok(A[k], `${k} bestaat niet`);
});
test('elke stap heeft een hulptekst of een reden, en de teksten blijven kort', () => {
  for (const [id, [l, ids, map]] of Object.entries(LABS)) {
    assert.ok(ids.length >= 10); assert.equal(new Set(ids).size, ids.length, id);
    assert.deepEqual(Object.keys(l.HULP).filter(k => k !== 'vervolg').sort(), [...ids].sort(), id);
    for (const [k, v] of Object.entries(l.HULP)) for (const w of ['snap', 'meer']) if (v[w]) { const n = v[w].replace(/<[^>]+>/g, ' ').trim().split(/\s+/).length; assert.ok(n >= 25 && n <= 80, `${id} ${k}: ${n} woorden`); }
    for (const v of [...l.HULP.vervolg, ...Object.values(l.HULP).flatMap(h => h.voorkennis || [])]) if (v.naar) lees('site/wiskunde/' + map + v.naar);
  }
});
test('kwadratische vergelijkingen: een ID voor elk uitgewerkt voorbeeld', () => {
  for (const [k, ids] of Object.entries(STAPPEN)) { const regel = lees('site/wiskunde/kwadratische-vergelijkingen/uitleg.js').split('\n').find(r => r.trim().startsWith(`"${k}":`)); assert.equal(regel.match(/class=\\"voorbeeld\\"/g).length, ids.length, k); }
});
test('periodieke functies en machten: elk voorbeeld nagerekend', () => {
  const X = VB.X; assert.deepEqual([0, 4, 8].map(X.rad.h).map(Math.round), [0, 100, 0]); assert.deepEqual([X.dobber.midden, X.dobber.uitslag], [5, 3]);
  assert.deepEqual([X.sprong.keer, X.sprong.rest], [3, 2]); bijna(X.sprong.f(17), X.sprong.f(2)); for (const [t, h] of X.golf.punten) bijna(X.golf.f(t), h);
  assert.deepEqual(X.derde, [8, -8]); assert.equal(X.schuif.f(X.schuif.punt[0]), X.schuif.punt[1]); assert.deepEqual(X.uitpak.slice(0, 3), [113, 108, 27]); bijna(X.uitpak[3], 3);
  bijna(X.kwart.stap ** 4, 81); assert.deepEqual([X.kubus.goed, X.kubus.fout], [16, 64]); assert.deepEqual(X.vierkant, [1, 2, 4]);
  for (const [a, b] of X.klem.rijen) assert.ok(X.klem.f(a) < 12 && X.klem.f(b) > 12, `${a} en ${b}`); assert.ok(X.klem.rijen.every(([a, b]) => a <= 5.76 && b >= 5.76));
  for (const d of X.tegels.rijen) assert.equal(12 % d, 0);
});
test('gelijkvormigheid: elk voorbeeld nagerekend', () => {
  const X = GV.X; assert.deepEqual([X.factor.f, X.factor.tweede], [1.5, 6]); assert.equal(X.kruis.links, X.kruis.rechts); bijna(X.strook.x / (X.strook.x + 6), 2 / 5); assert.equal(X.hoeken.c, 70);
  const lengte = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), Z = X.zandloper; bijna(lengte(Z.S, Z.C) / lengte(Z.S, Z.A), 1.5); bijna(lengte(Z.C, Z.D) / lengte(Z.A, Z.B), 1.5);
  assert.deepEqual([X.schaal.meter, X.schaal.km], [500, 2]); assert.deepEqual(X.opp.map(v => v / 6), [1, 2, 4]); assert.deepEqual(X.inhoud, [1, 3, 9, 27]); assert.deepEqual([1, 2, 3].map(X.muis.per), [6, 3, 2]);
  bijna(lengte(X.zwaar.C, X.zwaar.Z) / lengte(X.zwaar.Z, [(X.zwaar.A[0] + X.zwaar.B[0]) / 2, (X.zwaar.A[1] + X.zwaar.B[1]) / 2]), 2); assert.equal(X.drie.CZ, 2 * X.drie.ZM);
  bijna(lengte(X.zwaar.A, X.zwaar.B) / lengte(X.waarom.P, X.waarom.Q), 2);
});
test('sinus, cosinus en tangens: elk voorbeeld nagerekend', () => {
  const X = GO.X, r = Math.PI / 180; bijna(X.fiets.h, .15); bijna(1.5 / 10, .15); assert.equal(X.procent[0].toFixed(1), '5.7'); bijna(X.procent[2], 45);
  for (const [a, o] of X.groei) bijna(o / a, Math.tan(40 * r)); bijna(X.trap.bc, 4 * Math.tan(50 * r)); bijna(X.ruil.ac * Math.tan(50 * r), 8); assert.equal(6 / 3, 2);
  for (const [s, c] of X.stok) bijna(s * s + c * c, 1); bijna(X.co[0], X.co[1]); bijna(X.co[0], .5); bijna(X.machine[1], 30); bijna(X.ladder.h ** 2 + 1, 16);
  bijna(X.oog.dh, 10.4); assert.equal(X.oog.hoek.toFixed(1), '27.5'); assert.equal(X.vloer.schuin, 10); assert.equal(Math.round(X.rad.graden), 1719); bijna(Math.tan(45 * r), 1);
});
test('kwadratische vergelijkingen: elk voorbeeld nagerekend', () => {
  const X = KV.X; for (const x of [2, -4]) { assert.equal(X.balans.l(x), X.balans.r(x)); assert.equal(x * x + 2 * x, 8); } X.bordje.op.forEach(x => assert.equal(X.bordje.f(x), 12));
  for (const x of [5, 9, -2.5]) { bijna(X.verschil.opp(x), X.verschil.na(x)); assert.equal((x + 5) * (x + 2), x * x + 7 * x + 10); bijna(X.d.D(5), 16); }
  assert.deepEqual([0, 2].map(x => X.kwijt.f(x) + 0), [0, 0]); assert.equal(X.kwijt.g(2), 0); X.vul.op.forEach(x => { assert.equal(x * x + 8 * x, 9); assert.equal((x + 4) ** 2, 25); });
  assert.deepEqual([X.bagdad.strook, X.bagdad.hoeken, X.bagdad.samen, X.bagdad.x], [2.5, 25, 64, 3]); for (const x of [3, -13]) assert.equal(x * x + 10 * x, 39);
  bijna(X.afstand.r ** 2, 5); assert.equal((3 + X.afstand.r).toFixed(2), '5.24'); assert.equal((3 - X.afstand.r).toFixed(2), '0.76'); assert.ok(X.boven.f(-3) === 1 && X.boven.f(-5) === 5 && X.boven.f(-1) === 5);
  assert.deepEqual([X.pm.D, X.pm.as, X.pm.stap], [16, 3, 2]); for (const x of [1, 5]) assert.equal(x * x - 6 * x + 5, 0); assert.deepEqual([5, 8, 9, 10].map(X.d.D), [16, 4, 0, -4]);
  assert.deepEqual([X.kaarten.a, X.kaarten.b, X.kaarten.c], [2, -3, -5]); assert.equal(X.kaarten.was(4), 2 * 16 - 3 * 4 - 5); X.product.forEach(([a, b]) => assert.equal(a * b, 12)); assert.ok(!Number.isInteger(Math.sqrt(X.deuren.D)));
  assert.deepEqual([0, 2, 3, 4].map(X.hoogte.f), [8, 0, -1, 0]); X.zak.op.forEach(x => assert.equal(X.zak.f(x), 3)); assert.deepEqual([1, 3, 5, -7].map(X.terras.opp), [3, 15, 35, 35]); assert.deepEqual([1, 3, 5].map(X.bal.h), [25, 45, 25]);
});
test('meetkundig construeren: de tekeningen kloppen meetkundig', () => {
  const X = MC.X, d = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]); assert.deepEqual([80, 45, 0].map(X.zwem.d), [100, 75, 60]);
  assert.ok(X.opening.r[0] < X.opening.helft && X.opening.r[1] === X.opening.helft && X.opening.r[2] > X.opening.helft); for (const y of [36, 116, 176]) bijna(d([180, y], X.vrienden.a), d([180, y], X.vrienden.b));
  X.mast.punten.forEach(p => bijna(d(p, X.mast.m), X.mast.r, 1e-6)); bijna(X.bal.r(100), 50); bijna(d(X.stomp.c[1], X.stomp.a) ** 2 + d(X.stomp.c[1], X.stomp.b) ** 2, 180 ** 2, 1e-6);
  const [a, b, c] = X.ballon.punten, lijn = (p, q) => Math.abs((q[0] - p[0]) * (p[1] - X.ballon.m[1]) - (p[0] - X.ballon.m[0]) * (q[1] - p[1])) / d(p, q); [[a, b], [b, c], [c, a]].forEach(([p, q]) => bijna(lijn(p, q), X.ballon.r, 1e-6));
  const t = X.zwaar.t; assert.deepEqual(X.zwaar.m, [(t[0][0] + t[1][0]) / 2, 176]); [0, 1].forEach(i => bijna((t[0][i] + t[1][i] + t[2][i]) / 3, X.zwaar.z[i])); bijna(d(t[2], X.zwaar.z), 2 * d(X.zwaar.z, X.zwaar.m));
});
