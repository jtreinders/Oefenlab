// Rekenmodellen, vragen, uitleg en tekeningen van het lab Globalisering.
import test from 'node:test'; import assert from 'node:assert/strict'; import { existsSync } from 'node:fs';
const P = '../../site/aardrijkskunde/globalisering/';
const m = await import(P + 'model.js'), { UITLEG, ONDERDELEN } = await import(P + 'inhoud.js'), { FOTO } = await import(P + 'foto.js'), b = await import(P + 'beeld.js');
const basis = { uren: 2, loonSemi: 6, vervoer: 2, heffing: 0, robot: 0 };
test('de reistijd wordt in elk tijdvak korter', () => { for (let i = 1; i < 4; i++) assert.ok(m.REIS[i].dagen < m.REIS[i - 1].dagen); assert.equal(m.krimp(0), 1); });
test('vracht per stuk: T-shirt centen, baksteen te duur', () => { assert.ok(m.vracht('shirt', 2000).per < .1); assert.ok(m.vracht('steen', 2000).deel > .25); });
test('routekeuze: juiste oordelen', () => { assert.equal(m.keur('jas', 'suez', false), 'goed'); assert.equal(m.keur('jas', 'suez', true), 'dicht'); assert.equal(m.keur('jas', 'kaap', true), 'goed'); assert.equal(m.keur('jas', 'kaap', false), 'kan'); assert.equal(m.keur('mobiel', 'trein', false), 'goed'); assert.equal(m.keur('onderdeel', 'vlieg', false), 'goed'); for (const r in m.ROUTE) assert.ok(['laat', 'duur'].includes(m.keur('zand', r, false))); });
test('fabriek: uitschuiven, doorschuiven en terug', () => {
  assert.equal(m.goedkoopst(basis), 'semi'); assert.equal(m.goedkoopst({ ...basis, loonSemi: 16 }), 'peri');
  for (const o of [{ uren: .5, loonSemi: 8, vervoer: 14, heffing: 0, robot: 0 }, { uren: 1, loonSemi: 14, vervoer: 6, heffing: 100, robot: 0 }, { uren: 1, loonSemi: 14, vervoer: 4, heffing: 0, robot: 90 }]) assert.equal(m.goedkoopst(o), 'centrum');
});
test('ruilvoet en zakken', () => { assert.equal(m.ruilvoet(100, 200), 50); assert.equal(m.zakken(100, 200, false), 240); assert.equal(m.zakken(100, 100, true), 40); });
test('vragen, uitleg en beelden zijn compleet', () => {
  for (const o of ONDERDELEN) { if (o.id !== 'mix') assert.ok(o.vragen.length >= 6, o.id); for (const v of o.vragen) { assert.equal(new Set(v.opties).size, v.opties.length); assert.ok(!v.foto || FOTO[v.foto], v.foto); assert.ok(v.hint && v.uitleg); } }
  for (const u of UITLEG) assert.ok(u.film || FOTO[u.foto], u.t); for (const f of Object.values(FOTO)) assert.ok(existsSync(new URL(P + 'foto/' + f.f, import.meta.url)), f.f);
});
test('tekeningen bevatten geen NaN of undefined', () => {
  const A = []; for (let t = 0; t < 45; t += 2.3) { for (let i = 0; i < 4; i++) A.push(b.krimpbeeld(i, i === 3, t)); for (let i = 0; i < m.TIJD.length; i++) A.push(b.macht(i, t)); for (const r in m.ROUTE) A.push(b.routekaart(r, t > 20, t)); A.push(b.laden(t), b.kernen(t), b.keten(t), b.ruil(100, t > 9, t), b.vrachtbeeld('tv', m.vracht('tv', 9000), t)); }
  const r = Object.fromEntries(Object.keys(m.LAND).map(k => [k, m.kosten(k, basis)])); A.push(b.fabrieken(r, 'semi', { van: 'centrum', u: .4 }, 2)); for (const a of A) assert.ok(!/NaN|undefined/.test(a));
});
