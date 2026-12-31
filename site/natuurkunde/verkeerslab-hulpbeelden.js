/* Animaties onder de hulpknoppen van Remweg en veiligheid (LABSTIJL.md §7a). De teksten staan in verkeerslab-uitleghulp.js, de bouwstenen in hulpbouw.js. */
import { film, T, P, VAK, INKT, GEEL } from './hulpbouw.js';
const as = { ax: P(50, 170, 290, 0, { k: INKT }), ay: P(50, 170, 0, -150, { k: INKT }), ty: T(58, 26, 'kracht', { a: 'start', m: 16 }), tx: T(340, 190, 'tijd', { a: 'end', m: 16 }) };
const blok = (b, h, k = VAK) => ['blok', 60 + b / 2, 170 - h / 2, { b, h, k, rond: 0 }];
film('rv-uitsmeren', 'Twee rechthoeken met even groot oppervlak. Een korte tijd geeft een hoge kracht, een vier keer zo lange tijd een vier keer zo lage kracht.', 205, as,
  ['50 kg gaat van 8 m/s naar 0. Gebeurt dat in 0,02 s, dan is de kracht enorm: 20 000 N.', { b: blok(60, 120), t: T(130, 74, '20 000 N', { a: 'start', m: 18 }), u: T(90, 190, '0,02 s', { m: 16 }) }],
  ['Smeer dezelfde botsing uit over 0,08 s. Vier keer zo lang, dus vier keer zo laag: 5000 N.', { b: blok(240, 30), t: T(180, 130, '5000 N', { m: 18 }), u: T(180, 190, '0,08 s', { m: 16 }) }],
  ['Het vlak is even groot gebleven. Daarom helpt een airbag: je stopt in een langere tijd.', { s: ['blok', 90, 110, { b: 60, h: 120, k: 'none', streep: 1, rond: 0 }], b: blok(240, 30), t: T(200, 130, '5000 N', { m: 18 }), u: T(180, 190, '0,08 s', { m: 16 }) }]);
const glas = { g: ['pad', 180, 170, { d: 'M-38 -90L-30 0H30L38 -90', b: 3 }] };
film('rv-munt', 'Een munt ligt op een kaartje op een glas. Je trekt het kaartje weg en de munt valt in het glas.', 195, glas,
  ['De munt ligt stil op het kaartje.', { k: ['blok', 180, 77, { b: 120, h: 6, k: VAK, rond: 1 }], m: ['blok', 180, 69, { b: 34, h: 8, k: GEEL }] }],
  ['Je trekt het kaartje snel weg. De munt blijft op zijn plaats: traagheid.', { k: ['blok', 296, 77, { b: 120, h: 6, k: VAK, rond: 1 }], m: ['blok', 180, 69, { b: 34, h: 8, k: GEEL }], p: P(276, 50, 50, 0) }],
  ['Daarna valt de munt recht omlaag. Niets nam hem mee opzij.', { k: ['blok', 296, 77, { b: 120, h: 6, k: VAK, rond: 1 }], m: ['blok', 180, 163, { b: 34, h: 8, k: GEEL }] }]);
