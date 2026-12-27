/* De knip (Organische reacties, issue #2266, ronde 6). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as K from '../../site/scheikunde/organische-reacties/knip.js';
import { keur, tijden, tel, lees } from './animatie-keuring.mjs';
test('zinnen en beelden', () => { keur(K); });
test('in elke stap heeft elk C-atoom vier: bindingen plus losse elektronen', () => {
  for (const k of [0, 1, 2, 3]) { const S = K.stand(k); for (let i = 1; i <= K.KETEN.C; i++) assert.equal(K.bindingen(S, i) + S.los[i], 4, `stap ${k}, C${i}`); }
  for (let i = 1; i <= 16; i++) { assert.equal(K.bindingen(K.stand(0), i), 4); assert.equal(K.bindingen(K.stand(3), i), 4); }
});
test('er gaat geen atoom en geen elektron verloren', () => {
  for (const k of [0, 1, 2, 3]) {
    const S = K.stand(k), P = K.stukken(S), som = n => Object.values(n).reduce((a, b) => a + b, 0);
    assert.equal(P.reduce((n, p) => n + p.C, 0), 16); assert.equal(P.reduce((n, p) => n + p.H, 0), 34);
    /* elektronen in C–H- en C–C-bindingen (twee per binding) plus de losse */
    assert.equal(2 * som(S.H) + 2 * som(S.cc) + som(S.los), 2 * 34 + 2 * 15);
  }
  assert.deepEqual([0, 1, 2, 3].map(k => Object.values(K.stand(k).los).reduce((a, b) => a + b)), [0, 2, 2, 0]);
});
test('de stukken zijn die van de hulptekst: C₁₆H₃₄ → C₉H₂₀ (alkaan) + C₇H₁₄ (alkeen)', () => {
  assert.deepEqual(K.stukken(K.stand(0)).map(p => p.formule), ['C₁₆H₃₄']);
  assert.deepEqual(K.stukken(K.stand(1)).map(p => [p.formule, p.tekort]), [['C₉H₁₉', 1], ['C₇H₁₅', 1]]);
  assert.deepEqual(K.stukken(K.stand(3)).map(p => [p.formule, p.soort, p.dubbel]), [['C₉H₂₀', 'alkaan', 0], ['C₇H₁₄', 'alkeen', 1]]);
  assert.equal(K.alkaanH(9), 20); assert.equal(K.alkaanH(7), 16);
  /* de dubbele binding zit naast de knip: tussen C10 en C11 */
  assert.equal(K.stand(3).cc[10], 2); assert.equal(K.stand(3).H[11], 1); assert.equal(K.stand(3).H[9], 3);
});
test('het beeld volgt het model: H-atomen, losse elektronen, de dubbele binding en de formules', () => {
  for (const t of tijden(400)) {
    const T = K.toestand(t), svg = K.beeld(t).svg;
    assert.equal(tel(svg, '<g data-h'), 8, 'acht H-atomen in beeld, altijd');
    for (const m of svg.matchAll(/data-c="(\d+)" data-bindingen="(\d)"/g)) assert.equal(+m[2] + K.stand(T.stap).los[+m[1]], 4);
    assert.equal(tel(svg, 'data-dubbel'), T.stap === 3 ? 1 : 0);
    if (T.knip === 0) assert.equal(tel(svg, 'data-los'), 0);
  }
  assert.equal(tel(K.beeld(1 / 3).svg, 'data-los'), 2); assert.equal(tel(K.beeld(2 / 3).svg, 'data-los'), 2); assert.equal(tel(K.beeld(1).svg, 'data-los'), 0);
  assert.equal(tel(K.beeld(1).svg, 'data-formule="C₉H₂₀"'), 1); assert.equal(tel(K.beeld(1).svg, 'data-formule="C₇H₁₄"'), 1); assert.equal(tel(K.beeld(1).svg, 'data-soort="alkeen"'), 1);
});
