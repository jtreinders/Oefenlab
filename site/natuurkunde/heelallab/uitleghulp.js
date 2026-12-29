/* Hulpteksten bij Uitleg van Zon, maan en sterren (gedeeld/uitleghulp.js, regels: LABSTIJL.md §7a). De stappen staan in WALK t/m WALK4 in
   index.html (vier onderwerpen: zon- , st- , ba- en ex-). De voetbal en de peperkorrel komen uit ../schaal-universum. Animaties: ../hulpbouw.js. */
import '../schaal-universum/uitleghulp.js';
import { film, beeld, rij, klok, f, INKT, VAK, BLAUW, GRIJS, GEEL, GROEN, WIT } from '../hulpbouw.js';
const T = (x, y, t, r = {}) => ['tekst', x, y, { t, ...r }], P = (x, y, dx, dy, k) => ['pijl', x, y, { dx, dy, ...(k ? { k } : {}) }], R = `stroke="${INKT}" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"`;
const NACHT = '#1e2a47', donker = (h, b = 360) => ({ nacht: ['blok', 180, h / 2, { b, h, k: NACHT, rond: 0 }] }), rad = g => g * Math.PI / 180;
const ruis = i => ((Math.sin(i * 91.7 + 3.1) * 43758.5) % 1 + 1) % 1;

/* ---------- zon, aarde en maan ---------- */
/* Aarde van boven, zon links; het poppetje staat op hoek h (180 = naar de zon). */
const bolpop = r => { const h = rad(r.h); return `<circle r="50" fill="${BLAUW}" ${R}/><path d="M0 -50A50 50 0 0 1 0 50z" fill="${INKT}" fill-opacity=".62"/><g transform="rotate(${f(r.h + 90)}) translate(0 -50)"><path d="M0 0V-10M-4 0L0 -8L4 0" stroke="${INKT}" stroke-width="3"/><rect x="-5" y="-20" width="10" height="13" rx="4" fill="${VAK}" ${R}/><circle cy="-26" r="6" fill="#f3d3b3" ${R}/></g><circle r="3" fill="#fff"/>`; };
film('ze-draai', 'Iemand staat op een draaiende aarde. Eerst aan de kant van de zon, daarna aan de donkere kant.', 190, { z: ['zon', 40, 96, { r: 22 }] },
  ['Je kijkt van boven op de aarde. De zon staat links. Jij staat aan de lichte kant: het is dag.', { a: ['bolpop', 220, 96, { h: 180 }], t: T(330, 40, 'dag', { m: 18 }) }],
  ['De aarde draait. Jij draait mee. De zon gaat voor jou onder, maar de zon zelf beweegt niet.', { a: ['bolpop', 220, 96, { h: 90 }], t: T(326, 40, 'avond', { m: 18 }) }],
  ['Een half rondje later sta je aan de donkere kant: nacht. Na 24 uur ben je weer rond.', { a: ['bolpop', 220, 96, { h: 0 }], t: T(326, 40, 'nacht', { m: 18 }) }], { soorten: { bolpop } });
const baan = r => { const h = rad(r.h - 90); return `<ellipse rx="110" ry="66" fill="none" stroke="#8a94a6" stroke-width="2" stroke-dasharray="4 5"/><g transform="translate(${f(110 * Math.cos(h))} ${f(-66 * Math.sin(h) * -1)})"><circle r="11" fill="${BLAUW}" ${R}/></g>`; };
film('ze-jaar', 'De aarde maakt rondjes om de zon. Bij elk rondje word je één jaar ouder.', 200, { z: ['zon', 130, 100, { r: 18 }] },
  ['Je wordt geboren. De aarde staat op deze plek in zijn baan.', { b: ['baan', 130, 100, { h: 0 }], t: T(300, 106, '0 jaar', { m: 20 }) }],
  ['De aarde gaat om de zon. Na 365 dagen is hij weer op dezelfde plek. Je bent jarig: 1 jaar!', { b: ['baan', 130, 100, { h: 360 }], t: T(300, 106, '1 jaar', { m: 20 }) }],
  ['Je leeftijd is dus het aantal rondjes dat je al om de zon hebt gemaakt.', { b: ['baan', 130, 100, { h: 1080 }], t: T(300, 106, '3 jaar', { m: 20 }) }], { soorten: { baan } });
/* Evenwijdige lichtbundel van 60 breed die onder een hoek op de grond valt; vlek = 60 / sin(hoek). */
const bundel = r => { const h = rad(r.h), b = 60 / Math.sin(h), dx = 130 * Math.cos(h) / Math.sin(h); return `<path d="M${f(-b / 2)} 0H${f(b / 2)}L${f(b / 2 - dx)} -130H${f(-b / 2 - dx)}z" fill="${GEEL}" fill-opacity=".75" stroke="#c98500" stroke-width="1.6"/><path d="M${f(-b / 2)} 2H${f(b / 2)}" stroke="#c2410c" stroke-width="7"/>`; };
film('ze-zaklamp', 'Een zaklamp schijnt recht en daarna schuin op de grond. Schuin wordt de vlek groter en is er minder licht per stukje.', 200, { g: ['lijn', 10, 160, { dx: 340, dy: 0, d: 3 }] },
  ['Schijn met een zaklamp recht naar beneden. Je krijgt een kleine, felle vlek. Zo staat de zon ’s zomers: hoog.', { b: ['bundel', 200, 158, { h: 80 }], t: T(200, 188, 'kleine vlek, veel warmte') }],
  ['Houd de lamp schuin. Er komt evenveel licht uit, maar de vlek is veel groter.', { b: ['bundel', 200, 158, { h: 40 }], t: T(200, 188, 'grotere vlek, minder warmte') }],
  ['’s Winters staat de zon laag. Hetzelfde zonlicht moet dan een groter stuk grond verwarmen.', { b: ['bundel', 200, 158, { h: 25 }], t: T(200, 188, 'winter') }], { soorten: { bundel } });
/* Bal om je hoofd: lamp links ver weg. h = plek van de bal (180 = tussen jou en de lamp). Rechts zie je wat je ziet. */
const bal = r => { const h = rad(r.h), x = 70 * Math.cos(h), y = 70 * Math.sin(h); return `<circle r="70" fill="none" stroke="#8a94a6" stroke-dasharray="4 5" stroke-width="1.6"/><circle r="13" fill="#f3d3b3" ${R}/><path d="M${f(13 * Math.cos(h) - 5 * Math.sin(h))} ${f(13 * Math.sin(h) + 5 * Math.cos(h))}L${f(19 * Math.cos(h))} ${f(19 * Math.sin(h))}L${f(13 * Math.cos(h) + 5 * Math.sin(h))} ${f(13 * Math.sin(h) - 5 * Math.cos(h))}z" fill="#f3d3b3" ${R}/><g transform="translate(${f(x)} ${f(y)})"><circle r="16" fill="#fff7d6" ${R}/><path d="M0 -16A16 16 0 0 1 0 16z" fill="${NACHT}"/></g>`; };
/** Verlicht deel van de maan bij plek h (180 = nieuwe maan, 0 = volle maan). */
export const verlicht = h => (1 + Math.cos(rad(h))) / 2;
const schijf = r => { const u = 2 * verlicht(r.h) - 1, rechts = Math.sin(rad(r.h)) >= 0 ? 1 : -1, q = 34; return `<circle r="42" fill="${NACHT}"/><circle r="${q}" fill="#46536f"/><g transform="scale(${rechts} 1)"><path d="M0 ${-q}A${q} ${q} 0 0 1 0 ${q}A${f(Math.abs(u) * q)} ${q} 0 0 ${u > 0 ? 1 : 0} 0 ${-q}z" fill="#fff7d6"/></g>`; };
film('ze-bal', 'Je houdt een bal in een donkere kamer met één lamp en draait rond. De lichte kant zie je steeds anders.', 200, { l: ['lamp', 20, 100, { aan: 1, g: .9 }], t: T(306, 172, 'dit zie je') },
  ['Sta in een donkere kamer met één lamp. Houd een bal tussen jou en de lamp. Je ziet alleen de donkere kant: nieuwe maan.', { b: ['bal', 150, 100, { h: 180 }], s: ['schijf', 306, 100, { h: 180 }] }],
  ['Draai een kwart. De lamp verlicht nog steeds de helft van de bal. Jij ziet daar de helft van: eerste kwartier.', { b: ['bal', 150, 100, { h: 90 }], s: ['schijf', 306, 100, { h: 90 }] }],
  ['Nog een kwart. De lamp is achter je. Je ziet de hele lichte kant: volle maan.', { b: ['bal', 150, 100, { h: 0 }], s: ['schijf', 306, 100, { h: 0 }] }],
  ['Weer een kwart. Nu is de andere kant licht: laatste kwartier. Daarna begint het opnieuw.', { b: ['bal', 150, 100, { h: -90 }], s: ['schijf', 306, 100, { h: -90 }] }], { soorten: { bal, schijf } });
film('ze-duim', 'Een kleine duim dicht bij je oog bedekt een grote lamp ver weg.', 180, { o: ['oog', 320, 90, { g: 1.3 }], l: ['bol', 50, 90, { r: 40, k: GEEL, t: 'lamp' }] },
  ['Kijk naar een grote lamp ver weg. Er staat niets tussen. Je ziet hem helemaal.', { a: ['straal', 0, 0, { p: [[50, 50], [300, 88]], punt: 0 }], b: ['straal', 0, 0, { p: [[50, 130], [300, 92]], punt: 0 }] }],
  ['Houd je duim vlak voor je oog. Je duim is veel kleiner, maar bedekt toch de hele lamp.', { d: ['blok', 258, 92, { b: 16, h: 40, k: '#f3d3b3', rond: 8 }], a: ['straal', 0, 0, { p: [[50, 50], [252, 80]], punt: 0 }], b: ['straal', 0, 0, { p: [[50, 130], [252, 100]], punt: 0 }] }],
  ['Zo past de kleine maan voor de zon. De zon is 400 keer zo breed, maar staat ook 400 keer zo ver weg.', { d: ['blok', 258, 92, { b: 16, h: 40, k: '#f3d3b3', rond: 8 }], t: T(258, 140, 'maan'), u: T(50, 154, 'zon') }]);
/* Brede lamp links (hoogte ±34), bal in het midden (r 22), scherm rechts. Kernschaduw en halfschaduw volgen uit de raaklijnen. */
const schaduw = r => { const L = 34, b = 22, d = 130, s = 120, kern = b + (b - L) * s / d, half = b + (b + L) * s / d; const kijk = r.kijk; return `<path d="M${-d} ${L}L0 ${-b}L${s} ${f(-half)}V${f(half)}L0 ${b}L${-d} ${-L}" fill="none"/><path d="M0 ${-b}L${s} ${f(-half)}V${f(half)}L0 ${b}z" fill="#9aa5b8" fill-opacity=".55"/><path d="M0 ${-b}L${s} ${f(-kern)}V${f(kern)}L0 ${b}z" fill="${NACHT}" fill-opacity=".85"/><rect x="${-d - 14}" y="${-L}" width="14" height="${2 * L}" rx="6" fill="${GEEL}" ${R}/><circle r="${b}" fill="${GRIJS}" ${R}/><path d="M${s + 2} -84V84" stroke="${INKT}" stroke-width="3"/>${r.lijn > .5 ? `<path d="M${s} ${f(kijk)}L${-d} ${L}M${s} ${f(kijk)}L${-d} ${-L}" stroke="#c2410c" stroke-width="1.8" stroke-dasharray="5 4" fill="none"/>` : ''}<circle cx="${s}" cy="${f(kijk)}" r="6" fill="#c2410c" ${R}/>`; };
film('ze-half', 'Een brede lamp, een bal en een muur. In het midden van de schaduw is het helemaal donker, aan de rand half.', 200, {},
  ['Een brede lamp schijnt op een bal. Op de muur zie je een donkere vlek met een grijze rand.', { s: ['schaduw', 158, 100, { kijk: 0, lijn: 0 }] }],
  ['Kruip met een oog in het donkere midden. De bal bedekt de hele lamp. Dat is de kernschaduw.', { s: ['schaduw', 158, 100, { kijk: 0, lijn: 1 }], t: T(322, 105, 'niets') }],
  ['Schuif naar de grijze rand. Nu zie je nog een stuk van de lamp langs de bal. Dat is de halfschaduw.', { s: ['schaduw', 158, 100, { kijk: 40, lijn: 1 }], t: T(322, 145, 'een stuk') }],
  ['Buiten de schaduw zie je de hele lamp weer.', { s: ['schaduw', 158, 100, { kijk: 82, lijn: 1 }], t: T(322, 187, 'alles') }], { soorten: { schaduw } });
film('ze-rood', 'Zonlicht gaat langs de aarde door de lucht. Alleen rood licht komt erdoor en valt op de maan.', 190, { a: ['bol', 140, 96, { r: 52, k: '#cfe3f7' }], b: ['planeet', 140, 96, { r: 42, k: BLAUW }], m: ['bol', 320, 96, { r: 20, k: '#7b8499' }] },
  ['De maan staat precies achter de aarde. Er komt geen zonlicht recht op.', { s: ['straal', 0, 0, { p: [[8, 80], [98, 80]], k: '#c98500' }], q: ['straal', 0, 0, { p: [[8, 112], [98, 112]], k: '#c98500' }], t: T(140, 101, 'aarde'), u: T(320, 136, 'maan') }],
  ['Een beetje licht gaat langs de rand, door de lucht. Blauw licht raakt daar alle kanten op. Rood gaat door, net als bij een zonsondergang.', { s: ['straal', 0, 0, { p: [[8, 49], [140, 49]], k: '#c98500' }], q: ['straal', 0, 0, { p: [[8, 143], [140, 143]], k: '#c98500' }], ...rij(3, i => ['bl' + i, ['pijl', 150, 40, { dx: -10 + i * 16, dy: -28, k: '#195baf' }]]), t: T(140, 101, 'aarde'), u: T(320, 136, 'maan') }],
  ['De lucht buigt dat rode licht een beetje om. Zo valt het toch op de maan.', { s: ['straal', 0, 0, { p: [[140, 49], [302, 88]], k: '#b3261e' }], q: ['straal', 0, 0, { p: [[140, 143], [302, 104]], k: '#b3261e' }], m: ['bol', 320, 96, { r: 20, k: '#c4573f' }], t: T(140, 101, 'aarde'), u: T(320, 136, 'maan') }]);
const lijntje = { z: ['zon', 36, 96, { r: 18 }], a: ['planeet', 310, 96, { r: 15, k: BLAUW }], l: ['lijn', 58, 96, { dx: 236, dy: 0, d: 1.6, streep: 1 }], ta: T(310, 134, 'aarde') };
film('ze-boven', 'De maan gaat meestal net boven of onder de lijn tussen zon en aarde langs. Soms precies erop.', 180, lijntje,
  ['Van opzij. De stippellijn loopt van de aarde naar de zon. Deze maand gaat de maan er bovenlangs. Zijn schaduw mist de aarde.', { m: ['bol', 236, 50, { r: 8, k: GRIJS }], s: ['straal', 0, 0, { p: [[244, 48], [346, 26]], k: '#5b6472', punt: 0 }] }],
  ['Een half jaar later gaat hij er onderlangs. Weer mis.', { m: ['bol', 236, 142, { r: 8, k: GRIJS }], s: ['straal', 0, 0, { p: [[244, 144], [346, 166]], k: '#5b6472', punt: 0 }] }],
  ['Soms staat hij precies op de lijn. Pas dan valt de schaduw op de aarde.', { m: ['bol', 236, 96, { r: 8, k: GRIJS }], s: ['straal', 0, 0, { p: [[244, 96], [294, 96]], k: '#5b6472', punt: 0, b: 8 }], t: T(236, 72, 'raak!') }]);

/* ---------- sterrenhemel en zonnestelsel ---------- */
const molen = r => { const v = r.v * klok.s, b = [0, 1, 2, 3, 4, 5].map(i => `<g transform="rotate(${i * 60}) translate(0 -80)"><circle r="11" fill="${GROEN}" ${R}/></g>`).join(''); return `${b}<g transform="rotate(${f(v)})"><circle r="44" fill="#fff" ${R}/>${[0, 60, 120].map(h => `<path d="M0 -44V44" stroke="#b9c3d3" stroke-width="2" transform="rotate(${h})"/>`).join('')}<g transform="translate(0 -30)"><circle r="8" fill="#f3d3b3" ${R}/><path d="M-4 -7L0 -13L4 -7z" fill="#f3d3b3" ${R}/></g></g>`; };
film('st-molen', 'Je zit op een draaimolen. De bomen staan stil, maar voor jou lijken ze voorbij te gaan.', 200, {},
  ['Je zit op een draaimolen, van boven gezien. Eromheen staan bomen. Alles staat stil.', { m: ['molen', 130, 100, { v: 0 }] }],
  ['De molen draait. Voor jou lijken de bomen de andere kant op te gaan. Toch staan ze stil.', { m: ['molen', 130, 100, { v: -40 }], t: ['regels', 290, 90, { t: 'bomen =|sterren' }] }],
  ['De aarde is de molen, de sterren zijn de bomen. De aarde draait naar het oosten, dus de sterren gaan naar het westen.', { m: ['molen', 130, 100, { v: -40 }], t: ['regels', 290, 90, { t: 'molen =|aarde' }] }], { soorten: { molen } });
const paraplu = r => { const v = r.v * klok.s; return `<circle r="84" fill="${NACHT}" ${R}/>${r.spoor > .5 ? [24, 46, 68].map(q => `<circle r="${q}" fill="none" stroke="#8fa3cc" stroke-width="1.4"/>`).join('') : ''}<g transform="rotate(${f(v)})">${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<path d="M0 0V-84" stroke="#46536f" stroke-width="1.5" transform="rotate(${i * 45})"/>`).join('')}${Array.from({ length: 9 }, (_, i) => { const q = [24, 46, 68][i % 3], h = i * 2.2; return `<circle cx="${f(q * Math.cos(h))}" cy="${f(q * Math.sin(h))}" r="4" fill="#fff7d6"/>`; }).join('')}</g><circle r="6" fill="#fde68a" ${R}/>`; };
film('st-paraplu', 'De onderkant van een paraplu met stippen. Draai je hem, dan maken de stippen cirkels. Alleen het midden staat stil.', 200, {},
  ['Plak stippen aan de binnenkant van een paraplu en kijk omhoog. De stippen zijn sterren.', { p: ['paraplu', 130, 100, { v: 0, spoor: 0 }] }],
  ['Draai aan de steel. Alle stippen maken een cirkel. Dicht bij het midden een kleine, aan de rand een grote.', { p: ['paraplu', 130, 100, { v: -30, spoor: 1 }] }],
  ['Alleen het punt bij de steel draait niet van zijn plek. Daar staat de Poolster.', { p: ['paraplu', 130, 100, { v: -30, spoor: 1 }], q: P(232, 60, -90, 34), t: T(286, 56, 'Poolster') }], { soorten: { paraplu } });
const vast = [[50, 50], [110, 90], [170, 40], [240, 84], [310, 50], [80, 140], [200, 136], [290, 140]];
const sterren = Object.fromEntries(vast.map(([x, y], i) => ['s' + i, ['bol', x, y, { r: 3, k: '#fff7d6' }]]));
film('st-dwaal', 'Drie nachten achter elkaar. De sterren blijven op hun plek, één lichtpuntje schuift op.', 180, { ...donker(180), ...sterren },
  ['Nacht 1. Allemaal puntjes. Welke is de planeet? Dat zie je nog niet.', { p: ['bol', 120, 60, { r: 4, k: '#ffb38a' }], t: T(40, 20, 'nacht 1', { k: '#fff' }) }],
  ['Een paar weken later. Alle sterren staan nog precies in hetzelfde patroon.', { p: ['bol', 150, 72, { r: 4, k: '#ffb38a' }], t: T(56, 20, 'week 3', { k: '#fff' }) }],
  ['Weer later. Eén puntje is opgeschoven. Dat is de planeet: een wandelaar tussen stilstaande bomen.', { p: ['bol', 214, 92, { r: 4, k: '#ffb38a' }], b: ['pijl', 122, 64, { dx: 82, dy: 24, k: '#ffb38a' }], t: T(56, 20, 'week 8', { k: '#fff' }) }]);
export const PLANEETZIN = [['Maak', 'Mercurius'], ['Van', 'Venus'], ['Acht', 'aarde'], ['Meter', 'Mars'], ['Japanse', 'Jupiter'], ['Stof', 'Saturnus'], ['Uw', 'Uranus'], ['Nachthemd', 'Neptunus']];
const zin = (n, planeet) => Object.fromEntries(PLANEETZIN.map((w, i) => ['w' + i, ['blok', i < 4 ? 50 + i * 86 : 50 + (i - 4) * 86, i < 4 ? 50 : 120, { b: 82, h: 34, t: w[planeet], k: planeet ? BLAUW : i < n ? VAK : WIT, m: 14 }]]));
film('st-zin', 'Een zin van acht woorden. Elk woord begint met dezelfde letter als een planeet.', 170, {},
  ['Onthoud één rare zin: ‘Maak Van Acht Meter Japanse Stof Uw Nachthemd’.', zin(8, 0)],
  ['Elk woord begint met de letter van een planeet. Van dicht bij de zon naar ver weg.', zin(8, 1)]);
film('st-stap', 'Je meet een kamer in stappen in plaats van in centimeters. Zo meten sterrenkundigen in AE.', 170, { g: ['lijn', 20, 130, { dx: 320, dy: 0, d: 3 }] },
  ['Hoe lang is een gang? Je telt gewoon je stappen. Eén stap is hier 80 cm.', { p: ['persoon', 40, 130, {}], s: ['lijn', 40, 142, { dx: 64, dy: 0, d: 4, k: '#c2410c' }], t: T(72, 162, '1 stap') }],
  ['De gang is 400 cm. Dat is 400 : 80 = 5 stappen. Een klein getal is veel handiger.', { p: ['persoon', 330, 130, { loop: 1 }], ...rij(5, i => ['s' + (i || ''), ['lijn', 40 + i * 58, 142, { dx: 52, dy: 0, d: 4, k: '#c2410c' }]]), t: T(180, 162, '5 stappen') }],
  ['In het zonnestelsel is zo’n stap 150 miljoen km: 1 AE. Deel de afstand door 150 miljoen en je weet het aantal.', { z: ['zon', 40, 96, { r: 14 }], a: ['planeet', 100, 96, { r: 8, k: BLAUW }], s: ['lijn', 40, 142, { dx: 60, dy: 0, d: 4, k: '#c2410c' }], t: T(70, 162, '1 AE') }]);
/* Twee planeten; straal a en b, snelheid volgens v ~ 1/√r. */
const omloop = r => { const g = q => klok.s * 1.6 * (36 / q) ** 1.5; return [[36, VAK], [80, BLAUW]].map(([q, k], i) => { const h = r.loopt ? g(q) : 0; return `<circle r="${q}" fill="none" stroke="#8a94a6" stroke-width="1.6" stroke-dasharray="4 5"/><circle cx="${f(q * Math.cos(-h))}" cy="${f(q * Math.sin(-h))}" r="${i ? 9 : 7}" fill="${k}" ${R}/>`; }).join('') + `<circle r="13" fill="#fcd34d" ${R}/>`; };
film('st-baan', 'Een binnenste en een buitenste planeet draaien om de zon. De buitenste heeft een langere baan en gaat ook langzamer.', 200, {},
  ['Twee planeten staan naast elkaar, zoals bij een hardloopwedstrijd.', { o: ['omloop', 120, 98, { loopt: 0 }] }],
  ['De binnenste heeft een korte baan. De buitenste moet een veel langer stuk.', { o: ['omloop', 120, 98, { loopt: 0 }], a: ['lijn', 230, 80, { dx: 40, dy: 0, d: 6, k: VAK }], b: ['lijn', 230, 110, { dx: 89, dy: 0, d: 6, k: BLAUW }], t: T(230, 64, 'lengte van de baan', { a: 'start', m: 14 }) }],
  ['En hij beweegt ook nog langzamer. Daarom duurt één rondje daar zo lang.', { o: ['omloop', 120, 98, { loopt: 1 }], t: ['regels', 290, 86, { t: 'langere baan|én langzamer' }] }], { soorten: { omloop } });
film('st-appel', 'Een doorgesneden appel. De schil is dun, net als de dampkring om de aarde.', 180, {},
  ['Maak de aarde zo groot als een appel.', { a: ['bol', 130, 92, { r: 66, k: '#fff8e1' }], b: ['pad', 130, 92, { d: 'M0 -66Q4 -80 14 -84', b: 4 }] }],
  ['De lucht om de aarde is dan niet dikker dan de schil. Daarboven begint het lege vacuüm.', { a: ['bol', 130, 92, { r: 66, k: '#fff8e1' }], b: ['pad', 130, 92, { d: 'M0 -66Q4 -80 14 -84', b: 4 }], c: ['pad', 130, 92, { d: 'M66 0A66 66 0 1 1 -66 0A66 66 0 1 1 66 0', r: '#195baf', b: 4 }], q: P(260, 60, -62, 8), t: T(264, 64, 'de lucht', { a: 'start' }) }],
  ['Mercurius heeft bijna geen schil. Er is geen lucht, dus ook geen wind en geen geluid.', { a: ['bol', 130, 92, { r: 30, k: '#d6c9b4' }], t: T(264, 97, 'geen lucht') }]);
film('st-landen', 'Een lander zakt. Op een rotsplaneet staat hij stil op de grond. Bij een gasreus zakt hij steeds dieper weg.', 200, { m: ['lijn', 180, 8, { dx: 0, dy: 184, d: 1.6, streep: 1 }], t1: T(90, 194, 'rots'), t2: T(270, 194, 'gas'), a: ['blok', 90, 158, { b: 176, h: 44, k: '#d8b98a', rond: 0 }], b: ['blok', 270, 104, { b: 176, h: 152, k: '#f3dcc0', rond: 0 }] },
  ['Twee landers komen aan. Links op een aardse planeet, rechts op een reuzenplaneet.', { l: ['blok', 90, 24, { b: 24, h: 20, k: GRIJS }], r: ['blok', 270, 24, { b: 24, h: 20, k: GRIJS }] }],
  ['Links staat hij op harde grond. Rechts is er alleen gas. Hij zakt gewoon door.', { l: ['blok', 90, 126, { b: 24, h: 20, k: GRIJS }], r: ['blok', 270, 90, { b: 24, h: 20, k: GRIJS }], p: P(300, 80, 0, 34) }],
  ['Hoe dieper, hoe harder het gas duwt. Uiteindelijk wordt de lander platgedrukt.', { l: ['blok', 90, 126, { b: 24, h: 20, k: GRIJS }], r: ['blok', 270, 160, { b: 34, h: 6, k: GRIJS }] }]);
const kei = 'M-20 -8L-6 -20L12 -16L22 0L10 18L-10 14L-24 6z';
film('st-soorten', 'Drie dingen in de ruimte: een maan, een dwergplaneet en een planetoïde. Je herkent ze aan een paar vragen.', 190, {},
  ['Vraag 1: draait het om een planeet? Dan is het een maan, hoe groot het ook is.', { p: ['planeet', 60, 90, { r: 34, k: BLAUW }], m: ['bol', 116, 58, { r: 9, k: GRIJS }], t: T(70, 160, 'maan') }],
  ['Het draait om de zon. Vraag 2: is het rond? En te klein om een echte planeet te zijn? Dan is het een dwergplaneet.', { p: ['planeet', 60, 90, { r: 34, k: BLAUW }], m: ['bol', 116, 58, { r: 9, k: GRIJS }], t: T(70, 160, 'maan'), d: ['bol', 190, 90, { r: 18, k: '#e6c9a8' }], u: T(190, 160, 'dwergplaneet') }],
  ['Is het een brok met een rare vorm? Dan is het een planetoïde.', { p: ['planeet', 60, 90, { r: 34, k: BLAUW }], m: ['bol', 116, 58, { r: 9, k: GRIJS }], t: T(70, 160, 'maan'), d: ['bol', 190, 90, { r: 18, k: '#e6c9a8' }], u: T(190, 160, 'dwergplaneet'), k: ['pad', 306, 90, { d: kei, k: '#b7a58f' }], v: T(306, 160, 'planetoïde') }]);
const sonde = r => { const L = r.soort_, u = klok.s; let x, y; if (L < .5) { x = -170 + ((u * 90) % 340); y = -66; } else if (L < 1.5) { x = 72 * Math.cos(u * 1.4); y = 72 * Math.sin(u * 1.4); } else { x = 0; y = -51; } return `<circle r="44" fill="#d99a6c" ${R}/>${L < .5 ? '<path d="M-170 -66H170" stroke="#8a94a6" stroke-width="1.6" stroke-dasharray="4 5"/>' : L < 1.5 ? '<circle r="72" fill="none" stroke="#8a94a6" stroke-width="1.6" stroke-dasharray="4 5"/>' : ''}<g transform="translate(${f(x)} ${f(y)})"><rect x="-7" y="-7" width="14" height="14" rx="2" fill="${BLAUW}" ${R}/><path d="M-20 0H-7M7 0H20" stroke="${INKT}" stroke-width="5"/></g>`; };
film('st-sonde', 'Drie manieren om een planeet te bekijken: erlangs vliegen, eromheen draaien of erop landen.', 200, {},
  ['Flyby: je rijdt met de auto langs een pretpark. Je ziet even iets en bent alweer weg.', { s: ['sonde', 180, 100, { soort_: 0 }], t: T(180, 186, 'flyby') }],
  ['Orbiter: je rijdt steeds rondjes om het park. Zo zie je alles, van bovenaf.', { s: ['sonde', 180, 100, { soort_: 1 }], t: T(320, 186, 'orbiter') }],
  ['Lander: je stapt uit en loopt één attractie in. Je ziet weinig, maar wel heel precies.', { s: ['sonde', 180, 100, { soort_: 2 }], t: T(180, 186, 'lander') }], { soorten: { sonde } });

/* ---------- bouw van het heelal ---------- */
film('ba-fiets', 'Een afstand uitgedrukt in tijd: tien minuten fietsen. Een lichtjaar werkt net zo.', 170, { g: ['lijn', 10, 130, { dx: 340, dy: 0, d: 3 }] },
  ['‘Hoe ver is het naar school?’ ‘Tien minuten fietsen.’ Je noemt een tijd, maar je bedoelt een afstand.', { h: ['huis', 40, 130, {}], s: ['huis', 310, 130, { k: BLAUW, g: 1.2 }], t: T(175, 60, '10 minuten fietsen', { m: 17 }), p: P(80, 90, 180, 0) }],
  ['Sterrenkundigen doen dat met licht. Een lichtjaar is zo ver als licht komt in één jaar.', { z: ['zon', 40, 100, { r: 14 }], s: ['bol', 320, 100, { r: 9, k: '#ffb38a' }], l: ['stroom', 0, 0, { p: [[70, 100], [306, 100]], n: 5, v: 90, draad: 0, k: GEEL }], t: T(180, 60, '1 jaar licht = 1 lichtjaar', { m: 17 }) }]);
film('ba-knikker', 'De zon is een knikker. Betelgeuze is dan een bol van 11 meter, hoger dan een huis.', 200, { g: ['lijn', 0, 176, { dx: 360, dy: 0, d: 3 }] },
  ['Maak de zon zo klein als een knikker van 1,5 cm.', { k: ['bol', 60, 170, { r: 5, k: GEEL }], q: P(90, 130, -22, 30), t: T(100, 122, 'zon') }],
  ['Betelgeuze is 750 keer zo breed: 750 × 1,5 = 1125 cm. Dat is ruim 11 meter.', { k: ['bol', 60, 175, { r: 1, k: GEEL }], b: ['bol', 250, 94, { r: 82, k: '#e58a6b' }], t: T(250, 100, '11 m', { m: 20 }) }],
  ['Een huis is ongeveer 9 meter hoog. Zo’n ster is dus echt een reus.', { k: ['bol', 60, 175, { r: 1, k: GEEL }], b: ['bol', 250, 94, { r: 82, k: '#e58a6b' }], h: ['huis', 110, 176, { g: 2.6 }], t: T(250, 100, '11 m', { m: 20 }) }]);
film('ba-ijzer', 'Een stuk ijzer wordt steeds heter en verandert van kleur: rood, geel, wit.', 180, { v: ['vlam', 130, 164, { g: 1.3 }] },
  ['Een smid maakt ijzer heet. Eerst gloeit het rood.', { b: ['blok', 130, 88, { b: 130, h: 34, k: '#d9482b' }], h: ['thermo', 300, 150, { v: .3, h: 110 }], t: T(130, 50, 'rood') }],
  ['Wordt het nog heter, dan wordt het geel.', { b: ['blok', 130, 88, { b: 130, h: 34, k: '#fcd34d' }], h: ['thermo', 300, 150, { v: .6, h: 110 }], t: T(130, 50, 'geel') }],
  ['Nog heter: wit, en bij de heetste sterren blauwwit. Bij sterren is blauw dus heter dan rood. Bij een kraan is het andersom!', { b: ['blok', 130, 88, { b: 130, h: 34, k: '#dbe9ff' }], h: ['thermo', 300, 150, { v: 1, h: 110 }], t: T(130, 50, 'blauwwit') }]);
const stip = [[60, 50], [120, 36], [170, 64], [230, 52], [250, 112], [180, 128]], pd = l => 'M' + l.map(i => stip[i].join(' ')).join('L');
const stippen = Object.fromEntries(stip.map(([x, y], i) => ['p' + i, ['bol', x, y, { r: 5, k: '#fff7d6' }]]));
film('ba-stippen', 'Dezelfde zes stippen met verschillende lijnen: een steelpan of een vlieger.', 170, donker(170),
  ['Zes sterren aan de hemel. Er staan geen lijntjes bij.', stippen],
  ['De één ziet er een steelpan in.', { l: ['pad', 0, 0, { d: pd([0, 1, 2, 3, 4, 5, 2]), r: '#8fb4ff', b: 2.4 }], ...stippen, t: T(310, 150, 'pan?', { k: '#fff' }) }],
  ['Een ander volk zag iets heel anders. De sterren zijn echt, de figuren hebben mensen bedacht.', { l: ['pad', 0, 0, { d: pd([0, 1, 3, 4, 5, 0]), r: '#ffb38a', b: 2.4 }], ...stippen, t: T(306, 150, 'vlieger?', { k: '#fff' }) }]);
film('ba-toren', 'Van voren lijkt het of iemand een toren vasthoudt. Van opzij zie je dat de toren ver weg staat.', 190, {},
  ['Een vakantiefoto: het lijkt of Sam een torentje vasthoudt.', { p: ['persoon', 160, 170, { g: 1.6, arm: 110 }], t: ['blok', 214, 96, { b: 18, h: 60, k: GRIJS, rond: 0 }], g: ['lijn', 40, 170, { dx: 280, dy: 0, d: 3 }], u: T(180, 24, 'van voren') }],
  ['Van opzij zie je het echte verhaal. De toren is groot en staat heel ver achter Sam.', { o: ['oog', 330, 130, {}], p: ['persoon', 250, 170, { g: 1 }], t: ['blok', 50, 110, { b: 34, h: 120, k: GRIJS, rond: 0 }], g: ['lijn', 10, 170, { dx: 340, dy: 0, d: 3 }], a: ['straal', 0, 0, { p: [[50, 50], [312, 126]], punt: 0 }], u: T(180, 24, 'van opzij') }],
  ['Sterren van één sterrenbeeld doen dat ook. Ze staan in dezelfde richting, maar niet bij elkaar.', { o: ['oog', 330, 100, {}], a: ['straal', 0, 0, { p: [[40, 60], [312, 98]], punt: 0 }], b: ['straal', 0, 0, { p: [[200, 134], [312, 102]], punt: 0 }], s: ['bol', 40, 60, { r: 8, k: GEEL }], q: ['bol', 200, 134, { r: 8, k: GEEL }], u: T(180, 24, 'van opzij') }]);
film('ba-koplamp', 'Twee dezelfde lampen, één dichtbij en één ver weg. De verre lijkt zwakker en krijgt een kleiner rondje op de kaart.', 180, { o: ['oog', 330, 70, {}] },
  ['Twee precies dezelfde lampen. De ene staat dichtbij, de andere ver weg.', { a: ['lamp', 230, 70, { aan: 1 }], b: ['lamp', 40, 70, { aan: 1 }] }],
  ['De verre lamp zie je veel zwakker. Op de sterrenkaart krijgt hij een klein rondje, de andere een groot.', { a: ['lamp', 230, 70, { aan: 1 }], b: ['lamp', 40, 70, { aan: 1 }], c: ['bol', 230, 140, { r: 11, k: INKT }], d: ['bol', 40, 140, { r: 4, k: INKT }], t: T(135, 145, 'op de kaart') }],
  ['Het rondje zegt dus hoe helder een ster lijkt. Niet hoe groot hij echt is.', { c: ['bol', 230, 110, { r: 11, k: INKT }], d: ['bol', 40, 110, { r: 4, k: INKT }], t: T(135, 60, 'groot rondje = helder') }]);
const korrels = (n, r, b, h, d) => rij(n, i => ['k' + i, ['bol', 180 + (ruis(i) - .5) * b * d, 90 + (ruis(i + 40) - .5) * h * d + (ruis(i) - .5) * 40, { r, k: '#fff7d6' }]]);
film('ba-zand', 'Van ver zie je een lichte band. Zoom je in, dan zijn het losse stipjes.', 180, donker(180),
  ['Van heel ver zie je geen losse puntjes, alleen een vage lichte band. Net als zand op een strand.', { w: ['pad', 180, 90, { d: 'M-180 -10Q-60 -34 60 6T180 30V52Q60 40 -40 24T-180 30z', k: '#8fa3cc', r: '#8fa3cc' }] }],
  ['Pak een telescoop en zoom in. De band bestaat uit losse sterren.', korrels(60, 2, 330, 60, 1)],
  ['Zoom verder in: sterren, sterren, sterren. Samen maken ze die vage gloed.', korrels(60, 4, 330, 60, 2.2)]);
const pannenkoek = { p: ['pad', 170, 100, { d: 'M-150 0Q-60 -16 -30 -16A30 24 0 0 1 30 -16Q60 -16 150 0Q60 16 30 16A30 24 0 0 1 -30 16Q-60 16 -150 0z', k: '#cbd5e8' }], j: ['bol', 250, 100, { r: 5, k: '#c2410c' }], t: T(250, 140, 'wij') };
film('ba-pannenkoek', 'De Melkweg van opzij is een platte schijf. Kijk je erlangs, dan zie je veel sterren. Kijk je omhoog, dan weinig.', 180, pannenkoek,
  ['Van opzij is de Melkweg plat, als een pannenkoek. Wij zitten er middenin.', {}],
  ['Kijk je langs de pannenkoek, dan zie je sterren achter sterren achter sterren. Dat is de band aan de hemel.', { a: P(240, 100, -200, 0), u: T(76, 62, 'heel veel sterren') }],
  ['Kijk je recht omhoog, dan ben je er snel uit. Daar zie je veel minder sterren.', { b: P(250, 92, 0, -66), u: T(310, 40, 'weinig') }]);
film('ba-rietje', 'Je kijkt door een rietje naar een donker stukje hemel. Daar blijken duizenden sterrenstelsels te staan.', 180, donker(180),
  ['Kijk door een heel dun rietje naar een zwart stukje hemel. Er lijkt niets te zijn.', { c: ['bol', 180, 90, { r: 5, k: '#0b1224' }], q: ['pijl', 240, 50, { dx: -48, dy: 32, k: '#fff' }] }],
  ['Een ruimtetelescoop keek dagenlang naar zo’n leeg stukje. Elk vlekje bleek een sterrenstelsel.', { c: ['bol', 180, 90, { r: 80, k: '#0b1224' }], ...rij(40, i => ['g' + i, ['bol', 180 + 70 * Math.sqrt(ruis(i)) * Math.cos(i * 2.4), 90 + 70 * Math.sqrt(ruis(i)) * Math.sin(i * 2.4), { r: 1.5 + 2.5 * ruis(i + 9), k: ['#fff7d6', '#8fb4ff', '#ffb38a'][i % 3] }]]) }],
  ['Zulke leeg lijkende stukjes zijn er miljoenen. Zo schat je hoeveel sterrenstelsels er samen zijn.', { ...rij(77, i => ['r' + i, ['bol', 30 + (i % 11) * 30, 18 + Math.floor(i / 11) * 24, { r: 8, k: '#0b1224' }]]) }]);

/* ---------- extra: kometen, satellieten, exoplaneten ---------- */
const komeet = r => { const h = rad(r.h), e = .72, p = 28 * (1 + e) / (1 + e * Math.cos(h)), x = p * Math.cos(h), y = p * Math.sin(h) * .9, d = Math.hypot(x, y), l = 74 * Math.min(1, (50 / d) ** 3), ux = x / d, uy = y / d; return `<circle r="15" fill="#fcd34d" ${R}/>${l > 6 ? `<path d="M${f(x - 7 * uy)} ${f(y + 7 * ux)}L${f(x + l * ux)} ${f(y + l * uy)}L${f(x + 7 * uy)} ${f(y - 7 * ux)}z" fill="#8fb4ff" fill-opacity=".8"/>` : ''}<circle cx="${f(x)}" cy="${f(y)}" r="7" fill="${GRIJS}" ${R}/>`; };
film('ex-staart', 'Een komeet gaat om de zon. Dichtbij krijgt hij een staart, en die wijst steeds van de zon af.', 200, {},
  ['Ver van de zon is een komeet een vuile sneeuwbal. Geen staart te zien.', { k: ['komeet', 236, 100, { h: 170 }] }],
  ['Hij komt dichterbij en wordt warm. Er komen gas en stof vrij. De zon blaast dat weg.', { k: ['komeet', 236, 100, { h: 90 }] }],
  ['De staart is geen spoor achter hem aan. Hij wijst altijd van de zon af, zoals je haar bij een föhn.', { k: ['komeet', 236, 100, { h: 0 }] }],
  ['Daarom vliegt de komeet soms met zijn staart vooruit weer weg.', { k: ['komeet', 236, 100, { h: -100 }] }], { soorten: { komeet } });
/** Halley: 1986 en 2061. */
export const HALLEY = { toen: 1986, dan: 2061 };
film('ex-halley', 'Een tijdlijn met 1986 en 2061. Daartussen zit 75 jaar.', 160, { l: ['lijn', 30, 100, { dx: 300, dy: 0, d: 3 }] },
  ['In 1986 was Halley te zien. Vraag het maar aan iemand die toen al leefde.', { a: ['bol', 60, 100, { r: 9, k: VAK }], ta: T(60, 134, '1986') }],
  ['In 2061 komt hij terug: 2061 − 1986 = 75 jaar later. Hoe oud ben jij dan?', { a: ['bol', 60, 100, { r: 9, k: VAK }], ta: T(60, 134, '1986'), b: ['bol', 300, 100, { r: 9, k: VAK }], tb: T(300, 134, '2061'), m: ['pad', 180, 88, { d: 'M-116 0Q0 -60 116 0', streep: 1, b: 2 }], t: T(180, 44, '75 jaar', { m: 18 }) }]);
film('ex-steen', 'Hetzelfde steentje heeft drie namen: in de ruimte, in de lucht en op de grond.', 200, { ...donker(56), l: ['blok', 180, 112, { b: 360, h: 112, k: '#dbeafe', rond: 0 }], g: ['blok', 180, 182, { b: 360, h: 36, k: '#c9b48f', rond: 0 }] },
  ['In de ruimte is het een steentje: een meteoroïde.', { s: ['pad', 80, 30, { d: kei, k: '#b7a58f', g: .5 }], t: T(220, 34, 'meteoroïde', { k: '#fff' }) }],
  ['In de lucht remt hij hard af. Wrijf je handen maar: dat wordt warm. Hij gloeit: een meteoor.', { v: ['pad', 170, 96, { d: 'M0 0L-70 -46L-54 -56z', k: '#f59e0b', r: '#c98500' }], s: ['pad', 170, 96, { d: kei, k: '#e58a6b', g: .4 }], t: T(286, 100, 'meteoor') }],
  ['Meestal is hij dan op. Komt er toch iets op de grond, dan heet dat een meteoriet.', { s: ['pad', 230, 164, { d: kei, k: '#b7a58f', g: .35 }], t: T(310, 188, 'meteoriet') }]);
/* Kanon op een hoge berg; de baan wordt stap voor stap uitgerekend (eenheid: straal 60 px, zwaartekracht naar het midden). */
const pad = v => { let x = 0, y = -78, vx = v, vy = 0; const p = [[x, y]], GM = 78; for (let i = 0; i < 4000; i++) { const d = Math.hypot(x, y); if (d < 60) break; vx -= GM * x / d ** 3 * .1; vy -= GM * y / d ** 3 * .1; x += vx * .1; y += vy * .1; if (i % 12 === 0) p.push([x, y]); if (i > 200 && Math.abs(x) < 1 && y < 0) break; } return p; };
const PAD = [.55, .8, 1].map(pad), PADL = PAD.map(p => p.map((q, i) => (i ? 'L' : 'M') + q.map(f).join(' ')).join(''));
const kanon = r => { const n = Math.round(r.n), p = PAD[n], i = Math.floor((klok.s * (n === 2 ? 14 : 8)) % p.length); return `<circle r="60" fill="${BLAUW}" ${R}/><path d="M-9 -58L0 -80L9 -58z" fill="${GRIJS}" ${R}/><path d="${PADL[n]}" fill="none" stroke="#c2410c" stroke-width="2" stroke-dasharray="5 5"/><circle cx="${f(p[i][0])}" cy="${f(p[i][1])}" r="5" fill="#c2410c" ${R}/>`; };
film('ex-kanon', 'Een kogel wordt van een hoge berg geschoten. Hoe sneller, hoe verder hij valt. Heel snel gaat hij helemaal rond.', 200, {},
  ['Schiet een kogel van een heel hoge berg. Hij valt met een boog op de grond.', { k: ['kanon', 130, 104, { n: 0 }], t: T(296, 100, 'langzaam') }],
  ['Schiet harder. Hij komt verder, want de aarde is rond en de grond buigt weg.', { k: ['kanon', 130, 104, { n: 1 }], t: T(296, 100, 'sneller') }],
  ['Schiet hard genoeg en hij blijft vallen zonder ooit de grond te raken. Dat is een satelliet.', { k: ['kanon', 130, 104, { n: 2 }], t: T(296, 100, 'rond!') }], { soorten: { kanon } });
const zak = r => { const u = (klok.s * .09) % 1, q = r.rem ? 88 - 30 * u ** 1.6 : 84, h = klok.s * 1.8, p = Array.from({ length: 26 }, (_, i) => { const t = h - i * .07; return `${f(q * Math.cos(t))} ${f(q * Math.sin(t))}`; }); return `<circle r="76" fill="#dbeafe"/><circle r="56" fill="${BLAUW}" ${R}/><path d="M${p.join('L')}" fill="none" stroke="${r.rem && u > .8 ? '#e2571b' : '#8a94a6'}" stroke-width="2.4"/><circle cx="${f(q * Math.cos(h))}" cy="${f(q * Math.sin(h))}" r="6" fill="${r.rem && u > .8 ? '#f59e0b' : GRIJS}" ${R}/>`; };
film('ex-zakken', 'Een satelliet draait om de aarde. Door een beetje lucht wordt zijn baan steeds kleiner, tot hij verbrandt.', 200, {},
  ['Steek je hand uit een rijdende auto: je voelt de lucht duwen. Hoog boven de aarde is er bijna geen lucht. Deze satelliet blijft draaien.', { s: ['zak', 120, 100, { rem: 0 }], t: T(290, 104, 'hoge baan') }],
  ['Lager is er een heel klein beetje lucht. Dat remt steeds een beetje. De satelliet zakt.', { s: ['zak', 120, 100, { rem: 1 }], t: T(290, 104, 'lage baan') }],
  ['Hoe lager, hoe meer lucht, hoe harder hij remt. Op het laatst gaat het snel en verbrandt hij.', { s: ['zak', 120, 100, { rem: 1 }], t: T(290, 104, 'zakt en gloeit') }], { soorten: { zak } });
/** Helderheid als een planeet van plek u = 0..1 voor de ster langs gaat. */
export const dip = u => u > .4 && u < .6 ? .7 : u >= .35 && u <= .4 ? .9 - .2 * (u - .35) / .05 : u >= .6 && u <= .65 ? .7 + .2 * (u - .6) / .05 : .9;
film('ex-mot', 'Een mot vliegt voor een lamp langs. De lamp lijkt heel even zwakker. In de grafiek zie je een dipje.', 200, { l: ['bol', 180, 60, { r: 36, k: GEEL }] },
  ['Je kijkt van ver naar een lamp. Je meet de hele tijd hoe helder hij is.', { m: ['bol', 60, 60, { r: 6, k: INKT }], g: ['grafiek', 60, 176, { b: 240, h: 44, fn: dip, tot: .2, ax: 'tijd', ay: 'licht' }] }],
  ['Een mot vliegt voor de lamp langs. De mot zelf zie je niet. Maar er komt heel even minder licht.', { m: ['bol', 180, 60, { r: 6, k: INKT }], g: ['grafiek', 60, 176, { b: 240, h: 44, fn: dip, tot: .5, ax: 'tijd', ay: 'licht' }] }],
  ['Daarna is het licht weer zoals eerst. Zo’n dipje verraadt ook een planeet bij een verre ster.', { m: ['bol', 300, 60, { r: 6, k: INKT }], g: ['grafiek', 60, 176, { b: 240, h: 44, fn: dip, tot: 1, ax: 'tijd', ay: 'licht' }] }]);

const h = (tekst, naam, na = '') => `<p>${tekst}</p>${beeld(naam)}${na ? `<p>${na}</p>` : ''}`;
export const HULP = {
  'zon-ster': { snap: h('De zon en de maan lijken aan de hemel even groot. In het echt is de zon enorm, maar hij staat ver weg. Maak hem eens zo klein als een <b>voetbal</b>.', 'su-voetbal') },
  'zon-dagnacht': { snap: h('We zeggen dat de zon ‘opkomt’ en ‘ondergaat’. Toch beweegt de zon niet. <b>Jij</b> draait, met de aarde mee. Net als in een trein: het lijkt of het station wegrijdt.', 'ze-draai') },
  'zon-jaar': { snap: h('Haal je <b>draaien</b> en <b>rondgaan</b> door elkaar? Om zijn eigen as is een dag. Om de zon is een jaar. Denk aan je verjaardag. Die vier je elke ronde opnieuw.', 'ze-jaar') },
  'zon-seizoen': { snap: h('Veel mensen denken dat het zomer is als de aarde dichter bij de zon staat. Dat klopt niet. Het gaat om de <b>hoek</b> waarmee het licht valt.', 'ze-zaklamp', 'In de zomer duurt de dag ook nog langer. De zon verwarmt dus meer uren.') },
  'zon-schijn': { snap: h('De maan verandert niet van vorm. Er is altijd een halve maan verlicht. Alleen <b>jouw kijkhoek</b> verandert. Probeer het met een bal en een lamp.', 'ze-bal') },
  'zon-zonsver': { snap: h('De maan is veel kleiner dan de zon. Hoe kan hij de zon dan helemaal bedekken? Doe één oog dicht en houd je duim omhoog.', 'ze-duim', 'Kijk nooit zelf recht in de zon. Dat is gevaarlijk voor je ogen.') },
  'zon-kern': { snap: h('Waarom is een schaduw soms wazig aan de rand? Omdat de lamp <b>breed</b> is. De zon is ook een brede lamp. Een deel van het licht komt dan toch nog langs de rand.', 'ze-half'),
    voorkennis: [{ naar: '../licht-en-schaduw/index.html', tekst: 'Licht en schaduw', waarom: 'Daar oefen je met schaduw tekenen.' }] },
  'zon-maansver': { snap: h('Je zou verwachten dat de maan helemaal zwart wordt in de schaduw. Hij wordt rood. Dat is hetzelfde rood als bij een zonsondergang. De lucht van de aarde buigt dat licht de schaduw in.', 'ze-rood') },
  'zon-schuin': { snap: h('Elke maand is het nieuwe maan. Toch is er bijna nooit een verduistering. De maan gaat er meestal <b>net naast</b> langs. De baan van de maan staat namelijk een beetje scheef.', 'ze-boven') },
  'st-hemel': { snap: h('Je voelt niet dat de aarde draait. Daarom lijkt het of de hele hemel beweegt. Op een <b>draaimolen</b> heb je dat ook. Daar lijkt de kermis om jou heen te draaien.', 'st-molen') },
  'st-pool': { snap: h('Waarom staat juist de Poolster stil? Hij staat precies boven de as waar de aarde om draait. Probeer het met een <b>paraplu</b>. Het puntje bovenop blijft op zijn plek.', 'st-paraplu') },
  'st-planeet': { snap: h('Op één avond zie je geen verschil tussen een ster en een planeet. Je moet <b>vaker kijken</b>. Planeten lopen langzaam tussen de sterren door.', 'st-dwaal') },
  'st-volgorde': { snap: h('Acht namen op volgorde onthouden is lastig. Een rare zin blijft beter hangen. Let op de twee M’en: Mercurius staat het dichtst bij de zon.', 'st-zin') },
  'st-ae': { snap: h('Een AE is gewoon een <b>grote stap</b>. Je meet met een maat die past bij wat je meet. Een gang meet je ook niet in millimeters.', 'st-stap') },
  'st-omloop': { snap: h('Een planeet ver van de zon doet lang over een rondje. Daar zijn <b>twee</b> redenen voor.', 'st-baan', 'Ver van de zon trekt de zwaartekracht van de zon minder hard. Daarom kan een planeet daar langzamer gaan zonder naar de zon te vallen.') },
  'st-aards': { snap: h('De lucht lijkt eindeloos hoog. Toch is de dampkring maar een heel <b>dun laagje</b>. Vergelijk het met een appel. Hoe dik zou de schil zijn als de aarde een appel was?', 'st-appel') },
  'st-reus': { snap: h('Waarom kun je niet op Jupiter staan? Er is geen grond. Het gas wordt naar binnen toe steeds dichter, maar nergens is een harde vloer.', 'st-landen') },
  'st-dwerg': { snap: h('Al die namen lijken op elkaar. Stel jezelf steeds twee vragen: <b>waar draait het omheen?</b> En: <b>is het rond?</b> Met die twee antwoorden kom je bijna altijd op de goede naam.', 'st-soorten') },
  'st-sonde': { snap: h('Flyby, orbiter en lander zijn drie manieren om ergens te kijken. Vergelijk het met een bezoek aan een pretpark. Je kunt langs het hek rijden, een rondje lopen of echt naar binnen gaan.', 'st-sonde') },
  'ba-ster': { snap: h('Een lichtjaar klinkt als een tijd, maar het is een <b>afstand</b>. Dat doe jij ook, als je zegt hoe ver school is. Je zegt dan: tien minuten fietsen.', 'ba-fiets') },
  'ba-groot': { snap: h('Aan de hemel is elke ster een puntje. Je ziet dus niet hoe groot hij is. Maak de zon zo klein als een <b>knikker</b> en vergelijk.', 'ba-knikker') },
  'ba-kleur': { snap: h('Bij een kraan is rood warm en blauw koud. Bij sterren is het <b>andersom</b>. Kijk maar wat er met gloeiend ijzer gebeurt. Hoe heter, hoe meer het naar blauw gaat.', 'ba-ijzer') },
  'ba-beeld': { snap: h('Er staan geen lijntjes aan de hemel. Mensen hebben ze er zelf bij bedacht, net als bij een puzzel met stippen. Een ander volk zag in dezelfde sterren weer iets anders.', 'ba-stippen') },
  'ba-ver': { snap: h('Aan de hemel zie je geen diepte. Alles lijkt op één groot scherm te staan. Dat levert ook grappige vakantiefoto’s op. Iemand vooraan lijkt dan een toren vast te houden die ver weg staat.', 'ba-toren') },
  'ba-kaart': { snap: h('Een dik rondje op de kaart betekent niet: grote ster. Het betekent: <b>veel licht voor jou</b>. Een zwakke ster dichtbij kan helderder lijken dan een felle ver weg.', 'ba-koplamp') },
  'ba-band': { snap: h('Hoe kunnen losse sterren op een wolk lijken? Van ver zie je bij een strand ook geen losse korrels. Toch weet je dat het er heel veel zijn.', 'ba-zand') },
  'ba-stelsel': { snap: h('Hoe kan de Melkweg een band aan de hemel zijn én een schijf met armen? Dat komt doordat wij er <b>in</b> zitten. Denk aan een pannenkoek waar jij middenin zit.', 'ba-pannenkoek') },
  'ba-andere': { snap: h('Hoe tel je honderden miljarden sterrenstelsels? Dat doe je niet. Je telt een heel klein stukje en rekent dan verder. Zo tel je ook de mensen in een vol stadion.', 'ba-rietje') },
  'ex-komeet': { snap: h('Een staart hangt meestal achter iets dat beweegt. Bij een komeet is dat niet zo. Let op waar de <b>zon</b> staat. De zon blaast de staart weg, net als wind een vlag.', 'ex-staart') },
  'ex-halley': { snap: h('Een omlooptijd van 76 jaar: je kunt Halley in je leven maar één keer zien, en met veel geluk twee keer.', 'ex-halley', 'Het klopt niet op het jaar af. Grote planeten trekken onderweg aan de komeet.') },
  'ex-meteoor': { snap: h('Drie woorden die op elkaar lijken. Het is steeds hetzelfde steentje. Alleen de <b>plek</b> verandert. Vraag je dus af: is het nog in de ruimte, in de lucht of op de grond?', 'ex-steen') },
  'ex-satelliet': { snap: h('Waarom valt een satelliet niet naar beneden? Hij valt wél, de hele tijd. Hij gaat alleen zo snel opzij dat hij de aarde steeds <b>mist</b>.', 'ex-kanon') },
  'ex-terugval': { snap: h('Lucht houdt niet ergens ineens op. Ze wordt steeds dunner. Ook een heel klein beetje lucht remt, als je er jaren doorheen vliegt. Een satelliet zakt daardoor langzaam omlaag.', 'ex-zakken') },
  'ex-planeet': { snap: h('Hoe vind je iets dat je niet kunt zien? Je kijkt naar wat het <b>doet</b> met het licht. Denk aan een mot bij een lamp.', 'ex-mot') },
  vervolg: [
    { naar: '../schaal-universum/index.html', tekst: 'Schaal van het universum', waarom: 'Zoom uit van de aarde tot het hele heelal.' },
    { naar: '../gravitatielab/index.html', tekst: 'Gravitatie', waarom: 'Voor havo en vwo: daar zie je waarom planeten en manen in hun baan blijven.' }
  ]
};
