/* Animaties onder de hulpknoppen van Gravitatie (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js.
   Banen volgen de wetten van Kepler en Newton; hemellichamen en hoogtes zijn voor het beeld veel te groot getekend. */
import { film, rij, klok, krom, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, GROEN, f } from '../hulpbouw.js';
const TAU = 2 * Math.PI, B = '#2b6cb0', O = '#c2410c', { sin, cos, sqrt } = Math, reeks = (k, g) => Array.from({ length: k }, (_, i) => g(i)).join('');
const cirkel = (x, y, r, k = 'none', m = '') => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="${k}" ${m || RAND}/>`;
const pijl = (x, y, dx, dy, k) => { const l = Math.hypot(dx, dy) || 1, a = dx / l, b = dy / l; return `<path d="M${f(x)} ${f(y)}l${f(dx)} ${f(dy)}M${f(x + dx - 9 * a - 6 * b)} ${f(y + dy - 9 * b + 6 * a)}L${f(x + dx)} ${f(y + dy)}L${f(x + dx - 9 * a + 6 * b)} ${f(y + dy - 9 * b - 6 * a)}" fill="none" stroke="${k}" stroke-width="4" stroke-linecap="round"/>`; };
/* Plaats op een ellips (brandpunt in 0,0; perihelium links) op fase u van de omloop, met de vergelijking van Kepler. */
const kepler = (a, e, u) => { const M = (u % 1) * TAU; let E = M; for (let i = 0; i < 12; i++) E -= (E - e * sin(E) - M) / (1 - e * cos(E)); return [-a * (cos(E) - e), -a * sqrt(1 - e * e) * sin(E), E]; };
/* Baan: midden met straal m, satelliet in een ellips; v = rondjes per seconde, pv = snelheidspijl, pf = krachtpijl, g = energiestaven. */
const baan = r => { const e = r.e || 0, u = r.u ?? klok.s * r.v, [x, y, E] = kepler(r.a, e, u), b = r.a * sqrt(1 - e * e), q = Math.hypot(x, y), vv = sqrt(2 / q - 1 / r.a) * sqrt(r.a), ta = [r.a * sin(E), -b * cos(E)], tl = Math.hypot(...ta);
  const st = (i, h, n) => `<rect x="${f(r.gx + i * 38)}" y="${f(h > 0 ? r.gy - h : r.gy)}" width="28" height="${f(Math.abs(h))}" fill="${[VAK, BLAUW, GRIJS][i]}" ${RAND}/><text x="${f(r.gx + i * 38 + 14)}" y="${f(r.gy + (h > 0 ? 18 : -8))}" text-anchor="middle" font-size="15" font-weight="700" fill="${INKT}">${n}</text>`, sch = 30;
  return `<ellipse cx="${f(r.a * e)}" cy="0" rx="${r.a}" ry="${f(b)}" fill="none" stroke="#8d99ab" stroke-width="1.8" stroke-dasharray="5 4"/>${cirkel(0, 0, r.m, r.mk || BLAUW)}${r.pv ? pijl(x, y, ta[0] / tl * r.pv * vv, ta[1] / tl * r.pv * vv, B) : ''}${r.pf ? pijl(x, y, -x / q * r.pf, -y / q * r.pf, O) : ''}${cirkel(x, y, r.q || 8, r.k || VAK)}${r.g ? `<path d="M${r.gx - 8} ${r.gy}h122" stroke="${INKT}" stroke-width="2"/>` + st(0, sch * vv * vv, 'Eₖ') + st(1, -2 * sch * r.a / q, 'Eg') + st(2, -sch, 'Eₜ') : ''}`; };
/* Newtons kanon: aarde met berg; de kogel vertrekt van de top met vf keer de cirkelsnelheid. */
const PAD = {}; const kogelbaan = vf => PAD[vf] ||= (() => { let x = 0, y = -1.18, vx = vf / sqrt(1.18), vy = 0; const uit = [[x, y]], dt = .012; for (let i = 0; i < 1500; i++) { const q = Math.hypot(x, y); if (q < 1 || q > 3.4 || (i > 60 && Math.abs(x) < .012 && y < -1)) break; vx -= x / q ** 3 * dt; vy -= y / q ** 3 * dt; x += vx * dt; y += vy * dt; if (i % 3 === 0) uit.push([x, y]); } return uit; })();
const kanon = r => { const pr = kogelbaan(r.vf), n = pr.length, i = Math.min(n - 1, Math.floor((klok.s * 90) % (n + 50))), R = r.r; return `<path d="M${-R * .16} ${-R * .97}L-7 ${-R * 1.13}H7L${R * .16} ${-R * .97}z" fill="${GRIJS}" ${RAND}/>${cirkel(0, 0, R, BLAUW)}${(r.oud || []).map(v => `<path d="M${kogelbaan(v).map(([x, y]) => `${f(x * R)} ${f(y * R)}`).join('L')}" fill="none" stroke="#8d99ab" stroke-width="2" stroke-dasharray="4 4"/>`).join('')}<path d="M${pr.slice(0, i + 1).map(([x, y]) => `${f(x * R)} ${f(y * R)}`).join('L')}" fill="none" stroke="${O}" stroke-width="3"/><rect x="-10" y="${f(-R * 1.18 - 5)}" width="20" height="9" rx="2" fill="${INKT}"/>${cirkel(pr[i][0] * R, pr[i][1] * R, 5.5, VAK)}`; };
/* Twee lichamen draaien om hun zwaartepunt; de grote op afstand p, de kleine op afstand q. */
const wiebel = r => { const a = klok.s * 1.1; return `${cirkel(0, 0, r.p, 'none', 'stroke="#8d99ab" stroke-dasharray="3 3"')}${cirkel(0, 0, r.q, 'none', 'stroke="#8d99ab" stroke-dasharray="5 4"')}${cirkel(-r.p * cos(a), -r.p * sin(a), r.r, r.k)}${r.weg ? '' : cirkel(r.q * cos(a), r.q * sin(a), r.t, r.kk || GRIJS)}<path d="M-6 0H6M0 -6V6" stroke="${INKT}" stroke-width="3"/>`; };
const steen = r => { const a = r.vast ?? klok.s * 2.2, x = r.r * cos(a), y = r.r * sin(a); return `${cirkel(0, 0, r.r, 'none', 'stroke="#8d99ab" stroke-width="1.8" stroke-dasharray="5 4"')}<path d="M0 0L${f(x)} ${f(y)}" stroke="${INKT}" stroke-width="2"/>${cirkel(0, 0, 4, INKT)}${r.pv ? pijl(x, y, -sin(a) * 56, cos(a) * 56, B) : ''}${r.pf ? pijl(x, y, -x * .62, -y * .62, O) : ''}${cirkel(x, y, 10, VAK)}`; };
const aarde = r => `${cirkel(0, 0, r.r, r.k || BLAUW)}${r.as ? `<g transform="rotate(${r.as})"><path d="M0 ${-r.r - 14}V${r.r + 14}M${-r.r} 0H${r.r}" stroke="${INKT}" stroke-width="2"/></g>` : ''}`;
const sonde = () => `<path d="M-20 -5H-7V5H-20zM7 -5H20V5H7z" fill="${BLAUW}" ${RAND}/><path d="M-7 -8H7V8H-7z" fill="${WIT}" ${RAND}/>`;
const autoboven = r => `<g transform="rotate(${r.h || 0})"><rect x="-13" y="-24" width="26" height="48" rx="7" fill="${VAK}" ${RAND}/><rect x="-9" y="-14" width="18" height="11" rx="2" fill="${WIT}" ${RAND}/></g>`;
const raket = r => `<g transform="rotate(${r.h || 0})">${r.aan ? `<path d="M-6 16L0 ${f(32 + 4 * sin(klok.s * 20))}L6 16z" fill="${GEEL}" ${RAND}/>` : ''}<path d="M0 -22C10 -10 9 6 7 16H-7C-9 6 -10 -10 0 -22zM-7 6L-14 18H-7zM7 6L14 18H7z" fill="${WIT}" ${RAND}/></g>`;
const X = { soorten: { krom, baan, kanon, wiebel, steen, aarde, sonde, autoboven, raket } };
const K = (x, y, b, g, m = {}) => ['krom', x, y, { b, g, ...m }], pad = (d, m = {}) => ['pad', 0, 0, { d, b: 3, ...m }];
const bl = (x, y, r, k, m = {}) => ['bol', x, y, { r, k, ...m }];

/* ---------- Gravitatiekracht ---------- */
film('gv-bowling', 'Twee bowlingballen trekken elkaar aan, maar de kracht is kleiner dan het gewicht van een stofje.', 200, {},
  ['Twee bowlingballen van 7,0 kg. Ze trekken elkaar aan.', { a: bl(110, 90, 32, GRIJS), b: bl(250, 90, 32, GRIJS), pa: P(144, 90, 14, 0, { b: 2 }), pb: P(216, 90, -14, 0, { b: 2 }) }],
  ['r is de afstand tussen de middelpunten, niet tussen de buitenkanten.', { a: bl(110, 90, 32, GRIJS), b: bl(250, 90, 32, GRIJS), l: L(110, 90, 140, 0, { d: 3 }), t: T(180, 80, 'r', { m: 20 }) }],
  ['De kracht is maar 1,3 × 10⁻⁸ N. Daar merk je niets van.', { a: bl(110, 90, 32, GRIJS), b: bl(250, 90, 32, GRIJS), t: T(180, 166, '0,000 000 013 N', { m: 19 }) }],
  ['Pas als één massa enorm is, zoals een planeet, voel je de kracht.', { p: ['planeet', 180, 260, { r: 130 }], a: bl(180, 84, 18, GRIJS), q: P(180, 104, 0, 22, { b: 6 }) }], X);
const torsie = h => { const c = cos(h), d = sin(h) * .5; return pad(`M180 14V90M${f(180 - 80 * c)} ${f(90 + 80 * d)}L${f(180 + 80 * c)} ${f(90 - 80 * d)}`, { b: 4 }); };
film('gv-cavendish', 'Twee kleine loden bollen aan een draad. Zware bollen ernaast trekken eraan. De staaf draait een klein beetje.', 200, {},
  ['Een staaf met twee kleine loden bollen hangt aan een dunne draad.', { s: torsie(0), a: bl(100, 90, 11, GRIJS), b: bl(260, 90, 11, GRIJS) }],
  ['Zet er twee zware loden bollen naast.', { s: torsie(0), a: bl(100, 90, 11, GRIJS), b: bl(260, 90, 11, GRIJS), c: bl(84, 140, 28, VAK), d: bl(276, 44, 28, VAK) }],
  ['De kleine bollen worden aangetrokken. De staaf draait en de draad wordt verdraaid.', { s: torsie(-.32), a: bl(104, 102.6, 11, GRIJS), b: bl(256, 77.4, 11, GRIJS), c: bl(84, 140, 28, VAK), d: bl(276, 44, 28, VAK) }],
  ['Uit de hoek bereken je de kracht, dan G, en daarna de massa van de aarde.', { s: torsie(-.32), a: bl(104, 102.6, 11, GRIJS), b: bl(256, 77.4, 11, GRIJS), c: bl(84, 140, 28, VAK), d: bl(276, 44, 28, VAK), t: T(180, 188, 'zo is de aarde gewogen', { m: 17 }) }], X);
film('gv-appel', 'Een appel en de aarde trekken even hard aan elkaar. Alleen de appel beweegt merkbaar, omdat hij zo licht is.', 205, { p: ['planeet', 180, 290, { r: 140 }] },
  ['De aarde trekt aan de appel met 1,0 N.', { a: bl(180, 40, 15, '#e58a7b'), q: P(180, 58, 0, 40), t: T(200, 84, '1,0 N', { a: 'start', m: 18 }) }],
  ['De appel trekt aan de aarde met óók 1,0 N.', { a: bl(180, 40, 15, '#e58a7b'), q: P(180, 58, 0, 40), t: T(200, 84, '1,0 N', { a: 'start', m: 18 }), r: P(150, 148, 0, -40), u: T(134, 126, '1,0 N', { a: 'end', m: 18 }) }],
  ['De appel is licht en versnelt flink. De aarde is zo zwaar dat haar versnelling niet te merken is.', { a: bl(180, 134, 15, '#e58a7b'), t: T(200, 60, 'appel: 9,8 m/s²', { a: 'middle', m: 18 }) }], X);
film('gv-wiebel', 'De aarde en de maan draaien om hun gezamenlijke zwaartepunt. Een ster met een planeet wiebelt net zo.', 215, {},
  ['De aarde en de maan draaien samen om één punt (+): het gemeenschappelijke zwaartepunt.', { w: ['wiebel', 180, 106, { p: 14, q: 90, r: 26, t: 9, k: BLAUW }] }],
  ['Dat punt ligt nog binnen de aarde. De aarde wiebelt daardoor een klein beetje.', { w: ['wiebel', 180, 106, { p: 14, q: 90, r: 26, t: 9, k: BLAUW }], t: T(180, 208, 'aarde wiebelt mee', { m: 16 }) }],
  ['Bij een ster ver weg zie je de planeet niet. Maar je ziet de ster wiebelen. Dan is er dus een planeet.', { w: ['wiebel', 180, 106, { p: 14, q: 90, r: 30, t: 9, k: GEEL, weg: 1 }], t: T(180, 208, 'ster wiebelt', { m: 16 }) }], X);
const trek = (x, h, t) => ({ p: ['planeet', 40, 90, { r: 28 }], a: bl(x, 90, 11, VAK), q: P(x - 14, 90, -h, 0, { b: 5 }), l: L(40, 140, x - 40, 0, { d: 2 }), t: T(20 + x / 2, 162, t, { m: 17 }) });
film('gv-factor', 'Twee keer zo ver weg geeft een vier keer zo kleine kracht, drie keer zo ver een negen keer zo kleine.', 185, {},
  ['Op afstand r trekt de planeet met een bepaalde kracht.', trek(136, 54, 'r')], ['Twee keer zo ver: 2² = 4 keer zo klein.', trek(232, 13.5, '2r')], ['Drie keer zo ver: 3² = 9 keer zo klein. De pijl is bijna weg.', trek(328, 6, '3r')], X);
film('gv-lamp', 'Licht van een lamp wordt verdeeld over een steeds groter oppervlak. Twee keer zo ver is dat vier keer zo groot.', 190, { l: ['lamp', 30, 90, { aan: 1, g: 1 }] },
  ['Het licht gaat alle kanten op. Op afstand r valt een deel op één vierkant.', { a: L(40, 90, 110, -24, { d: 2, k: '#b87700' }), b: L(40, 90, 110, 24, { d: 2, k: '#b87700' }), v: ['blok', 150, 90, { b: 48, h: 48, k: GEEL, rond: 0 }], t: T(150, 170, 'r', { m: 18 }) }],
  ['Twee keer zo ver weg is dezelfde hoeveelheid licht verdeeld over vier vierkanten.', { a: L(40, 90, 220, -48, { d: 2, k: '#b87700' }), b: L(40, 90, 220, 48, { d: 2, k: '#b87700' }), ...rij(4, i => ['q' + i, ['blok', 260 + (i % 2 ? 24 : -24), 90 + (i > 1 ? 24 : -24), { b: 48, h: 48, k: '#fff6cc', rond: 0 }]]), t: T(260, 170, '2r', { m: 18 }) }],
  ['Elk vierkant krijgt dus vier keer zo weinig. Gravitatie verdunt op dezelfde manier.', { a: L(40, 90, 220, -48, { d: 2, k: '#b87700' }), b: L(40, 90, 220, 48, { d: 2, k: '#b87700' }), ...rij(4, i => ['q' + i, ['blok', 260 + (i % 2 ? 24 : -24), 90 + (i > 1 ? 24 : -24), { b: 48, h: 48, k: '#fff6cc', rond: 0, t: '¼', m: 18 }]]), t: T(260, 170, '2r', { m: 18 }) }], X);
film('gv-valversnelling', 'Twee formules voor dezelfde kracht. De massa van het voorwerp valt weg, dus zwaar en licht vallen even snel.', 205, {},
  ['Je kent al Fz = m·g. Nu ken je ook de gravitatiewet. Het is dezelfde kracht.', { a: T(180, 60, 'm · g = G · m · M / R²', { m: 24 }) }],
  ['De massa m staat aan beide kanten en valt weg.', { a: T(180, 60, 'g = G · M / R²', { m: 26 }) }],
  ['g hangt dus alleen af van de planeet. Een zware en een lichte bal vallen even snel.', { a: T(180, 30, 'g = G · M / R²', { m: 20 }), g: ['blok', 180, 194, { b: 340, h: 12, k: GRIJS, rond: 0 }], b: bl(120, 66, 22, GRIJS, { t: 'zwaar' }), c: bl(240, 66, 11, GRIJS), p: P(120, 92, 0, 60), q: P(240, 82, 0, 60) }],
  ['Ze komen tegelijk neer.', { a: T(180, 30, 'g = G · M / R²', { m: 20 }), g: ['blok', 180, 194, { b: 340, h: 12, k: GRIJS, rond: 0 }], b: bl(120, 166, 22, GRIJS, { t: 'zwaar' }), c: bl(240, 177, 11, GRIJS) }], X);
film('gv-afgeplat', 'De aarde is een beetje afgeplat. Aan de polen is g iets groter dan aan de evenaar.', 210, { a: pad('M80 105A100 78 0 1 1 280 105A100 78 0 1 1 80 105z', { k: BLAUW }) },
  ['De aarde is een beetje afgeplat (hier sterk overdreven).', { l: L(180, 14, 0, 182, { streep: 1 }) }],
  ['Aan de pool sta je dichter bij het middelpunt: g ≈ 9,83 m/s².', { l: L(180, 27, 0, 78, { d: 3 }), t: T(236, 72, '9,83', { m: 19 }), m: bl(180, 105, 4, INKT) }],
  ['Aan de evenaar sta je verder weg en draai je harder mee: g ≈ 9,78 m/s².', { l: L(80, 105, 100, 0, { d: 3 }), t: T(130, 96, '9,78', { m: 19 }), m: bl(180, 105, 4, INKT) }],
  ['Boven zwaar gesteente is g ook iets groter. Zo zoekt men naar olie en erts.', { z: ['blok', 250, 74, { b: 40, h: 24, k: INKT }], p: P(280, 14, -20, 40, { b: 6 }), t: T(316, 24, 'erts', { m: 17 }) }], X);
const put = K(180, 60, 170, u => -1000 / (8 + u * 170) * 1.05, { k: B, n: 120 });
film('gv-put', 'De gravitatie-energie als een put. Ver weg is de energie nul, dicht bij de planeet is hij negatief.', 215, {},
  ['Een put in de grond. Noem het maaiveld 0. De bodem is dan −10 m.', { m: pad('M20 60H140V180H220V60H340', { b: 5 }), a: T(60, 48, '0 m', { m: 17 }), b: T(180, 170, '−10 m', { m: 17 }) }],
  ['Er is niets negatiefs aan de put. Het getal zegt hoeveel je moet klimmen om eruit te komen.', { m: pad('M20 60H140V180H220V60H340', { b: 5 }), a: T(60, 48, '0 m', { m: 17 }), p: P(180, 170, 0, -104, { b: 5 }) }],
  ['Bij gravitatie is het oneindig ver weg 0. Dicht bij de planeet zit je in de put.', { nul: L(20, 60, 320, 0, { streep: 1 }), a: T(320, 48, '0', { m: 17 }), k: put, k2: K(10, 60, 170, u => -1000 / (8 + (1 - u) * 170) * 1.05, { k: B, n: 120 }), q: bl(180, 178, 10, VAK), pl: ['planeet', 180, 200, { r: 10 }] }], X);
film('gv-mgh', 'Dicht bij de aarde is de zwaartekracht overal even groot. Honderden kilometers hoger is hij merkbaar kleiner.', 210, { p: ['planeet', 120, 330, { r: 180 }] },
  ['Til je iets 100 m op, dan blijft de kracht vrijwel gelijk. m·g·h klopt dan goed.', { a: bl(110, 112, 10, VAK), q: P(110, 124, 0, 24, { b: 7 }), t: T(250, 110, 'm·g·h klopt', { m: 18 }) }],
  ['Honderden kilometers hoger is de kracht onderweg kleiner geworden.', { a: bl(110, 34, 10, VAK), q: P(110, 48, 0, 30, { b: 4 }), q2: P(80, 118, 0, 26, { b: 7 }), t: T(250, 60, 'kracht kleiner', { m: 18 }) }],
  ['Er is dan minder energie nodig dan m·g·h voorspelt. De formule met −GmM/r houdt daar rekening mee.', { a: ['staaf', 210, 125, { h: 100, b: 44, t: 'm·g·h', k: GRIJS }], b: ['staaf', 300, 125, { h: 74, b: 44, t: 'echt', k: VAK }] }], X);
/* ---------- Newtons kanon ---------- */
const kan = (vf, oud = [], r = 62, x = 180, y = 122) => ({ k: ['kanon', x, y, { vf, oud, r }] });
film('gv-worp', 'Een kogel uit een kanon gaat vooruit en valt tegelijk. Hoe sneller, hoe verder hij komt.', 215, {},
  ['Een bal rolt van een tafel. Hij gaat vooruit én valt.', { t: ['blok', 80, 70, { b: 120, h: 10, k: GRIJS, rond: 0 }], p1: L(40, 75, 0, 115, { d: 5 }), p2: L(120, 75, 0, 115, { d: 5 }), g: L(20, 192, 320, 0, { d: 3 }), a: pad('M140 54Q200 54 240 184', { r: O }), b: bl(240, 182, 9, VAK) }],
  ['Rolt de bal harder, dan komt hij verder. Maar hij valt altijd.', { t: ['blok', 80, 70, { b: 120, h: 10, k: GRIJS, rond: 0 }], p1: L(40, 75, 0, 115, { d: 5 }), p2: L(120, 75, 0, 115, { d: 5 }), g: L(20, 192, 320, 0, { d: 3 }), a: pad('M140 54Q260 54 320 184', { r: O }), b: bl(320, 182, 9, VAK) }],
  ['Newton dacht aan een kanon op een heel hoge berg. De kogel doet hetzelfde als de bal.', kan(.4)], X);
film('gv-appelmaan', 'Langzaam geschoten valt de kogel als een appel. Snel genoeg draait hij rond als de maan. Het is dezelfde wet.', 215, {},
  ['Schiet langzaam. De kogel valt, net als een appel.', { ...kan(.3), t: T(300, 40, 'als een appel', { m: 16 }) }],
  ['Schiet sneller. Hij valt nog steeds, alleen verder.', { ...kan(.8, [.3]), t: T(300, 40, 'verder', { m: 16 }) }],
  ['Schiet snel genoeg. De kogel draait rond, net als de maan. Eén wet voor allebei.', { ...kan(1, [.3, .8]), t: T(300, 40, 'als de maan', { m: 16 }) }], X);
film('gv-kromming', 'Op een vlakke grond komt de kogel minder ver dan op een bol, omdat de grond onder hem wegzakt.', 205, {},
  ['Op een plat vlak raakt de kogel hier de grond.', { g: L(20, 150, 320, 0, { d: 5 }), a: pad('M60 50Q170 50 220 150', { r: O }), b: bl(220, 144, 8, VAK) }],
  ['Maar de aarde is een bol. De grond loopt van je weg naar beneden.', { g: pad('M20 146Q150 140 340 200', { b: 5 }), a: pad('M60 50Q170 50 220 150', { r: O }), b: bl(220, 150, 8, VAK) }],
  ['De kogel moet verder vallen en komt dus veel verder.', { g: pad('M20 146Q150 140 340 200', { b: 5 }), a: pad('M60 50Q200 50 268 170', { r: O }), b: bl(268, 168, 8, VAK) }], X);
film('gv-hogebaan', 'Een satelliet in een lage baan gaat snel, een satelliet in een hoge baan gaat langzaam.', 215, {},
  ['In een lage baan is de gravitatiekracht groot. Daar hoort een hoge snelheid bij.', { a: ['baan', 180, 107, { a: 44, m: 24, v: .32, pv: 30 }] }],
  ['In een hogere baan is de kracht kleiner. De satelliet gaat dan langzamer.', { a: ['baan', 180, 107, { a: 44, m: 24, v: .32, q: 6 }], b: ['baan', 180, 107, { a: 92, m: 24, v: .1058, pv: 21, k: BLAUW }] }],
  ['ISS: 7,7 km/s op 400 km. De maan: 1,0 km/s op 384 000 km.', { a: ['baan', 180, 107, { a: 44, m: 24, v: .32, q: 6 }], b: ['baan', 180, 107, { a: 92, m: 24, v: .1058, k: BLAUW }], t: T(52, 26, 'ISS snel', { m: 16 }), u: T(306, 26, 'maan traag', { m: 16 }) }], X);
const EL = { a: 78, e: .5, m: 22, v: .13 };
film('gv-uitgerekt', 'De kogel gaat te snel voor een cirkel. Hij klimt, remt af, keert om en valt terug: een ellips.', 205, {},
  ['Links, bij het kanon, gaat de kogel te snel voor een cirkel. Hij klimt weg.', { a: ['baan', 138, 100, { ...EL, v: 0, u: .04, pv: 28 }] }],
  ['Tijdens het klimmen remt de gravitatie hem af. Rechts is hij het verst weg en het langzaamst.', { a: ['baan', 138, 100, { ...EL, v: 0, u: .5, pv: 28 }] }],
  ['Daar gaat hij te traag voor een cirkel. Hij valt terug en wint weer snelheid.', { a: ['baan', 138, 100, { ...EL, v: 0, u: .9, pv: 28 }] }],
  ['Zo gaat het steeds door: een ellips.', { a: ['baan', 138, 100, { ...EL, pv: 28 }] }], X);
film('gv-ontsnappen', 'Hoe harder de kogel gaat, hoe verder het verste punt. Vanaf 1,41 keer de cirkelsnelheid keert hij nooit meer om.', 215, {},
  ['Iets sneller dan een cirkel: een ellips. De kogel komt terug.', { ...kan(1.12, [1], 34, 180, 90) }],
  ['Nog sneller: het verste punt ligt verder weg. Hij komt nog steeds terug.', { ...kan(1.2, [1, 1.12], 34, 180, 70) }],
  ['Bij √2 ≈ 1,41 keer de cirkelsnelheid komt hij nooit meer terug.', { ...kan(1.4143, [1, 1.12, 1.2], 34, 180, 70), t: T(60, 30, '√2 keer', { m: 17 }) }], X);
film('gv-richting', 'Recht omhoog of schuin maakt voor de ontsnappingssnelheid niet uit. Een raket met motor kan ook langzaam weg.', 215, { p: ['planeet', 180, 280, { r: 130 }] },
  ['De ontsnappingssnelheid is in elke richting even groot. Energie heeft geen richting.', { a: P(180, 146, 0, -110), b: P(170, 146, -78, -78), c: P(190, 146, 78, -78) }],
  ['Een kogel krijgt alles bij de start. Daarna remt hij alleen maar af.', { k: bl(180, 40, 8, VAK), q: P(180, 144, 0, -90), t: T(270, 60, 'zonder motor', { m: 16 }) }],
  ['Een raket heeft een motor die blijft duwen. Die kan ook langzaam ontsnappen.', { r: ['raket', 180, 50, { aan: 1 }], t: T(270, 60, 'met motor', { m: 16 }) }], X);
/* ---------- Energie van banen ---------- */
film('gv-drie-staven', 'Een cirkelbaan met drie energiestaven. Ze staan alle drie stil. De totale energie is negatief.', 205, {},
  ['In een cirkelbaan veranderen de afstand en de snelheid niet. De staven staan stil.', { a: ['baan', 100, 100, { a: 70, m: 24, v: .16, g: 1, gx: 130, gy: 0 }] }],
  ['Eₖ is positief, want de satelliet beweegt. Eg is negatief: hij zit in de put.', { a: ['baan', 100, 100, { a: 70, m: 24, v: .16, g: 1, gx: 130, gy: 0 }], t: T(290, 186, 'gebonden', { m: 17 }) }],
  ['Samen is Eₜ negatief. Dat tekort moet je erbij doen om hem te laten ontsnappen.', { a: ['baan', 100, 100, { a: 70, m: 24, v: .16, g: 1, gx: 130, gy: 0 }], p: P(345, 128, 0, -26), t: T(290, 186, 'tekort', { m: 17 }) }], X);
const est = (x, k, g) => ({ n: L(40, 100, 280, 0, { d: 2 }), k: ['blok', x, 100 - k / 2, { b: 44, h: k, k: VAK, rond: 0, t: 'Eₖ' }], g: ['blok', x + 60, 100 + g / 2, { b: 44, h: g, k: BLAUW, rond: 0, t: 'Eg' }], e: ['blok', x + 120, 100 + (g - k) / 2, { b: 44, h: g - k, k: GRIJS, rond: 0, t: 'Eₜ' }] });
film('gv-hoger-trager', 'In een hogere baan is de totale energie groter (minder negatief), maar gaat de satelliet langzamer.', 210, {},
  ['Een lage baan. Eₖ is precies half zo groot als Eg.', { ...est(110, 48, 96), t: T(180, 24, 'lage baan', { m: 17 }) }],
  ['Naar een hogere baan: je voegt energie toe. Eₜ wordt minder negatief.', { ...est(110, 26, 52), t: T(180, 24, 'hogere baan', { m: 17 }) }],
  ['Toch is Eₖ kleiner geworden. Hoger gaat een satelliet dus langzamer.', { a: ['baan', 180, 110, { a: 40, m: 20, v: .3, q: 6 }], b: ['baan', 180, 110, { a: 88, m: 20, v: .092, k: BLAUW }] }], X);
film('gv-schommel', 'Een schommel wisselt hoogte-energie en bewegingsenergie uit. Een satelliet in een ellips doet hetzelfde.', 205, {},
  ['Bovenaan sta je bijna stil. Je hebt veel hoogte-energie.', { f: pad('M60 190L100 20H260L300 190', { b: 5 }), t: L(180, 22, -88, 94, { d: 3 }), z: ['blok', 92, 118, { b: 40, h: 10, k: VAK }] }],
  ['Onderaan ga je het hardst. De hoogte-energie is het kleinst.', { f: pad('M60 190L100 20H260L300 190', { b: 5 }), t: L(180, 22, 0, 132, { d: 3 }), z: ['blok', 180, 156, { b: 40, h: 10, k: VAK }], p: P(206, 156, 60, 0, { k: B }) }],
  ['Een satelliet in een ellips doet dit in het groot. Dichtbij snel, ver weg langzaam. Eₜ blijft gelijk.', { a: ['baan', 70, 96, { a: 66, e: .45, m: 16, v: .13, g: 1, gx: 158, gy: -10 }] }], X);
film('gv-halve-as', 'Een cirkel en een smalle ellips met dezelfde halve lange as hebben dezelfde totale energie en omlooptijd.', 210, {},
  ['a is de helft van de langste doorsnede van de ellips.', { a: ['baan', 128, 95, { a: 80, e: .65, m: 14, v: .12 }], p: P(180, 182, 78, 0), q: P(180, 182, -78, 0), t: T(180, 206, '2a', { m: 17 }) }],
  ['Een cirkel met dezelfde a heeft dezelfde totale energie.', { a: ['baan', 180, 100, { a: 80, m: 14, v: .12, k: BLAUW }] }],
  ['En dezelfde omlooptijd: ze zijn steeds tegelijk rond.', { a: ['baan', 180, 100, { a: 80, m: 14, v: .12, k: BLAUW }], b: ['baan', 180, 100, { a: 80, e: .65, m: 14, v: .12 }] }], X);
const Eg = K(50, 40, 280, u => -165 / (1 + u * 4.6), { k: B, n: 90 }), diag = { y: P(50, 205, 0, -195, { k: INKT }), nul: L(50, 40, 290, 0, { d: 2 }), g: Eg, tn: T(334, 34, '0', { m: 16 }), tg: T(320, 92, 'Eg', { m: 17, k: B }) };
film('gv-omkeerpunt', 'De lijn van de totale energie snijdt de kromme van de gravitatie-energie. Daar is de bewegingsenergie op en keert de raket om.', 215, diag,
  ['Eg (blauw) loopt naar rechts omhoog. Eₜ (oranje) blijft gelijk: een horizontale lijn.', { t: L(50, 100, 270, 0, { k: O, d: 3 }), tt: T(300, 118, 'Eₜ', { m: 17 }) }],
  ['De afstand ertussen is Eₖ. Die wordt steeds kleiner: de raket remt af.', { t: L(50, 100, 270, 0, { k: O, d: 3 }), a: P(56, 182, 0, -78), b: P(80, 134, 0, -30), k: T(98, 176, 'Eₖ', { a: 'start', m: 17 }) }],
  ['Waar ze elkaar snijden is Eₖ nul. Daar keert de raket om.', { t: L(50, 100, 270, 0, { k: O, d: 3 }), s: bl(157, 100, 8, GEEL), k: T(166, 134, 'keert om', { a: 'start', m: 17 }) }], X);
film('gv-tweekeer', 'Met de formule m·g·h kom je op 3300 kilometer, in het echt op 6700 kilometer, omdat de kracht onderweg afneemt.', 215, { p: ['planeet', 180, 300, { r: 130 }] },
  ['Volgens ½mv² = mgh komt de raket ongeveer 3300 km hoog.', { a: P(120, 168, 0, -60), t: T(120, 98, '3300 km', { m: 17 }) }],
  ['In het echt komt hij ongeveer 6700 km hoog. Twee keer zo hoog.', { a: P(120, 168, 0, -60), t: T(120, 98, '3300 km', { m: 17 }), b: P(240, 168, 0, -122), u: T(240, 36, '6700 km', { m: 17 }) }],
  ['Hoger remt de gravitatie veel minder af. De formule m·g·h rekent met 9,8 over de hele weg.', { r: ['raket', 180, 50, {}], q: P(206, 40, 0, 16, { b: 3 }), q2: P(206, 118, 0, 44, { b: 7 }) }], X);
film('gv-optnul', 'Ligt de lijn van de totale energie precies op nul, dan snijdt hij de kromme nooit. De raket keert niet om.', 215, diag,
  ['Eₜ is negatief. De lijnen snijden elkaar: de raket keert om.', { t: L(50, 100, 270, 0, { k: O, d: 3 }), s: bl(157, 100, 8, GEEL) }],
  ['Meer snelheid bij de start. De lijn ligt hoger en het omkeerpunt ligt verder weg.', { t: L(50, 74, 270, 0, { k: O, d: 3 }), s: bl(285, 74, 8, GEEL) }],
  ['Eₜ precies nul. De kromme komt er nooit bij. De raket komt niet terug.', { t: L(50, 40, 270, 0, { k: O, d: 5 }), p: P(150, 24, 150, 0) }], X);
const gas = (n, r, k, y, b) => rij(n, i => [k + i, ['bol', 180 + ((i * .618 + .1) % 1) * 200 - 100, y + ((i * .7549 + .3) % 1) * b, { r, k: k === 'h' ? GEEL : BLAUW, tril: k === 'h' ? 5 : 2 }]]);
film('gv-dampkring', 'Lichte gasmoleculen bewegen het snelst. Halen ze de ontsnappingssnelheid, dan verdwijnen ze in de ruimte.', 210, { p: ['planeet', 180, 330, { r: 180 }] },
  ['Gasmoleculen bewegen door elkaar. Lichte moleculen (geel) gaan het snelst.', { ...gas(12, 7, 'z', 100, 44), ...gas(8, 4, 'h', 80, 60) }],
  ['Halen ze de ontsnappingssnelheid, dan verdwijnen ze in de ruimte.', { ...gas(12, 7, 'z', 100, 44), ...gas(8, 4, 'h', 6, 40), a: P(60, 90, -20, -60), b: P(300, 90, 20, -60) }],
  ['De aarde houdt stikstof en zuurstof vast. Waterstof en helium lekken weg. De maan verloor alles.', { ...gas(12, 7, 'z', 100, 44), t: T(180, 50, 'aarde: stikstof en zuurstof', { m: 17 }) }], X);
/* ---------- Cirkelbeweging ---------- */
film('gv-omtrek', 'Een steen aan een touw draait rond. De afgelegde weg in één rondje is de omtrek van de cirkel.', 215, {},
  ['De steen draait steeds even snel. Dat heet eenparig.', { c: ['steen', 120, 107, { r: 78 }] }],
  ['Rol de cirkel uit: één rondje is 2π·r lang.', { c: ['steen', 60, 80, { r: 44 }], l: L(40, 176, 276, 0, { d: 5, k: O }), t: T(180, 162, '2π · r', { m: 18 }) }],
  ['De snelheid (blauw) blijft even groot. De richting verandert steeds: langs de raaklijn.', { c: ['steen', 150, 107, { r: 74, pv: 1 }] }], X);
film('gv-spankracht', 'Zonder kracht gaat een steen rechtdoor. Het touw trekt hem steeds naar het midden.', 215, {},
  ['Zonder kracht gaat een voorwerp rechtdoor.', { b: bl(80, 107, 10, VAK), p: P(94, 107, 200, 0, { k: B }) }],
  ['Voor een bocht is een kracht nodig. Hier is dat de spankracht in het touw (oranje).', { c: ['steen', 180, 107, { r: 80, pf: 1 }] }],
  ['Middelpuntzoekend is een rol, geen extra kracht. Je tekent dus alleen de spankracht.', { c: ['steen', 180, 107, { r: 80, pf: 1 }], t: T(180, 208, 'één kracht: het touw', { m: 17 }) }], X);
film('gv-deur', 'Een auto maakt een bocht naar links. Je lichaam wil rechtdoor. De deur duwt je de bocht in.', 215, {},
  ['Van bovenaf. Je zit in een auto die rechtuit rijdt.', { a: ['blok', 180, 120, { b: 90, h: 130, k: GRIJS, rond: 14 }], j: bl(204, 120, 13, VAK), p: P(204, 104, 0, -70, { k: B }) }],
  ['De auto draait naar links. Jij wilt rechtdoor. De deur komt naar je toe.', { a: ['pad', 164, 116, { d: 'M-45 -65H45V65H-45z', k: GRIJS, draai: -20 }], j: bl(204, 106, 13, VAK), p: P(204, 90, 0, -66, { k: B }) }],
  ['De deur duwt je naar binnen, de bocht in. Er is geen kracht naar buiten.', { a: ['pad', 158, 116, { d: 'M-45 -65H45V65H-45z', k: GRIJS, draai: -20 }], j: bl(186, 106, 13, VAK), p: P(212, 96, -50, 18, { b: 6 }), t: T(290, 90, 'deur duwt', { m: 16 }) }], X);
const los = -Math.PI / 2;
film('gv-touwbreekt', 'Het touw breekt. De steen gaat rechtdoor langs de raaklijn, niet naar buiten.', 215, {},
  ['Zolang het touw heel is, trekt het de steen de bocht in.', { c: ['steen', 120, 120, { r: 74, pf: 1 }] }],
  ['Hier breekt het touw. De snelheid wijst op dat moment langs de raaklijn.', { c: ['steen', 120, 120, { r: 74, vast: los, pv: 1 }] }],
  ['Er is geen kracht meer. De steen gaat rechtdoor, langs de raaklijn.', { d: bl(120, 120, 4, INKT), o: pad('M46 120A74 74 0 1 1 194 120A74 74 0 1 1 46 120z', { streep: 1, b: 2 }), l: L(120, 46, 170, 0, { streep: 1, k: B }), s: bl(290, 46, 10, VAK) }],
  ['Niet naar buiten. Daar zou een kracht naar buiten voor nodig zijn, en die is er niet.', { d: bl(120, 120, 4, INKT), o: pad('M46 120A74 74 0 1 1 194 120A74 74 0 1 1 46 120z', { streep: 1, b: 2 }), l: L(120, 46, 0, -40, { streep: 1 }), x: ['oordeel', 150, 20, { ja: 0 }], s: bl(120, 46, 10, VAK) }], X);
film('gv-vonken', 'Vonken van een slijpschijf en modder van een wiel vliegen weg langs de raaklijn.', 210, {},
  ['Vonken van een slijpschijf vliegen recht weg, langs de raaklijn.', { w: ['aarde', 180, 90, { r: 56, k: GRIJS }], b: ['blok', 180, 156, { b: 90, h: 18, k: INKT, rond: 0 }], ...rij(5, i => ['v' + i, P(184, 146, 90 + i * 14, 6 + i * 6 - 12, { b: 2, k: '#b87700' })]) }],
  ['Modder van een fietsband ook. Daarom zit daar een spatbord.', { w: ['aarde', 180, 110, { r: 64, k: WIT }], i: ['aarde', 180, 110, { r: 54, k: WIT }], g: L(30, 177, 300, 0, { d: 4 }), p: P(116, 110, 0, -80, { b: 3, k: '#6b4a1f' }), q: P(135, 65, 60, -50, { b: 3, k: '#6b4a1f' }), rr: P(290, 196, 50, 0, { k: B }), tt: T(250, 202, 'fietst', { m: 15 }) }],
  ['Een kogelslingeraar laat dus los als de raaklijn naar het veld wijst.', { m: bl(150, 120, 12, BLAUW), o: pad('M70 120A80 80 0 1 1 230 120A80 80 0 1 1 70 120z', { streep: 1, b: 2 }), k: L(150, 120, -12, -79, { d: 2 }), s: bl(138, 41, 10, VAK), v: P(152, 39, 170, -20, { k: B }), t: T(280, 60, 'naar het veld', { m: 16 }) }], X);
const weg = pad('M60 214V170A110 110 0 0 1 170 60H350', { b: 64, r: '#d9dee6' });
film('gv-bocht', 'De wrijving met de weg houdt de auto in de bocht. Twee keer zo hard vraagt vier keer zoveel kracht.', 215, {},
  ['Alleen de weg kan de auto opzij duwen, via de wrijving met de banden.', { w: weg, a: ['autoboven', 92, 92, { h: 45 }], p: P(104, 104, 40, 40) }],
  ['Bij 36 km/h is 2400 N nodig. Rijd je twee keer zo hard, dan 9600 N: vier keer zoveel.', { a: ['staaf', 120, 180, { h: 36, b: 60, t: '36 km/h', k: VAK }], b: ['staaf', 240, 180, { h: 144, b: 60, t: '72 km/h', k: VAK }], ta: T(120, 134, '2400 N', { m: 16 }), tb: T(240, 26, '9600 N', { m: 16 }) }],
  ['Kan de weg dat niet leveren, dan gaat de auto te veel rechtdoor en vliegt hij uit de bocht.', { w: weg, a: ['autoboven', 92, 34, { h: 20 }], l: L(66, 130, 18, -66, { streep: 1 }) }], X);
film('gv-kombocht', 'In een schuine bocht wijst de normaalkracht een beetje naar het midden. Zo helpt de weg mee.', 200, {},
  ['Een vlakke weg duwt recht omhoog. Alleen de wrijving wijst naar het midden.', { g: L(40, 150, 280, 0, { d: 6 }), a: ['pad', 190, 146, { d: 'M-34 0V-22H-22L-14 -38H14L22 -22H34V0z', k: VAK }], n: P(190, 104, 0, -70, { k: B }), w: P(154, 142, -50, 0) }],
  ['Ligt de weg schuin, dan staat de normaalkracht ook schuin.', { g: L(40, 180, 280, -88, { d: 6 }), a: ['pad', 190, 130, { d: 'M-34 0V-22H-22L-14 -38H14L22 -22H34V0z', k: VAK, draai: -17.4 }], n: P(178, 90, -22, -70, { k: B }) }],
  ['Een deel ervan wijst naar het midden van de bocht. Er is dan minder wrijving nodig.', { g: L(40, 180, 280, -88, { d: 6 }), a: ['pad', 190, 130, { d: 'M-34 0V-22H-22L-14 -38H14L22 -22H34V0z', k: VAK, draai: -17.4 }], n: P(178, 90, -22, -70, { k: B }), h: P(178, 90, -22, 0, { b: 6 }), t: T(82, 60, 'naar het midden', { m: 16 }) }], X);
film('gv-baan-tijd', 'De gravitatiekracht levert de middelpuntzoekende kracht. Bij elke afstand hoort één omlooptijd, zwaar of licht.', 215, {},
  ['De gravitatiekracht (oranje) wijst naar het midden. Die houdt de satelliet in zijn baan.', { a: ['baan', 180, 107, { a: 80, m: 26, v: .15, pf: 40 }] }],
  ['De massa van de satelliet valt weg. Zwaar of licht: op dezelfde afstand even snel rond.', { a: ['baan', 180, 107, { a: 80, m: 26, v: .15, q: 14 }], t: T(56, 30, 'zwaar', { m: 16 }) }],
  ['Verder weg duurt een rondje langer. Ken je r, dan ligt T vast.', { b: ['baan', 180, 107, { a: 48, m: 22, v: .323, q: 7 }], a: ['baan', 180, 107, { a: 92, m: 22, v: .1217, k: BLAUW }] }], X);
film('gv-iss', 'Het ISS gaat in 93 minuten om de aarde. De astronauten zien ongeveer zestien keer per dag de zon opkomen.', 215, { z: ['zon', 30, 107, { r: 18 }] },
  ['Het ISS vliegt laag. Eén rondje duurt ongeveer 93 minuten.', { a: ['baan', 200, 107, { a: 80, m: 66, v: .2, q: 7 }] }],
  ['Elk rondje gaat het door de schaduw van de aarde en komt de zon weer op.', { a: ['baan', 200, 107, { a: 80, m: 66, v: 0, u: .8, q: 7 }], t: T(306, 30, 'zon komt op', { m: 15 }), }],
  ['Dat gebeurt ongeveer zestien keer per dag. Hoger gaat het trager.', { a: ['baan', 200, 107, { a: 80, m: 66, v: .2, q: 7 }], t: T(200, 112, '16×', { m: 26 }) }], X);
const geo = r => { const a = -klok.s * .5, R = 34; return `${cirkel(0, 0, 92, 'none', 'stroke="#8d99ab" stroke-width="1.8" stroke-dasharray="5 4"')}${cirkel(0, 0, R, BLAUW)}<path d="M0 0L${f(R * cos(a))} ${f(R * sin(a))}" stroke="${INKT}" stroke-width="2"/>${r.lijn ? `<path d="M${f(R * cos(a))} ${f(R * sin(a))}L${f(92 * cos(a))} ${f(92 * sin(a))}" stroke="${O}" stroke-width="2.5" stroke-dasharray="4 4"/>` : ''}${cirkel(R * cos(a), R * sin(a), 5, GEEL)}${cirkel(92 * cos(a * r.w), 92 * sin(a * r.w), 8, VAK)}`; };
X.soorten.geo = geo;
film('gv-stil', 'Van boven de noordpool gezien draait de satelliet precies met de aarde mee. Boven de grond lijkt hij stil te hangen.', 215, {},
  ['De aarde draait in 24 uur rond. Kijk naar de gele stip op de evenaar.', { g: ['geo', 180, 107, { w: 1 }] }],
  ['De satelliet draait ook in 24 uur rond. Hij blijft precies boven de stip hangen.', { g: ['geo', 180, 107, { w: 1, lijn: 1 }] }],
  ['Lager gaat hij sneller, hoger langzamer. Op maar één hoogte is het precies 24 uur.', { b: ['baan', 180, 107, { a: 58, m: 30, v: .16, q: 6, k: BLAUW }], g: ['geo', 180, 107, { w: 1, lijn: 1 }] }], X);
film('gv-schotel', 'Een schotel wijst altijd naar dezelfde plek. Het signaal is heen en terug bijna een kwart seconde onderweg.', 210, { p: ['planeet', 70, 290, { r: 130 }], d: ['pad', 90, 148, { d: 'M0 18V6M-14 -4A18 18 0 0 0 12 -18z', k: GRIJS }] },
  ['De satelliet staat stil aan de hemel. De schotel hoeft nooit te bewegen.', { a: ['sonde', 300, 36, {}], l: L(96, 138, 192, -96, { streep: 1 }) }],
  ['Het signaal gaat 36 000 km omhoog. Dat duurt ongeveer 0,12 s.', { a: ['sonde', 300, 36, {}], l: P(96, 138, 184, -92, { b: 4 }), t: T(160, 66, '0,12 s', { m: 18 }) }],
  ['En weer terug. Samen bijna een kwart seconde. Daarom wachten verslaggevers even met antwoorden.', { a: ['sonde', 300, 36, {}], l: P(282, 48, -180, 90, { b: 4 }), t: T(150, 66, 'samen 0,24 s', { m: 18 }) }], X);
/* ---------- Kepler ---------- */
const elp = (c, m = {}) => { const a = 100, b = sqrt(a * a - c * c), E = -.9, px = 180 + a * cos(E), py = 105 + b * sin(E); return { e: pad(`M80 105A100 ${f(b)} 0 1 1 280 105A100 ${f(b)} 0 1 1 80 105z`, { b: 2.5, streep: 1 }), p1: bl(180 - c, 105, 5, VAK), p2: bl(180 + c, 105, 5, VAK), t1: L(180 - c, 105, px - 180 + c, py - 105, { d: 2.5, k: B }), t2: L(180 + c, 105, px - 180 - c, py - 105, { d: 2.5, k: B }), pt: bl(px, py, 6, INKT), ...m }; };
film('gv-punaises', 'Twee punaises en een lus touw. Met een potlood teken je een ellips. Dicht bij elkaar wordt het bijna een cirkel.', 215, {},
  ['Prik twee punaises en leg er een lus touw omheen. Trek strak met een potlood en ga rond.', elp(60)],
  ['Punaises dicht bij elkaar: bijna een cirkel.', elp(12)], ['Punaises ver uit elkaar: een langgerekte ellips.', elp(88)],
  ['De zon staat in één brandpunt. In het andere staat niets.', { ...elp(60), p2: bl(240, 105, 5, WIT), z: ['zon', 120, 105, { r: 13 }] }], X);
film('gv-seizoenen', 'De aardas staat schuin. In juni is het noordelijk halfrond naar de zon gekanteld. Daarom is het dan zomer.', 215, { z: ['zon', 180, 104, { r: 22 }] },
  ['In januari staat de aarde het dichtst bij de zon. Toch is het bij ons winter.', { a: ['aarde', 316, 104, { r: 22, as: 23 }], t: T(306, 164, 'januari', { m: 17 }) }],
  ['De aardas staat schuin. In januari is het noorden van de zon af gekanteld.', { a: ['aarde', 316, 104, { r: 22, as: 23 }], t: T(306, 164, 'januari', { m: 17 }), n: T(330, 62, 'N', { m: 16 }), p: L(204, 104, 84, 0, { k: '#b87700', d: 3 }) }],
  ['In juni is het noorden naar de zon toe gekanteld. De zon staat hoger en de dagen zijn langer.', { a: ['aarde', 40, 104, { r: 22, as: 23 }], t: T(50, 164, 'juni', { m: 17 }), n: T(62, 62, 'N', { m: 16 }), p: L(156, 104, -88, 0, { k: '#b87700', d: 3 }) }], X);
const schaats = r => { const u = klok.s * r.v, c = cos(u); return `<ellipse cx="0" cy="66" rx="16" ry="4" fill="${GRIJS}"/><path d="M0 26L-8 64M0 26L8 64" stroke="${INKT}" stroke-width="6" stroke-linecap="round"/><rect x="-10" y="-14" width="20" height="42" rx="8" fill="${VAK}" ${RAND}/><path d="M${f(-r.arm * c)} -4H${f(r.arm * c)}" stroke="${INKT}" stroke-width="6" stroke-linecap="round"/>${cirkel(0, -28, 11, '#f5d3bd')}`; };
X.soorten.schaats = schaats;
film('gv-armen', 'Een kunstschaatsster trekt de armen in en draait sneller. Een komeet dicht bij de zon gaat ook sneller.', 205, {},
  ['Armen wijd: de schaatsster draait langzaam.', { a: ['schaats', 180, 90, { arm: 60, v: 3 }] }],
  ['Armen ingetrokken: ze draait sneller. Kleinere afstand, grotere snelheid.', { a: ['schaats', 180, 90, { arm: 18, v: 9 }] }],
  ['Een komeet doet hetzelfde. Dicht bij de zon gaat hij snel, ver weg langzaam.', { b: ['baan', 70, 100, { a: 130, e: .82, m: 14, mk: GEEL, v: .1, q: 7, k: BLAUW }] }], X);
film('gv-weegschaal', 'Een weegschaal van energie. Wat de gravitatie-energie verliest, wint de bewegingsenergie.', 205, {},
  ['Een komeet om de zon. Eₜ verandert niet en is negatief: hij zit vast aan de zon.', { b: ['baan', 60, 90, { a: 72, e: .6, m: 13, mk: GEEL, v: 0, u: .5, q: 7, k: BLAUW, g: 1, gx: 184, gy: -30 }] }],
  ['Naar de zon toe: Eg zakt. Eₖ moet evenveel stijgen.', { b: ['baan', 60, 90, { a: 72, e: .6, m: 13, mk: GEEL, v: 0, u: .86, q: 7, k: BLAUW, g: 1, gx: 184, gy: -30 }] }],
  ['Van de zon af gaat het andersom. Zo wisselen ze steeds.', { b: ['baan', 60, 90, { a: 72, e: .6, m: 13, mk: GEEL, v: .1, q: 7, k: BLAUW, g: 1, gx: 184, gy: -30 }] }], X);
film('gv-marsjaar', 'De aarde en Mars om de zon. Mars staat 1,52 keer zo ver en doet 1,87 jaar over een rondje.', 215, {},
  ['De aarde: afstand 1, rondje in 1 jaar.', { a: ['baan', 180, 107, { a: 58, m: 13, mk: GEEL, v: .2, k: BLAUW }] }],
  ['Mars staat 1,52 keer zo ver van de zon. De baan is langer én Mars gaat langzamer.', { a: ['baan', 180, 107, { a: 58, m: 13, mk: GEEL, v: .2, k: BLAUW }], b: ['baan', 180, 107, { a: 88.2, m: 13, mk: GEEL, v: .1067 }] }],
  ['Is de aarde 1,87 keer rond, dan is Mars één keer rond.', { a: ['baan', 180, 107, { a: 58, m: 13, mk: GEEL, v: .2, k: BLAUW }], b: ['baan', 180, 107, { a: 88.2, m: 13, mk: GEEL, v: .1067 }], t: T(320, 30, '1,87 jaar', { m: 16 }) }], X);
film('gv-zelfde-midden', 'Je mag alleen banen om hetzelfde hemellichaam vergelijken. Om de zon geldt een ander getal dan om Jupiter.', 210, {},
  ['Planeten om de zon: a³/T² is voor allemaal hetzelfde getal.', { a: ['baan', 100, 100, { a: 40, m: 16, mk: GEEL, v: .3, q: 5, k: BLAUW }], b: ['baan', 100, 100, { a: 78, m: 16, mk: GEEL, v: .11, q: 7 }], t: T(100, 200, 'om de zon', { m: 16 }) }],
  ['Manen om Jupiter: ook één getal, maar een ander en veel kleiner. Jupiter is lichter dan de zon.', { a: ['baan', 100, 100, { a: 40, m: 16, mk: GEEL, v: .3, q: 5, k: BLAUW }], b: ['baan', 100, 100, { a: 78, m: 16, mk: GEEL, v: .11, q: 7 }], t: T(100, 200, 'om de zon', { m: 16 }), c: ['baan', 270, 100, { a: 34, m: 15, mk: VAK, v: .26, q: 4, k: GRIJS }], d: ['baan', 270, 100, { a: 62, m: 15, mk: VAK, v: .1056, q: 5, k: GRIJS }], u: T(270, 200, 'om Jupiter', { m: 16 }) }],
  ['Vergelijk dus alleen banen met hetzelfde lichaam in het midden.', { a: ['baan', 100, 100, { a: 40, m: 16, mk: GEEL, v: .3, q: 5, k: BLAUW }], b: ['baan', 100, 100, { a: 78, m: 16, mk: GEEL, v: .11, q: 7 }], c: ['baan', 270, 100, { a: 34, m: 15, mk: VAK, v: .26, q: 4, k: GRIJS }], d: ['baan', 270, 100, { a: 62, m: 15, mk: VAK, v: .1056, q: 5, k: GRIJS }], x: T(190, 34, '≠', { m: 32 }) }], X);
const STAP = (() => { let x = -110, y = 0, vx = 0, vy = -1; const uit = [[x, y]], mu = 110; for (let i = 0; i < 7; i++) { const q = Math.hypot(x, y), dt = 42; vx -= mu * x / q ** 3 * dt; vy -= mu * y / q ** 3 * dt; x += vx * dt; y += vy * dt; uit.push([x, y]); } return uit; })();
film('gv-beeldje', 'Een model tekent een baan in stapjes. Bij elk stapje rekent het de kracht, de snelheid en de plaats opnieuw uit.', 215, { p: ['planeet', 180, 165, { r: 26 }] },
  ['Een model werkt als een film: beeldje voor beeldje. Hier is de satelliet nu.', { s0: bl(180 + STAP[0][0], 165 + STAP[0][1], 8, VAK), f: P(180 + STAP[0][0] + 12, 165, 40, 0) }],
  ['Reken de kracht uit, pas de snelheid aan en zet één stapje.', { ...rij(2, i => ['s' + i, bl(180 + STAP[i][0], 165 + STAP[i][1], i === 1 ? 8 : 5, i === 1 ? VAK : GRIJS)]), l0: L(180 + STAP[0][0], 165 + STAP[0][1], STAP[1][0] - STAP[0][0], STAP[1][1] - STAP[0][1], { d: 2.5 }) }],
  ['Begin opnieuw. Zo ontstaat de baan, stapje voor stapje.', { ...rij(6, i => ['l' + i, L(180 + STAP[i][0], 165 + STAP[i][1], STAP[i + 1][0] - STAP[i][0], STAP[i + 1][1] - STAP[i][1], { d: 2.5 })]), ...rij(7, i => ['s' + i, bl(180 + STAP[i][0], 165 + STAP[i][1], i === 6 ? 8 : 5, i === 6 ? VAK : GRIJS)]) }], X);
film('gv-veel-lichamen', 'Een sonde voelt de zon, de aarde en Jupiter tegelijk. Een model telt al die krachten op.', 210, {},
  ['Eén planeet en één zon: daar zijn formules voor.', { b: ['baan', 180, 105, { a: 78, m: 20, mk: GEEL, v: .14, k: BLAUW }] }],
  ['Een sonde voelt de zon, de aarde, Jupiter en nog meer tegelijk. Daar bestaat geen formule voor.', { z: ['zon', 60, 150, { r: 20 }], a: bl(110, 50, 11, BLAUW), j: bl(310, 60, 22, VAK), s: ['sonde', 200, 120, {}], p1: P(184, 124, -70, 14), p2: P(186, 110, -22, -20, { b: 3 }), p3: P(220, 110, 36, -22) }],
  ['Een model telt alle krachten bij elkaar op en zet dan een stapje. Zo worden ruimtevluchten berekend.', { z: ['zon', 60, 150, { r: 20 }], a: bl(110, 50, 11, BLAUW), j: bl(310, 60, 22, VAK), s: ['sonde', 200, 120, {}], p1: P(182, 120, -56, -28, { b: 6 }), t: T(210, 170, 'één kracht samen', { m: 17 }) }], X);
const benader = n => 'M80 190' + Array.from({ length: n }, (_, i) => { const a = (i + 1) / n * Math.PI; return `L${f(180 - 100 * cos(a))} ${f(190 - 100 * sin(a) * 1.4)}`; }).join('');
film('gv-halveer', 'Met een halve tijdstap volgt het model de baan beter. Verandert er niets meer, dan is de stap klein genoeg.', 215, { r: K(80, 190, 200, u => 140 * sqrt(Math.max(0, 1 - (2 * u - 1) ** 2)), { k: '#8d99ab', streep: 1, n: 120 }) },
  ['Grote stappen: de baan van het model wijkt af van de echte baan (stippellijn).', { m: pad(benader(3), { r: O }), t: T(180, 180, 'dt groot', { m: 17 }) }],
  ['Halveer dt. Het verschil is al veel kleiner.', { m2: pad(benader(6), { r: O }), t: T(180, 180, 'dt gehalveerd', { m: 17 }) }],
  ['Halveer nog eens. Verandert de uitkomst niet meer merkbaar, dan was dt klein genoeg.', { m3: pad(benader(12), { r: O }), t: T(180, 180, 'klein genoeg', { m: 17 }) }], X);
/* ---------- Zwaartekrachtslinger ---------- */
const kom = pad('M30 50C70 50 90 180 180 180S290 50 330 50', { b: 5 });
film('gv-skater', 'Een skater rijdt een kom in en wint snelheid. Aan de overkant verliest hij die weer. Zo gaat een sonde langs Jupiter.', 215, {},
  ['Een skater rijdt de kom in en wint snelheid.', { k: kom, s: bl(80, 82, 12, VAK), p: P(90, 96, 22, 44, { k: B }) }],
  ['Onderin gaat hij het hardst.', { k: kom, s: bl(180, 165, 12, VAK), p: P(196, 165, 90, 0, { k: B }) }],
  ['Aan de overkant raakt hij die snelheid weer kwijt. Op de rand is hij even snel als bij het begin.', { k: kom, s: bl(284, 74, 12, VAK), p: P(290, 60, 14, -30, { k: B }) }],
  ['De sonde doet hetzelfde langs Jupiter. Voor en na even snel, alleen de richting is anders.', { j: bl(180, 120, 26, VAK), a: pad('M40 196Q150 20 330 90', { r: B, streep: 1 }), s: ['sonde', 300, 80, {}], p: P(40, 196, 26, -40, { k: B }), q: P(314, 86, 44, 18, { k: B }) }], X);
film('gv-voyager', 'Voyager 2 vloog langs Jupiter, Saturnus, Uranus en Neptunus. Elke planeet gaf extra snelheid.', 205, { a: bl(24, 170, 8, BLAUW), j: bl(100, 130, 18, VAK), z: ['pad', 180, 82, { d: 'M-26 6L26 -6', b: 4 }], z2: bl(180, 82, 13, GEEL), u: bl(256, 70, 10, BLAUW), n: bl(330, 106, 10, BLAUW) },
  ['Een raket kan niet genoeg brandstof meenemen voor de verste planeten.', { s: ['sonde', 50, 146, {}] }],
  ['Bij Jupiter krijgt Voyager 2 extra snelheid en een bocht naar Saturnus.', { l: pad('M24 170Q80 90 150 88', { r: B, streep: 1 }), s: ['sonde', 138, 88, {}], t: T(100, 170, 'Jupiter', { m: 16 }) }],
  ['Dan langs Saturnus, Uranus en Neptunus. In twaalf jaar in plaats van ongeveer dertig.', { l: pad('M24 170Q80 90 150 72Q190 50 256 46Q310 56 336 82', { r: B, streep: 1 }), s: ['sonde', 334, 78, {}], t: T(180, 170, '12 jaar', { m: 20 }) }], X);
film('gv-trein', 'De sonde wint energie, Jupiter verliest evenveel. Jupiter is zo zwaar dat je daar niets van merkt.', 205, {},
  ['Een tennisbal kaatst tegen een rijdende trein en vliegt sneller terug.', { t: ['blok', 80, 110, { b: 130, h: 70, k: GRIJS }], w1: bl(44, 152, 10, INKT), w2: bl(116, 152, 10, INKT), g: L(10, 164, 340, 0, { d: 4 }), pt: P(60, 60, 60, 0, { k: B }), b: bl(180, 110, 9, GEEL), p: P(194, 110, 130, 0) }],
  ['De trein remt daarbij een heel klein beetje af. Niemand in de trein merkt dat.', { t: ['blok', 80, 110, { b: 130, h: 70, k: GRIJS, t: 'niets gemerkt', m: 15 }], w1: bl(44, 152, 10, INKT), w2: bl(116, 152, 10, INKT), g: L(10, 164, 340, 0, { d: 4 }), pt: P(60, 60, 59, 0, { k: B }), b: bl(320, 110, 9, GEEL) }],
  ['Jupiter is de trein, de sonde de bal. De sonde wint energie, Jupiter verliest precies evenveel.', { j: bl(110, 100, 56, VAK, { t: 'Jupiter' }), s: ['sonde', 270, 100, {}], t: T(270, 60, '+ energie', { m: 17 }), u: T(110, 180, '− evenveel', { m: 17 }) }], X);
film('gv-voorofachter', 'Achter de planeet langs wint de sonde snelheid. Voor de planeet langs verliest hij snelheid.', 215, { j: bl(180, 105, 32, VAK, { t: 'Jupiter' }), v: P(216, 105, 60, 0, { k: B, b: 5 }) },
  ['De planeet beweegt naar rechts.', {}],
  ['Achter de planeet langs: de sonde wordt meegetrokken en wint snelheid.', { a: pad('M150 208Q110 80 190 40Q240 20 330 24', { r: O }), s: ['sonde', 122, 130, {}], u: T(66, 60, 'sneller', { m: 18 }) }],
  ['Vóór de planeet langs: de sonde wordt tegengehouden en verliest snelheid.', { a: pad('M200 208Q300 130 240 60Q200 30 120 24', { r: O }), s: ['sonde', 264, 128, {}], u: T(300, 194, 'langzamer', { m: 18 }) }], X);
