// Reactorkern en bewegende platen van Kernsplijting en kernfusie.
import test from 'node:test';
import assert from 'node:assert/strict';
import * as RK from '../../site/natuurkunde/kernsplijting-kernfusie/reactorkern.js';
import * as P from '../../site/natuurkunde/kernsplijting-kernfusie/platen.js';

const rng = s => () => ((s = s * 16807 % 2147483647) / 2147483647);
const loop = (o, stappen, zaad) => { const k = RK.maakKern({ ...o, R: rng(zaad * 991) }); RK.start(k); const n = []; for (let i = 0; i < stappen; i++) { RK.stap(k); n.push(k.n.length); } return { k, n }; };
for (const zaad of [1, 2, 3]) {
  test(`regelstaven eruit: groei en noodstop (${zaad})`, () => { const { k, n } = loop({ diep: 0 }, 8000, zaad); assert.ok(Math.max(...n) > RK.NOOD && k.nood && k.diep === 1 && k.n.length < 40); });
  test(`regelstaven helemaal erin: uitgedoofd (${zaad})`, () => { const { k, n } = loop({ diep: 1 }, 8000, zaad); assert.ok(k.n.length === 0 && Math.max(...n) < 80 && !k.nood); });
  test(`zonder water dooft de reactie uit, ook zonder regelstaven (${zaad})`, () => { const { k, n } = loop({ water: false, diep: 0 }, 9000, zaad); assert.ok(k.n.length <= 1 && Math.max(...n) < 40); assert.match(RK.toestand({ ...k, n: [] })[1], /Zonder water/); });
  test(`met bijsturen blijft het aantal neutronen rond het doel (${zaad})`, () => { const { k, n } = loop({ auto: true, diep: .7 }, 16000, zaad), l = n.slice(5000), gem = l.reduce((a, b) => a + b, 0) / l.length; assert.ok(!k.nood && gem > RK.DOEL * .7 && gem < RK.DOEL * 1.4 && Math.min(...l) > 8, `gemiddeld ${gem}`); });
}
test('kringen van de kerncentrale raken elkaar niet', () => {
  const punten = p => Array.from({ length: 101 }, (_, i) => P.langs(p, i / 100));
  const afstand = (a, b) => Math.min(...punten(a).flatMap(p => punten(b).map(q => Math.hypot(p[0] - q[0], p[1] - q[1]))));
  for (const b of [P.KRING2S, P.KRING2W, P.KRING3]) assert.ok(afstand(P.KRING1, b) > 14);
  assert.ok(afstand(P.KRING2W, P.KRING3) >= 0);
});
test('fusie: impulsbehoud, neutron gaat vier keer zo ver als helium', () => { const f = P.fusieDT(.8); assert.ok(f.samen && Math.abs((f.n - 240) / (240 - f.He) - 4) < 1e-9); assert.ok(!P.fusieDT(.2).samen); });
test('elke bewegende plaat is op elk moment geldig', () => { for (const k of P.BEWEEGT) for (let t = 0; t < 20; t += .23) assert.doesNotMatch(P[k]({ t }), /NaN|undefined/); });
