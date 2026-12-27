/* Hulpknoppen in de technieklabs, ronde 7 van #2276: de animaties en de getallen in de hulpteksten.
   Draai: node --test bronnen/tests/uitleghulp-techniek.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const T = '../../site/techniek/', laad = p => import(T + p);
const [F, H, O, M, Y, P, V] = await Promise.all(['fietstechnieklab', 'hijstechnieklab', 'transmissielab', 'mechanismenlab', 'hydraulieklab', 'pompenlab'].map(l => laad(l + '/uitleganimaties.js')).concat(laad('hydraulieklab/volumeblok.js')));
const { keur, tijden, tel } = await import('./animatie-keuring.mjs');
const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);

test('elke animatie: eigen zin per stilstaand beeld, leesbare letters, geen NaN', () => {
  for (const a of [F.traprondje, F.liniaal, F.liniaalOm, H.tas, H.schaduw, H.kabels, H.wcrol, O.draaimolen, M.blind, M.paperclip, Y.vakjes, Y.olieblok, Y.spuit, P.waterblok, P.wagons]) keur(a);
  assert.equal(Object.keys(window.UitlegHulp.animaties).length, 15);
});
test('Fiets: rondjes, afstand en de rol onder de liniaal', async () => {
  const { gearing, resistance } = await laad('fietstechnieklab/proeven.js');
  bijna(F.rondjes(28), 1.5); bijna(F.rondjes(14), 3); bijna(F.afstand(28), 3.15); bijna(F.afstand(14), 6.3);
  bijna(gearing(42, 14, 60, .7, 100).ratio, F.rondjes(14)); bijna(F.potloodweg(10), 5);
  const lucht = v => resistance(85, v / 3.6, 0, .5, 0).drag; bijna(lucht(30) / lucht(15), 4, 1e-9); bijna(lucht(30) * 30 / (lucht(15) * 15), 8, 1e-9);
  bijna(5 ** 2 / (2 * 2.5), 2.5 * (5 / 2.5));
});
test('Kranen: moment, bereik, kabelweg, omtrek en de lege lift', async () => {
  const { lift, crane, hoist } = await laad('hijstechnieklab/model.js'), { labs } = await laad('hijstechnieklab/content.js');
  bijna(H.moment(.2), 10); bijna(H.moment(.6), 30); assert.equal(H.schaduwlengte(40).toFixed(1), '7.7'); assert.equal(H.schaduwlengte(70).toFixed(1), '3.4');
  bijna(crane('mobile', { ...labs.mobile.initial, length: 20, angle: 40 }).reach, 2 * H.schaduwlengte(40), 1e-9);
  bijna(hoist({ mass: 100, parts: 3, efficiency: 1, height: .2 }).rope * 100, H.kabelweg(3, 20), 1e-9);
  assert.equal(Math.round(H.perRondje(2)), 13); assert.equal(Math.round(H.perRondje(5)), 31);
  bijna((1 * 6 + 3 * 2) / 4, 3); bijna(300 / .75, 400); bijna(500 * 9.81 * 4, 19620, 1e-6);
  const leeg = lift({ ...labs.lift.initial, mass: 0 }, 0, 3, 999); assert.ok(leeg.returned > 0 && leeg.deltaMass < 0, 'een lege lift levert omhoog terug');
});
test('Overbrengingen: getallen in de teksten en meerennen met de draaimolen', async () => {
  const K = await laad('transmissielab/kern.js');
  bijna(K.verhouding(8, 32), 4); bijna(500 * .02, 10); bijna(500 * .08, 40); bijna(K.koppel(10, 4), 40); bijna((480 + 520) / 2, 500);
  for (const p of [0, .3, .5]) bijna(O.lopen(p).jij, O.lopen(0).jij);
  for (const p of [1, 1.7, 3]) bijna(O.lopen(p).jij, O.lopen(p).molen); bijna(O.lopen(1 - 1e-9).jij, O.lopen(1).jij, 1e-6);
});
test('Mechanismen: acht stappen geteld, zes gemaakt; de paperclip breekt na de laatste keer', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5, 6, 7, 8].map(n => M.plek(n)), [0, 1, 2, 3, 3, 4, 5, 6, 6]);
  assert.equal(M.clip(0).n, 0); assert.equal(M.clip(3).n, M.CLIP.keer); assert.equal(M.clip(3).los, 1);
  for (const t of tijden()) { const c = M.clip(t * 3); assert.ok(Math.abs(c.hoek) <= 17 + 1e-9); if (c.los) assert.equal(c.scheur, 1); if (c.n < M.CLIP.scheur) assert.equal(c.scheur, 0); }
  bijna(1 / 20, .05); bijna(500 + 120 - 90, 530); bijna(530 + 40 - 90, 480);
});
test('Hydrauliek: vakjes, gelijk volume, snelheid en de 600', async () => {
  const K = await laad('hydraulieklab/kern.js');
  bijna(Y.kracht(2), 100); bijna(Y.kracht(20), 1000); bijna(K.kracht(5, 20), 1000); assert.equal(tel(Y.vakjes.beeld(1).svg, 'data-vak="1"'), 22);
  bijna(Y.olieblok.l2, 1); bijna(Y.olieblok.volume, 20); bijna(K.snelheid(12, 40), .05, 1e-9); bijna(K.vermogen(1, 1), 1000 / 600, 1e-9);
});
test('Vloeistofblok: het getekende oppervlak (het volume) blijft gelijk', () => {
  for (const a of [Y.olieblok, P.waterblok]) { const opp = t => [...a.beeld(t).svg.match(/<g data-blok>.*?<\/g>/)[0].matchAll(/width="([\d.]+)" height="([\d.]+)"/g)].reduce((s, m) => s + m[1] * m[2], 0), begin = opp(0); for (const t of tijden(50)) bijna(opp(t), begin, begin * .012); }
  bijna(P.waterblok.volume, 1200); bijna(P.waterblok.l2, 600); assert.equal(V.lengteNa({ a1: 3, l1: 4, a2: 2 }), 6);
});
test('Pompen: wagons, en de getallen in de teksten', async () => {
  const { lineLoss, bernoulli, reynolds, parallelNetwork, waveSpeed, rhoWater, pumpHeadCurve } = await laad('pompenlab/stromingsmodel.js');
  let vorig = 1e9; for (const t of tijden()) { const { front, u, wagons } = P.trein(t * 3); if (u > 0) { assert.ok(front <= vorig + 1e-6, 'de golf loopt terug'); vorig = front; } wagons.forEach((w, i) => { if (i) bijna(w.x + w.l, wagons[i - 1].x, 1e-9); }); }
  const links = p => P.trein(p).wagons.at(-1).x; bijna(links(.4) - links(.2), links(1.4) - links(1.2), 1e-6);   // achterste wagon: steeds dezelfde snelheid
  assert.ok(P.TREIN.aantal * P.TREIN.kort > 4 * P.TREIN.aantal * (P.TREIN.lang - P.TREIN.kort), 'de golf is sneller dan de wagons');
  const { shutoff, curvature } = pumpHeadCurve(1500); bijna(shutoff - curvature * 400, 19.6, 1e-9);
  bijna(.5 * 1000 * 1 ** 2 / 1000 + 20, .5 * 1000 * 4 ** 2 / 1000 + 12.5); bijna(1000 * .1 * .015 / .001, 1500, 1e-9);
  assert.equal(Math.round(rhoWater * waveSpeed * 1.3 / 1e5), 13); assert.equal(Math.sqrt(2 * 9.81 * 1.25).toFixed(0), '5'); bijna(8 / 10 ** 2 * 20 ** 2, 32, 1e-9);
});
const { afwas: AFWASBEELD } = await laad('productielab/uitleganimaties.js');
test('afwas: de stapels wachten bij de getallen uit de zin', () => {
  for (const [t, wil] of [[.5, [10, 6, 4]], [.6, [10, 6, 4]], [.74, [10, 6, 4]], [1, [20, 12, 8]]]) { const s = AFWASBEELD.beeld(t).svg; assert.deepEqual([...s.matchAll(/font-size="17"[^>]*>(\d+)</g)].map(m => +m[1]), wil); }
});
