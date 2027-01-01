/* Animaties onder de hulpknoppen van Maxwell en elektromagnetische golven (LABSTIJL.md §7a). De teksten staan in uitleghulp.js. */
import {film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, GROEN, f} from '../../natuurkunde/hulpbouw.js';
const {sin, cos, PI, max, min} = Math, TAU = 2 * PI, rij = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');
/* Touw met een golf; tot = lengte, knip = zwaarder deel vanaf x. */
const touw = r => { const v = 70, la = 100, n = r.zwaar ? 1.8 : 1, g = r.q ?? 340, w = TAU * v / la, y = x => x < g ? -24 * sin(TAU * x / la - w * klok.s) : -17 * sin(TAU * g / la + TAU * (x - g) * n / la - w * klok.s), p = (a, b) => Array.from({length: Math.round((b - a) / 3) + 1}, (_, i) => `${a + i * 3} ${f(y(a + i * 3))}`).join('L'); return `<path d="M${p(0, r.zwaar ? g : 318)}" fill="none" stroke="${VAK}" stroke-width="4"/>${r.zwaar ? `<path d="M${p(g, 318)}" fill="none" stroke="${INKT}" stroke-width="9"/>` : ''}`; };
/* Hand die het touw op en neer beweegt. */
const hand = r => `<circle cx="-6" cy="${f(r.stil ? 0 : 24 * sin(TAU * 70 / 100 * klok.s))}" r="10" fill="#f3d3b3" ${RAND}/>`;
/* Dominostenen die om de beurt E en B maken. */
const estafette = r => { const u = klok.s * 1.6 % 8; return rij(7, i => { const aan = u > i, k = i % 2 ? BLAUW : VAK; return `<g transform="translate(${i * 48} 0)"><circle r="17" fill="${aan ? k : '#fff'}" ${RAND}/><text y="6" text-anchor="middle" font-size="17" font-weight="700" fill="${aan ? '#fff' : INKT}">${i % 2 ? 'B' : 'E'}</text>${i < 6 ? `<path d="M19 0H27" stroke="${INKT}" stroke-width="3"/>` : ''}</g>`; }); };
/* Bal tegen een plaat: stuitert of blijft plakken. */
const bal = r => { const t = klok.s % 2.4, heen = t < 1, x = heen ? -150 + 138 * t : r.stuit ? -12 - 138 * (t - 1) : -12, s = heen ? 0 : min(1, (t - 1) * 2) * (r.stuit ? 26 : 13); return `<g transform="translate(${f(s)} 0)"><rect x="0" y="-44" width="12" height="88" fill="${GRIJS}" ${RAND}/>${!heen && !r.stuit ? `<circle cx="-11" r="11" fill="${VAK}" ${RAND}/>` : ''}</g>${heen || r.stuit ? `<circle cx="${f(x)}" r="11" fill="${VAK}" ${RAND}/>` : ''}`; };
/* Hek met spijlen; touw dat erdoorheen wil. */
const hek = r => { const a = r.dicht ? 0 : 1, w = TAU * .7, y = (x, q) => q * -26 * sin(TAU * x / 90 - w * klok.s), p = (b, c, q) => Array.from({length: Math.round((c - b) / 3) + 1}, (_, i) => `${b + i * 3} ${f(y(b + i * 3, q))}`).join('L'); return `<path d="M${p(0, 150, 1)}" fill="none" stroke="${VAK}" stroke-width="4"/>${a ? [140, 160].map(x => `<path d="M${x} -56V56" stroke="${INKT}" stroke-width="6"/>`).join('') : [-36, -12, 12, 36].map(q => `<path d="M128 ${q}H172" stroke="${INKT}" stroke-width="6"/>`).join('')}<path d="M${p(150, 312, a)}" fill="none" stroke="${VAK}" stroke-width="4"/>`; };
const S = {soorten: {touw, hand, estafette, bal, hek}};
film('mg-estafette', 'Een estafette: E maakt B, B maakt E, en zo verder.', 110, {},
  ['Een veranderend E maakt een B. Dat B verandert ook en maakt weer een E.', {e: ['estafette', 36, 55, {}]}],
  ['Zo geven de velden elkaar steeds door. Er is geen stof nodig, ook geen lucht.', {e: ['estafette', 36, 55, {}]}], S);
film('mg-touw', 'Een touw dat je op en neer beweegt: de golf gaat vooruit, het touw alleen op en neer.', 130, {},
  ['Houd je een touw stil, dan gaat er geen golf lopen. Zo straalt een lading in rust ook niet.', {h: ['hand', 24, 65, {stil: 1}], l: ['lijn', 24, 65, {dx: 318, dy: 0, k: VAK, d: 4}]}],
  ['Beweeg je hand op en neer. Nu loopt er een golf weg. Een trillende lading doet hetzelfde met het veld.', {t: ['touw', 24, 65, {}], h: ['hand', 24, 65, {}]}], S);
film('mg-bal', 'Een bal die stuitert, duwt twee keer zo hard als een bal die blijft plakken.', 130, {},
  ['Een bal blijft plakken. De plaat krijgt de impuls van de bal.', {b: ['bal', 200, 65, {}]}],
  ['Een bal stuitert terug. De bal keert om, dus de plaat krijgt twee keer zoveel impuls.', {b: ['bal', 200, 65, {stuit: 1}]}], S);
film('mg-hek', 'Een golf in een touw gaat alleen door een hek als de spijlen in de trilrichting staan.', 150, {},
  ['Een touw trilt op en neer. De spijlen staan rechtop. De golf gaat erdoor.', {h: ['hek', 24, 75, {}]}],
  ['Draai het hek een kwart. De spijlen houden de beweging tegen. Achter het hek is het touw stil.', {h: ['hek', 24, 75, {dicht: 1}]}], S);
film('mg-zwaar', 'Een golf gaat van een licht naar een zwaar touw: hij gaat langzamer en wordt korter.', 130, {},
  ['Een licht touw zit vast aan een zwaar touw. Beide trillen even vaak per seconde op en neer.', {t: ['touw', 24, 65, {zwaar: 1, q: 150}], h: ['hand', 24, 65, {}]}],
  ['In het zware touw gaat de golf langzamer. In dezelfde tijd komt hij minder ver. De golflengte is korter.', {t: ['touw', 24, 65, {zwaar: 1, q: 150}], h: ['hand', 24, 65, {}], u: T(260, 122, 'kortere golflengte', {m: 15})}], S);
