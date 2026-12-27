/* Hokjes vullen: het rekenmodel achter de animatie in de hulpknoppen van Orbitalen (regel van Hund), en elk beeld. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { vol, fasen, bezetting, plek, ongepaard, stand, teksten, beeld } from '../../site/hoger-onderwijs/orbitallab/hokjes-vullen.js';
import * as LAB from '../../site/hoger-onderwijs/orbitallab/kern.js';

const VARIANTEN = [undefined, { sub: '3d' }];
const subVan = inst => (inst && inst.sub) || '2p';

test('het model is dat van het lab: eerst elk hokje één elektron, dan paren', () => {
  for (const inst of VARIANTEN) {
    const s = subVan(inst), o = LAB.orbitalen(s);
    assert.equal(vol(inst), LAB.max(s)); assert.equal(fasen(inst), LAB.max(s) + 1);
    for (let k = 0; k <= vol(inst); k++) {
      assert.deepEqual(bezetting(k, inst), LAB.hokjes(s, k));
      assert.equal(ongepaard(k, inst), LAB.ongepaard(new Map([[s, k]])));       // dezelfde telling als Oefenen
      assert.equal(ongepaard(k, inst), k <= o ? k : 2 * o - k);
      assert.equal(LAB.controleerHokjes ? bezetting(k, inst).reduce((a, b) => a + b, 0) : k, k);
    }
    for (let k = 1; k <= vol(inst); k++) {
      const p = plek(k, inst);
      assert.equal(p.hokje, (k - 1) % o);                 // van links naar rechts
      assert.equal(p.spin, k <= o ? 1 : -1);              // eerst allemaal omhoog, het tweede in een hokje omlaag (Pauli)
    }
  }
});
test('de tijdlijn: een stilstaand beeld bij elk aantal elektronen', () => {
  for (const inst of VARIANTEN) {
    const V = vol(inst);
    for (let k = 0; k <= V; k++) assert.deepEqual(stand(k / V, inst), { k, deel: 0 });
    for (let t = 0; t <= 1; t += .001) { const s = stand(t, inst); assert.ok(s.k >= 0 && s.k <= V && s.deel >= 0 && s.deel < 1); }
  }
});
test('elk beeld: de pijlen, de tellers en de zin kloppen met het model', () => {
  for (const inst of VARIANTEN) {
    const V = vol(inst), o = LAB.orbitalen(subVan(inst)), T = teksten(inst);
    assert.equal(T.length, V + 1);
    for (let k = 0; k <= V; k++) {
      const b = beeld(k / V, inst);
      assert.ok(b.svg.startsWith('<svg') && !/NaN|undefined/.test(b.svg));
      assert.equal((b.svg.match(/data-hokje=/g) || []).length, o);
      assert.equal((b.svg.match(/data-pijl="op"/g) || []).length, Math.min(k, o));
      assert.equal((b.svg.match(/data-pijl="neer"/g) || []).length, Math.max(0, k - o));
      assert.equal(+b.svg.match(/data-teller="elektronen"[^>]*>(\d+)/)[1], k);
      assert.equal(+b.svg.match(/data-teller="ongepaard"[^>]*>(\d+)/)[1], ongepaard(k, inst));
      assert.equal(b.tekst, T[k]);
      if (k) assert.ok(b.tekst.includes(`Ongepaard: ${ongepaard(k, inst)}.`));
    }
    assert.ok(T[o].includes('half vol') && T[o + 1].includes('paar') && T[V].includes('vol'));
    for (const t of [.03, .11, .26, .4, .55, .71, .88, .97]) assert.ok(!/NaN|undefined/.test(beeld(t, inst).svg));
  }
});
