/* Hulpknoppen in de eerste technieklabs, ronde 18 van #2276: animaties bij de hulpteksten die er nog geen hadden.
   Controleert de animaties, de koppeling met de hulpteksten en de getallen erin.
   Draai: node --test bronnen/tests/uitleghulp-techniek-ronde-18.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const T = '../../site/techniek/', map = lab => new URL(T + lab + '/', import.meta.url);
const LABS = ['fabricagelab', 'fietstechnieklab', 'hijstechnieklab', 'hydraulieklab', 'laslab', 'mechanismenlab', 'motorenlab', 'plclab', 'pneumatieklab', 'pompenlab', 'productielab', 'transmissielab', 'spoorwegtechnieklab', 'stoomlab', 'turbinelab', 'verspaningslab', 'warmtepomplab', 'logische-schakelingen'];
const M = { gereedschap: await import(T + 'gereedschap/uitleganimaties.js') };
for (const l of LABS) M[l] = await import(T + l + '/hulpanimaties.js');
const namen = Object.keys(window.UitlegHulp.animaties);
const { keur } = await import('./animatie-keuring.mjs');
const rond = (a, b, e = .5) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);

test('elke animatie: eigen zin per stilstaand beeld, leesbare letters, geen NaN', () => {
  const lijst = Object.values(M).flatMap(m => Object.values(m)).filter(a => a?.beeld);
  for (const a of lijst) keur(a);
  assert.equal(namen.length, lijst.length);
});
test('elke animatie staat precies één keer in een hulptekst van het eigen lab', () => {
  for (const lab of Object.keys(M)) {
    const tekst = readdirSync(map(lab)).filter(f => /^uitleghulp.*\.js$/.test(f)).map(f => readFileSync(new URL(f, map(lab)), 'utf8')).join('\n');
    const bron = readFileSync(new URL(lab === 'gereedschap' ? 'uitleganimaties.js' : 'hulpanimaties.js', map(lab)), 'utf8');
    const eigen = [...bron.slice(bron.lastIndexOf('registreer({')).matchAll(/'([a-z0-9-]+)':/g)].map(m => m[1]);
    assert.ok(eigen.length, lab);
    for (const n of eigen) { assert.ok(namen.includes(n), n); assert.equal(tekst.split(`data-uh-anim="${n}"`).length, 2, `${lab}: ${n}`); }
  }
});
test('Maken en bewegen: prijs, remweg, zwaartepunt en olie', () => {
  assert.deepEqual([10, 100, 1000].map(M.fabricagelab.perStuk), [102, 12, 3]); rond(M.fabricagelab.RACE.straal, 155); rond(M.fabricagelab.RACE.geluid, 68);
  assert.deepEqual(M.fietstechnieklab.rem(2), { v: 0, s: 5 }); assert.equal(M.hijstechnieklab.zwaartepunt([[3, 2], [1, 6]]), 3); assert.equal(M.hydraulieklab.stijging(200, 40), 5);
});
test('Overbrengen: cardan, trend, vliegwiel, motor en tandwielen', () => {
  const m = M.mechanismenlab; for (const a of [10, 75, 160, 290, 500]) rond(m.terug(m.tussen(a, 48), 48), a, 1e-6); assert.ok(Math.abs(m.tussen(45, 48) - 45) > 5);
  rond(m.trilling(500), 3.5, 1e-9); assert.deepEqual(m.SPAAR, [500, 530, 480]); rond(m.tussentijd(20), .05, 1e-9);
  rond(M.motorenlab.graden(3000, .002), 36, 1e-9); assert.ok(M.motorenlab.pen(0) > M.motorenlab.pen(36)); assert.equal(M.transmissielab.koppel(500, .08), 40);
  assert.deepEqual(M.transmissielab.wielen(20), [480, 520]); assert.deepEqual(M.productielab.OVER, [1000, .8 * 1000, .75 * 800, .9 * 600]);
});
test('Stromen: perslucht, pompen en leidingen', () => {
  const q = M.pneumatieklab, p = M.pompenlab; assert.deepEqual([q.kracht(50), q.kracht(40), q.tempo(50), q.tempo(40), q.krimp(4)], [2000, 1600, 8, 10, 1]);
  rond(p.pomp(10), 20, 1e-9); rond(p.pomp(20), 12, 1e-9); assert.deepEqual([10, 20].map(p.leiding), [8, 32]); for (const n of [1, 2]) rond(p.pomp(p.punt(n), n), p.leiding(p.punt(n)), 1e-9);
  rond(p.punt(1), 14.6, .05); rond(p.punt(2), 16.2, .05); assert.equal(p.stuw(4) + 12.5, p.stuw(1) + 20); rond(p.hoogte(20), 19.6, 1e-9); rond(p.stoot(1.3) / 1e5, 13, .1); rond(p.valsnelheid(1.25), 5, .1);
  assert.deepEqual([0, .25, .5, 1].map(p.bericht), [0, 250, 500, 0]); assert.equal(p.meters(60), 6);
});
test('Trein, stoom, turbines, verspanen', () => {
  const s = M.spoorwegtechnieklab, t = M.turbinelab; assert.deepEqual([10, 40].map(s.trek), [200, 50]); assert.deepEqual([1500, 25000].map(s.ampere), [2000, 120]); rond(s.remweg(140, 7), 110, 3); rond(s.remweg(140, .7), 1100, 25);
  rond(M.stoomlab.arbeid(7, .2), 140, 1e-9); assert.equal(M.stoomlab.carnot(300, 600), .5); assert.equal(t.AS.generator, 13); assert.deepEqual(t.REST, [100, 65, 45]); rond(t.val(200), 63); rond(t.gasdruk(1, 300, .01), 249000, 500); rond(101325 * .0246, 8.314 * 300, 5);
  assert.deepEqual([t.saldo(500, 200), t.saldo(0, -150), t.saldo(400, 400)], [300, 150, 0]); rond(M.verspaningslab.voeding(3, .12, 900), 324, 1e-9); assert.deepEqual(M.verspaningslab.midden(20, 20, 10, 0), { x: 30, y: 20, r: 10 });
});
test('Logische schakelingen: bits, kleur, teller, toestanden en optellen', () => {
  const l = M['logische-schakelingen']; assert.equal(l.bits(92, 8).join(''), '01011100'); assert.equal((92).toString(16), '5c'); assert.deepEqual(l.KLEUR, [194, 65, 12]);
  assert.deepEqual([l.stand(3).join(''), l.stand(4).join('')], ['011', '100']); assert.deepEqual(l.LOOP, [0, 1, 1, 2, 0, 1, 2]);
  assert.equal(parseInt(l.KOLOMMEN.map(r => r[3]).reverse().join(''), 2), 13); assert.deepEqual(l.KOLOMMEN.map(r => r[4]), [0, 1, 1, 0]);
});
