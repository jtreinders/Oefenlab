/* De deeltjes in de doorsneden volgen de berekende stroom en spanning; er verdwijnt geen lading. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { Npn, Nmos, npnHoogte, junctieU, maakDragers, zetDragers } from '../../../site/natuurkunde/schakelingenlab/elektronica-dragers.js';
import { bjt, mosfet, junctie } from '../../../site/natuurkunde/schakelingenlab/elektronica-model.js';
import { doorlaat } from '../../../site/gedeeld/halfgeleider.js';

const loop = (sim, s, na) => { for (let i = 0; i < s * 60; i++) { sim.stap(1 / 60); na?.(sim); } return sim; };
const A = { supply: 5, resistance: 220, beta: 100 }, M = { gate: 5, resistance: 220, threshold: 2, capacitance: 10, action: 'op' };
const npn = base => { const s = maakDragers('bjt'), a = { ...A, base }; zetDragers('bjt', s, a, bjt(a)); s.reset(); return s; };
const nmos = (gate, x) => { const s = maakDragers('mosfet'), a = { ...M, gate }; zetDragers('mosfet', s, a, mosfet(a, x * 220 * 10e-9)); s.reset(); return s; };

test('NPN: afgesloten staat alles stil, daarna groeit het aantal elektronen met Ic', () => {
  assert.equal(loop(npn(0), 10).door, 0);
  const a = loop(npn(1.2), 20), b = loop(npn(1.6), 20), c = loop(npn(5), 20);
  assert.ok(a.door > 5 && b.door > a.door * 1.3 && c.door > b.door, [a.door, b.door, c.door].join(' '));
});
test('NPN: wat de emitter in gaat komt er bij collector of basis weer uit, het aantal deeltjes in elke laag blijft gelijk', () => {
  const s = loop(npn(2), 25, q => { assert.equal(q.e.length, 20); assert.equal(q.c.length, 22); assert.equal(q.h.length, 9); });
  assert.equal(s.doel.E, s.doel.C + s.doel.B + s.reis.length);
  assert.ok(s.doel.B > 0 && s.doel.B < s.doel.C / 5);
});
test('NPN: de heuvel bij de basis zakt en in verzadiging is de helling naar de collector weg', () => {
  assert.ok(npnHoogte(.44, npn(0)) > npnHoogte(.44, npn(1.6)) * 3);
  assert.ok(npnHoogte(1, npn(1.6)) < -.3 && npnHoogte(1, npn(5)) > -.15);
});
test('NMOS: onder de drempel geen kanaal, erboven wel; meer gatespanning geeft meer elektronen', () => {
  assert.equal(loop(nmos(1.5, 5), 8).k.length, 0);
  const a = loop(nmos(3, 5), 12), b = loop(nmos(6, 5), 12);
  assert.ok(a.k.length > 1 && b.k.length > a.k.length && b.door > a.door, `${a.k.length} ${b.k.length} ${a.door} ${b.door}`);
});
test('NMOS: elektronen blijven behouden en het kanaal verdwijnt weer als de gate ontlaadt', () => {
  const s = nmos(5, 5), klopt = q => assert.equal(q.saldo, q.doel.S - q.doel.D);
  loop(s, 10, klopt); assert.ok(s.k.length > 4);
  s.zet({ vgs: 0, id: 0, overdrive: 0 }); loop(s, 4, klopt); assert.equal(s.k.length, 0); assert.equal(s.saldo, 0);
});
test('NMOS: boven de drempel zijn de gaten onder de gate weg', () => {
  const s = loop(nmos(5, 5), 8); assert.ok(s.h.every(h => h.x < .36 || h.x > .64 || h.y > .3));
});
test('diode en led: het tempo in beeld volgt de berekende stroom', () => {
  const U = (voltage, colour) => junctieU(junctie({ voltage, temp: 25, colour }));
  assert.ok(U(-3) < -2.9); assert.ok(doorlaat(U(.3)) < .05); assert.ok(doorlaat(U(1.5)) > .3); assert.ok(doorlaat(U(5)) > .95); assert.ok(doorlaat(U(3.5, 'blauw')) > .3);
});
test('hulpanimaties zijn gekeurd en elke hulptekst wijst naar een bestaande animatie', async () => {
  globalThis.window ??= globalThis; window.UitlegHulp ??= { animaties: {} };
  const { keur } = await import('../../tests/animatie-keuring.mjs'), { hulpteksten } = await import('../../../site/natuurkunde/schakelingenlab/elektronica-hulp.js');
  const { proeven } = await import('../../../site/natuurkunde/schakelingenlab/elektronica-proeven.js'); await import('../../../site/natuurkunde/schakelingenlab/elektronica-hulpbeelden.js');
  const A = window.UitlegHulp.animaties, gebruikt = Object.values(hulpteksten).flatMap(h => [...h.snap.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1]));
  for (const k of gebruikt) assert.ok(A[k], k);
  for (const k of ['npn-heuvel', 'npn-vol', 'mos-kanaal', 'mos-emmer']) { assert.ok(gebruikt.includes(k)); const a = A[k], T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); }
  for (const id of ['diode', 'led', 'bjt', 'mosfet']) proeven[id].steps.forEach((_, i) => assert.ok(hulpteksten[`${id}-${i}`], `${id}-${i}`));
});
