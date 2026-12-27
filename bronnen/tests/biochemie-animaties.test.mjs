/* Potloden in een doos en het telefoonsnoer (Chemie van het leven, issue #2266). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as P from '../../site/scheikunde/biochemie/potloden.js';
import * as S from '../../site/scheikunde/biochemie/telefoonsnoer.js';
import { keur, tijden, tel } from './animatie-keuring.mjs';
const VOUW = { soort: 'vouwen' }, LOS = { soort: 'denatureren' };
test('zinnen en beelden', () => { keur(P); keur(S, VOUW); keur(S, LOS); });
test('rechte staarten raken elkaar over bijna de hele lengte, geknikte maar op een klein stuk', () => { for (let i = 1; i < P.AANTAL; i++) { assert.ok(P.contact(0, i) > .9); assert.ok(P.contact(1, i) > 0 && P.contact(1, i) < .3); } });
test('recht en geknikt: evenveel staarten, even lang; de geknikte stapel is hoger', () => {
  const len = p => { const q = P.punten(p); return Math.hypot(q[1][0] - q[0][0], q[1][1] - q[0][1]) + Math.hypot(q[2][0] - q[1][0], q[2][1] - q[1][1]); };
  for (let i = 0; i < P.AANTAL; i++) assert.ok(Math.abs(len(P.ligplaats(0)[i]) - len(P.ligplaats(1)[i])) < 1e-6);
  assert.ok(P.ligplaats(1).at(-1).y < P.ligplaats(0).at(-1).y - 40); assert.equal(tel(P.beeld(1).svg, 'data-staart="knik"'), P.AANTAL); assert.equal(tel(P.beeld(1).svg, 'data-staart="recht"'), P.AANTAL);
});
test('de draad blijft altijd heel en houdt dezelfde zijgroepen', () => { for (const i of [VOUW, LOS]) for (const t of tijden(100)) { const svg = S.beeld(t, i).svg; assert.equal(tel(svg, 'data-draad="heel"'), 1); assert.equal(tel(svg, 'data-zij='), 12); } });
test('de krul hoort bij de hoofdketen, de knoedel bij de zijgroepen', () => {
  const n = (t, i) => { const s = S.beeld(t, i).svg; return [tel(s, 'data-brug="hoofdketen"') > 0, tel(s, 'data-brug="zijgroep"') > 0]; };
  assert.deepEqual([0, 1 / 3, 2 / 3, 1].map(t => n(t, VOUW)), [[false, false], [true, false], [true, true], [true, true]]);
  assert.deepEqual([0, 1 / 3, 2 / 3, 1].map(t => n(t, LOS)), [[true, true], [false, false], [false, false], [false, false]]);
  for (const [a, b] of S.PAREN) assert.ok(b - a >= 3);
});
