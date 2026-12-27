/* De spons, de druppel en het zwembad (Buffers, Titreren en Buffer in je bloed, issue #2266). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../buffers/spons.mjs';
import * as D from '../buffers/druppel.mjs';
import * as Z from '../buffers/zwembad.mjs';
import { createBuffer, addReagent, evaluate, PAIRS } from '../buffers/buffer-engine.mjs';
import { evenwicht } from '../buffers/bloed-evenwicht.mjs';
import { keur, tijden, lees, tel } from './animatie-keuring.mjs';
const M = { base: 20, zuur: 20, erbij: 5, namen: { base: 'HCOO⁻', zuur: 'HCOOH' } }, ZUUR = { ...M, deeltje: 'H₃O⁺' }, BASE = { ...M, deeltje: 'OH⁻' }, OP = { base: 8, zuur: 8, erbij: 11, deeltje: 'H₃O⁺', namen: { base: 'Z⁻', zuur: 'HZ' }, volume: 100 };
test('zinnen en beelden', () => { for (const i of [ZUUR, BASE, OP]) keur(S, i); keur(D); keur(Z); });
test('de spons: hoeveelheden zoals in de hulpteksten', () => {
  assert.deepEqual(S.mengsel(5, ZUUR), { base: 15, zuur: 25, los: 0, samen: 40 }); assert.deepEqual(S.mengsel(5, BASE), { base: 25, zuur: 15, los: 0, samen: 40 }); assert.deepEqual(S.mengsel(11, OP), { base: 0, zuur: 16, los: 3, samen: 16 });
});
test('de spons: de tellers zijn het aantal gaatjes in beeld', () => {
  for (const inst of [ZUUR, BASE, OP]) for (const t of tijden(100)) { const svg = S.beeld(t, inst).svg; assert.equal(tel(svg, 'data-gat="leeg"'), +lees(svg, 'data-aantal="base"')); assert.equal(tel(svg, 'data-gat="vol"'), +lees(svg, 'data-aantal="zuur"')); if (inst === OP) assert.equal(tel(svg, 'data-los="1"'), +lees(svg, 'data-aantal="los"')); }
});
test('op is op: de pH komt overeen met het rekenmodel van het lab', () => {
  const b = addReagent(createBuffer({ pair: 'azijn', concentration: .16, volume: .1 }), 'acid', .011);
  assert.ok(Math.abs(evaluate(b).pH - S.pHlos(3, 100)) < .01); assert.match(S.teksten(OP)[3], /3 mmol .*0,03 mol\/L: de pH is 1,5\./);
});
test('de druppel: pH boven pKz komt overeen met het rekenmodel van het lab', () => {
  for (const d of [0, 1, 8, 9]) { const b = createBuffer({ pair: 'azijn', concentration: .2, volume: .1 }), e = evaluate(d ? addReagent(b, 'base', d / 1000) : b); assert.ok(Math.abs(e.pH - PAIRS.azijn.pKa - D.stand(d).boven) < .005, `${d}`); }
  assert.deepEqual([0, 1 / 3, 2 / 3, 1].map(t => { const s = D.toestand(t); return [Math.round(s.base), Math.round(s.zuur), D.komma(s.boven, 2)]; }), [[10, 10, '0,00'], [11, 9, '0,09'], [18, 2, '0,95'], [19, 1, '1,28']]);
});
test('het zwembad: evenveel erbij, zoals in de hulptekst', () => {
  const V = Z.voorraden(); /* ladingsbalans: wat er aan HCO₃⁻ bij komt, is het H₃O⁺ dat overblijft plus het H₃O⁺ dat met OH⁻ reageerde */
  const a0 = evenwicht(0), a1 = evenwicht(.01); assert.ok(Math.abs((V.hco3.wordt - V.hco3.was) - V.erbij - 1000 * (a0.oh - a1.oh)) < 1e-9); assert.ok(V.hco3.wordt - V.hco3.was < .001); assert.equal(Z.mmolL(V.erbij), '0,00033'); assert.equal(Math.floor(V.keer), 9);
  const a = Z.peil(0), b = Z.peil(1); assert.ok(Math.abs(b.zwembad - a.zwembad) < .01); assert.ok(Math.abs(b.glaasje / a.glaasje - V.keer) < 1e-6);
});
test('spons die op is: de zin noemt geen aantal dat in beeld al verder loopt', () => { assert.doesNotMatch(S.teksten({ base: 8, zuur: 8, erbij: 11 })[1], /\d+ lege/); });
