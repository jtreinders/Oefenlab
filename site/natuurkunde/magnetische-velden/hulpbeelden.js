/* Animaties onder de hulpknoppen van Magnetische velden (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, f } from '../hulpbouw.js';
const { sin, cos, min, max, PI } = Math, TAU = 2 * PI, rij = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
/* Schroef van opzij: draait en gaat vooruit (r.v = 1) of terug (−1). */
const schroef = r => { const u = (klok.s % 3) / 3, x = 70 * (r.v > 0 ? u : 1 - u), h = r.v * TAU * 2 * u; return `<g transform="translate(${f(x)} 0)"><rect x="-14" y="-24" width="16" height="48" rx="4" fill="${GRIJS}" ${RAND}/><path d="M-8 ${f(-16 * cos(h))}V${f(16 * cos(h))}" stroke="${INKT}" stroke-width="4"/><path d="M2 -10H86L104 0L86 10H2Z" fill="${GRIJS}" ${RAND}/>${rij(8, i => { const q = ((i / 8 + r.v * 2 * u / 1) % 1 + 1) % 1; return `<path d="M${f(4 + q * 78)} -13l8 26" stroke="${INKT}" stroke-width="3"/>`; })}</g>`; };
/* Emmer of raam in de regen: hoek in graden; regen valt recht omlaag. */
const regen = r => { const h = r.h * PI / 180, L2 = 62; return `${rij(15, i => { const x = -105 + i * 15, y0 = ((klok.s * 90 + i * 47) % 190) - 100, op = Math.abs(x) < L2 * cos(h) ? -x * Math.tan(h) : 999; return y0 > op ? '' : `<path d="M${x} ${f(y0)}v14" stroke="${BLAUW}" stroke-width="3"/>`; })}<path d="M${f(-L2 * cos(h))} ${f(L2 * sin(h))}L${f(L2 * cos(h))} ${f(-L2 * sin(h))}" stroke="${VAK}" stroke-width="7"/>`; };
/* Bal aan een touw, van boven: draait rond, het touw trekt naar het midden. */
const slinger = r => { const h = TAU * .35 * klok.s, x = 66 * cos(h), y = 66 * sin(h); return `<circle r="66" fill="none" stroke="${GRIJS}" stroke-width="2" stroke-dasharray="5 5"/><path d="M0 0L${f(x)} ${f(y)}" stroke="${INKT}" stroke-width="3"/><circle r="8" fill="#f3d3b3" ${RAND}/><path d="M${f(x)} ${f(y)}l${f(-42 * sin(h))} ${f(42 * cos(h))}" stroke="${BLAUW}" stroke-width="4"/><circle cx="${f(x)}" cy="${f(y)}" r="12" fill="${VAK}" ${RAND}/>`; };
/* Douche met weegschaal? Nee: badkuip. v = waterhoogte 0..1, s = pijl die laat zien hoe snel het stijgt. */
const bad = r => { const u = klok.s % 4, v = r.stil ? .7 : min(1, u / r.d), h = 14 + 56 * v, st = r.stil || u > r.d ? 0 : 1 / r.d; return `<path d="M-80 -84V0H80V-84" fill="none" stroke="${INKT}" stroke-width="5"/><rect x="-77" y="${f(-h)}" width="154" height="${f(h - 2)}" fill="${BLAUW}"/><rect x="112" y="${f(-60 * st)}" width="26" height="${f(60 * st)}" fill="${VAK}"/><path d="M104 0H146" stroke="${INKT}" stroke-width="3"/>`; };
const S = { soorten: { schroef, regen, slinger, bad } };
film('mv-schroef', 'Een schroef: draai hem met de klok mee en hij gaat van je af, het hout in.', 170, { w: ['blok', 330, 80, { b: 40, h: 110, k: '#e8c795' }] },
  ['Je draait een schroef in het hout. Hij draait rond en gaat vooruit.', { s: ['schroef', 90, 80, { v: 1 }] }],
  ['Draai je de andere kant op, dan komt hij terug. Vooruit en rond horen altijd bij elkaar.', { s: ['schroef', 90, 80, { v: -1 }] }],
  ['Bij een draad gaat de stroom vooruit en het veld rond, net als bij een schroef.', { s: ['schroef', 90, 80, { v: 1 }], t: T(170, 150, 'vooruit = stroom, rond = veld', { m: 15 }) }], S);
film('mv-bal', 'Een bal aan een touw: het touw trekt naar het midden, de bal blijft even snel.', 190, {},
  ['Je draait een bal aan een touw rond. Het touw trekt steeds naar het midden.', { s: ['slinger', 130, 95, {}] }],
  ['De trekkracht staat dwars op de beweging. De bal verandert van richting, maar blijft even snel.', { s: ['slinger', 130, 95, {}], t: T(270, 90, 'zelfde snelheid', { m: 15 }), u: T(270, 112, 'andere richting', { m: 15 }) }], S);
film('mv-regen', 'Een plank in de regen: plat vangt hij veel druppels, scheef minder, rechtop geen.', 200, {},
  ['Houd een plank plat in de regen. Hij vangt veel druppels.', { r: ['regen', 180, 110, { h: 0 }] }],
  ['Houd hem schuin. Nu vallen er meer druppels langs.', { r: ['regen', 180, 110, { h: 50 }] }],
  ['Houd hem rechtop. Er valt bijna geen druppel meer op. De flux is nul.', { r: ['regen', 180, 110, { h: 88 }] }], S);
film('mv-bad', 'Een bad vult zich snel of langzaam. De staaf laat zien hoe snel het water stijgt.', 170, {},
  ['Een bad loopt langzaam vol. De oranje staaf laat zien hoe snel het water stijgt.', { b: ['bad', 140, 140, { d: 3.6 }] }],
  ['Nu loopt het snel vol. De staaf is hoger. Zodra het bad vol is, zakt de staaf naar nul.', { b: ['bad', 140, 140, { d: 1.4 }] }],
  ['Er zit veel water in, maar er verandert niets. De staaf is nul. Zo is het ook met flux en spanning.', { b: ['bad', 140, 140, { d: 1.4, stil: 1 }] }], S);
