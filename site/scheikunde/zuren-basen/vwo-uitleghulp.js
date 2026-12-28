/* Hulpteksten bij Uitleg van Zuren en basen, havo/vwo en hbo/wo (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in vwo-app.js.
   De rekenvoorbeelden gebruiken een verzonnen zuur (HZ) of getallen die de vraaggeneratoren in vwo-model.js niet geven. */
import { T, rij, bol, blok, teken, inGlas, GLAS, vangAnimatie, parenAnimatie, KNIKKERS, ATOOM, INKT, KLEUR } from '../hulpbouw.js';

vangAnimatie('zw-bal', 'Een zuur gooit een H⁺ naar een base. Daarna kan de base met H⁺ hem weer teruggooien.', [
  ['Het zuur HZ heeft een H⁺ in handen. De base B heeft de handen leeg.', 0], ['Het zuur gooit de H⁺ weg.', 1],
  ['De base vangt hem. Links staat nu Z⁻, met lege handen. Dat is de geconjugeerde base van HZ.', 2], ['HB⁺ kan de H⁺ ook teruggooien. Dan is HB⁺ het zuur en Z⁻ de base.', 1], ['Nu is alles weer zoals in het begin. HZ en Z⁻ verschillen maar één H⁺: samen zijn ze een koppel.', 0]
], { links: ['HZ', 'Z⁻'], rechts: ['B', 'HB⁺'] });

/* Een base pakt een H⁺ van water. De losse H verhuist; wat overblijft is OH⁻. */
const pakt = (kern, kleur, hs, p, extra = {}) => ({ n: bol(p ? 100 : 86, 82, 30, kleur, kern[p ? 1 : 0], { m: 15 }), ...rij(hs.length, i => ['a' + i, bol((p ? 100 : 86) + hs[i][0], 82 + hs[i][1], 13, 'wit', 'H', { m: 14 })]),
  o: bol(p ? 276 : 250, 82, 28, ATOOM.O, 'O'), hb: bol(p ? 309 : 283, 98, 13, 'wit', 'H', { m: 14 }), h: bol(p ? 143 : 210, p ? 82 : 90, 13, 'wit', 'H', { m: 14 }), ...extra });
const NH = [[-34, -22], [-34, 22], [4, -44]];
teken('zw-oh', 'Ammoniak pakt een H⁺ van een watermolecuul. Er blijft een hydroxide-ion over.', 184, [
  ['Links ammoniak, NH₃. Rechts water, H₂O. In geen van beide zit OH⁻.', pakt(['N', 'N'], ATOOM.N, NH, 0, { l: T(86, 156, 'NH₃'), r: T(256, 156, 'H₂O') })],
  ['De base pakt een H⁺ van het water. Het elektron van die H blijft bij het zuurstofatoom.', pakt(['N', 'N'], ATOOM.N, NH, 1, { l: T(100, 156, 'NH₄⁺'), r: T(286, 156, 'OH⁻') })],
  ['Wat van het water overblijft, is OH⁻. De OH⁻ komt dus uit het water en niet uit de base.', pakt(['N', 'N'], ATOOM.N, NH, 1, { l: T(100, 156, 'NH₄⁺'), r: T(286, 156, 'OH⁻ uit water') })]
]);
teken('zw-zout', 'Kaliumnitriet in water. Het kaliumion doet niets, het nitrietion pakt een H⁺ van water.', 206, [
  ['Los KNO₂ op in water. Je krijgt K⁺ en NO₂⁻. Bekijk ze één voor één.', pakt(['NO₂⁻', 'NO₂'], ATOOM.N, [], 0, { k: bol(86, 158, 20, 'grijs', 'K⁺', { m: 14 }), r: T(256, 150, 'H₂O') })],
  ['K⁺ is geen zuur en geen base. Dat ion doet niets.', pakt(['NO₂⁻', 'NO₂'], ATOOM.N, [], 0, { k: bol(40, 158, 20, 'grijs', 'K⁺', { m: 14 }), kt: T(130, 164, 'doet niets', 16), r: T(256, 150, 'H₂O') })],
  ['NO₂⁻ is een zwakke base. Een klein deel pakt een H⁺ van water. Er ontstaat OH⁻, dus de oplossing is basisch.', pakt(['NO₂⁻', 'NO₂'], ATOOM.N, [], 1, { k: bol(40, 158, 20, 'grijs', 'K⁺', { m: 14 }), kt: T(130, 164, 'doet niets', 16), l: T(110, 32, 'HNO₂', 16), r: T(280, 150, 'OH⁻: basisch') })]
]);
teken('zw-opstel', 'Salpeterigzuur geeft een H⁺ aan een hydroxide-ion. Er ontstaan een nitrietion en water.', 206, [
  ['Schrijf alle deeltjes op: HNO₂, K⁺, OH⁻ en H₂O.', { a: bol(56, 70, 30, ATOOM.N, 'NO₂', { m: 15 }), h: bol(98, 70, 15, 'wit', 'H', { m: 14 }), o: bol(200, 70, 26, ATOOM.O, 'OH⁻', { m: 15 }), k: bol(270, 70, 20, 'grijs', 'K⁺', { m: 14 }), w: bol(326, 70, 24, '#cfe4f7', 'H₂O', { m: 14 }), u: T(180, 180, 'alle deeltjes') }],
  ['HNO₂ is het sterkste zuur. OH⁻ is de sterkste base. K⁺ en H₂O doen niet mee.', { a: bol(56, 70, 30, ATOOM.N, 'NO₂', { m: 15 }), h: bol(98, 70, 15, 'wit', 'H', { m: 14 }), o: bol(200, 70, 26, ATOOM.O, 'OH⁻', { m: 15 }), k: bol(270, 134, 20, 'grijs', 'K⁺', { m: 14 }), w: bol(326, 134, 24, '#cfe4f7', 'H₂O', { m: 14 }), tz: T(66, 122, 'zuur', 16), tb: T(200, 122, 'base', 16), u: T(180, 180, 'kies zuur en base') }],
  ['Laat precies één H⁺ verhuizen. Je houdt NO₂⁻ over en er ontstaat H₂O.', { a: bol(56, 70, 30, ATOOM.N, 'NO₂⁻', { m: 15 }), h: bol(160, 70, 15, 'wit', 'H', { m: 14 }), o: bol(200, 70, 26, ATOOM.O, 'OH', { m: 15 }), k: bol(270, 134, 20, 'grijs', 'K⁺', { m: 14 }), w: bol(326, 134, 24, '#cfe4f7', 'H₂O', { m: 14 }), tw: T(184, 122, 'water', 16), u: T(180, 180, 'HNO₂ + OH⁻ → NO₂⁻ + H₂O') }]
]);

/* Touwtrekken om H⁺: twee zwakke basen trekken, de sterkste krijgt hem meestal. */
const trek = (x, a, b, u) => ({ touw: ['lijn', 62, 88, { dx: 236, dy: 0, d: 4, k: '#8a5a00' }], ...rij(a, i => ['a' + i, ['mens', 50 + 24 * i, 104, { k: 1 }]]), ...rij(b, i => ['b' + i, ['mens', 310 - 24 * i, 104, { k: 4 }]]), m: ['lijn', 180, 66, { dx: 0, dy: 44, d: 2, streep: 1 }], h: bol(x, 88, 17, 'wit', 'H⁺', { m: 14 }), la: T(74, 138, 'Z⁻'), lb: T(286, 138, 'B'), u: T(180, 172, u, 16) });
teken('zw-touw', 'Touwtrekken om een H⁺ tussen Z⁻ en B. De sterkste base trekt hem het vaakst naar zich toe.', 186, [
  ['Z⁻ en B zijn allebei een base. Ze trekken allebei aan de H⁺.', trek(180, 1, 1, 'wie krijgt de H⁺?')],
  ['Is B de sterkste base, dan zit de H⁺ meestal bij B. Er is dan veel Z⁻ en HB⁺: het evenwicht ligt rechts.', trek(236, 1, 3, 'evenwicht rechts')],
  ['Is Z⁻ de sterkste base, dan zit de H⁺ meestal bij Z⁻. Er is dan veel HZ en B: het evenwicht ligt links.', trek(124, 3, 1, 'evenwicht links')]
]);

/* Water: 55,5 M water en 1,0·10⁻⁷ M H₃O⁺, dus 1 op 555 miljoen. Op 8 miljard mensen zijn dat er ongeveer 15. */
const MENS = [[-46, -40], [-10, -62], [30, -48], [58, -18], [-66, -6], [-28, -14], [12, -20], [42, 12], [-50, 28], [-14, 18], [14, 44], [-30, 54], [48, 44], [68, 14], [4, 68]];
const aarde = () => `<circle r="84" fill="#cfe4f7" stroke="${INKT}" stroke-width="2.5"/><path d="M-60 -40Q-40 -66 -14 -58Q-8 -38 -26 -24Q-20 0 -34 26Q-48 20 -50 -4Q-66 -16 -60 -40ZM8 -50Q40 -64 62 -34Q66 -10 48 -4Q40 26 24 34Q8 14 14 -8Q0 -26 8 -50Z" fill="#b9d6a3" stroke="${INKT}" stroke-width="1.2"/>`;
teken('zw-aarde', 'De aarde met 8 miljard mensen. Ongeveer vijftien van hen zijn rood.', 220, [
  ['Stel: elke mens op aarde is één watermolecuul. Dat zijn er ruim 8 miljard.', { a: ['aarde', 110, 104, {}], t: T(280, 96, '8 miljard', 18), t2: T(280, 120, 'moleculen', 16) }],
  ['Dan zijn er maar ongeveer 15 een H₃O⁺-ion. In de hele wereld!', { a: ['aarde', 110, 104, {}], ...rij(15, i => ['m' + i, bol(110 + MENS[i][0], 104 + MENS[i][1], 5, '#e03c31')]), t: T(280, 96, 'ongeveer 15', 18), t2: T(280, 120, 'H₃O⁺-ionen', 16) }]
], { aarde });

/* pH + pOH = 14: veertien blokjes die je verdeelt. */
const veertien = (n, onder) => ({ ...rij(14, i => ['b' + i, blok(24 + 24 * i, 76, 21, 40, i < n ? 2 : 4)]), s: ['lijn', 12 + 24 * n, 42, { dx: 0, dy: 68, d: 4 }], l: T(12 + 12 * n, 34, 'pH ' + n), r: T(12 + 12 * (n + 14), 34, 'pOH ' + (14 - n)), u: T(180, 146, onder) });
teken('zw-veertien', 'Veertien blokjes, verdeeld over pH en pOH. Schuift de grens, dan blijft het totaal veertien.', 160, [
  ['Je hebt altijd 14 blokjes. In zuiver water krijgen pH en pOH er allebei 7.', veertien(7, '7 + 7 = 14: neutraal')],
  ['Komt er zuur bij, dan daalt de pH. De pOH krijgt de blokjes die vrijkomen.', veertien(4, '4 + 10 = 14: zuur')],
  ['Komt er base bij, dan gaat het andersom.', veertien(11, '11 + 3 = 14: basisch')]
]);

/* Sterk en zwak tegenover geconcentreerd en verdund. Een gesplitst molecuul: H⁺ en Z⁻ apart. */
const bak = (x, id, n, los, w = 140) => { const uit = {}; for (let i = 0; i < n; i++) { const px = x - w / 2 + w * (i % 3 + .5) / 3, py = 46 + 36 * Math.floor(i / 3), d = i < los ? 12 : 6; uit[id + 'z' + i] = bol(px - d + 2, py, 10, ATOOM.rest); uit[id + 'h' + i] = bol(px + d + 2, py + (i < los ? 6 : 0), 6, i < los ? '#e03c31' : 'wit'); } return uit; };
const bakken = (a, la, b, lb, ua, ub) => ({ ga: ['glas', 90, 160, { v: 134, w: 150 }], gb: ['glas', 270, 160, { v: 134, w: 150 }], ...bak(90, 'a', a, la), ...bak(270, 'b', b, lb), ta: T(90, 182, ua, 15), tb: T(270, 182, ub, 15) });
teken('zw-sterk', 'Twee glazen met zuur. In het ene is elk molecuul gesplitst, in het andere één van de negen.', 216, [
  ['Links 2 moleculen van een sterk zuur, rechts 9 van een zwak zuur. Een rood bolletje is een afgestaan H⁺.', { ...bakken(2, 0, 9, 0, 'sterk zuur', 'zwak zuur'), u: T(180, 208, 'voor de reactie', 16) }],
  ['Het sterke zuur splitst helemaal. Van het zwakke zuur splitst maar een klein deel. Hier is dat 1 op de 9; in het echt vaak nog veel minder.', { ...bakken(2, 2, 9, 1, '2 van de 2', '1 van de 9'), u: T(180, 208, 'sterk of zwak: welk deel splitst', 16) }],
  ['Links is weinig opgelost: verdund. Rechts is veel opgelost: geconcentreerd. Een sterk zuur kan dus verdund zijn.', { ...bakken(2, 2, 9, 1, 'sterk, verdund', 'zwak, geconcentreerd'), u: T(180, 208, 'verdund: hoeveel er in zit', 16) }]
], GLAS);

/* Kz en Kb op een wip. */
const wip = r => `<path d="M0 0L-20 44H20Z" fill="#c9ced8" stroke="${INKT}" stroke-width="2"/><g transform="rotate(${r.hoek.toFixed(1)})"><rect x="-130" y="-5" width="260" height="10" rx="4" fill="#8a5a00" stroke="${INKT}" stroke-width="1.5"/>${[[-90, 2, 'Kz'], [90, 4, 'Kb']].map(([x, k, t]) => `<rect x="${x - 38}" y="-39" width="76" height="34" rx="4" fill="${KLEUR[k]}" stroke="${INKT}" stroke-width="1.6"/><text x="${x}" y="-16" font-size="17" font-weight="700" text-anchor="middle" fill="${INKT}">${t}</text>`).join('')}</g>`;
const opWip = (h, a, b, u) => ({ w: ['wip', 180, 100, { hoek: h }], ta: T(80, 172, a, 16), tb: T(280, 172, b, 16), u: T(180, 200, u, 16) });
teken('zw-wip', 'Een wip met Kz en Kb. Gaat de ene omhoog, dan gaat de andere omlaag.', 210, [
  ['Kz en Kb van een koppel zitten samen op een wip. Hoog betekent groot. Hier zijn ze gelijk.', opWip(0, '1·10⁻⁷', '1·10⁻⁷', 'product: 1·10⁻¹⁴')],
  ['Een sterker zuur heeft een grotere Kz. De Kb van de geconjugeerde base wordt dan kleiner.', opWip(16, '1·10⁻³', '1·10⁻¹¹', 'product: 1·10⁻¹⁴')],
  ['Een heel zwak zuur heeft een kleine Kz. De geconjugeerde base is dan juist sterker.', opWip(-16, '1·10⁻¹⁰', '1·10⁻⁴', 'product: 1·10⁻¹⁴')]
], { wip });

/* Fosforzuur verliest H⁺ na H⁺. De min-lading houdt de rest steeds steviger vast. */
const HP = [[-62, -30], [62, -30], [0, 66]], fos = (n, t, u) => ({ ...rij(3, i => ['v' + i, i < n ? ['lijn', 0, 0, { dx: 0, dy: 0, d: .1 }] : ['lijn', 180, 84, { dx: HP[i][0], dy: HP[i][1], d: 3 + 2.5 * n }]]), p: bol(180, 84, 36, '#f4b98a', t, { m: 15 }), ...rij(3, i => ['h' + i, i < n ? bol(180 + (i === 1 ? 140 : -140), i === 2 ? 130 : 40, 16, 'wit', 'H⁺', { m: 14 }) : bol(180 + HP[i][0], 84 + HP[i][1], 16, 'wit', 'H', { m: 14 })]), u: T(180, 198, u, 16) });
teken('zw-trap', 'Fosforzuur staat één voor één drie H⁺-ionen af. De binding met de overgebleven H wordt steeds dikker getekend.', 210, [
  ['H₃PO₄ heeft drie H’s die het kan afstaan. De eerste gaat nog redelijk makkelijk.', fos(0, 'PO₄', 'H₃PO₄ · Kz = 6,9·10⁻³')],
  ['Nu heeft het deeltje lading 1−. Die min trekt aan de H⁺’s die er nog zitten. De tweede gaat veel lastiger.', fos(1, 'PO₄', 'H₂PO₄⁻ · Kz = 6,2·10⁻⁸')],
  ['Met lading 2− zit de laatste H⁺ nog steviger vast.', fos(2, 'PO₄', 'HPO₄²⁻ · Kz = 4,8·10⁻¹³')],
  ['Alle drie zijn weg. PO₄³⁻ kan niets meer afstaan: het is alleen nog een base.', fos(3, 'PO₄³⁻', 'PO₄³⁻ · geen zuur meer')]
]);

parenAnimatie('zw-paren', 'Zes H₃O⁺-ionen en één OH⁻-ion. Er blijven vijf H₃O⁺-ionen over.', 6, [
  ['Elk bolletje is 2 mmol. Er is 12 mmol H₃O⁺.', 0, '12 mmol H₃O⁺'], ['Er komt 2 mmol OH⁻ bij. Die reageert met 2 mmol H₃O⁺.', 1, '12 − 2 = 10 mmol H₃O⁺ over'],
  ['Pas nu deel je door het volume. Neem het totaal: 40 + 10 = 50 mL.', 1, '10 mmol : 50 mL = 0,20 M']
], 'H₃O⁺');

teken('zw-knikkers', 'Vijfhonderd knikkers. Eén ervan is van kleur veranderd.', 296, [
  ['Neem 500 knikkers. Dat zijn 500 moleculen HZ.', { k: ['knikkers', 24, 16, { n: 500, per: 25, stap: 13, weg: 0 }], u: T(180, 288, '500 moleculen HZ', 16) }],
  ['Eén ervan staat zijn H⁺ af. Er zijn er nog 499. Dat verschil merk je niet: 499 is bijna 500.', { k: ['knikkers', 24, 16, { n: 500, per: 25, stap: 13, weg: 1 }], u: T(180, 288, 'c − x ≈ c', 16) }]
], KNIKKERS);
teken('zw-honderd', 'Honderd knikkers. Er veranderen er zevenentwintig van kleur.', 200, [
  ['Neem nu 100 moleculen HZ in een sterk verdunde oplossing.', { k: ['knikkers', 28, 18, { n: 100, per: 20, stap: 16, weg: 0 }], u: T(180, 126, '100 moleculen HZ', 16), v: T(180, 156, 'c = 1,0·10⁻³ M', 16) }],
  ['Er splitsen er 27. Er blijven er maar 73 over. Doen alsof het er nog 100 zijn, kan nu niet.', { k: ['knikkers', 28, 18, { n: 100, per: 20, stap: 16, weg: 27 }], u: T(180, 126, 'c − x is echt kleiner dan c', 16), v: T(180, 156, '1,00·10⁻³ − 0,27·10⁻³ = 0,73·10⁻³ M', 16) }]
], KNIKKERS);

const half = (n, u) => ({ ...rij(10, i => ['z' + i, bol(52 + 64 * (i % 5), 48 + 62 * Math.floor(i / 5), 23, (i % 5) * 2 + Math.floor(i / 5) < n ? ATOOM.rest : ATOOM.Cl, (i % 5) * 2 + Math.floor(i / 5) < n ? 'Z⁻' : 'HZ', { m: 15 })]), u: T(180, 168, u) });
teken('zw-half', 'Tien deeltjes HZ veranderen stuk voor stuk in Z⁻. Halverwege zijn er vijf van elk.', 184, [
  ['Je begint met 10 deeltjes HZ (groen). Voor het equivalentiepunt heb je dus 10 OH⁻ nodig.', half(0, '10 HZ en 0 Z⁻')], ['Na 2 OH⁻ zijn er 2 HZ omgezet in Z⁻ (paars).', half(2, '8 HZ en 2 Z⁻')],
  ['Na 5 OH⁻ ben je halverwege. Er is precies evenveel HZ als Z⁻. De breuk [Z⁻] : [HZ] is 1.', half(5, '5 HZ en 5 Z⁻')], ['Pas na 10 OH⁻ is alles omgezet: het equivalentiepunt.', half(10, '0 HZ en 10 Z⁻')]
]);

const tabel = (k, r) => `<div class="tabelvak"><table><thead><tr>${k.map(x => `<th scope="col">${x}</th>`).join('')}</tr></thead><tbody>${r.map(x => `<tr>${x.map(y => `<td>${y}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
export const HULP = {
  'zw-wat': {
    snap: `<p>Een zuur-basereactie is <b>gooien en vangen</b>. De bal is een H⁺-ion. Het zuur gooit, de base vangt.</p><div data-uh-anim="zw-bal"></div>
<p>Zoek je de geconjugeerde base, haal dan één H⁺ weg. De formule verliest een H en de lading wordt één lager.</p>`
  },
  'zw-zuurwater': { geen: 'gooien en vangen bij de vorige stap, met water als vanger' },
  'zw-basewater': {
    snap: `<p>In NH₃ zit geen OH. Toch ontstaat er OH⁻. Waar komt dat vandaan? Uit het <b>water</b>.</p><div data-uh-anim="zw-oh"></div>
<p>Bij NaOH is het anders. Daar zit de OH⁻ al in het zout en komt hij los bij het oplossen.</p>`
  },
  'zw-water': {
    snap: `<p>Het product van [H₃O⁺] en [OH⁻] is altijd 1,0·10⁻¹⁴ bij 298 K. Wordt de ene concentratie 100 keer zo groot, dan wordt de andere <b>100 keer zo klein</b>.</p>
${tabel(['', '[H₃O⁺]', '[OH⁻]'], [['zuiver water', '1,0·10⁻⁷', '1,0·10⁻⁷'], ['zuur erbij', '1,0·10⁻⁵', '1,0·10⁻⁹'], ['base erbij', '1,0·10⁻⁹', '1,0·10⁻⁵']])}
<p>Ook in een zure oplossing zit dus nog een heel klein beetje OH⁻.</p>`,
    meer: `<p>Hoe klein is dat deel dat reageert? In 1 liter water zit 55,5 mol water en maar 1,0·10⁻⁷ mol H₃O⁺. Dat is <b>1 op de 555 miljoen</b> moleculen.</p><div data-uh-anim="zw-aarde"></div>`
  },
  'zw-ph': {
    snap: `<p>pH en pOH verdelen samen altijd <b>14</b>. Weet je de ene, dan weet je de andere.</p><div data-uh-anim="zw-veertien"></div>
<p>De rest is een kwestie van de goede weg kiezen. Weet je [OH⁻], reken dan eerst pOH uit en dan pas pH.</p>`
  },
  'zw-afronden': {
    snap: `<p>Waarom telt het cijfer vóór de komma niet mee? Dat cijfer hangt alleen af van de <b>macht van tien</b>. Kijk maar:</p>
${tabel(['[H₃O⁺]', 'pH'], [['6,0·10⁻³', '2,22'], ['6,0·10⁻⁵', '4,22'], ['6,0·10⁻⁸', '7,22']])}
<p>De 6,0 vind je steeds terug in de decimalen: ,22. Twee significante cijfers horen dus bij twee decimalen.</p>`,
    voorkennis: [{ naar: '../chemisch-rekenlab/vwo.html?niveau=havo', tekst: 'Chemisch rekenen', waarom: 'Daar staat hoe je significante cijfers telt.' }]
  },
  'zw-sterkzwak': {
    snap: `<p>Sterk is niet hetzelfde als geconcentreerd. <b>Sterk of zwak</b> gaat over welk deel van de moleculen splitst. <b>Geconcentreerd of verdund</b> gaat over hoeveel er is opgelost.</p><div data-uh-anim="zw-sterk"></div>`
  },
  'zw-kz': {
    snap: `<p>In de breuk van Kz staan de <b>ionen boven</b> en het hele zuur onder. Splitst er veel, dan is de bovenkant groot en is Kz groot. Bij een koppel horen Kz en Kb bij elkaar:</p><div data-uh-anim="zw-wip"></div>
<p>Een voorbeeld: heeft HZ een Kz van 2,0·10⁻³, dan is Kb van Z⁻ gelijk aan 1,0·10⁻¹⁴ : 2,0·10⁻³ = 5,0·10⁻¹².</p>`,
    meer: `<p>Waarom is Kz × Kb precies Kw? Schrijf de twee breuken op en streep weg.</p>
<ol><li>Kz = [H₃O⁺][Z⁻] : [HZ]</li><li>Kb = [HZ][OH⁻] : [Z⁻]</li><li>Vermenigvuldig ze. [Z⁻] en [HZ] staan allebei één keer boven en één keer onder. Die vallen weg.</li><li>Er blijft over: [H₃O⁺] × [OH⁻] = Kw</li></ol>`
  },
  'zw-zouten': {
    snap: `<p>Haal het zout uit elkaar en bekijk <b>elk ion apart</b>. Een voorbeeld: is een oplossing van kaliumnitriet, KNO₂, zuur of basisch?</p><div data-uh-anim="zw-zout"></div>
<p>Ionen van een sterk zuur (zoals Cl⁻ en NO₃⁻) en van een sterke base (zoals Na⁺ en K⁺) reageren niet met water.</p>`
  },
  'zw-meerwaardig': {
    snap: `<p>Een meerwaardig zuur geeft zijn H⁺-ionen niet tegelijk weg. Elke volgende gaat <b>moeilijker</b>.</p><div data-uh-anim="zw-trap"></div>
<p>De deeltjes in het midden, H₂PO₄⁻ en HPO₄²⁻, kunnen een H⁺ afstaan én opnemen. Dat zijn de amfolyten.</p>`
  },
  'zw-opstellen': {
    snap: `<p>Een ander voorbeeld: een oplossing van salpeterigzuur (HNO₂, een zwak zuur) en kaliloog.</p><div data-uh-anim="zw-opstel"></div>
<p>OH⁻ is een sterke base, dus de reactie is aflopend. Controleer ook de lading: links 1− en rechts 1−.</p>`,
    voorkennis: [{ stap: 'zw-sterkzwak', tekst: 'Sterk en zwak', waarom: 'Daar zie je wat sterk en zwak betekent.' }]
  },
  'zw-evenwicht': {
    snap: `<p>Bij HZ + B ⇄ Z⁻ + HB⁺ willen <b>twee basen</b> dezelfde H⁺ hebben: Z⁻ en B. Het is een soort touwtrekken.</p><div data-uh-anim="zw-touw"></div>
<p>Geen van beide wint helemaal. Daarom is het een evenwicht en geen aflopende reactie. Hoe sterker een zuur, hoe zwakker zijn geconjugeerde base. Vergelijk dus de Kz van HZ met de Kz van HB⁺: de grootste raakt zijn H⁺ het makkelijkst kwijt.</p>`,
    voorkennis: [{ stap: 'zw-kz', tekst: 'Zuurconstante en baseconstante', waarom: 'Daar zie je hoe Kz en Kb bij elkaar horen.' }]
  },
  'zw-aflopend': {
    snap: `<p>Reken eerst in <b>mol</b> en deel pas op het eind door het volume. Een voorbeeld: 40 mL 0,30 M zoutzuur met 10 mL 0,20 M natronloog.</p><div data-uh-anim="zw-paren"></div>
<p>[H₃O⁺] = 0,20 M, dus pH = −log 0,20 = 0,70. Tel dus nooit concentraties van elkaar af: het volume is veranderd.</p>`
  },
  'zw-titreren': { geen: 'de labs Titreren en Buffers leggen dit stap voor stap uit' },
  'zw-zwakph': {
    snap: `<p>Waarom mag je c − x vervangen door <b>c</b>? Omdat x heel klein is. Een voorbeeld met een verzonnen zuur: c = 0,50 M en Kz = 2,0·10⁻⁶.</p>
<ol><li>x = √(2,0·10⁻⁶ × 0,50) = 1,0·10⁻³ M</li><li>Dat is 1 op de 500 moleculen.</li></ol><div data-uh-anim="zw-knikkers"></div>
<p>De pH is −log(1,0·10⁻³) = 3,00.</p>`
  },
  'zw-zwakbase': { geen: 'dezelfde methode als bij een zwak zuur, met Kb en [OH⁻]' },
  'zw-exact': {
    snap: `<p>Wanneer gaat de benadering mis? Neem een verzonnen zuur met c = 1,0·10⁻³ M en Kz = 1,0·10⁻⁴.</p>
<ol><li>Benaderd: x = √(1,0·10⁻⁴ × 1,0·10⁻³) = 3,2·10⁻⁴ M, pH 3,50</li><li>Exact: x = 2,7·10⁻⁴ M, pH 3,57</li></ol><div data-uh-anim="zw-honderd"></div>
<p>Hier splitst 27%. Dat is veel meer dan 5%, dus je moet exact rekenen.</p>`
  },
  'zw-half': {
    snap: `<p>Waarom is de pH halverwege gelijk aan pKz? Tel de deeltjes.</p><div data-uh-anim="zw-half"></div>
<p>Vul de breuk in: Kz = [H₃O⁺] × [Z⁻] : [HZ] = [H₃O⁺] × 1. Dus [H₃O⁺] = Kz en pH = pKz.</p>`
  },
  vervolg: [
    { naar: '../buffers/index.html', tekst: 'Buffers', waarom: 'Daar zie je hoe een zwak zuur en zijn base samen de pH vasthouden.' },
    { naar: '../titreerlab.html', tekst: 'Titreren', waarom: 'Daar voer je zelf een titratie uit.' }
  ]
};
