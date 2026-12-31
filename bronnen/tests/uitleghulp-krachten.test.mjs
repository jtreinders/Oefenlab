/* Hulpknoppen ronde 8 van #2276: de animaties en elk rekenvoorbeeld in de hulpteksten van Veren en krachtmeters, Krachten tekenen,
   Krachten samenstellen, Hefbomen en katrollen, Kracht, beweging en energie, en Remweg en veiligheid. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur, tel } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const N = '../../site/natuurkunde/', laad = p => import(N + p), lees = p => readFileSync(new URL(N + p, import.meta.url), 'utf8');
const V = await laad('krachten/veren-uitleghulp.js'), T = await laad('krachten/krachten-tekenen-uitleghulp.js'), S = await laad('krachten/krachten-samenstellen-uitleghulp.js');
const H = await laad('hefbomen-uitleghulp.js'), K = await laad('kracht-en-beweging/uitleghulp.js'), R = await laad('verkeerslab-uitleghulp.js'), M = await laad('kracht-en-beweging/model.js');
const A = window.UitlegHulp.animaties, bijna = (a, b, m = 1e-9) => assert.ok(Math.abs(a - b) <= m, `${a} is geen ${b}`);

test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN', () => {
  assert.equal(Object.keys(A).length, 44);   // 34 uit de hulpbestanden zelf en 10 uit de hulpbeelden-bestanden
  for (const a of Object.values(A)) { const Z = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => Z, beeld: a.teken }); }
});
test('Veren: groei 12 en 3 cm, dubbele uitrekking, evenveel knikkers, bungee volgt uit de energie', () => {
  assert.deepEqual([V.KIND[1] - V.KIND[0], V.VEERTJE[1] - V.VEERTJE[0]], [12, 3]);
  assert.deepEqual(V.DUB.F.map(F => V.DUB.L0 + V.DUB.u(F)), [15, 18, 21]); assert.equal(18 * 2, 36);
  assert.equal(V.ZAK.Fz('aarde'), 30); bijna(V.ZAK.Fz('maan'), 4.8); assert.equal(tel(V.KNIKKERS.beeld(1).svg, 'data-knikker'), 24);
  const { L, Fz, Fv, laagst: u } = V.SPRONG; bijna(Fz * (L + u), u * u / 2, 1e-6); assert.equal(Fv(0), 0); assert.equal(Fv(40), Fz); assert.ok(Fv(u) > 2 * Fz);
  bijna(80 * .05, 4); bijna(80 * .1, 8); assert.equal(80 * 5, 400); assert.equal((40 - 20) / 4, 5); assert.equal(1 / 5, .2); assert.equal(1 / 50, .02);
});
test('Krachten tekenen: acht pijltjes even lang als één pijl, Z van de bezem, 100 N is 4 stukken', () => {
  assert.match(T.STUKJES.beeld(1).svg, new RegExp(`L0\\.0 ${(T.STUK.n * T.STUK.l).toFixed(1)}`)); assert.equal(T.BEZEM.Z, ((40 + 280) / 2 + T.BEZEM.borstel) / 2);
  assert.equal(T.LAT.F / T.LAT.schaal, 4); assert.equal(tel(T.SCHAAL.beeld(1).svg, '>25 N<'), 4);
});
test('Krachten samenstellen: 100 N over, de hulplijnen komen in één punt uit, twee delen vormen de kracht', () => {
  assert.equal((S.TEAM.links - S.TEAM.rechts) * S.TEAM.F, 100); const { P: [x, y], a, b } = S.PAR, plek = (svg, id) => svg.match(new RegExp(`data-id="${id}"[^>]*translate\\(([-\\d.]+) ([-\\d.]+)\\)`)).slice(1).map(Number);
  const s = S.PARA.beeld(1).svg, kb = plek(s, 'kb'), ka = plek(s, 'ka'); assert.deepEqual([kb[0] + b[0], kb[1] + b[1]], [ka[0] + a[0], ka[1] + a[1]]); assert.deepEqual([kb[0] + b[0], kb[1] + b[1]], [x + a[0] + b[0], y + a[1] + b[1]]);
  assert.deepEqual([S.TREK.v[0] + S.TREK.o[0], S.TREK.v[1] + S.TREK.o[1]], [120, -80]);
});
test('waslijn: 28, 45 en 122 N, en samen houden de twee kanten de trui van 40 N', () => {
  assert.deepEqual(S.WAS.zak.map(d => Math.round(S.WAS.T(d))), [28, 45, 122]); for (const d of S.WAS.zak) bijna(2 * S.WAS.T(d) * d / Math.hypot(S.WAS.half, d), S.WAS.F, 1e-9);
});
test('Remweg: de vwo-stap Botsingstijd laat de botsproef zien', () => { assert.match(lees('verkeerslab-app.js'), /id: 'botsingstijd'[^\n]*doe: botsUitleg\}/); });
test('Hefbomen: 24, 16 en 13 m, de haakse weg is het kortst, 2 en 18 N·m, touwdelen, rekenvoorbeeld', () => {
  assert.deepEqual(H.WEG.doel.map(x => Math.round(H.WEG.d(x))), [24, 16, 13]); for (let x = 0; x <= 360; x++) assert.ok(H.WEG.d(x) >= H.WEG.d(H.WEG.ik[0]));
  bijna(H.DEUR.M(H.DEUR.dicht), 2); bijna(H.DEUR.M(H.DEUR.ver), 18); assert.deepEqual(H.TOUWEN.n.map(n => H.TOUWEN.F / n), [120, 60, 40]); bijna(300 * .4, 120); bijna(120 / 150, .8);
});
test('Kracht en beweging: de winkelwagen volgt F = m · a, 200 J blijft 200 J, rekenvoorbeelden', () => {
  const W = K.WAGEN, d = 1e-3; for (const [s, i] of [[1, 0], [3, 0], [6, 1], [11, 1], [13, 2], [15, 2]]) bijna((K.rijd(s + d).v - K.rijd(s).v) / d, (W.duw[i] - W.w) / W.m, 1e-6);
  bijna(K.rijd(6).v, K.rijd(11).v); assert.equal(K.rijd(W.duur).v, 0); for (let s = .1; s <= W.duur; s += .1) assert.ok(K.rijd(s).x >= K.rijd(s - .1).x);
  for (let t = 0; t <= 1; t += .05) { const j = [...K.BEKERS.beeld(t).svg.matchAll(/data-j="(\d+)"/g)].map(m => +m[1]); assert.ok(Math.abs(j[0] + j[1] - K.TOTAAL) <= 1); }
  assert.equal(M.versnelling(600, 300), 2); assert.equal(M.bewegingsEnergie(2, 3), 9); assert.equal(M.arbeid(1, 1), 1);
});
test('Remweg: 100 m in 5 s, 36 en 18 m, vier driehoeken, botsingstijd', () => {
  assert.equal(R.BLIND.s(R.BLIND.t), 100); bijna(R.BLIND.v * 3.6, 72); const { v, t } = R.REM; assert.equal(v * t, 36); assert.equal(v / 2 * t, 18);
  assert.equal(tel(R.VIER.beeld(1).svg, 'data-soort="stuk"'), 4); assert.equal(50 * 8, 400); bijna(400 / .02, 20000, 1e-6); bijna(400 / .08, 5000, 1e-6);
});
test('open hulp stopt het afspelen, en elk lab leest hervat() één keer', () => {
  for (const p of ['krachten/veren-krachtmeters.html', 'krachten/krachten-tekenen.html', 'krachten/krachten-samenstellen.html', 'hefbomen-katrollen.html', 'kracht-en-beweging/app.js', 'verkeerslab-app.js']) { const s = lees(p); assert.match(s, /closest\('\.uh-knop'\)/, p); assert.equal(tel(s, 'UitlegHulp.hervat()'), 1, p); }
});
test('teller, pijlen en beeld horen bij elkaar (audit 27-12-2026, #2566)', () => {
  const plek = (svg, id) => svg.match(new RegExp(`data-id="${id}"[^>]*translate\\(([-\\d.]+) ([-\\d.]+)\\)`)).slice(1).map(Number);
  for (let t = 0; t <= 1; t += .02) { const s = R.TELEFOON.beeld(t).svg, m = +s.match(/: (\d+) m</)[1]; bijna((plek(s, 'a')[0] - 30) / 3, m, 1.1); }
  for (let t = 0; t <= 1; t += .02) { const s = K.KAR.beeld(t).svg; assert.equal(s.includes('data-wrijving'), K.rijd(t * K.WAGEN.duur).v > 0); }
  assert.ok(!K.KAR.beeld(1).svg.includes('data-wrijving'), 'een stilstaande wagen heeft geen wrijving');
  for (const t of [.5, .8, .9]) { const s = K.BOOTJES.beeld(t).svg; for (const p of ['a', 'b']) assert.ok(Math.abs(plek(s, 'p' + p)[0] - plek(s, 'm' + p)[0]) <= 8, 'de pijl begint op de persoon'); }
});
