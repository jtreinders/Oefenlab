/* Hulpteksten bij Uitleg van Handelsroutes (LABSTIJL.md §7a, issue #2276). De stap-ID's staan in lessons in oefenen.js; lab.js zet de knoppen neer. */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/scenebeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

const DORP = [[60, 50], [180, 30], [300, 50], [60, 140], [180, 160], [300, 140]];
maak('hr-overstap', {naam: 'Zes plaatsen met een pad naar elke andere plaats, en daarna met één knooppunt in het midden.', h: 190,
  scenes: [
    ['Zes plaatsen willen met elkaar handelen.', {}],
    ['Een eigen route tussen elke twee plaatsen? Dat zijn er 15. Veel te veel.', {a: 1}],
    ['Eén plek in het midden is genoeg. Iedereen brengt de spullen daarheen.', {a: 0, k: 1}],
    ['Nu zijn er maar 6 routes. Die plek in het midden is het <b>knooppunt</b>.', {n: 1}]
  ], teken: s => (s.a ? DORP.map((p, i) => DORP.slice(i + 1).map(q => L(...p, ...q, {r: '#8791a5', d: 2, v: s.a})).join('')).join('') : '') + (s.k ? DORP.map(p => L(...p, 180, 95, {r: ORANJE, d: 4, v: s.k})).join('') + C(180, 95, 17, {k: GEEL, v: s.k, d: 3}) : '') + DORP.map(p => C(...p, 11, {k: BLAUW})).join('') + (s.n ? kaartje(268, 95, 'knooppunt', {k: GEEL, v: s.n}) : '')});
maak('hr-estafette', {naam: 'Een pakje gaat in vier etappes van hand tot hand.', h: 170,
  scenes: [
    ['Een rol zijde begint helemaal rechts, in het oosten.', {x: 0}],
    ['De eerste handelaar brengt hem één stuk verder. Daar verkoopt hij hem en gaat terug.', {x: 1}],
    ['De volgende koopt hem en neemt hem weer een stuk mee. Net een <b>estafette</b>.', {x: 2}],
    ['De zijde komt aan in het westen. Maar bijna niemand liep de hele weg. En elke keer werd hij duurder.', {x: 3}]
  ], teken: s => { const xs = [320, 227, 133, 40], i = Math.min(2, Math.floor(s.x + 1e-6)), u = s.x - i; return L(24, 140, 336, 140, {r: '#b98a5e', d: 6}) + xs.map((x, j) => C(x, 140, 6, {k: '#fff'}) + kaartje(Math.max(46, Math.min(314, x)), 24, 'prijs ' + '●'.repeat(j + 1), {m: 14, b: 84, k: GEEL, v: Math.max(0, Math.min(1, s.x - j + 1))})).join('') + xs.slice(0, 3).map((x, j) => { const p = j === i ? Math.min(1, u) : j < i ? 1 : 0; return mens({x: x - 16 - 62 * (j === i && u < 1 ? p : j < i ? 0 : 0), y: 134, m: .9, k: [FOUT, '#5c7f52', BLAUW][j], kijk: -1}); }).join('') + mens({x: 24, y: 134, m: .9, k: '#7a4d7c'}) + R(320 - 280 * s.x / 3 - 12, 92, 24, 13, {k: '#d7619a', rx: 6}) + T(330, 164, 'oost', {m: 14, a: 'end'}) + T(26, 164, 'west', {m: 14, a: 'start'}); }});
maak('hr-monopolie', {naam: 'Drie ijsverkopers op een strand. Daarna mag er nog maar één verkopen.', h: 190,
  scenes: [
    ['Drie mensen verkopen ijs op het strand. Vraagt de een te veel, dan ga je naar de ander.', {}],
    ['Nu beslist iemand met macht: alleen de middelste mag nog verkopen.', {w: 1}],
    ['Wil je ijs? Dan moet je bij die ene zijn. Hij bepaalt de prijs.', {p: 1}],
    ['Dat heet een <b>monopolie</b>. De VOC kreeg het van de regering, en gebruikte er ook geweld voor.', {n: 1}]
  ], teken: s => R(0, 150, 360, 40, {k: '#f1dfb0', r: false, rx: 0}) + rij(3, i => { const x = 66 + i * 114, w = i === 1 ? 0 : (s.w || 0); return G(1 - .75 * w, R(x - 32, 108, 64, 46, {k: ['#cfe0f3', '#fdf0c4', '#e2f3e8'][i]}) + P(`M${x - 40} 76H${x + 40}L${x + 32} 58H${x - 32}Z`, {k: ORANJE}) + L(x - 30, 76, x - 30, 108) + L(x + 30, 76, x + 30, 108) + mens({x: x + 4, y: 140, m: .62, k: BLAUW}) + R(x - 32, 118, 64, 36, {k: ['#cfe0f3', '#fdf0c4', '#e2f3e8'][i]}) + T(x, 142, i === 1 && s.p > .5 ? '€ 6' : '€ 2', {halo: false, m: 17})) + (w ? kruis(x, 90, w) : ''); }) + (s.n ? kaartje(180, 26, 'monopolie: één verkoper', {k: GEEL, v: s.n}) : '')});
maak('hr-richtingen', {naam: 'Een schema met drie gebieden en pijlen in verschillende richtingen.', h: 200,
  scenes: [
    ['Drie gebieden rond de oceaan: Europa, West-Afrika en Amerika.', {}],
    ['Het woord <b>driehoekshandel</b> doet denken aan één schip dat een rondje vaart.', {a: 1}],
    ['Maar veel schepen voeren alleen heen en weer tussen Europa en Amerika.', {a: 0, b: 1}],
    ['En één van de lijnen was geen handel in spullen. Het waren <b>mensen</b>, tegen hun wil meegenomen.', {a: 1, b: 0, m: 1}]
  ], teken: s => { const E = [270, 44], W = [286, 160], A = [64, 104]; return (s.a ? pijl(E[0] + 10, 66, W[0] - 2, 138, {r: '#8791a5', d: 4, v: s.a}) + pijl(232, 156, 116, 118, {r: s.m > .5 ? FOUT : '#8791a5', d: s.m > .5 ? 6 : 4, v: s.a}) + pijl(110, 84, 222, 50, {r: '#8791a5', d: 4, v: s.a}) : '') + (s.b ? pijl(112, 78, 222, 40, {r: BLAUW, d: 5, v: s.b}) + pijl(226, 58, 116, 94, {r: BLAUW, d: 5, v: s.b}) : '') + kaartje(...E, 'Europa', {b: 88}) + kaartje(...W, 'West-Afrika', {b: 104}) + kaartje(...A, 'Amerika', {b: 92}) + (s.m ? T(150, 172, 'gedwongen overtocht', {k: FOUT, v: s.m, m: 14}) : ''); }});
maak('hr-tijdlijn', {naam: 'Een tijdlijn van 1863 tot 1873.', h: 170,
  scenes: [
    ['1863: Nederland schaft de slavernij af in Suriname en op de Caribische eilanden.', {a: 1}],
    ['Op papier zijn mensen vrij. Maar in Suriname komt er <b>staatstoezicht</b>.', {b: .15}],
    ['Tien jaar lang moeten velen van hen nog een contract tekenen en blijven werken.', {b: 1}],
    ['Pas in 1873 stopt dat. Daarom noemen veel mensen dat jaar bij de herdenking.', {c: 1}]
  ], teken: s => L(30, 110, 336, 110, {d: 4}) + C(80, 110, 9, {k: GOED, v: s.a}) + T(80, 142, '1863', {m: 18}) + kaartje(80, 40, 'wet: vrij', {k: '#e2f3e8', v: s.a}) + L(80, 56, 80, 100, {v: s.a}) + (s.b ? R(80, 98, 200 * s.b, 24, {k: '#f6b7ae', rx: 2}) + T(180, 88, 'staatstoezicht', {v: s.b > .8 ? 1 : 0, k: FOUT}) + C(80, 110, 9, {k: GOED}) : '') + T(280, 142, '1873', {m: 18, v: s.b > .8 ? 1 : 0}) + (s.c ? C(280, 110, 9, {k: GOED, v: s.c}) + kaartje(280, 40, 'einde toezicht', {k: '#e2f3e8', v: s.c}) + L(280, 56, 280, 100, {v: s.c}) : '')});
maak('hr-fiets', {naam: 'Een fietser rijdt 60 kilometer met 20 kilometer per uur en verliest onderweg tijd.', h: 180,
  scenes: [
    ['Je fietst 60 km. In één uur kom je 20 km ver.', {x: 0}],
    ['Hoe vaak past 20 in 60? 60 : 20 = 3. Dus 3 uur.', {x: 3}],
    ['Onderweg heb je een lekke band en een pauze. Dat is <b>oponthoud</b>: hier 50% erbij.', {o: 1}],
    ['De helft van 3 uur is 1,5 uur. Samen ben je 4,5 uur onderweg.', {t: 1}]
  ], teken: s => { const b = i => 26 + i * 68, x = b(Math.min(3, s.x)); return L(26, 74, 230, 74, {d: 5, r: '#8791a5'}) + rij(4, i => L(b(i), 66, b(i), 82) + T(b(i), 98, i * 20 + (i === 3 ? ' km' : ''), {m: 14})) + C(x - 10, 62, 8, {k: '#fff'}) + C(x + 12, 62, 8, {k: '#fff'}) + P(`M${n1(x - 10)} 62l8 -14h10l4 14M${n1(x - 2)} 48l6 14`, {r: ORANJE, d: 3}) + C(x + 4, 24, 6, {k: HUID}) + L(x - 1, 46, x + 3, 32, {r: BLAUW, d: 7}) + rij(3, i => R(b(i), 122, 66, 26, {k: '#bcd0ea', v: Math.max(0, Math.min(1, s.x - i))}) + T(b(i) + 33, 140, '1 uur', {halo: false, v: Math.max(0, Math.min(1, s.x - i))})) + (s.o ? R(b(3), 122, 99, 26, {k: '#f6b7ae', v: s.o}) + T(b(3) + 50, 140, '1,5 uur', {halo: false, v: s.o}) + T(b(3) + 50, 114, 'oponthoud', {m: 14, v: s.o}) : '') + (s.t ? T(180, 172, 'samen 4,5 uur', {v: s.t, k: GOED}) : ''); }});

export const HULP = {
  'hr-netwerk': {snap: tekst('hr-overstap', 'Vergelijk een knooppunt met een groot <strong>station</strong>. Er gaat niet van elk dorp een trein naar elk ander dorp. Je stapt over.', 'Zo was het ook met goederen. Wat aankwam in een knooppunt, ging daar op een ander schip verder. Zo’n plek werd er vaak rijk van.')},
  'hr-schakels': {snap: tekst('hr-estafette', 'Denk niet aan één koopman die van China naar Europa liep. Denk aan een <strong>estafette</strong>. Ieder deed een stukje.', 'Een schakel is zo’n stukje. Bij elke overdracht wilde de verkoper iets verdienen. Daardoor was zijde aan het eind van de reis erg duur.')},
  'hr-monopolie': { voorkennis: [{ naar: '../tijdreislab/index.html', tekst: 'Grenzen door de tijd', waarom: 'Daar zie je de Republiek op de kaart.' }],snap: tekst('hr-monopolie', 'Waarom is een monopolie zo veel waard? Omdat er <strong>geen ander</strong> is om naartoe te gaan.', 'De regering gaf de VOC dat recht binnen de Republiek. In Azië waren er wel andere kopers. Daar dwong de VOC het vaak af met schepen en soldaten.')},
  'hr-banda': {geen: 'Een vergelijking zou het geweld op Banda kleiner maken dan het was. Tekst, kaart en perspectief vertellen het.'},
  'hr-atlantisch': {snap: tekst('hr-richtingen', 'Een woord kan iets mooier maken dan het was. <strong>Handel</strong> klinkt als kopen en verkopen van spullen.', 'Hier ging het om mensen die gevangen waren genomen. Daarom kiezen veel historici nu voor woorden als trans-Atlantische slavernij. Die zeggen eerlijker wat er gebeurde.')},
  'hr-verzet': {snap: tekst('hr-tijdlijn', 'Afgeschaft in 1863, en toch nog tien jaar verplicht werken? Dat klinkt vreemd. Een <strong>wet</strong> verandert op één dag. Het <strong>leven</strong> van mensen niet.', 'De regering wilde dat het werk op de plantages doorging. Daarom kwam er staatstoezicht.')},
  'hr-suez': {snap: tekst('hr-fiets', 'Reken eerst alsof alles goed gaat: hoe vaak past de <strong>afstand van één dag</strong> in de hele reis? Dat is het aantal dagen.', 'Tel daarna het oponthoud erbij. Dat is een deel van de tijd die je net vond, niet van de afstand.')},
  vervolg: [
    { naar: '../industriele-revolutie/index.html', tekst: 'Industriële revolutie', waarom: 'Daar zie je hoe fabrieken en treinen het werk en de handel veranderen.' },
    { naar: '../../aardrijkskunde/globalisering/index.html', tekst: 'Globalisering', waarom: 'Voor havo en vwo: daar zie je hoe de wereldhandel nu werkt.' }
  ]
};
