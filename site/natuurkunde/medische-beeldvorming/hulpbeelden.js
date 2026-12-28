/* Animaties onder de hulpknoppen van Medische beeldvorming (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, klok, T, INKT, VAK, BLAUW, GRIJS, GEEL, GROEN, HUID, BRUIN, f } from '../hulpbouw.js';
const RAND = `stroke="${INKT}" stroke-width="1.6" stroke-linejoin="round"`, rij = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join(''), mod = (x, m) => (x % m + m) % m, { sin, cos, PI, abs } = Math;
const HAND = 'M-16 34V8L-30 -8Q-32 -16 -24 -14L-15 -4V-36Q-11 -42 -7 -36V-10V-42Q-3 -48 1 -42V-10V-38Q5 -44 9 -38V-8V-28Q13 -34 17 -28V14Q17 22 12 34z';
const hand = r => `<path transform="scale(${f(r.g * 10) / 10})" d="${HAND}" fill="${r.k}" ${r.rand ? RAND : ''}/>`;
const straal = r => rij(7, i => { const h = (i - 3) * .13, d = 40 + mod(klok.s * 70 + i * 13, 40); return `<path d="M${f(d * cos(h))} ${f(d * sin(h))}L${f((d + 18) * cos(h))} ${f((d + 18) * sin(h))}" stroke="${BRUIN}" stroke-width="2.6" stroke-linecap="round"/>`; });
const vel = r => `<rect x="0" y="${f(-r.h / 2)}" width="${f(r.b)}" height="${f(r.h)}" fill="${VAK}" fill-opacity=".85" ${RAND}/>`;
const boom = r => `<rect x="-5" y="-26" width="10" height="26" fill="#b08968" ${RAND}/><circle cy="-48" r="27" fill="${r.k}" ${RAND}/>`;
const oog = r => `<g transform="rotate(${f(r.h)})"><path d="M-16 0Q0 -14 16 0Q0 14 -16 0z" fill="#fff" ${RAND}/><circle r="6" fill="${INKT}"/></g>`;
const boven = r => `<circle r="20" fill="${r.k}" ${RAND}/><circle r="4" fill="#b08968"/>`;
const wand = () => `<path d="M0 0L-8 -40L4 -74L-4 -120H60V0z" fill="${GRIJS}" ${RAND}/>`;
/* Geluid: heen (0–1) en terug (1–2). Staat stil bij de wand als stuk = 1. */
const roep = r => { const u = mod(klok.s * .5, 1), x = r.terug ? r.l * (1 - u) : r.l * u; return rij(3, i => { const q = x - (r.terug ? -1 : 1) * i * 10; return q < 4 || q > r.l ? '' : `<path d="M${f(q)} -16q${r.terug ? -12 : 12} 16 0 32" fill="none" stroke="${r.terug ? VAK : BLAUW}" stroke-width="3" stroke-linecap="round"/>`; }); };
const tol = r => { const a = r.a * PI / 180, h = klok.s * 3.2, x = 62 * sin(a) * cos(h), y = -62 * cos(a) + 10 * sin(a) * sin(h), g = Math.atan2(x, -y) * 180 / PI; return `<ellipse cx="0" cy="${f(-62 * cos(a))}" rx="${f(62 * sin(a))}" ry="${f(10 * sin(a))}" fill="none" stroke="${GRIJS}" stroke-dasharray="4 5"/><g transform="rotate(${f(g)})"><path d="M0 0L-26 -30Q0 -42 26 -30z" fill="${VAK}" ${RAND}/><ellipse cy="-31" rx="26" ry="7" fill="#fbbf9b" ${RAND}/><path d="M0 -34V-62" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/><path d="M${f(20 * cos(klok.s * 9))} -31h4" stroke="${INKT}" stroke-width="3"/></g>`; };
const vliegen = r => rij(26, i => { const a = i * 2.4, d = 5 + 14 * mod(i * .618, 1), px = [70, 190, 250][i % 3], py = [92, 60, 116][i % 3], wx = 20 + mod(i * 83, 280), wy = 20 + mod(i * 47, 130), x = wx + (px + d * cos(a) - wx) * r.u + 3 * sin(klok.s * 2 + i), y = wy + (py + d * sin(a) - wy) * r.u + 3 * cos(klok.s * 2.3 + i); return `<circle cx="${f(x)}" cy="${f(y)}" r="3" fill="#fde047" opacity="${f(.65 + .35 * sin(klok.s * 3 + i))}"/>`; });
const nacht = () => `<rect width="320" height="150" rx="6" fill="#0f1524"/>`;
const ballen = r => { const u = mod(klok.s * .45, 1), l = 104 * Math.min(1, u * 1.4), h = r.h * PI / 180; return [-1, 1].map(s => `<circle cx="${f(s * l * cos(h))}" cy="${f(s * l * sin(h) - 30)}" r="7" fill="${VAK}" ${RAND}/>`).join(''); };
const gieter = r => `<g transform="rotate(${f(r.h)})"><path d="M-22 -14h40v32h-40z" fill="${BLAUW}" ${RAND}/><path d="M18 4L44 -12" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/><path d="M-22 -8q-16 10 0 20" fill="none" stroke="${INKT}" stroke-width="4"/></g>`;
const druppels = r => rij(Math.round(r.n), i => { const y = mod(klok.s * 70 + i * 37, r.h); return `<path d="M${f((mod(i * .618, 1) - .5) * r.b)} ${f(y)}q-4 7 0 9q4 -2 0 -9z" fill="${BLAUW}"/>`; });
const plant = r => `<path d="M0 -20Q-20 -30 -16 -46Q-2 -42 0 -24Q2 -44 18 -46Q20 -28 0 -20z" fill="${GROEN}" ${RAND}/><path d="M-14 -18H14L10 4H-10z" fill="#d08b5b" ${RAND}/>`;
/* Assen met een kromme die steeds halveert; w = 0 (kaal), 1 (opzij) of 2 (ook omlaag). */
const aflees = r => { const X = q => 220 * q / 5, Y = p => -120 * p / 100, w = r.w, a = Math.min(1, w), b = Math.max(0, w - 1); return `<path d="M0 -132V0H232" fill="none" stroke="${INKT}" stroke-width="2.4"/><path d="M${Array.from({ length: 51 }, (_, i) => `${f(X(i / 10))} ${f(Y(100 * .5 ** (i / 10)))}`).join('L')}" fill="none" stroke="${BLAUW}" stroke-width="3.4"/><path d="M0 ${Y(50)}H${f(X(1) * a)}${b ? `V${f(Y(50) * (1 - b))}` : ''}" fill="none" stroke="${VAK}" stroke-width="3.4" stroke-dasharray="6 5"/>${b > .95 ? `<circle cx="${X(1)}" r="6" fill="${VAK}" ${RAND}/>` : ''}`; };
/* Foton (golfje) loopt naar een kern; daarna vertrekken e- en e+. */
const golfje = () => { const x = mod(klok.s * 60, 116); return `<path d="M${Array.from({ length: 15 }, (_, i) => `${f(x + i * 3 - 21)} ${f(7 * sin(i * 1.3))}`).join('L')}" fill="none" stroke="${BRUIN}" stroke-width="3" stroke-linecap="round"/>`; };
const paar = () => { const u = mod(klok.s * .5, 1), x = 116 * u; return [[-1, BLAUW, '−'], [1, VAK, '+']].map(([s, c, t]) => `<path d="M0 0L${f(x)} ${f(s * 52 * u)}" stroke="${GRIJS}" stroke-width="2" stroke-dasharray="4 5"/><circle cx="${f(x)}" cy="${f(s * 52 * u)}" r="10" fill="${c}" ${RAND}/><text x="${f(x)}" y="${f(s * 52 * u + 6)}" font-size="17" font-weight="700" text-anchor="middle" fill="#fff">${t}</text>`).join(''); };
const S = { soorten: { aflees, golfje, paar, hand, straal, vel, boom, oog, boven, wand, roep, tol, vliegen, nacht, ballen, gieter, druppels, plant } };
film('mb-schaduw', 'Een lamp schijnt op een hand. Op de muur staat de schaduw.', 190, { lamp: ['lamp', 34, 92, { aan: 1 }], s: ['straal', 34, 92, {}], muur: ['pad', 270, 12, { d: 'M0 0H70V160H0z', k: '#f8fafc' }] },
  ['Licht gaat niet door je hand. Op de muur komt een donkere schaduw.', { h: ['hand', 160, 96, { g: 1, k: HUID, rand: 1 }], z: ['hand', 306, 92, { g: 1.4, k: '#475569' }] }],
  ['Röntgenstraling gaat er wel deels doorheen. Achter bot komt het minst aan. Op de foto is dat stuk wit.', { h: ['hand', 160, 96, { g: 1, k: HUID, rand: 1 }], b: ['pad', 160, 96, { d: 'M-11 -4V-34M-3 -4V-40M5 -4V-36M13 -2V-26M-12 28V6M-2 28V6M8 28V6', r: '#fff', b: 4 }], m: ['pad', 270, 12, { d: 'M0 0H70V160H0z', k: '#0f1524' }], z: ['hand', 306, 92, { g: 1.4, k: '#64748b' }], y: ['pad', 306, 92, { d: 'M-11 -4V-34M-3 -4V-40M5 -4V-36M13 -2V-26M-12 28V6M-2 28V6M8 28V6', r: '#fff', b: 4, g: 1.4 }] }], S);
film('mb-helft', 'Een vel papier wordt drie keer gehalveerd.', 170, {},
  ['Dit is het hele vel: 100 %.', { v: ['vel', 40, 76, { b: 240, h: 100 }], t: T(160, 156, '100 %') }],
  ['Eén keer halveren. Er is 50 % over.', { v: ['vel', 40, 76, { b: 120, h: 100 }], t: T(100, 156, '50 %') }],
  ['Nog een keer. Er is 25 % over.', { v: ['vel', 40, 76, { b: 60, h: 100 }], t: T(70, 156, '25 %') }],
  ['Derde keer. Er is 12,5 % over. Dat is 1 van de 8 stukken.', { v: ['vel', 40, 76, { b: 30, h: 100 }], t: T(58, 156, '12,5 %') }], S);
film('mb-bomen', 'Twee bomen van bovenaf. Een oog kijkt eerst van voren, dan van opzij.', 210, { a: ['boven', 110, 60, { k: GROEN }], b: ['boven', 110, 116, { k: '#fcd34d' }] },
  ['Van voren zie je maar één boom. De andere staat erachter.', { o: ['oog', 110, 178, { h: 0 }], l: ['pad', 110, 164, { d: 'M0 0V-24', streep: 1 }], z: ['boom', 270, 150, { k: '#fcd34d' }], t: T(270, 184, 'wat je ziet') }],
  ['Loop een kwart rondje. Nu zie je ze allebei. Uit alle beelden samen weet je waar elke boom staat.', { o: ['oog', 34, 88, { h: 90 }], l: ['pad', 52, 88, { d: 'M0 0L32 -24M0 0L32 24', streep: 1 }], z: ['boom', 304, 150, { k: '#fcd34d' }], y: ['boom', 242, 150, { k: GROEN }], t: T(270, 184, 'wat je ziet') }], S);
film('mb-echo', 'Iemand roept naar een rotswand. Het geluid gaat heen en komt terug.', 180, { p: ['persoon', 40, 150, { arm: 120 }], w: ['wand', 290, 150, {}] },
  ['Je roept. Het geluid gaat naar de wand. Dat duurt een halve seconde.', { g: ['roep', 62, 98, { l: 214 }], t: T(170, 40, 'heen: 0,5 s') }],
  ['De echo komt terug. Ook dat duurt een halve seconde. Samen is het 1 seconde.', { g: ['roep', 62, 98, { l: 214, terug: 1 }], t: T(170, 40, 'terug: 0,5 s') }], S);
film('mb-tol', 'Een tol draait rechtop, gaat scheef en komt weer overeind.', 180, { g: ['pad', 40, 152, { d: 'M0 0H240' }] },
  ['De tol draait bijna rechtop. Zo staat een kern in het magneetveld.', { t: ['tol', 160, 150, { a: 6 }] }],
  ['Een tik maakt hem scheef. Bij MRI doet de radiopuls dat.', { t: ['tol', 160, 150, { a: 42 }], p: ['pad', 62, 90, { d: 'M0 0H34M24 -8L34 0L24 8', r: BLAUW, b: 4 }], u: T(76, 72, 'tik') }],
  ['Hij komt weer overeind. Bij een echte kern komt daarbij een signaal vrij.', { t: ['tol', 160, 150, { a: 12 }] }], S);
film('mb-vlieg', 'Vuurvliegjes in het donker. Ze verzamelen zich op drie plekken.', 170, { n: ['nacht', 20, 10, {}] },
  ['De vuurvliegjes vliegen overal. Je ziet nog niets bijzonders.', { v: ['vliegen', 20, 10, { u: 0 }] }],
  ['Ze gaan naar de bloemen. Aan de lichtjes zie je nu waar de bloemen staan.', { v: ['vliegen', 20, 10, { u: 1 }] }], S);
film('mb-ballen', 'Iemand gooit twee ballen tegelijk weg, in tegengestelde richting. Twee anderen vangen ze.', 180, { a: ['persoon', 44, 140, { k: BLAUW, arm: 80 }], c: ['persoon', 316, 140, { k: BLAUW, arm2: -80 }] },
  ['De twee ballen vertrekken tegelijk en gaan precies de andere kant op.', { p: ['persoon', 180, 140, { arm: 80, arm2: -80 }], b: ['ballen', 180, 130, { h: 0 }] }],
  ['Weet je alleen wie de ballen ving? Trek dan een lijn. De gooier stond ergens op die lijn.', { l: ['pad', 58, 100, { d: 'M0 0H244', r: VAK, b: 3, streep: 1 }], t: T(180, 80, 'ergens hier') }], S);
film('mb-gieter', 'Water uit een gieter over één plant en daarna over vier planten.', 190, {},
  ['Al het water gaat naar één plant. Die krijgt veel.', { g: ['gieter', 90, 40, { h: 24 }], d: ['druppels', 140, 52, { n: 16, b: 26, h: 80 }], p: ['plant', 140, 170, {}] }],
  ['Hetzelfde water over vier planten. Elke plant krijgt een kwart. Dosis is ook: energie gedeeld door massa.', { g: ['gieter', 90, 40, { h: 24 }], d: ['druppels', 200, 52, { n: 16, b: 200, h: 80 }], p: ['plant', 110, 170, {}], q: ['plant', 170, 170, {}], r: ['plant', 230, 170, {}], w: ['plant', 290, 170, {}] }], S);
film('mb-aflezen', 'Een kromme die daalt. Bij 50 procent ga je opzij naar de kromme en dan omlaag naar de as.', 180, { p: T(30, 20, '%'), h: T(44, 93, '50', { a: 'end' }) },
  ['Zoek 50 % op de verticale as.', { g: ['aflees', 52, 148, { w: 0 }] }],
  ['Ga recht opzij tot je bij de kromme bent.', { g: ['aflees', 52, 148, { w: 1 }] }],
  ['Ga recht naar beneden. Daar lees je de halveringsdikte af.', { g: ['aflees', 52, 148, { w: 2 }], t: T(96, 172, 'd½') }], S);
film('mb-paar', 'Een foton komt bij een atoomkern. Daarna vliegen een elektron en een positron weg.', 180, { k: ['pad', 170, 90, { d: 'M-13 0a13 13 0 1 0 26 0a13 13 0 1 0 -26 0', k: GRIJS, r: INKT, b: 2 }], n: T(170, 128, 'kern') },
  ['Een foton met heel veel energie komt vlak langs een kern.', { g: ['golfje', 40, 74, {}], t: T(80, 44, 'foton') }],
  ['Het foton is weg. Er zijn nu een elektron en een positron. De energie is massa geworden.', { p: ['paar', 188, 80, {}], t: T(80, 44, 'paar') }], S);
