/* Hulpknoppen in zes technieklabs, ronde 16 van #2276 (Installaties, Auto, Zonnepanelen, Beton, Elektrische auto, Procestechniek):
   de animaties en de getallen in de hulpteksten.
   Draai: node --test bronnen/tests/uitleghulp-techniek-voertuigen-energie.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const T = '../../site/techniek/', laad = p => import(T + p);
const labs = ['installatietechnieklab', 'autotechnieklab', 'duurzame-energielab', 'bouwtechnieklab', 'elektrische-voertuigenlab', 'procesindustrielab'];
const [I, A, D, B, E, P] = await Promise.all(labs.map(l => laad(l + '/uitleganimaties.js')));
const { keur } = await import('./animatie-keuring.mjs');
const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);

test('elke animatie: eigen zin per stilstaand beeld, leesbare letters, geen NaN', () => {
  const lijst = [I, A, D, B, E, P].flatMap(m => Object.values(m)).filter(a => a?.beeld);
  for (const a of lijst) keur(a);
  assert.equal(Object.keys(window.UitlegHulp.animaties).filter(n => /^(inst|auto|duur|bouw|ev|proces)-/.test(n)).length, lijst.length);
});
test('elke stap in de zes labs heeft een eigen vaste ID', async () => {
  const lessen = [Object.values((await laad(labs[0] + '/lessen.js')).modules), Object.values((await laad(labs[1] + '/lessen.js')).lessons), Object.values((await laad(labs[2] + '/lessen.js')).modules),
    Object.values((await laad(labs[3] + '/lesstof.js')).modules), Object.values((await laad(labs[4] + '/lessen.js')).lessen).flatMap(l => l.voorbeelden), (await laad(labs[5] + '/inhoud.js')).modules];
  lessen.forEach((delen, i) => {
    const ids = delen.flatMap(d => { assert.equal(d.stapIds.length, (d.steps ?? d.stappen ?? d.les).length, labs[i]); return d.stapIds; });
    assert.equal(new Set(ids).size, ids.length, labs[i]);
  });
});
test('Installaties: meestroom, tegenstroom en plakjes kaas', () => {
  assert.equal(2 * 10 * 10 + 4 * 10, 240); assert.equal(10 * 240 / 600, 4);
  const koud = (mee, x) => I.strook(mee, x).koud, warm = (mee, x) => I.strook(mee, x).warm;
  bijna(warm(true, 0), 80); bijna(koud(true, 0), 20); bijna(warm(true, 1), 50, 2); bijna(koud(true, 1), 50, 2);
  for (const x of [0, .3, .7, 1]) bijna(warm(false, x) - koud(false, x), 20); bijna(koud(false, 0), 60); bijna(koud(false, 1), 20);
});
test('Auto: slip en de verdeling van grip', () => {
  assert.deepEqual(A.SLIP.map(s => 2 * (1 - s)), [2, 1.5, 0]); bijna(Math.hypot(8, 6), 10);
  for (const h of [0, .4, 1.2]) { const g = A.grip(h); bijna(Math.hypot(g.rem, g.stuur), 10); }
});
test('Duurzame energie: vlek, vermogen, warmteverlies en opslag', () => {
  bijna(D.vlek(90), 1); bijna(D.vlek(30), 2, 1e-9); assert.ok(D.TOP > .7 && D.TOP < .9); assert.ok(D.TOP * D.kromme(D.TOP) >= .5 * D.kromme(.5));
  bijna(D.over(1), 90); bijna(D.over(2), 81); assert.equal(3 * 4, 12); assert.equal((40 / 20) ** 2, 4); assert.equal(1000 / 10, 100);
});
test('Bouw: verdeling van de last en de waslijn', () => {
  for (const [a, l, r] of [[1.5, 150, 150], [1, 200, 100], [.5, 250, 50]]) { const d = B.dragen(a); bijna(d.links, l); bijna(d.rechts, r); }
  assert.equal(Math.round(B.lijnkracht(45)), 14); assert.ok(B.lijnkracht(20) > 28 && B.lijnkracht(20) < 30); assert.ok(B.lijnkracht(5) > 100);
  assert.equal(2 ** 3, 8); assert.equal(3 ** 3, 27);
});
test('Elektrische auto: ketenrendement en procenten', () => {
  assert.deepEqual(E.KETEN, [100, 90, 72]); bijna(.9 * .8, .72); assert.equal(24 / 8, 3); bijna(15 * .1 / (1 * .1), 15);
});
test('Procestechniek: schotels en in delen spoelen', () => {
  assert.deepEqual(P.SCHOTELS, [20, 40, 60, 80]); assert.equal(Math.round(P.rest(1)), 9); assert.equal(Math.round(P.rest(2)), 3); assert.equal(75 - 5, 70); assert.equal(75 - 65, 10);
});
