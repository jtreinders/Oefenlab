/* De omweg via zeeniveau (Energie bij reacties, issue #2266, ronde 6). */
import test from 'node:test';
import assert from 'node:assert/strict';
import * as O from '../../site/scheikunde/energie/omweg.js';
import { keur, tijden, tel, lees } from './animatie-keuring.mjs';
test('zinnen en beelden', () => { keur(O); keur(O, { begin: 400, eind: 150 }); });
test('de directe weg en de omweg geven hetzelfde hoogteverschil', () => {
  assert.deepEqual(O.routes(), { direct: -200, omweg: [-300, 100], viaZee: -200 });
  for (const [begin, eind] of [[300, 100], [400, 150], [250, 249]]) { const R = O.routes({ begin, eind }); assert.equal(R.direct, R.viaZee); assert.equal(R.omweg[0], -begin); assert.equal(R.omweg[1], eind); }
});
test('het eerste stuk van de omweg is vormen in de omgekeerde richting: de pijl wijst eerst omhoog en klapt dan om', () => {
  assert.equal(tel(O.beeld(.75).svg, 'data-richting="omhoog"'), 1); assert.equal(lees(O.beeld(.75).svg, 'data-getal="begin"'), 'Ef');
  assert.equal(tel(O.beeld(1).svg, 'data-richting="omlaag"'), 1); assert.equal(lees(O.beeld(1).svg, 'data-getal="begin"'), '−Ef'); assert.equal(lees(O.beeld(1).svg, 'data-getal="omhoog"'), '+Ef');
  /* in het laatste beeld wijst de pijl echt omlaag (y neemt toe) en de pijl van de producten omhoog */
  const y = (svg, route) => svg.match(new RegExp(`data-route="${route}"[^>]*><path d="M[\\d.]+ ([\\d.]+)L[\\d.]+ ([\\d.]+)"`)).slice(1).map(Number);
  let [a, b] = y(O.beeld(1).svg, 'vormen'); assert.ok(b > a + 100); [a, b] = y(O.beeld(.75).svg, 'vormen'); assert.ok(b < a - 100); [a, b] = y(O.beeld(1).svg, 'omhoog'); assert.ok(b < a);
});
test('de getallen in beeld komen uit het model, en er staat geen echte vormingswarmte in', () => {
  const svg = O.beeld(.5).svg; assert.equal(lees(svg, 'data-getal="direct"'), '−200'); assert.equal(lees(svg, 'data-getal="omlaag"'), '−300'); assert.equal(lees(svg, 'data-getal="omhoog"'), '+100'); assert.match(svg, /data-som[^>]*>−300 \+ 100 = <tspan[^>]*>−200</);
  for (const t of tijden()) assert.ok(!/J mol|kJ|10⁵/.test(O.beeld(t).svg + O.beeld(t).tekst));
});
