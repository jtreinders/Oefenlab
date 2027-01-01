/* Animaties onder de hulpknoppen van Wisselstroom met complexe getallen (LABSTIJL.md §7a). De teksten staan in uitleghulp.js. */
import {film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, GROEN, f} from '../../natuurkunde/hulpbouw.js';
const {sin, cos, PI, max, min} = Math, TAU = 2 * PI, rij = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');
/* Reuzenrad met twee bakjes; fi = voorsprong in graden. */
const rad = r => { const h = klok.s * .9, b = (a, k) => `<path d="M0 0L${f(72 * cos(a))} ${f(-72 * sin(a))}" stroke="${INKT}" stroke-width="3"/><circle cx="${f(72 * cos(a))}" cy="${f(-72 * sin(a))}" r="11" fill="${k}" ${RAND}/>`; return `<circle r="72" fill="none" stroke="${GRIJS}" stroke-width="4"/>${b(h, VAK)}${r.fi === undefined ? '' : b(h + r.fi * PI / 180, BLAUW)}${r.licht ? `<path d="M${f(72 * cos(h))} ${f(-72 * sin(h))}H150" stroke="${GRIJS}" stroke-width="2" stroke-dasharray="5 5"/><rect x="146" y="${f(-72 * sin(h) - 6)}" width="26" height="12" rx="3" fill="${VAK}" ${RAND}/><path d="M159 -84V84" stroke="${INKT}" stroke-width="2"/>` : ''}`; };
/* Emmer vullen met een kraan die open en dicht gaat: eerst stroomt het, dan staat het peil hoog. */
const vat = r => { const h = klok.s * 1.2, q = cos(h), p = 46 + 34 * sin(h); return `<path d="M-50 -100V0H50V-100" fill="none" stroke="${INKT}" stroke-width="4"/><rect x="-48" y="${f(-p)}" width="96" height="${f(p - 2)}" fill="${BLAUW}"/><path d="M${q > 0 ? '-95 -14H-62' : '-62 -14H-95'}" stroke="${VAK}" stroke-width="${f(2 + 7 * Math.abs(q))}"/><path d="${q > 0 ? 'M-52 -14L-66 -23V-5z' : 'M-105 -14L-91 -23V-5z'}" fill="${VAK}"/>`; };
/* Schommel met duwtjes; goed = 1: in de maat, de uitslag groeit. */
const schommel = r => { const t = klok.s % 9, A = r.goed ? 10 + 5 * t : 12 + 7 * sin(t * 1.1), a = A * sin(t * 2.6) * PI / 180, x = 110 * sin(a), y = 110 * cos(a); return `<path d="M-60 0H60" stroke="${INKT}" stroke-width="5"/><path d="M0 0L${f(x)} ${f(y)}" stroke="${INKT}" stroke-width="3"/><g transform="translate(${f(x)} ${f(y)}) rotate(${f(-a * 180 / PI)})"><rect x="-20" y="0" width="40" height="7" fill="${VAK}" ${RAND}/><circle cy="-26" r="9" fill="#f3d3b3" ${RAND}/><path d="M0 -17V0" stroke="${INKT}" stroke-width="5"/></g>`; };
/* Cola met schuim: P en Q. */
const glas = r => `<path d="M-34 -120L-28 0H28L34 -120z" fill="#fff" stroke="${INKT}" stroke-width="3"/><path d="M${-28 - r.p * .05} ${-r.p}L-28 0H28L${28 + r.p * .05} ${-r.p}z" fill="#8a4a1c"/>${r.q ? `<path d="M${-28 - r.p * .05} ${-r.p}V${-r.p - r.q}H${28 + r.p * .05}V${-r.p}z" fill="#fff6dc" stroke="${INKT}" stroke-width="1.5"/>` : ''}`;
const S = {soorten: {rad, vat, schommel, glas}};
film('wc-rad', 'Een reuzenrad: de hoogte van een bakje gaat als een sinus op en neer.', 210, {},
  ['Kijk naar één bakje van een reuzenrad. Het draait rond.', {r: ['rad', 130, 105, {}]}],
  ['Let alleen op de hoogte. Die gaat op en neer als een sinus. Zo hoort bij elke sinus een draaiende pijl.', {r: ['rad', 130, 105, {licht: 1}]}],
  ['Een tweede bakje zit een kwart rondje verder. Het is steeds eerder boven. De hoek ertussen verandert nooit.', {r: ['rad', 130, 105, {fi: 90}]}], S);
film('wc-vat', 'Een vat vullen en legen: eerst stroomt het water, daarna staat het peil hoog.', 180, {},
  ['Een condensator lijkt op een vat. De pijl is de stroom, het peil is de spanning.', {v: ['vat', 200, 160, {}]}],
  ['De stroom is het sterkst als het vat half vol is. Is het vat vol, dan is de stroom net nul.', {v: ['vat', 200, 160, {}]}],
  ['De stroom is dus steeds een kwart periode eerder dan het peil.', {v: ['vat', 200, 160, {}]}], S);
film('wc-schommel', 'Een schommel: alleen met duwtjes in de juiste maat wordt de uitslag groot.', 180, {},
  ['Duw je een schommel in een verkeerde maat, dan werk je hem soms tegen. De uitslag blijft klein.', {s: ['schommel', 180, 24, {}]}],
  ['Duw je precies in zijn eigen maat, dan groeit de uitslag bij elk duwtje. Dat is resonantie.', {s: ['schommel', 180, 24, {goed: 1}]}], S);
film('wc-glas', 'Een glas cola: de cola is het werkelijke vermogen, het schuim is het blindvermogen.', 180, {},
  ['Zie het vermogen als een glas cola. De cola is wat je echt gebruikt: P.', {g: ['glas', 130, 160, {p: 74}], t: T(190, 130, 'P: cola', {m: 16, a: 'start'})}],
  ['Het schuim neemt ruimte in, maar je hebt er niets aan. Dat is het blindvermogen Q.', {g: ['glas', 130, 160, {p: 74, q: 38}], t: T(190, 130, 'P: cola', {m: 16, a: 'start'}), u: T(190, 72, 'Q: schuim', {m: 16, a: 'start'})}],
  ['Het glas moet groot genoeg zijn voor allebei. Zo moet een kabel dik genoeg zijn voor S.', {g: ['glas', 130, 160, {p: 74, q: 38}], t: T(190, 104, 'S: het hele glas', {m: 16, a: 'start'})}], S);
