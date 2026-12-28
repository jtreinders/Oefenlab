/* Hulpteksten bij Uitleg van Hoe een wet ontstaat (LABSTIJL.md §7a, issue #2276). De stap-ID's staan in STAPPEN in index.html. */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/scenebeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

maak('wg-keuring', {naam: 'Iemand laat een huis keuren. De keurder geeft advies, de koper beslist.', h: 190,
  scenes: [
    ['Je wilt een huis kopen. Een keurder bekijkt het eerst.', {}],
    ['Hij zegt: ‘Het dak lekt.’ Dat is een <b>advies</b>.', {a: 1}],
    ['Jij beslist. Je mag het huis toch kopen, maar je moet wel uitleggen waarom.', {b: 1}]
  ], teken: s => P('M30 90L95 40L160 90Z', {k: '#b05a3c'}) + R(42, 90, 106, 84, {k: '#f0d9b8', rx: 1}) + R(82, 124, 26, 50, {k: '#8a5a3c', rx: 1}) + P('M112 60v10M120 72v10', {r: '#5b8fc0', d: 4}) + mens({x: 210, y: 170, k: '#5c7f52', arm: [-60, 10]}) + mens({x: 306, y: 170, k: ORANJE, arm: [-10, 10]}) + (s.b ? wolk(276, 44, ['Ik repareer het', 'en koop het.'], {px: 304, py: 92, v: s.b}) : s.a ? wolk(214, 44, 'Het dak lekt.', {px: 212, py: 92, v: s.a}) : '') + T(210, 188, 'adviseur', {m: 14}) + T(306, 188, 'beslist zelf', {m: 14, v: s.b || 0})});
maak('wg-taart', {naam: 'In de ene keuken mag je het recept aanpassen. Aan de andere tafel mag je alleen ja of nee zeggen.', h: 200,
  scenes: [
    ['De Tweede Kamer staat in de keuken. Ze mag het recept nog aanpassen.', {}],
    ['‘Minder suiker.’ Zo’n verandering heet een <b>amendement</b>.', {a: 1}],
    ['Dan komt de taart op tafel bij de Eerste Kamer. Die mag er niets meer aan doen.', {x: 1}],
    ['Alleen ja of nee. Wil ze toch iets anders? Dan moet er eerst een nieuw recept langs de keuken.', {j: 1}]
  ], teken: s => { const x = s.x || 0, tx = 128 + 130 * x; return T(90, 22, 'Tweede Kamer') + T(272, 22, 'Eerste Kamer') + L(180, 10, 180, 190, {r: GRIJS}) + R(76, 140, 90, 8, {k: '#b98a5e'}) + L(88, 148, 88, 186, {d: 5}) + L(156, 148, 156, 186, {d: 5}) + R(214, 140, 90, 8, {k: '#b98a5e'}) + L(226, 148, 226, 186, {d: 5}) + L(294, 148, 294, 186, {d: 5}) + mens({x: 44, y: 188, k: BLAUW, arm: [-10, x < .5 ? 80 : 10]}) + mens({x: 334, y: 188, k: '#7a4d7c', arm: [-20, 10]})
      + G(1, R(-26, -24, 52, 24, {k: '#c98a5a'}) + P('M-26 -24q0 -10 26 -10t26 10z', {k: '#fff'}) + (s.a ? C(0, -36, 5, {k: FOUT, v: s.a}) : ''), `translate(${n1(tx)} ${n1(140 - Math.sin(Math.PI * x) * 34)})`) + (s.a ? kaartje(92, 60, 'suiker: minder', {k: GEEL, v: s.a}) : '') + (s.j ? kaartje(244, 66, 'ja', {k: '#bfe5c8', v: s.j}) + kaartje(304, 66, 'nee', {k: '#f6d9c8', v: s.j}) : ''); }});
maak('wg-prikbord', {naam: 'Een nieuwe regel telt pas als hij op het prikbord hangt.', h: 190,
  scenes: [
    ['De sportclub spreekt af: geen glas meer op het veld. Alleen het bestuur weet het.', {}],
    ['Iemand krijgt een boete. ‘Dat kon ik toch niet weten?’ Niet eerlijk.', {b: 1}],
    ['Dus hang je de regel eerst op, met de datum erbij. Nu kan iedereen hem lezen.', {b: 0, p: 1}],
    ['Voor wetten is het <b>Staatsblad</b> dat prikbord.', {s: 1}]
  ], teken: s => R(24, 26, 150, 104, {k: '#d9a86c', d: 4}) + (s.p ? G(s.p, R(52, 42, 94, 70, {k: '#fff'}) + C(99, 44, 4, {k: FOUT}) + T(99, 68, 'geen glas', {m: 14, halo: false}) + T(99, 90, 'vanaf 1 mei', {m: 14, halo: false})) : '') + mens({x: 230, y: 182, k: ORANJE, arm: s.b ? [-40, 40] : [-10, 10]}) + mens({x: 310, y: 182, k: BLAUW, arm: s.b ? [-80, 10] : [-10, 10]}) + (s.b ? wolk(240, 66, 'Wist ik niet!', {px: 232, py: 98, v: s.b}) + R(270, 118, 18, 12, {k: GEEL, v: s.b}) : '') + (s.s ? kaartje(99, 150, 'Staatsblad', {k: GEEL, v: s.s}) : '')});

export const HULP = {
  'idee': {geen: 'Duidelijk begin; de begrippen staan in de lijst.'},
  'ministerie': {geen: 'Benoemt alleen wie de tekst schrijft.'},
  'ministerraad': {geen: 'Eén korte handeling.'},
  'rvs': {snap: tekst('wg-keuring', 'Niet bindend klinkt alsof het advies niet telt. Dat is niet zo. Vergelijk het met een <strong>keurder</strong> die een huis bekijkt.', 'Hij beslist niet, maar iedereen kan zijn rapport lezen. Wie het advies naast zich neerlegt, moet goed uitleggen waarom. Dat doet de minister in het nader rapport.')},
  'indienen': {geen: 'Benoemt alleen welke stukken meegaan.'},
  'tk': {geen: 'Het amendement komt in de hulp bij de Eerste Kamer terug, naast het verschil tussen de twee Kamers.'},
  'ek': {snap: tekst('wg-taart', 'De Tweede Kamer staat in de <strong>keuken</strong>: ze mag het recept nog veranderen. De Eerste Kamer krijgt de taart op tafel: eten of terugsturen.', 'Wil de Eerste Kamer toch een ander ingrediënt, dan maakt de minister een novelle. Die moet eerst weer langs de keuken.')},
  'teken': {geen: 'Eén korte handeling met één begrip.'},
  'staatsblad': {snap: tekst('wg-prikbord', 'Waarom is een wet niet meteen klaar na de handtekening? Omdat je je alleen aan een regel kunt houden die je <strong>kunt kennen</strong>.', 'Daarom wordt elke wet eerst voor iedereen bekendgemaakt, met de dag waarop hij ingaat.')},
  vervolg: [{naar: '../bestuurslagen/index.html', tekst: 'Bestuurslagen', waarom: 'Je weet nu hoe het Rijk wetten maakt. Daar zie je wie de andere regels maakt.'}, {naar: '../rijksbegroting/index.html', tekst: 'De Rijksbegroting', waarom: 'Ook de begroting is een wet. Daar kies je zelf waar het geld heen gaat.'}]
};
