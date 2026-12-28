/* Animaties onder de hulpknoppen van Drijven, zweven en zinken (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, rij, letter, INKT, VAK, BLAUW, WIT, GEEL, HUID, f } from '../hulpbouw.js';
const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], P = (x, y, dx, dy) => ['pijl', x, y, { dx, dy }], R = `stroke="${INKT}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`, IJZER = '#8c97a8';
const zee = (peil, k = BLAUW, b = 320) => ['bak', 180, 200, { b, h: peil + 40, peil, k }];
const kub = (id, n, x, y, k, d = 26, per = 2) => rij(n, i => [id + i, ['blok', x + (i % per) * d, y - Math.floor(i / per) * d, { b: d - 2, h: d - 2, k, rond: 2 }]]);
film('dv-wegen', 'Een kubusje water en een kubusje ijzer op een weegschaal. Daarna een groter stuk ijzer: per kubusje blijft het gelijk.', 210, {},
  ['Eén kubusje water en één kubusje ijzer. Ze zijn even groot: 1 cm³.', { w: ['wip', 180, 130, { l: 110, scheef: 0 }], a: ['blok', 90, 112, { b: 28, h: 28, k: BLAUW }], b: ['blok', 270, 112, { b: 28, h: 28, k: IJZER }], ta: T(90, 80, 'water'), tb: T(270, 80, 'ijzer') }],
  ['Het ijzer is bijna 8 keer zo zwaar. Water weegt 1 gram, ijzer 7,9 gram.', { w: ['wip', 180, 130, { l: 110, scheef: 12 }], a: ['blok', 90, 93, { b: 28, h: 28, k: BLAUW }], b: ['blok', 270, 131, { b: 28, h: 28, k: IJZER }], ta: T(90, 62, '1 gram'), tb: T(270, 100, '7,9 gram') }],
  ['Een groter stuk van 8 kubusjes weegt 63 gram. Per kubusje: 63 : 8 = 7,9. Dat getal blijft dus gelijk.', { ...kub('k', 8, 90, 130, IJZER, 30, 4), t: T(280, 90, '63 : 8 = 7,9', { m: 18 }) }]);
const touw = d => ({ l: ['lijn', 70, 78, { dx: 220, dy: 0, d: 4, k: '#8a5a00' }], m: ['blok', 180 + d, 78, { b: 10, h: 22, k: '#c2410c' }], a: ['persoon', 70 + d, 120, { arm: 88 }], a2: ['persoon', 105 + d, 120, { arm: 88 }], b: ['persoon', 290 + d, 120, { arm2: -88, k: BLAUW }], b2: ['persoon', 255 + d, 120, { arm2: -88, k: BLAUW }] });
film('dv-touw', 'Touwtrekken: beide kanten even hard, en het touw staat stil. Een blok in water werkt net zo.', 220, {},
  ['Twee tegen twee. Iedereen trekt hard, maar het touw staat stil. De krachten zijn even groot.', { ...touw(0), t: T(180, 160, 'even hard: stilstand') }],
  ['Een blok in het water werkt net zo. Omhoog en omlaag even groot: het blok blijft op zijn plek.', { z: zee(150), k: ['blok', 180, 120, { b: 44, h: 44, k: VAK }], p: P(180, 98, 0, -40), q: P(180, 142, 0, 40) }],
  ['Is de pijl omlaag langer, dan wint die kant. Het blok zinkt.', { z: zee(150), k: ['blok', 180, 120, { b: 44, h: 44, k: IJZER }], p: P(180, 98, 0, -26), q: P(180, 142, 0, 50) }]);
const dob = (v, t) => ({ z: zee(120), k: ['blok', 180, 80 - 40 + 80 * v, { b: 90, h: 80, k: VAK }], s: ['lijn', 60, 80, { dx: 240, dy: 0, streep: 1 }], t: T(180, 24, t, { m: 18 }) });
film('dv-helft', 'Een blok met dichtheid 0,50 ligt voor de helft onder water, met 0,75 voor driekwart en ijs bijna helemaal.', 215, {},
  ['Dichtheid 0,50. De helft van het blok ligt onder de waterlijn.', dob(.5, '0,50: de helft')],
  ['Dichtheid 0,75. Nu ligt driekwart onder water.', dob(.75, '0,75: driekwart')],
  ['IJs: 0,92. Bijna alles ligt onder water. Zo zie je van een ijsberg alleen het topje.', { ...dob(.92, 'ijs: 0,92'), k: ['blok', 180, 80 - 40 + 80 * .92, { b: 90, h: 80, k: WIT }] }]);
const ligger = r => `<g transform="rotate(${f(r.h)})"><path d="M-8 4H34M-8 4L30 12" fill="none" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/><rect x="-34" y="-6" width="34" height="16" rx="7" fill="${VAK}" ${R}/><circle cx="-46" cy="0" r="10" fill="${HUID}" ${R}/></g>${r.krant ? `<path d="M-22 -4L-14 -26M-14 -26l-16 -14v18l16 14l16 -12v-18z" fill="#fff" ${R}/><path d="M-26 -30l8 7M-26 -24l8 7M-10 -24l8 -6" ${R}/>` : ''}`;
film('dv-dodezee', 'In gewoon water ligt iemand bijna helemaal onder. In de Dode Zee drijft diezelfde persoon hoog en leest een krant.', 200, {},
  ['In gewoon water is je lichaam bijna even zwaar als het water. Je drijft maar net.', { z: zee(110), p: ['ligger', 180, 98, { h: 8 }], t: T(180, 30, 'zoet water: 1,00', { m: 17 }) }],
  ['Het water van de Dode Zee is veel zwaarder: 1,24. Je hoeft minder water opzij te duwen om te drijven.', { z: zee(110, '#7fb0dd'), p: ['ligger', 180, 86, { h: 0 }], t: T(180, 30, 'Dode Zee: 1,24', { m: 17 }) }],
  ['Je ligt nu zo hoog dat je een krant kunt lezen.', { z: zee(110, '#7fb0dd'), p: ['ligger', 180, 86, { h: 0, krant: 1 }], t: T(180, 30, 'Dode Zee: 1,24', { m: 17 }) }], { soorten: { ligger } });
const sub = r => { const y = 24 - 44 * r.vol; return `<path d="M-14 -26v-16h30v16M6 -42v-12h10" fill="#fcd34d" ${R}/><rect x="-85" y="-26" width="170" height="52" rx="26" fill="#fcd34d" ${R}/><rect x="-46" y="-20" width="92" height="40" rx="5" fill="#fff" ${R}/><path d="M-45 19V${f(y - 5)}H45V19z" fill="${r.vol > .02 ? BLAUW : '#fff'}"/><rect x="-46" y="-20" width="92" height="40" rx="5" fill="none" ${R}/>${letter(0, 5, r.t, 15)}<circle cx="-64" r="7" fill="${BLAUW}" ${R}/><circle cx="64" r="7" fill="${BLAUW}" ${R}/>`; };
film('dv-tank', 'Een duikboot met een tank. De tank loopt vol water en de boot zakt. Met perslucht gaat het water er weer uit.', 230, { z: ['bak', 180, 215, { b: 330, h: 175, peil: 145 }] },
  ['In de tank zit lucht. De duikboot is licht voor zijn grootte. Hij drijft.', { d: ['sub', 180, 82, { vol: 0, t: 'lucht' }] }],
  ['De tank gaat open. Er stroomt water in. De boot wordt niet groter, maar wel zwaarder. Hij zakt.', { d: ['sub', 180, 172, { vol: 1, t: 'water' }] }],
  ['Weer omhoog? Dan blaas je lucht in de tank. Het water gaat eruit en de boot wordt lichter.', { d: ['sub', 180, 110, { vol: .2, t: 'lucht' }], p: P(300, 170, 0, -50) }], { soorten: { sub } });
const arm = ['pad', 120, 170, { d: 'M-90 12H20q50 0 62 -14l6 -6q-4 -8 -14 -2l-14 8H-20', k: HUID }], boeken = n => rij(n, i => ['b' + i, ['blok', 165, 152 - i * 13, { b: 74 - (i % 3) * 6, h: 11, k: [VAK, BLAUW, GEEL][i % 3], rond: 2 }]]);
film('dv-boeken', 'Boeken stapelen op een hand. Bij tien boeken is de druk veel groter dan bij één. Bij water werkt het net zo.', 215, {},
  ['Eén boek op je hand. Je voelt het bijna niet.', { h: arm, ...boeken(1) }],
  ['Tien boeken. De onderste drukt nu met het gewicht van alle tien op je hand.', { h: arm, ...boeken(10) }],
  ['Water ligt ook in lagen op je. Hoe dieper je bent, hoe meer lagen er boven je zijn.', { ...rij(8, i => ['l' + i, ['blok', 180, 25 + i * 22, { b: 250, h: 21, k: BLAUW, rond: 0 }]]), v: ['bol', 110, 58, { r: 9, k: VAK }], v2: ['bol', 240, 168, { r: 9, k: VAK }], p: P(110, 20, 0, 24), p2: P(240, 20, 0, 134) }]);
film('dv-diepte', 'Een meetlat onder water. Per meter diepte komt er 10 000 pascal bij, tot 40 000 op 4 meter.', 230, { z: ['bak', 130, 215, { b: 200, h: 200, peil: 180 }], ...rij(5, i => ['m' + i, T(52, 41 + i * 40, i + ' m', { m: 14 })]) },
  ['1 meter diep: 1000 · 10 · 1 = 10 000 Pa.', { d: ['bol', 150, 75, { r: 10, k: VAK }], m: ['meter', 290, 90, { v: .2, t: '10 000 Pa' }] }],
  ['Elke meter dieper komt er evenveel bij. Op 2 meter is het 20 000 Pa.', { d: ['bol', 150, 115, { r: 10, k: VAK }], m: ['meter', 290, 90, { v: .4, t: '20 000 Pa' }] }],
  ['Op 4 meter: 1000 · 10 · 4 = 40 000 Pa. Dat is 4 keer zoveel als op 1 meter.', { d: ['bol', 150, 195, { r: 10, k: VAK }], m: ['meter', 290, 90, { v: .8, t: '40 000 Pa' }] }]);
const duw = (n, x0, y) => rij(n, i => ['p' + i, P(x0 + (i % 4) * 30, y + Math.floor(i / 4) * 54, 0, 26)]);
film('dv-luik', 'Op elke vierkante meter drukt 20 000 newton. Een luik van een halve vierkante meter krijgt de helft.', 210, {},
  ['Druk 20 000 Pa. Dat betekent: op elke vierkante meter drukt 20 000 N.', { v: ['blok', 180, 110, { b: 132, h: 116, k: BLAUW }], ...duw(8, 135, 62), t: T(180, 195, '1 m²: 20 000 N', { m: 18 }) }],
  ['Het luik is maar de helft: 0,5 m². Er drukt dus ook maar de helft van de kracht op.', { v: ['blok', 180, 83, { b: 132, h: 58, k: VAK }], ...duw(4, 135, 62), t: T(180, 195, '0,5 m²: 10 000 N', { m: 18 }) }],
  ['Dat reken je uit met keer: 20 000 · 0,5 = 10 000 N.', { v: ['blok', 180, 83, { b: 132, h: 58, k: VAK, t: 'luik' }], t: T(180, 160, '20 000 · 0,5 = 10 000 N', { m: 18 }) }]);
film('dv-wegduw', 'Een blok gaat in een volle bak. Het water dat eruit loopt wordt gewogen. Zo hard duwt het water omhoog.', 230, { z: ['bak', 110, 190, { b: 150, h: 122, peil: 120 }], g: ['bak', 270, 190, { b: 90, h: 60, peil: 2 }] },
  ['Een bak tot de rand vol water. Boven het water hangt een blok van 500 cm³.', { k: ['blok', 110, 36, { b: 50, h: 44, k: IJZER, t: '500' }], l: ['lijn', 110, 0, { dx: 0, dy: 14 }] }],
  ['Het blok gaat erin. Er loopt precies 500 cm³ water uit.', { k: ['blok', 110, 130, { b: 50, h: 44, k: IJZER, t: '500' }], l: ['lijn', 110, 0, { dx: 0, dy: 108 }], g: ['bak', 270, 190, { b: 90, h: 60, peil: 38 }], d: ['stroom', 0, 0, { p: [[186, 70], [215, 74], [245, 150]], n: 6, v: 60, draad: 0, r: 4 }], t: T(270, 212, '500 cm³ water') }],
  ['Dat water weegt 5 N. Precies zo hard duwt het water het blok omhoog: 5 N.', { k: ['blok', 110, 130, { b: 50, h: 44, k: IJZER, t: '500' }], l: ['lijn', 110, 0, { dx: 0, dy: 108 }], g: ['bak', 270, 190, { b: 90, h: 60, peil: 38 }], t: T(270, 212, 'weegt 5 N'), p: P(72, 156, 0, -56), tp: T(48, 134, '5 N') }]);
