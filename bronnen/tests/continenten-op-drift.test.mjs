// Plaatbewegingen, model, vragen en tekeningen van het lab Continenten op drift.
import test from 'node:test'; import assert from 'node:assert/strict';
import { plekOp, snelheid, afstand, tempo, binnenin, zone, MAX } from '../../site/aardrijkskunde/continenten-op-drift/model.js';
import { UITLEG, ONDERDELEN, BEWIJS, VERHAAL, REIS } from '../../site/aardrijkskunde/continenten-op-drift/inhoud.js';
import { FOTO } from '../../site/aardrijkskunde/continenten-op-drift/foto.js';
import { PUNT, DRAAI } from '../../site/aardrijkskunde/continenten-op-drift/aarde.js';
import { bol, motor, druk, rek, lift } from '../../site/aardrijkskunde/continenten-op-drift/beeld.js';
test('ligging klopt met de GPlates Web Service (100 miljoen jaar geleden)', () => {
  assert.ok(afstand(plekOp('nl', 100), [21.5008, 44.1465]) < 40); assert.ok(afstand(plekOp('india', 100), [53.6813, -37.2809]) < 40);
  for (const id in PUNT) assert.ok(afstand(plekOp(id, 0), PUNT[id]) < 1, id);
});
test('de uitleg klopt met het model', () => {
  assert.ok(Math.abs(plekOp('nl', 310)[1]) < 12); const zout = plekOp('nl', 255)[1]; assert.ok(zout > 14 && zout < 28, String(zout));
  assert.ok(snelheid('india', 60) > 10 && snelheid('india', 60) > 2 * snelheid('india', 10));
  assert.ok(afstand(plekOp('newyork', 200), plekOp('marokko', 200)) < 1800); assert.ok(afstand(plekOp('newyork', 0), plekOp('marokko', 0)) > 5000);
  assert.ok(plekOp('i3', 300)[1] < -45 && plekOp('i1', 300)[1] < -35);
});
test('slab pull telt zwaarder dan ridge push; binnenin de aarde', () => {
  assert.ok(tempo(100, 100) > 3 * tempo(0, 100)); assert.equal(binnenin(4000).S, 0); assert.equal(binnenin(6000).st, 'vast'); assert.equal(binnenin(200).fy, 'asthenosfeer');
  let v = 0; for (let k = 0; k <= 6371; k += 50) { const T = binnenin(k).T; assert.ok(T >= v); v = T; } assert.equal(zone(-70)[1], 'koud');
});
test('vragen en beelden zijn compleet', () => {
  for (const o of ONDERDELEN) { if (o.id !== 'mix') assert.ok(o.vragen.length >= 6, o.id); for (const v of o.vragen) { assert.equal(new Set(v.opties).size, v.opties.length); assert.ok(!v.foto || FOTO[v.foto], v.foto); assert.ok(v.hint && v.uitleg); } }
  for (const b of Object.values(BEWIJS)) for (const p of b.punten || []) for (const i of p.ids) assert.ok(PUNT[i] && DRAAI[PUNT[i][2]], i);
  for (const r in REIS) assert.ok(VERHAAL[r]?.length > 2); for (const u of UITLEG) assert.ok(u.film || FOTO[u.foto], u.t);
});
test('tekeningen bevatten geen NaN of undefined', () => {
  for (let t = 0; t <= MAX; t += 40) for (const lon of [-120, 0, 90]) assert.ok(!/NaN|undefined/.test(bol(t, { lon, lat: -20, volg: 'nl', punten: [...BEWIJS.berg.punten, ...BEWIJS.fossiel.punten, ...BEWIJS.ijs.punten] })));
  for (let p = 0; p <= 1; p += .05) assert.ok(!/NaN|undefined/.test(druk(p, p * 9) + rek(p, p * 9) + motor(p * 100, 20 + p * 160, tempo(p * 100, 100), p * 9) + lift(Math.round(p * 6371), binnenin(Math.round(p * 6371)), p * 9)));
});
