/* Hulpteksten bij Uitleg van Krachten tekenen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De uitleg is daar één blad met kopjes.
   Onder elk stuk staat <div data-hulp="…">; de sleutel is de ID hieronder. Spaarzaam: alleen bij een echt struikelpunt.
   De voordoe-animatie (Stap voor stap) kiest steeds een andere opgave en heeft daarom één ID: voordoen. */
import { maak, zet, INKT, VAK, BLAUW, GRIJS, WIT, BRUIN, f, rij } from '../hulpbeeld.js';
const ROOD = '#c2410c';

/* Een kist duwen: waar, welke kant op, hoe hard. */
const kist = (extra, t) => ({ gr: ['lijn', 40, 150, { dx: 280, dy: 0, d: 3 }], k: ['blok', 190, 109, { b: 110, h: 80, k: '#e4c79a' }], ...extra, ['t' + t]: ['tekst', 180, 184, { t, m: 17 }] });
export const DUW = zet('kt-duw', maak({ naam: 'Een kist krijgt een duw. Eerst een stip waar je duwt, dan een korte pijl naar rechts, dan een langere pijl.', hoog: 200, scenes: [
  { tekst: 'Waar duw je tegen de kist? Zet daar een stip. Daar begint de pijl.', items: kist({ s: ['bol', 135, 109, { r: 7, k: ROOD }] }, '1. aangrijpingspunt') },
  { tekst: 'Welke kant duw je op? Naar rechts. De pijl wijst dus naar rechts.', items: kist({ p: ['pijl', 135, 109, { dx: 45, dy: 0, k: ROOD }], s: ['bol', 135, 109, { r: 7, k: ROOD }] }, '2. richting') },
  { tekst: 'Duw je drie keer zo hard? Dan wordt de pijl drie keer zo lang.', items: kist({ p: ['pijl', 135, 109, { dx: 135, dy: 0, k: ROOD }], s: ['bol', 135, 109, { r: 7, k: ROOD }] }, '3. grootte') }
] }));

/* Een boek op een matras en op een tafel. */
const spiraal = r => `<path d="M0 0${Array.from({ length: 7 }, (_, i) => `L${i % 2 ? -10 : 10} ${f(-r.l * (i + .5) / 7)}`).join('')}L0 ${f(-r.l)}" fill="none" stroke="${INKT}" stroke-width="2.2"/>`;
const matras = l => ({ gr: ['lijn', 50, 180, { dx: 260, dy: 0, d: 3 }], ...rij(6, i => ['v' + i, ['spiraal', 80 + i * 40, 180, { l }]]), d: ['blok', 180, 180 - l - 5, { b: 250, h: 10, k: GRIJS }] });
const boek = (y, pijlen) => ({ b: ['blok', 180, y - 14, { b: 96, h: 28, k: BLAUW, t: 'boek' }], ...(pijlen ? { z: ['pijl', 216, y - 14, { dx: 0, dy: 44, k: ROOD }], n: ['pijl', 144, y, { dx: 0, dy: -44, k: BRUIN }], tz: ['tekst', 240, y - 24, { t: 'omlaag', a: 'start' }], tn: ['tekst', 122, y - 24, { t: 'omhoog', a: 'end' }] } : {}) });
export const MATRAS = zet('kt-matras', maak({ naam: 'Een boek drukt een matras in. De veren duwen terug omhoog. Een tafel doet hetzelfde, maar het indrukken is niet te zien.', hoog: 200, soorten: { spiraal }, scenes: [
  { tekst: 'In een matras zitten veren.', items: matras(70) },
  { tekst: 'Leg er een boek op. De veren worden ingedrukt en duwen terug omhoog.', items: { ...matras(48), ...boek(122, 1) } },
  { tekst: 'Een tafel doet hetzelfde. Hij wordt ook een klein beetje ingedrukt, maar dat kun je niet zien.', items: { gr: ['lijn', 50, 180, { dx: 260, dy: 0, d: 3 }], bl: ['blok', 180, 129, { b: 250, h: 14, k: '#e4c79a' }], p1: ['blok', 74, 158, { b: 12, h: 44, k: '#e4c79a' }], p2: ['blok', 286, 158, { b: 12, h: 44, k: '#e4c79a' }], ...boek(122, 1) } }
] }));

/* De zwaartekracht op acht stukjes balk, samen één pijl. */
export const STUK = { n: 8, l: 14 };
const balk = pijlen => ({ ...rij(STUK.n, i => ['s' + i, ['blok', 40 + (i + .5) * 35, 50, { b: 35, h: 26, k: '#e4c79a', rond: 0 }]]), ...pijlen });
export const STUKJES = zet('kt-stukjes', maak({ naam: 'Een balk in acht stukjes. Aan elk stukje trekt een kleine pijl omlaag. De acht pijltjes schuiven onder elkaar tot één lange pijl uit het midden.', hoog: 206, scenes: [
  { tekst: 'Denk een balk in stukjes. De aarde trekt aan elk stukje even hard.', items: balk(rij(STUK.n, i => ['p' + i, ['pijl', 40 + (i + .5) * 35, 50, { dx: 0, dy: STUK.l + 16, k: ROOD }]])) },
  { tekst: 'Acht pijltjes tekenen is lastig. Leg ze in gedachten achter elkaar, in het midden van de balk.', items: balk(rij(STUK.n, i => ['p' + i, ['lijn', 180, 50 + i * STUK.l, { dx: 0, dy: STUK.l - 3, d: 4, k: ROOD }]])) },
  { tekst: 'Zo krijg je één lange pijl. Hij begint in het midden: het zwaartepunt Z.', items: balk({ p: ['pijl', 180, 50, { dx: 0, dy: STUK.n * STUK.l, k: ROOD }], z: ['bol', 180, 50, { r: 6, k: INKT }], tz: ['tekst', 194, 56, { t: 'Z', m: 18, a: 'start' }], t: ['tekst', 194, 140, { t: 'zwaartekracht', a: 'start' }] }) }
] }));

/* Bezem op twee vingers. Steel 240 px (massa 1, midden 160), borstel (massa 1, midden 290): Z op 225. */
export const BEZEM = { steel: [40, 280], borstel: 290, Z: (160 + 290) / 2 };
const bezem = () => `<rect x="40" y="-5" width="240" height="10" rx="5" fill="#e4c79a" stroke="${INKT}" stroke-width="2"/><rect x="270" y="-16" width="40" height="24" rx="4" fill="${VAK}" stroke="${INKT}" stroke-width="2"/><path d="M274 8l-3 26M282 8l-1 26M290 8v26M298 8l1 26M306 8l3 26" stroke="${INKT}" stroke-width="2.5"/>`;
const vinger = () => `<path d="M-9 70V9a9 9 0 0 1 18 0V70Z" fill="#f3c9a5" stroke="${INKT}" stroke-width="2"/>`;
const op = (a, b, z) => ({ l: ['vinger', a, 86, {}], r: ['vinger', b, 86, {}], b: ['bezem', 0, 81, {}], ...(z ? { z: ['bol', BEZEM.Z, 81, { r: 6, k: INKT }], tz: ['tekst', BEZEM.Z, 62, { t: 'Z', m: 18 }] } : {}) });
export const VINGERS = zet('kt-vingers', maak({ naam: 'Een bezem rust op twee vingers. De vingers schuiven naar elkaar toe en ontmoeten elkaar onder het zwaartepunt, dicht bij de borstel.', hoog: 172, soorten: { bezem, vinger }, scenes: [
  { tekst: 'Leg een bezem op twee vingers, ver uit elkaar.', items: op(60, 262) },
  { tekst: 'Schuif je vingers langzaam naar elkaar toe. Om de beurt blijft er één haken en schuift de andere.', items: op(150, 244) },
  { tekst: 'Ze komen altijd uit bij het zwaartepunt Z. Bij een bezem ligt dat dicht bij de borstel. Daar kun je hem op één hand laten rusten.', items: op(BEZEM.Z - 10, BEZEM.Z + 10, 1) }
] }));

/* 100 N in stukken van 25 N; 1 cm = 60 px. */
export const LAT = { F: 100, schaal: 25 };
const liniaal = () => `<rect width="272" height="30" fill="#f6e7bf" stroke="${INKT}" stroke-width="1.5"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${16 + i * 60} 0V10" stroke="${INKT}" stroke-width="2"/><text x="${16 + i * 60}" y="25" font-size="14" text-anchor="middle" fill="${INKT}">${i}</text>`).join('')}`;
const lat = n => ({ li: ['liniaal', 44, 90, {}], ...rij(n, i => ['s' + i, ['blok', 90 + i * 60, 66, { b: 58, h: 30, k: VAK, t: '25 N' }]]), t: ['tekst', 180, 148, { t: `${n} × 25 N = ${n * 25} N`, m: 18 }] });
export const SCHAAL = zet('kt-schaal', maak({ naam: 'Stukken van 25 newton, elk 1 centimeter lang, liggen achter elkaar langs een liniaal. Vier stukken zijn 100 newton en 4 centimeter.', hoog: 164, soorten: { liniaal }, scenes: [
  { tekst: 'De schaal is 1 cm ≙ 25 N. Elke centimeter van de pijl is dus 25 N waard.', items: lat(1) },
  { tekst: 'Twee centimeter is 50 N.', items: lat(2) },
  { tekst: 'Je moet 100 N tekenen. Daar passen 4 stukken van 25 N in. De pijl wordt 4 cm.', items: { ...lat(4), p: ['pijl', 60, 36, { dx: 240, dy: 0, k: ROOD }] } }
] }));

export const STAPPEN = ['pijl', 'herkennen', 'beginpunt', 'moment', 'rekenen', 'voordoen'];
export const HULP = {
  pijl: { snap: `<p>Waarom drie dingen? Stel: een vriend moet jouw duw precies nadoen. Dan wil hij weten: <b>waar</b>, <b>welke kant op</b> en <b>hoe hard</b>. Eén pijl vertelt dat allemaal.</p><div data-uh-anim="kt-duw"></div>` },
  herkennen: { snap: `<p>Hoe kan een tafel <b>duwen</b>? Hij doet toch niets? Kijk eerst naar een matras.</p><div data-uh-anim="kt-matras"></div><p>De kracht omhoog van een tafel of vloer heet de <b>normaalkracht</b>.</p>` },
  beginpunt: {
    snap: `<p>De aarde trekt aan het hele voorwerp. Waarom begint de pijl dan in één punt?</p><div data-uh-anim="kt-stukjes"></div><p>Die ene pijl doet hetzelfde als alle kleine pijltjes samen.</p>`,
    meer: `<p>Bij een balk ligt Z in het midden. Maar bij een <b>bezem</b>? Je vindt Z zonder te meten, met twee vingers.</p><div data-uh-anim="kt-vingers"></div><p>Hoe kan dat? De vinger die het dichtst bij Z is, draagt het meest. Daar is de wrijving groter, dus die vinger blijft haken. Dan schuift de andere.</p>`
  },
  moment: { geen: 'verwijst alleen door naar Hefbomen en katrollen' },
  rekenen: { voorkennis: [{ naar: '../../rekenen/verhoudingen.html', tekst: 'Verhoudingen', waarom: 'Een krachtenschaal is een verhouding. Daar oefen je met de verhoudingstabel.' }], snap: `<p>Moet je delen of vermenigvuldigen? Een krachtenschaal werkt als de schaal van een <b>landkaart</b>. Elke centimeter staat voor een vaste hoeveelheid. Je zoekt dus: hoeveel stukken passen erin?</p><div data-uh-anim="kt-schaal"></div>` },
  voordoen: { geen: 'de pijl wordt hier stap voor stap voorgedaan, met steeds een andere opgave' },
  vervolg: [
    { naar: 'krachten-samenstellen.html', tekst: 'Krachten samenstellen', waarom: 'Tel twee of meer krachten bij elkaar op.' },
    { naar: '../hefbomen-katrollen.html', tekst: 'Hefbomen en katrollen', waarom: 'Hier laat een kracht iets draaien.' }
  ]
};
