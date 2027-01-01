/* Hulpteksten bij Uitleg van Kracht, beweging en energie (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in app.js.
   Spaarzaam: alleen bij een echt struikelpunt. De rekenvoorbeelden gebruiken getallen die niet in Oefenen voorkomen. */
import './hulpbeelden.js';
import { maak, zet, INKT, VAK, BLAUW, GRIJS, WIT, BRUIN, f, nl, klok, letter } from '../hulpbeeld.js';
const ROOD = '#c2410c', HOUT = '#e4c79a';

/* Een winkelwagen van 40 kg met 20 N wrijving. Eerst duw je 30 N, dan 20 N, dan niet. De snelheid en de afstand volgen uit F = m · a. */
export const WAGEN = { m: 40, w: 20, duw: [30, 20, 0], v0: 1, duur: 16.5 };
const GRENS = [WAGEN.duur / 4, WAGEN.duur * 3 / 4];
export function rijd(s) {   // snelheid (m/s) en afstand (m) na s seconden
  let v = WAGEN.v0, x = 0, t = 0;
  for (const [i, eind] of [GRENS[0], GRENS[1], WAGEN.duur].entries()) {
    const a = (WAGEN.duw[i] - WAGEN.w) / WAGEN.m, dt = Math.max(0, Math.min(s, eind) - t), stop = a < 0 ? Math.min(dt, v / -a) : dt;
    x += v * stop + a * stop * stop / 2; v = Math.max(0, v + a * stop); t = eind; if (s <= eind) break;
  }
  return { v, x };
}
const vloer = () => { const o = (rijd(klok.s).x * 50) % 50; return `<path d="M20 0H340" stroke="${INKT}" stroke-width="3"/><path d="${Array.from({ length: 8 }, (_, i) => { const x = 20 + i * 50 - o; return x >= 14 && x <= 336 ? `M${f(x)} 2l-7 10` : ''; }).join('')}" stroke="${INKT}" stroke-width="2"/>`; };
const wagen = () => `<path d="M-60 -78H-46L-34 -30H34L44 -66H-42M-34 -30L-28 -16H32" fill="none" stroke="${INKT}" stroke-width="3" stroke-linejoin="round"/><path d="M-41 -62H42L34 -32H-34Z" fill="${BLAUW}" stroke="${INKT}" stroke-width="2"/><circle cx="-22" cy="-8" r="8" fill="${INKT}"/><circle cx="26" cy="-8" r="8" fill="${INKT}"/>`;
const snel = () => letter(0, 0, `snelheid: ${nl(rijd(klok.s).v, 1)} m/s`, 17);
/* Elke pijl begint waar de kracht aangrijpt, 2 px = 1 N. De wrijving werkt bij de wielen, tegen de beweging in. Staat de wagen stil, dan is ze weg. */
const wrijving = () => rijd(klok.s).v > 0 ? `<path data-wrijving d="M0 0H${-2 * WAGEN.w}m9 -6l-9 6l9 6" fill="none" stroke="${BRUIN}" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>${letter(4, 31, `wrijving ${WAGEN.w} N`, 14, INKT, 'end')}` : '';
const rit = i => ({ v: ['vloer', 0, 146, {}], w: ['wagen', 180, 146, {}], s: ['snel', 180, 30, {}], fw: ['wrijving', 151, 142, {}],
  ...(WAGEN.duw[i] ? { fd: ['pijl', 122, 70, { dx: WAGEN.duw[i] * 2, dy: 0, k: ROOD }], td: ['tekst', 122, 56, { t: `duw ${WAGEN.duw[i]} N`, m: 14, a: 'start' }] } : {}) });
const ritten = [0, 1, 2].map(rit);
export const KAR = zet('kb-kar', maak({ naam: 'Een winkelwagen. Duw je harder dan de wrijving, dan gaat hij sneller. Duw je even hard, dan blijft de snelheid gelijk. Laat je los, dan gaat hij langzamer.', hoog: 180, duur: WAGEN.duur * 1000, soorten: { vloer, wagen, snel, wrijving }, scenes: [
  { tekst: 'Je duwt met 30 N, de wrijving is 20 N. Er blijft 10 N over: de wagen gaat steeds sneller.', items: ritten[0] },
  { tekst: 'Nu duw je met 20 N. De nettokracht is 0 N. De wagen stopt niet, maar houdt dezelfde snelheid.', items: ritten[1] },
  { tekst: 'Je laat los. Alleen de wrijving werkt nog. De wagen gaat steeds langzamer, tot hij stilstaat. Dan is ook de wrijving weg.', items: ritten[2] }
] }));

/* Het tafelkleed. */
const bord = () => `<ellipse cy="-5" rx="34" ry="5" fill="${WIT}" stroke="${INKT}" stroke-width="2"/>`, glas = () => `<path d="M-11 -38H11L8 0H-8Z" fill="${BLAUW}" stroke="${INKT}" stroke-width="2"/>`;
const kleed = () => `<path d="M-116 0H116V34q-6 8 -12 0V7H-116Z" fill="${VAK}" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/>`;
const dek = dx => ({ t: ['blok', 150, 122, { b: 230, h: 14, k: HOUT, rond: 0 }], p1: ['blok', 56, 158, { b: 12, h: 58, k: HOUT, rond: 0 }], p2: ['blok', 244, 158, { b: 12, h: 58, k: HOUT, rond: 0 }], k: ['kleed', 150 + dx, 109, {}], b: ['bord', 112, 108, {}], g: ['glas', 186, 108, {}] });
export const KLEED = zet('kb-kleed', maak({ naam: 'Een tafel met een kleed, een bord en een glas. Het kleed wordt snel weggetrokken. Het bord en het glas blijven bijna op hun plek.', hoog: 196, soorten: { bord, glas, kleed }, scenes: [
  { tekst: 'Er staan een bord en een glas op een tafelkleed.', items: dek(0) },
  { tekst: 'Trek het kleed in één ruk weg.', items: { ...dek(90), p: ['pijl', 300, 96, { dx: 40, dy: 0, k: ROOD }] } },
  { tekst: 'Het bord en het glas staan er nog. De ruk duurde zo kort dat ze bijna geen snelheid kregen.', items: (({ k, ...r }) => r)(dek(0)) }
] }));

/* Een reep van 100 g optillen: 1 N × 1 m = 1 J. 100 px = 1 m. */
const reep = () => `<rect x="-34" y="-16" width="68" height="16" rx="2" fill="#8a5a3a" stroke="${INKT}" stroke-width="2"/><path d="M-17 -16V0M0 -16V0M17 -16V0" stroke="${INKT}" stroke-width="1.3"/>`;
const til = (h, n, t) => ({ gr: ['lijn', 40, 176, { dx: 280, dy: 0, d: 3 }], m: ['lijn', 84, 176, { dx: 0, dy: -100, d: 2, k: '#5b667a' }], m0: ['lijn', 78, 76, { dx: 12, dy: 0, d: 2, k: '#5b667a' }], tm: ['tekst', 74, 132, { t: '1 m', a: 'end' }], r1: ['reep', 160, 176 - h, {}], ...(n > 1 ? { r2: ['reep', 160, 160 - h, {}] } : {}), ...(t ? { ['t' + n]: ['tekst', 274, 120, { t, m: 18 }] } : {}) });
export const REEP = zet('kb-reep', maak({ naam: 'Een reep chocola van 100 gram wordt 1 meter opgetild. Dat kost 1 joule. Twee repen kosten 2 joule.', hoog: 196, soorten: { reep }, scenes: [
  { tekst: 'Een reep chocola van 100 g ligt op de grond. Je tilt hem op met ongeveer 1 N.', items: til(0, 1) },
  { tekst: 'Je tilt hem 1 m omhoog. De arbeid is 1 N × 1 m = 1 J.', items: til(100, 1, '1 J') },
  { tekst: 'Til je twee repen 1 m op, dan is het 2 N × 1 m = 2 J.', items: til(100, 2, '2 J') }
] }));

/* Twee glazen met samen 200 J. */
export const TOTAAL = 200;
const beker = r => `<path d="M-38 -110V0H38V-110" fill="none" stroke="${INKT}" stroke-width="3"/><rect x="-36" y="${f(-r.v / 2)}" width="72" height="${f(r.v / 2)}" fill="${r.k}"/><text y="-118" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}" data-j="${Math.round(r.v)}">${Math.round(r.v)} J</text>`;
const giet = (h, t) => ({ lijn: ['lijn', 26, 176, { dx: 64, dy: 0, d: 3 }], bal: ['bol', 58, 166 - h * 120, { r: 10, k: BLAUW }], z: ['beker', 160, 166, { v: TOTAAL * h, k: VAK }], b: ['beker', 280, 166, { v: TOTAAL * (1 - h), k: BLAUW }], tz: ['tekst', 160, 190, { t: 'zwaarte-energie', m: 14 }], tb: ['tekst', 280, 190, { t: 'bewegingsenergie', m: 14 }] });
export const BEKERS = zet('kb-bekers', maak({ naam: 'Een bal valt. Twee glazen tonen de energie: het ene loopt leeg en het andere vol. Samen blijft het 200 joule.', hoog: 200, soorten: { beker }, scenes: [
  { tekst: 'De bal hangt stil op het hoogste punt. Alle energie zit in het linker glas: 200 J.', items: giet(1) },
  { tekst: 'Halverwege is de helft overgegoten. 100 J en 100 J is samen nog steeds 200 J.', items: giet(.5) },
  { tekst: 'Vlak boven de grond is het linker glas leeg. Alles is bewegingsenergie geworden.', items: giet(0) }
] }));

/* Twee bootjes duwen zich af. Even zwaar, dus even ver. */
const boot = r => `<path d="M-52 0H52L38 22H-38Z" fill="${r.k}" stroke="${INKT}" stroke-width="2" stroke-linejoin="round"/>`;
const varen = d => ({ wa: ['lijn', 10, 150, { dx: 340, dy: 0, d: 4, k: '#5b93c7' }], a: ['boot', 122 - d, 128, { k: VAK }], b: ['boot', 238 + d, 128, { k: BLAUW }], ma: ['mens', 134 - d, 128, { k: VAK }], mb: ['mens', 226 + d, 128, { k: BLAUW }], ta: ['tekst', 122 - d, 178, { t: 'A', m: 17 }], tb: ['tekst', 238 + d, 178, { t: 'B', m: 17 }] });
/* Elke pijl begint op de persoon waarop de kracht werkt, en vaart mee terwijl hij vervaagt. */
const duwen = (d, o) => ({ pa: ['pijl', 128 - d, 117, { dx: -60, dy: 0, k: ROOD, o }], pb: ['pijl', 232 + d, 117, { dx: 60, dy: 0, k: ROOD, o }], la: ['tekst', 96 - d, 102, { t: 'op A', o }], lb: ['tekst', 264 + d, 102, { t: 'op B', o }] });
export const BOOTJES = zet('kb-bootjes', maak({ naam: 'Twee mensen in twee bootjes. A duwt tegen B. Er zijn twee even lange pijlen. Beide bootjes varen weg.', hoog: 190, soorten: { boot }, scenes: [
  { tekst: 'A en B zitten elk in een bootje. Ze zijn even zwaar.', items: varen(0) },
  { tekst: 'Alleen A duwt. Op B werkt een kracht naar rechts. Op A werkt een even grote kracht naar links.', items: { ...varen(0), ...duwen(0, 1) } },
  { tekst: 'Beide bootjes varen weg. Eén kracht voor elk bootje: ze heffen elkaar dus niet op.', items: { ...varen(50), ...duwen(50, 0) } }
] }));

export const HULP = {
  voortstuwen: { geen: 'benoemt de krachten; het beeld laat de pijlen zien' },
  luchtwrijving: { geen: 'één duidelijk idee met drie voorbeelden' },
  rolwrijving: { geen: 'het beeld laat het verschil met zachte banden zien' },
  nettokracht: { snap: `<p>Nettokracht 0 N betekent <b>niet</b> dat iets stilstaat. Het betekent: de snelheid <b>verandert niet</b>. Kijk maar naar een winkelwagen.</p><div data-uh-anim="kb-kar"></div><p>Je moet wel blijven duwen, maar alleen om de wrijving op te heffen.</p>` },
  traagheid: { meer: `<p>Met traagheid kun je een <b>truc</b> doen. Oefen eerst met een plastic bord en beker.</p><div data-uh-anim="kb-kleed"></div><p>Trek je langzaam, dan gaan het bord en het glas gewoon met het kleed mee. De wrijving heeft dan genoeg tijd om ze op gang te brengen.</p>` },
  fma: {
    snap: `<p>Wat betekent een versnelling van 2 m/s²? Elke seconde komt er 2 m/s <b>bij</b>. Stel: op 300 kg werkt een nettokracht van 600 N. Dan is a = 600 : 300 = 2 m/s².</p><div class="tabelvak"><table><thead><tr><th>tijd</th><th>snelheid</th></tr></thead><tbody><tr><td>0 s</td><td>0 m/s</td></tr><tr><td>1 s</td><td>2 m/s</td></tr><tr><td>2 s</td><td>4 m/s</td></tr><tr><td>3 s</td><td>6 m/s</td></tr></tbody></table></div>
<div data-uh-anim="kb-erbij"></div>`,
    voorkennis: [{ naar: '../bewegingslab/index.html', tekst: 'Bewegingsdiagrammen', waarom: 'Daar zie je versnellen in een grafiek.' }]
  },
  richting: { geen: 'het beeld laat de drie duwen na elkaar zien' },
  arbeid: { snap: `<p>Hoeveel is 1 joule eigenlijk? Heel weinig. Til maar eens een <b>reep chocola</b> op.</p><div data-uh-anim="kb-reep"></div><p>Daarom krijg je bij hijsen en duwen al snel duizenden joules. Dat is meestal geen rekenfout.</p>` },
  energie: { snap: `<p>Bij ½ · m · v² gaat het vaak mis met het kwadraat. Alleen de <b>snelheid</b> doe je in het kwadraat. Doe dat als eerste. Stel: 2 kg en 3 m/s.</p><ol><li>3² = 3 × 3 = 9</li><li>9 × 2 = 18</li><li>De helft van 18 is 9 J.</li></ol>
<div data-uh-anim="kb-kwadraat"></div>` },
  behoud: { snap: `<p>De energie raakt niet op. Hij gaat van de ene soort naar de andere, alsof je water <b>overgiet</b>.</p><div data-uh-anim="kb-bekers"></div><p>Daarom mag je het hoogste en het laagste punt aan elkaar gelijkstellen.</p>` },
  'vrije-val': { snap: `<p>De versnelling wordt kleiner. Gaat het voorwerp dan <b>langzamer</b>? Nee. Er komt elke seconde nog snelheid bij, alleen steeds minder. Bijvoorbeeld:</p><div class="tabelvak"><table><thead><tr><th>tijd</th><th>snelheid</th><th>erbij</th></tr></thead><tbody><tr><td>1 s</td><td>9 m/s</td><td>9 m/s</td></tr><tr><td>2 s</td><td>15 m/s</td><td>6 m/s</td></tr><tr><td>3 s</td><td>18 m/s</td><td>3 m/s</td></tr><tr><td>4 s</td><td>19 m/s</td><td>1 m/s</td></tr></tbody></table></div><p>De getallen zijn verzonnen om het patroon te laten zien.</p>
<div data-uh-anim="kb-steedsminder"></div>` },
  newton3: { snap: `<p>Zijn de krachten even groot, waarom beweegt er dan iets? Omdat ze op <b>twee verschillende</b> dingen werken.</p><div data-uh-anim="kb-bootjes"></div><p>Kijk dus steeds naar één bootje. Daar werkt maar één van de twee krachten op.</p>` },
  gewicht: { snap: `<p>Word je in een lift echt zwaarder? Nee, je <b>massa</b> blijft gelijk. De vloer moet alleen harder duwen om jou mee omhoog te krijgen.</p><div data-uh-anim="kb-lift"></div><p>Teken altijd eerst de twee krachten. Kijk dan welke kant de versnelling op wijst: die kracht is de <b>grootste</b>.</p>`,
    voorkennis: [{ naar: '../krachten/krachten-samenstellen.html', tekst: 'Krachten samenstellen', waarom: 'Daar bepaal je de nettokracht van twee krachten.' }] },
  vervolg: [
    { naar: '../verkeerslab.html', tekst: 'Remweg en veiligheid', waarom: 'Daar gebruik je kracht en energie bij remmen en botsen.' },
    { naar: '../energielab/index.html', tekst: 'Energie en vermogen', waarom: 'Daar reken je met energie en vermogen van apparaten.' },
    { naar: '../arbeid-en-energie/index.html', tekst: 'Arbeid en energie', waarom: 'Voor havo en vwo: daar reken je met schuine krachten, veren en wrijving.' },
    { naar: '../../hoger-onderwijs/bewegingsvergelijkingen/index.html', tekst: 'Bewegingsvergelijkingen', waarom: 'Hoger onderwijs: krachten die tijdens de beweging veranderen.' }
  ]
};
