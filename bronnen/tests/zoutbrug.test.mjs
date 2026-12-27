/* Twee bakjes met een ladingsteller (Elektrochemie, issue #2266). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as Z from '../../site/scheikunde/elektrochemielab/zoutbrug.js';
import { keur, tijden, lees } from './animatie-keuring.mjs';
const DRAAD = { brug: false, links: { metaal: 'nikkel', ion: 'Ni²⁺' }, rechts: { metaal: 'koper', ion: 'Cu²⁺' } }, BRUG = { brug: true };
test('zinnen en beelden', () => { keur(Z, DRAAD); keur(Z, BRUG); });
test('alleen een draad: 3 atomen geven 6+ en 6−, daarna stopt de stroom', () => {
  assert.deepEqual([0, 1 / 3, 2 / 3, 1].map(t => { const q = Z.toestand(t, DRAAD).lading; return [q.L, q.R]; }), [[0, 0], [2, -2], [6, -6], [6, -6]]);
  for (const t of tijden(300)) { const S = Z.toestand(t, DRAAD); if (S.fase === 1) assert.deepEqual(S.lading, { L: 2, R: -2 }, 'het beeld wacht op 2+ en 2− zolang die zin er staat'); }
  assert.equal(Z.toestand(1, DRAAD).stroom, false); assert.equal(Z.toestand(1, DRAAD).op, 3);
});
test('met zoutbrug: de ionen herstellen de lading, de stroom blijft lopen', () => {
  assert.deepEqual([0, 1 / 3, 2 / 3, 1].map(t => { const q = Z.toestand(t, BRUG).lading; return [q.L, q.R]; }), [[0, 0], [2, -2], [0, 0], [0, 0]]);
  for (const t of tijden()) if (t > .1) assert.equal(Z.toestand(t, BRUG).stroom, true);
});
test('de tellers in beeld zijn de som van de getekende ionen, en de totale lading van het glaswerk is 0 als er niets onderweg is', () => {
  for (const inst of [DRAAD, BRUG]) for (const t of tijden()) {
    const S = Z.toestand(t, inst), svg = Z.beeld(t, inst).svg, som = b => 2 * b.metaal - 2 * b.min + b.plus;
    assert.equal(som(S.L), S.lading.L); assert.equal(som(S.R), S.lading.R);
    assert.equal(lees(svg, 'data-lading="L"'), Z.alsLading(S.lading.L)); assert.equal(lees(svg, 'data-lading="R"'), Z.alsLading(S.lading.R));
    /* ionen worden nooit weggetoverd: metaal in de bakjes, sulfaat en natrium in bakjes en brug samen */
    const n = soort => (svg.match(new RegExp(`data-ion="${soort}"`, 'g')) || []).length;
    assert.equal(n('metaal'), 4 + S.op - S.neer); assert.equal(n('min'), inst.brug ? 7 : 4); assert.equal(n('plus'), inst.brug ? 6 : 0);
    if (S.op === S.neer) assert.equal(S.lading.L + S.lading.R, 0);
  }
});
