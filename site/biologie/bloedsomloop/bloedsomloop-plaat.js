/* Bloedsomlooplab – het schema van de dubbele bloedsomloop (eigen tekening, naar het bordschema van JT).
   Drie niveaus:
     bb  – longen, hart en lichaam (longslagader, longader, aorta, holle ader)
     k   – kader: + lever, darm, nieren, benen (nummers 1–8 en 11–14)
     tl  – theoretische leerweg: + hoofd (9 hoofdslagader, 10 hoofdader)
   Links in de tekening lopen de aders terug naar het hart, rechts de slagaders.
   Net als op het bord zit de rechterhelft van het hart (RB, RK) links in de tekening. */
(function () {
'use strict';

var D = {
  'hoofd':   {naam: 'hoofd', soort: 'orgaan', y: 60, niv: 'tl', tekst: 'In de haarvaten van je hoofd en hersenen geeft het bloed zuurstof en voedingsstoffen af. Het neemt koolstofdioxide en afvalstoffen mee.'},
  'longen':  {naam: 'longen', soort: 'orgaan', niv: 'bb k tl', tekst: 'In de haarvaten rond de longblaasjes neemt het bloed zuurstof op. Koolstofdioxide gaat uit het bloed naar de longblaasjes. Je ademt het uit. Het bloed wordt hier zuurstofrijk.'},
  'lichaam': {naam: 'lichaam', soort: 'orgaan', y: 465, niv: 'bb', tekst: 'In de haarvaten van al je organen geeft het bloed zuurstof en voedingsstoffen af aan de cellen. Het neemt koolstofdioxide en afvalstoffen mee. Het bloed wordt hier zuurstofarm.'},
  'lever':   {naam: 'lever', soort: 'orgaan', y: 433, niv: 'k tl', tekst: 'De lever krijgt bloed uit de leverslagader én uit de poortader. Het bloed uit de poortader zit vol voedingsstoffen uit de darmen. De lever controleert dat bloed: ze slaat stoffen op en maakt giftige stoffen onschadelijk.'},
  'darm':    {naam: 'darm', soort: 'orgaan', y: 523, niv: 'k tl', tekst: 'In de darm neemt het bloed voedingsstoffen op. Dat bloed gaat niet meteen terug naar het hart, maar eerst via de poortader naar de lever.'},
  'nieren':  {naam: 'nieren', soort: 'orgaan', y: 613, niv: 'k tl', tekst: 'De nieren filteren afvalstoffen, overtollig zout en water uit het bloed. Daar maken ze urine van.'},
  'benen':   {naam: 'benen', soort: 'orgaan', y: 713, niv: 'k tl', tekst: 'In de haarvaten van je benen geeft het bloed zuurstof en voedingsstoffen af aan de spieren. Het neemt koolstofdioxide en afvalstoffen mee.'},

  'aorta':         {nr: 1, naam: 'aorta', soort: 'slagader', o2: 'rijk', niv: 'bb k tl', van: 'linkerkamer', naar: 'alle organen, behalve de longen', extra: 'De aorta is de grootste slagader. Ze vertakt zich in slagaders naar alle organen. Ook wel: lichaamsslagader. De naam is een uitzondering op de regel.'},
  'leverslagader': {nr: 2, naam: 'leverslagader', soort: 'slagader', o2: 'rijk', y: 433, niv: 'k tl', van: 'aorta', naar: 'lever'},
  'darmslagader':  {nr: 3, naam: 'darmslagader', soort: 'slagader', o2: 'rijk', y: 523, niv: 'k tl', van: 'aorta', naar: 'darm'},
  'nierslagader':  {nr: 4, naam: 'nierslagader', soort: 'slagader', o2: 'rijk', y: 613, niv: 'k tl', van: 'aorta', naar: 'nieren', extra: 'Het bloed in de nierslagader bevat nog veel afvalstoffen. De nieren halen ze eruit.'},
  'beenslagader':  {nr: 5, naam: 'beenslagader', soort: 'slagader', o2: 'rijk', y: 713, niv: 'k tl', van: 'aorta', naar: 'benen'},
  'leverader':     {nr: 6, naam: 'leverader', soort: 'ader', o2: 'arm', y: 433, niv: 'k tl', van: 'lever', naar: 'holle ader'},
  'nierader':      {nr: 7, naam: 'nierader', soort: 'ader', o2: 'arm', y: 613, niv: 'k tl', van: 'nieren', naar: 'holle ader', extra: 'Het bloed in de nierader is schoon: de nieren hebben de afvalstoffen eruit gehaald.'},
  'beenader':      {nr: 8, naam: 'beenader', soort: 'ader', o2: 'arm', y: 713, niv: 'k tl', van: 'benen', naar: 'holle ader', extra: 'In de beenaders zitten veel kleppen. Het bloed moet hier omhoog, tegen de zwaartekracht in.'},
  'hoofdslagader': {nr: 9, naam: 'hoofdslagader', soort: 'slagader', o2: 'rijk', y: 60, niv: 'tl', van: 'aorta', naar: 'hoofd', extra: 'In het boek heet hij halsslagader. Je voelt hem kloppen in je hals.'},
  'hoofdader':     {nr: 10, naam: 'hoofdader', soort: 'ader', o2: 'arm', y: 60, niv: 'tl', van: 'hoofd', naar: 'rechterboezem', extra: 'In het boek heet hij halsader. Hij komt uit in de bovenste holle ader.'},
  'holle-ader':    {nr: 11, naam: 'holle ader', soort: 'ader', o2: 'arm', niv: 'bb k tl', van: 'het lichaam', naar: 'rechterboezem', extra: 'De holle ader is de grootste ader. Ook wel: lichaamsader. Eigenlijk zijn er twee: de bovenste holle ader (van hoofd en armen) en de onderste holle ader (van de rest van je lichaam). De naam is een uitzondering op de regel.'},
  'longslagader':  {nr: 12, naam: 'longslagader', soort: 'slagader', o2: 'arm', niv: 'bb k tl', van: 'rechterkamer', naar: 'longen', extra: 'Uitzondering: de longslagader is een slagader met zuurstofarm bloed.'},
  'longader':      {nr: 13, naam: 'longader', soort: 'ader', o2: 'rijk', niv: 'bb k tl', van: 'longen', naar: 'linkerboezem', extra: 'Uitzondering: de longader is een ader met zuurstofrijk bloed.'},
  'poortader':     {nr: 14, naam: 'poortader', soort: 'ader', o2: 'arm', niv: 'k tl', van: 'darm', naar: 'lever', extra: 'De poortader vervoert voedselrijk bloed van de darm naar de lever. Het is de enige ader die niet naar het hart gaat. De naam is een uitzondering op de regel.'},

  'rechterboezem': {naam: 'rechterboezem', kort: 'RB', soort: 'hartdeel', o2: 'arm', niv: 'bb k tl', tekst: 'De rechterboezem ontvangt zuurstofarm bloed uit de holle ader en pompt het naar de rechterkamer.'},
  'rechterkamer':  {naam: 'rechterkamer', kort: 'RK', soort: 'hartdeel', o2: 'arm', niv: 'bb k tl', tekst: 'De rechterkamer pompt zuurstofarm bloed via de longslagader naar de longen.'},
  'linkerboezem':  {naam: 'linkerboezem', kort: 'LB', soort: 'hartdeel', o2: 'rijk', niv: 'bb k tl', tekst: 'De linkerboezem ontvangt zuurstofrijk bloed uit de longader en pompt het naar de linkerkamer.'},
  'linkerkamer':   {naam: 'linkerkamer', kort: 'LK', soort: 'hartdeel', o2: 'rijk', niv: 'bb k tl', tekst: 'De linkerkamer pompt zuurstofrijk bloed via de aorta naar het hele lichaam. Ze heeft de dikste wand, want ze moet het hardst pompen.'}
};
Object.keys(D).forEach(function (k) { D[k].id = k; });
function heeft(id, niv) { return D[id].niv.split(' ').indexOf(niv) >= 0; }
function delen(niv) { return Object.keys(D).filter(function (id) { return heeft(id, niv); }); }

/* waar kan het bloed heen? */
function volgt(niv) {
  var v = {
    'rechterboezem': ['rechterkamer'], 'rechterkamer': ['longslagader'], 'longslagader': ['longen'], 'longen': ['longader'],
    'longader': ['linkerboezem'], 'linkerboezem': ['linkerkamer'], 'linkerkamer': ['aorta'],
    'hoofdslagader': ['hoofd'], 'hoofd': ['hoofdader'], 'hoofdader': ['rechterboezem'],
    'leverslagader': ['lever'], 'lever': ['leverader'], 'leverader': ['holle-ader'],
    'darmslagader': ['darm'], 'darm': ['poortader'], 'poortader': ['lever'],
    'nierslagader': ['nieren'], 'nieren': ['nierader'], 'nierader': ['holle-ader'],
    'beenslagader': ['benen'], 'benen': ['beenader'], 'beenader': ['holle-ader'],
    'holle-ader': ['rechterboezem'], 'lichaam': ['holle-ader']
  };
  v.aorta = niv === 'bb' ? ['lichaam'] : ['hoofdslagader', 'leverslagader', 'darmslagader', 'nierslagader', 'beenslagader'].filter(function (id) { return heeft(id, niv); });
  return v;
}

/* ---------- maten ---------- */
var XA = 490, XV = 110, OX1 = 230, OX2 = 370;
/* één hart met vier vakken: boezems boven, kamers onder, het tussenschot in het midden */
var RB = [190, 236, 300, 296], LB = [300, 236, 410, 296], RK = [190, 296, 300, 356], LK = [300, 296, 410, 356];
var XL = 152, YL = 336;   // de longslagader gaat links langs het hart omhoog
var LONG = [205, 140, 395, 196];
var DARM = [250, 500, 390, 546];
var YA = 330;            // aorta en longslagader verlaten het hart op deze hoogte
var YHO = 250, YHA = 272; // hoofdader en holle ader komen de rechterboezem in

function haarvat(y) { return [[OX2, y], [338, y - 8], [300, y + 8], [262, y - 8], [OX1, y]]; }
function pts(id, vorige, niv) {
  var d = D[id], y = d.y, py = vorige ? vorige[1] : 0;
  switch (id) {
    case 'rechterboezem': return [[RB[0], vorige && vorige[1] < 261 ? YHO : YHA], [215, 263], [215, RB[3] - 2]];
    case 'rechterkamer':  return [[215, RK[1] + 2], [215, YL], [RK[0], YL]];
    case 'longslagader':  return [[RK[0], YL], [XL, YL], [XL, 214], [245, 214], [245, LONG[3]]];
    case 'longen':        return [[245, LONG[3]], [245, 178], [282, 160], [318, 180], [355, 160], [LONG[2], 168]];
    case 'longader':      return [[LONG[2], 168], [440, 168], [440, 262], [LB[2], 262]];
    case 'linkerboezem':  return [[LB[2], 262], [385, 263], [385, LB[3] - 2]];
    case 'linkerkamer':   return [[385, LK[1] + 2], [385, YA], [LK[2], YA]];
    case 'aorta':         return niv === 'bb' ? [[LK[2], YA], [XA, YA], [XA, 465], [OX2, 465]] : [[LK[2], YA], [XA, YA]];
    case 'poortader':     return [[270, DARM[1]], [270, 456]];
    case 'darm':          return [[DARM[2], 523], [355, 515], [320, 531], [285, 515], [270, DARM[1]]];
    case 'lever':         return vorige && Math.abs(vorige[0] - 270) < 3 ? [[270, 456], [250, 440], [OX1, 433]] : haarvat(433);
    case 'hoofdader':     return [[OX1, 60], [XV, 60], [XV, YHO], [RB[0], YHO]];
    case 'holle-ader':    return niv === 'bb' ? [[OX1, 465], [XV, 465], [XV, YHA], [RB[0], YHA]] : [[XV, py || 713], [XV, YHA], [RB[0], YHA]];
    case 'darmslagader':  return [[XA, YA], [XA, 523], [DARM[2], 523]];
  }
  if (d.soort === 'slagader') return [[XA, YA], [XA, y], [OX2, y]];
  if (d.soort === 'ader') return [[OX1, y], [XV, y]];
  if (d.soort === 'orgaan') return haarvat(y);
  return [];
}

/* ---------- tekenen ---------- */
function P(a) { return 'M' + a.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L'); }
function vat(id, d) {
  return '<g class="pl-deel pl-vat" data-id="' + id + '" data-o2="' + D[id].o2 + '">' +
    '<path class="pl-hit" d="' + d + '"/><path class="pl-lijn" d="' + d + '"/></g>';
}
function orgaan(id, r, rechtsLinks) {
  var x1 = r[0], y1 = r[1], x2 = r[2], y2 = r[3], y = (y1 + y2) / 2, k = rechtsLinks === false ? 'pl-grad-lr' : 'pl-grad-rl', net = '';
  var xa = x1 + 10, xb = x2 - 10, h = y2 - y1;
  for (var i = 0; i < 3; i++) {
    var yy = y1 + h * (0.28 + i * 0.22), w = (i % 2 ? 4 : -4);
    net += '<path class="pl-net" stroke="url(#' + k + ')" d="M' + xa + ' ' + y + ' Q' + (xa + 14) + ' ' + yy + ' ' + (xa + 30) + ' ' + yy + ' C' + (xa + 55) + ' ' + (yy + w) + ' ' + (xb - 55) + ' ' + (yy - w) + ' ' + (xb - 30) + ' ' + yy + ' Q' + (xb - 14) + ' ' + yy + ' ' + xb + ' ' + y + '"/>';
  }
  for (var j = 1; j < 5; j++) {
    var xx = xa + 30 + j * (xb - xa - 60) / 5;
    net += '<path class="pl-net dun" stroke="#8a6fa8" d="M' + xx.toFixed(1) + ' ' + (y1 + h * 0.28) + ' V' + (y1 + h * 0.72) + '"/>';
  }
  return '<g class="pl-deel pl-orgaan" data-id="' + id + '"><rect class="pl-box" x="' + x1 + '" y="' + y1 + '" width="' + (x2 - x1) + '" height="' + (y2 - y1) + '" rx="12"/>' + net +
    '<text class="pl-onaam" x="' + ((x1 + x2) / 2) + '" y="' + (y1 - 6) + '" text-anchor="middle">' + D[id].naam + '</text></g>';
}
function kamer(id, r) {
  return '<g class="pl-deel pl-hartdeel" data-id="' + id + '" data-o2="' + D[id].o2 + '"><rect class="pl-kamer" x="' + r[0] + '" y="' + r[1] + '" width="' + (r[2] - r[0]) + '" height="' + (r[3] - r[1]) + '"/>' +
    '<text class="pl-kort" x="' + (r[0] < 300 ? 258 : 342) + '" y="' + (r[1] + 36) + '" text-anchor="middle">' + D[id].kort + '</text></g>';
}
function hart() {
  var s = '<clipPath id="pl-hartvorm"><rect x="' + RB[0] + '" y="' + RB[1] + '" width="' + (LB[2] - RB[0]) + '" height="' + (RK[3] - RB[1]) + '" rx="16"/></clipPath>';
  s += '<g class="pl-hart"><g clip-path="url(#pl-hartvorm)">' + kamer('rechterboezem', RB) + kamer('linkerboezem', LB) + kamer('rechterkamer', RK) + kamer('linkerkamer', LK) + '</g>';
  s += '<path class="pl-hartlijn" d="M' + RB[0] + ' ' + RB[3] + ' H' + LB[2] + '"/>';           // tussen boezems en kamers: de hartkleppen
  s += '<path class="pl-hartlijn dik" d="M300 ' + RB[1] + ' V' + RK[3] + '"/>';                     // tussenschot
  s += '<path class="pl-hartlijn wand" d="M' + LK[2] + ' ' + (LK[1] + 4) + ' V' + (LK[3] - 14) + ' Q' + LK[2] + ' ' + LK[3] + ' ' + (LK[2] - 14) + ' ' + LK[3] + ' H304"/>'; // dikke wand linkerkamer
  s += '<rect class="pl-hartrand" x="' + RB[0] + '" y="' + RB[1] + '" width="' + (LB[2] - RB[0]) + '" height="' + (RK[3] - RB[1]) + '" rx="16"/></g>';
  return s;
}
function label(x, y, s, anker, draai) {
  return '<text class="pl-lbl pl-vnaam" x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '"' + (draai ? ' transform="rotate(' + draai + ' ' + x + ' ' + y + ')"' : '') + '>' + s + '</text>';
}
/* plek van het nummer en de naam bij elk bloedvat */
var LBL = {
  'aorta': [[455, 316], [450, 316, 'middle']],
  'leverslagader': [[430, 421], [430, 421, 'middle']], 'darmslagader': [[440, 511], [440, 511, 'middle']],
  'nierslagader': [[430, 601], [430, 601, 'middle']], 'beenslagader': [[430, 701], [430, 701, 'middle']],
  'leverader': [[170, 421], [170, 421, 'middle']], 'nierader': [[170, 601], [170, 601, 'middle']], 'beenader': [[170, 701], [170, 701, 'middle']],
  'hoofdslagader': [[512, 150], [512, 150, 'middle', 90]], 'hoofdader': [[88, 150], [88, 150, 'middle', -90]],
  'holle-ader': [[88, 470], [88, 470, 'middle', -90]],
  'longslagader': [[172, 228], [140, 318, 'middle', -90]], 'longader': [[462, 215], [450, 214, 'start']],
  'poortader': [[292, 478], [262, 484, 'end']]
};
function grenzen(niv) { return niv === 'tl' ? [20, 18, 560, 750] : niv === 'k' ? [20, 112, 560, 656] : [20, 112, 560, 400]; }

function svg(opt) {
  opt = opt || {};
  var niv = opt.niv || 'tl', g = grenzen(niv);
  var s = '<svg class="plaat' + (opt.cls ? ' ' + opt.cls : '') + '" viewBox="' + g.join(' ') + '" role="img" aria-label="' + (opt.alt || 'Schema van de dubbele bloedsomloop. In het midden het hart met vier vakjes: RB en RK links, LB en LK rechts. Boven het hart de longen' + (niv === 'tl' ? ', daarboven het hoofd' : '') + '. ' + (niv === 'bb' ? 'Onder het hart het lichaam.' : 'Onder het hart de lever, de darm, de nieren en de benen.') + ' Links lopen de aders terug naar het hart, rechts de slagaders van het hart af.') + '">' +
    '<defs><linearGradient id="pl-grad-rl" x1="1" x2="0" y1="0" y2="0"><stop offset="0" stop-color="var(--rijk)"/><stop offset="1" stop-color="var(--arm)"/></linearGradient>' +
    '<linearGradient id="pl-grad-lr" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="var(--arm)"/><stop offset="1" stop-color="var(--rijk)"/></linearGradient></defs>';
  // organen
  if (niv === 'tl') s += orgaan('hoofd', [OX1, 40, OX2, 80]);
  s += orgaan('longen', LONG, false);
  if (niv === 'bb') s += orgaan('lichaam', [OX1, 442, OX2, 488]);
  else s += orgaan('lever', [OX1, 410, OX2, 456]) + orgaan('darm', DARM) + orgaan('nieren', [OX1, 590, OX2, 636]) + orgaan('benen', [OX1, 690, OX2, 736]);
  // hart
  s += hart();
  s += '<text class="pl-klein pl-hartnaam" x="300" y="376" text-anchor="middle">hart</text>';
  // slagaders
  var onder = niv === 'bb' ? 465 : 713;
  s += vat('aorta', 'M' + LK[2] + ' ' + YA + ' H' + XA + ' V' + onder + (niv === 'bb' ? ' H' + OX2 : ''));
  if (niv === 'tl') s += vat('hoofdslagader', 'M' + XA + ' ' + YA + ' V60 H' + OX2);
  if (niv !== 'bb') {
    s += vat('leverslagader', 'M' + XA + ' 433 H' + OX2) + vat('darmslagader', 'M' + XA + ' 523 H' + DARM[2]) +
      vat('nierslagader', 'M' + XA + ' 613 H' + OX2) + vat('beenslagader', 'M' + XA + ' 713 H' + OX2);
  }
  // aders
  if (niv === 'tl') s += vat('hoofdader', 'M' + OX1 + ' 60 H' + XV + ' V' + YHO + ' H' + RB[0]);
  if (niv !== 'bb') s += vat('leverader', 'M' + OX1 + ' 433 H' + XV) + vat('nierader', 'M' + OX1 + ' 613 H' + XV) + vat('beenader', 'M' + OX1 + ' 713 H' + XV) + vat('poortader', 'M270 ' + DARM[1] + ' V456');
  s += vat('holle-ader', 'M' + (niv === 'bb' ? OX1 + ' 465 H' + XV : XV + ' 713') + ' V' + YHA + ' H' + RB[0]);
  s += vat('longader', P([[LONG[2], 168], [440, 168], [440, 262], [LB[2], 262]]));
  // de longslagader als laatste: hij kruist de aders naar de rechterboezem (met een wit randje, als een brug)
  var ls = P([[RK[0], YL], [XL, YL], [XL, 214], [245, 214], [245, LONG[3]]]);
  s += '<path class="pl-brug" d="' + ls + '"/>' + vat('longslagader', ls);
  // namen en nummers
  var nm = '', nr = '';
  Object.keys(LBL).forEach(function (id) {
    if (!heeft(id, niv)) return;
    var L = LBL[id], n = L[1];
    var x = n[0], y = n[1];
    if (niv === 'bb' && id === 'aorta') { x = 450; y = 316; }
    if (niv === 'bb' && id === 'holle-ader') { x = 88; y = 380; }
    nm += label(x, y, D[id].naam, n[2], n[3]);
    var c = L[0].slice(); if (niv === 'bb' && id === 'holle-ader') c = [88, 380];
    nr += '<g class="pl-nr" data-id="' + id + '"><circle cx="' + c[0] + '" cy="' + c[1] + '" r="12"/><text x="' + c[0] + '" y="' + (c[1] + 5) + '" text-anchor="middle">' + D[id].nr + '</text></g>';
  });
  s += '<g class="pl-namen">' + nm + '</g><g class="pl-nummers">' + nr + '</g>';
  s += '<g class="pl-pijlen"></g><g class="pl-cellen"></g></svg>';
  return s;
}

/* pijltjes langs de bloedvaten, in de stroomrichting */
function pijlen(svgEl, niv) {
  var g = svgEl.querySelector('.pl-pijlen'); if (!g) return;
  var h = '';
  delen(niv).forEach(function (id) {
    var d = D[id]; if (d.soort !== 'slagader' && d.soort !== 'ader') return;
    var p = id === 'aorta' ? (niv === 'bb' ? [[XA, 360], [XA, 420]] : [[XA, 360], [XA, 400]]) :
      id === 'holle-ader' ? [[XV, 420], [XV, 380]] : id === 'hoofdslagader' ? [[XA, 230], [XA, 200]] : id === 'hoofdader' ? [[XV, 180], [XV, 210]] : pts(id, [0, 0], niv);
    var lens = [], tot = 0, i;
    for (i = 1; i < p.length; i++) { var l = Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1]); lens.push(l); tot += l; }
    var half = tot / 2;
    for (i = 1; i < p.length; i++) {
      if (half <= lens[i - 1]) {
        var t = half / lens[i - 1], x = p[i - 1][0] + (p[i][0] - p[i - 1][0]) * t, y = p[i - 1][1] + (p[i][1] - p[i - 1][1]) * t;
        var a = Math.atan2(p[i][1] - p[i - 1][1], p[i][0] - p[i - 1][0]) * 180 / Math.PI;
        h += '<path class="pl-pijl" d="M-5 -5 L3 0 L-5 5" transform="translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ') rotate(' + a.toFixed(0) + ')"/>';
        break;
      }
      half -= lens[i - 1];
    }
  });
  g.innerHTML = h;
}

/* een route van onderdelen → één lijn met punten, met de zuurstofstand per punt */
function routePunten(ids, niv) {
  var uit = [], vorige = null;
  ids.forEach(function (id) {
    var p = pts(id, vorige, niv);
    p.forEach(function (q, i) { if (i === 0 && uit.length) return; uit.push({x: q[0], y: q[1], id: id}); });
    vorige = p[p.length - 1];
  });
  var o2 = 'arm';
  for (var i = 0; i < uit.length; i++) {
    var d = D[uit[i].id];
    if (d.o2) o2 = d.o2;
    else if (d.soort === 'orgaan') o2 = (uit[i].id === 'longen') === (uit[i].x > 300) ? 'rijk' : 'arm';
    uit[i].o2 = o2;
  }
  return uit;
}

var KLEIN = ['rechterkamer', 'longslagader', 'longen', 'longader', 'linkerboezem'];
function grote(niv) {
  if (niv === 'bb') return {lichaam: ['linkerkamer', 'aorta', 'lichaam', 'holle-ader', 'rechterboezem']};
  var r = {
    lever: ['linkerkamer', 'aorta', 'leverslagader', 'lever', 'leverader', 'holle-ader', 'rechterboezem'],
    darm: ['linkerkamer', 'aorta', 'darmslagader', 'darm', 'poortader', 'lever', 'leverader', 'holle-ader', 'rechterboezem'],
    nieren: ['linkerkamer', 'aorta', 'nierslagader', 'nieren', 'nierader', 'holle-ader', 'rechterboezem'],
    benen: ['linkerkamer', 'aorta', 'beenslagader', 'benen', 'beenader', 'holle-ader', 'rechterboezem']
  };
  if (niv === 'tl') r.hoofd = ['linkerkamer', 'aorta', 'hoofdslagader', 'hoofd', 'hoofdader', 'rechterboezem'];
  return r;
}

window.PLAAT = {D: D, heeft: heeft, delen: delen, volgt: volgt, svg: svg, pijlen: pijlen, pts: pts, routePunten: routePunten, KLEIN: KLEIN, grote: grote};
})();
