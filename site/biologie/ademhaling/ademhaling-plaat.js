/* Ademhalingslab – de plaat van het ademhalingsstelsel (eigen tekening, inline SVG).
   Het hoofd is van opzij getekend (doorsnede), de romp van voren: zo staan neusholte, mondholte en keelholte
   én beide longen in één beeld. Een schema, geen exacte anatomie.
   ADEMPLAAT.maak(doos, opt) → api. opt: klik(id, g), namen (bool), hl (ids), modus ('borst'|'buik'), via ('neus'|'mond'),
   knop (afspeelknop), stil (geen beweging), lucht (deeltjes tonen). */
(function () {
'use strict';
var TK = window.TK;
var HUID = '#f8e3d6', HUIDLIJN = '#a8735c';

/* ---------- onderdelen ---------- */
var D = {
  neusholte: {naam: 'neusholte', tekst: 'Hier komt de lucht binnen als je door je neus ademt. Neushaartjes en slijm houden stof en ziekteverwekkers tegen. Trilharen bewegen het slijm naar de keelholte. De lucht wordt hier ook warmer en vochtiger. En je ruikt ermee, bijvoorbeeld brand of bedorven eten.'},
  mondholte: {naam: 'mondholte', tekst: 'Je kunt ook door je mond ademen. De lucht legt dan een kortere weg af. Ze wordt minder schoon, minder warm en minder vochtig dan als je door je neus ademt.'},
  keelholte: {naam: 'keelholte', tekst: 'De ruimte achter je neus en je mond. Hier komen lucht en voedsel samen. Lucht gaat verder naar de luchtpijp, voedsel naar de slokdarm.'},
  luchtpijp: {naam: 'luchtpijp', tekst: 'De buis van de keelholte naar de longen. In de wand zitten stevige ringen van kraakbeen. Die houden de luchtpijp open, net als bij een stofzuigerslang. De ringen hebben de vorm van een hoefijzer: de open kant ligt tegen de slokdarm.'},
  slokdarm: {naam: 'slokdarm', tekst: 'Hoort niet bij het ademhalingsstelsel, maar bij de vertering. De slokdarm ligt achter de luchtpijp en brengt voedsel naar je maag.'},
  bronchien: {naam: 'bronchiën', tekst: 'De luchtpijp splitst zich in twee bronchiën: één naar elke long. De bronchiën vertakken zich steeds verder, net als de takken van een boom.'},
  longen: {naam: 'longen', tekst: 'Je hebt twee longen in je borstholte. Ze bestaan uit de vertakkingen van de bronchiën en heel veel longblaasjes. De linkerlong is iets kleiner: daar ligt ook het hart.'},
  longblaasjes: {naam: 'longblaasjes', tekst: 'De kleinste vertakkingen van de longen. Ze liggen als een druiventrosje bij elkaar. Om elk longblaasje ligt een netje van haarvaten. Hier vindt de gaswisseling plaats: zuurstof gaat het bloed in, koolstofdioxide gaat eruit.'},
  ribben: {naam: 'ribben', tekst: 'De ribben vormen samen met het borstbeen en de wervelkolom de borstkas. De borstkas beschermt de longen en het hart. Bij de borstademhaling gaan de ribben omhoog en naar buiten.'},
  tussenribspieren: {naam: 'tussenribspieren', tekst: 'Spieren tussen de ribben. Bij de borstademhaling trekken ze samen: de ribben gaan omhoog en naar buiten, de borstholte wordt groter en je ademt in. Ontspannen ze, dan zakken de ribben terug en adem je uit.'},
  middenrif: {naam: 'middenrif', tekst: 'Een stevige, platte pees met spieren, onder de longen. Het scheidt de borstholte van de buikholte. Bij de buikademhaling trekt het middenrif samen en wordt het platter: de borstholte wordt groter en je ademt in. Ontspant het, dan wordt het weer bol en adem je uit.'},
  ademcentrum: {naam: 'ademcentrum', tekst: 'Een deel van je hersenen (in de hersenstam). Het regelt hoe vaak en hoe diep je ademhaalt. Zit er meer koolstofdioxide in je bloed, dan stuurt het ademcentrum meer signalen naar je ademhalingsspieren. Je gaat dan sneller en dieper ademen.'},
  halsslagader: {naam: 'halsslagader', tekst: 'In de halsslagaders zitten zintuigen. Die meten hoeveel koolstofdioxide er in je bloed zit. Ze geven dat door aan je hersenen.'},
  hart: {naam: 'hart', tekst: 'Hoort bij de bloedsomloop. Het ligt tussen de longen, een beetje naar links. Het hart pompt zuurstofrijk bloed uit de longen naar al je cellen. Kijk ook bij Hart en bloedsomloop.'}
};
var VOLGORDE = ['neusholte', 'mondholte', 'keelholte', 'luchtpijp', 'slokdarm', 'bronchien', 'longen', 'longblaasjes', 'ribben', 'tussenribspieren', 'middenrif', 'ademcentrum', 'halsslagader', 'hart'];

/* ---------- vaste maten ---------- */
var CX = 300, TOP = 362;                    // midden van de borst; bovenkant van de longen (vast punt bij het groter worden)
var CARINA = [300, 404];                    // waar de luchtpijp zich splitst
/* vertakkingen van de bronchiën: [hoofdtak, takken...]; elke tak is een lijst punten */
var BR = {
  r: {hoofd: [[300, 404], [270, 428]], tak: [[[270, 428], [240, 410], [218, 396]], [[270, 428], [232, 446], [206, 450]], [[270, 428], [246, 470], [212, 498]], [[270, 428], [262, 490], [232, 548]], [[262, 490], [262, 540], [256, 572]]]},
  l: {hoofd: [[300, 404], [330, 428]], tak: [[[330, 428], [360, 410], [382, 396]], [[330, 428], [368, 446], [394, 450]], [[330, 428], [354, 470], [388, 498]], [[354, 470], [376, 530], [398, 552]]]}
};
var EINDEN = [];
['r', 'l'].forEach(function (k) { BR[k].tak.forEach(function (t) { EINDEN.push({kant: k, pad: BR[k].hoofd.concat(t.slice(1))}); }); });
var NEUSROUTE = [[132, 168], [160, 166], [200, 160], [250, 158], [286, 164], [306, 178], [308, 222], [301, 262], [300, 330], CARINA];
var MONDROUTE = [[162, 204], [190, 212], [240, 214], [282, 218], [304, 234], [301, 262], [300, 330], CARINA];
var INSET = [522, 452, 62];

function P(a) { return 'M' + a.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L'); }
function T(x, y, s, a, c) { return '<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + (c ? ' class="' + c + '"' : '') + '>' + s + '</text>'; }
function deel(id, inhoud, hit, hitSoort) {
  return '<g class="ad-deel" data-id="' + id + '">' + inhoud + '<path class="ad-hit ' + (hitSoort || 'lijn') + '" d="' + hit + '"/></g>';
}
/* namen met een lijntje naar het onderdeel */
var NAMEN = [
  ['neusholte', 8, 140, [176, 162]], ['mondholte', 8, 226, [214, 220]], ['luchtpijp', 8, 322, [292, 322]],
  ['ribben', 8, 378, [176, 386]], ['bronchiën', 8, 430, [262, 432], 'bronchien'], ['longen', 8, 488, [192, 488]],
  ['tussenribspieren', 8, 546, [162, 538]], ['middenrif', 8, 626, [172, 612]],
  ['ademcentrum', 598, 216, [346, 222], null, 'end'], ['keelholte', 598, 256, [314, 246], null, 'end'], ['halsslagader', 598, 292, [352, 290], null, 'end'],
  ['slokdarm', 598, 330, [326, 326], null, 'end'], ['hart', 598, 606, [306, 540], null, 'end']
];

function svg(opt) {
  opt = opt || {};
  var s = '<svg class="plaat ad-plaat" viewBox="0 0 600 720" role="img" aria-label="Het ademhalingsstelsel. Bovenaan het hoofd van opzij, met de neusholte, de mondholte en de keelholte. Daaronder de luchtpijp. In de borst splitst de luchtpijp zich in twee bronchiën, die zich vertakken in de twee longen. Rechts een vergroting van de longblaasjes. Onder de longen ligt het middenrif. Tussen de ribben zitten de tussenribspieren.">';
  s += '<defs><radialGradient id="ad-longkl" cx=".42" cy=".38" r=".75"><stop offset="0" stop-color="#fbd3d7"/><stop offset=".6" stop-color="#f0a9b1"/><stop offset="1" stop-color="#d77c89"/></radialGradient><clipPath id="ad-insetclip"><circle cx="' + INSET[0] + '" cy="' + INSET[1] + '" r="' + (INSET[2] - 2) + '"/></clipPath></defs>';
  /* romp (van voren) en hals */
  s += '<path class="ad-romp" d="M262 300 L262 318 C206 322 152 332 134 374 C124 450 126 560 138 712 L462 712 C474 560 476 450 466 374 C448 332 398 322 364 318 L364 300 Z" fill="' + HUID + '" stroke="' + HUIDLIJN + '" stroke-width="2.5"/>';
  /* hoofd (van opzij, naar links kijkend) */
  s += '<path d="M262 300 C258 272 240 258 220 254 C196 252 180 244 178 232 C174 224 178 218 170 212 C166 208 170 202 166 198 C162 192 156 190 150 186 C140 182 128 176 130 166 C132 154 146 150 154 140 C162 128 160 110 166 96 C180 56 236 28 300 28 C370 28 420 70 424 140 C428 200 410 236 384 258 C372 270 366 284 364 300 Z" fill="' + HUID + '" stroke="' + HUIDLIJN + '" stroke-width="2.5"/>';
  /* hersenen met hersenstam */
  s += '<path d="M190 100 C200 52 280 40 340 50 C400 62 414 120 400 160 C390 186 362 196 332 194 C300 192 260 180 230 160 C202 140 186 122 190 100 Z" fill="#f1e8f5" stroke="#9b80ab" stroke-width="1.5"/>';
  s += T(298, 120, 'hersenen', 'middle', 'ad-klein');
  s += deel('ademcentrum', '<path class="ad-vorm" d="M330 188 C336 202 338 224 334 248 L352 248 C354 224 352 202 346 186 Z" fill="#d5bfe2" stroke="#7d5a91" stroke-width="1.5"/><circle class="ad-ac" cx="342" cy="224" r="6" fill="#7d5a91"/>', 'M330 186 L348 186 L354 250 L332 250 Z', 'vlak');
  /* neusholte */
  s += deel('neusholte', '<path class="ad-vorm" d="M136 166 C150 150 210 146 270 148 C288 150 294 160 292 178 L170 180 C150 180 138 176 136 166 Z" fill="#fde7df" stroke="#b5485a" stroke-width="1.8"/>' +
    '<path d="M196 160 q14 -7 30 0 q14 -7 30 0 M206 171 q14 -6 28 0 q14 -6 28 0" fill="none" stroke="#d68a8a" stroke-width="2"/>', 'M136 166 C150 150 210 146 270 148 C288 150 294 160 292 178 L170 180 C150 180 138 176 136 166 Z', 'vlak');
  /* mondholte met tong */
  s += deel('mondholte', '<path class="ad-vorm" d="M168 206 C200 198 250 196 276 200 C292 204 296 216 294 234 C262 240 214 236 176 220 Z" fill="#fde7df" stroke="#b5485a" stroke-width="1.8"/>' +
    '<path d="M194 226 C218 208 262 206 288 222 C286 236 250 240 200 232 Z" fill="#e58a8a"/>', 'M168 206 C200 198 250 196 276 200 C292 204 296 216 294 234 C262 240 214 236 176 220 Z', 'vlak');
  /* keelholte */
  s += deel('keelholte', '<path class="ad-vorm" d="M290 150 C306 148 318 160 320 178 L322 262 L290 262 L292 236 C296 214 296 192 292 178 Z" fill="#fde7df" stroke="#b5485a" stroke-width="1.8"/>', 'M290 150 C306 148 318 160 320 178 L322 262 L290 262 L292 236 C296 214 296 192 292 178 Z', 'vlak');
  /* slokdarm (achter de luchtpijp; in de borst gestippeld) */
  s += deel('slokdarm', '<path class="ad-vorm" d="M312 262 L332 262 L332 336 L312 336 Z" fill="#efc2ad" stroke="#a8735c" stroke-width="1.5"/><path d="M322 340 V600" stroke="#a8735c" stroke-width="2" stroke-dasharray="5 5" fill="none"/>', 'M314 262 L330 262 L330 340 L314 340 Z', 'vlak');
  /* halsslagader met zintuig */
  s += deel('halsslagader', '<path d="M346 344 C348 312 350 282 350 252" fill="none" stroke="#c0262d" stroke-width="6" stroke-linecap="round"/><circle cx="350" cy="290" r="6" fill="#fff" stroke="#c0262d" stroke-width="2.5"/>', 'M346 344 C348 312 350 282 350 252');
  /* ribben en tussenribspieren (achter de longen) */
  var rib = '', spier = '', ribHit = '', spHit = '';
  for (var i = 0; i < 7; i++) {
    var y = 352 + i * 36, y2 = y + 36;
    [-1, 1].forEach(function (k) {
      var d = 'M' + (CX + k * 10) + ' ' + y + ' C' + (CX + k * 60) + ' ' + (y - 8) + ' ' + (CX + k * 128) + ' ' + (y + 2) + ' ' + (CX + k * 152) + ' ' + (y + 34);
      rib += '<path d="' + d + '"/>'; ribHit += d + ' ';
      if (i < 6) {
        for (var j = 0; j < 4; j++) {
          var x = CX + k * (112 + j * 9), ya = y + 6 + j * 7;
          spier += '<path d="M' + x + ' ' + (ya + 6) + ' L' + (x + k * 10) + ' ' + (ya + 26) + '"/>';
        }
        spHit += 'M' + (CX + k * 112) + ' ' + (y + 14) + ' L' + (CX + k * 146) + ' ' + (y2 + 4) + ' ';
      }
    });
  }
  s += '<g class="ad-borstkas">' +
    deel('tussenribspieren', '<g class="ad-vorm" fill="none" stroke="#d26f63" stroke-width="3" stroke-linecap="round">' + spier + '</g>', spHit) +
    deel('ribben', '<g class="ad-vorm" fill="none" stroke="#cdbb9c" stroke-width="7" stroke-linecap="round">' + rib + '</g>', ribHit) + '</g>';
  /* hart (achter de linkerlong, licht) */
  s += deel('hart', '<path class="ad-vorm" d="M300 520 C300 498 330 494 344 508 C360 494 384 502 380 528 C376 556 344 578 324 590 C304 576 300 548 300 520 Z" fill="#e9b4ac" stroke="#b56a62" stroke-width="1.5"/>', 'M300 520 C300 498 330 494 344 508 C360 494 384 502 380 528 C376 556 344 578 324 590 C304 576 300 548 300 520 Z', 'vlak');
  /* longen + bronchiën: één groep die meebeweegt */
  var longR = 'M288 372 C272 360 236 358 210 372 C178 392 166 450 164 520 C162 560 166 590 176 606 C200 588 256 580 290 594 C292 540 292 470 288 372 Z';
  var longL = 'M312 372 C328 360 364 358 390 372 C422 392 434 450 436 520 C438 560 434 590 424 606 C404 596 380 592 362 596 C350 580 330 566 316 560 C312 500 312 430 312 372 Z';
  s += '<g class="ad-longen">' + deel('longen', '<path class="ad-vorm ad-long" fill="url(#ad-longkl)" d="' + longR + '"/><path class="ad-vorm ad-long" fill="url(#ad-longkl)" d="' + longL + '"/>', longR + ' ' + longL, 'vlak');
  var brBuis = '', brHit = '';
  ['r', 'l'].forEach(function (k) {
    brBuis += '<path class="ad-buis b1" d="' + P(BR[k].hoofd) + '"/>'; brHit += P(BR[k].hoofd) + ' ';
    BR[k].tak.forEach(function (t, ti) {
      brBuis += '<path class="ad-buis b2" d="' + P(t) + '"/>'; brHit += P(t) + ' ';
      var e = t[t.length - 1], a = Math.atan2(t[t.length - 1][1] - t[t.length - 2][1], t[t.length - 1][0] - t[t.length - 2][0]);
      for (var m = -1; m <= 1; m += 2) {
        var x2 = e[0] + Math.cos(a + m * .6) * 14, y2 = e[1] + Math.sin(a + m * .6) * 14;
        brBuis += '<path class="ad-buis b3" d="M' + e[0] + ' ' + e[1] + ' L' + x2.toFixed(1) + ' ' + y2.toFixed(1) + '"/><circle class="ad-blaasje" cx="' + x2.toFixed(1) + '" cy="' + y2.toFixed(1) + '" r="3.2"/>';
      }
    });
  });
  s += deel('bronchien', '<g class="ad-vorm">' + brBuis + '</g>', brHit) + '</g>';
  /* luchtpijp met kraakbeenringen */
  var ringen = '';
  for (var ry = 268; ry < 398; ry += 9) ringen += '<path d="M291 ' + ry + ' H309"/>';
  s += deel('luchtpijp', '<path class="ad-vorm" d="M290 262 L310 262 L310 400 L290 400 Z" fill="#f6efe2" stroke="#8a7a63" stroke-width="2"/><g stroke="#b8a888" stroke-width="2.5">' + ringen + '</g>', 'M300 262 V402');
  /* middenrif */
  s += deel('middenrif', '<path class="ad-vorm ad-mr" fill="#d98a7e" stroke="#7c2430" stroke-width="2"/>', '', 'vlak');
  s += T(300, 664, 'buikholte', 'middle', 'ad-klein ad-zacht');
  /* vergroting longblaasjes */
  var ix = INSET[0], iy = INSET[1], ir = INSET[2], tros = '';
  [[0, 0], [-20, -16], [20, -16], [-24, 10], [24, 10], [0, 22], [-8, -30], [12, -32], [-30, -6], [30, -6], [-14, 36], [16, 36]].forEach(function (c) {
    tros += '<circle cx="' + (ix + 8 + c[0]) + '" cy="' + (iy + 4 + c[1]) + '" r="13"/>';
  });
  var net = '';
  for (var n = 0; n < 6; n++) {
    var yy = iy - 34 + n * 14;
    net += '<path d="M' + (ix - 40) + ' ' + yy + ' C' + (ix - 10) + ' ' + (yy - 8) + ' ' + (ix + 20) + ' ' + (yy + 8) + ' ' + (ix + 52) + ' ' + yy + '" stroke="' + (n % 2 ? '#c0262d' : '#1d56b3') + '"/>';
  }
  s += '<path d="M' + (EINDEN[6].pad[EINDEN[6].pad.length - 1][0] + 4) + ' ' + (EINDEN[6].pad[EINDEN[6].pad.length - 1][1]) + ' L' + (ix - ir + 2) + ' ' + (iy + 4) + '" stroke="var(--ol-ink)" stroke-width="1.2" stroke-dasharray="4 3" fill="none"/>';
  s += deel('longblaasjes', '<circle cx="' + ix + '" cy="' + iy + '" r="' + ir + '" fill="#fff" stroke="var(--ol-ink)" stroke-width="1.5"/>' +
    '<g clip-path="url(#ad-insetclip)"><path d="M' + (ix - ir) + ' ' + (iy + 4) + ' L' + (ix - 14) + ' ' + (iy + 4) + '" stroke="#8a7a63" stroke-width="9" stroke-linecap="round"/><g class="ad-tros" fill="#f7c6cc" stroke="#b5485a" stroke-width="1.5">' + tros + '</g><g fill="none" stroke-width="2" opacity=".85">' + net + '</g></g>',
    'M' + (ix - ir) + ' ' + iy + ' a' + ir + ' ' + ir + ' 0 1 0 ' + (2 * ir) + ' 0 a' + ir + ' ' + ir + ' 0 1 0 ' + (-2 * ir) + ' 0', 'vlak');
  s += T(ix, iy + ir + 18, 'longblaasjes', 'middle', 'ad-lbl ad-vnaam');
  /* meter: lucht in de longen */
  s += '<g class="ad-meter"><rect x="540" y="560" width="22" height="120" rx="6" fill="#fff" stroke="var(--ol-line)" stroke-width="2"/><rect class="ad-meterw" x="543" y="563" width="16" height="0" rx="4" fill="#7fb3e0"/>' +
    T(551, 698, 'lucht in', 'middle', 'ad-klein') + T(551, 712, 'de longen', 'middle', 'ad-klein') + '</g>';
  /* namen */
  var nm = '';
  NAMEN.forEach(function (n) {
    var id = n[4] || n[0], anker = n[5] || 'start', tx = n[1], ty = n[2], p = n[3];
    var lx = anker === 'end' ? tx - (n[0].length * 7.4 + 6) : tx + n[0].length * 7.4 + 6;
    nm += '<g class="ad-lbl" data-voor="' + id + '"><path d="M' + lx.toFixed(0) + ' ' + (ty - 5) + ' L' + p[0] + ' ' + p[1] + '" stroke="var(--ol-ink)" stroke-width="1" fill="none"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.5" fill="var(--ol-ink)"/>' +
      T(tx, ty, n[0], anker, 'ad-vnaam') + '</g>';
  });
  s += '<g class="ad-namen">' + nm + '</g>';
  s += '<g class="ad-stof"></g><g class="ad-lucht"></g></svg>';
  return s;
}

/* middenrif: d = 0 (bol, uitgeademd) … 1 (plat, buikademhaling ingeademd) */
function middenrifPad(d) {
  var top = 576 + d * 22, rand = 618 + d * 6, dik = 13;
  return 'M140 ' + rand + ' C160 ' + (top + 8) + ' 254 ' + (top - 4) + ' 300 ' + (top + 18) + ' C346 ' + (top - 4) + ' 440 ' + (top + 8) + ' 460 ' + rand +
    ' L460 ' + (rand + dik) + ' C440 ' + (top + 8 + dik) + ' 346 ' + (top - 4 + dik) + ' 300 ' + (top + 18 + dik) + ' C254 ' + (top - 4 + dik) + ' 160 ' + (top + 8 + dik) + ' 140 ' + (rand + dik) + ' Z';
}

function maak(doos, opt) {
  opt = opt || {};
  doos.innerHTML = TK.uniek(svg(opt));
  var el = doos.querySelector('svg'), api = {svg: el};
  var longen = el.querySelector('.ad-longen'), borst = el.querySelector('.ad-borstkas'), mr = el.querySelector('.ad-mr'), romp = el.querySelector('.ad-romp');
  var tros = el.querySelector('.ad-tros'), meter = el.querySelector('.ad-meterw'), luchtLaag = el.querySelector('.ad-lucht'), stofLaag = el.querySelector('.ad-stof');
  var modus = opt.modus || 'borst', via = opt.via || 'neus', luchtAan = opt.lucht !== false, tempo = opt.tempo || 1;
  el.classList.toggle('zonder-namen', opt.namen === false);
  /* klikken */
  if (opt.klik) {
    el.classList.add('klik');
    Array.prototype.forEach.call(el.querySelectorAll('.ad-deel'), function (g) {
      var id = g.dataset.id;
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
      g.setAttribute('aria-label', opt.verbergNaam ? 'onderdeel van het ademhalingsstelsel' : D[id].naam);
      g.addEventListener('click', function () { opt.klik(id, g); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); opt.klik(id, g); } });
    });
  }
  api.markeer = function (ids) {
    el.classList.toggle('dim', !!(ids && ids.length));
    Array.prototype.forEach.call(el.querySelectorAll('.ad-deel'), function (g) { g.classList.toggle('aan', !!ids && ids.indexOf(g.dataset.id) >= 0); });
  };
  if (opt.hl) api.markeer(opt.hl);
  api.namen = function (aan) { el.classList.toggle('zonder-namen', !aan); };

  /* de stand van de ademhaling: a = 0 (uitgeademd) … 1 (ingeademd) */
  var sx = 1, sy = 1, nu = 0;
  function zet(a) {
    nu = a;
    var b = modus === 'borst' ? a : 0, k = modus === 'buik' ? a : 0;
    sx = 1 + 0.07 * b + 0.015 * k; sy = 1 + 0.02 * b + 0.085 * k;
    longen.setAttribute('transform', 'translate(' + CX + ' ' + TOP + ') scale(' + sx.toFixed(4) + ' ' + sy.toFixed(4) + ') translate(' + (-CX) + ' ' + (-TOP) + ')');
    borst.setAttribute('transform', 'translate(' + CX + ' ' + TOP + ') scale(' + (1 + 0.06 * b).toFixed(4) + ' 1) translate(' + (-CX) + ' ' + (-TOP - 7 * b).toFixed(2) + ')');
    romp.setAttribute('transform', 'translate(' + CX + ' 0) scale(' + (1 + 0.035 * b + 0.02 * k).toFixed(4) + ' 1) translate(' + (-CX) + ' 0)');
    mr.setAttribute('d', middenrifPad(k + 0.15 * b));
    var hit = mr.parentNode.querySelector('.ad-hit'); hit.setAttribute('d', middenrifPad(k + 0.15 * b));
    if (tros) tros.setAttribute('transform', 'translate(' + (INSET[0] + 8) + ' ' + (INSET[1] + 4) + ') scale(' + (1 + 0.1 * a).toFixed(3) + ') translate(' + (-INSET[0] - 8) + ' ' + (-INSET[1] - 4) + ')');
    var h = 114 * (0.35 + 0.65 * a); meter.setAttribute('height', h.toFixed(1)); meter.setAttribute('y', (677 - h).toFixed(1));
  }
  function inLong(p) { return p[1] > CARINA[1] + 1 ? [CX + (p[0] - CX) * sx, TOP + (p[1] - TOP) * sy] : p; }
  /* luchtdeeltjes: 14 stuks, elk naar een eigen vertakking */
  var N = 14, deeltjes = [];
  function bouwLucht() {
    var basis = via === 'mond' ? MONDROUTE : NEUSROUTE;
    deeltjes = [];
    for (var i = 0; i < N; i++) {
      var e = EINDEN[i % EINDEN.length], pad = basis.concat(e.pad.slice(1));
      deeltjes.push({pad: pad, s: i / N * 0.55});
    }
    luchtLaag.innerHTML = deeltjes.map(function () { return '<circle r="5" stroke="#fff" stroke-width="1.5"/>'; }).join('');
    /* stof dat in de neus blijft hangen (alleen bij ademen door de neus) */
    stofLaag.innerHTML = via === 'neus' ? [[168, 166], [186, 158], [210, 168], [232, 156], [252, 170], [196, 172]].map(function (p) { return '<circle class="ad-stofje" cx="' + p[0] + '" cy="' + p[1] + '" r="2.6"/>'; }).join('') : '';
  }
  function plaatsLucht(a, inademen) {
    var els = luchtLaag.children;
    deeltjes.forEach(function (d, i) {
      var f = inademen ? TK.klem(a * 1.6 - d.s) : 1 - TK.klem((1 - a) * 1.6 - d.s);
      var zicht = luchtAan && f > 0.01 && f < 0.985;
      els[i].style.display = zicht ? '' : 'none';
      if (!zicht) return;
      var p = TK.opLijn(d.pad, f), q = inLong(p);
      els[i].setAttribute('cx', q[0].toFixed(1)); els[i].setAttribute('cy', q[1].toFixed(1));
      els[i].setAttribute('fill', inademen ? '#e8343c' : '#4a4a4a');
    });
  }
  bouwLucht();
  /* een ademhaling: 2,4 s inademen, 3 s uitademen (vertraagd). tempo > 1 = sneller */
  var IN = 2.4, UIT = 3.0;
  function fase(t) {
    var per = (IN + UIT), x = ((t * tempo) % per + per) % per;
    if (x < IN) return {a: TK.zacht(x / IN), in: true};
    return {a: 1 - TK.zacht((x - IN) / UIT), in: false};
  }
  var laatsteFase = null;
  function tick(t) {
    var f = fase(t);
    zet(f.a); plaatsLucht(f.a, f.in);
    if (opt.opFase && f.in !== laatsteFase) { laatsteFase = f.in; opt.opFase(f.in); }
  }
  api.zetModus = function (m) { modus = m; el.classList.toggle('is-buik', m === 'buik'); tick(api.sp ? api.sp.tijd() : 0); };
  api.zetVia = function (v) { via = v; bouwLucht(); tick(api.sp ? api.sp.tijd() : 0); };
  api.zetLucht = function (aan) { luchtAan = aan; tick(api.sp ? api.sp.tijd() : 0); };
  api.zetTempo = function (x) { tempo = x; };
  api.stand = function (a) { zet(a); plaatsLucht(a, true); };
  api.punt = function (id) {                    // een punt bij een onderdeel (voor 'volg de lucht')
    var P2 = {neusholte: [214, 164], mondholte: [232, 214], keelholte: [306, 206], luchtpijp: [300, 330], slokdarm: [322, 300], bronchien: inLong([262, 432]), longen: inLong([210, 480]),
      longblaasjes: [INSET[0], INSET[1]], middenrif: [300, 600], bloed: [INSET[0] + 30, INSET[1] - 20], ribben: [180, 400], tussenribspieren: [430, 450], ademcentrum: [342, 224], halsslagader: [350, 290], hart: [340, 540]};
    return P2[id];
  };
  zet(0);
  if (opt.stil) { tick(0.6); api.stop = function () {}; }
  else { api.sp = TK.speler(opt.knopDoos || doos, tick, {stil: 1.6, knop: opt.knop}); api.stop = function () { api.sp.stop(); }; }
  return api;
}

window.ADEMPLAAT = {D: D, VOLGORDE: VOLGORDE, maak: maak, svg: svg};
})();
