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
,

  /* alleen te zien als het hart als doorsnede is getekend; ze horen bij geen enkel niveau in de lijsten */
  'hartklep':      {naam: 'hartkleppen', soort: 'hartonderdeel', niv: '', tekst: 'Tussen elke boezem en kamer zit een hartklep. Trekken de kamers samen, dan gaan de hartkleppen dicht. Het bloed kan dan niet terug naar de boezems. In dit schema staan alle kleppen open, zodat je de hele route ziet. In het echt gaan ze om de beurt open en dicht: kijk daarvoor bij Hart.'},
  'halvemaanklep': {naam: 'halvemaanvormige kleppen', soort: 'hartonderdeel', niv: '', tekst: 'Waar het bloed de kamers uitgaat, zitten de halvemaanvormige kleppen: aan het begin van de longslagader en aan het begin van de aorta. Na het pompen gaan ze dicht. Het bloed kan dan niet terugstromen naar de kamers. In dit schema staan alle kleppen open, zodat je de hele route ziet. In het echt gaan ze om de beurt open en dicht: kijk daarvoor bij Hart.'},
  'tussenschot':   {naam: 'harttussenschot', soort: 'hartonderdeel', niv: '', tekst: 'De gespierde wand tussen de rechterhelft en de linkerhelft van het hart. Zo blijven zuurstofarm bloed (rechts) en zuurstofrijk bloed (links) gescheiden.'},
  'wand':          {naam: 'wand van de linkerkamer', soort: 'hartonderdeel', niv: '', tekst: 'De kamers hebben een dikke, gespierde wand. De wand van de linkerkamer is het dikst: de linkerkamer pompt het bloed door je hele lichaam. De rechterkamer pompt het alleen naar de longen, vlakbij.'}
};
Object.keys(D).forEach(function (k) { D[k].id = k; });
/* het schema voor vwo is hetzelfde als dat voor tl */
function N(niv) { return niv === 'vwo' ? 'tl' : niv; }
function heeft(id, niv) { return D[id].niv.split(' ').indexOf(N(niv)) >= 0; }
function delen(niv) { return Object.keys(D).filter(function (id) { return heeft(id, niv); }); }

/* waar kan het bloed heen? */
function volgt(niv) {
  niv = N(niv);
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
var XA = 490, XV = 110, OX1 = 230, OX2 = 370, XP = 270;   // XP: de poortader
/* schematisch hart: vier vakken, boezems boven, kamers onder, het tussenschot in het midden */
var RB = [190, 236, 300, 296], LB = [300, 236, 410, 296], RK = [190, 296, 300, 356], LK = [300, 296, 410, 356];
var XL = 160, YL = 336, XR = 440;  // de longslagader gaat links langs het hart omhoog, de longader komt rechts omlaag
var LONG = [222, 142, 378, 194], YLONG = 168;
var YHO = 250, YHA = 272;          // schematisch hart: hoofdader en holle ader komen de rechterboezem in

/* Twee vormen van het hart: 'schema' (vier vakken, zoals op het bord) of 'echt' (een doorsnede in de juiste verhoudingen).
   De doorsnede is hoger dan de vier vakken; alles onder het hart schuift dan mee omlaag. */
var vorm = 'schema', SCHUIF = 68;
function echt() { return vorm === 'echt'; }
function zetHart(v) { vorm = v === 'echt' ? 'echt' : 'schema'; return vorm; }
function dy() { return echt() ? SCHUIF : 0; }
function Y(id) { var y = D[id].y; return y > 300 ? y + dy() : y; }
function YA() { return echt() ? YB : 330; }   // hoogte waarop de aorta bij de stam rechts aankomt
function darmBox() { return [250, 500 + dy(), 390, 546 + dy()]; }
/* de doorsnede is getekend in het raster van de harttekening bij Hart (560 x 520) en hier verkleind neergezet */
var HK = 0.52, YB = 210;   // schaal van de doorsnede; hoogte van de aortaboog en van de longslagader boven het hart
function hp(x, y) { return [Math.round((300 - 285 * HK + HK * x) * 10) / 10, Math.round((246 - 128 * HK + HK * y) * 10) / 10]; }
/* vaste punten in de doorsnede: waar de bloedvaten het hart in en uit gaan */
function HP() {
  return {bha: hp(129, 148), oha: hp(102, 236), lsk: hp(232, 264), aok: hp(322, 264), la: hp(450, 205), hk: hp(152, 262), mk: hp(402, 262)};
}
function hpad(d) { return d.replace(/(-?\d+(?:\.\d+)?) (-?\d+(?:\.\d+)?)/g, function (m, x, y) { return hp(+x, +y).join(' '); }); }

/* bochten afronden: elke hoek wordt een kort boogje (zelfde lijn voor de tekening en voor de bloedcellen) */
function rond(p, r) {
  r = r || 10;
  var uit = [p[0]];
  for (var i = 1; i < p.length - 1; i++) {
    var a = p[i - 1], b = p[i], c = p[i + 1];
    var d1 = Math.hypot(a[0] - b[0], a[1] - b[1]), d2 = Math.hypot(c[0] - b[0], c[1] - b[1]);
    var rr = Math.min(r, d1 / 2, d2 / 2);
    if (rr < 1) { uit.push(b); continue; }
    var s = [b[0] + (a[0] - b[0]) * rr / d1, b[1] + (a[1] - b[1]) * rr / d1], e = [b[0] + (c[0] - b[0]) * rr / d2, b[1] + (c[1] - b[1]) * rr / d2];
    for (var k = 0; k <= 4; k++) {
      var t = k / 4, u = 1 - t;
      uit.push([+(u * u * s[0] + 2 * u * t * b[0] + t * t * e[0]).toFixed(1), +(u * u * s[1] + 2 * u * t * b[1] + t * t * e[1]).toFixed(1)]);
    }
  }
  uit.push(p[p.length - 1]);
  return uit;
}

/* de haarvaten in een orgaan: drie dunne vaatjes naast elkaar. spoor (0, 1 of 2) kiest welk vaatje een bloedcel neemt.
   naarRechts: het bloed stroomt van links naar rechts (alleen in de longen). */
function strengY(r, i) { return r[1] + (r[3] - r[1]) * (0.24 + i * 0.26); }
function haarvat(r, spoor, naarRechts) {
  var y = (r[1] + r[3]) / 2, yy = strengY(r, (spoor || 0) % 3), xa = r[0] + 10, xb = r[2] - 10, m = (r[0] + r[2]) / 2;
  var p = [[r[2], y], [xb, y], [xb - 30, yy], [m, yy], [xa + 30, yy], [xa, y], [r[0], y]];
  return naarRechts ? p.reverse() : p;
}
function orgaanBox(id) {
  if (id === 'longen') return LONG;
  if (id === 'darm') return darmBox();
  if (id === 'hoofd') return [OX1, 40, OX2, 80];
  var y = Y(id); return [OX1, y - 23, OX2, y + 23];
}
function pts(id, vorige, niv, spoor) {
  niv = N(niv);
  var d = D[id], y = d.y != null ? Y(id) : 0, py = vorige ? vorige[1] : 0, E = echt(), DB = darmBox(), yd = 523 + dy(), yl = 433 + dy();
  switch (id) {
    case 'rechterboezem':
      if (E) { var H = HP(); return vorige && vorige[1] < H.bha[1] + 4 ? [H.bha, hp(129, 205), H.hk] : [H.oha, hp(125, 236), H.hk]; }
      return [[RB[0], vorige && vorige[1] < 261 ? YHO : YHA], [215, 263], [215, RB[3] - 2]];
    case 'rechterkamer':
      if (E) return [HP().hk, hp(165, 360), hp(205, 385), hp(232, 300), HP().lsk];
      return [[215, RK[1] + 2], [215, YL], [RK[0], YL]];
    case 'longslagader':
      return rond(E ? [HP().lsk, [HP().lsk[0], YB], [XL, YB], [XL, YLONG], [LONG[0], YLONG]] : [[RK[0], YL], [XL, YL], [XL, YLONG], [LONG[0], YLONG]]);
    case 'longen':        return haarvat(LONG, spoor, true);
    case 'longader':      return rond(E ? [[LONG[2], YLONG], [XR, YLONG], [XR, HP().la[1]], HP().la] : [[LONG[2], YLONG], [XR, YLONG], [XR, 262], [LB[2], 262]]);
    case 'linkerboezem':  return E ? [HP().la, hp(405, 212), HP().mk] : [[LB[2], 262], [385, 263], [385, LB[3] - 2]];
    case 'linkerkamer':
      if (E) return [HP().mk, hp(395, 360), hp(345, 390), hp(322, 300), HP().aok];
      return [[385, LK[1] + 2], [385, 330], [LK[2], 330]];
    case 'aorta':
      var a0 = E ? [HP().aok, [HP().aok[0], YB], [XA, YB]] : [[LK[2], 330], [XA, 330]];
      return rond(niv === 'bb' ? a0.concat([[XA, 465 + dy()], [OX2, 465 + dy()]]) : a0);
    case 'poortader':     return [[XP, DB[1]], [XP, yl + 23]];
    case 'darm':          var h = haarvat(DB, spoor); return h.slice(0, 6).concat([[DB[0] + 12, yd - 12], [XP, DB[1]]]);
    case 'lever':
      /* bloed uit de poortader komt onderin de lever binnen, bij het onderste haarvat, en gaat dan naar de leverader */
      if (vorige && Math.abs(vorige[0] - XP) < 3) { var LV = orgaanBox('lever'), ys = strengY(LV, 2); return [[XP, yl + 23], [XP, ys], [OX1 + 22, ys - 4], [OX1 + 10, yl], [OX1, yl]]; }
      return haarvat(orgaanBox('lever'), spoor);
    case 'hoofdader':     return rond(E ? [[OX1, 60], [XV, 60], [XV, 232], [HP().bha[0], 232], HP().bha] : [[OX1, 60], [XV, 60], [XV, YHO], [RB[0], YHO]]);
    case 'hoofdslagader': return rond([[XA, YA()], [XA, 60], [OX2, 60]]);
    case 'holle-ader':
      var eind = E ? [[XV, HP().oha[1]], HP().oha] : [[XV, YHA], [RB[0], YHA]];
      return rond((niv === 'bb' ? [[OX1, 465 + dy()], [XV, 465 + dy()]] : [[XV, py || 713 + dy()]]).concat(eind));
    case 'darmslagader':  return [[XA, YA()], [XA, yd], [DB[2], yd]];
  }
  if (d.soort === 'slagader') return [[XA, YA()], [XA, y], [OX2, y]];
  if (d.soort === 'ader') return [[OX1, y], [XV, y]];
  if (d.soort === 'orgaan') return haarvat(orgaanBox(id), spoor);
  return [];
}

/* ---------- tekenen ---------- */
function P(a) { return 'M' + a.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L'); }
var GROOT = {'aorta': 1, 'holle-ader': 1, 'longslagader': 1, 'longader': 1};
function vat(id, d) {
  return '<g class="pl-deel pl-vat' + (GROOT[id] ? ' pl-groot' : '') + '" data-id="' + id + '" data-o2="' + D[id].o2 + '">' +
    '<path class="pl-hit" d="' + d + '"/><path class="pl-lijn" d="' + d + '"/></g>';
}
/* mengkleur tussen zuurstofrijk (t = 1) en zuurstofarm (t = 0), voor de dwarsvaatjes in een orgaan */
function meng(t) {
  var a = [29, 86, 179], r = [192, 38, 45];
  return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(a[i] + (r[i] - a[i]) * t); }).join(',') + ')';
}
function orgaan(id, r, rechtsLinks) {
  var x1 = r[0], y1 = r[1], x2 = r[2], y2 = r[3], y = (y1 + y2) / 2, rl = rechtsLinks !== false, k = rl ? 'pl-grad-rl' : 'pl-grad-lr', net = '';
  var xa = x1 + 10, xb = x2 - 10;
  // het stukje bloedvat het orgaan in en uit (in elk orgaan zit het zuurstofarme bloed links, het zuurstofrijke rechts)
  var dik = id === 'longen' || id === 'lichaam' ? ' groot' : '';
  if (id === 'darm') net += '<path class="pl-net stam" stroke="var(--arm)" d="M' + xa + ' ' + y + ' C' + xa + ' ' + (y - 9) + ' ' + XP + ' ' + (y - 9) + ' ' + XP + ' ' + y1 + '"/>';   // de darm loost in de poortader, niet in de holle ader
  else net += '<path class="pl-net stam' + dik + '" stroke="var(--arm)" d="M' + x1 + ' ' + y + ' H' + xa + '"/>';
  if (id === 'lever') net += '<path class="pl-net stam" stroke="var(--arm)" d="M' + XP + ' ' + y2 + ' V' + strengY(r, 2) + '"/>';   // hier komt de poortader binnen
  net += '<path class="pl-net stam' + dik + '" stroke="var(--rijk)" d="M' + xb + ' ' + y + ' H' + x2 + '"/>';
  for (var i = 0; i < 3; i++) {
    var yy = strengY(r, i);
    net += '<path class="pl-net" stroke="url(#' + k + ')" d="M' + xa + ' ' + y + ' Q' + (xa + 12) + ' ' + yy + ' ' + (xa + 30) + ' ' + yy + ' H' + (xb - 30) + (i === 1 ? ' v1 v-1' : '') + ' Q' + (xb - 12) + ' ' + yy + ' ' + xb + ' ' + y + '"/>';
  }
  for (var j = 1; j < 6; j++) {
    var t = j / 6, xx = xa + 30 + t * (xb - xa - 60), boven = j % 2;
    net += '<path class="pl-net dun" stroke="' + meng(t) + '" d="M' + xx.toFixed(1) + ' ' + strengY(r, boven ? 0 : 1) + ' V' + strengY(r, boven ? 1 : 2) + '"/>';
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
  s += '<g class="pl-hart"><g clip-path="url(#pl-hartvorm)">' + kamer('rechterboezem', RB) + kamer('linkerboezem', LB) + kamer('rechterkamer', RK) + kamer('linkerkamer', LK) +
    '<path class="pl-hartlijn wand" d="M' + LK[2] + ' ' + LK[1] + ' V' + LK[3] + ' H300"/></g>';   // dikke wand van de linkerkamer, binnen de hartvorm
  s += '<path class="pl-hartlijn" d="M' + RB[0] + ' ' + RB[3] + ' H' + LB[2] + '"/>';           // tussen boezems en kamers: de hartkleppen
  s += '<path class="pl-hartlijn dik" d="M300 ' + RB[1] + ' V' + RK[3] + '"/>';                     // tussenschot
  s += '<rect class="pl-hartrand" x="' + RB[0] + '" y="' + RB[1] + '" width="' + (LB[2] - RB[0]) + '" height="' + (RK[3] - RB[1]) + '" rx="16"/></g>';
  return s;
}

/* ---- het hart als doorsnede (van voren gezien), in dezelfde verhoudingen als de tekening bij Hart ---- */
function holte(id, d, lx, ly) {
  var t = hp(lx, ly);
  return '<g class="pl-deel pl-hartdeel" data-id="' + id + '" data-o2="' + D[id].o2 + '"><path class="pl-kamer" d="' + hpad(d) + '"/>' +
    '<text class="pl-kort" x="' + t[0] + '" y="' + t[1] + '" text-anchor="middle">' + D[id].kort + '</text></g>';
}
function onderdeel(id, hit, zicht, cls) {
  return '<g class="pl-deel pl-onderdeel" data-id="' + id + '"><title>' + D[id].naam + '</title><path class="pl-hit smal" d="' + hit + '"/>' + (zicht ? '<path class="pl-klepje' + (cls ? ' ' + cls : '') + '" d="' + zicht + '"/>' : '') + '</g>';
}
function hartEcht() {
  var s = '<g class="pl-hart pl-echt">';
  // hartspier
  s += '<path class="pl-spier" d="' + hpad('M80 190 C70 140 120 120 170 128 L215 140 L345 140 C400 125 470 135 480 190 C497 260 475 340 412 410 C360 465 292 500 255 502 C200 472 118 420 93 340 C76 285 82 230 80 190 Z') + '"/>';
  // aanklikbare stukken van de spier: het tussenschot en de dikke wand van de linkerkamer
  s += onderdeel('tussenschot', hpad('M278 285 L276 440'));
  s += onderdeel('wand', hpad('M462 285 C452 350 415 405 318 452'));
  // de vier holtes; bij elke kamer hoort het kanaal omhoog naar de slagader
  s += holte('rechterboezem', 'M96 200 C96 160 125 142 152 142 C185 142 206 165 206 200 C206 230 200 245 200 262 L106 262 C100 245 96 228 96 200 Z', 152, 216);
  s += holte('linkerboezem', 'M358 200 C358 165 380 148 405 148 C432 148 453 168 453 200 C453 230 447 245 445 262 L362 262 C360 245 358 228 358 200 Z', 396, 240);
  s += holte('rechterkamer', 'M104 266 L214 266 L214 150 L250 150 L250 266 L256 266 C258 330 248 395 230 440 C160 410 108 350 104 266 Z', 168, 342);
  s += holte('linkerkamer', 'M300 266 L304 266 L304 150 L340 150 L340 266 L446 266 C440 330 405 392 304 436 C300 380 300 320 300 266 Z', 382, 342);
  return s + '</g>';
}
/* de kleppen komen na de bloedvaten, zodat je ze ook in de longslagader en de aorta ziet */
function kleppenEcht() {
  function L(p, q) { return 'M' + p.join(' ') + ' L' + q.join(' '); }
  // hartkleppen: twee slippen per klep, open: de bloedcellen lopen er steeds tussendoor
  var hk = L(hp(108, 264), hp(143, 292)) + ' ' + L(hp(198, 264), hp(163, 292)) + ' ' + L(hp(364, 264), hp(394, 290)) + ' ' + L(hp(443, 264), hp(413, 290));
  var hkHit = L(hp(108, 272), hp(198, 272)) + ' ' + L(hp(364, 272), hp(443, 272));
  // halvemaanvormige kleppen: open, dus elk vliesje ligt langs de wand van de slagader en het midden is vrij
  function maan(x) {
    return [-1, 1].map(function (z) { var a = hp(x + z * 17, 252), b = hp(x + z * 13, 214), c = hp(x + z * 7, 236); return 'M' + a.join(' ') + ' Q' + c.join(' ') + ' ' + b.join(' '); }).join(' ');
  }
  var hm = maan(232) + ' ' + maan(322);
  var hmHit = L(hp(214, 244), hp(250, 244)) + ' ' + L(hp(304, 244), hp(340, 244));
  // de rand van de holtes loopt niet door in de opening tussen boezem en kamer
  function open(x1, x2, id) { return '<path class="pl-opening" data-o2="' + D[id].o2 + '" d="' + L(hp(x1, 264), hp(x2, 264)) + '"/>'; }
  return '<g class="pl-kleppen">' + open(113, 193, 'rechterboezem') + open(369, 438, 'linkerboezem') + onderdeel('hartklep', hkHit, hk) + onderdeel('halvemaanklep', hmHit, hm, 'licht') + '</g>';
}
function label(x, y, s, anker, draai) {
  return '<text class="pl-lbl pl-vnaam" x="' + x + '" y="' + y + '" text-anchor="' + (anker || 'middle') + '"' + (draai ? ' transform="rotate(' + draai + ' ' + x + ' ' + y + ')"' : '') + '>' + s + '</text>';
}
/* plek van het nummer en de naam bij elk bloedvat */
function labels(niv) {
  niv = N(niv);
  var s = dy(), E = echt();
  /* per bloedvat: [plek van het nummer], [plek van de naam, uitlijning, draaiing]. Het nummer staat naast de lijn. */
  var L = {
    'aorta': E ? [[455, YB + 22], [400, YB - 9, 'middle']] : [[455, 316], [450, 316, 'middle']],
    'leverslagader': [[430, 421 + s], [430, 421 + s, 'middle']], 'darmslagader': [[440, 511 + s], [440, 511 + s, 'middle']],
    'nierslagader': [[430, 601 + s], [430, 601 + s, 'middle']], 'beenslagader': [[430, 701 + s], [430, 701 + s, 'middle']],
    'leverader': [[170, 421 + s], [170, 421 + s, 'middle']], 'nierader': [[170, 601 + s], [170, 601 + s, 'middle']], 'beenader': [[170, 701 + s], [170, 701 + s, 'middle']],
    'hoofdslagader': [[512, 140], [512, 140, 'middle', 90]], 'hoofdader': [[88, 140], [88, 140, 'middle', -90]],
    'holle-ader': [[88, 480 + s], [88, 480 + s, 'middle', -90]],
    'longslagader': [[XL + 22, E ? 189 : 215], [214, 158, 'end']], 'longader': [[XR + 22, 190], [386, 158, 'start']],
    'poortader': [[292, 478 + s], [258, 484 + s, 'end']]
  };
  if (niv === 'bb') L['holle-ader'] = [[88, 380], [88, 380, 'middle', -90]];
  return L;
}
function grenzen(niv) { niv = N(niv); var s = dy(); return niv === 'tl' ? [20, 18, 560, 750 + s] : niv === 'k' ? [20, 112, 560, 656 + s] : [20, 112, 560, 400 + s]; }

function svg(opt) {
  opt = opt || {};
  zetHart(opt.hart);
  var niv = N(opt.niv || 'tl'), g = grenzen(niv), E = echt(), s0 = dy(), ya = YA();
  var hartAlt = E ? 'In het midden het hart als doorsnede: links in de tekening de rechterboezem en de rechterkamer, rechts de linkerboezem en de linkerkamer met een dikke wand. Tussen boezems en kamers zitten hartkleppen.' : 'In het midden het hart met vier vakjes: RB en RK links, LB en LK rechts.';
  var s = '<svg class="plaat' + (E ? ' hart-echt' : '') + (opt.cls ? ' ' + opt.cls : '') + '" viewBox="' + g.join(' ') + '" role="img" aria-label="' + (opt.alt || 'Schema van de dubbele bloedsomloop. ' + hartAlt + ' Boven het hart de longen' + (niv === 'tl' ? ', daarboven het hoofd' : '') + '. ' + (niv === 'bb' ? 'Onder het hart het lichaam.' : 'Onder het hart de lever, de darm, de nieren en de benen.') + ' Links lopen de aders terug naar het hart, rechts de slagaders van het hart af.') + '">' +
    '<defs><linearGradient id="pl-grad-rl" x1="1" x2="0" y1="0" y2="0"><stop offset="0" stop-color="var(--rijk)"/><stop offset="1" stop-color="var(--arm)"/></linearGradient>' +
    '<linearGradient id="pl-grad-lr" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="var(--arm)"/><stop offset="1" stop-color="var(--rijk)"/></linearGradient></defs>';
  // organen
  if (niv === 'tl') s += orgaan('hoofd', orgaanBox('hoofd'));
  s += orgaan('longen', LONG, false);
  if (niv === 'bb') s += orgaan('lichaam', orgaanBox('lichaam'));
  else s += orgaan('lever', orgaanBox('lever')) + orgaan('darm', darmBox()) + orgaan('nieren', orgaanBox('nieren')) + orgaan('benen', orgaanBox('benen'));
  // hart
  if (E) s += hartEcht();
  s += '<text class="pl-klein pl-hartnaam" x="' + (E ? hp(372, 0)[0] : 300) + '" y="' + (E ? hp(0, 500)[1] : 376) + '" text-anchor="middle">hart</text>';
  // slagaders
  var onder = 713 + s0, yl = 433 + s0, yd = 523 + s0, yn = 613 + s0, DB = darmBox();
  s += vat('aorta', P(pts('aorta', null, niv)) + (niv === 'bb' ? '' : ' M' + XA + ' ' + ya + ' V' + onder));
  if (niv === 'tl') s += vat('hoofdslagader', P(pts('hoofdslagader', null, niv)));
  if (niv !== 'bb') {
    s += vat('leverslagader', 'M' + XA + ' ' + yl + ' H' + OX2) + vat('darmslagader', 'M' + XA + ' ' + yd + ' H' + DB[2]) +
      vat('nierslagader', 'M' + XA + ' ' + yn + ' H' + OX2) + vat('beenslagader', 'M' + XA + ' ' + onder + ' H' + OX2);
  }
  // aders
  if (niv === 'tl') s += vat('hoofdader', P(pts('hoofdader', null, niv)));
  if (niv !== 'bb') s += vat('leverader', 'M' + OX1 + ' ' + yl + ' H' + XV) + vat('nierader', 'M' + OX1 + ' ' + yn + ' H' + XV) + vat('beenader', 'M' + OX1 + ' ' + onder + ' H' + XV) + vat('poortader', 'M' + XP + ' ' + DB[1] + ' V' + (yl + 23));
  s += vat('holle-ader', P(pts('holle-ader', null, niv)));
  var la = P(pts('longader', null, niv)), ls = P(pts('longslagader', null, niv));
  if (E) {
    // doorsnede: de longslagader kruist niets; de longader gaat over de aortaboog heen (wit randje, als een brug)
    s += vat('longslagader', ls) + '<path class="pl-brug" d="M' + XR + ' ' + (YB - 16) + ' V' + (YB + 16) + '"/>' + vat('longader', la) + kleppenEcht();
  } else {
    // vier vakken: de longslagader kruist de aders naar de rechterboezem (wit randje, als een brug)
    s += vat('longader', la) + '<path class="pl-brug" d="M' + XL + ' ' + (YHA + 16) + ' V' + ((niv === 'tl' ? YHO : YHA) - 16) + '"/>' + vat('longslagader', ls) + hart();
  }
  // namen en nummers
  var nm = '', nr = '', LBL = labels(niv);
  Object.keys(LBL).forEach(function (id) {
    if (!heeft(id, niv)) return;
    var c = LBL[id][0], n = LBL[id][1];
    nm += label(n[0], n[1], D[id].naam, n[2], n[3]);
    nr += '<g class="pl-nr" data-id="' + id + '"><circle cx="' + c[0] + '" cy="' + c[1] + '" r="12"/><text x="' + c[0] + '" y="' + (c[1] + 5) + '" text-anchor="middle">' + D[id].nr + '</text></g>';
  });
  s += '<g class="pl-namen">' + nm + '</g><g class="pl-nummers">' + nr + '</g>';
  s += '<g class="pl-pijlen"></g><g class="pl-cellen"></g></svg>';
  return s;
}

/* pijltjes langs de bloedvaten, in de stroomrichting */
function pijlen(svgEl, niv) {
  niv = N(niv);
  var g = svgEl.querySelector('.pl-pijlen'); if (!g) return;
  var h = '';
  delen(niv).forEach(function (id) {
    var d = D[id]; if (d.soort !== 'slagader' && d.soort !== 'ader') return;
    var p = id === 'aorta' ? (niv === 'bb' ? [[XA, 370], [XA, 430]] : [[XA, 360], [XA, 400]]) :
      id === 'holle-ader' ? [[XV, 430], [XV, 390]] : id === 'hoofdslagader' ? [[XA, 200], [XA, 170]] : id === 'hoofdader' ? [[XV, 170], [XV, 200]] : pts(id, [0, 0], niv);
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
function routePunten(ids, niv, spoor) {
  var uit = [], vorige = null;
  ids.forEach(function (id) {
    var p = pts(id, vorige, niv, spoor);
    p.forEach(function (q, i) { if (i === 0 && uit.length) return; uit.push({x: q[0], y: q[1], id: id}); });
    vorige = p[p.length - 1];
  });
  var o2 = 'arm';
  for (var i = 0; i < uit.length; i++) {
    var d = D[uit[i].id];
    if (d.o2) o2 = d.o2;
    else if (d.soort === 'orgaan') {
      // halverwege de haarvaten wisselt de kleur: in de longen van arm naar rijk, in elk ander orgaan van rijk naar arm
      if (uit[i].id === 'longen') o2 = uit[i].x > 300 ? 'rijk' : 'arm';
      else if (i > 0 && uit[i - 1].id === 'poortader') o2 = 'arm';
      else o2 = uit[i].x >= 300 && o2 === 'rijk' ? 'rijk' : 'arm';
    }
    uit[i].o2 = o2;
  }
  return uit;
}

var KLEIN = ['rechterkamer', 'longslagader', 'longen', 'longader', 'linkerboezem'];
function grote(niv) {
  niv = N(niv);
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

window.PLAAT = {zetHart: zetHart, hartvorm: function () { return vorm; }, D: D, heeft: heeft, delen: delen, volgt: volgt, svg: svg, pijlen: pijlen, pts: pts, routePunten: routePunten, KLEIN: KLEIN, grote: grote};
})();
