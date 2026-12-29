/* Hulpteksten bij Uitleg van Verhalen lezen (LABSTIJL.md §7a, issue #2276). De stap-ID's staan bij `uid` in dias() in verhalen.js. */
import {vel, huis} from '../leesbeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

maak('vl-opzoeken', {naam: 'Je zoekt twee personen op: de een bestaat, de ander alleen in het boek.', h: 190,
  scenes: [
    ['Twee boeken over een meisje op een fiets. Allebei lijken ze echt.', {}],
    ['Boek 1 gaat over een wielrenster die bestaat. Je kunt haar opzoeken: <b>non-fictie</b>.', {a: 1}],
    ['Boek 2 gaat over Noor. Je kunt overal zoeken: ze bestaat alleen in het boek.', {b: 1}],
    ['Het had echt kunnen gebeuren. Toch is het verzonnen: <b>fictie</b>.', {c: 1}]
  ], teken: s => rij(2, i => { const x = 20 + i * 180; return vel(x, 30, 90, 120, {regels: 6, k: ['#eaf2fb', '#fdf0e4'][i]}) + T(x + 45, 22, `boek ${i + 1}`) + mens({x: x + 128, y: 150, k: [BLAUW, ORANJE][i], v: i && s.b ? 1 - .7 * s.b : 1}); })
      + (s.a ? C(148, 84, 26, {k: 'none', d: 4, v: s.a}) + L(166, 104, 178, 118, {d: 6, v: s.a}) + vink(148, 44, s.a) : '') + (s.b ? C(328, 84, 26, {k: 'none', d: 4, v: s.b, s: 1}) + T(328, 48, '?', {m: 22, v: s.b}) : '')
      + (s.a ? kaartje(90, 174, 'non-fictie', {v: s.a, k: '#cfe0f3'}) : '') + (s.c ? kaartje(270, 174, 'fictie', {v: s.c, k: '#f6d9c8'}) : '')});
maak('vl-camera', {naam: 'Een camera blijft bij één persoon. De ander loopt uit beeld.', h: 190,
  scenes: [
    ['Zie een verhaal als een film. Twee mensen lopen samen.', {a: 90, b: 140}],
    ['Nu gaat de een links af en de ander rechtdoor. Bij wie blijft de camera?', {a: 170, b: 60}],
    ['De camera volgt de persoon in het blauw: de <b>hoofdpersoon</b>. De ander is een <b>bijfiguur</b>.', {a: 270, b: -30, g: 1}]
  ], teken: (s, nu) => { const w = nu.u < 1 && nu.fase ? Math.sin(nu.u * 18) * 22 : 9; return R(0, 160, 360, 30, {k: '#dfe6d3', r: false, rx: 0}) + mens({x: s.b, y: 164, k: ORANJE, been: [-w, w]}) + mens({x: s.a, y: 164, been: [-w, w]})
      + P(`M${n1(s.a - 46)} 66v-16h16M${n1(s.a + 30)} 50h16v16M${n1(s.a + 46)} 156v16h-16M${n1(s.a - 30)} 172h-16v-16`, {r: FOUT, d: 4}) + C(s.a + 36, 62, 4, {k: FOUT, r: false}) + T(s.a, 36, 'camera') + (s.g ? T(s.a - 60, 112, 'hoofdpersoon', {a: 'end', v: s.g}) : ''); }});
maak('vl-aanhaling', {naam: 'Een zin uit een verhaal waarin alles tussen aanhalingstekens verdwijnt.', h: 170,
  scenes: [
    ['Hier staat het woord <i>ik</i>. Is dit een ik-verteller?', {}],
    ['Wat tussen aanhalingstekens staat, zegt Mila. Dat is niet de verteller.', {m: 1}],
    ['Haal dat stuk weg. Wat blijft er over?', {w: 1}],
    ['<i>Mila</i> en <i>ze</i>. De verteller praat over haar: een <b>hij/zij-verteller</b>.', {g: 1}]
  ], teken: s => R(20, 20, 320, 130, {k: '#fffbe8'}) + (s.m ? R(30, 40, 158, 34, {k: GEEL, r: false, v: s.m * (1 - (s.w || 0))}) : '') + T(36, 63, '‘Ik heb honger’,', {a: 'start', m: 19, halo: false, v: 1 - .88 * (s.w || 0)}) + (s.g ? R(146, 88, 32, 32, {k: '#bfe5c8', r: false, v: s.g}) + R(72, 88, 48, 32, {k: '#bfe5c8', r: false, v: s.g}) : '')
      + T(36, 110, 'zei', {a: 'start', m: 19, halo: false}) + T(96, 110, 'Mila', {m: 19, halo: false}) + T(134, 110, 'en', {m: 19, halo: false}) + T(162, 110, 'ze', {m: 19, halo: false}) + T(182, 110, 'at door.', {a: 'start', m: 19, halo: false})});
maak('vl-weer', {naam: 'Hetzelfde huis, eerst in de zon en daarna in een donkere storm.', h: 190,
  scenes: [
    ['Een huis bij een bos. Dat is de plaats: een deel van de <b>setting</b>.', {n: 0, z: .3}],
    ['De zon schijnt, een vogel fluit. Je voelt je er meteen welkom.', {z: 1}],
    ['Zelfde huis, nu bij nacht. Een luik klappert, de wind huilt. Je krijgt kippenvel.', {n: 1, z: 0}],
    ['Het huis bleef hetzelfde. De woorden eromheen maken de <b>sfeer</b>.', {}]
  ], teken: s => R(0, 0, 360, 190, {k: '#dceefa', r: false, rx: 0}) + R(0, 0, 360, 190, {k: '#27324a', r: false, rx: 0, v: s.n}) + C(300, 40, 20, {k: GEEL, r: false, v: s.z}) + (s.n ? P('M296 24a18 18 0 1 0 14 30a22 22 0 0 1 -14 -30z', {k: '#f1ecd2', r: false, v: s.n}) : '')
      + R(0, 160, 360, 30, {k: '#9fc09a', r: false, rx: 0}) + R(0, 160, 360, 30, {k: '#26382f', r: false, rx: 0, v: s.n}) + rij(3, i => P(`M${40 + i * 34} 162v-20`, {r: '#7a5636', d: 6}) + P(`M${20 + i * 34} 146L${40 + i * 34 + s.n * 6} 84L${60 + i * 34} 146Z`, {k: s.n > .5 ? '#1f4433' : '#5d9a66'})) + huis(210, 164, {m: 1.25, licht: s.n > .5 ? '#3a3f52' : '#fff4c2'})
      + (s.z > .4 ? kaartje(290, 90, 'zonnig', {v: s.z}) : '') + (s.n ? P('M10 60q30 -14 60 0t60 0M250 100q24 -12 48 0t48 0', {r: '#c9d3e0', d: 3, v: s.n}) + kaartje(296, 124, 'guur', {v: s.n}) : '')});
maak('vl-tijdlijn', {naam: 'Een verhaal loopt over een tijdlijn, springt terug en springt vooruit.', h: 180,
  scenes: [
    ['Het verhaal loopt gewoon vooruit: maandag, dinsdag.', {x: 190}],
    ['Sprong terug: ‘Als kleuter was ze al bang voor water.’ Dat is een <b>flashback</b>.', {x: 60, b: 1}],
    ['Het verhaal is weer in het nu.', {x: 190}],
    ['Sprong vooruit: ‘Tien jaar later zou ze erom lachen.’ Dat is een <b>flashforward</b>.', {x: 310, f: 1}]
  ].map(([z, s], i) => [z, i ? s : {x: 190}]), teken: (s, nu) => { const spring = nu.u < 1 && nu.fase ? Math.sin(Math.PI * nu.u) * 46 : 0; return pijl(16, 140, 346, 140, {d: 4}) + [[60, 'vroeger'], [190, 'nu'], [310, 'later']].map(([x, t]) => L(x, 132, x, 148, {d: 3}) + T(x, 170, t)).join('')
      + (s.b ? P('M190 118Q125 30 66 112', {r: BLAUW, s: 1, d: 3, v: s.b}) + T(110, 48, 'terug', {k: BLAUW, v: s.b}) : '') + (s.f ? P('M190 118Q250 30 304 112', {r: ORANJE, s: 1, d: 3, v: s.f}) + T(262, 48, 'vooruit', {k: ORANJE, v: s.f}) : '') + mens({x: s.x, y: 138 - spring, m: .62}); }});
maak('vl-kaartjes', {naam: 'Vier gebeurtenissen in twee volgordes.', h: 190,
  scenes: [
    ['Dit gebeurt er, van eerst naar laatst: 1, 2, 3, 4.', {p: [50, 137, 223, 310]}],
    ['Vertelt de schrijver het zo, dan is het verhaal <b>chronologisch</b>.', {g: 1}],
    ['Een andere schrijver begint bij het einde: 4 staat vooraan.', {p: [137, 223, 310, 50], g: 0}],
    ['Er gebeurt precies hetzelfde. Alleen de volgorde van vertellen is anders.', {n: 1}]
  ], teken: s => ['wekker', 'trein weg', 'rennen', 'te laat'].map((t, i) => { const x = s.p[i], y = 80 - (i === 3 ? Math.sin(Math.PI * Math.max(0, Math.min(1, (310 - x) / 260))) * 40 : 0); return R(x - 38, y - 34, 76, 72, {k: ['#cfe0f3', '#fdf0c4', '#d9ecd9', '#f6d9c8'][i]}) + T(x, y - 8, i + 1, {m: 20, halo: false}) + T(x, y + 22, t, {m: 14, halo: false}); }).join('')
      + pijl(20, 150, 340, 150, {d: 3}) + T(180, 176, 'zo lees je het') + (s.g ? vink(180, 24, s.g) : '')});
maak('vl-sporen', {naam: 'Twee verhaallijnen als twee gekleurde lijnen die bij elkaar komen.', h: 180,
  scenes: [
    ['Verhaallijn 1: Ali zoekt zijn hond in het park.', {a: .45, b: 0}],
    ['<i>Ondertussen</i>, ergens anders: Eva vindt een hond. Dat is verhaallijn 2.', {b: .45}],
    ['Terug naar Ali. Hij hangt briefjes op. Jij weet al meer dan hij.', {a: .72}],
    ['Eva ziet een briefje. De twee lijnen komen samen.', {a: 1, b: 1}]
  ], teken: s => { const pad = (t, y0) => { const x = 40 + 260 * t, u = Math.max(0, (t - .6) / .4); return [x, y0 + (90 - y0) * u * u * (3 - 2 * u)]; }; const lijn = (y0, tot) => 'M' + rij(41, i => { const [x, y] = pad(i / 40 * tot, y0); return `${i ? 'L' : ''}${n1(x)} ${n1(y)}`; });
      return P(lijn(44, 1), {r: GRIJS, d: 4}) + P(lijn(136, 1), {r: GRIJS, d: 4}) + P(lijn(44, s.a), {r: BLAUW, d: 6}) + P(lijn(136, Math.max(.001, s.b)), {r: ORANJE, d: 6}) + C(...pad(s.a, 44), 9, {k: BLAUW}) + (s.b > .02 ? C(...pad(s.b, 136), 9, {k: ORANJE}) + T(60, 164, 'Eva', {k: ORANJE}) : '') + T(60, 28, 'Ali', {k: BLAUW}) + (s.a > .95 ? kaartje(306, 124, 'samen', {k: GEEL}) : ''); }});
maak('vl-afgrond', {naam: 'Een wandelaar, een waarschuwingsbord en een afgrond.', h: 190,
  scenes: [
    ['Iemand wandelt. Verderop is een ravijn, maar dat weet jij nog niet.', {x: 40, r: 0}],
    ['‘Had ze maar een ander pad gekozen.’ Een bord vooraf: een <b>vooruitwijzing</b>.', {x: 100, b: 1}],
    ['Je leest verder. Je weet dat er iets komt, maar niet wat.', {x: 180}],
    ['Haar voet glijdt weg … einde hoofdstuk. Dat is een <b>cliffhanger</b>.', {x: 226, r: 1, e: 1}]
  ], teken: (s, nu) => { const w = nu.u < 1 && nu.fase ? Math.sin(nu.u * 14) * 20 : 8; return P('M0 150H232L240 190H0Z', {k: '#b9a27e'}) + P('M322 150H360V190H316Z', {k: '#b9a27e'}) + (s.r < 1 ? R(230, 40, 130, 150, {k: '#dfe5ec', r: false, v: 1 - s.r, rx: 0}) + T(296, 110, 'mist', {v: 1 - s.r}) : '')
      + (s.b ? L(130, 150, 130, 108, {d: 4, v: s.b}) + P('M130 74L154 112H106Z', {k: GEEL, v: s.b}) + T(130, 106, '!', {m: 20, halo: false, v: s.b}) : '') + mens({x: s.x, y: 150, k: ORANJE, been: s.e > .5 ? [-10, 50] : [-w, w], arm: s.e > .5 ? [-100, 120] : [-w, w], buk: (s.e || 0) * 10}) + (s.e ? kaartje(270, 40, 'einde hoofdstuk 3', {v: s.e}) : ''); }});

export const HULP = {
  'vl-fictie': { voorkennis: [{ naar: '../lezen/index.html', tekst: 'Teksten lezen', waarom: 'Daar leer je hoe je een tekst stap voor stap leest.' }],snap: tekst('vl-opzoeken', 'Fictie betekent niet dat iets onmogelijk is. Het betekent dat iemand het heeft <strong>verzonnen</strong>. Er hoeft geen draak in te zitten.', 'Vraag je af: kan ik deze persoon opzoeken en bestaat hij buiten het boek? Zo nee, dan is het fictie.')},
  'vl-personages': {snap: tekst('vl-camera', 'De hoofdpersoon is niet altijd de liefste of de sterkste. Denk aan een film: bij wie blijft de <strong>camera</strong> als mensen uit elkaar gaan?', 'Die persoon volg je. Van hem of haar weet je ook wat die denkt en voelt.')},
  'vl-genres': {geen: 'Overzicht om op te zoeken; de kenmerken staan in de tabel.'},
  'vl-ik': {snap: tekst('vl-aanhaling', 'Het woord <i>ik</i> bewijst nog niets. Een personage kan het ook zeggen. Zet je vinger op alles <strong>tussen aanhalingstekens</strong> en lees de rest.', 'Staat er dan nog steeds <i>ik</i>, <i>mij</i> of <i>mijn</i>? Dan is het een ik-verteller.')},
  'vl-hijzij': {geen: 'De test met de aanhalingstekens staat bij de vorige stap.'},
  'vl-setting': {snap: tekst('vl-weer', 'De setting kun je op een kaart en een kalender aanwijzen: waar en wanneer. De sfeer niet, want die <strong>voel</strong> je.', 'Een schrijver kan van hetzelfde huis een fijne of een enge plek maken. Zoek dus de woorden die jou een gevoel geven.')},
  'vl-flashback': {snap: tekst('vl-tijdlijn', 'Zet je vinger op het <strong>nu</strong> van het verhaal. Springt de tekst naar iets wat al gebeurd is, dan ga je op de tijdlijn terug: flashback.', 'Springt hij naar iets wat nog moet komen, dan ga je vooruit: flashforward. Woorden als <i>vroeger</i> en <i>later</i> helpen.')},
  'vl-chronologisch': {snap: tekst('vl-kaartjes', 'Er zijn twee volgordes: hoe het <strong>gebeurde</strong> en hoe het <strong>verteld</strong> wordt. Zet de gebeurtenissen in gedachten op genummerde kaartjes.', 'Lees je ze als 1, 2, 3, 4? Dan is het chronologisch. Begint het met 4, dan niet.')},
  'vl-lijnen': {snap: tekst('vl-sporen', 'Een verhaallijn is als een gekleurde draad. Bij elke draad hoort een <strong>eigen personage</strong> met een eigen probleem.', 'Springt het verhaal naar iemand anders op een andere plek, dan pakt de schrijver een andere draad op. Vaak komen de draden aan het eind samen.')},
  'vl-spanning': {snap: tekst('vl-afgrond', 'Een vooruitwijzing en een cliffhanger lijken op elkaar: bij allebei wil je doorlezen. Kijk <strong>waar</strong> ze staan.', 'Een vooruitwijzing komt vooraf, als een bord langs de weg. Een cliffhanger is het moment zelf: de schrijver stopt precies als het misgaat.')},
  'vl-dystopie': {geen: 'Eén begrip met een duidelijk voorbeeld ernaast.'},
  vervolg: [{ naar: '../stijlfiguren-in-gedichten/index.html', tekst: 'Stijlfiguren in gedichten', waarom: 'Schrijvers maken sfeer met beelden. Daar leer je die beelden herkennen.' }]
};
