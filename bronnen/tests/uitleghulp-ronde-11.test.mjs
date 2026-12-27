/* Hulpknoppen in zes technieklabs, ronde 11 van #2276: de animaties en de getallen in de hulpteksten.
   Draai: node --test bronnen/tests/uitleghulp-ronde-11.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const T = '../../site/techniek/', laad = p => import(T + p);
const [U, P, B, V, F, S] = await Promise.all(['turbinelab', 'pneumatieklab', 'productielab', 'verspaningslab', 'fabricagelab', 'spoorwegtechnieklab'].map(l => laad(l + '/uitleganimaties.js')));
const { keur, tijden, tel } = await import('./animatie-keuring.mjs');
const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);

test('elke animatie: eigen zin per stilstaand beeld, leesbare letters, geen NaN', () => {
  for (const a of [U.sproeier, U.skateboard, U.muur, U.pan, P.fietspomp, P.symbool, P.deur, P.zuignap, B.band, B.voorraad, B.afwas, B.lat, V.schillen, V.rollen, V.straat, F.wasmodel, F.deeg, F.gum, F.bout, S.beker, S.treinbreuk]) keur(a);
  assert.equal(Object.keys(window.UitlegHulp.animaties).length, 21);
});
test('elke stap in de zes labs heeft een eigen vaste ID; titels zijn uniek per onderdeel', async () => {
  for (const l of ['turbinelab', 'pneumatieklab', 'productielab', 'verspaningslab', 'fabricagelab']) {
    const { modules } = await laad(l + '/modules.js'), ids = modules.flatMap(m => { assert.equal(m.stapIds.length, m.steps.length, m.id); assert.equal(new Set(m.steps.map(s => s[0])).size, m.steps.length, m.id); return m.stapIds; });
    assert.equal(new Set(ids).size, ids.length, l);
  }
  const ids = (await laad('spoorwegtechnieklab/proeven.js')).modules.flatMap(m => m.demo.map(d => d[3].id)); assert.equal(new Set(ids).size, ids.length);
});
test('Turbines: impuls, bal en muur, koken en de sommen', async () => {
  bijna(U.WORP.bal * U.WORP.weg, U.WORP.jij * U.terugweg(U.WORP.weg)); bijna(U.terug(10, 0), 10); bijna(U.terug(10, 3), 16);
  for (const t of tijden()) { const k = U.kook(t * 3); assert.ok(k.T <= 100); if (k.damp > 0) assert.equal(k.T, 100); }
  bijna(20 * (400 - 100), 6000); assert.equal(Math.round(Math.sqrt(2 * 9.81 * 200)), 63); assert.equal(Math.floor(Math.sqrt(2 * 9.81 * 200) * 3.6), 225);
  assert.equal(Math.round(8.314 * 300 / .010 / 1000), 249); bijna(35 + 20 + 45, 100);
  const { idealProcess } = await laad('turbinelab/gasprocessen.js'); assert.equal(Math.round(idealProcess({ proces: 'Isotherm', temp: 300, verhouding: 170 }, 0).p), 249);
});
test('Pneumatiek: cilinder, zuignap en halve bollen', () => {
  bijna(4 * 50 * 10, 2000); bijna(4 * 40 * 10, 1600); bijna(400 / 50, 8); bijna(400 / 40, 10);
  bijna((P.DRUK.buiten - P.DRUK.binnen) * 1000 * 20e-4, 120); assert.ok(Math.abs(Math.PI * 25 ** 2 - 2000) < 50);
  assert.equal(tel(P.fietspomp.beeld(0).svg, 'data-deeltje'), tel(P.fietspomp.beeld(1).svg, 'data-deeltje'));
});
test('Camera: de hoogtelat volgt dezelfde regel als het masker en de uitleg', async () => {
  assert.deepEqual(B.LAT.rij.map(B.mag), [false, false, true, true]); assert.equal(tel(B.lat.beeld(1).svg, 'data-wit="1"'), 2);
  const { modules } = await laad('productielab/modules.js'); assert.match(modules.find(m => m.id === 'camera').steps[1][1], /op of boven de drempel worden wit/);
});
test('Productielijn: drie dozen per seconde, plank leeg na 30 s, stapel borden en OEE', () => {
  assert.equal(tel(B.band.beeld(1).svg, 'data-voorbij="1"'), 3); bijna(B.BAND.v / B.BAND.afstand, 3);
  assert.equal(B.plank(0).voorraad, 6); assert.equal(B.plank(2).voorraad, 0); assert.equal(B.plank(2).tijd, 30);
  assert.deepEqual(B.borden(1), { gewassen: 10, droog: 4, wacht: 6 }); assert.equal(B.borden(2).wacht, 12); assert.equal(tel(B.afwas.beeld(1).svg, 'data-bord="nat"'), 12);
  bijna(.8 * .75 * .9, .54); bijna(540 / 1000, .54);
});
test('Verspaning: diameter, omtrek, voeding en G90/G91 zoals het lab rekent', async () => {
  const { snijsnelheid, frezen } = await laad('verspaningslab/model.js');
  bijna(V.naSchillen(V.KOMKOMMER), 36); assert.equal(Math.round(V.omtrek(40)), 126); assert.equal(Math.round(snijsnelheid(40, 500)), 63);
  bijna(frezen({ bewerking: 'Sleuffrezen', diameter: 10, voeding: .12, snijkanten: 3, toeren: 900, diepte: 1 }, 0).voeding, 324);
  assert.equal(V.eind('G90'), 25); assert.equal(V.eind('G91'), 35);
});
test('Fabricage: gelijk volume, gum, bout en kosten', () => {
  bijna(F.nieuweLengte(F.DEEG), 3);
  for (const t of tijden()) { const opp = [...F.deeg.beeld(t).svg.match(/<g data-deeg>.*?<\/g>/)[0].matchAll(/width="([\d.]+)" height="([\d.]+)"/g)].reduce((s, m) => s + m[1] * m[2], 0); bijna(opp, 74 * 60, 5); }
  const a = F.GUM.hoek, h = F.GUM.dik / 2; bijna(F.vezel(0, a), F.GUM.L); assert.ok(F.vezel(h, a) > F.GUM.L && F.vezel(-h, a) < F.GUM.L); bijna(F.vezel(h, a) + F.vezel(-h, a), 2 * F.GUM.L);
  const veer = t => +F.bout.beeld(t).svg.match(/data-veer="([\d.]+)"/)[1]; bijna(veer(0), veer(1 / 3)); assert.ok(veer(2 / 3) > veer(1 / 3));
  for (const [n, per] of [[10, 102], [100, 12], [1000, 3]]) bijna((1000 + 2 * n) / n, per); assert.equal(Math.round(Math.sqrt(2 * 3e8 / 1000)), 775);
});
test('Trein: bekertje, breuk, vermogen, stroom en remweg', () => {
  bijna(S.weg(S.BEKER.breed, 1) / S.weg(S.BEKER.smal, 1), S.BEKER.breed / S.BEKER.smal);
  assert.equal(S.breuk(0, () => 0).druk, 5); assert.equal(S.breuk(2, () => 1).druk, 0); assert.equal(S.breuk(2, () => 1).rem, 1); assert.equal(S.breuk(3, () => 1).rijdt, 0);
  bijna(200 * 10, 2000); bijna(50 * 40, 2000); bijna(3e6 / 1500, 2000); bijna(3e6 / 25000, 120);
  const rem = a => (140 / 3.6) ** 2 / (2 * a); assert.equal(Math.round(rem(7) / 10) * 10, 110); assert.equal(Math.round(rem(.7) / 100) * 100, 1100);
});
