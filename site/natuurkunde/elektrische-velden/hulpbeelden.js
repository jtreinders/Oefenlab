/* Animaties onder de hulpknoppen van Elektrische velden (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, GEEL, f } from '../hulpbouw.js';
const { sin, cos, min, max, PI } = Math, TAU = 2 * PI, rij = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const mens = r => `<rect x="-14" y="-46" width="28" height="46" rx="9" fill="${r.k || BLAUW}" ${RAND}/><circle cy="-59" r="13" fill="#f3d3b3" ${RAND}/>`;
/* n knikkers op een rijtje van hoogstens vijf. */
const knikkers = r => rij(Math.round(r.n), i => `<circle cx="${(i % 5) * 17 - 34}" cy="${Math.floor(i / 5) * 17}" r="7" fill="${BLAUW}" ${RAND}/>`);
/* Verfspuit van opzij; ernaast het vlak van voren: op 1× de afstand 1 vakje, op 2× de afstand 2 bij 2 vakjes. */
const spuit = r => { const a = r.a, z = 22 * a, x = 75 * a, n = Math.round(a), v = 44 * a / n; return `<path d="M0 0L${f(x)} ${f(-z)}V${f(z)}Z" fill="${VAK}" opacity=".25"/><path d="M${f(x)} ${f(-z)}V${f(z)}" stroke="${VAK}" stroke-width="6"/><rect x="-34" y="-11" width="34" height="22" rx="4" fill="${GRIJS}" ${RAND}/>${rij(n * n, i => `<rect x="${f(195 + (i % n) * v)}" y="${f(-z + Math.floor(i / n) * v)}" width="${f(v)}" height="${f(v)}" fill="${VAK}" fill-opacity="${f(1 / a / a)}" ${RAND}/>`)}`; };
/* Vlaggetjes in de wind: elk vlaggetje wijst met de wind mee. */
const vlaggen = r => rij(r.n ? 15 : 1, i => { const x = (r.n ? i % 5 : 2) * 62, y = (r.n ? Math.floor(i / 5) : 1) * 54, g = 4 * sin(TAU * (.8 * klok.s - x / 200)); return `<g transform="translate(${x} ${y})"><path d="M0 0V34" stroke="${INKT}" stroke-width="3"/><path d="M1 1Q14 ${f(-3 + g)} 32 ${f(4 + g)}L1 15Z" fill="${VAK}" ${RAND}/></g>`; });
/* Helling met een bal: h = hoogte, b = breedte. De bal versnelt gelijkmatig. */
const helling = r => { const u = min(1, (klok.s % 2.6) / 1.9), s = u * u, x = -r.b + r.b * s, y = -r.h * (1 - s); return `<path d="M${f(-r.b)} ${f(-r.h)}L0 0H70" fill="none" stroke="${INKT}" stroke-width="5"/><path d="M${f(-r.b)} ${f(-r.h)}V0H0" fill="none" stroke="${GRIJS}" stroke-width="2" stroke-dasharray="5 5"/><circle cx="${f(x + 5)}" cy="${f(y - 12)}" r="10" fill="${VAK}" ${RAND}/>`; };
/* Beker water die leegloopt in zee. */
const beker = r => `<path d="M-30 -50V0H30V-50" fill="none" stroke="${INKT}" stroke-width="3.5"/><rect x="-28" y="${f(-44 * r.v)}" width="56" height="${f(44 * r.v)}" fill="${BLAUW}"/>`;
const S = { soorten: { mens, knikkers, spuit, vlaggen, helling, beker } };
film('ev-knikkers', 'Twee kinderen met evenveel knikkers. Er gaan er drie van de een naar de ander.', 200, { a: ['mens', 90, 110, { k: VAK }], b: ['mens', 270, 110, {}] },
  ['Twee kinderen hebben allebei tien knikkers. Dat is in balans: neutraal.', { p: ['knikkers', 90, 136, { n: 10 }], q: ['knikkers', 270, 136, { n: 10 }] }],
  ['Er gaan drie knikkers naar rechts. Rechts heeft er drie te veel, links drie te weinig.', { p: ['knikkers', 90, 136, { n: 7 }], q: ['knikkers', 270, 136, { n: 13 }], r: P(140, 150, 70, 0, { d: 6 }) }],
  ['Samen zijn het er nog steeds twintig. Elektronen verdwijnen niet, ze verhuizen.', { p: ['knikkers', 90, 136, { n: 7 }], q: ['knikkers', 270, 136, { n: 13 }], u: T(180, 40, 'samen 20', { m: 17 }) }], S);
film('ev-zee', 'Een beker water loopt leeg in de zee. De zee merkt er niets van.', 190, { z: ['blok', 180, 150, { b: 320, h: 34, k: BLAUW }] },
  ['Een volle beker staat boven de zee.', { b: ['beker', 120, 80, { v: 1 }] }],
  ['Je laat hem leeglopen. De beker is leeg, maar de zee wordt niet zichtbaar hoger.', { b: ['beker', 120, 80, { v: 0 }], p: P(190, 60, 0, 60, { d: 7, k: BLAUW }) }],
  ['De aarde is zo groot dat hij elektronen kan opnemen en afgeven. Hij blijft neutraal.', { b: ['beker', 120, 80, { v: 0 }], u: T(240, 60, 'aarde = zee', { m: 17 }) }], S);
film('ev-spuit', 'Een verfspuit op twee keer zo grote afstand: dezelfde verf over vier keer zoveel vlak.', 200, {},
  ['Je spuit verf op een vlak. Alle verf komt op één vakje.', { s: ['spuit', 50, 95, { a: 1 }] }],
  ['Ga twee keer zo ver weg staan. Het vlak is twee keer zo hoog én twee keer zo breed.', { s: ['spuit', 50, 95, { a: 2 }] }],
  ['Dezelfde verf over vier vakjes: per vakje vier keer zo weinig. Zo gaat het ook met de kracht.', { s: ['spuit', 50, 95, { a: 2 }], u: T(299, 180, '4 vakjes, elk ¼', { m: 15 }) }], S);
film('ev-vlaggen', 'Vlaggetjes laten op elke plek zien waar de wind naartoe gaat. Zo is er op elke plek een veld.', 190, {},
  ['Zet één vlaggetje neer. Je ziet waar de wind op die plek naartoe gaat.', { v: ['vlaggen', 42, 14, { n: 0 }] }],
  ['Zet overal vlaggetjes. Nu zie je de wind op het hele veld. Ook zonder vlaggetje waait het daar.', { v: ['vlaggen', 42, 14, { n: 1 }] }], S);
film('ev-helling', 'Twee hellingen van dezelfde hoogte. Steil of flauw: onderaan gaat de bal even snel.', 190, {},
  ['Een bal rolt van een steile helling. De kracht is steeds even groot, dus hij versnelt gelijkmatig.', { h: ['helling', 220, 160, { h: 110, b: 90 }] }],
  ['Deze helling is even hoog, maar langer. De kracht is kleiner en de weg is langer.', { h: ['helling', 270, 160, { h: 110, b: 220 }] }],
  ['Onderaan is de snelheid even groot. De hoogte telt. Bij ladingen is dat de spanning.', { h: ['helling', 270, 160, { h: 110, b: 220 }], u: T(250, 60, 'hoogte = spanning', { m: 16 }) }], S);
