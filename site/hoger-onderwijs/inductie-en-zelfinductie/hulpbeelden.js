/* Animaties onder de hulpknoppen van Inductie en zelfinductie (LABSTIJL.md §7a). De teksten staan in uitleghulp.js. */
import {film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, GROEN, f} from '../../natuurkunde/hulpbouw.js';
const {sin, cos, PI, max, min, exp} = Math, rij = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');
/* Bad: kraan en peil. vul = 1: water stijgt; 0: peil vast. */
const bad = r => { const p = r.vul ? 20 + 60 * min(1, (klok.s % 5) / 3.6) : 80; return `<rect x="-70" y="${f(-p)}" width="140" height="${f(p)}" fill="${BLAUW}"/><path d="M-70 -104V0H70V-104" fill="none" stroke="${INKT}" stroke-width="4"/>${r.vul ? `<rect x="-5" y="-124" width="10" height="${f(124 - p)}" fill="${BLAUW}"/>` : ''}<path d="M-24 -138H8V-122" fill="none" stroke="${GRIJS}" stroke-width="9"/>`; };
/* Magneet die door een koperen buis valt; rem = 1: langzaam. */
const val = r => { const T = r.rem ? 4.2 : 1.1, u = min(1, (klok.s % 5) / T), y = -150 * (r.rem ? 1 - u : 1 - u * u); return `<path d="M-20 -140V0M20 -140V0" stroke="${r.rem ? VAK : GRIJS}" stroke-width="7"/><rect x="-11" y="${f(y - 24)}" width="22" height="12" fill="${VAK}" ${RAND}/><rect x="-11" y="${f(y - 12)}" width="22" height="12" fill="${BLAUW}" ${RAND}/>`; };
/* Zware kar die op gang komt of afremt. */
const kar = r => { const t = klok.s % 5, x = r.stop ? 250 * (1 - exp(-t * .9)) : 12 * t * t; return `<g transform="translate(${f(min(250, x))} 0)"><rect x="-34" y="-50" width="68" height="36" rx="4" fill="${VAK}" ${RAND}/><circle cx="-18" cy="-9" r="9" fill="${INKT}"/><circle cx="18" cy="-9" r="9" fill="${INKT}"/></g>`; };
/* Massa aan een veer, heen en weer. */
const veer = r => { const x = 62 * cos(klok.s * 2.2), n = 12, w = 150 + x; return `<path d="M0 0${rij(n, i => `L${f((i + .5) * w / n)} ${i % 2 ? 12 : -12}`)}L${f(w)} 0" fill="none" stroke="${INKT}" stroke-width="3"/><rect x="${f(w)}" y="-24" width="48" height="48" rx="4" fill="${VAK}" ${RAND}/><path d="M0 -40V40" stroke="${INKT}" stroke-width="6"/>`; };
const S = {soorten: {bad, val, kar, veer}};
film('iz-bad', 'Een bad dat volloopt: alleen zolang het peil verandert, stroomt er water bij.', 200, {},
  ['De flux is als het peil in een bad. De spanning is hoe snel het peil verandert.', {b: ['bad', 180, 175, {vul: 1}]}],
  ['Is het bad vol en de kraan dicht, dan verandert het peil niet. Een hoog peil geeft geen spanning.', {b: ['bad', 180, 175, {vul: 0}]}], S);
film('iz-buis', 'Een magneet valt door een plastic buis en door een koperen buis. In de koperen buis valt hij langzaam.', 215, {},
  ['Laat een magneet door een plastic buis vallen. Hij valt gewoon.', {a: ['val', 110, 180, {}], t: T(110, 210, 'plastic', {m: 15})}],
  ['In een koperen buis verandert de flux in het koper. Er gaan stromen lopen die de magneet tegenwerken.', {a: ['val', 110, 180, {}], b: ['val', 250, 180, {rem: 1}], t: T(110, 210, 'plastic', {m: 15}), u: T(250, 210, 'koper', {m: 15})}],
  ['De magneet zakt langzaam. Zou de stroom meehelpen in plaats van tegenwerken, dan kreeg je gratis energie.', {b: ['val', 180, 180, {rem: 1}], u: T(180, 210, 'koper', {m: 15})}], S);
film('iz-kar', 'Een zware kar komt langzaam op gang en stopt ook niet ineens, net als de stroom in een spoel.', 150, {g: ['pad', 180, 120, {d: 'M-170 0H170', b: 3}]},
  ['Duw tegen een zware kar. Hij staat eerst bijna stil en krijgt pas langzaam snelheid. Zo komt de stroom in een spoel op gang.', {k: ['kar', 50, 120, {}]}],
  ['Laat de kar los. Hij rijdt nog een stuk door. Een spoel houdt de stroom ook nog even in stand.', {k: ['kar', 50, 120, {stop: 1}]}],
  ['Stop je de kar in één klap, dan is de kracht enorm. Onderbreek je de stroom in één klap, dan is de spanning enorm.', {k: ['blok', 120, 95, {b: 68, h: 36, k: VAK}], m: ['blok', 172, 82, {b: 20, h: 76, k: GRIJS}], p: P(290, 88, -96, 0, {k: BLAUW})}], S);
film('iz-veer', 'Een blok aan een veer gaat heen en weer. Zo gaat de energie in een LC-kring heen en weer.', 130, {},
  ['Een blok aan een veer trilt. Is de veer uitgerekt, dan zit de energie in de veer. Zo zit de energie in een geladen condensator.', {v: ['veer', 50, 65, {}]}],
  ['In het midden is de veer slap, maar heeft het blok snelheid. Zo is de condensator leeg en de stroom het grootst.', {v: ['veer', 50, 65, {}]}],
  ['Een zwaarder blok trilt langzamer. Een grotere zelfinductie ook.', {v: ['veer', 50, 65, {}]}], S);
