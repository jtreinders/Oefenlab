/* Hulpknoppen ronde 15 van #2276: de animaties en elk rekenvoorbeeld in de hulpteksten van Lijnen en stelsels, Parabolen, Ongelijkheden,
   Herleiden, Rekenen met letters en Groei. Draai: node --test bronnen/tests/uitleghulp-ronde-15.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur, tel } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
globalThis.document = { addEventListener() {} };
const lees = p => readFileSync(new URL('../../' + p, import.meta.url), 'utf8');
['site/wiskunde/uitlegbeeld.js', 'site/wiskunde/uitlegrooster.js'].forEach(p => (0, eval)(lees(p)));
const lab = (id, extra) => new Function(lees(`bronnen/wiskundelab/labs/${id}/hulp.js`) + `;return { HULP, X: ${extra} };`)();
const LI = lab('lijnenlab', 'LIJNANIM'), PA = lab('parabolenlab', 'PARABOOLANIM'), ON = lab('ongelijkhedenlab', 'ONGELIJKANIM'),
  HE = lab('herleidlab', 'HERLEIDANIM'), LE = lab('letterslab', 'LETTERANIM'), GR = lab('groeilab', 'GROEIANIM');
const A = window.UitlegHulp.animaties, bij = (k, i) => A[k].teken(i / (A[k].fasen - 1)).svg;
const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);
const LABS = { lijnenlab: LI, parabolenlab: PA, ongelijkhedenlab: ON, herleidlab: HE, letterslab: LE, groeilab: GR };

test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN, en ze wordt gebruikt', () => {
  const alles = Object.values(LABS).map(l => JSON.stringify(l.HULP)).join('');
  assert.ok(Object.keys(A).length >= 39);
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
test('lijnen en stelsels: elk voorbeeld nagerekend', () => {
  const X = LI.X; assert.equal(X.trap.f(0), 1); assert.equal(X.trap.f(3) - X.trap.f(2), 2); assert.equal(X.trap.g(3) - X.trap.g(2), -1);
  assert.deepEqual([X.helling.dx, X.helling.dy, X.helling.a], [4, 8, 2]); assert.equal(X.terug.b, -3); assert.deepEqual(X.terug.op(2), [0, -3]);
  assert.equal(X.assen.f(0), 4); assert.equal(X.assen.f(4), 0); assert.equal(X.taxi.blauw(X.taxi.x), X.taxi.oranje(X.taxi.x)); assert.equal(X.taxi.blauw(4), 11);
  assert.deepEqual([X.doos.x, X.doos.y, X.doos.klopt], [6, 2, 20]); for (const [x, y] of [...X.paren.p, X.paren.extra]) { assert.equal(x + 2 * y, 8); assert.equal(X.paren.f(x), y); }
});
test('parabolen: elk voorbeeld nagerekend', () => {
  const X = PA.X; assert.deepEqual([X.haakjes.met, X.haakjes.zonder], [9, -9]); assert.deepEqual([1, 2, .5].map(X.smal.h), [4, 8, 2]);
  assert.equal(X.top.x, 2); assert.equal(X.top.f(2), -4); assert.equal(X.top.f(0), X.top.f(4)); assert.equal(X.top.f(2, 3), -1);
  assert.deepEqual([0, 2, 4, 6].map(x => X.nul.f(x) + 0), [12, 0, -4, 0]); assert.equal(X.familie.a, 2); assert.equal(X.familie.f(2, 2), -2); for (const a of [1, 3, -1, 2]) { bijna(X.familie.f(1, a), 0); bijna(X.familie.f(3, a), 0); }
  for (const p of [0, 2, -4]) { const [x, y] = X.knop.top(p); bijna(X.knop.f(x, p), y); assert.ok(X.knop.f(x + .1, p) > y && X.knop.f(x - .1, p) > y); }
  assert.deepEqual([0, 4, 6].map(X.d.D), [16, 0, -8]); assert.equal(X.d.f(0, 0), 0); assert.equal(X.d.f(4, 0), 0); assert.equal(X.d.f(2, 4), 0); assert.equal(X.d.f(2, 6), 2);
});
test('ongelijkheden: elk voorbeeld nagerekend', () => {
  const X = ON.X; assert.ok(X.spiegel.a < X.spiegel.b && X.spiegel.a * X.spiegel.keer > X.spiegel.b * X.spiegel.keer);
  for (const x of X.onder.snij) assert.equal(X.onder.f(x), X.onder.g(x)); assert.ok(X.onder.f(1) < X.onder.g(1) && X.onder.f(-2) > X.onder.g(-2) && X.onder.f(4) > X.onder.g(4));
  for (const x of X.dal.nul) assert.equal(X.dal.f(x), 0); assert.ok(X.dal.f(2.5) < 0 && X.dal.f(0) > 0 && X.dal.f(5) > 0);
  for (let x = -4; x <= 4; x += .25) assert.ok(X.zweef.f(x) >= 2); assert.equal(X.zweef.f(2), 6);
  assert.ok(-3 * -4 <= 12 && -3 * 0 <= 12 && !(-3 * -5 <= 12)); assert.ok(bij('on-interval', 2).includes('⟨−1, 4]'));
});
test('herleiden: elk voorbeeld nagerekend', () => {
  const X = HE.X; for (const x of [1, 7, -2.5]) { assert.equal(3 * (x + 2), 3 * x + 6); assert.equal((x + 4) * (x + 1), x * x + 5 * x + 4); assert.equal(10 * x ** 3 / (5 * x), 2 * x * x); assert.equal((6 * x + 9) / 3, 2 * x + 3); assert.equal(x * x + 4 * x, (x + 2) ** 2 - 4); }
  assert.equal(tel(bij('he-zakjes', 2), '<circle'), X.zakjes.groepen * X.zakjes.los); assert.equal(tel(bij('he-delen', 0), '<polygon') , X.delen.zakjes);
  assert.equal(X.delen.zakjes / X.delen.kinderen, 2); assert.equal(X.delen.knikkers / X.delen.kinderen, 3); assert.equal(X.wortel.klein, 2); bijna(Math.sqrt(18), 3 * Math.sqrt(2), 1e-12);
  assert.deepEqual([X.afsplits.half, X.afsplits.hoek], [2, 4]); assert.equal(X.omweg.c, 5); assert.equal(X.omweg.a + X.omweg.b, 7);
  assert.equal(-2 * (7 - 5), -4); assert.equal(-2 * 7 + 10, -4); assert.equal(-2 * 7 - 10, -24); assert.equal(13 ** 2, 169); assert.equal(10 ** 2 + 3 ** 2, 109); assert.equal(2 * 10 * 3, 60);
  assert.equal(21 * 19, 399); assert.equal(52 * 48, 2496); bijna(10 / Math.sqrt(5), 2 * Math.sqrt(5), 1e-12); bijna(1 / 2 + 1 / 3, 3 / 6 + 2 / 6, 1e-12);
});
test('rekenen met letters: elk voorbeeld nagerekend', () => {
  const X = LE.X; assert.equal(X.zakjes.links + X.zakjes.rechts, 5); assert.equal(tel(bij('le-zakjes', 2), '<polygon'), 5); assert.equal(X.tegels.aantal, 10); assert.equal(X.groepjes.samen, 6); assert.equal(X.weg.boven - X.weg.onder, 3); X.halveren.waarde.forEach((w, i, r) => i && bijna(w, r[i - 1] / 2, 1e-12)); assert.equal(X.halveren.waarde[X.halveren.exp.indexOf(0)], 1); assert.equal(X.machine.K, 45); assert.equal((X.machine.K - X.machine.plus) / X.machine.keer, X.machine.n);
  for (const a of [2, 5, -3]) { assert.equal(3 * a + 2 * a, 5 * a); assert.equal(2 * a * 5 * a, 10 * a * a); assert.equal((a ** 2) ** 3, a ** 6); bijna(a / 2 + a / 3, 5 * a / 6, 1e-12); }
  assert.deepEqual([X.strook.noemer, X.strook.teller], [6, 5]); bijna(X.komma.cijfer * 10 ** -X.komma.stappen, X.komma.getal, 1e-15);
  assert.equal(-2 * (10 - 4), -12); assert.equal(-2 * 10 + 8, -12); assert.equal(-2 * 10 - 8, -28);
});
test('groei: elk voorbeeld nagerekend', () => {
  const X = GR.X; bijna(X.honderd.factor, 1.05); assert.equal(tel(bij('gr-honderd', 2), '<polygon'), 105); assert.deepEqual(X.sneeuw.rij, [100, 150, 225, 337.5]);
  X.tabel.lin.slice(1).forEach((v, i) => assert.equal(v - X.tabel.lin[i], 3)); X.tabel.exp.slice(1).forEach((v, i) => assert.equal(v / X.tabel.exp[i], 2));
  assert.equal(X.dubbel.g.toFixed(2), '1.26'); for (const [b, t, v] of [[10, 3, 20], [10, 6, 40], [50, 3, 100], [50, 6, 200]]) bijna(X.dubbel.f(b)(t), v, 1e-9);
  assert.deepEqual([0, 5, 10, 15, 20].map(X.half.f), [800, 400, 200, 100, 50]); assert.equal((1.0417 ** 12).toFixed(2), '1.63'); assert.equal((1.0344 ** 12).toFixed(2), '1.50'); assert.equal((50 / 12).toFixed(2), '4.17'); assert.equal(112 / 100, 1.12);
});
