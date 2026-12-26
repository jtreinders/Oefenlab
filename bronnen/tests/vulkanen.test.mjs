// Rekenmodel, vragen en uitleg van het lab Vulkanen.
import test from 'node:test'; import assert from 'node:assert/strict';
import { uitbarsting, logVisc, smeltT, mantelT, HAWAII, cmPerJaar, hoogte, aankomst, GEVAAR } from '../../site/aardrijkskunde/vulkanen/model.js';
import { ONDERDELEN, UITLEG, VULKANEN, SOORT } from '../../site/aardrijkskunde/vulkanen/inhoud.js';
import { FOTO } from '../../site/aardrijkskunde/vulkanen/foto.js';
import { berg, opbouw, caldera, hotspot, gevaar } from '../../site/aardrijkskunde/vulkanen/beeld.js';
test('taai magma met veel gas is explosief, dun magma nooit', () => {
  for (let g = .5; g <= 6; g += .5) assert.equal(uitbarsting(50, g).explosief, false);
  assert.equal(uitbarsting(63, 5).explosief, true); assert.ok(logVisc(70) > logVisc(50));
  const soorten = new Set(); for (let s = 48; s <= 74; s++) for (let g = .5; g <= 6; g += .5) soorten.add(uitbarsting(s, g).type); assert.equal(soorten.size, 5);
});
test('mantel smelt pas hoger in de aarde, en met water ook dieper', () => { assert.ok(mantelT(110) < smeltT(110)); assert.ok(mantelT(50) > smeltT(50)); assert.ok(1250 < smeltT(100)); assert.ok(1250 > smeltT(100, 1)); });
test('plaatsnelheid uit Hawaï ligt rond 10 cm per jaar', () => { for (const h of HAWAII.filter(x => x.mln > 2)) assert.ok(Math.abs(cmPerJaar(h.km, h.mln) - 11.5) < 2); assert.ok(hoogte(.7) > hoogte(3)); });
test('gevaren buiten bereik geven geen aankomsttijd', () => { assert.equal(aankomst('pyro', 40), null); assert.equal(aankomst('pyro', 10), 6); assert.ok(aankomst('lahar', 40) > 40); });
test('vragen: vier verschillende opties, bestaand beeld, hint en uitleg', () => {
  for (const o of ONDERDELEN.filter(x => x.id !== 'mix')) { assert.ok(o.vragen.length >= 7); for (const v of o.vragen) { assert.equal(new Set(v.opties).size, 4, v.vraag); assert.ok(FOTO[v.foto], v.foto); assert.ok(v.hint && v.uitleg); } }
  for (const u of UITLEG) assert.ok(u.film || FOTO[u.foto], u.id); assert.equal(new Set(UITLEG.map(u => u.id)).size, UITLEG.length); for (const v of VULKANEN) assert.ok(SOORT[v.soort]);
});
test('elke tekening is geldig in alle standen', () => { const goed = s => assert.ok(!/NaN|undefined|Infinity/.test(s));
  for (let t = 0; t < 14; t += .7) { for (const [s, g] of [[48, .5], [50, 6], [57, 1], [72, 1], [74, 6]]) goed(berg(s, g, t)); for (let n = 0; n <= 12; n++) for (const m of ['dun', 'taai']) goed(opbouw(m, n, t / 4, t)); goed(caldera(t / 14, t)); for (const v of [3, 14]) goed(hotspot(v, t * 9)); for (const g of Object.keys(GEVAAR)) for (const km of [2, 100]) goed(gevaar(g, km, t, 0)); } });
