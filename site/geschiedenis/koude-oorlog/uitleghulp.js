/* Hulpteksten bij Uitleg van Koude Oorlog (LABSTIJL.md §7a). De stap-ID's staan in lessons in oefenen.js; lab.js zet de knoppen neer. */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/scenebeeld.js';
const {INKT, BLAUW, ORANJE, GEEL, GRIJS, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

maak('ko-tegenstander', {naam: 'Twee mensen duwen samen een steen weg. Daarna willen ze elk een andere kant op.', h: 190,
  scenes: [
    ['Er ligt een grote steen op de weg. Twee mensen willen er allebei langs.', {x: 0}],
    ['Samen duwen ze de steen weg. Daarvoor hoeven ze geen vrienden te zijn.', {x: 1, d: 1}],
    ['De steen is weg. Nu wil de een naar links en de ander naar rechts.', {d: 0, w: 1}],
    ['Zo ging het ook na 1945. De steen was Duitsland onder Hitler.', {n: 1}]
  ], teken: s => { const a = 12 + 72 * (s.d || 0); return L(16, 172, 344, 172, {r: GRIJS, d: 4}) + mens({x: 96 + 60 * s.x, y: 170, k: BLAUW, arm: [a - 14, a]}) + mens({x: 146 + 60 * s.x, y: 170, k: ORANJE, arm: [a - 14, a]}) + C(216 + 90 * s.x, 143, 27, {k: '#b7bfc9'}) + (s.w ? pijl(138, 58, 78, 58, {r: BLAUW, d: 5, v: s.w}) + pijl(224, 58, 284, 58, {r: ORANJE, d: 5, v: s.w}) : '') + (s.n ? T(104, 36, 'Amerika', {k: BLAUW, v: s.n}) + T(262, 36, 'Sovjet-Unie', {k: ORANJE, v: s.n}) : ''); }});

const LANDJES = [[70, 60], [292, 60], [60, 150], [300, 150]];
maak('ko-satelliet', {naam: 'Een grote planeet met vier kleine satellieten eromheen.', h: 200,
  scenes: [
    ['Een satelliet draait om iets wat veel groter is.', {}],
    ['De grote trekt aan de kleine. Zo blijft de kleine in de buurt.', {a: 1}],
    ['De Sovjet-Unie was de grote. Polen en Hongarije waren satellieten.', {n: 1}],
    ['Een land had wel een eigen vlag en regering. Maar het grote land besliste: een <b>satellietstaat</b>.', {b: 1}]
  ], teken: s => { const k = 1 - .12 * (s.a || 0); return LANDJES.map(([x, y], i) => { const X = 180 + (x - 180) * k, Y = 105 + (y - 105) * k; return (s.a ? L(180, 105, X, Y, {r: ORANJE, d: 3, s: 1, v: s.a}) : '') + C(X, Y, 20, {k: '#fad9b8'}) + (s.n ? T(X, Y + (Y < 105 ? -26 : 38), ['Polen', 'DDR', 'Hongarije', 'Bulgarije'][i], {v: s.n}) : ''); }).join('') + C(180, 105, 44, {k: ORANJE, d: 3}) + (s.n ? T(180, 110, 'Moskou', {k: '#fff', halo: false, v: s.n}) : '') + (s.b ? kaartje(180, 24, 'Moskou beslist', {k: GEEL, v: s.b}) : ''); }});

maak('ko-samen', {naam: 'Drie mensen beloven elkaar te helpen. Een ander durft daarna niet meer aan te vallen.', h: 190,
  scenes: [
    ['Iemand staat alleen. Een ander wil ruzie.', {x: 300}],
    ['Hij krijgt hulp van twee vrienden. Zij beloven: wie aan hem komt, komt aan ons.', {v: 1}],
    ['De ander telt: nu zijn het er drie. Hij bedenkt zich.', {x: 326, w: 1}],
    ['Zo werkte de <b>NAVO</b>. De belofte alleen hield een aanval al tegen.', {w: 0, n: 1}]
  ], teken: s => L(20, 172, 344, 172, {r: GRIJS, d: 4}) + (s.v ? mens({x: 66, y: 170, k: BLAUW, v: s.v, arm: [-12, 80]}) + mens({x: 150, y: 170, k: BLAUW, v: s.v, arm: [-80, 12]}) : '') + mens({x: 108, y: 170, k: BLAUW}) + mens({x: s.x, y: 170, k: ORANJE}) + (s.w ? wolk(272, 46, 'Dat zijn er drie …', {px: 318, py: 84, v: s.w}) : '') + (s.n ? kaartje(108, 60, 'samen sterk', {k: GEEL, v: s.n}) : '')});

maak('ko-eiland', {naam: 'Een huis op een eiland met één brug. De brug gaat dicht en een vliegtuig brengt eten.', h: 200,
  scenes: [
    ['Denk aan een huis op een eiland. Er is één brug.', {}],
    ['Eten komt over de brug. Maar de brug is van een ander.', {e: 1}],
    ['Die ander sluit de brug. Nu komt er niets meer binnen.', {e: 0, d: 1}],
    ['Alleen door de lucht kan het nog. West-Berlijn was zo’n eiland, met land eromheen in plaats van water.', {l: 1}]
  ], teken: s => R(0, 120, 360, 80, {k: '#fad9b8', r: false, rx: 0}) + R(0, 120, 66, 80, {k: '#cfe0f3', r: false, rx: 0}) + T(33, 190, 'west', {halo: false}) + P('M196 150Q270 112 344 150Q344 182 270 184Q196 182 196 150Z', {k: '#cfe0f3'}) + R(66, 146, 136, 16, {k: '#c9b48e'}) + R(250, 104, 44, 40) + P('M244 104L272 80L300 104Z', {k: BLAUW}) + T(270, 176, 'West-Berlijn', {halo: false}) + (s.e ? R(120, 126, 34, 20, {k: GEEL, v: s.e}) + T(137, 118, 'eten', {v: s.e}) : '') + (s.d ? kruis(134, 154, s.d, 1.4) : '') + (s.l ? G(s.l, P('M170 48l34 -6l14 -18h8l-6 20l22 2q8 4 0 8l-72 6z', {k: '#fff'}) + pijl(230, 60, 262, 76, {r: INKT}) + T(120, 44, 'eten en kolen')) : '')});

maak('ko-boot', {naam: 'Twee mensen in een klein bootje. Als één gaat duwen, slaan ze allebei om.', h: 200,
  scenes: [
    ['Twee mensen hebben ruzie. Ze zitten in hetzelfde bootje.', {h: 0}],
    ['De een wil de ander uit de boot duwen.', {h: 9, a: 1}],
    ['Maar dan slaat de boot om. Hij ligt zelf ook in het water.', {h: 24, a: 0, o: 1}],
    ['Allebei weten ze dat. Dus duwt niemand. Dat heet <b>afschrikking</b>.', {h: 0, o: 0, n: 1}]
  ], teken: s => R(0, 138, 360, 62, {k: '#cfe6f0', r: false, rx: 0}) + `<g transform="rotate(${n1(s.h)} 180 142)">` + mens({x: 138, y: 136, m: .9, k: BLAUW, arm: [-12, s.a ? 12 + 70 * s.a : 12]}) + mens({x: 222, y: 136, m: .9, k: ORANJE}) + P('M90 124H270Q256 166 220 166H140Q104 166 90 124Z', {k: '#b98a5e'}) + '</g>' + (s.o ? T(180, 30, 'allebei nat', {m: 18, v: s.o}) : '') + (s.n ? kaartje(180, 28, 'niemand begint', {k: GEEL, v: s.n}) : '')});

maak('ko-brug', {naam: 'Twee auto’s staan neus aan neus op een smalle brug. Ze rijden allebei achteruit.', h: 170,
  scenes: [
    ['Twee auto’s staan neus aan neus op een smalle brug. Niemand kan verder.', {x: 0}],
    ['Roept de een: “Jij moet weg!”, dan gebeurt er niets. Niemand wil verliezen.', {w: 1}],
    ['Daarom gaan ze allebei een stuk achteruit.', {w: 0, x: 1}],
    ['Zo ging het in 1962 ook: raketten weg van Cuba, en later raketten weg uit Turkije.', {n: 1}]
  ], teken: s => { const auto = (x, k) => R(x - 30, 86, 60, 24, {k, rx: 8}) + P(`M${n1(x - 18)} 86l8 -16h20l8 16Z`, {k: '#fff'}) + C(x - 17, 111, 8, {k: INKT}) + C(x + 17, 111, 8, {k: INKT}); const d = 62 * s.x; return R(0, 119, 360, 12, {k: '#c9b48e', rx: 0}) + L(110, 131, 110, 168, {d: 6}) + L(250, 131, 250, 168, {d: 6}) + auto(146 - d, BLAUW) + auto(214 + d, ORANJE) + (s.w ? wolk(92, 30, 'Jij moet weg!', {px: 140, py: 66, v: s.w}) + wolk(268, 30, 'Nee, jij!', {px: 218, py: 66, v: s.w}) : '') + (s.n ? kaartje(84, 44, 'weg uit Turkije', {v: s.n, r: BLAUW}) + kaartje(276, 44, 'weg van Cuba', {v: s.n, r: ORANJE}) : ''); }});

maak('ko-stopknop', {naam: 'Een klas stemt over een uitje. Eén leerling heeft een stopknop.', h: 200,
  scenes: [
    ['Een klas kiest een uitje. Bijna iedereen steekt zijn hand op.', {h: 1}],
    ['Normaal gaat het dan door: de meeste stemmen gelden.', {v: 1}],
    ['Maar één leerling heeft een stopknop. Hij drukt erop.', {v: 0, d: 1}],
    ['Het uitje gaat niet door, ook al wil bijna iedereen. Zo werkt een <b>veto</b>.', {n: 1}]
  ], teken: s => rij(5, i => mens({x: 44 + i * 54, y: 176, k: BLAUW, arm: [-12, 12 + 150 * (s.h || 0)]})) + mens({x: 318, y: 176, k: ORANJE, arm: [-12 - 58 * (s.d || 0), 12]}) + R(276, 160, 22, 18, {k: GRIJS}) + C(287, 158 + 3 * (s.d || 0), 9, {k: ORANJE}) + (s.v ? kaartje(150, 28, 'gaat door', {v: s.v}) + vink(212, 28, s.v) : '') + (s.n ? kaartje(170, 28, 'veto: gaat niet door', {k: GEEL, v: s.n}) : '')});

maak('ko-steen', {naam: 'Een hand houdt een rij stenen overeind. Als de hand weggaat, vallen ze één voor één om.', h: 190,
  scenes: [
    ['Een rij stenen staat scheef. Een muurtje houdt ze tegen.', {}],
    ['Dat muurtje was het leger van de Sovjet-Unie. In 1956 greep het nog in.', {n: 1}],
    ['Gorbatsjov haalt de steun weg: geen tanks meer.', {m: 1, n: 0}],
    ['Dan valt de eerste steen, en daarna de volgende. In 1989 verloor de ene na de andere regering haar macht.', {v: 1}]
  ], teken: s => { const namen = ['Bulgarije', 'DDR', 'Hongarije', 'Polen']; return L(16, 150, 344, 150, {d: 4}) + (s.m > .97 ? '' : G(1 - (s.m || 0), R(282, 70, 26, 80, {k: ORANJE}))) + (s.n ? kaartje(262, 40, 'leger Sovjet-Unie', {v: s.n, r: ORANJE}) : '') + namen.map((naam, i) => { const x = 48 + i * 56, u = Math.max(0, Math.min(1, (s.v || 0) * 4 - (3 - i))); return `<g transform="rotate(${n1(8 + 62 * u)} ${x + 14} 150)">` + R(x, 78, 14, 72, {k: '#fad9b8'}) + '</g>' + T(x + 4, i % 2 ? 184 : 168, naam, {m: 14}); }).join(''); }});

export const HULP = {
  'ko-winnaars': {voorkennis: [{naar: '../tijdreislab/index.html', tekst: 'Grenzen door de tijd', waarom: 'Daar zie je hoe Europa er vóór en in de oorlog uitzag.'}], snap: tekst('ko-tegenstander', 'Hoe kunnen landen eerst samen vechten en daarna tegenstanders zijn? Ze waren <strong>geen vrienden</strong>. Ze hadden dezelfde vijand.', 'Toen die vijand verslagen was, viel de reden om samen te werken weg. Toen zag je pas goed hoe verschillend ze waren.')},
  'ko-ideeen': {geen: 'Het beeld zet de twee ideeën al naast elkaar.'},
  'ko-gordijn': {snap: tekst('ko-satelliet', 'Het woord <strong>satellietstaat</strong> komt uit de ruimte. Een satelliet blijft altijd in de buurt van iets groters.', 'Zo was het ook met landen als Polen en Hongarije. Ze leken zelfstandig, maar Moskou had de macht.')},
  'ko-marshall': {geen: 'De twee redenen staan in de tekst; een vergelijking voegt niets toe.'},
  'ko-bondgenootschappen': {snap: tekst('ko-samen', 'Waarom zou je beloven om te vechten voor een ander land? Omdat die belofte een oorlog juist kan <strong>voorkomen</strong>.', 'Een vijand kijkt niet naar één land, maar naar alle leden samen.')},
  'ko-zones': {snap: tekst('ko-eiland', 'Vergeet even de namen van de zones. Zie West-Berlijn als een <strong>eiland</strong>.', 'Rond het eiland ligt gebied van een ander. Wie de weg afsluit, sluit de hele stad af. Alleen de lucht blijft open.')},
  'ko-blokkade': {geen: 'De hulp bij de vorige stap en het bewegende beeld leggen dit uit.'},
  'ko-tweeduitslanden': {geen: 'De kaart laat het zien.'},
  'ko-muur': {geen: 'Een vergelijking zou de Muur en de vluchtelingen kleiner maken dan het was.'},
  'ko-leven': {geen: 'Bij doden bij de Muur past geen vergelijking.'},
  'ko-afschrikking': {snap: tekst('ko-boot', 'Het klinkt vreemd: wapens maken om ze <strong>niet</strong> te gebruiken.', 'Het ging om wat de ander zou doen. Wie begint, krijgt een aanval terug. Dan verliest iedereen.')},
  'ko-cuba-raketten': {geen: 'Het bereik is op de kaart te zien.'},
  'ko-cuba-blokkade': {meer: '<p>Op 27 oktober ging het bijna mis onder water. Amerikaanse schepen dwongen een onderzeeër van de Sovjet-Unie om boven te komen. Aan boord was een torpedo met een kernlading.</p><p>De kapitein dacht volgens een ooggetuige dat de oorlog begonnen was. Officier Vasili Archipov hield hem rustig. De Amerikanen wisten toen niet van die torpedo. Pas tientallen jaren later werd dit bekend.</p>'},
  'ko-cuba-oplossing': {snap: tekst('ko-brug', 'Geen van beide leiders wilde eruitzien als verliezer. Daarom gaven ze <strong>allebei</strong> iets toe.', 'Kennedy hield zijn belofte over Turkije geheim. Voor de buitenwereld leek het dus alsof alleen Chroesjtsjov toegaf.')},
  'ko-hongarije-protest': {geen: 'De foto en de tekst vertellen het verhaal.'},
  'ko-hongarije-tanks': {geen: 'Bij dit geweld past geen vergelijking.'},
  'ko-hongarije-westen': {geen: 'De uitleg over afschrikking staat bij Kernwapens en Cuba.'},
  'ko-praag': {geen: 'De kaart laat zien wat er gebeurde.'},
  'ko-vn': {geen: 'De stap is een beschrijving.'},
  'ko-veto': {snap: tekst('ko-stopknop', 'Meestal wint de <strong>meerderheid</strong>. Bij een veto niet.', 'Vijf landen hebben een stopknop. Drukt er één op, dan stopt het plan. De andere tien landen in de raad hebben die knop niet.')},
  'ko-gorbatsjov': {geen: 'De begrippen staan in de tekst uitgelegd.'},
  'ko-inf': {geen: 'De stap is kort.'},
  'ko-1989': {snap: tekst('ko-steen', 'Er waren al vaker opstanden, zoals in Hongarije in 1956. Waarom lukte het nu wel?', 'Omdat Moskou <strong>niet</strong> meer ingreep. Toen mensen dat merkten, durfden ze ook in andere landen de straat op.')},
  'ko-muurval': {geen: 'Het verhaal van die avond staat in de tekst.'},
  'ko-1991': {geen: 'De kaart laat het zien.'},
  vervolg: [{naar: '../../maatschappijleer/nieuws/index.html', tekst: 'Nieuws en desinformatie', waarom: 'Daar leer je hoe je merkt dat iemand je mening wil sturen, zoals met propaganda.'}]
};
