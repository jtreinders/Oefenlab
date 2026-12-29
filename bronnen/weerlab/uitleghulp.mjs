// Hulpteksten bij Uitleg van Weer en klimaat, onderzoek Berg en regen (LABSTIJL.md §7a, issue #2276).
// De stap-ID's staan in UITLEG in didactiek/basis.mjs. index.html laadt gedeeld/uitleghulp.js en gedeeld/scenebeeld.js.
const {INKT, BLAUW, ORANJE, FOUT, GOED, GEEL, n1, T, P, L, R, C, G, pijl, vink, kaartje, rij, maak, tekst} = window.SceneBeeld;
const damp = (x, y, v = 1) => C(x, y, 4, {k: '#fff', r: '#5b8fc0', d: 1.6, v});
const druppel = (x, y, m = 1, v = 1) => P(`M${n1(x)} ${n1(y - 12 * m)}Q${n1(x + 11 * m)} ${n1(y + 2 * m)} ${n1(x)} ${n1(y + 7 * m)}Q${n1(x - 11 * m)} ${n1(y + 2 * m)} ${n1(x)} ${n1(y - 12 * m)}Z`, {k: '#6fb0e0', d: 1.6, v});
const meter = (x, y, h, deel) => R(x - 7, y, 14, h, {k: '#fff', rx: 7}) + R(x - 3.5, y + 5 + (h - 10) * (1 - deel), 7, (h - 10) * deel, {k: FOUT, r: false, rx: 3}) + C(x, y + h + 5, 10, {k: FOUT});

maak('wk-was', {naam: 'Een nat T-shirt aan de lijn wordt droog. De waterdeeltjes gaan de lucht in.', h: 190,
  scenes: [
    ['Een nat T-shirt hangt aan de lijn. Het druipt nog.', {n: 1}],
    ['Een paar uur later is het droog. Er ligt geen plas onder. Waar is het water?', {n: .1}],
    ['Het zit in de lucht, als losse deeltjes. Veel te klein om te zien.', {d: 1}],
    ['Dat is <b>waterdamp</b>. Zo gaat er ook water uit zee de lucht in.', {d: 1, w: 1}]
  ], teken: (s, nu) => L(20, 40, 250, 40) + P('M86 44L50 70L66 90L84 78V146H156V78L174 90L190 70L154 44Q120 62 86 44Z', {k: '#a9cbe8'}) + P('M86 44L50 70L66 90L84 78V146H156V78L174 90L190 70L154 44Q120 62 86 44Z', {k: '#3f78ad', v: .75 * s.n}) + (s.n > .3 ? druppel(100, 164, .7, s.n) + druppel(140, 172, .7, s.n) : '') + (s.d ? rij(22, i => { const u = (i * .37 + nu.t * 1.2) % 1; return damp(200 + (i * i * 37 + i * 11) % 145, 150 - u * 128, s.d * Math.min(1, 4 * u, 4 * (1 - u))); }) + T(276, 176, s.w > .5 ? 'waterdamp' : 'in het echt niet te zien', {v: s.d, m: 14}) : '')});
maak('wk-ballon', {naam: 'Een pakketje lucht stijgt op, zet uit en koelt af.', h: 200,
  scenes: [
    ['Stop in gedachten wat lucht in een dunne zak. Beneden duwt alle lucht erboven er hard tegen.', {y: 0}],
    ['De zak gaat omhoog. Daar is minder lucht erboven, dus er wordt minder hard geduwd.', {y: .5}],
    ['De lucht in de zak zet uit. Dat duwen naar buiten kost energie. De lucht wordt kouder.', {y: 1}],
    ['Zo gaat het ook met wind die een berg op moet. De kou komt door het <b>uitzetten</b>.', {y: 1, b: 1}]
  ], teken: s => { const y = 154 - 88 * s.y, r = 22 + 18 * s.y; return P('M170 200L300 30L360 96V200Z', {k: '#c9b48f'}) + rij(8, i => { const a = i * Math.PI / 4, l = 18 - 8 * s.y; return pijl(100 + Math.cos(a) * (r + 6 + l), y + Math.sin(a) * (r + 6 + l), 100 + Math.cos(a) * (r + 4), y + Math.sin(a) * (r + 4), {r: '#8791a5', d: 2.5}); }) + C(100, y, r, {k: '#dcecf8'}) + rij(9, i => C(100 + Math.cos(i * 2.4) * r * (.25 + (i % 3) * .26), y + Math.sin(i * 2.4) * r * (.25 + (i % 3) * .26), 2.6, {k: BLAUW, d: 1})) + meter(26, 40, 100, .8 - .5 * s.y) + T(28, 176, s.y > .7 ? 'kouder' : 'warm', {m: 14}) + (s.b ? pijl(196, 146, 278, 38, {r: BLAUW, d: 5, v: s.b}) : ''); }});
maak('wk-blikje', {naam: 'Een koud blikje uit de koelkast wordt nat aan de buitenkant.', h: 190,
  scenes: [
    ['Een blikje komt uit de koelkast. De buitenkant is droog en ijskoud.', {}],
    ['In de lucht eromheen zit waterdamp. Tegen het koude blikje koelt die lucht af.', {d: 1}],
    ['De waterdamp wordt weer vloeibaar: <b>condenseren</b>. Er zitten druppeltjes op het blikje.', {d: .3, c: 1}],
    ['In een wolk gebeurt dat hoog in de lucht, op heel kleine stofjes.', {w: 1}]
  ], teken: s => R(60, 46, 70, 116, {k: '#7fa9c9', rx: 10}) + P('M66 50Q95 40 124 50', {k: '#d5dae3'}) + R(60, 84, 70, 34, {k: ORANJE, rx: 0}) + T(95, 107, 'koud', {halo: false}) + rij(14, i => damp(150 + (i * 41) % 60, 34 + (i * i * 23) % 126, (s.d || 0))) + rij(7, i => damp(22 + (i * 17) % 30, 50 + (i * 31) % 100, (s.d || 0))) + (s.c ? rij(9, i => C(68 + (i * 23) % 56, 62 + (i * i * 17 + 9) % 94, 3.4, {k: '#e6f3fc', r: '#3f78ad', d: 1.4, v: s.c})) : '') + (s.w ? G(s.w, C(262, 74, 24, {k: '#eef3f8'}) + C(294, 62, 30, {k: '#eef3f8'}) + C(322, 80, 22, {k: '#eef3f8'}) + R(246, 74, 94, 28, {k: '#eef3f8', r: false, rx: 14}) + rij(12, i => C(252 + (i * 31) % 82, 58 + (i * 13) % 38, 2.6, {k: '#6fb0e0', d: 1})) + T(292, 134, 'wolk: druppeltjes', {m: 14})) : '')});
maak('wk-samen', {naam: 'Kleine druppeltjes zweven, botsen en worden samen een zware druppel.', h: 190,
  scenes: [
    ['Wolkendruppeltjes zijn heel klein. Ze vallen zo langzaam dat ze lijken te zweven.', {u: 0}],
    ['Ze botsen tegen elkaar en smelten samen. Net als druppels op een ruit.', {u: .55}],
    ['Een grote druppel is zwaar. Die valt wel: het <b>regent</b>. Blijven ze klein, dan blijft het droog.', {u: 1, v: 1}]
  ], teken: s => R(40, 14, 280, 84, {k: '#eef3f8', rx: 40}) + rij(3, g => { const cx = 100 + g * 80, k = Math.min(1, s.u * 1.05); return k < .98 ? rij(9, i => { const a = i * 2.4, r = (12 + (i % 3) * 9) * (1 - k); return C(cx + Math.cos(a) * r, 56 + Math.sin(a) * r, 3.4 + 2 * k, {k: '#6fb0e0', d: 1.2}); }) : ''; }) + (s.u > .5 ? rij(3, g => druppel(100 + g * 80, 58 + (s.v || 0) * (70 + (g % 2) * 24), .5 + .9 * s.u, Math.min(1, (s.u - .5) * 3))) : '') + L(0, 178, 360, 178, {r: '#5c7f52', d: 6})});
maak('wk-emmer', {naam: 'Dezelfde hoeveelheid water in een klein en in een groot glas.', h: 190,
  scenes: [
    ['Dit glas is bijna vol: 90%. Zo is koude lucht boven op de berg: bijna verzadigd.', {b: 0}],
    ['De lucht daalt en wordt warmer. In warme lucht kan méér waterdamp zitten. Het glas wordt groter.', {b: 1}],
    ['Er kwam geen water bij en er ging niets af. Toch is het glas nu maar 45% vol.', {p: 1}],
    ['Dat percentage is de <b>relatieve vochtigheid</b>. Laag betekent: ver van een wolk.', {n: 1}]
  ], teken: s => { const w = 80 * (1 + s.b), h = 110, vul = .9 / (1 + s.b), x = 180 - w / 2; return R(x, 40 + h * (1 - vul), w, h * vul, {k: '#9ccbea', r: false, rx: 2}) + P(`M${n1(x)} 40V150H${n1(x + w)}V40`, {r: INKT, d: 4}) + T(180, 172, s.b > .5 ? 'warme lucht' : 'koude lucht') + T(180, 40 + h * (1 - vul / 2) + 6, Math.round(vul * 100) + '% vol', {halo: false, m: 18}) + (s.n ? kaartje(180, 22, 'minder dicht bij verzadiging', {k: GEEL, v: s.n}) : ''); }});
maak('wk-fohn', {naam: 'Lucht gaat een berg op en af. De thermometer staat aan het eind hoger dan aan het begin.', h: 200,
  scenes: [
    ['Lucht begint bij 15 °C aan de zeekant. Het is er al bewolkt en nat.', {x: 0}],
    ['Omhoog, 1000 meter. Er vormen steeds druppels. Daarbij komt warmte vrij, dus de lucht koelt maar 6 graden af.', {x: 1}],
    ['Omlaag, weer 1000 meter. Zonder wolk gaat het sneller: 10 graden erbij.', {x: 2}],
    ['Van 15 naar 9 naar 19 °C. Achter de berg is het droger én warmer.', {n: 1}]
  ], teken: s => { const pt = x => x <= 1 ? [40 + 140 * x, 150 - 96 * x] : [180 + 140 * (x - 1), 54 + 96 * (x - 1)], [x, y] = pt(s.x); return P('M40 172L180 76L320 172Z', {k: '#c9b48f'}) + L(0, 172, 360, 172, {d: 4}) + rij(5, i => C(66 + i * 26, 118 - i * 17, 14, {k: '#eef3f8', d: 1.4, v: Math.max(0, Math.min(1, s.x * 5 - i))})) + rij(6, i => L(70 + i * 16, 136 - i * 10, 67 + i * 16, 146 - i * 10, {r: '#4f86b8', d: 2.5, v: Math.max(0, Math.min(1, s.x * 6 - i))})) + C(x, y, 11, {k: ORANJE}) + T(34, 194, '15 °C') + T(180, 26, '9 °C', {v: Math.max(0, Math.min(1, (s.x - .8) * 5))}) + T(326, 194, '19 °C', {k: FOUT, v: Math.max(0, Math.min(1, (s.x - 1.8) * 5))}) + (s.n ? T(284, 74, 'droog en warm', {v: s.n, k: FOUT, a: 'middle'}) : ''); }});

export const HULP = {
  'wk-zee': { voorkennis: [{ naar: '../../natuurkunde/waterlab/index.html', tekst: 'Water', waarom: 'Daar zie je hoe water verdampt en condenseert.' }],snap: tekst('wk-was', 'Water hoeft niet te <strong>koken</strong> om gas te worden. Bij elke temperatuur ontsnappen er deeltjes uit het water. Bij warmte gaat dat sneller.', 'De witte wolk boven een pan is trouwens geen waterdamp. Dat zijn al druppeltjes. Waterdamp zelf is onzichtbaar.')},
  'wk-wind': {geen: 'Eén korte zin; de pijlen in het landschap laten het zien.'},
  'wk-berg': {snap: tekst('wk-ballon', 'Hoger is dichter bij de zon. Waarom is het daar dan kouder? Die paar kilometer maken voor de zon <strong>niets uit</strong>.', 'Het komt door de luchtdruk. Omhoog wordt de druk lager. Lucht zet dan uit en koelt daardoor af. Je voelt dat ook als gas uit een spuitbus komt: de bus wordt koud.')},
  'wk-wolk': {snap: tekst('wk-blikje', 'Condenseren is het <strong>omgekeerde</strong> van verdampen. Gas wordt weer vloeistof. Je ziet het op een badkamerspiegel of op een bril als je binnenkomt.', 'Het water komt niet uit het blikje of uit de spiegel. Het zat al in de lucht.')},
  'wk-regen': {snap: tekst('wk-samen', 'Waarom valt een wolk niet gewoon naar beneden? De druppeltjes zijn zo <strong>klein en licht</strong> dat een beetje stijgende lucht ze al omhoog houdt.', 'Er zijn heel veel druppeltjes nodig voor één regendruppel. Vaak helpen ijskristallen daarbij, ook in de zomer.')},
  'wk-rivier': {geen: 'Bekende gang van het water; de rivier en het grondwater staan in het beeld.'},
  'wk-achter': {snap: tekst('wk-emmer', 'Relatief betekent: <strong>vergeleken met wat er in kan</strong>. Het zegt dus niet hoeveel waterdamp er is, maar hoe vol de lucht zit.', 'Wordt de lucht warmer, dan kan er meer in. Het percentage daalt, ook al verdwijnt er geen druppel.'), meer: tekst('wk-fohn', 'Achter de berg is het vaak ook <strong>warmer</strong> dan op dezelfde hoogte aan de zeekant. In de Alpen heet zo’n warme, droge wind de föhn. Daar komt de naam van de haardroger vandaan.', 'De getallen in het beeld zijn een vuistregel: met wolken ongeveer 6 graden per kilometer, zonder wolken ongeveer 10.')},
  vervolg: [
    { naar: '../zeestromen/index.html', tekst: 'Zeestromen', waarom: 'De zee levert waterdamp en warmte. Daar zie je hoe het water zelf over de wereld stroomt.' },
    { naar: '../landschapszones/index.html', tekst: 'Landschapszones en landdegradatie', waarom: 'Voor havo en vwo: daar zie je welke planten en bodems bij een klimaat horen.' }
  ]
};
