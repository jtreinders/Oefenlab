/* Hulpteksten bij Uitleg van Remweg en veiligheid (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK in verkeerslab-app.js.
   Spaarzaam: alleen bij een echt struikelpunt. De rekenvoorbeelden gebruiken getallen die niet in Oefenen voorkomen. */
import './verkeerslab-hulpbeelden.js';
import { maak, zet, INKT, VAK, BLAUW, GRIJS, WIT, BRUIN, f, nl, klem, klok, letter } from './hulpbeeld.js';
const ROOD = '#c2410c', GRAS = '#b9d8a8';

/* Vijf seconden op je telefoon bij 72 km/h: 100 m, de lengte van een voetbalveld. 3 px = 1 m. */
export const BLIND = { v: 20, t: 5, s: t => 20 * t };
const veld = `<rect x="30" y="26" width="300" height="104" fill="${GRAS}" stroke="${INKT}" stroke-width="2"/><path d="M180 26V130M30 56H62V100H30M330 56H298V100H330" fill="none" stroke="#fff" stroke-width="2.5"/><circle cx="180" cy="78" r="24" fill="none" stroke="#fff" stroke-width="2.5"/>`;
const auto = () => `<rect x="-26" y="-11" width="26" height="22" rx="6" fill="${VAK}" stroke="${INKT}" stroke-width="2"/><path d="M-9 -8V8" stroke="${INKT}" stroke-width="3"/>`;
const blind = t => ({ sp: ['lijn', 30, 78, { dx: BLIND.s(t) * 3, dy: 0, d: 5, k: ROOD }], a: ['auto', 30 + BLIND.s(t) * 3, 78, {}], n: ['rit', 180, 160, { tijd: t }] });
/* De teller loopt mee met de auto: de tijd en de afstand horen bij de plek waar hij nu is. */
const rit = r => { const t = Math.round(r.tijd * 10) / 10; return letter(0, 0, `na ${nl(t, t % 1 ? 1 : 0)} s: ${nl(BLIND.s(t))} m`, 18); };
export const TELEFOON = zet('rv-telefoon', maak({ naam: 'Een auto rijdt over de lengte van een voetbalveld, terwijl de bestuurder vijf seconden op zijn telefoon kijkt.', hoog: 176, achter: veld, duur: 12000, soorten: { auto, rit }, scenes: [
  { tekst: 'Je rijdt 72 km/h. Dat is 20 m/s. Je kijkt op je telefoon.', items: blind(0) },
  { tekst: 'Na 2,5 seconde ben je al 50 m verder.', items: blind(2.5) },
  { tekst: 'Na 5 seconden kijk je weer op. Je hebt 100 m gereden zonder te kijken: een heel voetbalveld.', items: blind(5) }
] }));

/* Remweg als halve rechthoek: 12 m/s in 3 s tot stilstand. 1 s = 60 px, 1 m/s = 10 px. */
export const REM = { v: 12, t: 3 };
const RX = 100, RY = 150, B = REM.t * 60, HH = REM.v * 10;
const as = { x: ['lijn', RX, RY, { dx: B + 24, dy: 0, d: 3 }], y: ['lijn', RX, RY, { dx: 0, dy: -HH - 14, d: 3 }], t1: ['tekst', RX - 8, RY - HH + 6, { t: '12 m/s', a: 'end' }], t2: ['tekst', RX + B, RY + 20, { t: '3 s' }] };
const drie = r => `<path d="M0 0V${-HH}L${B} 0Z" transform="translate(${f(r.op * B)} ${f(-r.op * HH)}) rotate(${f(r.op * 180)})" fill="${r.k}" stroke="${INKT}" stroke-width="2"/>`;
export const HELFT = zet('rv-helft', maak({ naam: 'Een snelheid-tijddiagram. Zonder remmen is het vlak een rechthoek van 36 meter. Bij remmen blijft de helft over: een driehoek van 18 meter.', hoog: 182, soorten: { drie }, scenes: [
  { tekst: 'Stel: je remt niet en rijdt 3 s door met 12 m/s. Dan rijd je 12 × 3 = 36 m. Dat is de hele rechthoek.', items: { ...as, n: ['blok', RX + B / 2, RY - HH / 2, { b: B, h: HH, k: VAK, rond: 0, t: '36 m', m: 20 }] } },
  { tekst: 'Je remt wél. De snelheid daalt in 3 s van 12 naar 0 m/s. De lijn loopt schuin omlaag en deelt de rechthoek in twee gelijke helften.', items: { ...as, o: ['drie', RX, RY, { op: 0, k: VAK }], b: ['drie', RX, RY, { op: 1, k: BLAUW }] } },
  { tekst: 'Alleen de onderste helft telt. De remweg is dus de helft van 36 m: 18 m.', items: { ...as, o: ['drie', RX, RY, { op: 0, k: VAK }], n2: ['tekst', RX + B / 3, RY - HH / 4, { t: '18 m', m: 20 }] } }
] }));

/* Twee keer zo snel: de driehoek wordt twee keer zo breed én twee keer zo hoog. Er passen 4 kleine in. */
export const KLEIN = { b: 76, h: 56 };
const { b: kb, h: kh } = KLEIN;
const stuk = r => `<path d="M0 0V${-kh}L${kb} 0Z"${r.om ? ` transform="translate(${kb} ${-kh}) rotate(180)"` : ''} fill="${r.k}" stroke="${INKT}" stroke-width="2"/><text x="${r.om ? kb * .67 : kb * .33}" y="${f(r.om ? -kh * .56 : -kh * .22)}" font-size="16" font-weight="700" text-anchor="middle" fill="${INKT}">${r.n}</text>`;
const TX = 110, TY = 150, assen = { x: ['lijn', TX, TY, { dx: 2 * kb + 24, dy: 0, d: 3 }], y: ['lijn', TX, TY, { dx: 0, dy: -2 * kh - 14, d: 3 }], tx: ['tekst', TX + 2 * kb + 14, TY + 20, { t: 'tijd' }], ty: ['tekst', TX - 10, TY - 2 * kh, { t: 'snelheid', a: 'end' }] };
const s1 = { a: ['stuk', TX, TY, { n: 1, k: VAK }] }, s4 = { ...s1, b: ['stuk', TX + kb, TY, { n: 2, k: BLAUW }], c: ['stuk', TX, TY - kh, { n: 3, k: BLAUW }], d: ['stuk', TX, TY, { n: 4, om: 1, k: BLAUW }] };
export const VIER = zet('rv-vier', maak({ naam: 'Een driehoek in een snelheid-tijddiagram. Bij de dubbele snelheid is hij twee keer zo hoog en twee keer zo breed. Er passen vier kleine driehoeken in.', hoog: 182, soorten: { stuk }, scenes: [
  { tekst: 'De oppervlakte van deze driehoek is je remweg.', items: { ...assen, ...s1 } },
  { tekst: 'Rijd je twee keer zo snel, dan begint de lijn twee keer zo hoog. Het remmen duurt ook twee keer zo lang.', items: { ...assen, ...s1, l: ['lijn', TX, TY - 2 * kh, { dx: 2 * kb, dy: 2 * kh, d: 3, k: ROOD }] } },
  { tekst: 'In de grote driehoek passen precies 4 kleine. De remweg is dus 4 keer zo lang.', items: { ...assen, ...s4 } }
] }));

/* Van een muurtje springen: stijf of door de knieën. */
const pop = r => { const h = 46 * (1 - r.buig * .55), kx = 22 * r.buig; return `<path d="M0 0L${f(kx)} ${f(-h / 2)}L0 ${f(-h)}" fill="none" stroke="${INKT}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><rect x="-10" y="${f(-h - 38)}" width="20" height="40" rx="8" fill="${VAK}" stroke="${INKT}" stroke-width="2"/><circle cy="${f(-h - 50)}" r="11" fill="${VAK}" stroke="${INKT}" stroke-width="2"/>`; };
const grond = { gr: ['lijn', 20, 180, { dx: 320, dy: 0, d: 3 }], m: ['blok', 180, 150, { b: 60, h: 60, k: GRIJS }] };
const land = (y1, b1, y2, b2, x) => ({ ...grond, p: ['pop', y1 < 130 ? 165 : 80, y1, { buig: b1 }], q: ['pop', y2 < 130 ? 195 : 280, y2, { buig: b2 }], ...x });
export const SPRINGEN = zet('rv-springen', maak({ naam: 'Twee mensen springen van een muurtje. De een landt met stijve benen, de ander zakt door de knieën en remt over een grotere afstand af.', hoog: 216, soorten: { pop }, scenes: [
  { tekst: 'Twee mensen springen van een muurtje.', items: land(119, 0, 119, 0) },
  { tekst: 'Links landt iemand met stijve benen. Hij staat meteen stil. Dat geeft een harde klap.', items: land(179, 0, 119, 0, { t: ['tekst', 80, 206, { t: 'harde klap', m: 16 }] }) },
  { tekst: 'Rechts zakt iemand door de knieën. Zij remt af over een langere afstand. De kracht is dan kleiner.', items: land(179, 0, 179, 1, { t: ['tekst', 80, 206, { t: 'harde klap', m: 16 }], u: ['tekst', 280, 206, { t: 'zachte landing', m: 16 }] }) }
] }));

/* Staan in een bus die remt. */
const bus = () => `<rect x="-130" y="-96" width="260" height="96" rx="12" fill="${WIT}" stroke="${INKT}" stroke-width="3"/><path d="M96 -80H130V-40H96Z" fill="${BLAUW}" stroke="${INKT}" stroke-width="2"/><circle cx="-84" cy="4" r="15" fill="${INKT}"/><circle cx="84" cy="4" r="15" fill="${INKT}"/>`;
const inBus = (x, vb, vm, t) => ({ we: ['lijn', 10, 150, { dx: 340, dy: 0, d: 3 }], b: ['bus', 180, 130, {}], m: ['mens', x, 113, { k: VAK }], ...(vm ? { pm: ['pijl', x + 14, 90, { dx: vm, dy: 0, k: ROOD }], tm: ['tekst', x + 14, 78, { t: 'snelheid', a: 'start', m: 14 }] } : {}), ...(vb ? { pb: ['pijl', 150, 178, { dx: vb, dy: 0, k: '#1d5fa8' }], tb: ['tekst', 140, 184, { t: 'snelheid bus', a: 'end', m: 14 }] } : { ts: ['tekst', 180, 184, { t, m: 16 }] }) });
export const BUS = zet('rv-bus', maak({ naam: 'Iemand staat in een rijdende bus. De bus stopt. De persoon beweegt binnen door naar voren.', hoog: 200, soorten: { bus }, scenes: [
  { tekst: 'Je staat in een bus en houdt je niet vast. Jij en de bus gaan even snel.', items: inBus(110, 60, 60) },
  { tekst: 'De bus remt hard. Aan jou trekt niets. Jij gaat dus gewoon door met de oude snelheid.', items: inBus(170, 20, 60) },
  { tekst: 'Van binnen lijkt het alsof je naar voren wordt geduwd. Maar niemand duwt: de bus stopte en jij nog niet.', items: inBus(256, 0, 0, 'de bus staat stil') }
] }));

export const HULP = {
  'zien-stilstaan': { geen: 'het beeld speelt reageren en remmen na elkaar af' },
  reactieafstand: { meer: `<p>Stel: je kijkt <b>5 seconden</b> op je telefoon om een berichtje te lezen. Hoe ver rijd je dan door?</p><div data-uh-anim="rv-telefoon"></div><p>En pas dan begint je gewone reactietijd.</p>` },
  'grafiek-remweg': {
    snap: `<p>Waarom reken je met de <b>helft</b> van de snelheid? Je begint snel en eindigt met 0. Het vlak onder de lijn laat het zien.</p><div data-uh-anim="rv-helft"></div><p>Rekenen met de gemiddelde snelheid geeft hetzelfde: 6 × 3 = 18 m.</p>`,
    voorkennis: [{ naar: 'bewegingslab/index.html', tekst: 'Bewegingsdiagrammen', waarom: 'Daar leer je dat het vlak onder de lijn de afstand is.' }]
  },
  'stop-snelheid': { snap: `<p>Waarom wordt de remweg geen 2 keer, maar 4 keer zo lang? Er worden <b>twee dingen</b> tegelijk twee keer zo groot.</p><div data-uh-anim="rv-vier"></div><p>De snelheid én de remtijd verdubbelen: 2 × 2 = 4.</p>` },
  'afstand-houden': { geen: 'het beeld laat de paal en het tellen zien' },
  'veilige-snelheid': { geen: 'een korte opsomming van regels' },
  kreukelzone: { snap: `<p>Waarom is kapotgaan goed? Omdat de auto dan <b>langer</b> doet over het stoppen. Dat ken je van springen.</p><div data-uh-anim="rv-springen"></div><p>De kreukelzone is dus eigenlijk de knieën van de auto.</p>` },
  gordel: { snap: `<p>Wat duwt je naar voren bij een botsing? <b>Niets!</b> Het lijkt alleen zo. In een bus merk je hetzelfde.</p><div data-uh-anim="rv-bus"></div><p>De gordel trekt je wél: naar achteren, zodat je samen met de auto stopt.</p>` },
  hoofdsteun: { snap: `<p>Leg een munt op een kaartje op een glas. Trek het kaartje snel weg. De munt gaat niet mee en valt in het glas. Je hoofd is de munt: het gaat pas mee als iets het meeneemt.</p><div data-uh-anim="rv-munt"></div>`,
    meer: `<p>Een <b>whiplash</b> kan ook bij een lage snelheid. In de file sta je stil en verwacht je geen klap. Zet je hoofdsteun daarom goed vóór je gaat rijden, ook op de achterbank. Zit rechtop, met je hoofd dicht bij de steun.</p>` },
  botsingstijd: { snap: `<p>Δt staat <b>onder</b> de deelstreep. Deel je door een groter getal, dan komt er minder uit. Stel: 50 kg gaat van 8 m/s naar 0. Dan is m · Δv = 400.</p><div class="tabelvak"><table><thead><tr><th>Δt</th><th>kracht</th></tr></thead><tbody><tr><td>0,02 s</td><td>400 : 0,02 = 20 000 N</td></tr><tr><td>0,08 s</td><td>400 : 0,08 = 5000 N</td></tr></tbody></table></div><p>Vier keer zo lang remmen geeft een vier keer zo kleine kracht.</p>
<div data-uh-anim="rv-uitsmeren"></div>` },
  'remweg-v2': { geen: 'de formule volgt uit stap 3 en 4, waar de hulp al staat' },
  vervolg: [
    { naar: 'kracht-en-beweging/index.html', tekst: 'Kracht, beweging en energie', waarom: 'Daar leer je meer over F = m · a en traagheid.' },
    { naar: 'impuls-botsingen/index.html', tekst: 'Impuls en botsingen', waarom: 'Voor havo en vwo: daar reken je aan botsingen met impuls.' }
  ]
};
