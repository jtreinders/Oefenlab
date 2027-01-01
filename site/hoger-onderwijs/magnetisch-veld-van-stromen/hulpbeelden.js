/* Animaties onder de hulpknoppen van Magnetisch veld van stromen (LABSTIJL.md §7a). De teksten staan in uitleghulp.js. */
import {film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, GROEN, f} from '../../natuurkunde/hulpbouw.js';
const {sin, cos, PI, max, min} = Math, TAU = 2 * PI, rij = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');
/* Draaikolk: water dat om een paal draait. */
const kolk = r => rij(4, j => rij(5 + j * 3, i => { const R = 24 + j * 20, h = TAU * i / (5 + j * 3) - klok.s * 44 / R * (r.om || 1); return `<circle cx="${f(R * cos(h))}" cy="${f(R * sin(h))}" r="3.4" fill="${BLAUW}"/>`; })) + `<circle r="9" fill="${VAK}" ${RAND}/>`;
/* Wandelaar op een rondje; wind = pijl die meeduwt of tegenwerkt. */
const rondje = r => { const h = -klok.s * .9, x = r.R * cos(h), y = r.R * sin(h); return `<circle r="${r.R}" fill="none" stroke="${INKT}" stroke-width="2.5" stroke-dasharray="7 5"/><circle cx="${f(x)}" cy="${f(y)}" r="9" fill="#f3d3b3" ${RAND}/>`; };
/* Kompasnaald die naar het noorden draait. */
const naald = r => { const u = min(1, klok.s % 5 / 3.4), h = (r.van || 70) * (1 - u) * (1 + .25 * sin(u * 9) * (1 - u)); return `<g transform="rotate(${f(-h)})"><path d="M0 -10L62 0L0 10z" fill="${VAK}" ${RAND}/><path d="M0 -10L-62 0L0 10z" fill="${BLAUW}" ${RAND}/><circle r="4" fill="#fff" ${RAND}/></g>`; };
/* Ui: lagen; n lagen gekleurd. */
const ui = r => rij(5, i => { const j = 5 - i; return `<circle r="${j * 16}" fill="${j <= r.n ? '#f6c9a8' : '#fff'}" ${RAND}/>`; });
/* Rij windingen met een raam. */
const rijw = r => rij(12, i => `<circle cx="${-154 + i * 28}" r="11" fill="${Math.abs(-154 + i * 28 - (r.q || 0)) < r.b / 2 ? VAK : '#fff'}" ${RAND}/>`) + `<rect x="${f((r.q || 0) - r.b / 2)}" y="-30" width="${r.b}" height="60" fill="none" stroke="#7a3fa0" stroke-width="4"/>`;
const S = {soorten: {kolk, rondje, naald, ui, rijw}};
film('mv-kolk', 'Water draait om een paal, zoals het magnetische veld om een draad.', 200, {},
  ['Denk aan water dat om een paal draait. Dichtbij stroomt het snel, verder weg langzamer.', {k: ['kolk', 180, 100, {}]}],
  ['Loop een rondje om de paal, met de stroom mee. Je hebt het hele rondje stroming mee.', {k: ['kolk', 180, 100, {}], r: ['rondje', 180, 100, {R: 64}]}],
  ['Loop een rondje naast de paal. Soms heb je stroming mee, soms tegen. Samen is dat nul.', {k: ['kolk', 110, 100, {}], r: ['rondje', 285, 100, {R: 40}]}], S);
film('mv-ui', 'Een ui met lagen: een grotere kring vangt meer lagen, tot de ui op is.', 200, {},
  ['Zie een dikke draad als een ui. Door elke laag loopt een deel van de stroom. Een kleine kring vangt weinig.', {u: ['ui', 180, 100, {n: 2}], c: ['pad', 180, 100, {d: 'M-34 0A34 34 0 1 1 34 0A34 34 0 1 1 -34 0', r: '#7a3fa0', b: 4}]}],
  ['Een grotere kring vangt meer lagen. Het oppervlak groeit sneller dan de omtrek.', {u: ['ui', 180, 100, {n: 4}], c: ['pad', 180, 100, {d: 'M-66 0A66 66 0 1 1 66 0A66 66 0 1 1 -66 0', r: '#7a3fa0', b: 4}]}],
  ['Buiten de ui komt er geen stroom meer bij. De kring wordt wel langer, dus het veld wordt zwakker.', {u: ['ui', 180, 100, {n: 5}], c: ['pad', 180, 100, {d: 'M-95 0A95 95 0 1 1 95 0A95 95 0 1 1 -95 0', r: '#7a3fa0', b: 4}]}], S);
film('mv-raam', 'Een raam over een rij windingen: een twee keer zo breed raam vangt twee keer zoveel windingen.', 150, {},
  ['Dit is één kant van een spoel. Het paarse raam is de kring. Er vallen vier windingen in.', {r: ['rijw', 180, 75, {b: 112}]}],
  ['Maak het raam twee keer zo breed. Nu vallen er acht windingen in. De zijde is ook twee keer zo lang.', {r: ['rijw', 180, 75, {b: 224}]}],
  ['Stroom gedeeld door lengte blijft dus gelijk. Alleen het aantal windingen per meter telt.', {r: ['rijw', 180, 75, {b: 112, q: 56}], t: T(180, 138, 'windingen per meter: gelijk', {m: 15})}], S);
film('mv-kompas', 'Een kompasnaald draait naar het veld en blijft daar staan.', 190, {a: P(60, 30, 240, 0, {k: GROEN}), b: P(60, 160, 240, 0, {k: GROEN})},
  ['Een kompasnaald staat scheef in een veld. Het veld duwt de noordpool naar rechts en de zuidpool naar links.', {n: ['naald', 180, 95, {van: 70}]}],
  ['De naald draait. Hoe dichter bij de richting van het veld, hoe kleiner het moment.', {n: ['naald', 180, 95, {van: 40}]}],
  ['Langs het veld is er geen moment meer. Een winding met stroom doet precies hetzelfde.', {n: ['naald', 180, 95, {van: 0}]}], S);
