/* Animaties onder de hulpknoppen van Wet van Gauss (LABSTIJL.md §7a). De teksten staan in uitleghulp.js. */
import {film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, GROEN, f} from '../../natuurkunde/hulpbouw.js';
const {sin, cos, PI, max, min} = Math, TAU = 2 * PI, rij = (n, fn) => Array.from({length: n}, (_, i) => fn(i)).join('');
/* Sproeier: water gaat naar alle kanten. aan = 0: kraan dicht; stroom = 1: water stroomt van links naar rechts langs. */
const sproei = r => rij(16, i => { const h = TAU * i / 16; return rij(4, j => { const d = 14 + ((klok.s * 34 + j * 24) % 96); return `<circle cx="${f(d * cos(h))}" cy="${f(d * sin(h))}" r="3.2" fill="${BLAUW}"/>`; }); }) + `<circle r="10" fill="${GRIJS}" ${RAND}/>`;
const beek = r => rij(7, i => rij(7, j => { const x = -150 + ((klok.s * 50 + j * 46 + i * 17) % 320), y = -66 + i * 22; return `<path d="M${f(x)} ${y}h16" stroke="${BLAUW}" stroke-width="4" stroke-linecap="round"/>`; }));
const net = r => `<ellipse rx="${r.rx}" ry="${r.ry}" fill="none" stroke="${INKT}" stroke-width="3" stroke-dasharray="8 5"/>`;
/* Lamp met licht dat zich over steeds grotere bollen verdeelt. */
const schil = r => { const d = 12 + (klok.s * 30) % 100; return `<circle r="${f(d)}" fill="none" stroke="${VAK}" stroke-width="${f(max(1, 9 - d / 14))}"/><circle r="9" fill="#ffe28a" ${RAND}/>`; };
/* Mensen in een zaal die zo ver mogelijk van elkaar gaan staan. */
const zaal = r => rij(16, i => { const h = TAU * i / 16, u = r.u, x0 = 26 * cos(i * 2.4) * (.3 + i / 16), y0 = 22 * sin(i * 2.4) * (.3 + i / 16); return `<circle cx="${f(x0 + (128 * cos(h) - x0) * u)}" cy="${f(y0 + (60 * sin(h) - y0) * u)}" r="8" fill="${VAK}" ${RAND}/>`; });
const S = {soorten: {sproei, beek, net, schil, zaal}};
film('wg-sproeier', 'Een sproeier in een net: door het hele net gaat evenveel water als er uit de sproeier komt.', 210, {},
  ['Een sproeier spuit water naar alle kanten. Je hangt er een net omheen.', {s: ['sproei', 180, 105, {}], n: ['net', 180, 105, {rx: 60, ry: 60}]}],
  ['Maak het net groter of platter. Er gaat nog steeds evenveel water doorheen: alles wat uit de sproeier komt.', {s: ['sproei', 180, 105, {}], n: ['net', 180, 105, {rx: 100, ry: 78}]}],
  ['Nu hangt het net in een beek. Er stroomt evenveel water in als uit. Netto is de stroom door het net nul.', {b: ['beek', 180, 105, {}], n: ['net', 180, 105, {rx: 70, ry: 60}]}], S);
film('wg-zaal', 'Mensen in een zaal die zo ver mogelijk uit elkaar gaan staan, komen langs de muur terecht.', 190, {m: ['pad', 180, 95, {d: 'M-145 -76H145V76H-145z', b: 3}]},
  ['Een groep mensen staat midden in een zaal. Iedereen wil zo ver mogelijk van de anderen af.', {z: ['zaal', 180, 95, {u: 0}]}],
  ['Ze lopen uit elkaar.', {z: ['zaal', 180, 95, {u: .6}]}],
  ['Iedereen staat langs de muur. Het midden is leeg. Zo gaat ook lading naar de rand van een metaal.', {z: ['zaal', 180, 95, {u: 1}]}], S);
film('wg-touwtrekken', 'Twee mensen trekken schuin aan een kist. De zijwaartse delen heffen elkaar op.', 190, {k: ['blok', 180, 95, {b: 44, h: 44, k: '#e8c795'}]},
  ['Twee mensen trekken aan een kist. De een trekt schuin omhoog, de ander schuin omlaag.', {a: P(204, 82, 80, -52, {k: VAK}), b: P(204, 108, 80, 52, {k: VAK})}],
  ['Het deel omhoog en het deel omlaag zijn even groot. Die heffen elkaar op.', {a: P(204, 82, 0, -52, {k: BLAUW}), b: P(204, 108, 0, 52, {k: BLAUW})}],
  ['Wat overblijft, is de trekkracht naar rechts. Zo gaat het ook met de velden van twee stukjes staaf.', {a: P(204, 82, 80, 0, {k: VAK}), b: P(204, 108, 80, 0, {k: VAK})}], S);
film('wg-licht', 'Licht van een lamp verdeelt zich over een steeds grotere bol.', 220, {},
  ['Een lamp straalt naar alle kanten. Het licht verdeelt zich over een steeds grotere bol.', {l: ['schil', 130, 110, {}]}],
  ['Twee keer zo ver weg is de bol vier keer zo groot. Het licht is daar vier keer zo zwak.', {l: ['schil', 130, 110, {}], t: T(290, 105, '2 × zo ver', {m: 15}), u: T(290, 127, '4 × zo zwak', {m: 15})}],
  ['Bij een lange lichtbuis verdeelt het licht zich over een cilinder. Die wordt maar twee keer zo groot.', {b: ['pad', 130, 110, {d: 'M-70 -5H70V5H-70z', k: '#ffe28a'}], c: ['pad', 130, 110, {d: 'M-70 -40H70M-70 40H70', r: VAK, b: 5}], d: ['pad', 130, 110, {d: 'M-70 -80H70M-70 80H70', r: VAK, b: 2.5}], t: T(290, 105, '2 × zo ver', {m: 15}), u: T(290, 127, '2 × zo zwak', {m: 15})}], S);
