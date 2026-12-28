// Het vertraagde contact bij Impuls en botsingen: op elk moment klopt impulsbehoud en de energie.
import test from 'node:test';
import assert from 'node:assert/strict';
import { botsing, deelStoot, indeuking, indrukking, ontspannen } from '../../site/natuurkunde/impuls-botsingen/contact.js';
import { botsInfo } from '../../site/natuurkunde/impuls-botsingen/model.js';

const dicht = (a, b, tekst) => assert.ok(Math.abs(a - b) < 1e-9, `${tekst}: ${a} en ${b}`);

test('tijdens het contact blijft de totale impuls gelijk en verdwijnt er geen energie', () => {
  for (const e of [0, 0.4, 1]) for (const [m1, v1, m2, v2] of [[1, 2, 1, 0], [1, 2, 3, -1], [4, 3, 1, 1]]) {
    const i = botsInfo(m1, v1, m2, v2, e), E0 = (m1 * v1 ** 2 + m2 * v2 ** 2) / 2;
    for (let k = 0; k <= 20; k++) {
      const b = botsing(m1, v1, m2, v2, i.u1, i.u2, k / 20);
      dicht(b.p1 + b.p2, m1 * v1 + m2 * v2, 'impuls'); dicht(b.Ek + b.Eweg, E0, 'energie');
    }
    const einde = botsing(m1, v1, m2, v2, i.u1, i.u2, 1);
    dicht(einde.v1, i.u1, 'u1'); dicht(einde.v2, i.u2, 'u2');
  }
});

test('de veer is halverwege het meest ingedrukt; dan rijden de karretjes even snel', () => {
  dicht(indrukking(0.5, 1), 1, 'indrukking'); dicht(indrukking(0, 1), 0, 'begin'); dicht(indrukking(1, 1), 0, 'einde');
  dicht(indrukking(1, 0), 1, 'klittenband blijft dicht');
  const b = botsing(1, 2, 3, 0, -1, 1, 0.5); dicht(b.v1, b.v2, 'snelheden');
  dicht(deelStoot(0, 0.5), 0, 'begin stoot'); dicht(deelStoot(1, 0.5), 1, 'einde stoot');
});

test('afduwen begint stil en eindigt op volle snelheid', () => {
  assert.deepEqual([ontspannen(0).v, ontspannen(0).in, ontspannen(1).v], [0, 1, 1]); dicht(ontspannen(1).in, 0, 'veer vrij');
});

test('een airbag blijft ingedeukt als de bal stopt en komt terug als de bal terugkaatst', () => {
  dicht(indeuking(1, 14, 0), 1, 'stopt'); dicht(indeuking(1, 10, 10), 0, 'kaatst'); dicht(indeuking(0.5, 10, 10), 1, 'diepst');
  assert.equal(indeuking(0.5, 0, 20), 0);
});
