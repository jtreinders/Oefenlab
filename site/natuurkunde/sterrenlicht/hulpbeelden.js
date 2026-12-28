/* Animaties onder de hulpknoppen van Sterrenlicht (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, klok, T, RAND, INKT, VAK, BLAUW, GRIJS, f } from '../hulpbouw.js';
const rij = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join(''), mod = (x, m) => (x % m + m) % m, { sin, cos, PI } = Math;
const ster = r => `<circle r="${f(r.r + 4 + 2 * sin(klok.s * 3))}" fill="${r.k}" opacity=".3"/><circle r="${r.r}" fill="${r.k}" ${RAND}/>`;
/* Lichtgolf van links naar rechts over lengte l. */
const golfje = r => `<path d="M${Array.from({ length: Math.round(r.l / 3) }, (_, i) => `${i * 3} ${f(9 * sin(2 * PI * (i * 3 - 55 * klok.s) / r.g))}`).join('L')}" fill="none" stroke="${r.k}" stroke-width="3"/>`;
const kijker = r => `<path d="M-8 40l12 -46l12 46" fill="none" stroke="${INKT}" stroke-width="3"/><path d="M-26 -18l56 10l-3 18l-56 -10z" fill="${GRIJS}" ${RAND}/>`;
const vlam = r => { const h = 1 + .08 * sin(klok.s * 9); return `<g transform="scale(1 ${f(h * 10) / 10})"><path d="M0 0Q-26 -26 0 -72Q26 -26 0 0z" fill="#7aa7ea" ${RAND}/><path d="M0 -4Q-11 -18 0 -40Q11 -18 0 -4z" fill="#d6eaf8"/></g><rect x="-10" y="0" width="20" height="34" fill="${GRIJS}" ${RAND}/>`; };
const spijker = r => `<path d="M-90 -5H60L84 0L60 5H-90z" fill="${GRIJS}" ${RAND}/><path d="M-10 -5H60L84 0L60 5H-10z" fill="${r.k}" ${RAND}/><rect x="-97" y="-12" width="8" height="24" rx="2" fill="${GRIJS}" ${RAND}/>`;
/* Schommel: past = 1 groeit de uitslag, anders blijft hij klein. Een hand duwt in zijn eigen tempo. */
const schommel = r => { const c = 7, t = mod(klok.s, c), a = r.past ? 8 + 34 * t / c : 6 + 2 * sin(t * 5.3), w = 2.4, h = a * sin(w * t) * PI / 180, L = 104, x = L * sin(h), y = L * cos(h), dw = r.past ? w : 5.1, d = 12 * Math.max(0, cos(dw * t)); return `<path d="M-58 118L-42 0H42L58 118" fill="none" stroke="${INKT}" stroke-width="4"/><path d="M0 0L${f(x)} ${f(y)}" stroke="${INKT}" stroke-width="2.4"/><g transform="translate(${f(x)} ${f(y)}) rotate(${f(-h * 180 / PI)})"><rect x="-15" y="-2" width="30" height="5" fill="${INKT}"/><rect x="-7" y="-26" width="14" height="24" rx="5" fill="${VAK}" ${RAND}/><circle cy="-34" r="8" fill="#f3d3b3" ${RAND}/></g><g transform="translate(${f(-112 + d)} 84)"><rect x="-30" y="-6" width="34" height="12" rx="5" fill="${BLAUW}" ${RAND}/><circle cx="8" r="8" fill="#f3d3b3" ${RAND}/></g>`; };
const code = r => `<rect width="150" height="96" fill="#fff" ${RAND}/>${r.b.map(([x, w]) => `<rect x="${x}" y="10" width="${w}" height="66" fill="${INKT}"/>`).join('')}${r.scan ? `<path d="M${f(8 + 134 * Math.abs(mod(klok.s * .5, 2) - 1))} 4V84" stroke="#fa1818" stroke-width="3"/>` : ''}`;
const punten = r => `<path d="M0 -150V0H240" fill="none" stroke="${INKT}" stroke-width="2.4"/>${rij(Math.round(r.n), i => { const u = mod(i * .618, 1), z = mod(i * .377, 1) - .5; return `<circle cx="${f(24 + 180 * u)}" cy="${f(-22 - 100 * u + 26 * z)}" r="4.5" fill="${BLAUW}" ${RAND}/>`; })}`;
const ballon = r => { const R = 26 + 34 * (r.g - 1); return `<circle r="${f(R)}" fill="${VAK}" fill-opacity="${f(.95 / r.g ** 1.3)}" ${RAND}/><path d="M0 ${f(R)}l-5 8h10z" fill="${VAK}" ${RAND}/>${rij(14, i => { const h = i * 2.4, d = R * Math.sqrt((i + .5) / 14) * .9; return `<circle cx="${f(d * cos(h))}" cy="${f(d * sin(h))}" r="3.4" fill="#fff" ${RAND}/>`; })}`; };
/* Eend die golfkringen maakt; v = snelheid (kringen worden gemaakt waar de eend toen was). */
const eend = r => { const c = 60, P = .9, t = klok.s; return `<g fill="none" stroke="${BLAUW}" stroke-width="2.4">${rij(6, i => { const u = (Math.floor(t / P) - i) * P, oud = t - u, R = c * oud * .62; return R < 2 || R > 175 ? '' : `<ellipse cx="${f(-r.v * oud)}" cy="6" rx="${f(R)}" ry="${f(R * .42)}" opacity="${f(1 - R / 190)}"/>`; })}</g><path d="M-22 0q4 16 24 16q22 0 24 -20q-12 8 -20 4q-14 -6 -28 0z" fill="#fcd34d" ${RAND}/><circle cx="22" cy="-10" r="10" fill="#fcd34d" ${RAND}/><path d="M31 -11l11 3l-11 4z" fill="#ea7a16" ${RAND}/><circle cx="24" cy="-13" r="1.8" fill="${INKT}"/>`; };
const S = { soorten: { ster, golfje, kijker, spijker, vlam, schommel, code, punten, ballon, eend } };
film('sl-dokter', 'Licht van een ster komt bij een telescoop op aarde. Uit dat licht lees je drie dingen af.', 200, { s: ['ster', 46, 60, { r: 24, k: '#ffd9a8' }], k: ['kijker', 304, 84, {}] },
  ['De ster staat heel ver weg. Alleen zijn licht komt hier aan.', { g: ['golfje', 78, 62, { l: 186, g: 30, k: '#ea7a16' }] }],
  ['De kleur vertelt hoe heet de ster is.', { g: ['golfje', 78, 62, { l: 186, g: 30, k: '#ea7a16' }], t: T(180, 170, 'kleur: temperatuur', { m: 19 }) }],
  ['Donkere lijnen vertellen welke stoffen erin zitten. De sterkte vertelt hoeveel hij uitstraalt.', { g: ['golfje', 78, 62, { l: 186, g: 30, k: '#ea7a16' }], t: T(180, 160, 'lijnen: stoffen', { m: 19 }), u: T(180, 186, 'sterkte: vermogen', { m: 19 }) }], S);
film('sl-spijker', 'Een spijker in een vlam wordt eerst rood, dan oranje en dan geelwit.', 200, { v: ['vlam', 250, 150, {}] },
  ['De spijker ligt net in de vlam. Hij gloeit donkerrood.', { s: ['spijker', 180, 92, { k: '#a11a10' }], t: T(100, 186, 'ongeveer 900 K') }],
  ['Hij wordt heter. Nu is hij oranje.', { s: ['spijker', 180, 92, { k: '#f08a24' }], t: T(100, 186, 'ongeveer 1300 K') }],
  ['Nog heter: geelwit. Er doet nu ook groen en blauw licht mee.', { s: ['spijker', 180, 92, { k: '#fff2b8' }], t: T(100, 186, 'ongeveer 1700 K') }], S);
film('sl-schommel', 'Een hand duwt tegen een schommel, eerst in het verkeerde tempo en dan in het goede.', 180, {},
  ['De hand duwt in het verkeerde tempo. De schommel neemt bijna geen energie op.', { s: ['schommel', 190, 24, {}], t: T(350, 170, 'past niet', { a: 'end' }) }],
  ['De hand duwt precies in het tempo van de schommel. Die gaat steeds hoger: hij neemt de energie op.', { s: ['schommel', 190, 24, { past: 1 }], t: T(350, 170, 'past precies', { a: 'end' }) }], S);
const A = [[16, 6], [30, 3], [44, 9], [70, 3], [92, 6], [120, 4]], B = [[14, 3], [36, 8], [58, 3], [76, 4], [100, 9], [126, 3]];
film('sl-code', 'Twee pakken met een verschillende streepjescode worden gescand.', 190, {},
  ['Dit pak heeft zijn eigen streepjes. De scanner herkent rijst.', { a: ['code', 20, 40, { b: A, scan: 1 }], t: T(95, 164, 'rijst') }],
  ['Een ander pak heeft andere streepjes: suiker. Zo hoort bij elke stof een eigen rij lijnen.', { a: ['code', 20, 40, { b: A }], t: T(95, 164, 'rijst'), b: ['code', 190, 40, { b: B, scan: 1 }], u: T(265, 164, 'suiker') }], S);
film('sl-band', 'Punten in een diagram liggen op een schuine band. Eén punt ligt erbuiten.', 210, { x: T(200, 202, 'lengte'), y: T(20, 22, 'gewicht', { a: 'start' }) },
  ['Elk punt is een persoon. De meeste punten liggen op een band.', { p: ['punten', 60, 184, { n: 40 }] }],
  ['Dit punt ligt erbuiten: niet lang, wel heel zwaar. Een sumoworstelaar. Zo vallen reuzensterren op.', { p: ['punten', 60, 184, { n: 40 }], z: ['ster', 130, 66, { r: 10, k: VAK }], t: T(150, 70, 'sumoworstelaar', { a: 'start' }) }], S);
film('sl-ballon', 'Een ballon met stippen wordt opgeblazen. De stippen komen verder uit elkaar.', 200, {},
  ['Op de ballon staan 14 stippen. Ze zitten dicht bij elkaar.', { b: ['ballon', 180, 92, { g: 1 }] }],
  ['Blaas hem op. Het zijn nog steeds 14 stippen, op een groter oppervlak. Per vierkante centimeter zijn het er dus minder.', { b: ['ballon', 180, 92, { g: 2.5 }] }], S);
film('sl-eend', 'Een eend drijft stil en maakt ronde golven. Daarna zwemt hij naar rechts.', 190, {},
  ['De eend dobbert op één plek. De golven zijn naar alle kanten even lang.', { e: ['eend', 180, 90, { v: 0 }] }],
  ['De eend zwemt naar rechts. Links van hem zijn de golven lang. Rechts zijn ze kort.', { e: ['eend', 200, 90, { v: 22 }], a: T(60, 180, 'lang: rood'), b: T(306, 180, 'kort: blauw') }], S);
