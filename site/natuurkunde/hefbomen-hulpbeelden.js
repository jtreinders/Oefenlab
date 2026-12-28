/* Animaties onder de hulpknoppen van Hefbomen en katrollen (LABSTIJL.md §7a). De teksten staan in hefbomen-uitleghulp.js, de bouwstenen in hulpbouw.js. */
import { film, T, P } from './hulpbouw.js';
const plank = { b: ['wip', 180, 130, { l: 280, scheef: 0 }] };
film('hk-arm', 'Links 300 newton op 0,4 meter. Rechts 150 newton op 0,8 meter. Links en rechts is het moment 120 newtonmeter.', 215, plank,
  ['Links drukt 300 N op 0,4 m van het draaipunt. Reken eerst uit: 300 × 0,4 = 120 N·m.', { a: P(120, 50, 0, 74), ta: T(120, 40, '300 N', { m: 18 }), la: P(180, 156, -58, 0, { k: '#2b6cb0' }), ma: T(140, 178, '0,4 m', { m: 16 }) }],
  ['Rechts moet dus ook 120 N·m zijn. Daar werkt maar 150 N. De arm moet langer.', { a: P(120, 50, 0, 74), ta: T(120, 40, '300 N', { m: 18 }), la: P(180, 156, -58, 0, { k: '#2b6cb0' }), ma: T(140, 178, '0,4 m', { m: 16 }), c: P(300, 87, 0, 37), tc: T(300, 77, '150 N', { m: 18 }), mc: T(240, 178, '?', { m: 20 }) }],
  ['120 : 150 = 0,8 m. Twee keer zo weinig kracht, twee keer zo lange arm.', { a: P(120, 50, 0, 74), ta: T(120, 40, '300 N', { m: 18 }), la: P(180, 156, -58, 0, { k: '#2b6cb0' }), ma: T(140, 178, '0,4 m', { m: 16 }), c: P(300, 87, 0, 37), tc: T(300, 77, '150 N', { m: 18 }), lc: P(180, 156, 118, 0, { k: '#2b6cb0' }), mc: T(240, 178, '0,8 m', { m: 16 }) }]);
