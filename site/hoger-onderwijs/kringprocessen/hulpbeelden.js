/* Animaties onder de hulpknoppen van Kringprocessen (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../../natuurkunde/hulpbouw.js. */
import {film, klok, T, RAND, INKT, VAK, BLAUW, GRIJS, f} from '../../natuurkunde/hulpbouw.js';
const reeks = (n, g) => Array.from({length: n}, (_, i) => g(i)).join('');
/* Geldbuidel: u = munten die erin zitten, erbij en eraf. */
const buidel = r => { const u = Math.min(1, (klok.s % 5) / 2.6), n = Math.round(4 + (r.bij - (r.af || 0)) * u); return `<path d="M-46 0Q-58 -62 -18 -76H18Q58 -62 46 0Z" fill="#f3e3c8" ${RAND}/><path d="M-20 -76Q0 -66 20 -76" fill="none" ${RAND}/>${reeks(n, i => `<circle cx="${-26 + (i % 4) * 17}" cy="${-12 - Math.floor(i / 4) * 17}" r="7.5" fill="#f4b03c" ${RAND}/>`)}${u < 1 ? reeks(r.bij, i => `<circle cx="${f(-130 + 90 * u + i * 9)}" cy="-50" r="7.5" fill="${VAK}" ${RAND}/>`) + reeks(r.af || 0, i => `<circle cx="${f(54 + 80 * u + i * 9)}" cy="-50" r="7.5" fill="${BLAUW}" ${RAND}/>`) : ''}`; };
/* Berg met twee routes van A naar B. */
const berg = r => { const p = r.lang ? [[0, 0], [30, -46], [66, -20], [104, -76], [150, -40], [180, -84], [220, -60]] : [[0, 0], [110, -30], [220, -60]], u = Math.min(1, (klok.s % 5) / 3.6) * (p.length - 1), i = Math.min(p.length - 2, Math.floor(u)), w = u - i, q = [0, 1].map(j => p[i][j] + (p[i + 1][j] - p[i][j]) * w); return `<path d="M-20 0L${p.map(a => a.join(' ')).join('L')}L240 -60V30H-20z" fill="#dfe8d8"/><path d="M${p.map(a => a.join(' ')).join('L')}" fill="none" stroke="${INKT}" stroke-width="2.5"/><circle cx="${f(q[0])}" cy="${f(q[1] - 9)}" r="8" fill="${VAK}" ${RAND}/>`; };
/* Fietspomp: de zuiger gaat snel omlaag, de lucht wordt warm. */
const pomp = r => { const u = Math.abs(Math.sin(klok.s * r.v)), h = 96 - 62 * u; return `<rect x="-22" y="${f(-h)}" width="44" height="${f(h)}" fill="${VAK}" fill-opacity="${f(r.warm ? .15 + .8 * u : .2)}"/><path d="M-22 -104V0H22V-104" fill="none" stroke="${INKT}" stroke-width="4"/><rect x="-20" y="${f(-h - 9)}" width="40" height="9" fill="${GRIJS}" ${RAND}/><path d="M0 ${f(-h - 9)}V${f(-h - 46)}M-26 ${f(-h - 46)}H26" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/>${r.warm ? '' : reeks(3, i => { const q = (klok.s * .6 + i / 3) % 1; return `<path d="M${f(30 + 34 * q)} ${-14 - i * 16}h10" stroke="${INKT}" stroke-width="3" stroke-linecap="round"/>`; })}`; };
/* Waterrad: hoe groter het hoogteverschil, hoe meer arbeid. */
const rad = r => { const h = r.val; return `<path d="M-90 ${-h}H-22" stroke="#4d8fe0" stroke-width="10"/><path d="M26 30V${f(30 + 6)}H110" fill="none" stroke="#4d8fe0" stroke-width="10"/>${reeks(6, i => { const q = (klok.s * .9 + i / 6) % 1; return `<circle cx="${f(-22 + 6 * q)}" cy="${f(-h + (h + 20) * q * q)}" r="5" fill="${BLAUW}" ${RAND}/>`; })}<g transform="rotate(${f(klok.s * r.v)})">${reeks(8, i => `<path d="M0 0L${f(30 * Math.cos(i * .785))} ${f(30 * Math.sin(i * .785))}" stroke="${INKT}" stroke-width="5"/>`)}<circle r="20" fill="${VAK}" ${RAND}/></g>`; };
/* Emmers water omhoog dragen: pompen tegen de natuurlijke richting in. */
const trap = () => { const u = (klok.s * .3) % 1, x = -80 + 170 * u, y = -70 * u; return `<path d="M-110 0H-80${reeks(7, () => 'v-10h24')}h40V20H-110z" fill="#e2d5c3" ${RAND}/><path d="M${f(x - 12)} ${f(y - 30)}l4 20h16l4 -20z" fill="${BLAUW}" ${RAND}/><path d="M${f(x - 12)} ${f(y - 30)}Q${f(x)} ${f(y - 54)} ${f(x + 12)} ${f(y - 30)}" fill="none" stroke="${INKT}" stroke-width="2.5"/>`; };
const S = {soorten: {buidel, berg, pomp, rad, trap}};
film('kp-buidel', 'Een buidel met munten. Er komen munten bij en er gaan munten uit.', 160, {},
  ['In een buidel zitten munten. Warmte erin is geld dat je krijgt. De buidel wordt voller.', {b: ['buidel', 180, 130, {bij: 4}]}],
  ['Nu krijg je weer 4 munten, maar je geeft er ook 3 uit. Er komt maar 1 munt bij. Dat is ΔU = Q − W.', {b: ['buidel', 180, 130, {bij: 4, af: 3}]}], S);
film('kp-berg', 'Twee routes van A naar B op een berg. Het hoogteverschil is gelijk, de lengte niet.', 170, {a: T(50, 138, 'A'), b: T(298, 62, 'B')},
  ['Je loopt van A naar B. De korte route gaat gelijkmatig omhoog.', {r: ['berg', 64, 130, {}]}],
  ['De lange route gaat op en neer. Je loopt veel verder, maar B ligt nog steeds even hoog boven A.', {r: ['berg', 64, 130, {lang: 1}]}], S);
film('kp-pomp', 'Een fietspomp die langzaam of snel wordt ingedrukt.', 180, {},
  ['Druk een fietspomp langzaam in. De warmte kan door de wand weg. De lucht blijft even warm.', {p: ['pomp', 180, 165, {v: .5}]}],
  ['Druk je snel, dan is daar geen tijd voor. Alle arbeid blijft als inwendige energie in de lucht. De pomp wordt warm.', {p: ['pomp', 180, 165, {v: 2.4, warm: 1}]}], S);
film('kp-rad', 'Water valt op een waterrad. Een groter hoogteverschil geeft meer arbeid.', 180, {},
  ['Een waterrad levert arbeid doordat water van hoog naar laag valt. Bij een klein hoogteverschil is dat weinig.', {r: ['rad', 170, 130, {val: 46, v: 60}]}],
  ['Bij een groot hoogteverschil levert dezelfde hoeveelheid water meer. Bij een motor is het temperatuurverschil wat de hoogte hier is.', {r: ['rad', 170, 130, {val: 100, v: 170}]}], S);
film('kp-trap', 'Een emmer water gaat een trap op. Dat kost arbeid.', 150, {},
  ['Water stroomt vanzelf omlaag. Wil je het boven hebben, dan moet je het dragen. Dat kost arbeid.', {t: ['trap', 180, 115, {}]}],
  ['Een koelkast draagt zo warmte van koud naar warm. Hoe kleiner het verschil, hoe minder arbeid.', {t: ['trap', 180, 115, {}]}], S);
