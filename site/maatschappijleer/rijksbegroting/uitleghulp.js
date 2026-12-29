/* Hulpteksten bij Uitleg van De Rijksbegroting (LABSTIJL.md §7a, issue #2276). De stap-ID's staan in WALK in index.html. */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/scenebeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

maak('rb-kraan', {naam: 'Een kraan vult een emmer en een gat laat hem leeglopen. Ernaast groeit een stapel leningen.', h: 200,
  scenes: [
    ['Een gezin krijgt elke maand 9 briefjes binnen, maar geeft er 10 uit.', {j: 0}],
    ['Eén briefje te weinig: dat is het <b>tekort</b> van deze maand. Het gezin leent het.', {j: 1, t: 1}],
    ['De maand erna gebeurt het weer. En weer. De leningen stapelen op.', {j: 4, t: 1}],
    ['Die hele stapel is de <b>schuld</b>. Tekort is per keer, schuld is alles samen.', {j: 4, u: 1}]
  ], teken: s => { const br = (x, y, k, v = 1) => R(x, y, 30, 14, {k, v, rx: 2, d: 1.6}); return T(66, 24, 'erin: 9') + rij(9, i => br(32 + (i % 2) * 34, 150 - Math.floor(i / 2) * 18, '#bfe5c8')) + T(180, 24, 'eruit: 10') + rij(10, i => br(146 + (i % 2) * 34, 150 - Math.floor(i / 2) * 18, i === 9 && s.t ? '#f6b7ae' : '#f8dcc2')) + (s.t && !(s.u > .5) ? T(180, 188, 'tekort: 1', {k: FOUT, v: s.t}) : '') + T(300, 24, 'geleend') + rij(4, i => br(285, 150 - i * 18, '#f6b7ae', Math.max(0, Math.min(1, s.j - i)))) + (s.u ? R(276, 86, 48, 86, {k: 'none', r: FOUT, d: 3, v: s.u}) + T(300, 192, 'schuld: 4', {k: FOUT, v: s.u}) : ''); }});
maak('rb-verhouding', {naam: 'Dezelfde schuld bij een klein en bij een groot inkomen.', h: 190,
  scenes: [
    ['Twee mensen hebben allebei 6000 euro schuld. Even erg?', {}],
    ['Links verdient iemand 10.000 euro per jaar. De schuld is daar 60% van.', {a: 1}],
    ['Rechts verdient iemand 60.000 euro per jaar. Daar is het maar 10%.', {b: 1}],
    ['Daarom meet Europa de schuld als deel van wat een land verdient: het <b>bbp</b>.', {c: 1}]
  ], teken: s => T(90, 20, s.c > .5 ? 'klein land' : 'Kim', {}) + T(270, 20, s.c > .5 ? 'groot land' : 'Noor', {}) + R(66, 150 - 20 * (s.a || 0), 48, 20 * (s.a || 0), {k: '#bfe5c8', v: s.a || 0, rx: 1}) + R(246, 150 - 120 * (s.b || 0), 48, 120 * (s.b || 0), {k: '#bfe5c8', v: s.b || 0, rx: 1}) + [90, 270].map(x => R(x - 24, 138, 48, 12, {k: '#f6b7ae', rx: 1})).join('') + L(20, 150, 340, 150) + T(90, 170, s.a > .5 ? '60%' : 'schuld 6000') + T(270, 170, s.b > .5 ? '10%' : 'schuld 6000') + (s.a ? T(126, 136, 'verdient', {a: 'start', m: 14, v: s.a, k: GOED}) : '') + (s.b ? T(300, 80, 'verdient', {a: 'start', m: 14, v: s.b, k: GOED}) : '') + (s.c ? kaartje(180, 80, 'schuld ÷ bbp', {k: GEEL, v: s.c}) : '')});
maak('rb-btw', {naam: 'Twee mensen betalen evenveel extra btw, maar bij de een is dat een groter deel van het geld.', h: 196,
  scenes: [
    ['Ties heeft 100 euro te besteden, Eva 400 euro. Ze doen dezelfde boodschappen van 80 euro.', {}],
    ['De btw gaat omhoog. De boodschappen kosten nu 4 euro meer. Voor allebei.', {b: 1}],
    ['Voor Ties is dat 4 van de 100 euro. Voor Eva 4 van de 400.', {c: 1}],
    ['Hetzelfde bedrag, maar Ties voelt het veel meer.', {d: 1}]
  ], teken: s => [['Ties', 100, 46], ['Eva', 400, 134]].map(([n, g, y]) => mens({x: 28, y: y + 36, m: .8, k: g === 100 ? ORANJE : BLAUW}) + T(28, y + 52, n, {m: 14}) + R(60, y - 10, g * .68, 30, {k: '#bfe5c8', rx: 1}) + R(60, y - 10, 80 * .68, 30, {k: '#f8dcc2', rx: 1}) + (s.b ? R(60 + 80 * .68, y - 10, 5 * .68 + 2, 30, {k: FOUT, rx: 0, v: s.b}) : '') + T(60, y - 18, g + ' euro', {a: 'start', m: 14}) + (s.c ? T(g === 100 ? 146 : 200, g === 100 ? y + 10 : y + 40, g === 100 ? '4 van de 100 = 4%' : '4 van de 400 = 1%', {a: g === 100 ? 'start' : 'middle', v: s.c, k: s.d && g === 100 ? FOUT : INKT}) : '')).join('')});

export const HULP = {
  'rb-wat': {geen: 'Benoemt alleen wat en wanneer; de begrippen staan in de stap.'},
  'rb-inkomsten': {geen: 'De grafiek ernaast laat de verdeling zien.'},
  'rb-uitgaven': {geen: 'De grafiek ernaast laat de verdeling zien.'},
  'rb-tekort': {snap: tekst('rb-kraan', '<strong>Tekort</strong> en <strong>schuld</strong> worden vaak door elkaar gehaald. Een tekort gaat over één jaar. De schuld is alles wat er in alle jaren samen geleend is en nog niet terugbetaald.', 'Wordt het tekort kleiner, dan groeit de schuld dus nog steeds. Alleen langzamer.')},
  'rb-europa': {snap: tekst('rb-verhouding', 'Waarom een percentage en geen bedrag? Een schuld zegt pas iets als je weet <strong>hoeveel iemand verdient</strong>.', 'Een groot land kan een hogere schuld dragen dan een klein land. Door te delen door het bbp kun je landen eerlijk vergelijken.')},
  'rb-keuzes': { voorkennis: [{ naar: '../wetgeving/index.html', tekst: 'Hoe een wet ontstaat', waarom: 'Daar zie je hoe de Tweede en de Eerste Kamer over een wet beslissen.' }],snap: tekst('rb-btw', 'Relatief hard betekent: het is een <strong>groter deel van je geld</strong>. Het gaat dus niet om het bedrag, maar om hoeveel je overhoudt.', 'Wie weinig heeft, geeft bijna alles uit aan gewone dingen. Daar zit btw op. Wie veel heeft, spaart ook een deel. Daar betaal je geen btw over.')},
  'rb-kamer': {geen: 'Eén begrip met een korte uitleg.'},
  vervolg: [
    { naar: '../gemeente/index.html', tekst: 'De gemeente', waarom: 'Daar maak je de begroting van een gemeente.' }
  ]
};
