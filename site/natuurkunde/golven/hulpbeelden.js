/* Animaties onder de hulpknoppen van Golven (LABSTIJL.md §7a). De teksten staan in uitleghulp.js, de bouwstenen in ../hulpbouw.js. */
import { film, klok, T, P, L, RAND, INKT, VAK, BLAUW, GRIJS, f } from '../hulpbouw.js';
const { sin, cos, abs, max, PI } = Math, TAU = 2 * PI, rij = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const mens = (x, y, k = BLAUW, kop = '#f3d3b3') => `<g transform="translate(${f(x)} ${f(y)})"><rect x="-9" y="-30" width="18" height="30" rx="7" fill="${k}" ${RAND}/><circle cy="-39" r="9" fill="${kop}" ${RAND}/></g>`;
/* Publiek op een rij. v = 0: iedereen zit. Eén persoon heeft een andere kleur. */
const publiek = r => rij(13, i => { const h = r.v === 0 ? 0 : max(0, cos(TAU * (.4 * klok.s - i / 9))) ** 2; return mens(i * 26, -26 * h, i === 6 ? VAK : BLAUW) + `<path d="M${i * 26 - 11} 2h22" stroke="${INKT}" stroke-width="4"/>`; });
/* Rij mensen die elkaar een duwtje doorgeven. */
const duw = r => rij(10, i => { const u = r.v === 0 ? 0 : 11 * sin(TAU * (.35 * klok.s - i / 7)); return mens(i * 33 + u, 0, i === 5 ? VAK : BLAUW); });
/* Trein: wagons van lengte b die voorbij een paal rijden met 40 px/s. */
const trein = r => { const b = r.b, x0 = (40 * klok.s) % b; return `<g clip-path="inset(0)">${rij(Math.ceil(320 / b) + 2, i => { const x = x0 + (i - 2) * b, a = max(0, x), e = Math.min(320, x + b - 5); return e - a < 4 ? '' : `<rect x="${f(a)}" y="-34" width="${f(e - a)}" height="28" rx="4" fill="${VAK}" ${RAND}/>`; })}<path d="M0 0H320" stroke="${INKT}" stroke-width="4"/></g>`; };
/* Springtouw met n bogen. */
const touw = r => { const c = cos(TAU * .7 * klok.s), n = Math.round(r.n); return `<path d="M${Array.from({ length: 61 }, (_, i) => `${f(i / 60 * 270)} ${f(-48 * c * sin(n * PI * i / 60))}`).join('L')}" fill="none" stroke="${INKT}" stroke-width="4"/>${rij(n + 1, i => `<circle cx="${f(i * 270 / n)}" r="7" fill="${i % n ? '#fff' : VAK}" ${RAND}/>`)}`; };
/* Twee mensen op een plank: samen of om de beurt. */
const plank = r => { const a = sin(TAU * .6 * klok.s), b = r.tegen ? -a : a, som = (a + b) / 2; return `<path d="M-120 ${f(18 * a)}H-50M50 ${f(18 * b)}H120" stroke="${INKT}" stroke-width="5"/>${mens(-85, 18 * a - 3, BLAUW)}${mens(85, 18 * b - 3, VAK)}<path d="M0 ${f(-26 * som)}m-16 0h32" stroke="${INKT}" stroke-width="6"/><path d="M-30 0H30" stroke="${GRIJS}" stroke-width="1.6" stroke-dasharray="4 5"/>`; };
/* Eend in het water; v = snelheid t.o.v. de golven. */
const eend = r => { const D = 5, c = 34, v = r.v * c, u = klok.s % D, x = v * (u - D / 2); return `${rij(14, i => { const te = i * .55 - (14 * .55 - D), a = u - te; return a > 0 && c * a < 110 ? `<circle cx="${f(v * (te - D / 2))}" r="${f(c * a)}" fill="none" stroke="${BLAUW}" stroke-width="2"/>` : ''; })}<g transform="translate(${f(x)} 0)"><ellipse rx="15" ry="9" fill="#f2c14e" ${RAND}/><circle cx="12" cy="-9" r="7" fill="#f2c14e" ${RAND}/><path d="M18 -10l8 2l-8 3z" fill="${VAK}" ${RAND}/></g>`; };
const S = { soorten: { publiek, duw, trein, touw, plank, eend } };
film('go-wave', 'Een wave in een stadion: iedereen gaat staan en zitten, maar niemand loopt mee.', 150, {},
  ['Het publiek zit op een rij.', { p: ['publiek', 24, 126, { v: 0 }] }],
  ['Iedereen staat op, net iets later dan zijn buur. Er loopt een golf door het publiek.', { p: ['publiek', 24, 126, {}], q: P(120, 30, 110, 0, { d: 6, k: BLAUW }) }],
  ['Kijk naar één persoon. Die gaat alleen op en neer. De golf gaat vooruit, het publiek niet.', { p: ['publiek', 24, 126, {}] }], S);
film('go-duw', 'Mensen in een rij geven een duwtje door. Iedereen gaat heen en weer in de richting van de golf.', 140, {},
  ['Een rij mensen staat dicht op elkaar.', { d: ['duw', 32, 120, { v: 0 }] }],
  ['De eerste duwt en trekt. Het duwtje wordt doorgegeven. Soms staan ze dicht op elkaar, soms ver uit elkaar.', { d: ['duw', 32, 120, {}], q: P(120, 36, 110, 0, { d: 6, k: BLAUW }) }], S);
film('go-trein', 'Een trein met lange of korte wagons rijdt even snel. Bij korte wagons komen er meer per seconde voorbij.', 160, { p: L(180, 20, 0, 106, { d: 5, k: BLAUW }) },
  ['Een trein rijdt langs een paal. Tel de wagons die voorbijkomen.', { t: ['trein', 20, 122, { b: 100 }] }],
  ['Deze trein is even snel, maar de wagons zijn half zo lang. Er komen er twee keer zoveel per seconde voorbij.', { t: ['trein', 20, 122, { b: 50 }] }],
  ['Snelheid = aantal per seconde × lengte van één wagon. Bij een golf: v = f · λ.', { t: ['trein', 20, 122, { b: 50 }], u: T(180, 152, 'v = f · λ', { m: 18 }) }], S);
film('go-touw', 'Een springtouw met één boog en met twee bogen. In het midden ontstaat een knoop.', 170, {},
  ['Twee mensen draaien een springtouw. Er is één grote boog: de grondtoon.', { t: ['touw', 45, 84, { n: 1 }] }],
  ['Draai twee keer zo snel. Er komen twee bogen. Het midden staat stil: een knoop.', { t: ['touw', 45, 84, { n: 2 }], u: T(180, 162, 'knoop') }],
  ['Nog sneller: drie bogen. Alleen bij bepaalde snelheden lukt het.', { t: ['touw', 45, 84, { n: 3 }] }], S);
film('go-samen', 'Twee mensen maken golven. Gelijk op en neer geeft samen een grote beweging, om de beurt geeft niets.', 170, {},
  ['Twee mensen gaan gelijk op en neer. Het streepje in het midden is de som: een grote beweging.', { p: ['plank', 180, 96, {}], u: T(180, 158, 'in fase: versterken') }],
  ['Ze gaan om de beurt. De een is hoog als de ander laag is. De som blijft nul.', { p: ['plank', 180, 96, { tegen: true }], u: T(180, 158, 'in tegenfase: uitdoven') }], S);
film('go-eend', 'Een eend maakt golven in het water. Zwemt hij, dan liggen de golven voor hem dichter op elkaar.', 220, {},
  ['Een eend dobbert op zijn plek. De golven gaan naar alle kanten even ver uit elkaar.', { e: ['eend', 180, 110, { v: 0 }] }],
  ['De eend zwemt. Hij gaat zijn eigen golven achterna. Voor hem liggen ze dicht op elkaar, achter hem ver uit elkaar.', { e: ['eend', 180, 110, { v: .5 }] }], S);
