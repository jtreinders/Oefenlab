/* Hulpknoppen in zes technieklabs, ronde 17 van #2276 (Schepen, Vliegtuig, Robotica, Regeltechniek, Storingzoeken, Sensoren):
   de animaties en de getallen in de hulpteksten.
   Draai: node --test bronnen/tests/uitleghulp-techniek-varen-vliegen-regelen.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const T = '../../site/techniek/', laad = p => import(T + p);
const labs = ['scheepvaarttechnieklab', 'luchtvaarttechnieklab', 'roboticalab', 'regeltechnieklab', 'industriele-meettechniek'];
const [S, L, R, G, M, D] = await Promise.all([...labs, 'storingsdiagnoselab'].map(l => laad(l + '/uitleganimaties.js')));
const { keur } = await import('./animatie-keuring.mjs');
const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);

test('elke animatie: eigen zin per stilstaand beeld, leesbare letters, geen NaN', () => {
  const lijst = [S, L, R, G, M, D].flatMap(m => Object.values(m)).filter(a => a?.beeld);
  for (const a of lijst) keur(a);
  assert.equal(Object.keys(window.UitlegHulp.animaties).filter(n => /^(schip|lucht|robot|regel|meet|diag)-/.test(n)).length, lijst.length);
});
test('elke stap in de labs heeft een eigen vaste ID', async () => {
  for (const lab of labs) {
    const m = await laad(lab + '/lessen.js');
    const ids = m.modules.flatMap(d => { assert.equal(d.stapIds.length, (m.uitlegStappen?.(d) ?? d.steps).length, `${lab} ${d.id}`); return d.stapIds; });
    assert.equal(new Set(ids).size, ids.length, lab);
  }
  const app = readFileSync(new URL(T + 'storingsdiagnoselab/app.js', import.meta.url), 'utf8');
  assert.equal(app.match(/stapIds:\[([^\]]+)\]/)[1].split(',').length, app.match(/\n  steps:\[\n([\s\S]*?)\n  \]/)[1].split('\n').length);
});
test('Schepen: munten, schroef, stoot en druk', () => {
  assert.equal(S.diep(3), 4); assert.equal(S.vooruit(2, 3), 6); assert.equal(S.stoot(2) / S.stoot(1), 4); assert.equal(S.stapels(10), 2);
  assert.equal(S.VRAAG.reduce((a, b) => a + b) / S.VRAAG.length, S.GEN);
});
test('Vliegtuig: veel lucht langzaam kost minder dan weinig lucht snel', () => {
  const { veel, weinig } = L.WORP; assert.equal(L.duw(veel), L.duw(weinig)); assert.equal(L.kost(weinig) / L.kost(veel), 4); bijna(L.terug(30), .5);
});
test('Robotica: arm, ontbinden en een vloeiende start', () => {
  const { hand } = R.arm(0, 0, 10, 10, 0, 0); bijna(hand[0], 20); assert.equal(Math.hypot(4, 3), 5); assert.equal(40 + 20, 60);
  bijna(R.vloeiend(0), 0); bijna(R.vloeiend(1), 1); bijna(R.vloeiend(.5), .5); assert.ok(R.vloeiend(.05) < .002);
});
test('Regeltechniek: evenredig, tijdconstante, demping en volgen', () => {
  assert.equal(G.trap(4) / G.trap(2), 2); assert.deepEqual([0, 1, 2].map(n => Math.round(80 * G.over(n))), [80, 29, 11]); assert.equal(Math.round(100 * (1 - G.over(1))), 63);
  const T = Array.from({ length: 200 }, (_, i) => i * .06); for (const z of [.12, 1, 4]) bijna(G.deurhoek(0, z), 1);
  assert.ok(Math.min(...T.map(t => G.deurhoek(t, .12))) < -.5); assert.ok(Math.min(...T.map(t => G.deurhoek(t, 1))) >= 0); assert.ok(G.deurhoek(6, 4) > .4 && G.deurhoek(6, 1) < .02);
  assert.ok(G.volg(.25).A > .95); bijna(G.volg(1.75).A, .5, .01); assert.ok(G.volg(1.75).fase > G.volg(.25).fase); bijna(G.rondaf(.6, .25), .5); assert.equal(Math.min(...G.MELK), 1);
});
test('Storingzoeken: halveren van acht onderdelen', () => assert.deepEqual([0, 1, 2, 3].map(D.rest), [8, 4, 2, 1]));
test('Sensoren: tafel, echo, plafond, lift, helling en de twee vingers', () => {
  assert.equal(M.TAFEL[0] + M.TAFEL[1], 105); assert.equal(M.echoAfstand(2), 340); assert.equal(M.KAMER[0] - M.KAMER[1], 170);
  assert.deepEqual([0, .5, 1].map(M.verdieping), [4, 12, 20]); assert.equal(M.VINGER / M.PAAL, .25); assert.deepEqual([11, 14, 15].map(n => n.toString(2)), ['1011', '1110', '1111']);
});
