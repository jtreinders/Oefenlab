/* Hulpteksten bij Uitleg van Zetels verdelen (LABSTIJL.md §7a, issue #2276). De stap-ID's staan in WALK in index.html. */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/scenebeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

const PARTIJ = [['A', 265, '#4f86c6'], ['B', 145, '#e08a3c'], ['C', 90, '#6aa66f']], VOL = [5, 2, 1]; // klein land: 500 stemmen, 10 zetels, kiesdeler 50
const stoel = (x, y, k, v = 1) => G(v, P('M-9 -20V0H9V-10H-4', {r: INKT, d: 6}) + P('M-9 -20V0H9V-10H-4', {r: k, d: 3}) + L(-9, 0, -9, 9) + L(9, 0, 9, 9), `translate(${n1(x)} ${n1(y)})`);
maak('zv-prijs', {naam: 'Vijfhonderd stemmen worden verdeeld over tien stoelen.', h: 190,
  scenes: [
    ['Een heel klein land. Er zijn 10 zetels en 500 mensen stemmen.', {}],
    ['Verdeel de stemmen eerlijk over de zetels: 500 ÷ 10.', {d: 1}],
    ['Achter elke zetel staan 50 stemmen. Dat is de <b>kiesdeler</b>: de prijs van één zetel.', {p: 1}]
  ], teken: s => { const d = s.d || 0; return rij(10, i => stoel(36 + i * 32, 150, BLAUW)) + rij(50, i => { const kol = Math.floor(i / 5), r = i % 5, x0 = 100 + (i % 17) * 10, y0 = 34 + Math.floor(i / 17) * 12; return C(x0 + (36 + kol * 32 - x0) * d, y0 + (74 + r * 11 - y0) * d, 4, {k: GEEL, d: 1}); }) + (d < .5 ? T(180, 20, '500 stemmen (elk rondje is er 10)', {v: 1 - 2 * d, m: 14}) : '') + (s.p ? R(20, 64, 32, 104, {k: 'none', r: ORANJE, d: 3, v: s.p}) + T(66, 184, '50 stemmen = 1 zetel', {a: 'start', v: s.p, k: ORANJE}) + pijl(62, 178, 40, 170, {r: ORANJE, v: s.p}) : ''); }});
maak('zv-over', {naam: 'Een partij koopt met 145 stemmen twee zetels van 50 en houdt 45 stemmen over.', h: 180,
  scenes: [
    ['Een zetel kost hier 50 stemmen. Partij B heeft er 145.', {k: 0}],
    ['De eerste zetel: 50 stemmen. De tweede: weer 50.', {k: 2}],
    ['Er blijven 45 stemmen over. Net te weinig voor een derde zetel.', {o: 1}],
    ['Een halve stoel bestaat niet. Dus rond je naar beneden af: 2 volle zetels.', {n: 1}]
  ], teken: s => { const br = 290 / 145; return T(180, 24, 'partij B: 145 stemmen') + [[0, 50], [50, 50], [100, 45]].map(([a, b], i) => R(35 + a * br + (s.k > i ? i * 3 : 0), 40, b * br, 38, {k: i < 2 && s.k > i + .3 ? '#e08a3c' : '#f8dcc2', rx: 1}) + T(35 + (a + b / 2) * br, 64, b, {halo: false, v: i < 2 ? Math.min(1, s.k) : (s.o || 0)})).join('') + rij(2, i => stoel(35 + (25 + i * 50) * br, 130, '#e08a3c', Math.max(0, Math.min(1, s.k - i)))) + (s.o ? stoel(35 + 122 * br, 130, '#c9d0da', s.o * .6) + (s.n ? kruis(35 + 122 * br, 122, s.n) + T(280, 168, 'over: 45', {v: s.n}) + T(134, 168, '2 volle zetels', {v: s.n, k: GOED}) : '') : ''); }});
maak('zv-denkbeeldig', {naam: 'Drie partijen krijgen in gedachten een zetel erbij. Wie heeft dan de meeste stemmen per zetel?', h: 210,
  scenes: [
    ['Nog zetels over. Partij A heeft er 5, B heeft er 2 en C heeft er 1.', {}],
    ['Doe alsof iedereen er één bij krijgt: 6, 3 en 2.', {e: 1}],
    ['Hoeveel stemmen staan er dan achter elke zetel? Deel: stemmen ÷ (zetels + 1).', {g: 1}],
    ['B heeft de meeste stemmen per zetel. Die krijgt hem echt. De anderen nog niet.', {w: 1}]
  ], teken: s => PARTIJ.map(([n, st, k], i) => { const y = 44 + i * 58, g = st / (VOL[i] + 1); return T(20, y, n, {m: 20}) + T(20, y + 18, st, {m: 14}) + rij(VOL[i], j => stoel(58 + j * 25, y, k)) + (s.e ? stoel(58 + VOL[i] * 25, y, s.w && i === 1 ? k : '#fff', i === 1 ? s.e : s.e * (1 - .8 * (s.w || 0))) : '') + (s.g ? R(226, y - 16, g * 1.35 * s.g, 22, {k, rx: 2}) + T(232 + g * 1.35, y, g.toFixed(1).replace('.', ','), {a: 'start', m: 14, v: s.g}) : '') + (s.w && i === 1 ? vink(342, y - 5, s.w) : ''); }).join('') + (s.g ? T(270, 16, 'stemmen per zetel', {m: 14, v: s.g}) : '')});
maak('zv-lijst', {naam: 'Een rij kandidaten. Nummer zes springt naar voren door voorkeurstemmen.', h: 180,
  scenes: [
    ['Een partij wint 3 zetels. De nummers 1, 2 en 3 van de lijst mogen naar binnen.', {p: 0}],
    ['Maar op nummer 6 hebben veel mensen zelf gestemd: <b>voorkeurstemmen</b>.', {v: 1}],
    ['Genoeg stemmen? Dan schuift nummer 6 naar voren. Nummer 3 valt buiten de boot.', {p: 1}]
  ], teken: s => R(14, 44, 158, 126, {k: '#e2f3e8', r: GOED}) + T(93, 34, '3 zetels', {k: GOED}) + rij(6, i => { const x0 = 40 + i * 54, naar = i === 5 ? 40 : i < 5 ? 40 + (i + 1) * 54 : x0, x = x0 + (naar - x0) * s.p, y = 158 - (i === 5 ? Math.sin(Math.PI * s.p) * 46 : 0); return mens({x, y, k: i === 5 ? ORANJE : BLAUW, m: .95}) + T(x, 80 + y - 158 - (i === 5 && s.v ? 0 : 0), i + 1); }) + (s.v ? T(40 + (1 - s.p) * 270, 62, '★★★', {k: ORANJE, v: s.v, m: 14}) : '')});
maak('zv-weegschaal', {naam: 'Een weegschaal met voor- en tegenstemmen: 75 tegen 75, en 76 tegen 74.', h: 180,
  scenes: [
    ['De Kamer stemt. Een coalitie met 75 zetels is voor, de andere 75 zijn tegen.', {h: 0, a: 75}],
    ['Gelijk! Dan is het plan niet aangenomen. De helft is dus te weinig.', {k: 1}],
    ['Met één zetel meer slaat de weegschaal door. Daarom heb je er <b>76</b> nodig.', {h: 14, a: 76, k: 0, g: 1}]
  ], teken: s => { const a = Math.round(s.a), dx = 110 * Math.cos(s.h * Math.PI / 180), dy = 110 * Math.sin(s.h * Math.PI / 180); const schaal = (x, y, t, n, k) => L(x, y, x - 34, y + 46, {d: 1.5}) + L(x, y, x + 34, y + 46, {d: 1.5}) + P(`M${n1(x - 42)} ${n1(y + 46)}h84q-10 20 -42 20t-42 -20z`, {k}) + T(x, y + 40, n, {m: 20}) + T(x, y + 88, t); return L(180, 40, 180, 166, {d: 6}) + L(140, 168, 220, 168, {d: 6}) + L(180 - dx, 44 + dy, 180 + dx, 44 - dy, {d: 6}) + schaal(180 - dx, 44 + dy, 'voor', a, '#bfe5c8') + schaal(180 + dx, 44 - dy, 'tegen', 150 - a, '#f6d9c8') + (s.k ? T(180, 26, 'gelijk', {k: FOUT, v: s.k}) : '') + (s.g ? vink(180, 22, s.g) : ''); }});

export const HULP = {
  'zv-kamer': {geen: 'Eén begrip met een voorbeeld; de zaal staat ernaast.'},
  'zv-geldig': {geen: 'Benoemt alleen welke stemmen meetellen.'},
  'zv-kiesdeler': {snap: tekst('zv-prijs', 'Zie de kiesdeler als de <strong>prijs van één zetel</strong>, betaald in stemmen.', 'Er zijn 150 zetels te koop en alle geldige stemmen samen zijn het geld. Verdeel het geld over de zetels en je weet wat één zetel kost. Bij meer stemmers wordt een zetel dus duurder.')},
  'zv-volle': { voorkennis: [{ naar: '../../rekenen/delen.html', tekst: 'Delen en rest', waarom: 'Daar oefen je delen met rest.' }],snap: tekst('zv-over', 'Waarom niet gewoon afronden? Denk aan een <strong>winkel</strong>. Kost iets 50 euro en heb je er 145, dan koop je er twee. Niet bijna drie.', 'De stemmen die overblijven, zijn niet weg. Ze helpen straks bij de restzetels.')},
  'zv-drempel': {geen: 'Volgt direct uit de kiesdeler: te weinig stemmen voor één zetel.'},
  'zv-rest': {snap: tekst('zv-denkbeeldig', 'Die <strong>+ 1</strong> is de zetel waar het om gaat. Je doet bij elke partij alsof die hem krijgt.', 'Kijk dan hoeveel stemmen er achter elke zetel staan. De partij met de meeste stemmen per zetel heeft er het meeste recht op. Dat is dus niet altijd de grootste partij.')},
  'zv-alle': {geen: 'Herhaalt de vorige stap voor elke volgende restzetel.'},
  'zv-voorkeur': {snap: tekst('zv-lijst', 'Een lijst is een <strong>rij bij de deur</strong>. Er mogen er zoveel naar binnen als de partij zetels heeft, van voor naar achter.', 'Heeft iemand achteraan zelf veel stemmen gekregen? Dan mag die voordringen. De partij krijgt daar geen zetel extra door.')},
  'zv-meerderheid': {snap: tekst('zv-weegschaal', 'Waarom 76 en niet 75? De helft van 150 is 75. Maar bij 75 tegen 75 is het <strong>gelijk</strong>, en dan gaat een plan niet door.', 'Je hebt dus altijd de helft nodig én nog één erbij.')},
  vervolg: [
    { naar: '../verkiezingen/index.html', tekst: 'Verkiezingen', waarom: 'Daar zie je een hele verkiezing van begin tot eind.' },
    { naar: '../bestuurslagen/index.html', tekst: 'Bestuurslagen', waarom: 'Daar zie je welke besturen je allemaal kiest.' }
  ]
};
