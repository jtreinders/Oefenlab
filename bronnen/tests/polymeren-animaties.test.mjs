/* Openklappen, spaghetti en visnet (Polymeren, issue #2266). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/scheikunde/polymeren/openklappen.js';
import * as S from '../../site/scheikunde/polymeren/spaghetti.js';
import { keur, tijden, tel, lees } from './animatie-keuring.mjs';
test('zinnen en beelden', () => { keur(K); keur(S); });
test('elke C heeft voor en na het openklappen vier bindingen', () => { for (const o of [false, true]) for (const c of Object.values(K.bindingen(o))) assert.equal(Object.values(c).reduce((a, b) => a + b), 4); });
test('de ruggengraat groeit met twee C-atomen per monomeer', () => {
  assert.equal(K.toestand(1).ruggengraat, 6); assert.equal(tel(K.beeld(1).svg, 'data-open="1"'), 3); assert.equal(+lees(K.beeld(1).svg, 'data-getal="ruggengraat"'), 6);
  for (const t of tijden()) { const s = K.toestand(t); assert.equal(s.ruggengraat, 2 * s.vast); }
});
test('het net verliest pas bindingen als het zeer heet is; de ketens glijden al eerder', () => {
  for (const t of tijden()) { const s = S.toestand(t), svg = S.beeld(t).svg; if (s.temp <= 1) assert.equal(s.gebroken, 0); assert.equal(tel(svg, 'data-binding') + tel(svg, 'data-breuk'), s.totaal); }
  assert.equal(S.toestand(2 / 3).glij, 1); assert.equal(S.toestand(2 / 3).gebroken, 0); assert.ok(S.toestand(1).gebroken > 5);
});
test('de ketens zakken uit en het net houdt zijn vorm', () => {
  const h = t => Math.min(...[0, 1, 2, 3, 4].flatMap(i => S.keten(i, t).map(p => p[1]))); assert.ok(h(2 / 3) > h(0) + 40);
  for (const k of [[0, 0], [2, 3], [4, 4]]) { const a = S.knoop(k, 0), b = S.knoop(k, 2 / 3); assert.ok(Math.hypot(a[0] - b[0], a[1] - b[1]) < 4); }
});
