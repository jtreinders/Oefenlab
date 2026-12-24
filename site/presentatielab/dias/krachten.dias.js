/* Presentatie Krachten (natuurkunde): krachten tekenen, krachten samenstellen, hefbomen en katrollen.
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/krachten.vragen.js).
   Druk, krachtmeters, veerkracht en de combinatievragen uit die bank staan (nog) niet in deze presentatie.
   De uitleg volgt Krachten tekenen, Krachten samenstellen en Hefbomen en katrollen; die draaien live op een paar dia's.
   Uitleg over de opbouw: LEESMIJ.txt. */
(function () {
var KT = '../natuurkunde/krachten/krachten-tekenen.html';
var KS = '../natuurkunde/krachten/krachten-samenstellen.html';
var HK = '../natuurkunde/hefbomen-katrollen.html';
/* De labs hebben geen kale weergave: deze delen verbergt het Presentatielab op de dia. */
var KAAL_K = 'header,.tabs,nav.niveaus,#vervolg';
var KAAL_H = 'header,nav.ol-tabs,#topics,main>nav.ol-row,main>footer';

/* ---------- tekenhulpjes (coördinaten in het viewBox, y naar beneden) ---------- */
var r1 = function (n) { return Math.round(n * 10) / 10; };
var sub = function (a, b) { return [a[0] - b[0], a[1] - b[1]]; };
var een = function (v) { var l = Math.hypot(v[0], v[1]) || 1; return [v[0] / l, v[1] / l]; };
var op = function (p, v, s) { return [p[0] + v[0] * s, p[1] + v[1] * s]; };
var pt = function (p) { return r1(p[0]) + ',' + r1(p[1]); };
var INKT = 'var(--ol-ink)';
function lijn(a, b, cls) { return '<line class="' + (cls || 'lijn') + '" x1="' + r1(a[0]) + '" y1="' + r1(a[1]) + '" x2="' + r1(b[0]) + '" y2="' + r1(b[1]) + '"/>'; }
function tekst(p, t, anker, cls) { return '<text x="' + r1(p[0]) + '" y="' + r1(p[1]) + '" text-anchor="' + (anker || 'middle') + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + t + '</text>'; }
/* een krachtpijl van a (aangrijpingspunt) naar b (pijlpunt); standaard in de vakkleur */
function kp(a, b, kleur, gestreept) {
  kleur = kleur || 'var(--vak)';
  var u = een(sub(b, a)), n = [-u[1], u[0]], e = op(b, u, -18);
  return '<line x1="' + r1(a[0]) + '" y1="' + r1(a[1]) + '" x2="' + r1(e[0]) + '" y2="' + r1(e[1]) + '" style="stroke:' + kleur + ';stroke-width:5;stroke-linecap:round' + (gestreept ? ';stroke-dasharray:12 8' : '') + '"/>' +
    '<polygon points="' + pt(b) + ' ' + pt(op(e, n, 10)) + ' ' + pt(op(e, n, -10)) + '" style="fill:' + kleur + '"/>';
}
function stip(p) { return '<circle cx="' + r1(p[0]) + '" cy="' + r1(p[1]) + '" r="6" style="fill:var(--ol-ink)"/>'; }
function F(x) { return 'F<tspan font-size="16" dy="6">' + x + '</tspan>'; }
/* maatlijn van a naar b met streepjes aan het eind en een tekst erboven */
function maat(a, b, t) {
  var u = een(sub(b, a)), n = [-u[1], u[0]];
  return lijn(a, b, 'teken') + lijn(op(a, n, -8), op(a, n, 8), 'teken') + lijn(op(b, n, -8), op(b, n, 8), 'teken') +
    tekst(op(op(a, sub(b, a), .5), n, -12), t, 'middle', 'klein');
}
/* krachtenschaal: een vast lijntje van 40 breed met de kracht (of 1 cm) erbij, zoals in Druk */
function schaalLijn(x, y, t) { return lijn([x, y], [x + 40, y], 'teken') + lijn([x, y - 7], [x, y + 7], 'teken') + lijn([x + 40, y - 7], [x + 40, y + 7], 'teken') + tekst([x + 50, y + 6], t, 'start', 'klein'); }
/* hokje voor een rechte hoek in p, tussen de richtingen naar a en naar b */
function rh(p, a, b) {
  var ua = een(sub(a, p)), ub = een(sub(b, p)), z = 14;
  return '<path class="teken" d="M' + pt(op(p, ua, z)) + 'L' + pt(op(op(p, ua, z), ub, z)) + 'L' + pt(op(p, ub, z)) + '"/>';
}
var BLOK = 'style="fill:var(--ol-bg);stroke:var(--ol-ink);stroke-width:2"';
function rect(x, y, w, h) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" ' + BLOK + '/>'; }
/* het draaipunt van een hefboom: een driehoekje onder de balk */
function draaipunt(x, y) { return '<polygon points="' + x + ',' + y + ' ' + (x - 18) + ',' + (y + 32) + ' ' + (x + 18) + ',' + (y + 32) + '" ' + BLOK + '/>' + lijn([x - 34, y + 32], [x + 34, y + 32]) + stip([x, y]); }
function balk(x1, x2, y) { return '<rect x="' + x1 + '" y="' + (y - 7) + '" width="' + (x2 - x1) + '" height="14" rx="3" ' + BLOK + '/>'; }

/* ---------- de tekeningen ---------- */
var FIG = {
  /* krachtpijl met alle onderdelen */
  pijl: { viewBox: '0 0 420 310', alt: 'Een doos op een tafel. In het midden van de doos staat het punt Z. Daar begint een pijl recht omlaag: de zwaartekracht van 30 newton. Een stippellijn door de pijl is de werklijn.',
    svg: lijn([20, 190], [400, 190]) + rect(130, 100, 120, 90) +
      lijn([190, 30], [190, 300], 'stip') + tekst([196, 48], 'werklijn', 'start', 'klein') +
      kp([190, 145], [190, 265]) + stip([190, 145]) +
      tekst([180, 140], 'Z', 'end') + tekst([8, 80], 'aangrijpingspunt', 'start', 'klein') + lijn([90, 88], [180, 138], 'teken') +
      schaalLijn(290, 40, '10 N') + tekst([206, 238], F('z') + ' = 30 N', 'start') + tekst([206, 290], 'pijlpunt: de zin', 'start', 'klein') },
  /* waar begint de pijl: lamp en doos */
  begin: { viewBox: '0 0 520 325', alt: 'Links een lamp aan een snoer. De spankracht begint waar het snoer aan de lamp vastzit en wijst omhoog. De zwaartekracht begint in het zwaartepunt Z en wijst omlaag. Rechts een doos op een tafel. De normaalkracht begint midden op het contactvlak en wijst omhoog.',
    svg: lijn([40, 20], [220, 20], 'dik') + lijn([130, 20], [130, 110]) +
      '<polygon points="130,110 95,165 165,165" ' + BLOK + '/>' +
      kp([130, 110], [130, 40]) + stip([130, 110]) + tekst([142, 70], F('s'), 'start') +
      kp([130, 145], [130, 215]) + stip([130, 145]) + tekst([120, 150], 'Z', 'end') + tekst([142, 205], F('z'), 'start') +
      lijn([300, 220], [500, 220]) + rect(340, 160, 120, 60) +
      kp([400, 220], [400, 120]) + stip([400, 220]) + tekst([412, 140], F('n'), 'start') +
      tekst([130, 285], 'lamp aan een snoer', 'middle', 'klein') + tekst([400, 285], 'doos op een tafel', 'middle', 'klein') +
      tekst([260, 316], 'krachtpijlen niet op schaal', 'middle', 'klein') },
  /* krachtenschaal */
  schaal: { viewBox: '0 0 380 200', alt: 'Een pijl van 4 centimeter naar rechts boven een liniaal. Bij de schaal 1 centimeter komt overeen met 10 newton is de pijl 40 newton.',
    svg: tekst([30, 40], 'schaal: 1 cm ≙ 10 N', 'start') +
      kp([40, 90], [280, 90]) + stip([40, 90]) + tekst([290, 98], '40 N', 'start') +
      lijn([40, 130], [340, 130]) + [0, 1, 2, 3, 4, 5].map(function (i) { var x = 40 + i * 60; return lijn([x, 130], [x, 146]) + tekst([x, 172], i, 'middle', 'klein'); }).join('') +
      tekst([350, 172], 'cm', 'start', 'klein') },
  /* resultante op één lijn: touwtrekken */
  lijn: { viewBox: '0 0 520 220', alt: 'Twee krachten op één punt: 300 newton naar rechts en 250 newton naar links. Daaronder de resulterende kracht: 50 newton naar rechts.',
    svg: kp([260, 70], [500, 70]) + kp([260, 70], [60, 70]) + stip([260, 70]) +
      tekst([380, 52], '300 N') + tekst([160, 52], '250 N') +
      kp([260, 160], [300, 160], INKT) + stip([260, 160]) + tekst([312, 168], F('res') + ' = 50 N', 'start') +
      schaalLijn(40, 160, '50 N') },
  /* kop-staartmethode */
  kopstaart: { viewBox: '0 0 360 270', alt: 'F1 is 40 newton naar rechts, F2 is 30 newton omhoog, vanuit hetzelfde punt. F2 is verschoven, zodat zijn staart op de kop van F1 staat. De resulterende kracht loopt van het begin van F1 naar de kop van de verschoven F2: 50 newton schuin omhoog.',
    svg: schaalLijn(20, 24, '1 cm ≙ 10 N') +
      kp([60, 230], [220, 230]) + kp([60, 230], [60, 110]) + kp([220, 230], [220, 110], 'var(--vak)', true) + kp([60, 230], [220, 110], INKT) + stip([60, 230]) +
      tekst([140, 258], F('1') + ' = 40 N') + tekst([50, 170], F('2'), 'end') + tekst([232, 170], F('2'), 'start') + tekst([120, 150], F('res'), 'end') },
  /* parallellogrammethode */
  para: { viewBox: '0 0 360 270', alt: 'F1 is 40 newton naar rechts, F2 is 30 newton schuin omhoog, vanuit hetzelfde punt. Door de kop van elke kracht loopt een stippellijn evenwijdig aan de andere kracht. Zo ontstaat een parallellogram. De diagonaal vanuit het aangrijpingspunt is de resulterende kracht, ongeveer 61 newton.',
    svg: schaalLijn(20, 24, '1 cm ≙ 10 N') +
      lijn([220, 230], [280, 126.1], 'stip') + lijn([120, 126.1], [280, 126.1], 'stip') +
      kp([60, 230], [220, 230]) + kp([60, 230], [120, 126.1]) + kp([60, 230], [280, 126.1], INKT) + stip([60, 230]) +
      tekst([140, 258], F('1')) + tekst([80, 160], F('2'), 'end') + tekst([215, 195], F('res'), 'start') },
  /* ontbinden */
  ontbind: { viewBox: '0 0 360 270', alt: 'Een schuine kracht F van 50 newton. Door de kop lopen stippellijnen naar de horizontale en de verticale richting. Zo vind je twee krachten: 40 newton naar rechts en 30 newton omhoog.',
    svg: schaalLijn(20, 24, '1 cm ≙ 10 N') + lijn([220, 110], [220, 230], 'stip') + lijn([220, 110], [60, 110], 'stip') +
      kp([60, 230], [220, 110], INKT) + kp([60, 230], [220, 230]) + kp([60, 230], [60, 110]) + stip([60, 230]) +
      tekst([130, 150], 'F', 'end') + tekst([140, 258], '40 N') + tekst([50, 175], '30 N', 'end') },
  /* draaipunt en arm */
  arm: { viewBox: '0 0 420 260', alt: 'Een balk met een draaipunt D. Aan het rechter uiteinde duwt een kracht F recht omlaag. De arm is de afstand van D tot de werklijn van F.',
    svg: balk(30, 390, 140) + draaipunt(120, 147) + tekst([100, 135], 'D', 'end') +
      kp([350, 140], [350, 235]) + stip([350, 140]) + tekst([362, 220], 'F', 'start') + tekst([20, 30], 'krachtpijlen niet op schaal', 'start', 'klein') +
      maat([120, 95], [350, 95], 'arm') + lijn([120, 105], [120, 125], 'stip') + lijn([350, 105], [350, 125], 'stip') },
  /* schuine kracht: arm loodrecht op de werklijn */
  schuin: { viewBox: '0 0 440 300', alt: 'Een balk met draaipunt D. Aan het rechter uiteinde trekt een kracht F schuin omlaag. De werklijn is verlengd met een stippellijn. De arm loopt van D loodrecht naar de werklijn.',
    svg: balk(30, 400, 160) + draaipunt(120, 167) + tekst([104, 150], 'D', 'end') +
      lijn([265, 34.4], [415, 294.2], 'stip') +
      kp([340, 160], [400, 263.9]) + stip([340, 160]) + tekst([408, 230], 'F', 'start') +
      '<line x1="120" y1="160" x2="285" y2="64.7" style="stroke:var(--ol-ink);stroke-width:4"/>' + rh([285, 64.7], [120, 160], [340, 160]) +
      tekst([190, 95], 'arm', 'end') + tekst([20, 290], 'krachtpijlen niet op schaal', 'start', 'klein') },
  /* wip in evenwicht */
  wip: { viewBox: '0 0 420 260', alt: 'Een wip met het draaipunt D in het midden. Links, 2 meter van D, duwt 300 newton omlaag. Rechts, 1 meter van D, duwt 600 newton omlaag.',
    svg: balk(30, 390, 130) + draaipunt(210, 137) + tekst([210, 200], 'D') +
      maat([90, 85], [210, 85], '2 m') + maat([210, 85], [270, 85], '1 m') +
      kp([90, 130], [90, 190]) + stip([90, 130]) + tekst([80, 185], '300 N', 'end') +
      kp([270, 130], [270, 250]) + stip([270, 130]) + tekst([282, 235], '600 N', 'start') + schaalLijn(290, 30, '200 N') },
  /* vaste en losse katrol */
  katrol: { viewBox: '0 0 480 335', alt: 'Links een vaste katrol aan het plafond. Het touw loopt over de katrol. Aan de ene kant hangt de last, aan de andere kant trek je omlaag. Rechts een losse katrol. Het touw zit vast aan het plafond, loopt onder de katrol door en weer omhoog. De last hangt aan de katrol. Twee touwdelen dragen de last.',
    svg: lijn([20, 20], [460, 20], 'dik') +
      /* vaste katrol */
      lijn([110, 20], [110, 70]) + '<circle cx="110" cy="70" r="30" class="lijn"/>' + stip([110, 70]) +
      '<path class="lijn" d="M80,70 A30,30 0 0 1 140,70"/>' + lijn([80, 70], [80, 190]) + rect(55, 190, 50, 45) + tekst([80, 220], 'last', 'middle', 'klein') +
      lijn([140, 70], [140, 180]) + kp([140, 180], [140, 260]) + tekst([152, 245], 'F', 'start') +
      tekst([110, 300], 'vaste katrol', 'middle', 'klein') +
      /* losse katrol */
      lijn([300, 20], [300, 170]) + '<circle cx="330" cy="170" r="30" class="lijn"/>' + stip([330, 170]) +
      '<path class="lijn" d="M300,170 A30,30 0 0 0 360,170"/>' + lijn([360, 170], [360, 110]) + kp([360, 110], [360, 40]) + tekst([372, 80], 'F', 'start') +
      lijn([330, 200], [330, 225]) + rect(305, 225, 50, 45) + tekst([330, 255], 'last', 'middle', 'klein') +
      tekst([395, 300], 'losse katrol', 'middle', 'klein') + tekst([240, 326], 'krachtpijlen niet op schaal', 'middle', 'klein') },
  /* takel met vier dragende touwdelen */
  takel: { viewBox: '0 0 420 345', alt: 'Een takel. Bovenaan hangt een blok met twee vaste katrollen, onderaan een blok met twee losse katrollen en de last. Tussen de blokken lopen vier touwdelen, genummerd 1 tot en met 4. Het losse eind van het touw loopt omlaag naar de hand.',
    svg: lijn([120, 14], [380, 14], 'dik') + lijn([250, 14], [250, 34]) + rect(160, 34, 190, 22) +
      '<circle cx="190" cy="66" r="20" class="lijn"/><circle cx="270" cy="66" r="20" class="lijn"/>' + stip([190, 66]) + stip([270, 66]) +
      '<path class="lijn" d="M170,66 A20,20 0 0 1 210,66 M250,66 A20,20 0 0 1 290,66"/>' +
      '<circle cx="230" cy="200" r="20" class="lijn"/><circle cx="310" cy="200" r="20" class="lijn"/>' + stip([230, 200]) + stip([310, 200]) +
      '<path class="lijn" d="M210,200 A20,20 0 0 0 250,200 M290,200 A20,20 0 0 0 330,200"/>' +
      lijn([210, 66], [210, 200]) + lijn([250, 66], [250, 200]) + lijn([290, 66], [290, 200]) + lijn([330, 56], [330, 200]) +
      rect(215, 220, 110, 16) + lijn([270, 236], [270, 252]) + rect(235, 252, 70, 50) + tekst([270, 284], 'last', 'middle', 'klein') +
      tekst([222, 140], '1', 'start', 'klein') + tekst([262, 140], '2', 'start', 'klein') + tekst([302, 140], '3', 'start', 'klein') + tekst([342, 140], '4', 'start', 'klein') +
      lijn([170, 66], [170, 230]) + kp([170, 230], [170, 310]) + tekst([158, 290], F('trek'), 'end') + tekst([20, 338], 'krachtpijlen niet op schaal', 'start', 'klein') }
};
function fig(naam, extra) { var f = FIG[naam], o = { viewBox: f.viewBox, svg: f.svg, alt: f.alt }; for (var k in extra) o[k] = extra[k]; return o; }

PRESENTATIELAB.add({
  id: 'krachten', vak: 'natuurkunde', titel: 'Krachten, hefbomen en katrollen', jaren: [3, 4],
  omschrijving: 'Krachten tekenen met een krachtenschaal, krachten samenstellen en ontbinden, en rekenen met hefbomen en katrollen. Met de krachtenlabs live op het bord.',
  toets: 'krachten',
  leerdoelen: [
    { id: 'begrip',     t: 'Je kent krachtbegrippen en krachtsoorten.', lab: [KT + '#uitleg', 'Oefen krachtbegrippen'] },
    { id: 'pijlen',     t: 'Je kunt aangrijpingspunt, richting, zin en grootte weergeven.', lab: [KT + '#niveau4', 'Oefen krachtpijlen'] },
    { id: 'schalen',    t: 'Je kunt met een krachtenschaal rekenen en tekenen.', lab: [KT + '#niveau5', 'Oefen meten en schalen'] },
    { id: 'resultante', t: 'Je kunt krachten samenstellen, ontbinden en evenwicht beoordelen.', lab: [KS + '#kopstaart', 'Oefen krachten samenstellen'] },
    { id: 'momenten',   t: 'Je kunt momenten en hefbomen berekenen.', lab: [HK, 'Oefen hefbomen'] },
    { id: 'katrollen',  t: 'Je kunt krachten, afstanden en arbeid bij ideale takels bepalen.', lab: [HK, 'Oefen takels'] }
  ],
  dias: [

    /* ---------- 1. krachtbegrippen en krachtsoorten ---------- */
    { ld: 'begrip', titel: 'Wat doet een kracht?', stap: true,
      tekst: 'Een kracht zie je niet. Je ziet wel wat een kracht doet.',
      punten: ['Een kracht kan de <b>vorm</b> van een voorwerp veranderen. Een bal wordt plat als je erop staat.', 'Een kracht kan de <b>snelheid</b> veranderen. Een fiets gaat harder als je trapt.', 'Een kracht kan de <b>richting</b> van een beweging veranderen. Een voetballer kopt de bal weg.'],
      na: 'De eenheid van kracht is de <b>newton</b> (N).' },
    { ld: 'begrip', titel: 'Een kracht werkt van iets op iets',
      regel: 'Vraag je steeds af: <b>wie</b> oefent de kracht uit, en <b>op welk voorwerp</b>?',
      tekst: '<b>Voorbeeld:</b> een appel valt van de boom. De aarde trekt aan de appel. Dat is de zwaartekracht van de aarde op de appel.' },
    { ld: 'begrip', titel: 'Krachtsoorten', stap: true,
      tabel: { kop: ['kracht', 'wie oefent hem uit?', 'voorbeeld'], rijen: [
        ['zwaartekracht <i>F</i><sub>z</sub>', 'de aarde', 'een appel valt omlaag'],
        ['normaalkracht <i>F</i><sub>n</sub>', 'de ondergrond duwt terug', 'een tafel houdt een boek omhoog'],
        ['spankracht <i>F</i><sub>s</sub>', 'een touw of kabel', 'een lamp hangt aan een snoer'],
        ['veerkracht <i>F</i><sub>v</sub>', 'een veer die is uitgerekt of ingedrukt', 'een trampoline duwt je omhoog'],
        ['wrijvingskracht <i>F</i><sub>w</sub>', 'de ondergrond of de lucht', 'een fiets remt af'],
        ['spierkracht', 'je spieren', 'je duwt een kar']] } },
    { ld: 'begrip', titel: 'Massa of zwaartekracht?', stap: true,
      punten: ['<b>Massa</b> zegt hoeveel stof iets bevat. Eenheid: kilogram (kg).', 'De <b>zwaartekracht</b> is een kracht. Eenheid: newton (N).', 'Op aarde trekt de zwaartekracht aan elke kilogram met 10 N.'],
      regel: '<i>F</i><sub>z</sub> = <i>m</i> × <i>g</i> &nbsp;&nbsp; met <i>g</i> = 10 N/kg',
      na: '<b>Voorbeeld:</b> een tas van 3 kg. <i>F</i><sub>z</sub> = 3 × 10 = 30 N.' },
    { ld: 'begrip', titel: 'Welke krachten?',
      vraag: ['Een boek ligt stil op een tafel. Welke twee krachten werken op het boek?', 'De zwaartekracht: de aarde trekt het boek omlaag. De normaalkracht: de tafel duwt het boek omhoog.'] },
    { ld: 'begrip', titel: 'Reken uit',
      vraag: ['Een pak melk heeft een massa van 1,5 kg. Hoe groot is de zwaartekracht?', '<i>F</i><sub>z</sub> = <i>m</i> × <i>g</i> = 1,5 × 10 = 15 N.'] },

    /* ---------- 2. krachtpijlen ---------- */
    { ld: 'pijlen', titel: 'Een kracht teken je als een pijl', stap: true,
      punten: ['De pijl begint op het <b>aangrijpingspunt</b>: de plek waar de kracht werkt.', 'De <b>werklijn</b> geeft de richting aan, bijvoorbeeld verticaal.', 'De pijlpunt geeft de <b>zin</b> aan: waar de kracht heen wijst, bijvoorbeeld omlaag.', 'De <b>lengte</b> laat zien hoe groot de kracht is.'],
      figuur: fig('pijl') },
    { ld: 'pijlen', titel: 'Waar begint de pijl?', stap: true,
      punten: ['<b>Zwaartekracht</b>: in het zwaartepunt Z. Bij een gelijkmatig voorwerp is dat het midden.', '<b>Spankracht</b>: waar het touw of snoer vastzit.', '<b>Normaalkracht</b>: midden op het vlak waar het voorwerp op staat.'],
      figuur: fig('begin', { groot: true }) },
    { ld: 'pijlen', titel: 'Richting en zin', stap: true,
      punten: ['De <b>richting</b> is de stand van de werklijn: verticaal, horizontaal of schuin.', 'De <b>zin</b> is de kant waar de pijl heen wijst: omhoog, omlaag, naar links of naar rechts.'],
      na: '<b>Voorbeeld:</b> de zwaartekracht heeft altijd een verticale richting. De zin is omlaag.' },
    { ld: 'pijlen', titel: 'Kijk hoe je een kracht tekent',
      tekst: 'Klik op Afspelen in het lab. De uitleg loopt stap voor stap.',
      live: { src: KT + '#uitleg', kaal: KAAL_K, titel: 'Krachten tekenen: uitleg', h: 640, open: KT + '#uitleg', breed: true } },
    { ld: 'pijlen', titel: 'Waar begint de pijl?',
      vraag: ['Een kind trekt een slee met een touw naar rechts. Waar begint de pijl van de spankracht? Wat zijn de richting en de zin?', 'De pijl begint waar het touw aan de slee vastzit. De richting is horizontaal (als het touw horizontaal loopt). De zin is naar rechts.'] },
    { ld: 'pijlen', titel: 'Welke zin?',
      vraag: ['Een ballon zweeft in de lucht. De opwaartse kracht houdt hem omhoog. Wat zijn de richting en de zin van die kracht?', 'De richting is verticaal. De zin is omhoog.'] },

    /* ---------- 3. krachtenschaal ---------- */
    { ld: 'schalen', titel: 'De krachtenschaal', stap: true,
      regel: 'schaal: 1 cm ≙ 10 N',
      punten: ['Het teken ≙ betekent: komt overeen met.', 'Elke centimeter pijl is dan 10 N.', 'Een pijl van 4 cm is dus 4 × 10 = 40 N.'],
      figuur: fig('schaal') },
    { ld: 'schalen', titel: 'Van kracht naar pijl', stap: true,
      tekst: 'Teken de zwaartekracht op een tas van 3 kg. Schaal: 1 cm ≙ 10 N.',
      som: [['<i>F</i><sub>z</sub> = 3 × 10 = 30 N', '', 'Reken eerst de kracht uit.'], ['lengte = 30 : 10 = 3 cm', '', 'Deel de kracht door de schaal.'], ['pijl van 3 cm, omlaag, vanuit Z', '', 'Teken de pijl met de geodriehoek.']] },
    { ld: 'schalen', titel: 'Van pijl naar kracht', stap: true,
      tekst: 'Je meet een pijl van 4,5 cm. De schaal is 1 cm ≙ 20 N.',
      som: [['<i>F</i> = lengte × schaal', '', 'Schrijf op wat je doet.'], ['<i>F</i> = 4,5 × 20', '', 'Vul in.'], ['<i>F</i> = 90 N', '', 'Reken uit, met de eenheid.']] },
    { ld: 'schalen', titel: 'Lengte en kracht',
      tekst: 'Verander de schaal of de kracht. Kijk wat er met de pijl gebeurt.',
      live: { src: KT + '#vrij', kaal: KAAL_K, titel: 'Krachten tekenen: vrij proberen', h: 640, open: KT + '#vrij', breed: true } },
    { ld: 'schalen', titel: 'Hoe lang wordt de pijl?',
      vraag: ['Een kracht is 250 N. De schaal is 1 cm ≙ 50 N. Hoe lang teken je de pijl?', '250 : 50 = 5 cm.'] },
    { ld: 'schalen', titel: 'Hoe groot is de kracht?',
      vraag: ['Een pijl is 6 cm lang. De schaal is 1 cm ≙ 5 N. Hoe groot is de kracht?', '6 × 5 = 30 N.'] },

    /* ---------- 4. krachten samenstellen ---------- */
    { ld: 'resultante', titel: 'De resulterende kracht', stap: true,
      regel: 'Werken er meer krachten op een voorwerp? Dan kun je ze vervangen door één kracht: de <b>resulterende kracht</b> <i>F</i><sub>res</sub>.',
      punten: ['Zelfde richting, zelfde zin: tel de krachten op.', 'Zelfde richting, tegengestelde zin: trek ze van elkaar af. <i>F</i><sub>res</sub> wijst dezelfde kant op als de grootste kracht.'] },
    { ld: 'resultante', titel: 'Krachten op één lijn', stap: true,
      tekst: 'Bij touwtrekken trekt team A met 300 N naar rechts. Team B trekt met 250 N naar links.',
      som: [['<i>F</i><sub>res</sub> = 300 − 250', '', 'Tegengestelde zin: aftrekken.'], ['<i>F</i><sub>res</sub> = 50 N naar rechts', '', 'De zin van de grootste kracht.']],
      figuur: fig('lijn') },
    { ld: 'resultante', titel: 'Evenwicht', stap: true,
      punten: ['Is de resulterende kracht 0 N? Dan zijn de krachten in <b>evenwicht</b>.', 'De snelheid verandert dan niet. Het voorwerp blijft stil staan, of beweegt even snel in een rechte lijn door.', '<b>Voorbeeld:</b> een lamp hangt stil. De spankracht omhoog is even groot als de zwaartekracht omlaag.'] },
    { ld: 'resultante', titel: 'Schuine krachten: kop-staartmethode', stap: true,
      punten: ['Teken <i>F</i><sub>1</sub>.', 'Verschuif <i>F</i><sub>2</sub>, zonder te draaien. Zet de staart van <i>F</i><sub>2</sub> op de kop van <i>F</i><sub>1</sub>.', '<i>F</i><sub>res</sub> loopt van de staart van <i>F</i><sub>1</sub> naar de kop van <i>F</i><sub>2</sub>.', 'Meet <i>F</i><sub>res</sub> en reken om met de schaal: 5 cm ≙ 50 N.'],
      figuur: fig('kopstaart') },
    { ld: 'resultante', titel: 'Schuine krachten: parallellogram', stap: true,
      punten: ['Teken beide krachten vanuit hetzelfde aangrijpingspunt.', 'Trek door de kop van <i>F</i><sub>1</sub> een lijn evenwijdig aan <i>F</i><sub>2</sub>.', 'Trek door de kop van <i>F</i><sub>2</sub> een lijn evenwijdig aan <i>F</i><sub>1</sub>.', 'De diagonaal vanuit het aangrijpingspunt is <i>F</i><sub>res</sub>. Meet hem en reken om met de schaal.'],
      figuur: fig('para') },
    { ld: 'resultante', titel: 'Kop-staart in het lab',
      tekst: 'Klik op Afspelen. Kijk hoe de kracht gekloond en verschoven wordt.',
      live: { src: KS + '#kopstaart', kaal: KAAL_K, klik: '#tab-uitleg', titel: 'Krachten samenstellen: uitleg kop-staartmethode', h: 640, open: KS + '#kopstaart', breed: true } },
    { ld: 'resultante', titel: 'Ontbinden', stap: true,
      punten: ['Ontbinden is samenstellen andersom: je splitst één kracht in twee krachten.', 'De twee richtingen zijn gegeven, bijvoorbeeld horizontaal en verticaal.', 'Trek door de kop van <i>F</i> lijnen evenwijdig aan die richtingen.', 'Waar de lijnen de richtingen raken, eindigen de twee krachten.'],
      figuur: fig('ontbind') },
    { ld: 'resultante', titel: 'Reken uit',
      vraag: ['Op een kist werkt 120 N omhoog en 80 N omlaag. Hoe groot is de resulterende kracht? Welke kant wijst hij op?', '<i>F</i><sub>res</sub> = 120 − 80 = 40 N. Hij wijst omhoog.'] },
    { ld: 'resultante', titel: 'Evenwicht?',
      vraag: ['Een auto rijdt met een constante snelheid van 80 km/h over een rechte weg. Wat weet je van de resulterende kracht?', 'Die is 0 N. De snelheid en de richting veranderen niet, dus de krachten zijn in evenwicht.'] },

    /* ---------- 5. momenten en hefbomen ---------- */
    { ld: 'momenten', titel: 'Draaipunt en arm', stap: true,
      punten: ['Een <b>hefboom</b> is een staaf die kan draaien om een <b>draaipunt</b> D.', 'De <b>arm</b> is de afstand van het draaipunt tot de werklijn van de kracht.', 'De arm meet je altijd <b>loodrecht</b> op de werklijn.'],
      figuur: fig('arm') },
    { ld: 'momenten', titel: 'Het moment', stap: true,
      regel: 'moment = kracht × arm &nbsp;&nbsp; <b><i>M</i> = <i>F</i> × <i>l</i></b>',
      punten: ['<i>F</i> is de kracht in newton (N). <i>l</i> is de arm in meter (m).', 'De eenheid van het moment is <b>newtonmeter</b> (N·m).', 'Hoe groter het moment, hoe sterker de kracht de hefboom laat draaien.', 'Een moment draait <b>linksom</b> of <b>rechtsom</b>.'] },
    { ld: 'momenten', titel: 'Voorbeeld: een steeksleutel', stap: true,
      tekst: 'Je duwt met 40 N op een steeksleutel. De arm is 0,25 m.',
      som: [['<i>M</i> = <i>F</i> × <i>l</i>', '', 'Schrijf de formule op.'], ['<i>M</i> = 40 × 0,25', '', 'Vul in, de arm in meter.'], ['<i>M</i> = 10 N·m', '', 'Reken uit, met de eenheid.']],
      na: 'Pak je de sleutel verder van de bout vast? Dan wordt de arm langer en heb je minder kracht nodig.' },
    { ld: 'momenten', titel: 'Een schuine kracht', stap: true,
      punten: ['Werkt de kracht schuin? Verleng dan de werklijn met een stippellijn.', 'Teken vanuit D een lijn die <b>loodrecht</b> op de werklijn staat.', 'Die lijn is de arm. Hij is korter dan de afstand langs de balk.'],
      figuur: fig('schuin') },
    { ld: 'momenten', titel: 'De momentenwet', stap: true,
      regel: 'In evenwicht: som van de momenten linksom = som van de momenten rechtsom',
      punten: ['Bij twee krachten: <i>F</i><sub>1</sub> × <i>l</i><sub>1</sub> = <i>F</i><sub>2</sub> × <i>l</i><sub>2</sub>.', 'Gebruik voor beide armen dezelfde eenheid.'],
      figuur: fig('wip') },
    { ld: 'momenten', titel: 'Voorbeeld: een wip', stap: true,
      tekst: 'Een kind duwt met 300 N op 2 m van het draaipunt. Waar moet de vader (600 N) zitten?',
      som: [['300 × 2 = 600 × <i>l</i><sub>2</sub>', '', 'Linksom = rechtsom.'], ['600 = 600 × <i>l</i><sub>2</sub>', '', 'Reken links uit.'], ['<i>l</i><sub>2</sub> = 600 : 600 = 1 m', '', 'Deel door 600.']] },
    { ld: 'momenten', titel: 'Hefboom in evenwicht',
      tekst: 'Klik op Afspelen. Kijk hoe de momenten links en rechts gelijk worden.',
      live: { src: HK, kaal: KAAL_H, klik: '#topics [data-topic="2"]', titel: 'Hefbomen en katrollen: uitleg hefboom in evenwicht', h: 720, open: HK, breed: true } },
    { ld: 'momenten', titel: 'Werktuigen', stap: true,
      punten: ['Veel gereedschap is een hefboom: een flessenopener, een steeksleutel, een koevoet.', 'Een snoeischaar en een notenkraker zijn <b>dubbele hefbomen</b>: twee hefbomen met één draaipunt.', 'Steeds geldt: een lange arm voor je hand, een korte arm voor de last. Dan heb je weinig kracht nodig.'] },
    { ld: 'momenten', titel: 'De balk weegt mee', stap: true,
      punten: ['Een balk heeft zelf ook een massa. De zwaartekracht op de balk werkt in het zwaartepunt Z.', 'Bij een rechte balk die overal even dik is, ligt Z in het midden.', 'Ligt Z niet in het draaipunt? Dan heeft het gewicht van de balk ook een moment. Tel dat mee.'] },
    { ld: 'momenten', titel: 'Reken uit',
      vraag: ['Met een koevoet til je een steen op. De steen duwt met 600 N op 0,10 m van het draaipunt. Jouw hand zit op 1,20 m. Hoeveel kracht heb je nodig?', '600 × 0,10 = <i>F</i> × 1,20. Dus 60 = <i>F</i> × 1,20 en <i>F</i> = 60 : 1,20 = 50 N.'] },
    { ld: 'momenten', titel: 'Leg uit',
      vraag: ['Waarom zit de deurklink ver van de scharnieren?', 'De scharnieren zijn het draaipunt. Ver ervandaan is de arm lang. Dan heb je minder kracht nodig voor hetzelfde moment.'] },

    /* ---------- 6. katrollen en takels ---------- */
    { ld: 'katrollen', titel: 'Vaste en losse katrol', stap: true,
      punten: ['Een <b>vaste katrol</b> hangt vast. Hij verandert alleen de richting. Je kracht is even groot als de last.', 'Een <b>losse katrol</b> gaat mee omhoog. Twee touwdelen dragen de last. Je kracht is de helft van de last.'],
      figuur: fig('katrol') },
    { ld: 'katrollen', titel: 'De takel', stap: true,
      regel: '<i>F</i><sub>trek</sub> = <i>F</i><sub>last</sub> : <i>n</i>',
      punten: ['Een <b>takel</b> is een combinatie van vaste en losse katrollen.', '<i>n</i> is het aantal <b>dragende touwdelen</b>: de touwdelen die het losse blok omhoog houden.', 'Het losse eind waar je aan trekt, telt niet mee.'],
      figuur: fig('takel') },
    { ld: 'katrollen', titel: 'Minder kracht, meer touw', stap: true,
      regel: '<i>s</i><sub>touw</sub> = <i>n</i> × <i>h</i>',
      punten: ['Gaat de last 1 m omhoog? Dan wordt elk dragend touwdeel 1 m korter.', 'Bij 4 dragende touwdelen trek je dus 4 m touw binnen.'] },
    { ld: 'katrollen', titel: 'Voorbeeld: een takel', stap: true,
      tekst: 'Een takel heeft 4 dragende touwdelen. De last is 800 N. Je hijst de last 2 m omhoog.',
      som: [['<i>F</i><sub>trek</sub> = 800 : 4 = 200 N', '', 'De kracht wordt 4 keer kleiner.'], ['<i>s</i><sub>touw</sub> = 4 × 2 = 8 m', '', 'De touwlengte wordt 4 keer groter.']] },
    { ld: 'katrollen', titel: 'Arbeid: niets gratis', stap: true,
      regel: 'arbeid = kracht × afstand &nbsp;&nbsp; <b><i>W</i> = <i>F</i> × <i>s</i></b> &nbsp; in joule (J)',
      som: [['met takel: 200 N × 8 m = 1600 J', '', 'Kleine kracht, lange afstand.'], ['zonder takel: 800 N × 2 m = 1600 J', '', 'Grote kracht, korte afstand.']],
      na: 'Een takel maakt de kracht kleiner, maar niet de arbeid. We rekenen hier zonder wrijving en zonder de massa van touw en katrollen: een <b>ideale</b> takel.' },
    { ld: 'katrollen', titel: 'Een takel in het lab',
      tekst: 'Klik op Afspelen. Tel mee: hoeveel touwdelen dragen de last?',
      live: { src: HK, kaal: KAAL_H, klik: '#topics [data-topic="5"]', titel: 'Hefbomen en katrollen: uitleg katrollen en takels', h: 720, open: HK, breed: true } },
    { ld: 'katrollen', titel: 'Reken uit',
      vraag: ['Een takel heeft 3 dragende touwdelen. De last is 600 N. Hoeveel kracht heb je nodig? Hoeveel touw trek je binnen als de last 1,5 m stijgt?', '<i>F</i><sub>trek</sub> = 600 : 3 = 200 N. <i>s</i><sub>touw</sub> = 3 × 1,5 = 4,5 m.'] },
    { ld: 'katrollen', titel: 'Leg uit',
      vraag: ['Een vaste katrol aan een vlaggenmast spaart geen kracht. Waarom is hij toch handig?', 'Hij verandert de richting. Je trekt omlaag en de vlag gaat omhoog. Je hoeft niet in de mast te klimmen.'] }
  ]
});
})();
