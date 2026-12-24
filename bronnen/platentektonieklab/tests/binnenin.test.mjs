// Detailkaart: smelten, golven en zeebodem (#2152).
import test from 'node:test';
import assert from 'node:assert/strict';
import { binnentekst, bronstand, golf, seismogram } from '../../../site/aardrijkskunde/platentektonieklab/binnenin.js';

test('P beweegt in de looprichting, S dwars erop, en S loopt met de modelverhouding 3,5 : 6', () => {
  for (let x = 0; x < 200; x += 13) { assert.equal(golf('P', x, 1.3)[1], 0); assert.equal(golf('S', x, 1.3)[0], 0); }
  const snelheid = soort => { for (let v = 20; v < 140; v++) if ([5, 40, 77].every(x => golf(soort, x, 0).every((u, i) => Math.abs(u - golf(soort, x + v, 1)[i]) < 1e-9))) return v; };
  assert.ok(Math.abs(snelheid('S') / snelheid('P') - 3.5 / 6) < 0.01);
});
test('het seismogram is stil tot de P-golf komt en slaat het verst uit na de S-golf', () => {
  const top = (a, b) => Math.max(...Array.from({ length: 400 }, (_, i) => Math.abs(seismogram(a + (b - a) * i / 400, 9, 15))));
  assert.equal(top(0, 9), 0); assert.ok(top(9, 15) > 0.1); assert.ok(top(15, 20) > 2 * top(9, 15));
});
test('de zeebodem buigt eerst omlaag en springt dan omhoog; pas daarna is er een golf', () => {
  assert.ok(bronstand(0.44).bodem < 0); assert.equal(bronstand(0.44).golf, 0);
  assert.equal(bronstand(0.52).bodem, 1); assert.ok(bronstand(0.52).golf > 0.9); assert.equal(bronstand(1).uit, 1);
  assert.notEqual(binnentekst({ soort: 'tsunami', lift: 0 }), binnentekst({ soort: 'tsunami', lift: 2 }));
});
