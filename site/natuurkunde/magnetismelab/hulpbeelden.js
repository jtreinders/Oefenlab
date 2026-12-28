/* Animaties onder de hulpknoppen van Magnetisme (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, rij, klok, strooi, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, HUID, f } from '../hulpbouw.js';
/* Magneet met N (oranje) en Z (blauw), zoals in de rest van het lab. */
const staafm = r => { const b = r.b || 110, n = r.om ? BLAUW : VAK, z = r.om ? VAK : BLAUW; return `<g transform="rotate(${f(r.draai || 0)})"><path d="M${-b / 2} -16H0V16H${-b / 2}z" fill="${z}" ${RAND}/><path d="M0 -16H${b / 2}V16H0z" fill="${n}" ${RAND}/><text x="${-b / 4}" y="6" text-anchor="middle" font-size="17" font-weight="700" fill="${INKT}">${r.om ? 'N' : 'Z'}</text><text x="${b / 4}" y="6" text-anchor="middle" font-size="17" font-weight="700" fill="${INKT}">${r.om ? 'Z' : 'N'}</text></g>`; };
/* Veldlijnen buiten een staafmagneet van 110 breed; van N (rechts) naar Z (links). */
const veld = r => [34, 58, 86].slice(0, r.n || 3).map((h, i) => [-1, 1].map(k => `<path d="M${50 - i * 4} ${k * 16}C${100 + i * 16} ${k * (h + 26)} ${-100 - i * 16} ${k * (h + 26)} ${-50 + i * 4} ${k * 16}" fill="none" stroke="${INKT}" stroke-width="1.6"/><path d="M-6 ${k * (16 + (h + 10) * .75)}l12 -6v12z" fill="${INKT}"/>`).join('')).join('');
const kompas = r => `<circle r="${r.r || 22}" fill="${WIT}" ${RAND}/><g transform="rotate(${f(r.h)}) scale(${(r.r || 22) / 22})"><path d="M0 -6L17 0L0 6z" fill="${VAK}" ${RAND}/><path d="M0 -6L-17 0L0 6z" fill="${BLAUW}" ${RAND}/></g>`;
const aarde = () => `<circle r="72" fill="${BLAUW}" ${RAND}/><path d="M-50 -34q26 -22 46 -8q14 22 -14 32q-10 30 -30 12zM18 4q30 -14 40 6q-6 34 -32 42q-16 -22 -8 -48z" fill="#8fc7a0" ${RAND}/>`;
const wissel = () => { const s = Math.sin(klok.s * 2.4), n = s > 0; return `<path d="M-60 -16H60V16H-60z" fill="${GRIJS}" ${RAND}/>${[0, 1, 2, 3, 4, 5].map(i => `<path d="M${-40 + i * 15} -20l8 40" stroke="#b4632a" stroke-width="5"/>`).join('')}<text x="-78" y="7" text-anchor="middle" font-size="22" font-weight="700" fill="${INKT}">${n ? 'Z' : 'N'}</text><text x="78" y="7" text-anchor="middle" font-size="22" font-weight="700" fill="${INKT}">${n ? 'N' : 'Z'}</text>`; };
const spijker = () => `<path d="M-4 -34h8v56l-4 12l-4 -12zM-11 -40h22v7h-22z" fill="#aab3c2" ${RAND}/>`;
const schakel = r => `<path d="M-60 0H-26M26 0H60" stroke="${INKT}" stroke-width="3"/><g transform="translate(-26 0) rotate(${f(-26 * (1 - r.dicht))})"><path d="M0 0H52" stroke="${INKT}" stroke-width="5"/></g><circle cx="-26" r="4" fill="${INKT}"/><circle cx="26" r="4" fill="${INKT}"/>`;
const conus = r => { const d = 5 * Math.sin(klok.s * 9) * (r.tril_ || 0); return `<path d="M${-10 + d} -12L${40 + d} -56V56L${-10 + d} 12z" fill="${WIT}" ${RAND}/><path d="M${-34 + d} -12H${-10 + d}V12H${-34 + d}z" fill="#e2b48c" ${RAND}/><path d="M${-60} -26H-22V-18H-52V18H-22V26H-60z" fill="${GRIJS}" ${RAND}/><path d="M-52 -7H-18V7H-52z" fill="${GRIJS}" ${RAND}/>`; };
const wind = r => Array.from({ length: r.n }, (_, i) => `<path d="M${-r.b / 2} ${f((i - (r.n - 1) / 2) * r.d)}h${r.b}" stroke="${r.k}" stroke-width="4" stroke-linecap="round"/>`).join('');
const golven = r => [0, 1, 2, 3].map(i => { const u = (klok.s * .7 + i / 4) % 1; return `<path d="M-30 ${f(-u * r.h)}q30 -14 60 0" fill="none" stroke="${VAK}" stroke-width="3" opacity="${f(1 - u * .7)}"/>`; }).join('');
const S = { soorten: { staafm, veld, kompas, aarde, wissel, spijker, schakel, conus, wind, golven } };

film('mg-veld', 'Een staafmagneet met veldlijnen. Bij de polen liggen ze dicht bij elkaar. Ook tussen de lijnen is er veld.', 230, {},
  ['Rond een magneet is een veld. Je kunt het niet zien.', { v: ['blok', 180, 115, { b: 330, h: 210, k: '#fdeee6', rond: 40 }], m: ['staafm', 180, 115, {}] }],
  ['Daarom tekenen we lijnen. De pijltjes zeggen welke kant een kompas op wijst.', { v: ['blok', 180, 115, { b: 330, h: 210, k: '#fdeee6', rond: 40 }], l: ['veld', 180, 115, {}], m: ['staafm', 180, 115, {}] }],
  ['Bij de polen liggen de lijnen dicht op elkaar: daar is het veld sterk. Tussen twee lijnen is er ook gewoon veld.', { v: ['blok', 180, 115, { b: 330, h: 210, k: '#fdeee6', rond: 40 }], l: ['veld', 180, 115, {}], m: ['staafm', 180, 115, {}], c: ['bol', 238, 115, { r: 30, k: 'none' }], t: T(300, 120, 'sterk', { m: 17 }), q: ['kompas', 180, 68, { h: 180, r: 11 }] }], S);
film('mg-lijn', 'Een kompas bij een magneet. Zoek de veldlijn, kijk naar het pijltje en zet de naald in die richting.', 230, { l: ['veld', 180, 135, {}], m: ['staafm', 180, 135, {}] },
  ['Er ligt een kompas boven de magneet. Stap 1: zoek de veldlijn die erdoorheen gaat.', { k: ['bol', 180, 54, { r: 22, k: WIT }] }],
  ['Stap 2: kijk naar het pijltje op die lijn. Buiten de magneet gaat het van N naar Z.', { k: ['bol', 180, 54, { r: 22, k: WIT }], p: P(230, 24, -100, 0) }],
  ['Stap 3: de noordpool van de naald (oranje) wijst dezelfde kant op.', { k: ['kompas', 180, 54, { h: 180 }], p: P(230, 24, -100, 0) }], S);
film('mg-aarde', 'De aarde is een magneet. In het noorden zit een magnetische zuidpool. Die trekt de noordpool van een kompas aan.', 225, { a: ['aarde', 150, 118, {}] },
  ['De noordpool van een kompas (oranje) wijst naar het noorden.', { n: T(150, 32, 'noorden'), k: ['kompas', 290, 130, { h: -90 }], p: P(290, 98, 0, -44) }],
  ['Ongelijke polen trekken elkaar aan. In het noorden van de aarde moet dus een magnetische zuidpool zitten!', { n: T(150, 32, 'noorden'), m: ['staafm', 150, 118, { b: 110, draai: 90 }], k: ['kompas', 290, 130, { h: -90 }] }],
  ['Die plek ligt niet precies op de Noordpool van de kaart. Elk jaar schuift hij een stukje op.', { n: L(150, 40, 0, 156, { streep: 1 }), m: ['staafm', 150, 118, { b: 110, draai: 82 }], k: ['kompas', 290, 130, { h: -90 }] }], S);
film('mg-wissel', 'Een elektromagneet op wisselstroom. De polen wisselen steeds, maar de spijker blijft hangen.', 210, {},
  ['Een elektromagneet op wisselstroom. De polen wisselen steeds. In het echt gaat dat veel sneller.', { w: ['wissel', 180, 80, {}] }],
  ['IJzer wordt door een noordpool én door een zuidpool aangetrokken. De spijker valt dus niet.', { w: ['wissel', 180, 80, {}], s: ['spijker', 226, 138, {}] }],
  ['Tussendoor is de magneet telkens heel even zwak. Daardoor trilt en bromt het apparaat soms.', { w: ['wissel', 180, 80, {}], s: ['spijker', 226, 138, { tril: 3 }], t: T(120, 170, 'brrrr', { m: 20 }) }], S);
film('mg-relais', 'Twee losse kringen. Een elektromagneet in kring 1 trekt het contact van kring 2 dicht. Dan draait de motor.', 230, {
  a: ['pad', 100, 180, { d: 'M-60 -40H60V20H-60z', b: 2.5 }], b: ['pad', 100, 50, { d: 'M-60 0V-36H190V0H60', b: 2.5 }] },
  ['Kring 1 onder, kring 2 boven. Ze raken elkaar niet. Er loopt nog geen stroom.', { s: ['spoel', 100, 140, { n: 6, b: 66, h: 26 }], x: ['batterij', 100, 200, {}], c: ['schakel', 100, 50, { dicht: 0 }], m: ['bol', 290, 50, { r: 22, k: WIT, t: 'M' }] }],
  ['Zet kring 1 aan. De spoel wordt een magneet en trekt het contact boven dicht.', { s: ['spoel', 100, 140, { n: 6, b: 66, h: 26 }], x: ['batterij', 100, 200, {}], c: ['schakel', 100, 50, { dicht: 1 }], m: ['bol', 290, 50, { r: 22, k: WIT, t: 'M' }], i: ['stroom', 0, 0, { p: [[40, 200], [40, 140], [160, 140], [160, 200], [40, 200]], n: 10, v: 40, draad: 0 }], g: ['golven', 100, 114, { h: 40 }] }],
  ['Nu loopt er ook stroom in kring 2 en draait de motor. De stroom is nooit overgesprongen.', { s: ['spoel', 100, 140, { n: 6, b: 66, h: 26 }], x: ['batterij', 100, 200, {}], c: ['schakel', 100, 50, { dicht: 1 }], m: ['bol', 290, 50, { r: 22, k: GEEL, t: 'M' }], i: ['stroom', 0, 0, { p: [[40, 200], [40, 140], [160, 140], [160, 200], [40, 200]], n: 10, v: 40, draad: 0 }], j: ['stroom', 0, 0, { p: [[40, 50], [40, 14], [290, 14], [290, 50], [40, 50]], n: 12, v: 40, draad: 0, k: VAK }] }], S);
film('mg-micro', 'Een luidspreker andersom gebruikt. Je stem laat de conus trillen en er ontstaat een kleine spanning.', 200, { },
  ['Luidspreker: een stroom in de spoel laat de conus trillen. Er komt geluid uit.', { c: ['conus', 150, 100, { tril_: 1 }], g: ['golf', 200, 100, { l: 130, a: 18, w: 30, v: 60 }], t: T(180, 188, 'stroom erin, geluid eruit') }],
  ['Draai het om. Praat tegen de conus. Het geluid laat hem trillen.', { c: ['conus', 150, 100, { tril_: .6 }], h: ['persoon', 310, 190, { g: 1.9 }], g: ['golf', 200, 100, { l: 80, a: 14, w: 26, v: -50 }] }],
  ['De spoel beweegt dan bij de magneet. Er ontstaat een kleine spanning. Je hebt een microfoon!', { c: ['conus', 150, 100, { tril_: .6 }], h: ['persoon', 310, 190, { g: 1.9 }], g: ['golf', 200, 100, { l: 80, a: 14, w: 26, v: -50 }], m: ['meter', 46, 100, { v: .7, t: 'V' }] }], S);
const op = (x, v, m = {}) => ({ s: ['spoel', 150, 90, { n: 7, b: 110, h: 60 }], v: ['meter', 300, 100, { v, t: 'V' }], m: ['staafm', x, 90, { b: 80 }], ...m });
film('mg-opwekken', 'Een magneet stil in een spoel geeft geen spanning. Beweegt de magneet, dan slaat de meter uit.', 190, {},
  ['De magneet ligt stil in de spoel. Hoe sterk hij ook is: de meter staat in het midden, op nul.', op(150, .5)],
  ['Haal de magneet snel weg. Het veld in de spoel verandert. De meter slaat uit.', op(60, .92, { p: P(100, 150, -70, 0) })],
  ['Ligt hij weer stil, dan verandert er niets meer. De spanning is weg.', op(50, .5)],
  ['Duw hem er snel weer in: de meter slaat uit naar de andere kant. Het gaat dus om de verandering.', op(150, .08, { p: P(40, 150, 90, 0) })], S);
const trafo = (a, b) => ({ k: ['pad', 180, 100, { d: 'M-80 -70H80V70H-80zM-44 -40V40H44V-40z', k: GRIJS }], a: ['wind', 118, 100, { n: 3, b: 52, d: 16, k: '#b4632a' }], b: ['wind', 242, 100, { n: 12, b: 52, d: 6, k: '#2b6cb0' }], ta: T(44, 96, a), tb: T(316, 96, b) });
film('mg-trafo', 'Een transformator met links 300 en rechts 1200 windingen. Rechts is de spanning ook vier keer zo groot.', 205, {},
  ['Links 300 windingen, rechts 1200. (We tekenen er minder.)', trafo('300', '1200')],
  ['Hoeveel keer zoveel? 1200 : 300 = 4 keer.', { ...trafo('300', '1200'), t: T(180, 196, '4 keer zoveel windingen', { m: 17 }) }],
  ['Links staat 24 V. Dan staat er rechts ook 4 keer zoveel: 24 × 4 = 96 V.', { ...trafo('24 V', '96 V'), t: T(180, 196, '4 keer zoveel spanning', { m: 17 }) }], S);
const lader = x => ({ l: ['blok', 180, 176, { b: 150, h: 20, k: GRIJS, rond: 8 }], sl: ['wind', 180, 176, { n: 1, b: 70, d: 6, k: '#b4632a' }], g: ['golven', 180, 160, { h: 40 }], t: ['blok', x, 104, { b: 170, h: 18, k: '#3b4660', rond: 8 }], st: ['wind', x, 104, { n: 1, b: 70, d: 6, k: '#8ec5ff' }] });
film('mg-laden', 'Een telefoon op een draadloze oplader. In allebei zit een spoel. Alleen het veld gaat over.', 205, {},
  ['In de oplader zit een spoel met wisselstroom. Die maakt een veld dat steeds verandert.', { l: lader(180).l, sl: lader(180).sl, g: lader(180).g, tl: T(180, 40, 'oplader', { m: 17 }) }],
  ['In je telefoon zit de tweede spoel. Het veld gaat erdoorheen en wekt daar spanning op. Er is geen draad.', { ...lader(180), b: ['batterij', 180, 60, {}], q: P(180, 94, 0, -16) }],
  ['Leg je de telefoon scheef, dan mist hij een deel van het veld. Hij laadt slecht.', { ...lader(262), tl: T(180, 40, 'laadt slecht', { m: 17 }) }], S);
const kabel = (u, i, n, w) => ({ k: ['blok', 180, 100, { b: 300, h: 44, k: w, rond: 20 }], s: ['stroom', 0, 0, { p: [[36, 100], [324, 100]], n, v: 45, draad: 0, r: 6 }], a: T(100, 50, u, { m: 19 }), b: T(260, 50, i, { m: 19 }), c: T(180, 174, '100 W', { m: 20 }) });
film('mg-kabel', 'Drie keer 100 watt door een kabel. Bij een hogere spanning is de stroom kleiner en blijft de kabel koeler.', 195, {},
  ['100 W bij 10 V: er loopt 10 A. Veel stroom. De kabel wordt warm.', kabel('10 V', '10 A', 24, '#ef8a5a')],
  ['100 W bij 100 V: er loopt 1 A. De kabel wordt veel minder warm.', kabel('100 V', '1 A', 8, '#fbdccb')],
  ['100 W bij 1000 V: er loopt 0,1 A. Er gaat bijna geen energie verloren.', kabel('1000 V', '0,1 A', 2, WIT)], S);
