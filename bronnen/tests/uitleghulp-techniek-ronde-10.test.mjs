/* Hulpknoppen in zes technieklabs, ronde 10 van #2276: de animaties en de getallen in de hulpteksten, waar het kan nagerekend met de rekenkern van het lab.
   Draai: node --test bronnen/tests/uitleghulp-techniek-ronde-10.test.mjs */
import test from 'node:test';
import assert from 'node:assert/strict';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const laad = p => import('../../site/techniek/' + p), MAPPEN = ['motorenlab', 'stoomlab', 'warmtepomplab', 'laslab', 'plclab', 'logische-schakelingen'];
const [M, S, W, L, P, G] = await Promise.all(MAPPEN.map(l => laad(l + '/uitleganimaties.js')));
const [KM, KS, KW, KL, KP, KG] = await Promise.all(MAPPEN.map(l => laad(l + '/kern.js')));
const { keur, tijden, tel } = await import('./animatie-keuring.mjs');
const bijna = (a, b, e = 1e-9) => assert.ok(Math.abs(a - b) <= e, `${a} ≠ ${b}`);

test('elke animatie: eigen zin per stilstaand beeld, leesbare letters, geen NaN', () => {
  const alle = [M, S, W, L, P, G].flatMap(m => Object.values(m).filter(a => a?.beeld));
  for (const a of alle) keur(a);
  assert.equal(Object.keys(window.UitlegHulp.animaties).length, alle.length);
});
test('Verbrandingsmotoren: nokkenas, dieselpomp, vonkmoment, compressievolume en vonkvolgorde', () => {
  let open = 0, was = false; for (let i = 0; i <= 2000; i++) { const { licht } = M.nokstand(i / 1000), nu = licht > 0; if (nu && !was) open++; was = nu; }
  assert.equal(open, 1, 'in twee krukasronden gaat de klep één keer open'); for (const r of [0, 1, 2]) assert.equal(M.nokstand(r).licht, 0);
  assert.ok(M.DIESEL.graden[2] > 560 && M.DIESEL.graden[2] < 600); bijna(M.DIESEL.ruimte[2], 1 / 16);
  bijna(.002 / (60 / 3000) * 360, 36); bijna((280 + 40) / 40, 8); bijna(280 / 7, 40);
  // Zuigers 1 en 4 staan gelijk, 2 en 3 ook; na elke halve omwenteling staat het andere paar boven.
  const paar = n => (n === 1 || n === 4 ? 0 : 1), kan = []; for (const a of [2, 3, 4]) for (const b of [2, 3, 4]) for (const c of [2, 3, 4]) if (new Set([a, b, c]).size === 3 && [1, a, b, c].every((n, i) => paar(n) === i % 2)) kan.push([1, a, b, c].join('-'));
  assert.deepEqual(kan, ['1-2-4-3', '1-3-4-2']); assert.ok(kan.includes(KM.ONTSTEKINGSVOLGORDE.join('-')));
  for (const p of tijden()) { const f = M.fles(p * 3); if (f.uit) assert.ok(f.druk > 0); if (f.in) assert.ok(f.druk < 0); }
});
test('Stoom en warmte: kookpunten, 1700 keer, tegendruk, arbeid en Carnot', () => {
  bijna(KS.kookpunt(1), 100, 1); bijna(KS.kookpunt(2), 120, 1); assert.deepEqual(S.KOOK.filter(x => x.r > 16).map(x => Math.round(KS.kookpunt(x.bar) / 10) * 10), [100, 120]);
  assert.equal(Math.round(S.KEER ** 3 / 100) * 100, 1700); for (const t of [0, .5, 1]) assert.equal(tel(S.ruimte.beeld(t).svg, '<circle'), 25);
  bijna(KS.UITLATEN.condensor.p, S.TEGEN.condensor); bijna(KS.UITLATEN.buiten.p, S.TEGEN.buiten); bijna(700000 * .0002, 140); bijna(7 * .2 * 100, 140);
  bijna(KS.carnot(327, 27), .5); assert.equal((1 - 27 / 327).toFixed(2), '0.92');
  for (const p of [0, .3, 1, 1.5]) bijna(S.stand(p), 0); assert.ok(S.stand(2) > .5 && S.stand(3) > 2 * Math.PI);
  let min = 1e9, max = 0; for (const t of tijden()) { const m = S.munt(1.5 + t * 1.5); if (m.e >= S.MUNT.e) { min = Math.min(min, m.eind); max = Math.max(max, m.eind); } } bijna(max - min, 2 * S.MUNT.e, .5);
});
test('Warmtepomp: propaan, energiebalans, trap en hoogste COP', () => {
  bijna(KW.druk(-10), 3.45, 1e-6); assert.equal(KW.druk(40).toFixed(1), '13.7');
  assert.equal(tel(W.blokjes.beeld(1).svg, 'height="15.0"'), 2 * W.BLOK.stroom + W.BLOK.buiten + 2);   // + 2 in de legenda
  bijna(W.BLOK.stroom + W.BLOK.buiten, 9); assert.equal(KW.copWarmMax(37, 7).toFixed(1), '10.3'); assert.equal(KW.copWarmMax(57, 7).toFixed(1), '6.6'); bijna(W.HOOG.hoog / W.HOOG.laag, 3);
});
test('Lassen: warmte-inbreng, inbranding en strijkijzer', () => {
  bijna(KL.warmteInbreng(.8, 25, 200, 4), 1); bijna(KL.methode('mag').k, .8); bijna(.8 * 25 * 200, 4000);
  assert.ok(L.HOUDING.duwend.diep < L.HOUDING.recht.diep && L.HOUDING.recht.diep < L.HOUDING.trekkend.diep); assert.ok(L.STRIJK.langzaam > L.STRIJK.snel);
});
test('PLC: bruggen als contacten, foto’s en zelfhouding uit het programma van het lab', () => {
  for (const b of [...P.EN_OF, ...G.OF]) { const mem = { 'I0.0': b.dicht[0], 'I0.1': b.dicht[1] }, el = (b.vorm === 'EN' ? KP.serie : KP.par)(KP.c('I0.0'), KP.c('I0.1')); assert.equal(KP.geleidt(el, mem), b.vorm === 'EN' ? !!(b.dicht[0] && b.dicht[1]) : !!(b.dicht[0] || b.dicht[1])); }
  [[P.enOf, P.EN_OF], [G.ofbrug, G.OF]].forEach(([a, beelden]) => beelden.forEach((b, i) => { const er = b.vorm === 'EN' ? b.dicht[0] && b.dicht[1] : b.dicht[0] || b.dicht[1]; assert.ok(a.beeld(i / (beelden.length - 1)).svg.includes(er ? 'je bent er' : 'je kunt niet verder')); }));
  assert.deepEqual(P.gezien(P.FOTO.kort), []); assert.equal(P.FOTO.kort[1] - P.FOTO.kort[0], 8); assert.equal(P.FOTO.lang[1] - P.FOTO.lang[0], 30);
  for (let v = 0; v < 20; v++) assert.ok(P.gezien([v + 20, v + 50]).length >= 1, 'in 30 ms valt altijd een foto');
  assert.deepEqual([0, 1, 2, 3].map(p => P.houd(p).aan), [false, true, true, true]); assert.deepEqual([P.houd(3).start, P.houd(3).houdt], [0, 1]);
  // T1 is al klaar als één knop vastzit: de pers start niet.
  const inst = KP.installatie('pers'), { mem } = KP.simuleer(inst, KP.nieuweToestand('pers'), KP.nieuwGeheugen(inst), [{ t: 0, doe: s => { s.knop.links = 1; } }, { t: 3, doe: s => { s.knop.rechts = 1; } }], 4); assert.equal(!!mem['Q0.0'], false);
});
test('Logische schakelingen: munten, XOR, De Morgan, NAND-tabel en de optelling', () => {
  const b = G.betaal(G.BEDRAG); assert.deepEqual(b.filter(x => x.past).map(x => x.m), [8, 4, 1]); assert.equal(b.at(-1).rest, 0); for (let n = 0; n < 16; n++) assert.equal(G.betaal(n).filter(x => x.past).reduce((s, x) => s + x.m, 0), n);
  assert.deepEqual(G.TRAP.map(x => KG.poort('XOR', x)), [0, 1, 0, 1]);
  const nand = (x, y) => KG.poort('NAND', [x, y]);
  for (const [x, y] of [[0, 0], [0, 1], [1, 0], [1, 1]]) { assert.equal(nand(x, y), KG.poort('OR', [1 - x, 1 - y])); assert.equal(nand(x, x), 1 - x); assert.equal(nand(nand(x, y), nand(x, y)), KG.poort('AND', [x, y])); assert.equal(nand(nand(x, x), nand(y, y)), KG.poort('OR', [x, y])); }
  const w = (f, e) => KG.waarde(KG.leesFormule(f), e); assert.equal(+w('¬A·B + C', { A: 0, B: 1, C: 0 }), 1); assert.equal(+w('¬A·B', { A: 1, B: 0 }), 0); assert.equal(+w('¬(A·B)', { A: 1, B: 0 }), 1);
  let c = 0; const rij = [[0, 1], [1, 1], [1, 1], [0, 0]].map(([x, y]) => { const s = x + y + c, r = [c, s & 1, s >> 1]; c = s >> 1; return r.join(''); }); assert.deepEqual(rij, ['010', '001', '111', '110']);
  assert.ok(G.LAT.klein < G.LAT.streep && G.LAT.groot > G.LAT.streep); assert.deepEqual([1, 2].map(p => [G.belstand(p).bel, G.belstand(p).lamp]), [[true, true], [false, true]]);
});
