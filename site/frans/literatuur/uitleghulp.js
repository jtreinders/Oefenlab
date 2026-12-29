/* Hulpteksten bij Uitleg van Franse literatuur (LABSTIJL.md §7a, issue #2276). De stap-ID is het vierde veld van elke stap in VERHAAL in gegevens.js. */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/scenebeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;
const boek = (x, y, k = '#c98a5a', m = 1) => G(1, R(-13, -34, 26, 34, {k, rx: 2}) + L(-8, -30, -8, -4, {r: '#fff', d: 1.5}), `translate(${n1(x)} ${n1(y)}) scale(${m})`);

maak('fl-pers', {naam: 'Een monnik schrijft één boek over. Een drukpers maakt er in dezelfde tijd veel.', h: 190,
  scenes: [
    ['Een schrijver kopieert een boek met de hand. Na maanden is er één klaar.', {a: 1, p: 0}],
    ['De drukpers: zet de letters één keer klaar en druk ze steeds opnieuw af.', {p: 0, d: 1}],
    ['In dezelfde tijd komen er tientallen boeken uit. De prijs daalt.', {p: 12}],
    ['Nu kunnen ook kooplui en ambtenaren een boek betalen. En er wordt in het Frans gedrukt.', {k: 1}]
  ], teken: (s, nu) => T(76, 22, 'met de hand') + mens({x: 50, y: 160, k: '#7a5636', arm: [40, 64 + Math.sin(nu.t * 50) * 6]}) + R(64, 128, 54, 8, {k: '#b98a5e'}) + L(112, 136, 112, 160, {d: 5}) + boek(92, 127, '#c98a5a', .7) + boek(140, 160) + L(172, 14, 172, 178, {r: GRIJS})
      + (s.d ? G(s.d, T(262, 22, 'met de pers') + P('M190 160V60H236V160M190 78H236', {d: 6, r: '#7a5636'}) + L(213, 60, 213, 92 + 14 * Math.abs(Math.sin(nu.t * 24)), {d: 6}) + R(196, 92 + 14 * Math.abs(Math.sin(nu.t * 24)), 34, 8, {k: '#9aa1ad'}) + R(194, 124, 38, 10, {k: '#fff'})) : '') + rij(12, i => s.p > i + .4 ? boek(256 + (i % 5) * 21, 92 + Math.floor(i / 5) * 36, ['#c98a5a', '#6d8fb8', '#7fa77d'][i % 3], .72) : '')});
maak('fl-fabel', {naam: 'Een schrijver bekritiseert de koning. Met een leeuw als masker mag het wel.', h: 200,
  scenes: [
    ['‘De koning is oneerlijk!’ Dat hardop zeggen is gevaarlijk.', {k: 1}],
    ['Dus vertelt de schrijver over een leeuw die altijd het grootste stuk pakt.', {k: 0, m: 1}],
    ['Iedereen glimlacht. Het gaat toch over dieren?', {l: 1}],
    ['Wie goed luistert, ziet de koning achter de leeuw. Dat is de kracht van een <b>fabel</b>.', {m: .35, z: 1}]
  ], teken: s => { const m = s.m || 0; return mens({x: 56, y: 192, k: '#7a4d7c', arm: [-10, 70]}) + wolk(116, 46, s.k > .5 ? 'De koning is oneerlijk!' : 'Er was eens een leeuw …', {px: 64, py: 102, k: s.k > .5 ? '#f9d3cf' : '#fff'}) + (s.k > .5 ? kruis(206, 30) : '')
      + mens({x: 280, y: 192, m: 1.5, k: '#3b4fa0', arm: [-14, 14]}) + P('M266 76l4 -18l8 10l4 -14l6 14l8 -10l2 18z', {k: GEEL}) + (m ? G(m, rij(10, i => C(281 + 22 * Math.cos(i * .628), 86 + 22 * Math.sin(i * .628), 8, {k: '#b9702c', d: 1})) + C(281, 86, 19, {k: '#f0b860'}) + C(274, 82, 2.4, {k: INKT, r: false}) + C(288, 82, 2.4, {k: INKT, r: false}) + P('M277 90h8l-4 5zM281 95q-6 6 -10 1M281 95q6 6 10 1')) : '') + (s.l ? T(176, 140, 'haha', {v: s.l}) : '') + (s.z ? kaartje(200, 172, 'leeuw = koning', {v: s.z, k: GEEL}) : ''); }});
maak('fl-slinger', {naam: 'Een slinger tussen hoofd en hart, met de stromingen in volgorde.', h: 200,
  scenes: [
    ['De <b>verlichting</b>: denk na, bewijs het. De slinger hangt bij het hoofd.', {a: 34}],
    ['Alleen verstand voelt koud. De <b>romantiek</b> slingert naar het hart.', {a: -34, r: 1}],
    ['Genoeg gedroomd, zegt het <b>realisme</b>: kijk hoe mensen echt leven.', {a: 26, e: 1}],
    ['Te plat, vindt het <b>symbolisme</b>, en zoekt weer sfeer. Elke stroming reageert op een vorige.', {a: -26, s: 1}]
  ], teken: s => { const x = 180 + Math.sin(-s.a * Math.PI / 180) * 130, y = 14 + Math.cos(s.a * Math.PI / 180) * 130; return L(180, 14, x, y, {d: 3}) + C(x, y, 17, {k: GEEL}) + C(180, 14, 5, {k: INKT}) + T(56, 32, 'verstand', {m: 17, k: BLAUW}) + C(56, 62, 17, {k: '#cfe0f3'}) + T(56, 68, '?', {m: 18, halo: false}) + T(304, 32, 'gevoel', {m: 17, k: FOUT}) + P('M304 56c-10 -12 -24 2 0 18c24 -16 10 -30 0 -18z', {k: '#e0594f'})
      + kaartje(66, 160, 'verlichting', {k: '#cfe0f3', h: 23}) + (s.r ? kaartje(292, 160, 'romantiek', {k: '#f9d3cf', v: s.r, h: 23}) : '') + (s.e ? kaartje(66, 188, 'realisme', {k: '#cfe0f3', v: s.e, h: 22}) : '') + (s.s ? kaartje(292, 188, 'symbolisme', {k: '#f9d3cf', v: s.s, h: 22}) : ''); }});
maak('fl-mist', {naam: 'Dezelfde haven als scherpe foto en als wazig beeld in de mist.', h: 190,
  scenes: [
    ['Een haven. Hoe beschrijf je die?', {v: 0}],
    ['Realisme kijkt als een fotograaf: elke lijn telt. Het touw is versleten, de visser is moe.', {f: 1}],
    ['Symbolisme laat mist over het water komen. Wat het is, telt minder dan wat je voelt.', {v: 1, f: 0}],
    ['Zelfde plek, twee keuzes. De een toont, de ander <b>suggereert</b>.', {b: 1}]
  ], teken: (s, nu) => { const beeld = (x, mist) => `<svg x="${x}" y="24" width="160" height="126" viewBox="0 0 160 126">` + R(0, 0, 160, 126, {k: '#d5e6f2', r: false, rx: 0}) + R(0, 80, 160, 46, {k: '#7fa6c2', r: false, rx: 0}) + P('M40 84H112L100 102H52Z', {k: '#a5562f'}) + L(74, 84, 74, 28, {d: 4}) + P('M78 32L108 74H78Z', {k: '#f7f0df'}) + mens({x: 56, y: 84, m: .55, k: ORANJE}) + P('M112 86Q136 96 160 88', {r: '#6e4a2e', d: 3}) + (mist > .02 ? R(0, 0, 160, 126, {k: '#e9e4f3', r: false, v: mist * .72, rx: 0}) + rij(4, i => P(`M${-20 + (i % 2) * 20} ${30 + i * 26}q30 -12 60 0t60 0t60 0`, {r: '#fff', d: 12, v: mist * .7})) + C(118, 26, 13, {k: '#f7e6a8', r: false, v: mist * .8}) : '') + '</svg>' + R(x, 24, 160, 126, {k: 'none', d: 3});
      return s.b ? beeld(100 - 86 * s.b, 0) + beeld(100 + 86 * s.b, 1) + T(94, 172, 'realisme', {v: s.b}) + T(266, 172, 'symbolisme', {v: s.b}) : beeld(100, s.v) + T(180, 172, nu.fase === 1 ? 'realisme' : nu.fase === 2 ? 'symbolisme' : ''); }});
maak('fl-hoed', {naam: 'Woorden uit een krant vallen in een hoed en komen er in een toevallige volgorde uit.', h: 200,
  scenes: [
    ['Tristan Tzara gaf rond 1920 een recept: knip een krantenbericht in losse woorden.', {t: 0}],
    ['Doe de snippers in een hoed en schud.', {t: 1}],
    ['Pak ze er blind uit en schrijf ze zo op. Klaar is je gedicht.', {t: 2}],
    ['Onzin? Precies. De nette, verstandige wereld had net een oorlog gemaakt.', {o: 1}]
  ], teken: s => { const w = ['de', 'minister', 'opent', 'morgen', 'de brug'], b = [[50, 24], [134, 24], [226, 24], [90, 58], [200, 58]], u = [[190, 24], [150, 58], [46, 24], [250, 58], [116, 24]], k = Math.min(1, s.t), n = Math.max(0, s.t - 1);
      const h = [180, 128]; return P('M138 112H222L230 184H130Z', {k: '#3a4257'}) + w.map((t, i) => { const p = s.t <= 1 ? [b[i][0] + (h[0] - b[i][0]) * k, b[i][1] + (h[1] - b[i][1]) * k] : [h[0] + (u[i][0] - h[0]) * n, h[1] + (u[i][1] - h[1]) * n]; return s.t > .97 && s.t < 1.03 ? '' : kaartje(p[0], p[1], t, {k: '#fffbe8'}); }).join('') + P('M106 112H254', {r: '#3a4257', d: 12}) + P('M136 128H224', {r: '#c8313e', d: 9}) + (s.o ? T(180, 92, 'toeval in plaats van regels', {v: s.o}) : ''); }});
maak('fl-kruispunt', {naam: 'Iemand staat op een kruispunt met lege wegwijzers en kiest zelf.', h: 190,
  scenes: [
    ['Een kruispunt. Je kijkt naar de borden: er staat niets op.', {x: 180, y: 160}],
    ['Niemand vertelt je de goede weg. Dat is vrijheid, en ook een beetje eng.', {v: 1}],
    ['Blijven staan is ook een keuze.', {b: 1, v: 0}],
    ['Je gaat. Wat je doet, maakt wie je bent. En jij bent er verantwoordelijk voor.', {x: 296, y: 92, b: 0, g: 1}]
  ], teken: (s, nu) => { const w = nu.fase === 3 && nu.u < 1 ? Math.sin(nu.u * 16) * 22 : 8; return P('M180 200V120M180 130L40 50M180 130L330 60', {r: '#d9d2c2', d: 34}) + L(180, 124, 180, 20, {d: 5, r: '#7a5636'}) + P('M176 28H112L100 39L112 50H176Z', {k: '#fff'}) + P('M184 54H248L260 65L248 76H184Z', {k: '#fff'}) + (nu.fase < 2 ? T(142, 45, '…', {halo: false}) + T(218, 71, '…', {halo: false}) : '') + mens({x: s.x, y: s.y + 26, k: ORANJE, been: [-w, w]}) + (s.v ? wolk(280, 136, 'Wat moet ik?', {px: 194, py: 118, v: s.v}) : '') + (s.b ? T(270, 150, 'ook een keuze', {v: s.b}) : '') + (s.g ? kaartje(90, 164, 'mijn keuze', {k: GEEL, v: s.g}) : ''); }});
maak('fl-drie-ramen', {naam: 'Drie mensen kijken door drie ramen naar hetzelfde plein en vertellen iets anders.', h: 200,
  scenes: [
    ['Op een plein valt iemand van zijn fiets. Drie buren kijken uit het raam.', {}],
    ['‘Hij reed te hard.’', {a: 1}],
    ['‘Die auto sneed hem af.’', {b: 1}],
    ['‘Hij viel expres.’ Drie verhalen. Wie heeft gelijk? Het postmodernisme laat dat open.', {c: 1}]
  ], teken: s => R(10, 12, 340, 92, {k: '#f0d9b8', rx: 2}) + rij(3, i => R(36 + i * 112, 56, 62, 44, {k: '#eaf2fb'}) + C(67 + i * 112, 80, 10, {k: HUID}) + P(`M${52 + i * 112} 100q15 -18 30 0z`, {k: [BLAUW, ORANJE, '#5c7f52'][i]})) + R(0, 104, 360, 96, {k: '#dcdfe4', r: false, rx: 0})
      + G(1, C(-20, 0, 14, {k: 'none'}) + C(20, 0, 14, {k: 'none'}) + P('M-20 0L-6 -18H12L20 0M-6 -18L2 0H-20', {r: FOUT, d: 3}), 'translate(170 170) rotate(24)') + mens({x: 222, y: 186, m: .8, k: '#7a4d7c', buk: 60, arm: [40, 60], been: [-40, -10]})
      + [['a', 'te hard'], ['b', 'die auto'], ['c', 'expres']].map(([k, t], i) => s[k] ? kaartje(67 + i * 112, 34, t, {v: s[k]}) : '').join('')});

export const HULP = {
  'fl-voordragen': {geen: 'Eén duidelijk verhaal; het verschil met lezen komt bij de drukpers terug.'},
  'fl-mens': {snap: tekst('fl-pers', 'Waarom veranderde een <strong>machine</strong> de literatuur? Een boek overschrijven kostte maanden. Alleen kloosters en rijke mensen hadden er een paar.', 'Met de drukpers werden boeken goedkoper. Er kwamen meer lezers, en die lazen liever Frans dan Latijn. Dat gaf schrijvers een nieuw publiek.')},
  'fl-regels': {snap: tekst('fl-fabel', 'Schrijvers hadden de koning nodig: hij gaf geld en kon hun werk verbieden. Openlijk klagen was dus niet slim.', 'Een fabel is een <strong>masker</strong>. Op papier gaat het over een leeuw of een wolf. De lezer denkt er zelf de machtige mens bij.')},
  'fl-gevoel': {snap: tekst('fl-slinger', 'Je hoeft de stromingen niet als losse woorden te leren. Zie een <strong>slinger</strong> tussen verstand en gevoel.', 'Gaat het lang één kant op, dan willen nieuwe schrijvers juist de andere kant. Vraag bij elke stroming: waar is dit een reactie op? De slinger is wel een versimpeling: stromingen lopen door elkaar.')},
  'fl-werkelijkheid': {snap: tekst('fl-mist', 'Denk aan dezelfde haven op twee manieren. Het realisme maakt een scherpe <strong>foto</strong>: precies, ook als het lelijk is.', 'Het symbolisme schildert <strong>mist</strong>. Het noemt de dingen niet recht voor zijn raap, maar roept met klank en beelden een gevoel op.'), voorkennis: [{naar: '../literaire-begrippen/index.html', tekst: 'Literaire begrippen', waarom: 'Daar leer je wat beeldspraak en klank in een tekst doen.'}] },
  'fl-oorlog': {meer: tekst('fl-hoed', 'Waarom zou een dichter onzin maken? Dada ontstond in 1916, midden in de oorlog. Regels en verstand hadden Europa niet beschermd. Dus gooiden deze kunstenaars de regels weg.', 'Het bekendste recept is van Tristan Tzara: laat het <strong>toeval</strong> je gedicht schrijven. De surrealisten gingen daarna verder met dromen en het onbewuste.')},
  'fl-vrij': {snap: tekst('fl-kruispunt', 'Vrij zijn klinkt fijn. Maar stel je een kruispunt voor zonder tekst op de borden. Je <strong>moet</strong> kiezen en niemand zegt wat goed is.', 'Dat bedoelt het existentialisme. Je kunt je niet verstoppen achter de regels van een ander: jij bent verantwoordelijk voor wat je doet.')},
  'fl-stemmen': {snap: tekst('fl-drie-ramen', 'Drie mensen zien hetzelfde en vertellen iets anders. Vroeger zei een verteller aan het eind wat er <strong>echt</strong> gebeurd was.', 'Een postmoderne roman doet dat vaak niet. Je krijgt losse stemmen en moet zelf nadenken over wie je gelooft.')},
  vervolg: [{naar: '../teksten-door-de-eeuwen/index.html', tekst: 'Franse teksten door de eeuwen', waarom: 'Voor vwo: daar lees je er korte stukken uit.'}]
};
