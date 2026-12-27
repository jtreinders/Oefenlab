/* Hulpknoppen ronde 4 van #2276: de animaties en elk rekenvoorbeeld in de hulpteksten van Warmte, Geluid, Magnetisme,
   Energie en vermogen, Bewegingsdiagrammen en Druk. Ook: de voorbeelden komen niet in Oefenen voor. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur, tel } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const N = '../../site/natuurkunde/', laad = p => import(N + p), lees = p => readFileSync(new URL(N + p, import.meta.url), 'utf8');
const W = await laad('warmtelab/uitleghulp.js'), G = await laad('geluidlab-uitleghulp.js'), M = await laad('magnetismelab/uitleghulp.js');
const E = await laad('energielab/uitleghulp.js'), B = await laad('bewegingslab/uitleghulp.js'), D = await laad('druk-uitleghulp.js');
const KW = await laad('warmtelab/kern.js'), KE = await laad('energielab/kern.js'), KM = await laad('magnetismelab/kern.js'), BM = await laad('bewegingslab/model.js');
const A = window.UitlegHulp.animaties, plat = h => h.replace(/<\/?su[bp]>/g, '').replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
const staat = (h, ...s) => s.forEach(x => assert.ok(plat(h).includes(x), `"${x}" staat er niet`));
const bijna = (a, b, m = 1e-9) => assert.ok(Math.abs(a - b) <= m, `${a} is geen ${b}`);
/* Alle vragen van een lab bij veel trekkingen, als één tekst. */
const reeks = zaad => () => { zaad = zaad * 16807 % 2147483647; return zaad / 2147483647; };
const vragen = (maak, soorten) => { const uit = []; soorten.forEach((s, k) => { const r = reeks(1000 + k); for (let i = 0; i < 1500; i++) uit.push(maak(s, r)); }); return uit; };

test('elke animatie: eigen zin per beeld, letters minstens 14 px, geen NaN', () => {
  assert.ok(Object.keys(A).length >= 17);
  for (const a of Object.values(A)) { const T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst); keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); }
});
test('Warmte: rij blijft op zijn plek, 15 blokjes van 2 J, evenveel joule eraf als erbij', () => {
  for (let t = 0; t <= 1; t += .002) for (const [, i, x] of W.RIJ.beeld(t).svg.matchAll(/data-plek="(\d)" transform="translate\(([-\d.]+)/g)) assert.ok(Math.abs(x - (i - 3.5) * 36) <= 5.1);
  assert.deepEqual([0, .5, 1].map(t => tel(W.STAPEL.beeld(t).svg, '>2 J<') - (t ? 0 : 1)), [1, 3, 15]); staat(W.HULP.berekenen.snap, '3 · 2 · 5 = 30 J');
  const T = W.naPakjes(8), R = W.RUIL; bijna(T.blok, 25); bijna(T.water, 25); bijna(R.blok * (R.Tb - T.blok), 2000); bijna(R.water * (T.water - R.Tw), 2000);
  bijna(KW.eindTemp(1, R.blok, R.Tb, 1, R.water, R.Tw), 25); bijna(KW.warmtestroom(.5, 4, 10, .2), 100); bijna(KW.warmtestroom(.5, 4, 10, .4), 50);
  bijna(KW.RS_IJS / 4180, 80, .2); assert.ok(KW.RS_IJS === 334000);
});
test('Geluid: 9 mensen op 9 stoelen, 3 en 6 trillingen, 3 dB per verdubbeling, rekenvoorbeelden', () => {
  assert.equal(tel(G.STADION.beeld(.5).svg, 'data-stoel'), G.STOELEN); assert.ok(G.hoogte(4, 4) > 20 && G.hoogte(7, 4) < 1);
  assert.match(G.KNOP.beeld(.5).svg, /data-n="3" data-a="50.0"/); assert.match(G.KNOP.beeld(1).svg, /data-n="6" data-a="50.0"/);
  assert.deepEqual(G.ZUIGERS.map(G.dB), [70, 73, 76]); assert.equal(1480 * 3, 4440); assert.equal(7400 / 1480, 5); bijna(1 / .05, 20); bijna(2 * 102 / 340, .6);
  const src = lees('geluidlab.html'), oefen = src.slice(src.indexOf('const G1=['), src.indexOf('const WALK=['));
  assert.ok(!/\b102\b|1480 ×|f=kies\(\[20,/.test(oefen)); assert.ok(!/L=kies\(\[[^\]]*\b70\b/.test(oefen));
});
test('Magnetisme: na het breken 12 magneetjes per stuk, de auto valt, rekenvoorbeelden', () => {
  assert.equal(tel(M.BREKEN.beeld(1).svg, 'data-soort="mini"'), 24); assert.equal(tel(M.BREKEN.beeld(1).svg, '>N<'), 2); assert.equal(tel(M.BREKEN.beeld(1).svg, '>Z<'), 2);
  assert.equal(KM.secundaireSpanning(24, 300, 1200), 96); for (const [u, i] of [[10, 10], [100, 1], [1000, .1]]) bijna(u * i, 100);
  for (const q of vragen((n, r) => KM.maakVraag(n, r), [6])) assert.ok(!/Np = 300|Up = 24 V/.test(q.vraag));
});
test('Energie: kranen 10 en 10 liter, 1 kWh na 10 uur, 18 J, rekenvoorbeelden', () => {
  assert.deepEqual([0, 2, 10].map(t => E.KRANEN.map(k => E.liters(k, t))), [[0, 0], [2, 10], [10, 10]]); assert.equal(E.kWh(10), 1); bijna(KE.kwh(E.TRAPPEN.P, 10), 1); bijna(1 * .3, .3);
  assert.equal(E.LADING.U * E.LADING.Q, 18); assert.match(E.RUGZAK.beeld(1).svg, /lampje kreeg 18 J/); assert.equal(500 * 3, 1500); assert.equal(KE.kwh(3000, 2), 6); assert.equal(3 * KE.KWH, 10800000); assert.equal(KE.rendement(20, 50), 40); assert.equal(KE.stroom(24, 12), 2);
});
test('Bewegen: hamer en veer, remweg 3,5 en 14 m, grafieken volgens het model van het lab', () => {
  assert.ok(B.metLucht(B.VALTIJD.aarde) < .5); bijna(B.vrij(B.G_AARDE, B.VALTIJD.aarde), B.HOOG); bijna(B.vrij(B.G_MAAN, B.VALTIJD.maan), B.HOOG);
  for (const t of [.5, .75, .9, 1]) { const y = [...B.VEER.beeld(t).svg.matchAll(/data-ding="\w+" transform="translate\(-?60 ([\d.]+)/g)].map(m => m[1]); assert.equal(y.at(-1), y.at(-2)); }
  bijna(B.remweg(7), 3.5); bijna(B.remweg(14), 14); bijna(B.plaats(14, 1), 10.5); bijna(B.plaats(14, 2), 14); bijna(7 * 3.6, 25, .3); bijna(14 * 3.6, 50, .5); bijna(14 - 7 * 1, 7);
  for (const v of B.REM.v) bijna(BM.beweging({ vb: v, a: -B.REM.a, T: 3 }).s(3), B.remweg(v), 1e-6);
  assert.deepEqual([3, 6, 9].map(t => B.rit(t).s), [9, 27, 36]); assert.deepEqual([3, 6, 9].map(t => B.rit(t).v), [6, 6, 0]); assert.deepEqual([1, 4, 8].map(t => B.rit(t).a), [2, 0, -2]);
  assert.equal((24 - 3) / (4 - 1), 7); assert.equal((1 + 9) / 2 * 2, 10);
});
test('Bewegen: de hulp bij de controlevraag geeft het antwoord niet', () => { assert.ok(!/stil(staat|stand)? (in|bij)|\(s,t\)|\(v,t\)|plaats|snelheid/.test(plat(B.HULP.eenparig.snap))); });
test('Druk: 12 N op 3, 6 en 12 cm², 10 000 hokjes, 0,5 N per spijker, rekenvoorbeelden', () => {
  D.HOKJES.forEach((n, k) => { const s = D.VERDEEL.beeld(k / 2).svg; assert.equal(tel(s, 'data-soort="tegel"'), n); assert.equal(tel(s, 'data-soort="blok"'), D.KRACHT); });
  assert.deepEqual([0, 1, 2, 3].map(i => +D.METER.beeld(i / 3).svg.match(/data-hokjes="(\d+)"/)[1]), [1, 100, 1000, 10000]);
  assert.deepEqual(D.SPIJKERS.map(n => D.GEWICHT / n), [600, 150, .5]); assert.equal(90 / 30, 3); assert.equal(5 * 10, 50); assert.equal(3 * 8, 24); bijna(.08 * 10, .8);   // 80 g/m² papier
  const s = lees('druk.html'), bank = s.slice(s.indexOf('const bank=['), s.indexOf("let mode='explain'")); assert.ok(!/F = 90 N|m = 5 kg|per poot 8 cm²/.test(bank));
});
test('Warmte en Energie: geen vraag met de getallen van de voorbeelden', () => {
  for (const nv of ['bb', 'kb', 'gt', 'hv']) {
    for (const q of vragen((l, r) => KW.maakVraag(l, nv, r), KW.levelsVoor(nv).map(l => l.id))) assert.ok(!/λ = 0,5 |van 75 °C/.test(q.prompt), q.prompt);
    for (const q of vragen((l, r) => KE.maakVraag(l, nv, r), KE.levelsVoor(nv).map(l => l.id))) assert.ok(!/3000 W|\b500 W|1500 W|gaat 50 J| 3 kWh|van 6 V|\b3 C /.test(q.prompt), q.prompt);
  }
});
test('afspelen stopt bij het openen van hulp en elk lab leest hervat()', () => {
  for (const p of ['warmtelab/index.html', 'geluidlab.html', 'magnetismelab/index.html', 'energielab/index.html', 'bewegingslab/app.js', 'druk.html']) { const s = lees(p); assert.match(s, /closest\('\.uh-knop'\)/); assert.match(s, /UitlegHulp\.hervat\(\)/); assert.ok(!/=== ?UitlegHulp\.hervat/.test(s), 'hervat() wist zichzelf: lees het één keer'); }
});
