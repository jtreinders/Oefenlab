/* Hulpteksten bij Uitleg van Industriële revolutie (LABSTIJL.md §7a, issue #2276). De stap-ID's staan in lessons in oefenen.js; lab.js zet de knoppen neer. */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/scenebeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

maak('ir-weerbericht', {naam: 'Links een weersverwachting, rechts een dagboek over het weer van gisteren.', h: 190,
  scenes: [
    ['Een weerapp rekent uit: ‘Morgen 20 graden.’ Dat is een <b>model</b>.', {a: 1}],
    ['Iemand schrijft in een dagboek: ‘Gisteren was het 17 graden en nat.’ Dat is een <b>bron</b>.', {b: 1}],
    ['Het model zegt wat er volgens de regels zou kunnen gebeuren.', {m: 1}],
    ['De bron zegt wat iemand heeft gezien of opgeschreven. Ook die kan zich vergissen.', {m: 0, r: 1}]
  ], teken: s => R(40, 26, 96, 132, {k: '#3a4257', rx: 10}) + R(47, 38, 82, 106, {k: '#cfe5f8', rx: 3}) + C(88, 72, 17, {k: GEEL, r: ORANJE}) + T(88, 122, '20 °C', {m: 20, halo: false}) + T(88, 180, 'model') + (s.b ? G(s.b, P('M212 40Q240 30 268 42Q296 30 324 40V148Q296 138 268 150Q240 138 212 148Z', {k: '#fdf6e3'}) + L(268, 42, 268, 150) + T(240, 78, '17 °C', {m: 14, halo: false}) + T(240, 102, 'nat', {m: 14, halo: false}) + rij(4, i => L(280, 66 + i * 18, 314, 66 + i * 18, {r: GRIJS})) + T(268, 180, 'bron')) : '') + (s.m ? kaartje(88, 14, 'zou kunnen', {k: GEEL, v: s.m, m: 14}) : '') + (s.r ? kaartje(268, 14, 'opgeschreven', {k: GEEL, v: s.r, m: 14}) : '')});
maak('ir-tien', {naam: 'Tien mensen. Eerst wonen er twee in de stad, later vijf.', h: 190,
  scenes: [
    ['Neem 10 mensen uit een land. 8 wonen op het platteland, 2 in de stad.', {n: 2}],
    ['Er komen fabrieken. Drie mensen verhuizen voor het werk.', {n: 5}],
    ['Nu wonen er 5 van de 10 in de stad. Het deel groeide van 20% naar 50%.', {p: 1}],
    ['Dat is <b>urbanisatie</b>. Het gaat om het deel, niet om de grootte van één stad.', {q: 1}]
  ], teken: s => R(0, 20, 170, 140, {k: '#dfeed4', r: false}) + R(190, 20, 170, 140, {k: '#d5dae3', r: false}) + T(85, 14, 'platteland', {m: 14}) + T(275, 14, 'stad', {m: 14}) + P('M204 78V48l18 12V48l18 12V48l18 12v18z', {k: '#b05a3c'}) + R(246, 28, 9, 34, {k: '#b05a3c'}) + rij(10, i => { const in0 = i < 2, u = in0 ? 1 : i < 5 ? Math.max(0, Math.min(1, s.n - i)) : 0, x0 = 22 + (i - 2) % 4 * 40, y0 = i < 6 ? 88 : 148, x1 = 214 + i * 30, y1 = 146; return mens({x: in0 ? x1 : x0 + (x1 - x0) * u, y: in0 ? y1 : y0 + (y1 - y0) * u, m: .75, k: i < 5 ? ORANJE : '#5c7f52'}); }) + (s.p ? T(180, 182, 'in de stad: 5 van de 10 = 50%', {v: s.p}) : T(180, 182, `in de stad: ${Math.round(s.n)} van de 10`))});
maak('ir-loonstrook', {naam: 'Twee stapels munten: het loon stijgt, maar de huur stijgt nog harder.', h: 190,
  scenes: [
    ['Een gezin verdient 10 munten per week. De huur is 3. Er blijven er 7 over.', {l: 10, h: 3}],
    ['Het loon stijgt naar 12 munten. Goed nieuws?', {l: 12, h: 3}],
    ['Maar er zijn te weinig huizen. De huur stijgt naar 6.', {h: 6}],
    ['Er blijven er nog 6 over. Meer <b>loon</b>, maar minder te besteden.', {n: 1}]
  ], teken: s => { const m = (x, i, k, v = 1) => R(x, 142 - i * 10, 56, 9, {k, v, rx: 4, d: 1.4}); const l = s.l, h = s.h, over = l - h; return rij(12, i => m(40, i, GEEL, Math.max(0, Math.min(1, l - i)))) + T(68, 170, 'loon ' + Math.round(l)) + T(118, 110, '−', {m: 24}) + rij(6, i => m(142, i, '#f6b7ae', Math.max(0, Math.min(1, h - i)))) + T(170, 170, 'huur ' + Math.round(h)) + T(222, 110, '=', {m: 24}) + rij(9, i => m(246, i, '#bfe5c8', Math.max(0, Math.min(1, over - i)))) + T(276, 170, 'over ' + Math.round(over), {k: s.n ? FOUT : INKT}) + (s.n ? T(308, 116, '7 → 6', {k: FOUT, v: s.n, m: 14, a: 'start'}) : ''); }});
maak('ir-badmeester', {naam: 'Een bordje niet rennen bij een zwembad, zonder en met badmeester.', h: 190,
  scenes: [
    ['In het zwembad hangt een bordje: niet rennen.', {}],
    ['Er is niemand die oplet. Dus rennen er toch kinderen.', {r: 1}],
    ['Nu loopt er een badmeester rond. Bijna iedereen loopt.', {r: 0, b: 1}],
    ['Het bordje is de <b>wet</b>. De badmeester is het <b>toezicht</b>. Je hebt ze allebei nodig.', {n: 1}]
  ], teken: s => R(0, 150, 360, 40, {k: '#8fbfe0', r: false, rx: 0}) + L(0, 150, 360, 150, {d: 4}) + L(50, 70, 50, 150, {d: 4}) + R(12, 34, 80, 40, {k: '#fff'}) + T(52, 60, s.n > .5 ? 'wet' : 'niet rennen', {m: s.n > .5 ? 17 : 14, halo: false}) + rij(3, i => mens({x: 130 + i * 46 + (s.r || 0) * 14, y: 148, m: .8, k: [ORANJE, '#5c7f52', '#7a4d7c'][i], been: s.r ? [-34 * s.r, 34 * s.r] : [-8, 8], arm: s.r ? [-60 * s.r, 60 * s.r] : [-10, 10]})) + (s.b ? mens({x: 318, y: 148, k: FOUT, v: s.b, arm: [-70, 10]}) + (s.n ? T(306, 62, 'toezicht', {v: s.n}) : '') : '')});
maak('ir-paard', {naam: 'Hetzelfde paard trekt een kar over een weg en een boot door een kanaal.', h: 200,
  scenes: [
    ['Een paard trekt een kar over een hobbelige weg. Een paar kisten is al zwaar.', {}],
    ['Zet hetzelfde paard langs een kanaal. Een boot glijdt makkelijk door het water.', {k: 1}],
    ['Nu gaat er met één paard veel meer mee. Per kist is dat goedkoper.', {n: 1}],
    ['De trein deed het nog beter: hij was sneller en trok veel wagons tegelijk.', {t: 1}]
  ], teken: s => { const paard = (x, y) => G(1, P('M-20 -20Q0 -28 18 -20L30 -38L38 -32L30 -14L18 -6H-18Z', {k: '#a8703f'}) + [-15, -8, 10, 17].map(q => L(q, -8, q, 10, {r: '#a8703f', d: 4})).join('') + L(-20, -18, -27, -4, {d: 3}), `translate(${x} ${y})`), kist = (x, y, v = 1) => R(x, y, 13, 13, {k: '#e0b06c', v, d: 1.5, rx: 1}); return s.t > .5 ? G(s.t, L(0, 150, 360, 150, {d: 5}) + R(276, 96, 60, 38, {k: '#3a6b4c'}) + R(318, 68, 11, 28, {k: INKT}) + R(268, 78, 26, 56, {k: '#3a6b4c'}) + C(290, 140, 9, {k: '#fff'}) + C(322, 140, 9, {k: '#fff'}) + C(332, 50, 8, {k: '#d5dae3', d: 1}) + C(344, 36, 11, {k: '#d5dae3', d: 1}) + rij(3, w => R(8 + w * 86, 116, 78, 20, {k: '#8a5a3c'}) + C(24 + w * 86, 142, 7, {k: '#fff'}) + C(70 + w * 86, 142, 7, {k: '#fff'}) + L(86 + w * 86, 130, 94 + w * 86, 130, {d: 4}) + rij(10, i => kist(12 + w * 86 + (i % 5) * 14, 102 - Math.floor(i / 5) * 14))) + T(180, 182, 'spoor: snel en veel tegelijk')) : L(0, 82, 360, 82, {r: '#b98a5e', d: 6}) + paard(290, 68) + L(262, 58, 196, 62, {d: 2}) + R(130, 54, 66, 12, {k: '#8a5a3c'}) + C(144, 70, 9, {k: '#fff'}) + C(184, 70, 9, {k: '#fff'}) + rij(3, i => kist(140 + i * 15, 40)) + T(58, 60, 'weg') + (s.k ? G(s.k, L(230, 142, 360, 142, {r: '#b98a5e', d: 6}) + R(0, 150, 360, 50, {k: '#8fbfe0', r: false, rx: 0}) + paard(300, 128) + L(272, 118, 214, 140, {d: 2}) + P('M40 140H216L200 166H54Z', {k: '#8a5a3c'}) + rij(20, i => kist(56 + (i % 10) * 14, 126 - Math.floor(i / 10) * 14))) + T(120, 188, 'kanaal', {halo: false, v: s.k}) : ''); }});

export const HULP = {
  'ir-machines': {snap: tekst('ir-weerbericht', 'Bij geschiedenis kom je twee soorten informatie tegen: iets wat is <strong>uitgerekend</strong> en iets wat is <strong>opgeschreven</strong>.', 'Een model volgt regels die iemand heeft bedacht. Verander je de regels, dan verandert de uitkomst. Een bron komt uit de tijd zelf. Vraag daarbij altijd: wie schreef dit, en waarom?')},
  'ir-urbanisatie': { voorkennis: [{ naar: '../../rekenen/procenten.html', tekst: 'Procenten', waarom: 'Daar oefen je met een deel van het geheel.' }],snap: tekst('ir-tien', 'Urbanisatie gaat over het <strong>deel</strong> van de mensen in de stad. Groeien stad en platteland even hard, dan is er geen urbanisatie. Ook al is de stad groter.', 'Het deel verandert pas als mensen verhuizen, of als de stad sneller groeit dan de rest.')},
  'ir-woningnood': {geen: 'Het beeld met poppetjes per huis laat dit direct zien.'},
  'ir-loon': {snap: tekst('ir-loonstrook', 'Kijk niet alleen naar wat er <strong>binnenkomt</strong>. Kijk naar wat er <strong>overblijft</strong> als de vaste lasten betaald zijn.', 'Van dat laatste koop je eten en kleren. Zo kan iemand een hogere loonstrook hebben en toch minder kunnen kopen.')},
  'ir-kinderarbeid': {geen: 'De tekst en de historische foto vertellen het; een vergelijking voegt niets toe.'},
  'ir-wetten': {snap: tekst('ir-badmeester', 'Een wet is eerst alleen <strong>tekst op papier</strong>. Een fabrieksbaas die hem niet volgde, merkte daar niets van zolang er niemand kwam kijken.', 'Daarom daalt de lijn pas goed als er ook inspecteurs zijn. Een regel werkt door de controle erbij.')},
  'ir-transport': { voorkennis: [{ naar: '../handelslab/index.html', tekst: 'Handelsroutes', waarom: 'Daar zie je hoe goederen eerder over zee gingen.' }],snap: tekst('ir-paard', 'Waarom is vervoer zo belangrijk voor een fabriek? Er moet elke dag <strong>veel zwaar spul</strong> naar binnen en weer naar buiten.', 'Is het vervoer duur, dan is het product ook duur. Kan er in één keer meer mee, dan betaal je per kist minder.')},
  'ir-twente': {geen: 'Herhaalt de eerdere stappen voor Nederland; de grafiek vergelijkt beide steden.'},
  vervolg: [
    { naar: '../../techniek/stoomlab/index.html', tekst: 'Stoom en warmte', waarom: 'Daar zie je hoe een stoommachine van binnen werkt.' },
    { naar: '../../aardrijkskunde/de-stad/index.html', tekst: 'De stad', waarom: 'Daar zie je hoe een stad daarna verder groeide.' },
    { naar: '../eerste-wereldoorlog/index.html', tekst: 'Eerste Wereldoorlog', waarom: 'Daar zie je hoe fabrieken ook wapens gingen maken.' }
  ]
};
