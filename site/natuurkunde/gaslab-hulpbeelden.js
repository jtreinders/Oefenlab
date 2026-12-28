/* Animaties onder de hulpknoppen van Gassen en druk (LABSTIJL.md §7a). De teksten staan in bronnen/stoffenlab/src/uitleghulp-gas.js; de pagina wordt
   gebouwd met bronnen/stoffenlab/build.py. Animaties: hulpbouw.js. Test: bronnen/tests/uitleghulp-natuurkunde.test.mjs. */
import { film, klok, f, INKT, VAK, BLAUW, GRIJS, GEEL, WIT } from './hulpbouw.js';
const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], P = (x, y, dx, dy) => ['pijl', x, y, { dx, dy }], R = `stroke="${INKT}" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"`;
const M = v => ['meter', 300, 80, { v, t: 'druk' }], gas = (x, y, b, h, n, v, r = {}) => ['deeltjes', x, y, { b, h, n, v, k: VAK, ...r }];
/* Hagelstenen op een paraplu; n per seconde. */
const hagel = r => Array.from({ length: Math.round(r.n) }, (_, i) => { const u = (klok.s * .9 + i * .618 + (r.n < 2 ? .5 : 0)) % 1, x = -70 + 140 * (((Math.sin(i * 91.7 + 2) * 43758.5) % 1 + 1) % 1), top = -Math.sqrt(Math.max(0, 1 - (x / 84) ** 2)) * 46, y = u < .6 ? -130 + (top + 130) * u / .6 : top - 30 * Math.sin((u - .6) / .4 * Math.PI) * .6; return `<circle cx="${f(x + (u > .6 ? (u - .6) * 40 * Math.sign(x || 1) : 0))}" cy="${f(y)}" r="4.5" fill="#fff" ${R}/>`; }).join('') + `<path d="M-84 0A84 46 0 0 1 84 0Q63 -12 42 0Q21 -12 0 0Q-21 -12 -42 0Q-63 -12 -84 0z" fill="${VAK}" ${R}/><path d="M0 -4V62q0 12 12 12" fill="none" stroke="${INKT}" stroke-width="4" stroke-linecap="round"/>`;
film('gd-hagel', 'Hagelstenen op een paraplu. Eén steen voel je als een tik, heel veel stenen als een duw die niet stopt.', 220, {},
  ['Eén hagelsteen op je paraplu. Je voelt één tik.', { h: ['hagel', 140, 130, { n: 1 }], t: T(296, 110, 'tik') }],
  ['Een flinke hagelbui. Het zijn zoveel tikken dat je ze niet meer los voelt.', { h: ['hagel', 140, 130, { n: 12 }], t: T(296, 110, 'tik tik tik') }],
  ['Nu voelt het als één duw omlaag. Zo duwen miljarden gasdeeltjes tegen een wand: dat is druk.', { h: ['hagel', 140, 130, { n: 34 }], t: T(296, 110, 'duw') }], { soorten: { hagel } });
film('gd-band', 'Een fietsband in de zon. De deeltjes gaan sneller en de drukmeter loopt op.', 180, {},
  ['Een fietsband in de schuur. De deeltjes gaan rustig heen en weer.', { d: gas(110, 90, 170, 110, 16, 45), m: M(.35) }],
  ['Zet de fiets in de volle zon. De deeltjes worden sneller. Er is er geen één bij gekomen.', { d: gas(110, 90, 170, 110, 16, 110, { vul: '#fff1d6' }), z: ['zon', 232, 26, { r: 11 }], m: M(.55) }],
  ['Snelle deeltjes botsen vaker én harder. De druk stijgt.', { d: gas(110, 90, 170, 110, 16, 170, { vul: '#ffe2b8' }), z: ['zon', 232, 26, { r: 11 }], m: M(.8) }]);
const pomp = b => ({ d: gas(30 + b / 2, 90, b, 80, 18, 70), z: ['blok', 36 + b, 90, { b: 10, h: 84, k: '#5b6472' }], s: ['blok', 36 + b + 45, 90, { b: 80, h: 10, k: GRIJS }], v: ['blok', 14, 90, { b: 18, h: 34, k: '#f3d3b3', rond: 8 }] });
film('gd-pomp', 'Een fietspomp met je vinger op de opening. Je duwt de zuiger in en de drukmeter loopt op.', 190, {},
  ['Houd je vinger op het gat van een fietspomp. De lucht kan er niet uit.', { ...pomp(170), m: ['meter', 180, 160, { v: .3, g: .8 }] }],
  ['Duw de zuiger in. Dezelfde deeltjes hebben nu minder ruimte. Ze komen sneller weer bij een wand.', { ...pomp(110), m: ['meter', 180, 160, { v: .5, g: .8 }] }],
  ['Hoe verder je duwt, hoe zwaarder het gaat. Je voelt de druk tegen je vinger.', { ...pomp(62), m: ['meter', 180, 160, { v: .85, g: .8 }] }]);
const bal = (r, n) => ({ r: ['bol', 120, 96, { r, k: WIT }], d: gas(120, 96, r * 1.4, r * 1.4, n, 60, { rand: 0 }) });
film('gd-bal', 'Een slappe voetbal wordt opgepompt. Er komen steeds meer deeltjes in en hij wordt hard.', 190, {},
  ['Een slappe bal. Er zitten te weinig deeltjes in. Ze botsen niet vaak genoeg om de bal strak te duwen.', { ...bal(58, 6), m: M(.2) }],
  ['Pomp er lucht bij. Elke slag brengt nieuwe deeltjes naar binnen.', { ...bal(68, 18), m: M(.5) }],
  ['De bal is bijna even groot, maar er zitten veel meer deeltjes in. Hij is hard en stuitert goed.', { ...bal(70, 40), m: M(.85) }]);
film('gd-lift', 'Een lift met verdiepingen. Tel je vanaf de kelder, dan krijg je nooit een getal onder nul.', 210, { g: ['lijn', 40, 74, { dx: 150, dy: 0, d: 3 }], k: ['lijn', 40, 190, { dx: 150, dy: 0, d: 3 }], a: T(206, 79, '0 °C = 273 K', { a: 'start' }), b: T(206, 195, '−273 °C = 0 K', { a: 'start' }), s: ['blok', 115, 104, { b: 60, h: 176, k: 'none' }] },
  ['Graden Celsius tellen vanaf de begane grond: smeltend ijs is 0 °C. Daaronder zijn getallen met een min.', { l: ['blok', 115, 60, { b: 50, h: 26, k: VAK }] }],
  ['Ga helemaal naar de kelder: −273 °C. Kouder kan niet, want daar staan de deeltjes stil.', { l: ['blok', 115, 176, { b: 50, h: 26, k: BLAUW }] }],
  ['Kelvin telt vanaf de kelder. Daarom doe je er altijd 273 bij: 27 °C = 27 + 273 = 300 K.', { l: ['blok', 115, 40, { b: 50, h: 26, k: VAK, t: '300 K' }], t: T(206, 45, '27 °C = 300 K', { a: 'start' }) }]);
film('gd-dubbel', 'Staven vanaf het absolute nulpunt. Van 10 naar 20 graden is geen verdubbeling.', 210, { g: ['lijn', 20, 176, { dx: 320, dy: 0, d: 3 }] },
  ['Van 10 °C naar 20 °C. Het lijkt of de temperatuur verdubbelt.', { a: ['staaf', 90, 176, { h: 10, b: 60, t: '10 °C', w: '10' }], b: ['staaf', 230, 176, { h: 20, b: 60, t: '20 °C', w: '20' }] }],
  ['Maar in kelvin is het van 283 K naar 293 K. De staven zijn bijna even hoog.', { a: ['staaf', 90, 176, { h: 141, b: 60, t: '10 °C', w: '283' }], b: ['staaf', 230, 176, { h: 146, b: 60, t: '20 °C', w: '293' }] }],
  ['De druk wordt dus maar 293 : 283 = 1,04 keer zo groot. Reken daarom altijd in kelvin.', { a: ['staaf', 90, 176, { h: 141, b: 60, t: '10 °C', w: '283' }], b: ['staaf', 230, 176, { h: 146, b: 60, t: '20 °C', w: '293' }], t: T(320, 100, '× 1,04') }]);
const tegels = b => Object.fromEntries(Array.from({ length: 12 }, (_, i) => ['t' + i, ['blok', 70 + (i % b) * 28, 150 - Math.floor(i / b) * 28, { b: 26, h: 26, k: VAK }]]));
film('gd-tegels', 'Twaalf tegels in steeds een andere rechthoek. Halveer je de breedte, dan verdubbelt de hoogte.', 220, { x: ['lijn', 50, 168, { dx: 270, dy: 0, d: 2.4 }], y: ['lijn', 50, 168, { dx: 0, dy: -150, d: 2.4 }], v: T(320, 188, 'V', { m: 18 }), p: T(30, 26, 'p', { m: 18 }) },
  ['Leg 12 tegels in een rechthoek. Breed 6, hoog 2. De breedte is V, de hoogte is p.', { ...tegels(6), t: T(270, 60, '6 × 2 = 12', { m: 18 }) }],
  ['Halveer de breedte: 3. Je hebt nog steeds 12 tegels. De stapel moet dus 4 hoog worden.', { ...tegels(3), t: T(270, 60, '3 × 4 = 12', { m: 18 }) }],
  ['V keer ½ geeft p keer 2. Het aantal tegels, p · V, verandert niet.', { ...tegels(3), t: T(270, 60, 'p · V blijft gelijk', { m: 17 }) }]);
film('gd-samen', 'Twee gelijke flessen gas. Al het gas gaat in één fles: twee keer zoveel deeltjes en twee keer zoveel druk.', 190, {},
  ['Twee dezelfde flessen, met evenveel gas en dezelfde druk: 1 bar.', { a: gas(90, 80, 120, 100, 12, 60), b: gas(260, 80, 120, 100, 12, 60), ta: T(90, 160, '1 bar', { m: 18 }), tb: T(260, 160, '1 bar', { m: 18 }) }],
  ['Pers al het gas in de linkerfles. Daar zitten nu 2 keer zoveel deeltjes. Elke wand krijgt 2 keer zoveel botsingen.', { a: gas(90, 80, 120, 100, 24, 60), b: gas(260, 80, 120, 100, 0, 60), ta: T(90, 160, '2 bar', { m: 18 }), tb: T(260, 160, 'leeg', { m: 18 }), p: P(196, 80, -40, 0) }]);
film('gd-kuub', 'Een kubus van 1 kubieke meter. Daar gaan duizend liters in, en in elke liter duizend milliliters.', 200, {},
  ['Dit is 1 m³: een doos waar je zelf in past.', { k: ['kuub', 180, 164, { a: 110, n: 0 }], q: ['persoon', 300, 164, { g: 1.6 }], t: T(180, 188, '1 m³') }],
  ['Er passen 10 × 10 × 10 = 1000 pakken van 1 liter in.', { k: ['kuub', 180, 164, { a: 110, n: 10 }], q: ['persoon', 300, 164, { g: 1.6 }], t: T(180, 188, '1000 L') }],
  ['En in elk pak gaan 1000 blokjes van 1 mL. Dus 1 m³ = 1 000 000 mL. Daarom is 1 mL maar 10⁻⁶ m³.', { k: ['kuub', 180, 164, { a: 110, n: 10 }], m: ['blok', 60, 150, { b: 5, h: 5, k: '#c2410c', rond: 0 }], u: T(60, 130, '1 mL'), t: T(180, 188, '1 000 000 mL') }],
  { soorten: { kuub: r => { const a = r.a, d = a * .3, x = -a / 2 - d / 2; let l = ''; const n = Math.round(r.n); if (n > 1) for (let i = 1; i < n; i++) { const u = a * i / n, w = d * i / n; l += `M${f(x + u)} 0v${-a}l${f(d)} ${f(-d)}M${f(x)} ${f(-u)}h${a}l${f(d)} ${f(-d)}M${f(x + a + w)} ${f(-w)}v${-a}M${f(x + w)} ${f(-a - w)}h${a}`; } return `<path d="M${f(x)} 0v${-a}l${f(d)} ${f(-d)}h${a}v${a}l${f(-d)} ${f(d)}z" fill="${BLAUW}" ${R}/><path d="${l}" stroke="${INKT}" stroke-width=".8" fill="none"/><path d="M${f(x)} ${-a}h${a}v${a}M${f(x + a)} ${-a}l${f(d)} ${f(-d)}" fill="none" ${R}/>`; } } });
const G = (x, y, t, k, r = {}) => ['blok', x, y, { b: 42, h: 36, t, k, m: 18, ...r }];
film('gd-wissel', 'De som 2 keer 6 is 4 keer 3. De 4 verhuist naar de andere kant en komt onder de streep.', 200, {},
  ['Neem getallen die je kunt narekenen: 2 · 6 = 4 · 3. Beide kanten zijn 12.', { a: G(70, 80, '2', GEEL), b: G(130, 80, '6', GEEL), is: T(180, 87, '=', { m: 24 }), c: G(230, 80, '3', VAK), d: G(290, 80, '4', BLAUW) }],
  ['Je wilt alleen de 3 overhouden. Deel daarom beide kanten door 4. De 4 komt links onder de streep.', { a: G(70, 56, '2', GEEL), b: G(130, 56, '6', GEEL), l: ['lijn', 44, 84, { dx: 112, dy: 0, d: 3 }], is: T(180, 92, '=', { m: 24 }), c: G(230, 84, '3', VAK), d: G(100, 112, '4', BLAUW) }],
  ['Klopt het? 12 : 4 = 3. Ja. Met p, V, n, R en T gaat het precies zo: R · T komt onder de streep.', { a: G(70, 56, 'p', GEEL), b: G(130, 56, 'V', GEEL), l: ['lijn', 44, 84, { dx: 112, dy: 0, d: 3 }], is: T(180, 92, '=', { m: 24 }), c: G(230, 84, 'n', VAK), d: G(100, 112, 'R · T', BLAUW, { b: 70 }) }]);
const doos = (id, x, y, n) => ({ ['d' + id]: ['blok', x, y, { b: 100, h: 44, k: '#e8d8bd' }], ...Object.fromEntries(Array.from({ length: n }, (_, i) => ['e' + id + '_' + i, ['bol', x - 38 + (i % 6) * 15.2, y - 9 + Math.floor(i / 6) * 18, { r: 6, k: WIT }]])) });
film('gd-eieren', 'Dozen met twaalf eieren. Tweeënhalve doos is dertig eieren.', 190, {},
  ['Eieren tel je per dozijn. Eén dozijn is 12 stuks.', { ...doos('a', 70, 60, 12), t: T(70, 110, '1 dozijn = 12') }],
  ['Heb je 2,5 dozijn? Dan heb je 2,5 × 12 = 30 eieren.', { ...doos('a', 70, 60, 12), ...doos('b', 180, 60, 12), ...doos('c', 290, 60, 6), t: T(180, 110, '2,5 × 12 = 30') }],
  ['Een mol is ook zo’n woord voor een aantal, alleen veel groter: 6,02·10²³ stuks. Je doet dus aantal mol keer dat getal.', { ...doos('a', 70, 60, 12), ...doos('b', 180, 60, 12), ...doos('c', 290, 60, 6), t: T(180, 110, '1 mol = 6,02·10²³ stuks'), u: T(180, 140, 'aantal = mol × 6,02·10²³') }]);
