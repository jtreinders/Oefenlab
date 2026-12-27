/* Bloedsomlooplab – extra leerstof voor het niveau vwo.
   Naar Vivo Biologie 2 vwo/gymnasium, hoofdstuk 9 (9.1 t/m 9.8). Alles hier heeft niv: 'vwo':
   - extra stappen bij de bestaande onderwerpen van de Uitleg;
   - twee extra onderwerpen: 9.7 Donororganen en 9.8 Bloedsomloop bij dieren;
   - extra oefenvragen;
   - één tekening: TK.fig.dieren.
   Dit bestand wordt geladen na bloedsomloop-uitleg.js en bloedsomloop-vragen.js. */
(function () {
'use strict';
var U = window.UITLEG, V = window.VRAGEN, F = window.TK.fig;
var RIJK = 'var(--rijk)', ARM = 'var(--arm)', MENG = '#7a3f8f';

/* ================= tekening: bloedsomloop bij dieren ================= */
function T(x, y, s, a, c) { return '<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + (c ? ' class="' + c + '"' : '') + '>' + s + '</text>'; }
function vak(x, y, w, h, naam, kleur) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="10" fill="' + (kleur || '#fff') + '" stroke="#7c2430" stroke-width="2"/>' + (naam ? T(x + w / 2, y + h / 2 + 5, naam, 'middle', 'k vet') : ''); }
function lijn(d, kleur) { return '<path d="' + d + '" fill="none" stroke="' + kleur + '" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>'; }
function punt(x, y, hoek, kleur) { return '<path d="M-7 -7 L5 0 L-7 7 Z" fill="' + kleur + '" stroke="#fff" stroke-width="1.5" transform="translate(' + x + ' ' + y + ') rotate(' + hoek + ')"/>'; }
function open(alt) { return '<svg class="tk" viewBox="0 0 560 380" role="img" aria-label="' + alt + '">'; }
function hartje(x, y, soort, naam) {
  /* een hart met twee boezems; de kamers verschillen per diergroep */
  var s = vak(x, y, 60, 46, '', 'var(--arm-bg)') + vak(x + 60, y, 60, 46, '', 'var(--rijk-bg)');
  if (soort === 'geen') s += vak(x, y + 46, 120, 64, '', '#eadff0');
  else {
    s += vak(x, y + 46, 60, 64, '', 'var(--arm-bg)') + vak(x + 60, y + 46, 60, 64, '', 'var(--rijk-bg)');
    if (soort === 'half') s += '<rect x="' + (x + 50) + '" y="' + (y + 48) + '" width="20" height="26" fill="#eadff0"/>';
  }
  s += T(x + 30, y + 28, 'RB', 'middle', 'k vet') + T(x + 90, y + 28, 'LB', 'middle', 'k vet');
  s += soort === 'geen' ? T(x + 60, y + 84, 'één kamer', 'middle', 'k vet') : T(x + 30, y + 84, 'RK', 'middle', 'k vet') + T(x + 90, y + 84, 'LK', 'middle', 'k vet');
  return s + T(x + 60, y - 12, naam, 'middle', 'vet');
}
F.dieren = function (opt) {
  var soort = (opt && opt.soort) || 'vis', s;
  if (soort === 'open') {
    s = open('Open bloedsomloop bij een sprinkhaan. Aan de rugzijde ligt een rij harten achter elkaar. De harten pompen het bloed naar voren. Daarna stroomt het bloed vrij door de lichaamsholte, tussen de organen door, terug naar de harten.');
    s += '<path d="M60 190 C60 110 170 90 300 95 C430 100 510 130 510 195 C510 260 420 290 290 290 C160 290 60 265 60 190 Z" fill="#e6f0dc" stroke="#5c7a3a" stroke-width="3"/>';
    s += '<ellipse cx="210" cy="215" rx="55" ry="26" fill="#fff" stroke="#8a94a6" stroke-width="2"/><ellipse cx="350" cy="220" rx="60" ry="26" fill="#fff" stroke="#8a94a6" stroke-width="2"/>' + T(210, 220, 'orgaan', 'middle', 'k') + T(350, 225, 'orgaan', 'middle', 'k');
    s += lijn('M440 135 H130', MENG);
    [400, 330, 260, 190].forEach(function (x) { s += '<ellipse cx="' + x + '" cy="135" rx="20" ry="13" fill="#d98a7e" stroke="#7c2430" stroke-width="2"/>'; });
    s += punt(140, 135, 180, MENG);
    s += '<g fill="none" stroke="' + MENG + '" stroke-width="3" stroke-dasharray="7 7" stroke-linecap="round"><path d="M120 150 C90 190 110 250 180 262"/><path d="M200 262 C260 275 330 272 400 262"/><path d="M420 255 C470 235 475 180 448 150"/></g>';
    s += punt(180, 262, 10, MENG) + punt(400, 262, -8, MENG) + punt(448, 150, -110, MENG);
    s += T(295, 78, 'rij harten aan de rugzijde', 'middle', 'k vet') + T(285, 325, 'het bloed stroomt vrij door de lichaamsholte', 'middle', 'k vet') + T(285, 348, 'er zijn geen haarvaten en geen aders', 'middle', 'k zacht');
    s += T(50, 100, '← kop', 'start', 'k zacht');
  } else if (soort === 'vis') {
    s = open('Enkelvoudige gesloten bloedsomloop van een vis. Het hart heeft één boezem en één kamer. Het hart pompt zuurstofarm bloed naar de kieuwen. Daar wordt het bloed zuurstofrijk. Het gaat direct door naar de organen en komt zuurstofarm terug in het hart. Het bloed komt bij één rondje één keer door het hart.');
    s += lijn('M200 172 V95 H215', ARM) + lijn('M345 95 H470 V265 H345', RIJK) + lijn('M215 265 H80 V200 H110', ARM);
    s += punt(200, 135, -90, ARM) + punt(410, 95, 0, RIJK) + punt(470, 185, 90, RIJK) + punt(150, 265, 180, ARM);
    s += vak(215, 65, 130, 60, 'kieuwen') + vak(215, 235, 130, 60, 'organen');
    s += vak(110, 170, 60, 60, 'B', 'var(--arm-bg)') + vak(170, 170, 60, 60, 'K', 'var(--arm-bg)');
    s += T(280, 150, 'zuurstof erbij', 'middle', 'k zacht') + T(280, 320, 'zuurstof eraf', 'middle', 'k zacht') + T(140, 160, 'hart', 'middle', 'k vet');
    s += T(280, 360, 'één rondje = één keer door het hart', 'middle', 'vet');
    s += T(40, 150, 'B = boezem', 'start', 'k') + T(40, 168, 'K = kamer', 'start', 'k');
  } else {
    s = open('Drie harten naast elkaar. Bij een amfibie is er één kamer zonder tussenwand: zuurstofrijk en zuurstofarm bloed mengen. Bij een hagedis, slang of schildpad is de tussenwand tussen de kamers onvolledig. Bij krokodillen, vogels en zoogdieren is de tussenwand volledig: het bloed mengt niet.');
    s += hartje(30, 110, 'geen', 'amfibie') + hartje(220, 110, 'half', 'hagedis, slang') + hartje(410, 110, 'vol', 'vogel, zoogdier');
    s += T(90, 248, 'geen tussenwand:', 'middle', 'k') + T(90, 266, 'het bloed mengt', 'middle', 'k');
    s += T(280, 248, 'onvolledige tussenwand:', 'middle', 'k') + T(280, 266, 'het bloed mengt een beetje', 'middle', 'k');
    s += T(470, 248, 'volledige tussenwand:', 'middle', 'k') + T(470, 266, 'het bloed mengt niet', 'middle', 'k');
    s += T(470, 290, '(ook bij de krokodil)', 'middle', 'k zacht');
    s += T(280, 340, 'Al deze dieren hebben een dubbele bloedsomloop.', 'middle', 'vet');
  }
  return {svg: s + '</svg>'};
};

/* ================= extra stappen bij de bestaande onderwerpen ================= */
var EXTRA = {
  omloop: [
    {id: 'vwo-twee-gassen', niv: 'vwo', titel: 'Vwo · Twee gassen in je bloed', fig: 'plaat', opt: {stroom: 'alles'},
      tekst: '<p>Je bloed vervoert twee gassen: <b>zuurstof</b> en <b>koolstofdioxide</b>.</p><ul><li>In de longen neemt het bloed zuurstof op en staat het koolstofdioxide af. Het bloed is dan zuurstofrijk en <b>koolstofdioxidearm</b>.</li><li>In de weefsels geeft het bloed zuurstof af en neemt het koolstofdioxide op. Het bloed is dan zuurstofarm en <b>koolstofdioxiderijk</b>.</li></ul><p>Bij één rondje door de dubbele bloedsomloop gaat het bloed <b>twee keer</b> door het hart, elke keer via een andere route.</p>'},
    {id: 'vwo-slagaders', niv: 'vwo', titel: 'Vwo · Slagaders verdelen het bloed', fig: 'vaten',
      tekst: '<p>De wand van een slagader past bij wat hij doet.</p><ul><li>Veel <b>elastisch weefsel</b>: de wand zet uit door de golf bloed en veert weer terug. Zo wordt het bloed verder geduwd.</li><li>Veel <b>spierweefsel</b>: trekt het samen, dan wordt het bloedvat nauwer. Bij ontspanning wordt het wijder. Zo komt het bloed vooral waar het nodig is.</li></ul><p>Als je sport, gaat er veel bloed naar je skeletspieren en minder naar je verteringsorganen. Na een maaltijd is het andersom.</p><p class="kader">Slagaders liggen diep in je lichaam, goed beschermd. Een slagaderlijke bloeding is moeilijk te stoppen: het bloed spuit met kracht uit de wond.</p>'},
    {id: 'vwo-voedingsstoffen', niv: 'vwo', titel: 'Vwo · Voedingsstoffen in slagader en ader', fig: 'plaat', opt: {hl: ['darm', 'poortader', 'lever', 'leverader', 'leverslagader', 'holle-ader']},
      tekst: '<p>Elk orgaan verbruikt voedingsstoffen. De ader die het bloed afvoert, bevat daarom meestal <b>minder voedingsstoffen</b> dan de slagader die het bloed aanvoert.</p><p>Twee aders zijn anders: de <b>poortader</b> en de <b>leverader</b>. Na een maaltijd zit de poortader vol verteerde voedingsstoffen uit de darm, zoals glucose. De glucoseconcentratie in de poortader is dus soms hoog en soms laag. De lever geeft de voedingsstoffen via de leverader door aan je lichaam. Tussen de maaltijden geeft de lever glucose af. Dan bevat de leverader meer glucose dan de poortader.</p><p>De aders uit het lichaam komen uit in de <b>bovenste holle ader</b> (van hoofd en armen) en de <b>onderste holle ader</b> (van de rest).</p>'}
  ],
  hart: [
    {id: 'vwo-hartbouw', niv: 'vwo', titel: 'Vwo · Bouw past bij functie', fig: 'hart', opt: {hl: ['rechterboezem', 'linkerboezem', 'hartklep', 'wand']},
      tekst: '<ul><li>De <b>boezems</b> hebben een dunne, elastische wand met weinig spierweefsel. Ze verplaatsen het bloed maar een klein stukje: naar de kamers. Een deel van het bloed stroomt zelfs vanzelf door, omdat de hartkleppen dan openstaan.</li><li>De <b>kamers</b> hebben een dikke, gespierde wand. De wand van de linkerkamer is het dikst.</li><li>Aan de hartkleppen zitten <b>spiertjes met pezen</b>. Daardoor schieten de kleppen bij het dichtslaan niet door naar de boezems.</li></ul>'},
    {id: 'vwo-inspanning', niv: 'vwo', titel: 'Vwo · Je hart bij inspanning', fig: 'pols',
      tekst: '<p>Als je je inspant, krijgen je spieren op twee manieren meer bloed:</p><ul><li>je <b>hartslag wordt sneller</b>;</li><li>je hart pompt <b>met meer kracht</b>: per hartslag gaat er meer bloed de aorta en de longslagader in.</li></ul><p>In rust pompt je hart per slag ongeveer 70 mL. Bij maximale inspanning pompt het ongeveer <b>20 liter per minuut</b>.</p><p class="kader">Topsporters hebben in rust vaak een langzamere hartslag. Hun maximale hartslag is niet hoger, maar hun hart pompt krachtiger.</p>'},
    {id: 'vwo-kransvaten', niv: 'vwo', titel: 'Vwo · Kransvaten', fig: 'krans',
      tekst: '<p>De twee <b>kransslagaders</b> zijn aftakkingen van de aorta, vlak bij het hart. Ze liggen als een krans om het hart. Ze vertakken in kleine slagaders en een groot netwerk van haarvaten in de hartspier.</p><p>De <b>kransaders</b> voeren koolstofdioxide en afvalstoffen af. Ze komen direct uit in de <b>rechterboezem</b>.</p><p>Je hart is klein, maar het werkt altijd door. Per gram gebruikt de hartspier ongeveer twintig keer zoveel zuurstof als een skeletspier.</p>'}
  ],
  bloed: [
    {id: 'vwo-rode-bloedcellen', niv: 'vwo', titel: 'Vwo · Rode bloedcellen: bouw past bij functie', fig: 'micro',
      tekst: '<ul><li>Plat en afgerond: ze zijn <b>vervormbaar</b> en passen door de kleinste haarvaten.</li><li>Klein en ingedeukt, en met heel veel: samen hebben ze een <b>groot oppervlak</b>. Zo nemen ze snel veel zuurstof op en geven ze het snel af.</li><li><b>Geen kern</b> en geen andere celorganellen: er is extra ruimte voor hemoglobine.</li><li>Zonder kern leven ze kort: ongeveer <b>honderd dagen</b>. Daarna worden ze afgebroken in de lever en het rode beenmerg. Het rode beenmerg maakt nieuwe.</li></ul><p><b>Hemoglobine</b> is een eiwit met ijzer. Zuurstof gaat eraan vastzitten.</p>'},
    {id: 'vwo-bloedplasma', niv: 'vwo', titel: 'Vwo · Wat zit er in bloedplasma?', fig: 'buis',
      tekst: '<p>Bloedplasma bestaat voor 90% uit water. Verder zitten erin:</p><ul><li><b>bloedeiwitten</b>, zoals <b>stollingseiwitten</b>;</li><li><b>voedingsstoffen</b>, zoals glucose;</li><li><b>afvalstoffen</b>, zoals koolstofdioxide;</li><li><b>hormonen</b>, zoals adrenaline. Hormoonklieren maken ze; het bloed brengt ze naar de doelorganen.</li></ul><p>Bij een wond veranderen stollingseiwitten uit het bloedplasma in stevige <b>eiwitdraden</b>. Samen met de bloedplaatjes vormen ze een stolsel. De draden trekken samen, zodat de wondranden bij elkaar komen.</p><p class="kader">Een diepe wond herstelt met bindweefsel van een andere structuur. Dat zie je als litteken. Ook bij een blauwe plek stolt het bloed, onder je huid.</p>'}
  ],
  transport: [
    {id: 'vwo-lymfeknopen', niv: 'vwo', titel: 'Vwo · Lymfevaten en lymfeknopen', fig: 'transport',
      tekst: '<p>Een klein deel van de weefselvloeistof gaat niet terug het haarvat in, maar stroomt een <b>lymfevat</b> in. Zo hoopt er geen vloeistof op in de weefsels. De lymfevaten vormen samen het <b>lymfevatenstelsel</b>. Het brengt de lymfe in de richting van het hart.</p><p>Op veel plaatsen zitten <b>lymfeknopen</b>: kleine ronde orgaantjes met veel witte bloedcellen. Die maken ziekteverwekkers in de lymfe onschadelijk. De lymfe is dus gezuiverd voordat ze terugkomt in het bloed.</p><p>De meeste lymfeknopen zitten in je <b>liezen, oksels en hals</b>.</p>'},
    {id: 'vwo-lever-nieren', niv: 'vwo', titel: 'Vwo · Lever en nieren in cijfers', fig: 'nieren',
      tekst: '<p>De <b>lever</b> houdt de samenstelling van het bloed constant:</p><ul><li>giftige stoffen zoals alcohol en drugs maakt hij onschadelijk;</li><li>bij een overvloed slaat hij stoffen op, bijvoorbeeld ijzer en bepaalde vitaminen;</li><li>bij een tekort maakt hij stoffen aan, bijvoorbeeld bloedeiwitten;</li><li>breekt de lever eiwitten af, dan ontstaat de afvalstof <b>ureum</b>.</li></ul><p>Per minuut stroomt er ruim <b>1 liter bloed</b> door je <b>nieren</b>. Per 24 uur maak je ongeveer <b>1,5 liter urine</b>. Nieren, urineleiders, blaas en plasbuis vormen samen het <b>uitscheidingsstelsel</b>.</p><p class="kader">Werken de nieren niet goed, dan kan een kunstnier het bloed zuiveren. Dat heet <b>nierdialyse</b>.</p>'}
  ],
  afweer: [
    {id: 'vwo-afweercellen', niv: 'vwo', titel: 'Vwo · De namen van de afweercellen', fig: 'vreetcel',
      tekst: '<p>In het vwo-boek hebben de witte bloedcellen een eigen naam.</p><div class="tabelwrap"><table class="tabel"><tr><th>linie</th><th>cel</th><th>wat doet hij?</th></tr><tr><td>tweede</td><td><b>macrofaag</b> (‘grote eter’)</td><td>sluit een ziekteverwekker in en breekt hem af</td></tr><tr><td>tweede</td><td><b>natural-killercel</b></td><td>doodt een lichaamscel waar een virus in zit</td></tr><tr><td>derde</td><td><b>lymfocyt</b></td><td>deelt zich na contact met de ziekteverwekker en maakt antistoffen</td></tr><tr><td>derde</td><td><b>geheugenlymfocyt</b></td><td>onthoudt de ziekteverwekker, onder meer in de lymfeknopen</td></tr></table></div><p><b>Antistoffen</b> zijn eiwitten. Ze hechten aan de ziekteverwekkers, die daardoor samenklonteren.</p>'},
    {id: 'vwo-immuun', niv: 'vwo', titel: 'Vwo · Immuun', fig: 'grafiek',
      tekst: '<p>Heb je genoeg antistoffen of geheugenlymfocyten tegen een ziekteverwekker, dan ben je <b>immuun</b>: je wordt er niet of bijna niet meer ziek van.</p><p>De antistoffen zelf zijn na enkele maanden uit je bloed verdwenen. De <b>geheugenlymfocyten</b> blijven. Komt hetzelfde virus jaren later terug, dan maken zij heel snel extra veel antistoffen.</p><ul><li>Lymfocyten maken alleen antistoffen tegen <b>lichaamsvreemde</b> deeltjes. Je eigen gezonde cellen herkennen ze aan herkenningsmoleculen op het celmembraan.</li><li>Een <b>vaccin</b> bevat een verzwakte ziekteverwekker of delen ervan, bijvoorbeeld de buitenkant of een stukje RNA.</li><li>Ingespoten antistoffen (zoals antigif) helpen snel, maar beschermen niet lang: je maakt zelf geen geheugenlymfocyten.</li></ul><p class="kader">Bij een <b>allergie</b> reageert je afweer sterk op stoffen die niet schadelijk zijn, zoals stuifmeel (hooikoorts).</p>'}
  ]
};
var LEERDOELEN = {
  omloop: ['de route van het bloed in de dubbele bloedsomloop beschrijven en aangeven waar het bloed rijk of arm is aan zuurstof en aan voedingsstoffen.', 'de functie en bouw van slagaders, haarvaten en aders benoemen en uitleggen.', 'in een afbeelding van de dubbele bloedsomloop de belangrijkste slagaders en aders benoemen.'],
  bloed: ['de bestanddelen van bloed en hun functies benoemen.', 'beschrijven hoe rode bloedcellen zorgen voor zuurstoftransport.', 'enkele bestanddelen van bloedplasma en hun functie benoemen.', 'beschrijven op welke manier bloedplaatjes een rol spelen bij bloedstolling.'],
  transport: ['uitleggen hoe voedingsstoffen vanuit het bloed naar de cellen gaan en hoe afvalstoffen vanuit de cellen weer in het bloed komen.', 'de delen van het lymfevatenstelsel noemen en hun functies uitleggen.', 'uitleggen welke rol de nieren hebben bij het verwijderen van afvalstoffen uit het bloed.']
};
U.forEach(function (o) {
  if (EXTRA[o.id]) o.stappen = o.stappen.concat(EXTRA[o.id]);
  if (LEERDOELEN[o.id]) o.leerdoelenVwo = LEERDOELEN[o.id];
});

/* ================= twee extra onderwerpen ================= */
/* ze komen vóór EHBO te staan, zodat de nummers op volgorde blijven */
function voegToe(o) { var i = U.map(function (x) { return x.id; }).indexOf('ehbo'); U.splice(i < 0 ? U.length : i, 0, o); }
voegToe({
  id: 'donor', niv: 'vwo', nr: '9.7', nrVwo: '9.7', kort: 'Donororganen', titel: 'Verbreding: Donororganen en transplantaties',
  leerdoelen: ['uitleggen waardoor een donororgaan kan worden afgestoten.', 'beschrijven hoe orgaandonatie in Nederland is geregeld.', 'uitleggen dat bij een bloedtransfusie bloedgroepbepaling noodzakelijk is.'],
  stappen: [
    {id: 'donororgaan', titel: 'Een orgaan van een ander', fig: 'nieren',
      tekst: '<p>Werkt een orgaan niet meer, dan kan een <b>transplantatie</b> helpen: je krijgt een orgaan van een <b>donor</b>. Bij een niertransplantatie komt de nier vaak van een gezonde, levende donor. Met één nier kun je goed verder leven.</p><p>Na overlijden kunnen meer organen worden gebruikt, zoals de lever en het hart.</p>'},
    {id: 'afstoting', titel: 'Afstoting', fig: 'antistoffen',
      tekst: '<p>Een donororgaan is <b>lichaamsvreemd</b>. Het afweersysteem van de ontvanger kan het orgaan aanvallen. Dat heet <b>afstoting</b>.</p><ul><li>Hoe meer het <b>weefseltype</b> van donor en ontvanger overeenkomt, hoe kleiner de kans op afstoting. Organen van familieleden passen het best.</li><li>Het weefseltype komt bijna nooit voor 100% overeen. De ontvanger krijgt daarom <b>medicijnen die het afweersysteem onderdrukken</b>.</li></ul><p class="kader">Een orgaan van een dier is nog lichaamsvreemder dan dat van een ander mens. Het probleem van afstoting is dan groter.</p>'},
    {id: 'donorregister', titel: 'Het Donorregister', fig: 'cellen',
      tekst: '<p>In Nederland zijn er te weinig organen. Er staan veel mensen op een wachtlijst.</p><p>Om donatie te bevorderen is er het <b>Donorregister</b>. Vanaf 18 jaar sta je erin. Je vult in of je je organen en weefsels na je dood beschikbaar stelt. Je kunt je keuze altijd veranderen.</p><p>Vanaf je <b>twaalfde</b> kun je al laten vastleggen of je orgaandonor wilt zijn.</p>'},
    {id: 'bloedgroepen', titel: 'Bloedgroepen', fig: 'buis',
      tekst: '<p>Ook bloed van een ander is lichaamsvreemd. Er zijn vier <b>AB0-bloedgroepen</b>: A, B, AB en 0.</p><p>Bij een <b>bloedtransfusie</b> moet het bloed van de donor passen bij dat van de ontvanger. Daarom is eerst een <b>bloedgroepbepaling</b> nodig.</p><p class="let-op">De tabel met welke bloedgroep bij welke past, staat in je boek (9.7). Die zit niet in dit lab.</p>'}
  ]
});
voegToe({
  id: 'dieren', niv: 'vwo', nr: '9.8', nrVwo: '9.8', kort: 'Dieren', titel: 'Verdieping: Bloedsomloop bij dieren',
  leerdoelen: ['de kenmerken van een open bloedsomloop benoemen en in een figuur aanwijzen.', 'de kenmerken van de enkelvoudige gesloten bloedsomloop van een vis benoemen.', 'de kenmerken van de dubbele gesloten bloedsomloop van amfibieën, reptielen, vogels en zoogdieren benoemen.'],
  stappen: [
    {id: 'open-omloop', titel: 'Open bloedsomloop', fig: 'dieren', opt: {soort: 'open'},
      tekst: '<p>Bij een <b>open bloedsomloop</b> stroomt het bloed niet de hele weg door bloedvaten. Het stroomt vrij door de <b>lichaamsholte</b>, tussen de organen door.</p><p>Veel van deze dieren hebben aan de rugzijde een <b>rij harten</b> achter elkaar. Een voorbeeld is de sprinkhaan.</p><p class="kader">Slakken, inktvissen en kreeften hebben blauw of kleurloos bloed. Daarin zit <b>hemocyanine</b>, met koper in plaats van ijzer.</p>'},
    {id: 'vis', titel: 'Gesloten bloedsomloop: de vis', fig: 'dieren', opt: {soort: 'vis'},
      tekst: '<p>Bij een <b>gesloten bloedsomloop</b> blijft het bloed in een gesloten netwerk van bloedvaten. Gewervelde dieren hebben dit, en ook regenwormen en inktvissen.</p><p>Een vis heeft een <b>enkelvoudige</b> gesloten bloedsomloop. Het hart heeft <b>één boezem en één kamer</b>.</p><p>Route: hart → kieuwen → organen → hart. Het bloed komt bij één rondje maar <b>één keer</b> door het hart.</p><p>Nadeel: in de kieuwen gaat het bloed door veel dunne haarvaten. Daarna stroomt het met minder kracht naar de andere organen.</p>'},
    {id: 'dubbele-omloop', titel: 'Dubbele bloedsomloop', fig: 'plaat', opt: {stroom: 'alles'},
      tekst: '<p><b>Amfibieën, reptielen, vogels en zoogdieren</b> hebben een <b>dubbele</b> gesloten bloedsomloop, net als jij. Het bloed gaat twee keer door het hart: één keer op weg naar de longen en één keer op weg naar de rest van het lichaam.</p><p>Bij vogels en zoogdieren zorgt dat voor een voortdurende aanvoer van zuurstofrijk bloed naar de organen.</p><p class="kader">Amfibieën nemen onder water zuurstof op door hun huid. Ze ademen dan niet met hun longen.</p>'},
    {id: 'vier-harten', titel: 'Vier harten vergeleken', fig: 'dieren', opt: {soort: 'harten'},
      tekst: '<p>Het verschil zit in de wand tussen de kamers.</p><ol style="padding-left:1.3em"><li><b>Amfibieën:</b> geen tussenwand tussen de linker- en de rechterkamer. Zuurstofrijk en zuurstofarm bloed mengen.</li><li><b>Schildpadden, slangen en hagedissen:</b> een onvolledige tussenwand.</li><li><b>Krokodillen:</b> een volledige tussenwand.</li><li><b>Vogels en zoogdieren:</b> een volledige tussenwand. Het bloed mengt niet.</li></ol>'}
  ]
});

/* ================= extra oefenvragen ================= */
function mc(o, q, opts, uitleg) { V.push({o: o, niv: 'vwo', type: 'mc', q: q, opts: opts, a: 0, uitleg: uitleg}); }
mc('omloop', 'Welk bloedvat bevat koolstofdioxiderijk bloed?', ['de longslagader', 'de longader', 'de aorta', 'de nierslagader'], 'Bloed dat uit de weefsels komt, is zuurstofarm en koolstofdioxiderijk. Via de rechterkamer gaat het de longslagader in.');
mc('omloop', 'Waarvoor dient het spierweefsel in de wand van een slagader?', ['Het maakt het bloedvat nauwer of wijder, zodat het bloed komt waar het nodig is.', 'Het pompt het bloed terug naar het hart.', 'Het laat stoffen door naar de cellen.', 'Het sluit de slagader af als het bloed terugstroomt.'], 'Trekt het spierweefsel samen, dan wordt de slagader nauwer. Zo wordt het bloed over de organen verdeeld.');
mc('omloop', 'Je hebt net gegeten. Wat geldt voor de glucoseconcentratie in de poortader?', ['Die is hoog.', 'Die is laag.', 'Die is altijd even hoog.'], 'De poortader vervoert de verteerde voedingsstoffen van de darm naar de lever. Na een maaltijd zit er veel glucose in.');
mc('omloop', 'Je gaat hardlopen. Wat gebeurt er met de bloedverdeling?', ['Er gaat meer bloed naar je skeletspieren en minder naar je verteringsorganen.', 'Er gaat meer bloed naar je verteringsorganen.', 'Alle organen krijgen evenveel bloed als in rust.'], 'De slagaders naar je spieren worden wijder, die naar je verteringsorganen nauwer.');
mc('omloop', 'Welke aders komen uit in de rechterboezem?', ['de bovenste en de onderste holle ader', 'de longaders', 'de poortader en de leverader', 'de bovenste holle ader en de longader'], 'Het bloed uit hoofd en armen komt via de bovenste holle ader, het bloed uit de rest van het lichaam via de onderste holle ader.');
mc('hart', 'Waardoor schieten de hartkleppen bij het dichtslaan niet door naar de boezems?', ['Er zitten spiertjes met pezen aan vast.', 'Ze zijn van bot.', 'De halvemaanvormige kleppen houden ze tegen.', 'Het bloed in de boezems duwt ze terug.'], 'Aan de hartkleppen zitten spiertjes met pezen. Die houden de kleppen op hun plaats als de kamers samentrekken.');
mc('hart', 'Waarom hebben de boezems een dunne wand?', ['Ze verplaatsen het bloed maar een klein stukje: naar de kamers.', 'Ze pompen het bloed naar de longen.', 'Er stroomt alleen zuurstofarm bloed doorheen.', 'Ze trekken nooit samen.'], 'Voor een korte afstand is weinig spierkracht nodig. De kamers pompen het bloed veel verder en hebben een dikke wand.');
mc('hart', 'Op welke twee manieren pompt je hart bij inspanning meer bloed rond?', ['De hartslag wordt sneller en het hart pompt met meer kracht.', 'De hartslag wordt sneller en de kleppen blijven open.', 'Het hart wordt groter en de hartslag langzamer.'], 'Per minuut zijn er meer slagen, en per slag gaat er meer bloed de aorta en de longslagader in.');
mc('hart', 'Waar komen de kransaders uit?', ['in de rechterboezem', 'in de linkerboezem', 'in de aorta', 'in de onderste holle ader'], 'De kransaders voeren koolstofdioxide en afvalstoffen uit de hartspier af. Ze monden direct uit in de rechterboezem.');
mc('bloed', 'Waardoor leeft een rode bloedcel maar ongeveer honderd dagen?', ['Hij heeft geen kern.', 'Hij heeft geen hemoglobine.', 'Hij is te groot voor de haarvaten.', 'Hij wordt opgegeten door bloedplaatjes.'], 'Zonder kern kan de cel zich niet herstellen. Na ongeveer honderd dagen wordt hij afgebroken in de lever en het rode beenmerg.');
mc('bloed', 'Wat is hemoglobine?', ['een eiwit met ijzer waaraan zuurstof vastzit', 'een hormoon in het bloedplasma', 'een stollingseiwit', 'een soort witte bloedcel'], 'Hemoglobine zit in de rode bloedcellen. Het ijzer geeft bloed de rode kleur.');
mc('bloed', 'Wat ontstaat er bij de bloedstolling uit stollingseiwitten?', ['stevige eiwitdraden', 'nieuwe bloedplaatjes', 'rode bloedcellen', 'bloedplasma'], 'De eiwitdraden vormen samen met de bloedplaatjes een stolsel. De draden trekken samen, zodat de wondranden bij elkaar komen.');
mc('transport', 'Wat gebeurt er in een lymfeknoop?', ['Witte bloedcellen maken ziekteverwekkers in de lymfe onschadelijk.', 'Er worden rode bloedcellen gemaakt.', 'Lymfe wordt omgezet in urine.', 'Bloedplasma verlaat het haarvat.'], 'Lymfeknopen zitten vol witte bloedcellen. De lymfe is gezuiverd voordat ze terugkomt in het bloed.');
mc('transport', 'Welke afvalstof ontstaat als de lever eiwitten afbreekt?', ['ureum', 'gal', 'glucose', 'adrenaline'], 'Ureum komt in het bloed en wordt door de nieren uitgescheiden met de urine.');
mc('transport', 'Hoeveel urine maakt een mens ongeveer per 24 uur?', ['1,5 liter', '0,1 liter', '5 liter', '20 liter'], 'Daarvoor stroomt er per minuut ruim 1 liter bloed door de nieren.');
mc('afweer', 'Welke witte bloedcel sluit een ziekteverwekker in en breekt hem af?', ['een macrofaag', 'een lymfocyt', 'een natural-killercel', 'een geheugenlymfocyt'], 'Macrofaag betekent ‘grote eter’. Macrofagen horen bij de tweede verdedigingslinie.');
mc('afweer', 'Wat doet een natural-killercel?', ['Hij doodt een lichaamscel waarin een virus zit.', 'Hij maakt antistoffen.', 'Hij onthoudt een ziekteverwekker.', 'Hij sluit bacteriën in.'], 'Met de besmette cel is ook meteen het virus vernietigd.');
mc('afweer', 'Je hebt als kind waterpokken gehad. Waardoor ben je nu nog steeds immuun?', ['door geheugenlymfocyten', 'door de antistoffen van toen', 'door macrofagen', 'door je huid'], 'De antistoffen van toen zijn na enkele maanden verdwenen. Geheugenlymfocyten herkennen het virus en maken snel nieuwe antistoffen.');
mc('afweer', 'Na een slangenbeet krijg je antistoffen ingespoten. Waarom ben je daarna niet langdurig beschermd?', ['Je hebt zelf geen geheugenlymfocyten gemaakt.', 'De antistoffen werken niet tegen gif.', 'Je huid houdt de antistoffen tegen.'], 'De ingespoten antistoffen verdwijnen weer. Je eigen afweer heeft niet geleerd ze te maken.');
mc('donor', 'Waardoor kan een donororgaan worden afgestoten?', ['Het afweersysteem van de ontvanger valt het lichaamsvreemde orgaan aan.', 'Het orgaan krijgt geen bloed.', 'Het orgaan is te oud.', 'De donor heeft een andere leeftijd.'], 'Het orgaan is lichaamsvreemd. Hoe meer het weefseltype overeenkomt, hoe kleiner de kans op afstoting.');
mc('donor', 'Waarom krijgt iemand na een transplantatie medicijnen die het afweersysteem onderdrukken?', ['om afstoting van het orgaan te voorkomen', 'om het orgaan sneller te laten groeien', 'om de bloedgroep te veranderen', 'om infecties te voorkomen'], 'Het weefseltype van donor en ontvanger komt bijna nooit helemaal overeen.');
mc('donor', 'Waarom wordt vóór een bloedtransfusie de bloedgroep bepaald?', ['Het bloed van de donor moet passen bij dat van de ontvanger.', 'Om te zien hoeveel bloed iemand heeft.', 'Om de hartslag te meten.'], 'Er zijn vier AB0-bloedgroepen: A, B, AB en 0.');
mc('dieren', 'Wat is kenmerkend voor een open bloedsomloop?', ['Het bloed stroomt vrij door de lichaamsholte.', 'Het bloed blijft altijd in bloedvaten.', 'Het bloed gaat twee keer door het hart.', 'Het hart heeft vier delen.'], 'Een voorbeeld is de sprinkhaan. Aan de rugzijde ligt een rij harten.');
mc('dieren', 'Uit welke delen bestaat het hart van een vis?', ['één boezem en één kamer', 'twee boezems en één kamer', 'twee boezems en twee kamers', 'alleen één kamer'], 'Een vis heeft een enkelvoudige bloedsomloop: het bloed komt bij één rondje één keer door het hart.');
mc('dieren', 'Welke route volgt het bloed bij een vis?', ['hart → kieuwen → organen → hart', 'hart → organen → kieuwen → hart', 'hart → kieuwen → hart → organen → hart'], 'Vanuit de kieuwen gaat het zuurstofrijke bloed direct door naar de organen.');
mc('dieren', 'Bij welke dieren zit er geen tussenwand tussen de linker- en de rechterkamer?', ['amfibieën', 'vogels', 'zoogdieren', 'krokodillen'], 'Bij amfibieën mengen zuurstofrijk en zuurstofarm bloed in de kamer.');
mc('dieren', 'Welke dieren hebben een dubbele bloedsomloop?', ['amfibieën, reptielen, vogels en zoogdieren', 'alleen zoogdieren', 'vissen en amfibieën', 'insecten en vissen'], 'Bij een dubbele bloedsomloop gaat het bloed twee keer door het hart.');
})();
