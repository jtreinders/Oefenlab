/* Hulpteksten bij Uitleg van Hefbomen en katrollen (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). Eén hulpblok per onderwerp, in de volgorde
   van topics in bronnen/hefbomen/hefbomen-work/app.js. De vier zinnen in de tekening horen bij dat onderwerp en krijgen geen eigen knop.
   Spaarzaam: alleen bij een echt struikelpunt. De voorbeelden komen niet in Oefenen of bij de controlevraag voor. */
import './hefbomen-hulpbeelden.js';
import { maak, zet, INKT, VAK, BLAUW, GRIJS, WIT, BRUIN, f, nl, rij } from './hulpbeeld.js';
const ROOD = '#c2410c', HOUT = '#e4c79a';
const tafel = (x, b, y) => ['blok', x + b / 2, y + 7, { b, h: 14, k: HOUT, rond: 0 }];

/* De kortste weg naar een rechte straat. 10 px = 1 m. */
export const WEG = { ik: [70, 176], straat: 50, doel: [270, 170, 70], d: x => Math.hypot(x - 70, 176 - 50) / 10 };
const straat = `<rect x="0" y="26" width="360" height="26" fill="#cfd5de"/><path d="M8 39H352" stroke="#fff" stroke-width="3" stroke-dasharray="16 12"/>`;
const pad = (i, x, k, d) => ({ ['p' + i]: ['lijn', ...WEG.ik, { dx: x - WEG.ik[0], dy: WEG.straat + 2 - WEG.ik[1], k, d }] });
const lopen = n => ({ ...pad(0, 270, n ? '#9aa3b2' : ROOD, n ? 2 : 4), ...(n > 0 ? pad(1, 170, n > 1 ? '#9aa3b2' : ROOD, n > 1 ? 2 : 4) : {}), ...(n > 1 ? { ...pad(2, 70, ROOD, 4), h: ['hoek', 70, 52, {}] } : {}), m: ['mens', WEG.ik[0], WEG.ik[1] + 12, { k: VAK }], t: ['tekst', 214, 150, { t: nl(WEG.d(WEG.doel[n]), 0) + ' m lopen', m: 18 }] });
const hoek = () => `<path d="M0 14H14V0" fill="none" stroke="${INKT}" stroke-width="2.5"/>`;
export const STRAAT = zet('hk-straat', maak({ naam: 'Iemand staat in een veld en wil naar een rechte straat. Schuin lopen is langer. De kortste weg staat haaks op de straat.', hoog: 200, achter: straat, soorten: { hoek }, scenes: [
  { tekst: 'Je staat in een veld en wilt naar de straat. Loop je ver opzij, dan is het 24 m.', items: lopen(0) },
  { tekst: 'Minder schuin is al korter: 16 m.', items: lopen(1) },
  { tekst: 'Recht op de straat af is het kortst: 13 m. Je weg staat dan haaks op de straat. Zo meet je ook de arm.', items: lopen(2) }
] }));

/* Een deur van boven gezien. 220 px = 1 m. Duwkracht 20 N = 40 px; de pijl begint op de deur, waar je duwt. */
export const DEUR = { F: 20, dicht: .1, ver: .9, M: l => 20 * l };
const deur = r => { const s = 220; return `<g transform="rotate(${f(-r.hoek)})"><rect x="0" y="-6" width="${s}" height="12" rx="3" fill="${HOUT}" stroke="${INKT}" stroke-width="2"/><path d="M${s - 18} 6v8h12" fill="none" stroke="${INKT}" stroke-width="3"/>${r.l ? `<path d="M${f(r.l * s)} 0V-40M${f(r.l * s - 7)} -30L${f(r.l * s)} -40L${f(r.l * s + 7)} -30" fill="none" stroke="${ROOD}" stroke-width="4" stroke-linecap="round"/><circle cx="${f(r.l * s)}" r="4.5" fill="${ROOD}"/>` : ''}</g><circle r="9" fill="${GRIJS}" stroke="${INKT}" stroke-width="2.5"/>`; };
const muur = { mu: ['blok', 36, 188, { b: 52, h: 16, k: GRIJS, rond: 0 }], m2: ['blok', 316, 188, { b: 52, h: 16, k: GRIJS, rond: 0 }] };
const duwschaal = { sl: ['lijn', 14, 234, { dx: 40, dy: 0, d: 3 }], sn: ['tekst', 62, 239, { t: '= 20 N', a: 'start', m: 14 }] };
export const DEUREN = zet('hk-deur', maak({ naam: 'Een deur van boven gezien. Duw je vlak bij het scharnier, dan beweegt hij bijna niet. Duw je even hard bij de klink, dan gaat hij ver open.', hoog: 250, soorten: { deur }, scenes: [
  { tekst: 'Je kijkt van boven op een deur. Links zit het scharnier. Daar draait hij om.', items: { ...muur, d: ['deur', 68, 188, { hoek: 0, l: 0 }] } },
  { tekst: 'Duw met 20 N, 0,1 m van het scharnier. De deur beweegt bijna niet: 20 × 0,1 = 2 N·m.', items: { ...muur, ...duwschaal, d: ['deur', 68, 188, { hoek: 5, l: DEUR.dicht }], t: ['tekst', 240, 238, { t: '2 N·m', m: 18 }] } },
  { tekst: 'Duw net zo hard bij de klink, op 0,9 m. Nu gaat hij makkelijk open: 20 × 0,9 = 18 N·m.', items: { ...muur, ...duwschaal, d: ['deur', 68, 188, { hoek: 48, l: DEUR.ver }], t: ['tekst', 240, 238, { t: '18 N·m', m: 18 }] } }
] }));

/* Een tang: haal de pen eruit en tel de delen. */
const helft = r => `<g transform="scale(1 ${r.kant})"><path d="M-150 44Q-70 40 -16 8L12 -14Q46 -26 84 -4L52 2Q30 2 14 14L-8 30Q-70 62 -146 60Z" fill="${r.kant > 0 ? VAK : BLAUW}" stroke="${INKT}" stroke-width="2.2" stroke-linejoin="round"/></g>`;
const tang = (dy, px, py, t) => ({ a: ['helft', 210, 96 + dy, { kant: 1 }], b: ['helft', 210, 96 - dy, { kant: -1 }], p: ['bol', px, py, { r: 9, k: GRIJS }], ...(t ? { t: ['tekst', 250, 214, { t, m: 17 }] } : {}) });
export const TANG = zet('hk-tang', maak({ naam: 'Een tang. De pen gaat eruit en de tang valt uiteen in twee losse delen.', hoog: 230, soorten: { helft }, scenes: [
  { tekst: 'Een tang heeft een pen in het midden.', items: tang(0, 210, 96) },
  { tekst: 'Haal in gedachten de pen eruit.', items: tang(0, 210, 22) },
  { tekst: 'De tang valt in twee losse delen. Elk deel is een hefboom: samen een dubbele hefboom.', items: tang(34, 316, 96, '2 delen') }
] }));

/* Een liniaal over de tafelrand. 240 px = 30 cm; de rand ligt op x = 170. */
export const RAND = { x: 170, lengte: 240, kantelt: z => z > 0 };
const lat = r => `<g transform="rotate(${f(r.hoek)})"><rect x="${f(r.z - 120)}" y="-14" width="240" height="14" fill="#f6e7bf" stroke="${INKT}" stroke-width="2"/><path d="${Array.from({ length: 11 }, (_, i) => `M${f(r.z - 120 + 20 + i * 20)} -14v5`).join('')}" stroke="${INKT}" stroke-width="1.3"/><circle cx="${f(r.z)}" cy="-7" r="5" fill="${ROOD}"/><text x="${f(r.z)}" y="-22" font-size="17" font-weight="700" text-anchor="middle" fill="${INKT}">Z</text></g>`;
const opRand = (z, hoek) => ({ t: tafel(20, 150, 90), po: ['blok', 50, 146, { b: 14, h: 84, k: HOUT, rond: 0 }], l: ['lat', RAND.x, 90, { z, hoek }] });
export const LINIAAL = zet('hk-liniaal', maak({ naam: 'Een liniaal schuift over de tafelrand. Zolang het zwaartepunt boven de tafel ligt, blijft hij liggen. Daarna kantelt hij.', hoog: 200, soorten: { lat }, scenes: [
  { tekst: 'Een liniaal ligt op tafel. Zijn zwaartepunt Z ligt in het midden.', items: opRand(-46, 0) },
  { tekst: 'Schuif hem over de rand. Z ligt nog net boven de tafel. Hij blijft liggen.', items: opRand(-12, 0) },
  { tekst: 'Nu ligt Z voorbij de rand. De liniaal kantelt, ook al duwt niemand erop. Zijn eigen gewicht doet het.', items: opRand(16, 24) }
] }));

/* Eén last van 120 N aan 1, 2 en 3 touwen. */
export const TOUWEN = { F: 120, n: [1, 2, 3] };
const hangt = n => ({ pl: ['lijn', 60, 24, { dx: 240, dy: 0, d: 6 }], ...rij(n, i => { const x = 180 + (i - (n - 1) / 2) * 60; return ['t' + i, ['lijn', x, 24, { dx: 0, dy: 104, d: 4, k: BRUIN }]]; }), ...rij(n, i => { const x = 180 + (i - (n - 1) / 2) * 60; return ['n' + i, ['tekst', x + 6, 80, { t: `${TOUWEN.F / n} N`, a: 'start', m: 15 }]]; }), l: ['blok', 180, 152, { b: 170, h: 48, k: VAK, t: '120 N', m: 18 }] });
export const DELEN = zet('hk-touwen', maak({ naam: 'Een last van 120 newton hangt aan één touw, aan twee touwen en aan drie touwen. Elk touw draagt dan 120, 60 en 40 newton.', hoog: 196, scenes: [
  { tekst: 'Hangt een last van 120 N aan één touw, dan draagt dat touw alles.', items: hangt(1) },
  { tekst: 'Met twee touwen draagt elk touw de helft: 60 N.', items: hangt(2) },
  { tekst: 'Met drie touwen draagt elk touw 40 N. Bij een takel houd jij maar één van die delen vast.', items: hangt(3) }
] }));

export const STAPPEN = ['arm', 'moment', 'evenwicht', 'werktuigen', 'balk', 'katrollen', 'praktijk', 'lichaam'];
export const HULP = {
  arm: { voorkennis: [{ naar: 'krachten/krachten-tekenen.html', tekst: 'Krachten tekenen', waarom: 'Daar leer je waar een krachtpijl begint en welke kant hij op wijst.' }], snap: `<p>De arm is de <b>kortste</b> afstand van D tot de werklijn. Maar hoe vind je die? Denk dat jij op D staat en dat de werklijn een straat is.</p><div data-uh-anim="hk-straat"></div>` },
  moment: { snap: `<p>Kracht en arm tellen <b>allebei</b>. Dat merk je aan een deur. Probeer het straks zelf eens.</p><div data-uh-anim="hk-deur"></div><p>Daarom zit een deurklink zo ver mogelijk van het scharnier.</p>` },
  evenwicht: {
    snap: `<p>Vergelijk nooit alleen de krachten. Reken eerst aan elke kant <b>kracht × arm</b> uit. Een voorbeeld met een onbekende arm:</p><ol><li>Links: 300 N op 0,4 m. Dat is 300 × 0,4 = 120 N·m.</li><li>Rechts moet dus ook 120 N·m zijn.</li><li>Rechts werkt 150 N. De arm is 120 : 150 = 0,8 m.</li></ol>
<div data-uh-anim="hk-arm"></div>`,
    voorkennis: [{ stap: 'moment', tekst: 'Moment en draairichting', waarom: 'Daar zie je waarom kracht én arm tellen.' }]
  },
  werktuigen: { snap: `<p>Tel niet de handvatten, maar de <b>losse delen</b>. Dat gaat zo:</p><div data-uh-anim="hk-tang"></div><p>Blijft er maar één stuk over? Dan is het een enkele hefboom, hoeveel kanten hij ook heeft.</p>` },
  balk: { snap: `<p>Kan een balk draaien zonder dat er iemand op duwt? Ja. Leg maar eens een <b>liniaal</b> over de rand van je tafel.</p><div data-uh-anim="hk-liniaal"></div><p>De tafelrand is hier het draaipunt D. Ligt Z precies boven D, dan is de arm nul.</p>` },
  katrollen: { snap: `<p>Waar blijft de rest van de kracht? Die wordt gedragen door de <b>andere touwdelen</b>, en die zitten vast aan het plafond of de balk.</p><div data-uh-anim="hk-touwen"></div>` },
  praktijk: { geen: 'past de vorige onderwerpen toe; de hulp staat bij Moment en bij Hefboom in evenwicht' },
  lichaam: { snap: `<p>Waarom moet een spier zo hard trekken? Voel het zelf. Houd een <b>tas aan een bezemsteel</b>, met je hand aan het uiteinde van de steel.</p><div data-uh-anim="hk-steel"></div><p>Je arm werkt net zo. De tas hangt ver van je elleboog, de spier zit er vlakbij.</p>`,
    voorkennis: [{ stap: 'evenwicht', tekst: 'Hefboom in evenwicht', waarom: 'Daar leer je rekenen met twee gelijke momenten.' }] },
  vervolg: [
    { naar: '../techniek/hijstechnieklab/index.html', tekst: 'Kranen, takels en liften', waarom: 'Daar zie je takels en kranen aan het werk.' },
    { naar: 'constructielab/index.html', tekst: 'Bruggen en constructies', waarom: 'Ook een brug moet in evenwicht zijn.' }
  ]
};
