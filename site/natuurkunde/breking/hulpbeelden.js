/* Animaties onder de hulpknoppen van Breking (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, f } from '../hulpbouw.js';
const { sin, cos, hypot, atan2, PI } = Math, rij = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
/* Karretje van bovenaf, twee wielen op één as. Het rijdt over een gebroken lijn; q = [snelheid per stuk]. r.stop: blijft op dat deel van de weg staan. */
const kar = (x, y, h, k) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(h)})"><path d="M0 -17V17" stroke="${INKT}" stroke-width="4"/><rect x="-14" y="-10" width="28" height="20" rx="4" fill="${k}" ${RAND}/><rect x="-8" y="-22" width="16" height="8" rx="3" fill="${INKT}"/><rect x="-8" y="14" width="16" height="8" rx="3" fill="${INKT}"/></g>`;
const karretje = r => {
  const p = r.p, l = p.slice(1).map((b, i) => hypot(b[0] - p[i][0], b[1] - p[i][1])), h = p.slice(1).map((b, i) => atan2(b[1] - p[i][1], b[0] - p[i][0]) * 180 / PI), T = l.map((s, i) => s / r.q[i]), tot = T.reduce((a, b) => a + b, 0);
  let t = r.stop !== undefined ? tot * r.stop : klok.s % ((r.duur || tot) + .8), i = 0; if (t > tot) t = tot; while (i < T.length - 1 && t > T[i]) { t -= T[i]; i++; }
  const u = t / T[i], x = p[i][0] + (p[i + 1][0] - p[i][0]) * u, y = p[i][1] + (p[i + 1][1] - p[i][1]) * u, s = u * l[i], e = l[i] - s, B = 16;   // draai geleidelijk rond een knik
  const g = s < B && i ? h[i - 1] + (h[i] - h[i - 1]) * (.5 + s / 2 / B) : e < B && i < l.length - 1 ? h[i] + (h[i + 1] - h[i]) * (.5 - e / 2 / B) : h[i];
  return `<path d="M${p.map(a => a.map(f).join(' ')).join('L')}" fill="none" stroke="${INKT}" stroke-width="1.6" stroke-dasharray="4 5"/>${kar(x, y, g, r.wit && !i ? '#fff' : r.k || VAK)}`;
};
const veld = r => `<rect width="${f(r.b)}" height="${f(r.h)}" fill="${r.k || '#cfe8d3'}"/>${r.gras === 0 ? '' : rij(Math.round(r.b * r.h / 900), i => { const x = (i * 61 + 13) % (r.b - 10) + 5, y = (i * 37 + 19) % (r.h - 14) + 11; return x > r.b - 62 && (y < 36 || y > r.h - 30) ? '' : `<path d="M${f(x)} ${f(y)}l-3 -8M${f(x)} ${f(y)}l3 -8" stroke="#17703f" stroke-width="1.5"/>`; })}`;
/* Bal die door een gang stuitert. */
const bal = r => { const D = 300, x = (klok.s * 62) % D, a = 1 - Math.abs(((x / 50) % 2) - 1); return `<path d="M0 0H${D}M0 80H${D}" stroke="${INKT}" stroke-width="5"/><path d="M0 11${rij(6, i => `L${(i + 1) * 50} ${i % 2 ? 11 : 69}`)}" fill="none" stroke="${INKT}" stroke-width="1.5" stroke-dasharray="4 5"/><circle cx="${f(x)}" cy="${f(11 + 58 * a)}" r="10" fill="${VAK}" ${RAND}/>`; };
const vis = r => `<g opacity="${r.o ?? 1}"><path d="M-20 0q16 -13 32 0q-16 13 -32 0z" fill="#fcd34d" ${RAND}/><path d="M11 0l11 -8v16z" fill="#fcd34d" ${RAND}/><circle cx="-11" cy="-2" r="2" fill="${INKT}"/></g>`;
const reiger = r => `<path d="M-8 40V96M4 40V96" stroke="${INKT}" stroke-width="3"/><ellipse cy="28" rx="26" ry="16" fill="${GRIJS}" ${RAND}/><path d="M16 20Q34 4 18 -14Q14 -24 24 -30" fill="none" stroke="${INKT}" stroke-width="8"/><path d="M16 20Q34 4 18 -14Q14 -24 24 -30" fill="none" stroke="${GRIJS}" stroke-width="5"/><circle cx="26" cy="-32" r="8" fill="${GRIJS}" ${RAND}/><path d="M33 -34l20 8l-21 -1z" fill="#fcd34d" ${RAND}/><circle cx="28" cy="-34" r="1.8" fill="${INKT}"/>`;
const S = { soorten: { karretje, veld, bal, vis, reiger } };
const KL = [['rood', '#d42020'], ['geel', '#c9a800'], ['blauw', '#2563eb'], ['violet', '#7c3aed']];
const IN = [[30, 24], [150, 84]];   // schuin het gras in
film('br-karretje', 'Een karretje rijdt schuin van een glad pad het gras in en draait daardoor.', 236, { v: ['veld', 0, 84, { b: 360, h: 152 }], g: T(348, 26, 'glad pad', { a: 'end' }), h: T(348, 226, 'gras', { a: 'end' }) },
  ['Een karretje rijdt schuin naar het gras. Kijk naar de twee wielen.', { k: ['karretje', 0, 0, { p: [[30, 24], [120, 69]], q: [46] }] }],
  ['Eén wiel komt het eerst in het gras en gaat langzamer. Het andere wiel rijdt nog snel. Het karretje draait.', { k: ['karretje', 0, 0, { p: [IN[0], IN[1], [212, 226]], q: [60, 60], stop: .47 }] }],
  ['In het gras rijdt het langzamer verder, in een andere richting. Licht doet dit ook als het van lucht naar glas gaat.', { k: ['karretje', 0, 0, { p: [IN[0], IN[1], [212, 226]], q: [60, 38] }] }], S);
film('br-terug', 'Een karretje rijdt schuin uit het gras het gladde pad op en draait de andere kant op.', 236, { v: ['veld', 0, 0, { b: 360, h: 130 }], g: T(348, 226, 'glad pad', { a: 'end' }), h: T(348, 24, 'gras', { a: 'end' }) },
  ['Het karretje rijdt in het gras. Het gaat langzaam.', { k: ['karretje', 0, 0, { p: [[60, 16], [112, 116]], q: [32] }] }],
  ['Eén wiel is het eerst op het gladde pad en gaat sneller. Het karretje draait van de stippellijn af.', { k: ['karretje', 0, 0, { p: [[60, 16], [120, 130], [260, 214]], q: [34, 60] }], n: L(120, 80, 0, 110, { d: 2, streep: 1 }) }], S);
film('br-strook', 'Een karretje rijdt door een strook gras en komt er in dezelfde richting weer uit.', 236, { v: ['veld', 0, 76, { b: 360, h: 84 }], h: T(348, 124, 'gras', { a: 'end' }) },
  ['Het karretje rijdt het gras in en draait een stukje.', { k: ['karretje', 0, 0, { p: [[24, 22], [120, 76], [164, 150]], q: [58, 36] }] }],
  ['Aan de andere kant draait het net zo ver terug. Het rijdt in de oude richting verder.', { k: ['karretje', 0, 0, { p: [[24, 22], [120, 76], [170, 160], [282, 223]], q: [58, 36, 58] }] }], S);
film('br-reiger', 'Een reiger kijkt naar een vis. De vis lijkt hoger te zwemmen dan hij doet.', 236, { w: ['veld', 0, 112, { b: 360, h: 124, k: '#d6eaf8', gras: 0 }], r: ['reiger', 52, 64, {}] },
  ['Een reiger kijkt schuin in het water. Onderin zwemt een vis.', { v: ['vis', 280, 200, {}] }],
  ['Het licht van de vis breekt bij het water en gaat naar het oog van de reiger.', { v: ['vis', 280, 200, {}], s: ['straal', 0, 0, { p: [[268, 196], [212, 112], [84, 32]] }] }],
  ['De reiger denkt dat het licht rechtdoor kwam. Hij ziet de vis te hoog. Hij moet dus lager prikken.', { v: ['vis', 280, 200, {}], s: ['straal', 0, 0, { p: [[268, 196], [212, 112], [84, 32]] }], t: L(212, 112, 64, 40, { d: 2, streep: 1 }), u: ['vis', 288, 156, { o: .5 }], z: T(316, 142, 'lijkt', { a: 'start', m: 14 }), e: T(312, 206, 'echt', { a: 'start', m: 14 }) }], S);
film('br-grens', 'Een karretje komt steeds schuiner uit het gras. Op het laatst komt het er niet meer uit.', 236, { v: ['veld', 0, 0, { b: 360, h: 130 }], g: T(348, 226, 'glad pad', { a: 'end' }), h: T(348, 24, 'gras', { a: 'end' }) },
  ['Schuin uit het gras: het karretje draait en rijdt weg.', { k: ['karretje', 0, 0, { p: [[60, 16], [120, 130], [260, 214]], q: [34, 60] }] }],
  ['Schuiner: het komt er nog net uit en rijdt bijna langs de rand.', { k: ['karretje', 0, 0, { p: [[20, 26], [120, 130], [330, 152]], q: [34, 60] }] }],
  ['Nog schuiner: het draait zo ver dat het weer in het gras terechtkomt. Er komt niets meer uit.', { k: ['karretje', 0, 0, { p: [[14, 60], [140, 122], [266, 60], [330, 28]], q: [34, 34, 34] }] }], S);
film('br-gang', 'Een bal stuitert door een smalle gang tot het eind.', 150, {},
  ['Rol een bal schuin een gang in. Hij kaatst tegen de muur.', { b: ['bal', 30, 30, {}] }],
  ['Hij kaatst steeds onder dezelfde hoek. Zo komt hij aan het eind. Licht in een glasvezel doet dit ook.', { b: ['bal', 30, 30, {}], q: P(120, 136, 120, 0, { d: 5, k: BLAUW }) }], S);
film('br-kleur', 'Vier gekleurde karretjes rijden samen het gras in en draaien elk een andere hoek.', 236, { v: ['veld', 0, 84, { b: 360, h: 152 }] },
  ['Dit witte karretje is eigenlijk een groep: rood, geel, blauw en violet rijden precies samen.', { k: ['karretje', 0, 0, { p: [[30, 24], [130, 74]], q: [44], k: '#fff' }] }],
  ['In het gras remt violet het meest en rood het minst. Elk karretje draait anders. De kleuren gaan uit elkaar.', Object.fromEntries(KL.map(([n, c], i) => ['k' + n, ['karretje', 0, 0, { p: [[30, 24], [150, 84], [150 + [150, 104, 62, 24][i], 220]], q: [60, 44 - 3 * i], k: c, wit: 1, duur: 6.4 }]]))], S);
