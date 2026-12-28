/* Animaties onder de hulpknoppen van Druk (LABSTIJL.md §7a). De teksten staan in druk-uitleghulp.js, de bouwstenen in hulpbouw.js. */
import { film, rij, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, HUID, f } from './hulpbouw.js';
const kruk = () => `<rect x="-70" y="-14" width="140" height="14" rx="4" fill="#c98a4b" ${RAND}/>${[-60, 0, 60].map(x => `<rect x="${x - 6}" y="0" width="12" height="70" fill="#c98a4b" ${RAND}/>`).join('')}`;
const biljet = () => `<rect x="-60" y="-30" width="120" height="60" rx="4" fill="${VAK}" ${RAND}/><text y="9" text-anchor="middle" font-size="26" font-weight="700" fill="${INKT}">€ 10</text>`;
const S = { soorten: { kruk, biljet } };
const hok = (id, n, per, x, y, d, k = WIT, t) => rij(n, i => [id + i, ['blok', x + (i % per) * d, y + Math.floor(i / per) * d, { b: d, h: d, k, rond: 0, ...(t ? { t, m: 14 } : {}) }]]);
film('dr-hokjes', 'Negentig newton op dertig vierkante centimeter. Op elk hokje van 1 vierkante centimeter drukt 3 newton.', 205, {},
  ['Er drukt 90 N op een vlak van 30 cm².', { ...hok('h', 30, 10, 72, 90, 24), p: P(180, 14, 0, 54), t: T(196, 40, '90 N', { a: 'start', m: 19 }) }],
  ['Verdeel de kracht eerlijk over alle hokjes: 90 : 30 = 3 N per hokje.', { ...hok('h', 30, 10, 72, 90, 24, VAK, '3'), t: T(180, 190, '3 N op elke cm²', { m: 19 }) }],
  ['Zo lees je N/cm²: newton per vierkante centimeter. Eerst de newton, dan delen door cm².', { ...hok('h', 30, 10, 72, 90, 24, VAK, '3'), t: T(180, 190, 'p = 90 : 30 = 3 N/cm²', { m: 19 }) }], S);
const drie = (a, b, c, m = {}) => ({ d: ['pad', 180, 106, { d: 'M0 -84L-104 74H104zM-55 0H55M0 0V74', k: WIT }], a: T(180, 88, a, { m: 26 }), b: T(140, 156, b, { m: 26 }), c: T(222, 156, c, { m: 26 }), ...m });
film('dr-wissel', 'Zes gedeeld door twee is drie. Op dezelfde plekken staan F, p en A.', 200, {},
  ['Dit weet je: 3 = 6 : 2. De 6 staat boven.', drie('6', '3', '2')],
  ['Zoek je het bovenste getal? Dan keer je de onderste: 6 = 3 × 2.', drie('6', '3', '2', { o: ['bol', 180, 80, { r: 24, k: 'none' }] })],
  ['F staat op de plek van de 6. Dus F = p · A.', drie('F', 'p', 'A', { o: ['bol', 180, 80, { r: 24, k: 'none' }] })],
  ['Zoek je A? Dan deel je: A = F : p, net als 2 = 6 : 3.', drie('F', 'p', 'A', { o: ['bol', 222, 147, { r: 24, k: 'none' }] })], S);
film('dr-lucht', 'Een vel papier drukt met 0,8 pascal. De lucht drukt van alle kanten met 10 newton op elke vierkante centimeter. Je lichaam drukt terug.', 220, {},
  ['Een vel papier plat op tafel drukt met ongeveer 0,8 Pa. Een pascal is dus heel weinig.', { t: L(50, 130, 260, 0, { d: 6 }), v: ['blok', 180, 123, { b: 150, h: 5, k: WIT, rond: 0 }], p: P(180, 60, 0, 50), n: T(180, 48, '0,8 Pa', { m: 19 }) }],
  ['De lucht drukt met 10 N op elke cm², van alle kanten. Alsof er overal een pak suiker op staat.', { m: ['persoon', 180, 205, { g: 2.6 }], ...rij(3, i => ['l' + i, P(76, 70 + i * 46, 60, 0)]), ...rij(3, i => ['r' + i, P(284, 70 + i * 46, -60, 0)]), n: T(180, 24, '100 000 Pa', { m: 19 }) }],
  ['Je lichaam drukt van binnenuit even hard terug (blauw). Daarom merk je er niets van.', { m: ['persoon', 180, 205, { g: 2.6 }], ...rij(3, i => ['l' + i, P(76, 70 + i * 46, 60, 0)]), ...rij(3, i => ['r' + i, P(284, 70 + i * 46, -60, 0)]), ...rij(3, i => ['a' + i, P(146, 84 + i * 46, -50, 0, { k: '#2b6cb0' })]), ...rij(3, i => ['b' + i, P(214, 84 + i * 46, 50, 0, { k: '#2b6cb0' })]) }], S);
film('dr-geld', 'Eén briefje van 10 euro is evenveel als 1000 centen. Een grote maat geeft een klein getal.', 200, {},
  ['Eén briefje van 10 euro. Een grote maat, dus een klein getal: 1.', { b: ['biljet', 180, 80, {}], t: T(180, 160, '1 briefje', { m: 20 }) }],
  ['Precies evenveel geld in centen. Een kleine maat, dus een groot getal: 1000.', { b: ['biljet', 70, 80, { g: .8 }], ...rij(100, i => ['c' + i, ['bol', 156 + (i % 20) * 10, 58 + Math.floor(i / 20) * 11, { r: 4.5, k: '#d98f55' }]]), t: T(180, 160, '1000 centen', { m: 20 }) }],
  ['Bij oppervlakte ook: 1 dm² is hetzelfde vlak als 100 cm².', { v: ['blok', 90, 80, { b: 110, h: 110, k: VAK, rond: 0, t: '1 dm²', m: 18 }], ...rij(100, i => ['c' + i, ['blok', 216 + (i % 10) * 11, 30 + Math.floor(i / 10) * 11, { b: 11, h: 11, k: WIT, rond: 0 }]]), t: T(266, 160, '100 cm²', { m: 20 }) }], S);
film('dr-stukjes', 'Op elk hokje van 1 vierkante centimeter drukt 1 newton. In een vierkante meter passen er 10000. Samen 10000 newton.', 215, {},
  ['Op 1 cm² drukt 1 N.', { h: ['blok', 180, 100, { b: 34, h: 34, k: VAK, rond: 0, t: '1 N', m: 14 }] }],
  ['Kijk naar een groter stuk. Op elk hokje drukt nog steeds 1 N. De druk is niet veranderd.', hok('q', 35, 7, 78, 32, 34, VAK, '1 N')],
  ['In een hele m² passen 10 000 hokjes. Samen 10 000 N op 1 m², dus 10 000 Pa.', { v: ['blok', 110, 105, { b: 170, h: 170, k: VAK, rond: 0 }], ...rij(16, i => ['x' + i, L(35 + i * 10, 20, 0, 170, { d: .7 })]), ...rij(16, i => ['y' + i, L(25, 30 + i * 10, 170, 0, { d: .7 })]), t: T(212, 90, '10 000 × 1 N', { a: 'start', m: 17 }), u: T(212, 122, 'op 1 m²', { a: 'start', m: 17 }) }], S);
film('dr-kruk', 'Een krukje van 5 kilogram op drie poten. De kracht is 50 newton en de poten samen zijn 24 vierkante centimeter.', 215, { k: ['kruk', 180, 80, {}], g: L(40, 152, 280, 0) },
  ['Een krukje van 5 kg. Dat is een massa. In de formule hoort een kracht: 5 × 10 = 50 N.', { p: P(180, 10, 0, 50), t: T(196, 40, '50 N', { a: 'start', m: 19 }) }],
  ['De drie poten dragen het krukje samen. Elke poot is 8 cm². Samen: 3 × 8 = 24 cm².', { ...rij(3, i => ['v' + i, T(120 + i * 60, 178, '8 cm²', { m: 16 })]), t: T(180, 206, '3 × 8 = 24 cm²', { m: 18 }) }],
  ['Reken je met één poot, dan komt er een drie keer te grote druk uit.', { v0: T(120, 178, '8 cm²', { m: 16 }), c: ['bol', 120, 150, { r: 20, k: 'none' }], x: ['oordeel', 180, 190, { ja: 0 }], t: T(200, 198, '3 keer te groot', { a: 'start', m: 17 }) }], S);
