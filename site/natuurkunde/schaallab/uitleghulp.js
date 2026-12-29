/* Machten van 10: hulpteksten bij de routes in Uitleg (uitrol #2277; regels in LABSTIJL.md §7a), met veertien animaties.
   Sleutel = route + '-' + stapnummer uit routes in werkvormen.js. `geen` = waarom een stap geen knop heeft. ES-module; de knoppen komen uit
   gedeeld/uitleghulp.js, de tekenhulp uit wiskunde/uitlegbeeld.js. Getest in bronnen/tests/uitleghulp-klassiek-rekenen.test.mjs */
import '../../gedeeld/uitleghulp.js';
import '../../wiskunde/uitlegbeeld.js';
const { maak, zet, T, L, V, R, C, lijnpad, pijl, boog, rij, pk, nl, klem, VAK, INKT, BRUIN } = globalThis.WisBeeld;
export const MODEL = {};
const M = MODEL, ROOD = '#c2410c', GRIJS = '#8a94a6';
const tus = (a, b, u) => a + (b - a) * u, som = (t, y, o = {}) => T(180, y, t, { m: 19, k: ROOD, ...o });

/* 1000, 100, 10, 1: steeds door 10. */
M.rij = [[3, 1000], [2, 100], [1, 10], [0, 1]];
zet('mt-rij', maak({ naam: 'De exponent zakt van 3 naar 0 terwijl het getal steeds door 10 wordt gedeeld', hoog: 208, scenes: [
  ['Kijk naar de rij: 10³ = 1000 en 10² = 100. De exponent gaat 1 omlaag, het getal wordt 10 keer zo klein.', { n: 1 }],
  ['Weer 1 omlaag: 10¹ = 10.', { n: 2 }],
  ['En nog een keer: 10 : 10 = 1. Daarom is 10⁰ gelijk aan 1 en niet aan 0.', { n: 3 }]],
  teken: s => M.rij.map(([e, g], i) => { const o = klem(s.n - i + 1), y = 26 + i * 46; return o <= 0 ? '' : T(92, y + 8, '10' + '³²¹⁰'[i], { m: 24, k: VAK, o }) + T(136, y + 7, '=', { m: 20, o }) + T(166, y + 8, g, { m: 24, a: 'start', o }) + (i ? pijl(272, y - 34, 272, y - 4, { k: ROOD, o }) + T(306, y - 12, ': 10', { m: 17, k: ROOD, o }) : ''); }).join('') }));

/* Een blokje wordt een staaf en een plaat. */
M.groei = [1, 10, 100];
zet('mt-groei', maak({ naam: 'Eén blokje wordt een staaf van tien en daarna een plaat van honderd', hoog: 206, scenes: [
  ['Eén blokje. Dat is 10⁰ = 1.', { a: 0, b: 0 }],
  ['Tien keer zo veel: een staaf van 10. De exponent is nu 1.', { a: 1 }],
  ['Weer tien keer zo veel: een plaat van 100. De exponent is nu 2. Eén erbij in de exponent is dus keer 10, niet plus 10.', { b: 1 }]],
  teken: s => { const m = 17; return rij(10, k => rij(10, j => { const o = k ? klem(s.b * 10 - k + 1) : j ? klem(s.a * 9 - j + 1) : 1; return o <= 0 ? '' : R(40 + k * m, 12 + (9 - j) * m, m, m, { k: k ? 2 : 1, d: 1, o }); })) + T(286, 84, s.b > .5 ? '10² = 100' : s.a > .5 ? '10¹ = 10' : '10⁰ = 1', { m: 22, k: ROOD }); } }));

/* Een reep van 1 meter in tienen. */
M.klein = [1, .1, .01];
zet('mt-klein', maak({ naam: 'Een lat van een meter wordt in tien stukken gesneden en één stuk weer in tien', hoog: 204, scenes: [
  ['Een lat van 1 meter: 10⁰ m.', { a: 0, b: 0 }],
  ['Snijd hem in 10 stukken. Eén stuk is 0,1 m: 10⁻¹. Min betekent hier dat je deelt door 10.', { a: 1 }],
  ['Snijd één stuk weer in 10. Eén stukje is 0,01 m: 10⁻². Het is heel klein, maar nog steeds groter dan 0.', { b: 1 }]],
  teken: s => { const X = 24, W = 312; return R(X, 24, W, 34, { k: 1 }) + rij(9, i => s.a > 0 ? L(X + (i + 1) * W / 10, 24, X + (i + 1) * W / 10, 24 + 34 * s.a, { d: 2 }) : '') + (s.a > .5 ? R(X, 24, W / 10, 34, { k: 2 }) : '') + (s.b > 0 ? L(X, 58, X, 96, { k: GRIJS, s: 1, o: s.b }) + L(X + W / 10, 58, X + W, 96, { k: GRIJS, s: 1, o: s.b }) + R(X, 98, W, 34, { k: 2, o: s.b }) + rij(9, i => L(X + (i + 1) * W / 10, 98, X + (i + 1) * W / 10, 132, { d: 2, o: s.b })) + R(X, 98, W / 10, 34, { k: 3, o: s.b }) : '') + som(s.b > .5 ? '10⁻² m = 0,01 m' : s.a > .5 ? '10⁻¹ m = 0,1 m' : '10⁰ m = 1 m', 184); } }));

/* De 1 schuift naar rechts: 1 → 0,1 → 0,01 → 0,001. */
M.schuif = [1, .1, .01, .001];
zet('mt-schuif', maak({ naam: 'Het cijfer 1 schuift steeds een vakje naar rechts, voorbij de komma', hoog: 190, scenes: [
  ['De 1 staat vóór de komma: 10⁰ = 1.', { p: 0 }],
  ['Deel door 10. De 1 schuift één vakje naar rechts: 0,1. Dat is 10⁻¹.', { p: 1 }],
  ['Nog twee keer delen door 10. De 1 staat nu op de derde plek achter de komma: 0,001 = 10⁻³.', { p: 3 }]],
  teken: s => { const X = i => 66 + i * 64 + (i ? 20 : 0); return rij(4, i => R(X(i) - 24, 34, 48, 58, { k: 'licht' }) + (i < Math.round(s.p) && Math.abs(s.p - i) > .5 ? T(X(i), 75, '0', { m: 32, k: GRIJS }) : '')) + T(107, 90, ',', { m: 40 }) + T(tus(X(Math.floor(s.p)), X(Math.min(3, Math.floor(s.p) + 1)), s.p % 1), 75, '1', { m: 34, k: ROOD }) + rij(3, i => T(X(i + 1), 114, 'plek ' + (i + 1), { m: 14 })) + som(['10⁰', '10⁻¹', '10⁻²', '10⁻³'][Math.round(s.p)] + ' = ' + ['1', '0,1', '0,01', '0,001'][Math.round(s.p)], 168); } }));

/* 45000 = 4,5 × 10⁴. */
M.nota = { getal: 45000, voor: 4.5, exp: 4 };
zet('mt-komma', maak({ naam: 'De komma springt vier plaatsen naar links; de exponent telt mee', hoog: 190, scenes: [
  ['45 000 schrijf je met een getal tussen 1 en 10. De komma staat nu achter de laatste nul.', { p: 0 }],
  ['Laat de komma naar links springen, tot er één cijfer voor staat. Dat zijn 4 sprongen.', { p: 4 }],
  ['4 sprongen betekent 4 keer door 10 gedeeld. Met × 10⁴ maak je dat weer goed: 4,5 × 10⁴.', { t: 1 }]],
  teken: s => { const X = i => 68 + i * 48, k = Math.round(s.p * 100) / 100, f = Math.floor(k), q = k - f, x = X(4 - k) + 24, y = 98 - 46 * 4 * q * (1 - q) * .8; return ['4', '5', '0', '0', '0'].map((c, i) => T(X(i), 98, c, { m: 38, k: i > 1 && s.p > 3.5 ? GRIJS : INKT })).join('') + T(x, y + 4, ',', { m: 44, k: ROOD }) + rij(Math.floor(s.p + .01), i => boog(X(4 - i), 62, 22, 20, 160, { k: BRUIN, d: 2 }) + T(X(4 - i), 32, i + 1, { m: 15, k: BRUIN })) + som(s.t > .5 ? '4,5 × 10⁴' : 'sprongen: ' + Math.round(s.p), 164); } }));

/* Bussen van 12 m stapelen naast een flat van 60 m. */
M.stapel = { bus: 12, flat: 60, keer: 5 };
zet('mt-stapel', maak({ naam: 'Vijf bussen van twaalf meter staan rechtop op elkaar en zijn samen zo hoog als een flat van zestig meter', hoog: 226, scenes: [
  ['Een flat is 60 meter hoog, een bus is 12 meter lang. Hoe vaak past de bus in de hoogte?', { n: 1 }],
  ['Zet de bussen rechtop op elkaar.', { n: 5 }],
  ['Het zijn er 5, want 60 : 12 = 5. "Hoeveel keer zo groot" is dus altijd een deling: groot gedeeld door klein.', { t: 1 }]],
  teken: s => { const h = 38; return L(16, 206, 344, 206, { d: 3 }) + R(40, 206 - 190, 80, 190, { k: 'licht' }) + rij(8, r => rij(3, k => R(50 + k * 23, 26 + r * 22, 14, 13, { k: 1, d: 1 }))) + rij(5, i => { const o = klem(s.n - i); return o <= 0 ? '' : `<g${o < 1 ? ` opacity="${o.toFixed(2)}"` : ''}>` + R(170, 206 - (i + 1) * h, 22, h - 2, { k: 2 }) + rij(4, j => R(180, 206 - (i + 1) * h + 5 + j * 8, 8, 5, { k: '#fff', d: .8 })) + '</g>'; }) + T(278, 88, s.t > .5 ? '60 : 12 = 5' : Math.round(s.n) + (Math.round(s.n) === 1 ? ' bus' : ' bussen'), { m: 21, k: ROOD }); } }));

/* Eerst dezelfde eenheid: 3 cm naast 6 mm. */
M.eenheid = { cm: 3, mm: 6, keer: 5 };
zet('mt-eenheid', maak({ naam: 'Een liniaal in centimeters krijgt een verdeling in millimeters, zodat twee lengtes te vergelijken zijn', hoog: 206, scenes: [
  ['Een kurk van 3 cm en een kraal van 6 mm. 3 is kleiner dan 6. Toch is de kurk langer!', { m: 0, n: 0 }],
  ['Meet allebei in millimeters. 3 cm is 30 mm.', { m: 1 }],
  ['Nu mag je delen: 30 : 6 = 5. Er passen 5 kralen naast de kurk.', { n: 1 }]],
  teken: s => { const e = 9.4, X = v => 30 + v * e; return R(X(0), 24, 30 * e, 40, { k: '#e9b872' }) + rij(5, i => { const o = i ? klem(s.n * 5 - i) : 1; return o <= 0 ? '' : C(X(3 + i * 6), 92, 3 * e, { k: 2, o }) + C(X(3 + i * 6), 92, 5, { k: '#fff', o }); }) + L(X(0), 132, X(30), 132, { d: 2.5 }) + rij(4, i => L(X(i * 10), 122, X(i * 10), 142, { d: 3 }) + T(X(i * 10), 160, s.m > .5 ? i * 10 : i, { m: 15 })) + (s.m > 0 ? rij(31, i => L(X(i), 132, X(i), 139, { d: 1, o: s.m })) : '') + som(s.n > .5 ? '30 : 6 = 5' : s.m > .5 ? '30 mm en 6 mm' : '3 cm en 6 mm', 194); } }));

/* De trap m – mm – µm, elke tree 1000. */
M.trap = [1, 1e3, 1e6];
zet('mt-trap', maak({ naam: 'Een trap met treden meter, millimeter en micrometer; elke tree omlaag is keer duizend', hoog: 210, scenes: [
  ['Een trap met eenheden: meter, millimeter, micrometer. Neem 0,3 millimeter.', { p: 1 }],
  ['Eén tree omlaag, naar een kleinere eenheid. Er passen er 1000 in, dus keer 1000: 300 micrometer.', { p: 2 }],
  ['Naar boven doe je het omgekeerde: delen door 1000. 0,3 mm is 0,0003 m.', { p: 0 }]],
  teken: s => { const x = i => 24 + i * 108, y = i => 74 + i * 44, i = Math.floor(s.p + 1e-6), q = s.p - i, xx = tus(x(i), x(Math.min(2, i + 1)), q) + 52, yy = tus(y(i), y(Math.min(2, i + 1)), q) - 18 - 60 * q * (1 - q); return ['meter', 'millimeter', 'micrometer'].map((t, k) => R(x(k), y(k), 108, 196 - y(k), { k: 'licht' }) + T(x(k) + 54, y(k) + 22, t, { m: 15 })).join('') + T(170, 38, '× 1000 omlaag', { m: 15, k: ROOD, a: 'start' }) + C(xx, yy, 11, { k: 2 }) + T(xx, yy - 20, ['0,0003 m', '0,3 mm', '300 µm'][Math.round(s.p)], { m: 17, k: VAK }); } }));

/* Mist zonder scherpe rand: waar meet je? */
zet('mt-mist', maak({ naam: 'Een wolk mist zonder scherpe rand; afhankelijk van de afspraak is hij smal of breed', hoog: 206, scenes: [
  ['Hoe breed is een wolk mist? In het midden is hij dik, naar buiten wordt hij steeds dunner. Er is geen rand.', { b: 0 }],
  ['Meet je tot waar de mist nog dik is? Dan is de wolk smal.', { b: 38 }],
  ['Meet je tot het laatste beetje? Dan is hij breed. Daarom spreek je eerst af hoe je meet. Bij een proton gaat het net zo.', { b: 80 }]],
  teken: s => rij(12, i => C(180, 88, 86 - i * 6.9, { k: '#7795e8', r: false, o: .12 })) + (s.b > 1 ? L(180 - s.b, 20, 180 - s.b, 156, { k: ROOD, s: 1, d: 3 }) + L(180 + s.b, 20, 180 + s.b, 156, { k: ROOD, s: 1, d: 3 }) + pijl(180, 176, 180 + s.b, 176, { k: ROOD }) + pijl(180, 176, 180 - s.b, 176, { k: ROOD }) + T(180, 200, s.b > 58 ? 'breed' : 'smal', { m: 17, k: ROOD }) : '') }));

/* Twee ballonnen tegen elkaar: halve afstand tussen de middens. */
M.paar = { afstand: 150, straal: 75 };
zet('mt-paar', maak({ naam: 'Twee gelijke ballen overlappen een beetje; de halve afstand tussen de middens is hun straal', hoog: 212, scenes: [
  ['Twee waterstofatomen naderen elkaar.', { a: 205 }],
  ['Ze vormen een binding. De wolken schuiven een stukje in elkaar.', { a: 110 }],
  ['Meet van midden tot midden en neem de helft. Dat is de straal uit de bindingslengte. Die is anders dan de bohrstraal: een andere afspraak, een ander getal.', { m: 1 }]],
  teken: s => { const l = 180 - s.a / 2, r = 180 + s.a / 2; return [l, r].map(x => rij(5, i => C(x, 84, 72 - i * 12, { k: '#7795e8', r: false, o: .2 })) + C(x, 84, 5, { k: INKT })).join('') + (s.m > 0 ? L(l, 166, r, 166, { k: BRUIN, d: 3, o: s.m }) + L(l, 90, l, 172, { k: GRIJS, s: 1, d: 2, o: s.m }) + L(r, 90, r, 172, { k: GRIJS, s: 1, d: 2, o: s.m }) + L(180, 158, 180, 174, { k: ROOD, d: 4, o: s.m }) + L(l, 166, 180, 166, { k: ROOD, d: 6, o: s.m }) + T((l + 180) / 2, 194, 'helft', { m: 16, k: ROOD, o: s.m }) : ''); } }));

/* Klei: van platte bol naar ronde bol met hetzelfde volume. */
M.klei = { a: 86, b: 60, r: Math.cbrt(86 * 86 * 60) };
zet('mt-klei', maak({ naam: 'Een afgeplatte bol van klei wordt rond gekneed; de hoeveelheid klei blijft gelijk', hoog: 212, scenes: [
  ['De aarde is niet helemaal rond: van pool tot pool is ze iets korter. Hier is dat sterk overdreven. Welke diameter neem je dan?', { u: 0 }],
  ['Kneed de klei tot een ronde bol. Er komt niets bij en er gaat niets af.', { u: 1 }],
  ['De diameter van die ronde bol gebruik je als maat. Dat is eerlijk voor elke planeet.', { t: 1 }]],
  teken: s => { const rx = tus(M.klei.a, M.klei.r, s.u), ry = M.klei.a ** 2 * M.klei.b / rx ** 2; return `<ellipse cx="180" cy="96" rx="${rx.toFixed(1)}" ry="${ry.toFixed(1)}" fill="#7795e8" stroke="${INKT}" stroke-width="3"/>` + (s.t > .5 ? pijl(180, 96, 180 + rx, 96, { k: ROOD, d: 3.5 }) + pijl(180, 96, 180 - rx, 96, { k: ROOD, d: 3.5 }) + som('diameter', 200) : som(s.u > .5 ? 'even veel klei' : 'iets plat', 200, { k: INKT })); } }));

/* De maan staat op 30 aarddiameters. */
M.maan = { aarde: 12742, maan: 3474.8, afstand: 384400 };
zet('mt-maan', maak({ naam: 'De maan schuift weg van de aarde tot er dertig aardbollen tussen hun middens passen', hoog: 172, scenes: [
  ['Op veel tekeningen staat de maan vlak naast de aarde. Dat klopt niet.', { a: 3 }],
  ['Schuif de maan weg tot de echte afstand. Alles is nu op dezelfde schaal.', { a: 30.2 }],
  ['Er passen ongeveer 30 aardbollen op een rij tussen de twee middens. Is de aarde een basketbal, dan ligt de maan ruim 7 meter verderop.', { t: 1 }]],
  teken: s => { const d = 10.4, x = 20; return (s.t > 0 ? rij(30, i => C(x + (i + .5) * d, 80, d / 2, { k: '#fff', d: .8, r: VAK, o: s.t })) : L(x, 80, x + s.a * d, 80, { k: GRIJS, s: 1, d: 1.5 })) + C(x, 80, d / 2, { k: 1, d: 1.4 }) + C(x + s.a * d, 80, d / 2 * .273, { k: BRUIN, r: false }) + T(30, 58, 'aarde', { m: 15 }) + T(Math.min(324, x + s.a * d), 112, 'maan', { m: 15 }) + som(s.t > .5 ? 'ongeveer 30 aardbollen' : '', 152); } }));

/* Een lichtflits steekt het sterrenstelsel over: lichtjaar is een afstand. */
zet('mt-licht', maak({ naam: 'Een lichtflits doet honderdduizend jaar over de breedte van het melkwegstelsel', hoog: 206, scenes: [
  ['Een lichtjaar klinkt als een tijd, maar het is een afstand: zo ver als licht in 1 jaar komt. Kijk van opzij tegen het melkwegstelsel aan.', { p: 0 }],
  ['Een lichtflits vertrekt aan de ene kant. Halverwege zijn er al 50 000 jaar voorbij.', { p: .5 }],
  ['Na 100 000 jaar is hij aan de overkant. De breedte is dus 100 000 lichtjaar.', { p: 1 }]],
  teken: s => { const x = 34 + 292 * s.p; return `<ellipse cx="180" cy="82" rx="146" ry="15" fill="#e1edf9" stroke="${GRIJS}" stroke-width="1.5" stroke-dasharray="4 5"/><ellipse cx="180" cy="82" rx="34" ry="28" fill="#f7dfa8" stroke="${GRIJS}" stroke-width="1.5"/>` + rij(26, i => C(48 + (i * 71) % 264, 76 + (i * 37) % 13, 1.6, { k: VAK, r: false })) + L(34, 82, x, 82, { k: ROOD, d: 3 }) + rij(8, i => L(...pk(x, 82, 9, i * 45), ...pk(x, 82, 15, i * 45), { k: BRUIN, d: 2 })) + C(x, 82, 6, { k: 2 }) + som(`${s.p < .02 ? '0' : nl(Math.round(s.p * 100)) + ' 000'} jaar onderweg`, 164); } }));

/* Rozijnenbrood rijst. */
M.brood = [[0, 0], [-34, 8], [30, -10], [30, 20], [-14, -24]];
zet('mt-brood', maak({ naam: 'Rozijnen in rijzend deeg raken steeds verder van elkaar, zonder zelf door het deeg te lopen', hoog: 222, scenes: [
  ['Zie het heelal als deeg met rozijnen. Elke rozijn is een sterrenstelsel.', { s: 1 }],
  ['Het deeg rijst. Alle rozijnen komen verder van elkaar af. Ze lopen niet door het deeg: het deeg zelf wordt groter.', { s: 2 }],
  ['Licht reist terwijl het deeg rijst. De plek waar het vertrok, is nu veel verder weg. Daarom is het heelal breder dan je uit de reistijd zou denken.', { t: 1 }]],
  teken: s => { const cx = 180, cy = 108, m = s.s; return `<ellipse cx="${cx}" cy="${cy}" rx="${(68 * m).toFixed(1)}" ry="${(46 * m).toFixed(1)}" fill="#f3d9a8" stroke="${BRUIN}" stroke-width="3"/>` + (s.t > .5 ? pijl(cx + 30 * m, cy - 10 * m, cx + 7, cy - 3, { k: ROOD, d: 3 }) : '') + M.brood.map(([x, y], i) => `<ellipse cx="${(cx + x * m).toFixed(1)}" cy="${(cy + y * m).toFixed(1)}" rx="7" ry="5.5" fill="${i ? '#5b3a4a' : VAK}" stroke="${INKT}" stroke-width="1.5"/>`).join('') + T(cx, cy + 24 , 'wij', { m: 15, k: VAK }); } }));

export const HULP = {
  'stappen-0': { snap: '<p>10⁰ is 1. Dat voelt vreemd, want waar blijft de 10? Kijk naar de <b>rij</b> en ga steeds één stap terug.</p><div data-uh-anim="mt-rij"></div><p>De exponent telt hoe vaak je een 1 met 10 vermenigvuldigt. Bij 0 doe je dat geen enkele keer. Dan blijft de 1 over.</p>', voorkennis: [{ naar: '../../rekenen/machten-wortels.html', tekst: 'Machten en wortels', waarom: 'Daar oefen je eerst met kleine machten.' }] },
  'stappen-1': { snap: '<p>Eén erbij in de exponent lijkt weinig. Toch wordt alles meteen <b>10 keer</b> zo groot. Bouw het met blokjes.</p><div data-uh-anim="mt-groei"></div><p>Twee erbij in de exponent is dus 10 × 10 = 100 keer zo groot.</p>' },
  'stappen-2': { geen: 'zelfde stap als hiervoor; de nullen tellen staat in de tekst' },
  'stappen-3': { snap: '<p>Een <b>min</b> in de exponent maakt het getal niet negatief. Het betekent: delen in plaats van vermenigvuldigen. Snijd maar mee.</p><div data-uh-anim="mt-klein"></div><p>Je kunt zo altijd doorgaan. De stukjes worden steeds kleiner, maar nooit 0.</p>' },
  'stappen-4': { snap: '<p>Hoeveel nullen moeten er nu voor de 1? Let niet op de nullen, maar op de <b>plek van de 1</b>.</p><div data-uh-anim="mt-schuif"></div><p>Bij 10⁻³ staat de 1 dus op plek 3. Je schrijft drie nullen als je de nul vóór de komma meetelt.</p>' },
  'stappen-5': { geen: 'zelfde stap als bij 10⁻³' },
  'stappen-6': { snap: '<p>Waarom schrijf je een getal als iets keer een macht van 10? Dan hoef je geen lange rij nullen te tellen. Je laat de <b>komma springen</b>.</p><div data-uh-anim="mt-komma"></div><p>Bij een klein getal springt de komma naar rechts. Dan krijgt de exponent een min.</p>' },
  'machten-0': { geen: 'omrekenen en notatie; het idee staat bij de route Wat is een macht van 10?' },
  'machten-1': { geen: 'het zoombeeld laat dit zelf zien' },
  'machten-2': { geen: 'de sprong van de komma staat met een animatie bij de laatste stap van de eerste route' },
  'machten-3': { snap: '<p>Hoeveel keer zo groot is iets? Vraag je af <b>hoe vaak het kleine in het grote past</b>. Dat is altijd delen.</p><div data-uh-anim="mt-stapel"></div><p>Aftrekken geeft een ander antwoord: het verschil in meters. Dat zegt niet hoeveel keer zo groot iets is.</p>' },
  'levend-0': { geen: 'alleen de maat van de voetbal als begin' },
  'levend-1': { snap: '<p>Vergelijk nooit zomaar twee getallen. Zorg eerst voor <b>dezelfde eenheid</b>. Kijk wat er anders misgaat.</p><div data-uh-anim="mt-eenheid"></div><p>Kies de kleinste eenheid. Dan werk je met hele getallen.</p>' },
  'levend-2': { snap: '<p>Van millimeter naar micrometer: keer of gedeeld door 1000? Zie de eenheden als een <b>trap</b>.</p><div data-uh-anim="mt-trap"></div><p>Handig om te onthouden: hoe kleiner de eenheid, hoe meer je er nodig hebt. Het getal wordt dus groter.</p>' },
  'levend-3': { geen: 'zelfde vraag als bij de mier: hoe vaak past het kleine in het grote' },
  'meten-0': { geen: 'een theoretische maat; er is niets waar je je een eerlijk beeld bij kunt maken' },
  'meten-1': { snap: '<p>Hoe meet je iets dat geen <b>rand</b> heeft? Denk aan een wolk mist. Waar houdt die op?</p><div data-uh-anim="mt-mist"></div><p>Verschillende afspraken geven verschillende getallen. Schrijf daarom bij een maat altijd op wat er gemeten is.</p>' },
  'meten-2': { snap: '<p>Voor de straal van een atoom bestaan meer <b>afspraken</b>. Eén ervan gebruikt twee atomen die aan elkaar vastzitten.</p><div data-uh-anim="mt-paar"></div><p>De bohrstraal komt uit een berekening aan één los waterstofatoom. Geen van beide is fout.</p>' },
  'meten-3': { snap: '<p>De aarde is een beetje <b>afgeplat</b>. Welke diameter is dan de goede? Denk aan een bal klei die je rond kneedt.</p><div data-uh-anim="mt-klei"></div><p>Het echte verschil is klein: van pool tot pool is de aarde ongeveer 43 km korter dan langs de evenaar.</p>' },
  'kosmos-0': { geen: 'één afspraak over straal en diameter' },
  'kosmos-1': { snap: '<p>Hoe ver is de maan? Verder dan de meeste mensen denken. Meet het in <b>aardbollen</b>.</p><div data-uh-anim="mt-maan"></div><p>Reken na: 384 400 km gedeeld door 12 742 km is ongeveer 30.</p>' },
  'kosmos-2': { snap: '<p>Een <b>lichtjaar</b> is geen tijd, maar een afstand. Net als "een uur lopen" iets zegt over hoe ver het is.</p><div data-uh-anim="mt-licht"></div><p>Eén lichtjaar is ongeveer 9,5 × 10¹⁵ meter. Dat is 9,5 biljoen kilometer.</p>' },
  'kosmos-3': { snap: '<p>Het heelal is 13,8 miljard jaar oud. Hoe kan het dan 93 miljard lichtjaar breed zijn? Denk aan <b>rijzend brood</b> met rozijnen.</p><div data-uh-anim="mt-brood"></div><p>Het brood heeft een rand en een midden. Van het heelal weten we dat niet. Daar klopt de vergelijking dus niet.</p>' },
  vervolg: [
    { naar: '../van-atoom-tot-heelal/index.html', tekst: 'Van atoom tot heelal', waarom: 'Daar zoom je zelf door alle maten heen.' }]
};
