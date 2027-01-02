/* Hulpknoppen met animaties uit natuurkunde/hulpbouw.js (#2276): elke animatie wordt gekeurd, elke som in een hulptekst klopt en elk lab is aangesloten. */
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { keur } from './animatie-keuring.mjs';
globalThis.window = globalThis; window.UitlegHulp = { animaties: {} };
const S = '../../site/', lees = p => readFileSync(new URL(S + p, import.meta.url), 'utf8');
/** Labs waar UitlegHulp niet in index.html staat. */
const PAGINA = { spectrumlab: 'natuurkunde/spectrumlab/app.js', waterlab: 'natuurkunde/waterlab/waterlab.js', 'schakelingen-berekenen': 'gedeeld/stappenlab.js', 'licht-en-schaduw': 'gedeeld/stappenlab.js', trillingen: 'gedeeld/stappenlab.js', 'golven': 'gedeeld/stappenlab.js', 'elektrische-velden': 'gedeeld/stappenlab.js', 'magnetische-velden': 'gedeeld/stappenlab.js', 'raaklijn-en-oppervlakte': 'gedeeld/stappenlab.js', 'arbeid-en-energie': 'gedeeld/stappenlab.js', 'breking': 'gedeeld/stappenlab.js', 'kleur-en-spectrum': 'gedeeld/stappenlab.js', 'sterrenlicht': 'gedeeld/stappenlab.js', 'medische-beeldvorming': 'gedeeld/stappenlab.js', 'sensoren-en-automaten': 'gedeeld/stappenlab.js', 'luchtdruk': 'gedeeld/stappenlab.js', 'wolken-en-onweer': 'gedeeld/stappenlab.js', 'energiebronnen': 'gedeeld/stappenlab.js', 'elektriciteit-in-huis': 'gedeeld/stappenlab.js', bewegingslab: 'natuurkunde/bewegingslab/app.js', 'kracht-en-beweging': 'natuurkunde/kracht-en-beweging/app.js', quantummechanicalab: 'natuurkunde/quantummechanicalab/app.js' };
/** Pagina of script waar UitlegHulp in staat, het hulpbestand met de animaties en, als de teksten apart staan, dat tekstbestand. */
const LABS = [
  ['natuurkunde/elektriciteitsnetlab/app.js', 'natuurkunde/elektriciteitsnetlab/uitleghulp.js'],
  ['natuurkunde/rekenen-met-formules/index.html', 'natuurkunde/rekenen-met-formules/uitleghulp.js'],
  ['natuurkunde/oefenen-in-binas/index.html', 'natuurkunde/oefenen-in-binas/uitleghulp.js'],
  ['natuurkunde/constructielab/app.js', 'natuurkunde/constructielab/uitleghulp.js'],
  ['techniek/elektromotorlab/app.js', 'techniek/elektromotorlab/uitleghulp.js'],
  ['natuurkunde/lenzenlab/index.html', 'natuurkunde/lenzenlab/uitleghulp.js'],
  ['natuurkunde/radioactief-verval/app.js', 'natuurkunde/radioactief-verval/uitleghulp.js'],
  ['natuurkunde/kernsplijting-kernfusie/app.js', 'natuurkunde/kernsplijting-kernfusie/uitleghulp.js'],
  ['natuurkunde/schaal-universum/index.html', 'natuurkunde/schaal-universum/uitleghulp.js'],
  ['natuurkunde/heelallab/index.html', 'natuurkunde/heelallab/uitleghulp.js'],
  ['natuurkunde/gaslab.html', 'natuurkunde/gaslab-hulpbeelden.js', '../bronnen/stoffenlab/src/uitleghulp-gas.js'],
  ['natuurkunde/materialenlab.html', 'natuurkunde/materialenlab-hulpbeelden.js', '../bronnen/stoffenlab/src/uitleghulp.js', /"ma-/],
  ...[['druk.html', 'druk'], ['geluidlab.html', 'geluidlab'], ['hefbomen-katrollen.html', 'hefbomen'], ['verkeerslab-app.js', 'verkeerslab'], ['krachten/veren-krachtmeters.html', 'krachten/veren']].map(([p, n]) => [`natuurkunde/${p}`, `natuurkunde/${n}-hulpbeelden.js`, `natuurkunde/${n}-uitleghulp.js`]),
  // Labs die al hulpteksten hadden: teksten in uitleghulp.js, animaties in hulpbeelden.js in dezelfde map.
  ...['dichtheid', 'drijvenlab', 'veilig-werken', 'meetinstrumenten', 'onderzoeken', 'nask-startlab', 'waterlab', 'warmtelab', 'magnetismelab', 'energielab', 'schakelingen-berekenen', 'licht-en-schaduw', 'elektriciteit-in-huis', 'trillingen', 'golven', 'elektrische-velden', 'magnetische-velden', 'raaklijn-en-oppervlakte', 'arbeid-en-energie', 'breking', 'kleur-en-spectrum', 'sterrenlicht', 'medische-beeldvorming', 'sensoren-en-automaten', 'luchtdruk', 'wolken-en-onweer', 'energiebronnen', 'bewegingslab', 'kracht-en-beweging', 'natuurwetten-modellen', 'quantummechanicalab', 'kern-deeltjesprocessen', 'gravitatielab', 'impuls-botsingen', 'energiebanden', 'relativiteit', 'spectrumlab'].map(m => [PAGINA[m] || `natuurkunde/${m}/index.html`, `natuurkunde/${m}/hulpbeelden.js`, `natuurkunde/${m}/uitleghulp.js`]),
];
const A = window.UitlegHulp.animaties, getal = s => Number(s.replace(/\.(?=\d{3})/g, '').replace(/ (?=\d{3})/g, '').replace(',', '.'));
/** Sommen als '12 : 2 = 6' en '1,2 × 1000 = 1200' uit een tekst; afgeronde uitkomsten mogen 1% schelen. */
export function sommen(tekst) {
  const uit = [], G = '(\\d[\\d.,]*(?: \\d{3})*)(?: ?[^\\d\\s:×·=<²]{1,6})?';
  const kaal = tekst.replace(/<sup>/g, '^').replace(/<\/(?:p|li|td|th|tr)>|<br>/g, ' | ').replace(/<[^>]+>/g, '');
  for (const m of kaal.matchAll(new RegExp(`${G} ([:×·+−]) ${G} = (\\d[\\d.,]*(?: \\d{3})*)`, 'g'))) {
    if (/[:×·+−/] ?\(?$/.test(kaal.slice(0, m.index))) continue;   // staart van een langere som
    const [a, b, c] = [m[1], m[3], m[4]].map(x => getal(x.replace(/[.,]$/, ''))), w = { ':': a / b, '×': a * b, '·': a * b, '+': a + b, '−': a - b }[m[2]];
    uit.push(m[0]); assert.ok(Math.abs(w - c) <= Math.abs(c) * .01, `${m[0]} klopt niet: ${w}`);
  }
  return uit;
}
for (const [pagina, hulp, los, alleen] of LABS) test(hulp, async t => {
  const voor = new Set(Object.keys(A)); await import(S + hulp);
  const nieuw = Object.keys(A).filter(k => !voor.has(k)), { HULP = window.HULP_STOFFEN } = await import(S + (los || hulp)), bron = lees(pagina), tekst = lees(hulp);
  assert.ok(nieuw.length); sommen(tekst); if (los) sommen(lees(los));
  for (const k of nieuw) await t.test(k, () => {
    const a = A[k], T = Array.from({ length: a.fasen }, (_, i) => a.teken(i / (a.fasen - 1)).tekst);
    keur({ FASEN: a.fasen, teksten: () => T, beeld: a.teken }); T.forEach(sommen); assert.ok(tekst.includes(`'${k}'`));
  });
  const gebruikt = Object.values(HULP).flatMap(h => [h.snap, h.meer]).filter(h => h && (!alleen || alleen.test(h)))   // alleen: teksten van één lab uit een gedeeld bestand
    .flatMap(h => [...h.matchAll(/data-uh-anim="([^"]+)"/g)].map(m => m[1]));
  for (const g of gebruikt) assert.ok(A[g], `${g} bestaat niet`); for (const k of nieuw) assert.ok(gebruikt.includes(k), `${k} wordt nergens getoond`);
  assert.match(bron, /UitlegHulp\.html\(/); assert.match(bron, /UitlegHulp\.koppel\(/); assert.equal(bron.split('UitlegHulp.hervat()').length, 2, 'hervat() mag maar één keer gelezen worden');
});
test('getallen in de animaties kloppen met de natuurkunde', async () => {
  const uit = lab => import(`${S}natuurkunde/${lab}/uitleghulp.js`), bijna = (a, b, p = .02) => assert.ok(Math.abs(a - b) <= Math.abs(b) * p, `${a} is niet ongeveer ${b}`);
  const L = await uit('lenzenlab'), R = await uit('radioactief-verval'), K = await uit('kernsplijting-kernfusie'), H = await uit('heelallab'), U = await uit('schaal-universum');
  bijna(L.beeldAfstand(L.FVB.f, L.FVB.v), L.FVB.b, 1e-9); assert.ok(L.beeldAfstand(10, 6) < 0);      // binnen F: virtueel beeld
  assert.deepEqual([R.CM.A - 4, R.CM.Z - 2], [R.CM.A2, R.CM.Z2]);                                      // alfaverval
  bijna(K.over(30), 50, 1e-9); bijna(K.over(90), 12.5, 1e-9);                                          // cesium-137: halveringstijd 30 jaar
  bijna(K.GRAM.kWh, 2.5e7);                                                                           // E = m c² voor 1 gram
  bijna(U.opSchaal(U.MAAT.aarde), .002); bijna(U.opSchaal(U.MAAT.AE), 23.7);                            // zon als voetbal: aarde 2 mm op 24 m
  assert.deepEqual([0, 90, 180].map(h => Math.round(H.verlicht(h) * 100)), [100, 50, 0]);                // 0 = volle maan, 180 = nieuwe maan
  assert.equal(H.HALLEY.dan - H.HALLEY.toen, 75);
});
