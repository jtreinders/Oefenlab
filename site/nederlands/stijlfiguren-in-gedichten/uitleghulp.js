/* Hulpteksten bij Uitleg van Stijlfiguren in gedichten (LABSTIJL.md §7a, issue #2276). De stap-ID's staan bij `uid` in dias() in gedichten.js. */
import {huis} from '../leesbeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

const kamer = (x, y, v = 1) => G(v, R(-60, -70, 120, 70, {k: '#eef4fa', rx: 2}) + R(-52, -26, 50, 18, {k: '#9db9d8'}) + P('M10 -8l14 -10l12 8l-8 8zM36 -14l12 6l-6 8zM-2 -2l10 -6l6 6z', {k: '#f2c06b'}) + C(44, -46, 8, {k: '#d9463b'}) + P('M8 -40q12 -10 20 2q-8 12 -20 -2z', {k: '#8dbf98'}), `translate(${x} ${y})`);
const varken = (x, y, v = 1) => G(v, C(0, -20, 20, {k: '#f3b8c4'}) + C(24, -26, 13, {k: '#f3b8c4'}) + C(33, -24, 5, {k: '#e792a4'}) + C(26, -31, 1.8, {k: INKT, r: false}) + L(-10, -3, -10, 6, {d: 5}) + L(10, -3, 10, 6, {d: 5}) + P('M-20 -24q-8 -2 -6 -10'), `translate(${x} ${y})`);
maak('sg-stal', {naam: 'Een rommelige kamer en een varkensstal naast elkaar. Daarna verdwijnt de kamer.', h: 200,
  scenes: [
    ['Het echte ding: een rommelige kamer. Dat heet het <b>object</b>.', {o: 1}],
    ['Het <b>beeld</b>: een varkensstal. Ook een enorme bende.', {b: 1}],
    ['‘Jouw kamer lijkt wel een varkensstal.’ Object én beeld staan er: een <b>vergelijking</b>.', {g: 1}]
  ], teken: s => T(90, 24, 'object') + kamer(90, 116, s.o) + (s.b ? T(270, 24, 'beeld', {v: s.b}) + G(s.b, R(210, 46, 120, 70, {k: '#e8d2ae', rx: 2}) + rij(5, i => L(216 + i * 26, 92, 216 + i * 26, 116, {d: 4, r: '#8a5a3c'}))) + varken(262, 104, s.b) : '')
      + (s.g ? kaartje(66, 150, 'jouw kamer', {k: '#cfe0f3', v: s.g}) + T(160, 156, 'lijkt wel', {v: s.g, m: 14}) + kaartje(272, 150, 'een varkensstal', {k: '#f6d9c8', v: s.g}) + vink(180, 184, s.g) : '')});
maak('sg-weg', {naam: 'Het woord kamer verdwijnt uit de zin. Alleen varkensstal blijft staan.', h: 200,
  scenes: [
    ['Je ouders kijken om de deur. Nu zeggen ze: ‘Ruim die varkensstal op!’', {o: 1}],
    ['Het woord <i>kamer</i> staat er niet meer. Alleen het beeld is over.', {o: 0}],
    ['Toch weet jij wat ze bedoelen. Je denkt de kamer er zelf bij. Dat is een <b>metafoor</b>.', {d: 1}]
  ], teken: s => mens({x: 50, y: 190, k: ORANJE, arm: [-10, 80]}) + wolk(120, 60, ['Ruim die', 'varkensstal op!'], {px: 62, py: 104, k: '#f6d9c8'}) + mens({x: 210, y: 190, m: .9}) + (s.d ? G(s.d, C(226, 112, 4) + C(236, 100, 6)) + kamer(284, 86, s.d) + T(284, 108, 'kamer', {v: s.d}) : kaartje(284, 60, 'kamer', {v: s.o, k: '#cfe0f3'}) + (s.o < .6 ? T(284, 66, '?', {m: 22, v: 1 - s.o}) : ''))});
maak('sg-wind', {naam: 'De wind krijgt een gezicht en een hand en klopt op het raam.', h: 190,
  scenes: [
    ['Het waait. Een tak tikt tegen het raam.', {}],
    ['De dichter schrijft: ‘De wind klopt aan en vraagt of hij erin mag.’', {g: 1}],
    ['Kloppen en vragen: dat doen mensen. De wind krijgt een <b>persoon</b>.', {k: 1}]
  ], teken: (s, nu) => { const g = s.g || 0, tik = Math.sin(nu.t * 70) * 5; return R(0, 0, 360, 190, {k: '#e6eef6', r: false, rx: 0}) + R(0, 166, 360, 24, {k: '#9fc09a', r: false, rx: 0}) + huis(270, 168, {m: 1.8, licht: '#fff4c2'}) + P('M20 80q30 -16 60 0t60 0M10 120q30 -16 60 0t60 0', {r: '#8fa6bf', d: 4}) + (g < .95 ? P(`M170 168V80M170 112L${n1(224 + tik)} 118`, {r: '#7a5636', d: 6, v: 1 - g}) : '')
      + (g ? G(g, C(110, 92, 32, {k: '#cfe0f3'}) + C(118, 84, 3, {k: INKT, r: false}) + C(132, 86, 3, {k: INKT, r: false}) + P('M116 104q8 8 16 0') + P(`M138 108L${n1(200 + tik)} 116`, {r: INKT, d: 9}) + P(`M138 108L${n1(200 + tik)} 116`, {r: '#cfe0f3', d: 6}) + C(206 + tik, 117, 8, {k: '#cfe0f3'})) : '') + (s.k ? kaartje(110, 34, 'net een mens', {k: GEEL, v: s.k}) : ''); }});
maak('sg-trap', {naam: 'Blokken op een rij worden een trap die steeds hoger wordt.', h: 200,
  scenes: [
    ['‘Appels, peren, druiven.’ Een rij dingen. Wissel ze om en er verandert niets: <b>opsomming</b>.', {h: [50, 50, 50], a: 1}],
    ['‘Een druppel, een bui, een wolkbreuk.’ Kijk: elk woord is sterker.', {h: [30, 80, 140], a: 0}],
    ['Wissel je deze om, dan is het effect weg. Dit is een <b>climax</b>.', {c: 1}]
  ], teken: (s, nu) => L(20, 180, 340, 180) + rij(3, i => R(40 + i * 100, 180 - s.h[i], 88, s.h[i], {k: ['#cfe0f3', '#9dc0e6', '#6a9fd6'][nu.fase ? i : 0]}) + (nu.fase ? T(84 + i * 100, 172 - s.h[i], ['druppel', 'bui', 'wolkbreuk'][i], {v: nu.fase === 1 ? nu.u : 1}) : T(84 + i * 100, 122, ['appels', 'peren', 'druiven'][i]))) + (s.c ? pijl(50, 118, 210, 20, {r: ORANJE, d: 4, v: s.c}) : '')});

export const HULP = {
  'sg-beeldspraak': {geen: 'Overzicht; elke soort krijgt hierna een eigen stap.'},
  'sg-vergelijking': { voorkennis: [{ naar: '../spelling/beeldspraak.html?tab=uitleg', tekst: 'Beeldspraak', waarom: 'Daar leer je beeldspraak herkennen in gewone zinnen.' }],snap: tekst('sg-stal', 'Let niet te veel op het woordje <i>als</i>. Tel liever: staan er <strong>twee dingen</strong> die op elkaar lijken? Het echte ding én het beeld?', 'Dan is het een vergelijking. Dat kan ook met <i>is</i>, <i>was</i> of <i>lijkt wel</i>.')},
  'sg-metafoor': {snap: tekst('sg-weg', 'Bij een metafoor laat de dichter het echte ding weg. Jij moet het <strong>zelf raden</strong>.', 'Zeg de zin eens met <i>is als</i> ertussen. Moet je het eerste stuk zelf bedenken, dan was het een metafoor. Stond het er al, dan was het een vergelijking.')},
  'sg-personificatie': {snap: tekst('sg-wind', 'Zoek het <strong>werkwoord</strong> in de regel. Kan alleen een mens dat doen, zoals kloppen, vragen of zingen?', 'Kijk dan wie het doet. Is dat de wind, een boom of de nacht? Dan heeft de dichter er een persoon van gemaakt.')},
  'sg-stijlfiguren': {snap: tekst('sg-trap', 'Een opsomming en een climax zijn allebei een rij. Doe de <strong>wissel-test</strong>: zet de woorden in een andere volgorde.', 'Maakt het niets uit? Dan is het een gewone opsomming. Wordt het zwakker, omdat de rij niet meer oploopt? Dan was het een climax.')},
  'sg-oud': {geen: 'Uitleg bij een knop; proberen is duidelijker dan extra tekst.'},
  vervolg: [{ naar: '../rijm-en-vorm/index.html', tekst: 'Rijm en vorm in gedichten', waarom: 'Je kent nu de beelden. Daar kijk je naar rijm, strofen en ritme.' }]
};
