/* Hulpteksten bij Uitleg van Bewegingsdiagrammen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in app.js.
   Spaarzaam: alleen bij een echt struikelpunt. De getallen komen niet in Oefenen voor. Stap 'eenparig' heeft een controlevraag:
   de hulp daar geeft het antwoord niet en gebruikt een grafiek van iets anders. */
import './hulpbeelden.js';
import '../raaklijn-en-oppervlakte/hulpbeelden.js';   // ro-heuvel en ro-tegels
import { maak, zet, INKT, VAK, BLAUW, GRIJS, f, letter, getal } from '../hulpbeeld.js';

/* Hamer en veer: op aarde remt de lucht de veer, op de maan is er geen lucht. Hoogte in meter, tijd in seconden. */
export const G_AARDE = 9.8, G_MAAN = 1.6, HOOG = 1.5, V_VEER = 1;
export const vrij = (g, t) => Math.min(HOOG, g * t * t / 2);
export const metLucht = t => Math.min(HOOG, V_VEER ** 2 / G_AARDE * Math.log(Math.cosh(G_AARDE * t / V_VEER)));
export const VALTIJD = { aarde: Math.sqrt(2 * HOOG / G_AARDE), maan: Math.sqrt(2 * HOOG / G_MAAN) };
const Y0 = 52, PX = 84, plek = s => Y0 + s * PX;
const val = r => { const h = plek(vrij(r.g, r.t)), v = plek(r.lucht ? metLucht(r.t) : vrij(r.g, r.t));
  return `<rect x="-160" y="4" width="320" height="208" rx="10" fill="${r.lucht ? '#e6f1fb' : GRIJS}" stroke="${INKT}" stroke-width="1.5"/><path d="M-160 ${plek(HOOG) + 14}H160" stroke="${INKT}" stroke-width="3"/><g data-ding="hamer" transform="translate(-60 ${f(h)})"><rect x="-4" y="-36" width="8" height="40" rx="3" fill="${VAK}" stroke="${INKT}" stroke-width="1.6"/><rect x="-18" y="-2" width="36" height="16" rx="3" fill="#8b97ab" stroke="${INKT}" stroke-width="1.6"/></g><g data-ding="veer" transform="translate(60 ${f(v)})"><path d="M-22 8Q-8 -20 24 -16Q14 8 -22 8Z" fill="${BLAUW}" stroke="${INKT}" stroke-width="1.6"/><path d="M-30 13L18 -12" stroke="${INKT}" stroke-width="1.6"/></g>`; };
const namen = w => ({ n: ['tekst', 180, 207, { t: w, m: 15 }], h: ['tekst', 120, 232, { t: 'hamer' }], v: ['tekst', 240, 232, { t: 'veer' }] });
const aarde = t => ({ a: ['val', 180, 0, { g: G_AARDE, t, lucht: 1 }], ...namen('op aarde') }), maan = t => ({ b: ['val', 180, 0, { g: G_MAAN, t, lucht: 0 }], ...namen('op de maan') });
export const VEER = zet('be-veer', maak({ naam: 'Een hamer en een veer vallen. Op aarde is de hamer eerder beneden, op de maan komen ze tegelijk neer.', hoog: 242, soorten: { val }, scenes: [
  { tekst: 'Op aarde laat je een hamer en een veer tegelijk los.', items: aarde(0) },
  { tekst: 'De hamer ligt al op de grond. De veer zweeft nog: de lucht remt hem sterk af.', items: aarde(VALTIJD.aarde) },
  { tekst: 'Nu op de maan. Daar is geen lucht.', items: maan(0) },
  { tekst: 'Ze vallen even snel. Het gaat wel langzamer dan op aarde, want de maan trekt minder hard.', items: maan(VALTIJD.maan * .7) },
  { tekst: 'Ze landen precies tegelijk. Alleen de lucht maakte het verschil, niet het gewicht.', items: maan(VALTIJD.maan) }
] }));

/* Remweg: twee auto's remmen even hard. De ene rijdt twee keer zo snel. */
export const REM = { a: 7, v: [7, 14] };
export const remweg = v => v * v / (2 * REM.a), plaats = (v, t) => { const T = v / REM.a, u = Math.min(t, T); return v * u - REM.a * u * u / 2; };
const X0 = 50, M = 19;
const auto = r => `<path data-weg="${f(plaats(r.v, r.t))}" d="M0 11H${f(plaats(r.v, r.t) * M)}" stroke="${r.k}" stroke-width="7"/><g transform="translate(${f(plaats(r.v, r.t) * M)} 0)"><path d="M-42 5V-9H-33L-26 -20H-10L-2 -9H0V5Z" fill="${r.k}" stroke="${INKT}" stroke-width="1.8" stroke-linejoin="round"/><circle cx="-33" cy="6" r="5" fill="${INKT}"/><circle cx="-10" cy="6" r="5" fill="${INKT}"/></g>`;
const rem = t => ({ s: ['lijn', X0, 26, { dx: 0, dy: 150, d: 2, streep: 1 }], a: ['auto', X0, 78, { v: 7, t, k: BLAUW }], b: ['auto', X0, 142, { v: 14, t, k: VAK }], na: ['tekst', X0 + 8, 46, { t: '25 km/h', a: 'start' }], nb: ['tekst', X0 + 8, 112, { t: '50 km/h', a: 'start' }], ma: ['getal', 350, 46, { v: plaats(7, t), d: 1, na: ' m', a: 'end' }], mb: ['getal', 350, 112, { v: plaats(14, t), d: 1, na: ' m', a: 'end' }] });
export const REMMEN = zet('be-remweg', maak({ naam: 'Twee auto’s remmen even hard. De auto van 25 kilometer per uur staat na 3,5 meter stil, die van 50 na 14 meter.', hoog: 184, soorten: { auto, getal }, scenes: [
  { tekst: 'Twee auto’s gaan op dezelfde plek remmen, even hard. De onderste rijdt twee keer zo snel.', items: rem(0) },
  { tekst: 'Na 1 seconde staat de bovenste stil, na 3,5 m. De onderste rijdt nu nog 25 km/h.', items: rem(1) },
  { tekst: 'Na 2 seconden staat de onderste ook stil, na 14 m. Dat is 4 keer zo ver.', items: rem(2) }
] }));

/* Eén rit in drie grafieken: optrekken, doorrijden, remmen. */
export const RIT = { a: 2, stuk: 3 };
export const rit = t => { const { a, stuk: S } = RIT, vm = a * S, t1 = Math.min(t, S), t2 = Math.max(0, Math.min(t - S, S)), t3 = Math.max(0, t - 2 * S); return { a: t <= S + 1e-9 ? a : t <= 2 * S + 1e-9 ? 0 : -a, v: t < S ? a * t : t < 2 * S ? vm : vm - a * t3, s: a * t1 * t1 / 2 + vm * t2 + vm * t3 - a * t3 * t3 / 2 }; };
const TX = t => t * 31, RIJEN = [['s', '(s,t)', 0, 36, 56], ['v', '(v,t)', 78, 6, 56], ['a', '(a,t)', 142, 2, 24]];
const grafiek = r => { let uit = `<rect x="0" y="-62" width="${f(TX(r.t))}" height="232" fill="${GRIJS}" opacity=".45"/>`;
  for (const [g, naam, y, max, h] of RIJEN) { let d = ''; const n = Math.round(r.t * 20); for (let k = 0; k <= n; k++) d += `${k ? 'L' : 'M'}${f(TX(k / 20))} ${f(y - rit(Math.min(k / 20, 8.999))[g] / max * h)}`; uit += `<path d="M0 ${y - h}V${y + (g === 'a' ? h : 0)}M0 ${y}H290" stroke="${INKT}" stroke-width="1.6" fill="none"/>${letter(-32, y - h / 2 + 5, naam)}<path data-lijn="${g}" d="${d}" fill="none" stroke="#c2410c" stroke-width="3" stroke-linejoin="round"/>`; } return uit; };
const deel = t => ({ g: ['grafiek', 62, 72, { t }], ...['optrekken', 'doorrijden', 'remmen'].reduce((o, w, i) => (t >= (i + 1) * 3 ? { ...o, ['w' + i]: ['tekst', 62 + TX(i * 3 + 1.5), 262, { t: w, m: 14 }] } : o), {}) });
export const DRIE = zet('be-drie', maak({ naam: 'Eén rit in drie grafieken onder elkaar: optrekken, doorrijden en remmen.', hoog: 272, soorten: { grafiek }, scenes: [
  { tekst: 'Je maakt één rit op de fiets. De drie grafieken beginnen tegelijk.', items: deel(0) },
  { tekst: 'Je trekt op. De snelheid (midden) gaat in een rechte lijn omhoog. Daardoor wordt de bovenste lijn steeds steiler.', items: deel(3) },
  { tekst: 'Je rijdt met dezelfde snelheid door. De middelste lijn is vlak, de bovenste is recht en schuin. De versnelling is 0.', items: deel(6) },
  { tekst: 'Je remt. De middelste lijn zakt naar 0. De bovenste lijn gaat nog omhoog, maar steeds vlakker. De onderste ligt onder de as.', items: deel(9) }
] }));

export const HULP = {
  vastleggen: { geen: 'benoemt alleen wat een stroboscoopfoto is, en het beeld laat het zien' },
  'st-diagram': { voorkennis: [{ naar: '../../rekenen/grafieken.html', tekst: 'Assenstelsel en grafieken', waarom: 'Daar oefen je punten zetten en aflezen.' }],
    snap: `<p>Een grafiek is geen <b>plaatje van de weg</b>. Gaat de lijn omhoog, dan rijdt de auto geen heuvel op. Hij is alleen verder van de start.</p><p>Elke foto wordt één punt. Kijk hoe laat hij gemaakt is: zo ver ga je naar <b>rechts</b>. Kijk hoe ver de auto toen was: zo ver ga je <b>omhoog</b>.</p>
<div data-uh-anim="be-punten"></div>`
  },
  gemiddeld: { voorkennis: [{ naar: '../../rekenen/snelheid-prijs.html', tekst: 'Snelheid en prijs per maat', waarom: 'Daar oefen je met snelheid, afstand en tijd.' }],
    snap: `<p>Deel niet de afstand door de tijd van één punt. Je wilt weten wat er <b>tussen</b> twee punten gebeurt. Trek dus twee keer af. Stel: op t = 1 s is s = 3 m, op t = 4 s is s = 24 m.</p><ol><li>Afstand: 24 − 3 = 21 m</li><li>Tijd: 4 − 1 = 3 s</li><li>21 / 3 = 7 m/s</li></ol><p>En 3,6? Met 1 m/s kom je in een uur 3600 m ver. Dat is 3,6 km.</p>
<div data-uh-anim="be-twee"></div>`
  },
  eenparig: {
    snap: `<p>Kijk altijd eerst wat er <b>op de verticale as</b> staat. Neem een grafiek van de temperatuur buiten. Is de lijn vlak, dan is het de hele tijd even warm. Het betekent niet dat het 0 °C is, of dat de tijd stilstaat.</p><p>Doe hetzelfde bij een beweging. Zeg hardop: “… blijft gelijk”. Vul op de puntjes in wat er op de as staat.</p>
<div data-uh-anim="be-vlak"></div>`
  },
  versnelling: {
    snap: `<p>Wat is dat, m/s²? Lees het als: <b>m/s erbij, per seconde</b>. Bij 6 m/s² komt er elke seconde 6 m/s bij. Vanuit stilstand:</p><div class="tabelvak"><table><tbody><tr><th>tijd (s)</th><td>0</td><td>1</td><td>2</td><td>3</td></tr><tr><th>snelheid (m/s)</th><td>0</td><td>6</td><td>12</td><td>18</td></tr></tbody></table></div><p>Versnelling zegt dus niet hoe snel je gaat, maar hoe snel je snelheid <b>verandert</b>.</p>
<div data-uh-anim="be-erbij"></div>`
  },
  'versneld-rekenen': {
    snap: `<p>Je snelheid verandert de hele tijd. Welke snelheid gebruik je dan voor de afstand? De <b>middelste</b>. Je gaat eerst langzamer en daarna net zo veel sneller. Dat heft elkaar op.</p><p>Een karretje gaat in 2 s van 1 naar 9 m/s:</p><ol><li>Het midden: (1 + 9) / 2 = 5 m/s</li><li>s = 5 · 2 = 10 m</li></ol><p>Reken je met 9 m/s, dan kom je te ver uit.</p>
<div data-uh-anim="be-midden"></div>`
  },
  vallen: {
    snap: `<p>Een baksteen valt toch sneller dan een blad papier? Ja, maar dat komt door de <b>lucht</b>. Doe deze proef: laat een blad papier vallen. Maak er dan een prop van en laat die vallen.</p><p>De prop weegt evenveel als het blad. Toch is hij eerder beneden. Het gewicht is dus niet de oorzaak. Het blad vangt meer lucht.</p>
<div data-uh-anim="be-prop"></div>`,
    meer: `<p>In 1971 liet een astronaut op de maan een <b>hamer</b> en een <b>veer</b> tegelijk vallen. Op aarde weet je wel hoe dat afloopt. Maar op de maan?</p><div data-uh-anim="be-veer"></div>`
  },
  vertraagd: {
    meer: `<p>Rijd je twee keer zo snel, dan is je remweg niet 2 keer, maar <b>4 keer</b> zo lang. Je hebt twee keer zoveel tijd nodig om te stoppen. En in die tijd rijd je gemiddeld ook nog twee keer zo snel.</p><div data-uh-anim="be-remweg"></div>`
  },
  drie: {
    snap: `<p>De drie grafieken horen bij <b>dezelfde</b> rit. Ze zien er anders uit, omdat er iets anders op de as staat. Volg één rit in alle drie tegelijk.</p><div data-uh-anim="be-drie"></div>`,
    voorkennis: [{ stap: 'eenparig', tekst: '4. Eenparig: constante snelheid', waarom: 'Daar leer je eerst naar de as te kijken.' }]
  },
  /* havo/vwo */
  plaats: {
    snap: `<p>Verplaatsing en afgelegde weg lijken op elkaar. Denk aan een wandeling: je loopt naar de brievenbus en een stuk terug.</p><div data-uh-anim="be-heenterug"></div><p>Je <b>benen</b> tellen elke stap: dat is de afgelegde weg. De <b>kaart</b> kijkt alleen waar je begon en waar je nu bent: dat is de verplaatsing.</p>`
  },
  moment: {
    snap: `<p>Waarom een raaklijn, en niet gewoon x gedeeld door t? Daarmee krijg je het gemiddelde vanaf de start. Je wilt weten hoe steil de lijn <b>precies hier</b> is.</p><div data-uh-anim="ro-heuvel"></div><p>Een kromme heeft op elke plek een andere steilheid. De raaklijn is recht, dus daarvan kun je de steilheid wel meten.</p>`,
    voorkennis: [{ stap: 'gemiddeld', tekst: '3. Gemiddelde snelheid uit de grafiek', waarom: 'Daar oefen je met Δs en Δt.' }]
  },
  oppervlakte: {
    snap: `<p>Hoe kan een oppervlakte nu een afstand zijn? Leg voor elke meter een <b>tegel</b> neer.</p><div data-uh-anim="ro-tegels"></div><p>De hoogte van een kolom is het aantal meters in die ene seconde. Alle tegels samen zijn dus alle meters.</p>`
  },
  luchtweerstand: {
    snap: `<p>De versnelling wordt kleiner. Valt de bal dan <b>langzamer</b>? Nee, hij gaat nog steeds sneller. Er komt alleen steeds minder snelheid bij.</p><div data-uh-anim="be-lucht"></div><p>Kijk in het (v,t)-diagram: de lijn gaat <b>omhoog</b>, maar steeds minder steil. Pas als de lijn vlak loopt, blijft de snelheid gelijk.</p>`,
    meer: `<p>Een zwaardere bal van dezelfde grootte haalt een <b>hogere</b> eindsnelheid. De luchtweerstand moet dan verder groeien voordat hij even groot is als de zwaartekracht. Probeer het bij <b>Vrij proberen</b>: kies de strandbal en verander de massa.</p>`
  },
  vervolg: [
    { naar: '../verkeerslab.html', tekst: 'Remweg en veiligheid', waarom: 'Daar gebruik je het bij remmen en stoppen.' },
    { naar: '../kracht-en-beweging/index.html', tekst: 'Kracht, beweging en energie', waarom: 'Daar zie je welke krachten een beweging veranderen.' },
    { naar: '../raaklijn-en-oppervlakte/index.html', tekst: 'Raaklijn en oppervlakte', waarom: 'Voor havo en vwo: daar bepaal je de snelheid met een raaklijn.' }
  ]
};
