/* Hulpteksten bij Uitleg van De gemeente (LABSTIJL.md §7a, issue #2276). De stap-ID's staan in WALK in index.html. */
import '../../gedeeld/uitleghulp.js';
import '../../gedeeld/scenebeeld.js';
const {INKT, BLAUW, ORANJE, GOED, FOUT, HUID, GRIJS, GEEL, n1, T, P, L, R, C, G, pijl, vink, kruis, mens, wolk, kaartje, rij, maak, tekst} = window.SceneBeeld;

const pot = (x, y, w, h, vul, k, v = 1) => G(v, (vul > 0 ? R(x, y + h * (1 - vul), w, h * vul, {k, r: false, rx: 2}) : '') + P(`M${x} ${y}V${y + h}H${x + w}V${y}`, {r: INKT, d: 4}));
maak('gm-zakgeld', {naam: 'Twee potten met geld: een grote van je ouders en een kleine die je zelf verdient.', h: 180,
  scenes: [
    ['Jij krijgt kleedgeld van thuis. Dat is de grote pot. Hoeveel erin zit, bepaal jij niet.', {a: 1}],
    ['Zelf verdien je iets bij met een bijbaan. Dat is de kleine pot.', {b: 1}],
    ['Zo werkt een gemeente ook. Het meeste komt van het <b>Rijk</b>, een klein deel van haar eigen inwoners.', {c: 1}]
  ], teken: s => pot(50, 50, 120, 96, .86 * s.a, GEEL) + pot(230, 98, 70, 48, .7 * (s.b || 0), '#f3b27a') + (s.c > .5 ? T(110, 34, 'van het Rijk') + T(265, 84, 'eigen heffingen') : T(110, 34, 'van thuis') + T(265, 84, 'zelf verdiend', {v: s.b || 0})) + T(110, 168, s.c > .5 ? 'grootste deel' : 'veel', {v: s.a}) + T(265, 168, s.c > .5 ? 'ongeveer een vijfde' : 'weinig', {v: s.b || 0, m: 14})});
maak('gm-koffer', {naam: 'Een rekening past niet in de pot. Er moet iets uit, of er moet geld bij.', h: 190,
  scenes: [
    ['Dit is het geld van een dorp voor een jaar: 10 vakjes.', {}],
    ['De plannen kosten samen 12 vakjes. Er steken er 2 uit.', {p: 1}],
    ['Lenen om dat te betalen mag niet. Dus schrap je een plan …', {p: 1, k: 1}],
    ['… of je zorgt voor meer inkomsten. Dan past alles weer. De begroting <b>sluit</b>.', {k: 0, m: 1}]
  ], teken: s => { const L2 = [['zorg', 5, '#cfe0f3'], ['wegen', 3, '#e2f3e8'], ['sport', 2, '#fdf0c4'], ['feest', 2, '#f6d9c8']], u = 23; let x = 40; return T(40, 34, 'geld', {a: 'start'}) + rij(10, i => R(40 + i * u, 42, u, 26, {k: GEEL, rx: 1})) + rij(2, i => R(40 + (10 + i) * u, 42, u, 26, {k: '#f3b27a', rx: 1, v: s.m || 0})) + T(40, 98, 'plannen', {a: 'start'}) + (s.p ? L2.map(([n, b, k], i) => { const xx = x; x += b * u; const weg = i === 3 ? (s.k || 0) : 0; return G(s.p * (1 - weg * .6), R(xx, 106 + weg * 34, b * u, 34, {k, rx: 1}) + T(xx + b * u / 2, 128 + weg * 34, n, {m: 14, halo: false})) + (weg ? kruis(xx + b * u + 14, 158, weg) : ''); }).join('') : '') + L(40 + (10 + 2 * (s.m || 0)) * u, 36, 40 + (10 + 2 * (s.m || 0)) * u, 148, {r: FOUT, s: 1, d: 3}) + (s.m ? vink(336, 124, s.m) + T(180, 176, 'sluitend', {k: GOED, v: s.m}) : ''); }});
maak('gm-feest', {naam: 'Een feestcommissie maakt een plan, de klas stemt erover.', h: 190,
  scenes: [
    ['De feestcommissie maakt een plan: wat gaan we doen en wat kost het?', {}],
    ['De klas stemt. Pas als de meeste handen omhoog gaan, gaat het door.', {h: 1}],
    ['De commissie voert het uit. De klas vraagt later de bonnetjes.', {h: 0, b: 1}],
    ['De commissie is het <b>college</b>. De klas is de <b>gemeenteraad</b>: die heeft het laatste woord.', {n: 1, b: 0}]
  ], teken: s => mens({x: 50, y: 160, k: ORANJE, arm: [-10, 80]}) + mens({x: 88, y: 160, k: ORANJE}) + kaartje(74, 46, 'plan: 200 euro', {k: GEEL}) + rij(7, i => mens({x: 190 + i * 24, y: 156 + (i % 2) * 10, m: .85, k: BLAUW, arm: s.h && i % 7 < 5 ? [-10, 10 + 160 * s.h] : [-10, 10]})) + (s.h > .5 ? T(262, 60, '5 van de 7 voor', {v: s.h, k: GOED}) : '') + (s.b ? pijl(176, 100, 116, 100, {r: GOED, d: 4, v: s.b}) + wolk(248, 46, 'Waar zijn de bonnetjes?', {px: 262, py: 90, v: s.b}) : '') + T(70, 184, s.n > .5 ? 'college' : 'commissie') + T(262, 186, s.n > .5 ? 'gemeenteraad' : 'klas')});
maak('gm-wie', {naam: 'Drie huishoudens: een huiseigenaar, een huurder en een gezin met een bibliotheekpas.', h: 190,
  scenes: [
    ['Drie buren. Sanne heeft een eigen huis, Ali huurt en Bo gaat elke week naar de bieb.', {}],
    ['De ozb op woningen gaat omhoog. Alleen Sanne krijgt een hogere rekening.', {a: 1}],
    ['De afvalstoffenheffing gaat omhoog. Nu betalen ze alle drie meer.', {a: 0, b: 1}],
    ['De bieb gaat dicht. Niemand betaalt meer, maar Bo is iets kwijt.', {b: 0, c: 1}]
  ], teken: s => ['Sanne', 'Ali', 'Bo'].map((n, i) => { const x = 64 + i * 116, r = i === 0 ? Math.max(s.a || 0, s.b || 0) : (s.b || 0); return P(`M${x - 44} 92L${x} 56L${x + 44} 92Z`, {k: '#b05a3c'}) + R(x - 36, 92, 72, 72, {k: '#f0d9b8', rx: 1}) + mens({x, y: 162, m: .9, k: [ORANJE, BLAUW, '#5c7f52'][i]}) + T(x, 184, n) + (r > .05 ? kaartje(x, 34, 'meer betalen', {k: '#f6d9c8', v: r, m: 14}) : '') + (i === 2 ? R(x + 20, 122, 12, 18, {k: '#4f86c6', rx: 1, v: 1 - (s.c || 0) * .7}) + (s.c ? kruis(x + 26, 131, s.c) + kaartje(x, 34, 'bieb dicht', {k: GEEL, v: s.c, m: 14}) : '') : ''); }).join('')});

export const HULP = {
  'gm-taken': {geen: 'Opsomming van bekende voorzieningen; de grafiek staat ernaast.'},
  'gm-inkomsten': {snap: tekst('gm-zakgeld', 'Vergelijk de gemeente met iemand die <strong>kleedgeld</strong> krijgt en daarnaast een bijbaan heeft.', 'De grote pot komt van iemand anders: het Rijk. Aan de kleine pot kan de gemeente zelf iets doen. Daarom gaat het in de raad zo vaak over de ozb.')},
  'gm-sluitend': { voorkennis: [{ naar: '../rijksbegroting/index.html', tekst: 'De Rijksbegroting', waarom: 'Daar zie je dat het Rijk wel een tekort mag hebben.' }],snap: tekst('gm-koffer', 'Sluitend betekent: <strong>alle plannen passen in het geld</strong> dat er is. Past het niet, dan zijn er maar twee knoppen: minder uitgeven of meer binnenhalen.', 'Voor iets groots dat jaren meegaat, zoals een school, mag een gemeente wel lenen. De rente en de aflossing moeten dan elk jaar in de begroting passen.')},
  'gm-college-raad': { voorkennis: [{ naar: '../bestuurslagen/index.html', tekst: 'Bestuurslagen', waarom: 'Daar zie je wat de gemeente doet en wat andere besturen doen.' }],snap: tekst('gm-feest', 'De namen lijken op elkaar, maar het zijn twee groepen. Denk aan een <strong>klassenfeest</strong>.', 'Een paar mensen maken het plan en voeren het uit. De hele klas zegt ja of nee en kijkt na of het goed ging. Zo houdt de een de ander in de gaten.')},
  'gm-coalitie': {geen: 'De begrippen staan met een korte uitleg in de stap.'},
  'gm-keuzes': {snap: tekst('gm-wie', 'Stel bij elke maatregel twee vragen: <strong>wie krijgt de rekening</strong>, en <strong>wie raakt iets kwijt</strong>?', 'Dat zijn vaak andere mensen. Daarom kunnen twee partijen allebei goed gerekend hebben en toch iets anders kiezen.')},
  'gm-invloed': {geen: 'Opsomming van manieren om mee te doen.'},
  vervolg: [
    { naar: '../../aardrijkskunde/waar-zet-je-het/index.html', tekst: 'Waar zet je het neer?', waarom: 'Daar kies je plekken voor windmolens en zonneparken en merk je wie boos wordt.' }
  ]
};
