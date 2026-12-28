/* Animaties onder de hulpknoppen van Trillingen (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, WIT, GEEL, f } from '../hulpbouw.js';
const { sin, cos, PI } = Math, TAU = 2 * PI;
/* Schommel aan (0,0), 110 lang. a = grootste hoek in graden, v = trillingen per seconde, vast = vaste hoek. */
const schommel = r => { const h = (r.vast ?? r.a * cos(TAU * (r.v || .5) * klok.s)) * PI / 180, X = 110 * sin(h), Y = 110 * cos(h); return `<path d="M0 0L${f(X)} ${f(Y)}" stroke="${INKT}" stroke-width="3"/><g transform="translate(${f(X)} ${f(Y)}) rotate(${f(-h * 180 / PI)})"><path d="M-16 0H16" stroke="${INKT}" stroke-width="5"/><rect x="-8" y="-27" width="16" height="26" rx="6" fill="${r.k || VAK}" ${RAND}/><circle cy="-36" r="9" fill="#f3d3b3" ${RAND}/></g>`; };
/* Teller: rondjes op een baan. */
const baan = r => { const u = r.u ?? klok.s * (r.v || .3), h = TAU * u; return `<circle r="62" fill="none" stroke="${GRIJS}" stroke-width="16"/><circle r="62" fill="none" stroke="${INKT}" stroke-width="1.6" stroke-dasharray="4 5"/><path d="M52 0H74" stroke="${INKT}" stroke-width="4"/><circle cx="${f(62 * cos(h))}" cy="${f(-62 * sin(h))}" r="10" fill="${VAK}" ${RAND}/>${r.d === undefined ? '' : `<circle cx="${f(62 * cos(h - TAU * r.d))}" cy="${f(-62 * sin(h - TAU * r.d))}" r="10" fill="${BLAUW}" ${RAND}/>`}`; };
/* Kuil met een bal: x heen en weer (of vast), dieper is steiler. */
const kuil = r => { const u = r.vast ?? cos(TAU * .4 * klok.s), x = 110 * u; return `<path d="M-140 ${f(-140 * 140 / 150)}Q0 ${f(140 * 140 / 150)} 140 ${f(-140 * 140 / 150)}" fill="none" stroke="${INKT}" stroke-width="5"/><circle cx="${f(x)}" cy="${f(-x * x / 150 - 14)}" r="12" fill="${VAK}" ${RAND}/>`; };
/* Kar met lading aan een elastiek: n dozen, trilt met T ~ √n. */
const kar = r => { const x = 40 * sin(TAU * klok.s * .9 / Math.sqrt(r.n)); return `<path d="M-150 -14${Array.from({ length: 12 }, (_, i) => `L${f(-150 + (150 + x - 34) * (i + 1) / 13)} ${i % 2 ? -7 : -21}`).join('')}L${f(x - 34)} -14" fill="none" stroke="${INKT}" stroke-width="2.4"/>${Array.from({ length: r.n }, (_, i) => `<rect x="${f(x - 30 + (i % 2) * 30)}" y="${-50 - 28 * Math.floor(i / 2)}" width="29" height="27" fill="${i ? BLAUW : VAK}" ${RAND}/>`).join('')}<rect x="${f(x - 34)}" y="-23" width="68" height="10" fill="${GRIJS}" ${RAND}/><circle cx="${f(x - 20)}" cy="-7" r="7" fill="${INKT}"/><circle cx="${f(x + 20)}" cy="-7" r="7" fill="${INKT}"/>`; };
/* Lekkende kraan: elke r.T seconden een druppel. */
const kraan = r => { const u = (klok.s / r.T % 1) * r.T, y = 34 + Math.max(0, u - .12) ** 2 * 420; return `<path d="M-60 -10H-6Q14 -10 14 12V26H-6V14Q-6 10 -12 10H-60z" fill="${GRIJS}" ${RAND}/><path d="M-34 -10V-24M-48 -24H-20" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/>${y < 128 ? `<path d="M4 ${f(y - 8)}q-8 13 0 17q8 -4 0 -17z" fill="${BLAUW}" ${RAND}/>` : ''}<path d="M-30 136H38L32 160H-24z" fill="${WIT}" ${RAND}/>`; };
const S = { soorten: { kraan, schommel, baan, kuil, kar } }, balk = L(110, 24, 140, 0, { d: 6 }), grond = L(20, 200, 320, 0);
film('tr-schommel', 'Eén trilling is heen én terug. Van voor naar achter is pas een halve trilling.', 215, { b: balk, g: grond },
  ['Een schommel begint achteraan.', { s: ['schommel', 180, 26, { vast: -40 }], t: T(60, 60, 'start') }],
  ['Hij is nu vooraan. Dit is pas een halve trilling.', { s: ['schommel', 180, 26, { vast: 40 }], t: T(300, 60, '½ T') }],
  ['Hij is weer terug bij het begin. Nu is er één hele trilling voorbij.', { s: ['schommel', 180, 26, { vast: -40 }], t: T(60, 60, '1 T') }], S);
film('tr-kuil', 'Een bal in een kuil: hoe verder van het midden, hoe steiler en hoe harder de bal terug wil.', 210, {},
  ['Leg een bal in een kuil. Op de bodem blijft hij liggen: de evenwichtsstand.', { k: ['kuil', 180, 160, { vast: 0 }] }],
  ['Leg je hem hoger, dan is de helling steiler. De kracht terug is groter.', { k: ['kuil', 180, 160, { vast: 1 }], p: P(256, 60, -44, 34, { d: 6 }), t: T(214, 52, 'kracht') }],
  ['Laat los. Op de bodem heeft hij snelheid. Daarom schiet hij door naar de andere kant.', { k: ['kuil', 180, 160, {}] }], S);
film('tr-kar', 'Vier keer zoveel lading aan hetzelfde elastiek: de kar gaat twee keer zo langzaam heen en weer.', 200, { m: ['blok', 24, 160, { b: 12, h: 90, k: GRIJS }], g: L(18, 192, 330, 0) },
  ['Een kar met één doos zit aan een elastiek. Hij gaat vlot heen en weer.', { k: ['kar', 180, 190, { n: 1 }] }],
  ['Met vier dozen is de kar moeilijker op gang te brengen. Hij gaat twee keer zo langzaam.', { k: ['kar', 180, 190, { n: 4 }] }], S);
film('tr-baan', 'Een loper op een ronde baan: hele rondjes tellen niet mee voor de plek op de baan.', 200, {},
  ['Een loper rent rondjes. Eén ronde is één trilling.', { b: ['baan', 110, 100, { v: .35 }] }],
  ['Na 2,25 rondes staat hij op een kwart van de baan.', { b: ['baan', 110, 100, { u: .25 }], t: T(270, 86, 'fase 2,25', { m: 18 }) }],
  ['De hele rondes zie je niet meer. Het stuk achter de komma is de gereduceerde fase.', { b: ['baan', 110, 100, { u: .25 }], t: T(270, 86, 'fase 2,25', { m: 18 }), u: T(270, 116, 'gereduceerd 0,25', { m: 18 }) }], S);
film('tr-lopers', 'Twee lopers met hetzelfde tempo houden steeds dezelfde afstand. Dat is hun faseverschil.', 200, {},
  ['Twee lopers rennen even snel. De blauwe loopt een kwart ronde achter.', { b: ['baan', 110, 100, { v: .3, d: .25 }], t: T(270, 104, 'verschil 0,25', { m: 18 }) }],
  ['Een halve ronde achter: ze zijn steeds tegenover elkaar. Dat heet tegenfase.', { b: ['baan', 110, 100, { v: .3, d: .5 }], t: T(270, 104, 'verschil 0,5', { m: 18 }) }],
  ['Een hele ronde achter: ze lopen weer gelijk op.', { b: ['baan', 110, 100, { v: .3, d: 1 }], t: T(270, 104, 'verschil 1', { m: 18 }) }], S);
film('tr-duwen', 'Duw je een schommel op het goede moment, dan komt hij steeds hoger. Op het verkeerde moment rem je hem af.', 215, { b: balk, g: grond },
  ['Geef een schommel één duw. Hij gaat heen en weer met zijn eigen tempo.', { s: ['schommel', 180, 26, { a: 14 }] }],
  ['Duw elke keer als hij terugkomt. Elk duwtje geeft er wat energie bij.', { s: ['schommel', 180, 26, { a: 30 }], p: P(50, 120, 46, 0, { d: 7 }) }],
  ['Na veel kleine duwtjes gaat hij heel hoog. Dat is resonantie.', { s: ['schommel', 180, 26, { a: 52 }], p: P(20, 110, 46, 0, { d: 7 }) }],
  ['Duw je in een ander tempo, dan rem je hem de ene keer en help je hem de andere keer.', { s: ['schommel', 180, 26, { a: 10 }], p: P(50, 120, 46, 0, { d: 7 }), q: P(310, 120, -46, 0, { d: 7, k: '#2b6cb0' }) }], S);
film('tr-kraan', 'Een lekkende kraan. Eerst valt er elke seconde een druppel, daarna elke halve seconde.', 210, {},
  ['Tussen twee druppels zit 1 seconde. Dat zijn 60 druppels per minuut.', { k: ['kraan', 110, 36, { T: 1 }], t: T(250, 80, 'T = 1 s'), u: T(250, 112, '60 per minuut') }],
  ['Nu zit er een halve seconde tussen. Dat zijn 60/0,5 = 120 druppels per minuut.', { k: ['kraan', 110, 36, { T: .5 }], t: T(250, 80, 'T = 0,5 s'), u: T(250, 112, '120 per minuut') }], S);
