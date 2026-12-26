import test from 'node:test';
import assert from 'node:assert/strict';
import * as S from '../../site/natuurkunde/meetinstrumenten/sprongen.js';
import * as V from '../../site/natuurkunde/onderzoeken/verdelen.js';
test('Sprongen: het aantal sprongen en de waarde per streepje kloppen in elk stilstaand beeld', () => {
  const m = { van: 60, tot: 80, stukjes: 4 }, F = S.FASEN(4);
  for (let f = 0; f < F; f++) { const s = S.stand(f / (F - 1), 4); assert.equal(s.klaar, Math.min(f, 4)); assert(s.deel < 1e-6); assert.equal(s.eind, f === F - 1); }
  assert.match(S.teken(1, m).tekst, /4 sprongen, dus 4 stukjes\. 20 : 4 = 5\./);
  for (const g of [65, 70, 75]) { assert(S.teken(1, m).svg.includes(`>${g}<`)); assert(!S.teken(.5, m).svg.includes(`>${g}<`)); }
});
test('Verdelen: er verdwijnt geen blokje en alle stapels eindigen op het gemiddelde', () => {
  const z = V.zetten([7, 3, 5]); assert.deepEqual(z.eind, [5, 5, 5]); assert.equal(z.gemiddelde, 5);
  for (let t = 0; t <= 1; t += .01) assert.equal((V.teken(t, [7, 3, 5]).svg.match(/<rect/g) || []).length, 15);
  assert.match(V.teken(1, [7, 3, 5]).tekst, /15 : 3 = 5/); assert.throws(() => V.zetten([1, 2]));
});
