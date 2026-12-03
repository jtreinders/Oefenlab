/* Voortplanting – tekeningen (eigen werk, inline SVG) en een kleine afspeler voor animaties.
   Elke tekening: VP.fig.naam(opties) → {svg:'<svg…>', start:function(root){… return stopFunctie}}.
   Alles is schematisch, zoals in een schoolboek: doorsneden met namen, geen realistische afbeeldingen.
   De afspeler is dezelfde als in het Ademhalingslab en het Bloedsomlooplab. */
(function () {
'use strict';
var MINDER = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- kleuren ---------- */
var K = {
  spier: '#eba7ad', spierRand: '#a5485a', slijm: '#c9475c', holte: '#fdf1f2',
  eierstok: '#f3d2b3', eierstokRand: '#a8714a', huid: '#f2cdb6', huidRand: '#a8735c',
  teelbal: '#f6dcb9', bijbal: '#e3bd86', zaadleider: '#5f7fc8', blaas: '#f6ebb6', blaasRand: '#a8902f',
  prostaat: '#d9a8d1', prostaatRand: '#86527f', zaadblaasje: '#c9b8e8', zaadblaasjeRand: '#6a54a0',
  bot: '#ece6d8', botRand: '#a99d84', zwel: '#e9a3a3', plasbuis: '#f8e9a6',
  eicel: '#f7d77a', eicelRand: '#9a7a1c', zaad: '#3a63b8', bloed: '#c0262d', water: '#dcecfb', placenta: '#b8506a',
  inkt: 'var(--ol-ink)', zacht: 'var(--ol-soft)'
};

/* ---------- afspeler ---------- */
function speler(root, tick, opt) {
  opt = opt || {};
  var knop = opt.knop || root.querySelector(':scope > .speel');
  if (!knop) { knop = document.createElement('button'); knop.className = 'speel'; knop.type = 'button'; root.appendChild(knop); }
  var t = 0, laatst = null, loopt = !MINDER && !opt.wacht, klaar = false, raf = 0, weg = false;
  function zet() {
    knop.textContent = klaar ? '↻' : loopt ? '❚❚' : '▶';
    knop.setAttribute('aria-label', klaar ? 'Opnieuw afspelen' : loopt ? 'Pauze' : 'Afspelen');
    if (opt.opZet) opt.opZet(loopt, klaar);
  }
  function frame(nu) {
    if (weg) return;
    if (laatst == null) laatst = nu;
    var dt = Math.max(0, Math.min(0.1, (nu - laatst) / 1000)); laatst = nu;
    if (loopt && !document.hidden) {
      t += dt * (opt.snelheid ? opt.snelheid() : 1);
      if (opt.duur && t >= opt.duur) { t = opt.duur; loopt = false; klaar = true; zet(); }
      tick(t, dt);
    }
    raf = requestAnimationFrame(frame);
  }
  function klik() {
    if (klaar) { t = 0; klaar = false; loopt = true; } else loopt = !loopt;
    laatst = null; zet(); tick(t, 0);
  }
  knop.addEventListener('click', klik);
  if (MINDER && opt.stil != null) { t = opt.stil; if (opt.duur && t >= opt.duur) klaar = true; }
  tick(t, 0);
  zet(); raf = requestAnimationFrame(frame);
  return {
    stop: function () { weg = true; cancelAnimationFrame(raf); knop.removeEventListener('click', klik); },
    zetTijd: function (x) { t = x; klaar = opt.duur ? x >= opt.duur : false; tick(t, 0); zet(); },
    tijd: function () { return t; },
    speelt: function () { return loopt; },
    pauze: function () { loopt = false; zet(); },
    speel: function () { if (klaar) { t = 0; klaar = false; } loopt = true; laatst = null; zet(); },
    knop: knop
  };
}

/* ---------- hulpjes ---------- */
function f1(x) { return Math.round(x * 10) / 10; }
function T(x, y, s, a, c) { return '<text x="' + f1(x) + '" y="' + f1(y) + '"' + (a ? ' text-anchor="' + a + '"' : '') + (c ? ' class="' + c + '"' : '') + '>' + s + '</text>'; }
function pijl(x1, y1, x2, y2, kleur, dik) {
  var a = Math.atan2(y2 - y1, x2 - x1), k = kleur || K.inkt, w = dik || 3, l = 6 + w * 2;
  var hx = x2 - Math.cos(a) * l, hy = y2 - Math.sin(a) * l;
  return '<path d="M' + f1(x1) + ' ' + f1(y1) + ' L' + f1(hx) + ' ' + f1(hy) + '" stroke="' + k + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"/>' +
    '<path d="M' + f1(x2) + ' ' + f1(y2) + ' L' + f1(hx + Math.cos(a + 1.57) * l * .55) + ' ' + f1(hy + Math.sin(a + 1.57) * l * .55) + ' L' + f1(hx - Math.cos(a + 1.57) * l * .55) + ' ' + f1(hy - Math.sin(a + 1.57) * l * .55) + 'Z" fill="' + k + '"/>';
}
function svgOpen(vb, alt, cls) { return '<svg class="tk' + (cls ? ' ' + cls : '') + '" viewBox="' + vb + '" role="img" aria-label="' + alt.replace(/"/g, '&quot;') + '">'; }
function q(root, s) { return root.querySelector(s); }
function qa(root, s) { return Array.prototype.slice.call(root.querySelectorAll(s)); }
function klem(x, a, b) { return Math.max(a, Math.min(b, x)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function zacht(t) { t = klem(t, 0, 1); return t * t * (3 - 2 * t); }
function fase(t, a, b) { return klem((t - a) / (b - a), 0, 1); }
function toeval(n) { var s = n * 9301 + 49297; return function () { s = (s * 9301 + 49297) % 233280; return s / 233280; }; }
function lbl(x, y, tekst, a, nx, ny) {
  /* naam met een aanwijslijntje naar (nx, ny) */
  var lijn = nx == null ? '' : '<path class="vp-lijn" d="M' + f1(a === 'end' ? x + 4 : x - 4) + ' ' + f1(y - 5) + ' L' + f1(nx) + ' ' + f1(ny) + '"/>' + '<circle class="vp-punt" cx="' + f1(nx) + '" cy="' + f1(ny) + '" r="3"/>';
  return '<g class="vp-lbl">' + lijn + '<text class="halo" x="' + f1(x) + '" y="' + f1(y) + '" text-anchor="' + (a || 'start') + '">' + tekst + '</text></g>';
}
function deel(id, naam, inhoud) { return '<g class="vp-deel" data-id="' + id + '" tabindex="0" role="button" aria-label="' + naam + '">' + inhoud + '</g>'; }
/* een zaadcel: kop + zweepstaartje; hoek a in graden (kop wijst die kant op) */
function zaadcel(cls) {
  return '<g class="' + (cls || 'vp-zaad') + '"><path d="M-3 0 C-9 -4 -13 4 -19 0 C-24 -3 -27 3 -31 0" stroke="#fff" stroke-width="3.4" fill="none" stroke-linecap="round"/><path d="M-3 0 C-9 -4 -13 4 -19 0 C-24 -3 -27 3 -31 0" stroke="' + K.zaad + '" stroke-width="1.6" fill="none" stroke-linecap="round"/><ellipse cx="0" cy="0" rx="5" ry="3.4" fill="' + K.zaad + '" stroke="#fff" stroke-width="1.2"/></g>';
}
function zetZaad(el, x, y, a, s) { el.setAttribute('transform', 'translate(' + f1(x) + ' ' + f1(y) + ') rotate(' + f1(a) + ')' + (s ? ' scale(' + s + ')' : '')); }

var F = {};

/* ======================================================================
   1. Vrouwelijke voortplantingsorganen, vooraanzicht (doorsnede)
   ====================================================================== */
var VX = 380; /* midden */
function vx(d) { return VX + d; }
/* eileider links, van baarmoeder naar trechter */
var EILEIDER_L = 'M' + vx(-40) + ' 150 C' + vx(-66) + ' 140 ' + vx(-86) + ' 118 ' + vx(-112) + ' 110 C' + vx(-142) + ' 101 ' + vx(-178) + ' 104 ' + vx(-194) + ' 128 C' + vx(-202) + ' 140 ' + vx(-204) + ' 152 ' + vx(-200) + ' 162';
/* dezelfde weg andersom: van trechter naar de baarmoederholte (voor de eicel) */
var EIWEG_L = 'M' + vx(-200) + ' 162 C' + vx(-204) + ' 152 ' + vx(-202) + ' 140 ' + vx(-194) + ' 128 C' + vx(-178) + ' 104 ' + vx(-142) + ' 101 ' + vx(-112) + ' 110 C' + vx(-86) + ' 118 ' + vx(-66) + ' 140 ' + vx(-40) + ' 150 L' + vx(-20) + ' 168';
var SLIJM = 'M' + vx(-42) + ' 150 C' + vx(-15) + ' 142 ' + vx(15) + ' 142 ' + vx(42) + ' 150 C' + vx(34) + ' 196 ' + vx(16) + ' 232 ' + vx(4) + ' 262 L' + vx(-4) + ' 262 C' + vx(-16) + ' 232 ' + vx(-34) + ' 196 ' + vx(-42) + ' 150 Z';
function vrouwHelft() {
  var tr = vx(-200), ty = 162;
  return '' +
    /* eierstokband */
    '<path d="M' + vx(-118) + ' 190 L' + vx(-60) + ' 176" stroke="#dcaab0" stroke-width="5" stroke-linecap="round"/>' +
    /* eileider: buis met holte */
    '<g class="vp-p-eileider"><path d="' + EILEIDER_L + '" stroke="' + K.spierRand + '" stroke-width="13" fill="none" stroke-linecap="round"/>' +
    '<path d="' + EILEIDER_L + '" stroke="' + K.spier + '" stroke-width="10" fill="none" stroke-linecap="round"/>' +
    '<path d="' + EILEIDER_L + '" stroke="' + K.holte + '" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
    /* trechter met franjes */
    [[-14, 10], [-8, 16], [1, 18], [10, 14], [15, 7]].map(function (p) { return '<path d="M' + tr + ' ' + ty + ' L' + (tr + p[0]) + ' ' + (ty + p[1]) + '" stroke="' + K.spierRand + '" stroke-width="6.5" stroke-linecap="round"/><path d="M' + tr + ' ' + ty + ' L' + (tr + p[0]) + ' ' + (ty + p[1]) + '" stroke="' + K.spier + '" stroke-width="4" stroke-linecap="round"/>'; }).join('') + '</g>' +
    /* eierstok */
    '<g class="vp-p-eierstok"><ellipse cx="' + vx(-150) + '" cy="198" rx="37" ry="22" transform="rotate(-16 ' + vx(-150) + ' 198)" fill="' + K.eierstok + '" stroke="' + K.eierstokRand + '" stroke-width="2"/>' +
    '<circle cx="' + vx(-170) + '" cy="203" r="3.5" fill="#fbe9d6" stroke="#c99a70"/><circle cx="' + vx(-130) + '" cy="197" r="3" fill="#fbe9d6" stroke="#c99a70"/><circle cx="' + vx(-150) + '" cy="208" r="2.6" fill="#fbe9d6" stroke="#c99a70"/></g>';
}
function vrouwSvg(opt) {
  opt = opt || {};
  var dik = opt.dik == null ? 0.7 : opt.dik; /* dikte slijmvlies 0..1 */
  var f = 1 - (0.12 + 0.5 * dik), cy = 196;
  var s = '';
  s += '<g class="vp-p-vagina"><path d="M' + vx(-31) + ' 300 C' + vx(-36) + ' 340 ' + vx(-33) + ' 400 ' + vx(-29) + ' 444 L' + vx(29) + ' 444 C' + vx(33) + ' 400 ' + vx(36) + ' 340 ' + vx(31) + ' 300 Z" fill="' + K.spier + '" stroke="' + K.spierRand + '" stroke-width="2"/>' +
    '<path d="M' + vx(-9) + ' 303 C' + vx(-13) + ' 340 ' + vx(-12) + ' 400 ' + vx(-11) + ' 444 L' + vx(11) + ' 444 C' + vx(12) + ' 400 ' + vx(13) + ' 340 ' + vx(9) + ' 303 Z" fill="' + K.holte + '"/></g>';
  s += vrouwHelft() + '<g transform="matrix(-1 0 0 1 ' + (2 * VX) + ' 0)">' + vrouwHelft() + '</g>';
  s += '<g class="vp-p-baarmoeder"><path d="M' + VX + ' 118 C' + vx(52) + ' 116 ' + vx(78) + ' 138 ' + vx(76) + ' 172 C' + vx(73) + ' 214 ' + vx(46) + ' 238 ' + vx(33) + ' 268 L' + vx(31) + ' 302 L' + vx(-31) + ' 302 L' + vx(-33) + ' 268 C' + vx(-46) + ' 238 ' + vx(-73) + ' 214 ' + vx(-76) + ' 172 C' + vx(-78) + ' 138 ' + vx(-52) + ' 116 ' + VX + ' 118 Z" fill="' + K.spier + '" stroke="' + K.spierRand + '" stroke-width="2"/></g>';
  s += '<g class="vp-p-slijmvlies"><path d="' + SLIJM + '" fill="' + K.slijm + '"/></g>';
  s += '<path class="vp-holte" d="' + SLIJM + '" fill="' + K.holte + '" transform="translate(' + f1(VX * (1 - f)) + ' ' + f1(cy * (1 - f)) + ') scale(' + f1(f * 100) / 100 + ')"/>';
  s += '<rect x="' + vx(-4) + '" y="258" width="8" height="46" fill="' + K.holte + '"/>';
  return s;
}
var VROUW_DELEN = {
  eierstok: {naam: 'eierstok', tekst: 'Hier liggen de eicellen. Vanaf de puberteit rijpt hier elke maand meestal één eicel. De eierstokken maken ook vrouwelijke geslachtshormonen.'},
  eileider: {naam: 'eileider', tekst: 'Een buis van de eierstok naar de baarmoeder. Het begin is een trechter met franjes. Die vangt de eicel op bij de eisprong. In de eileider vindt de bevruchting plaats.'},
  baarmoeder: {naam: 'baarmoeder', tekst: 'Een gespierd orgaan. Hier groeit een bevruchte eicel uit tot een baby. Bij de bevalling duwen de spieren van de baarmoeder de baby naar buiten.'},
  slijmvlies: {naam: 'baarmoederslijmvlies', tekst: 'De binnenste laag van de baarmoeder, met slijmklieren en bloedvaten. Elke maand wordt het dikker. Hierin kan een embryo innestelen. Wordt er niets ingenesteld, dan laat het los: de menstruatie.'},
  baarmoederhals: {naam: 'baarmoederhals', tekst: 'Het smalle onderste deel van de baarmoeder. Het verbindt de baarmoeder met de vagina.'},
  baarmoedermond: {naam: 'baarmoedermond', tekst: 'De opening van de baarmoeder naar de vagina. Een slijmprop sluit hem af. Zo komen er minder snel ziekteverwekkers in de baarmoeder.'},
  vagina: {naam: 'vagina', tekst: 'Een gespierde buis van de baarmoedermond naar buiten. Hier komt bij geslachtsgemeenschap het sperma terecht. Bij de bevalling komt de baby hierdoor naar buiten. Ook menstruatiebloed verlaat zo het lichaam.'}
};
function vrouwLabels() {
  return deel('eileider', 'eileider', lbl(vx(232), 50, 'eileider', 'start', vx(150), 103)) +
    deel('eierstok', 'eierstok', lbl(vx(-232), 236, 'eierstok', 'end', vx(-160), 212)) +
    deel('baarmoeder', 'baarmoeder', lbl(vx(232), 98, 'baarmoeder', 'start', vx(52), 132)) +
    deel('slijmvlies', 'baarmoederslijmvlies', lbl(vx(232), 192, 'baarmoeder-', 'start', vx(28), 186) + '<text class="halo" x="' + vx(232) + '" y="210">slijmvlies</text>') +
    deel('baarmoederhals', 'baarmoederhals', lbl(vx(232), 276, 'baarmoederhals', 'start', vx(30), 280)) +
    deel('baarmoedermond', 'baarmoedermond', lbl(vx(232), 314, 'baarmoedermond', 'start', vx(6), 302)) +
    deel('vagina', 'vagina', lbl(vx(232), 400, 'vagina', 'start', vx(24), 400));
}
/* klikvlakken over de organen */
function vrouwHits() {
  var h = '';
  h += '<g class="vp-hit" data-id="eileider"><path d="' + EILEIDER_L + '" class="vp-hitlijn"/><path d="' + EILEIDER_L + '" class="vp-hitlijn" transform="matrix(-1 0 0 1 ' + (2 * VX) + ' 0)"/></g>';
  h += '<g class="vp-hit" data-id="eierstok"><ellipse cx="' + vx(-150) + '" cy="198" rx="40" ry="25" class="vp-hitvlak"/><ellipse cx="' + vx(150) + '" cy="198" rx="40" ry="25" class="vp-hitvlak"/></g>';
  h += '<g class="vp-hit" data-id="slijmvlies"><path d="' + SLIJM + '" class="vp-hitvlak"/></g>';
  h += '<g class="vp-hit" data-id="baarmoederhals"><rect x="' + vx(-33) + '" y="262" width="66" height="30" class="vp-hitvlak"/></g>';
  h += '<g class="vp-hit" data-id="baarmoedermond"><rect x="' + vx(-33) + '" y="292" width="66" height="16" class="vp-hitvlak"/></g>';
  h += '<g class="vp-hit" data-id="vagina"><rect x="' + vx(-34) + '" y="310" width="68" height="134" class="vp-hitvlak"/></g>';
  return h;
}
function baarmoederHitVoor() {
  return '<g class="vp-hit" data-id="baarmoeder"><path d="M' + VX + ' 118 C' + vx(52) + ' 116 ' + vx(78) + ' 138 ' + vx(76) + ' 172 C' + vx(73) + ' 214 ' + vx(46) + ' 238 ' + vx(33) + ' 262 L' + vx(-33) + ' 262 C' + vx(-46) + ' 238 ' + vx(-73) + ' 214 ' + vx(-76) + ' 172 C' + vx(-78) + ' 138 ' + vx(-52) + ' 116 ' + VX + ' 118 Z" class="vp-hitvlak"/></g>';
}

F.vrouw = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 760 470', 'Vrouwelijke voortplantingsorganen, van voren gezien, in doorsnede.', 'vp-plaat' + (opt.namen === false ? ' zonder-namen' : '') + (opt.klik ? ' klik' : ''));
  s += vrouwSvg(opt);
  s += '<path class="vp-route" d="' + EIWEG_L + '" fill="none" stroke="none"/>';
  s += '<g class="vp-laag"></g>';
  if (opt.klik) s += baarmoederHitVoor() + vrouwHits();
  s += '<g class="vp-namen">' + vrouwLabels() + '</g>';
  s += '</svg>';
  return {svg: s, start: function (root) { return koppelDelen(root, opt, VROUW_DELEN); }};
};

/* ======================================================================
   2. Mannelijke voortplantingsorganen, zijaanzicht (doorsnede)
   ====================================================================== */
var ZAADLEIDER = 'M418 446 C444 420 444 372 424 346 C398 316 338 300 326 262 C312 214 312 120 372 98 C440 74 494 120 480 172 L468 204 C458 224 438 238 418 248';
var PLASBUIS = 'M400 214 L400 270 C399 292 386 304 368 312 L298 418';
var ZAADWEG = 'M394 414 C404 400 416 396 424 404 C432 414 430 436 418 446 ' + ZAADLEIDER.replace(/^M418 446 /, '') + ' L402 262 L400 272 C399 292 386 304 368 312 L290 422';
function manSvg(opt) {
  opt = opt || {};
  var s = '';
  /* lichaamscontour */
  s += '<path d="M250 40 C236 130 252 222 318 290 M560 40 C584 150 566 276 500 330 C478 346 452 352 430 352" fill="none" stroke="#c9cfdb" stroke-width="2" stroke-dasharray="6 6"/>';
  /* schaambeen */
  s += '<g class="vp-p-schaambeen"><rect x="282" y="198" width="38" height="78" rx="18" transform="rotate(-24 301 237)" fill="' + K.bot + '" stroke="' + K.botRand + '" stroke-width="2"/></g>';
  /* blaas */
  s += '<g class="vp-p-blaas"><ellipse cx="398" cy="164" rx="60" ry="52" fill="' + K.blaas + '" stroke="' + K.blaasRand + '" stroke-width="2"/></g>';
  /* zaadblaasje */
  s += '<g class="vp-p-zaadblaasje"><ellipse cx="468" cy="214" rx="15" ry="36" transform="rotate(-28 468 214)" fill="' + K.zaadblaasje + '" stroke="' + K.zaadblaasjeRand + '" stroke-width="2"/>' +
    '<path d="M462 200 q8 6 0 12 q-8 6 0 12" stroke="' + K.zaadblaasjeRand + '" stroke-width="1.2" fill="none" opacity=".6"/></g>';
  /* prostaat */
  s += '<g class="vp-p-prostaat"><ellipse cx="402" cy="252" rx="34" ry="24" fill="' + K.prostaat + '" stroke="' + K.prostaatRand + '" stroke-width="2"/></g>';
  /* balzak en teelbal */
  s += '<g class="vp-p-balzak"><ellipse cx="388" cy="412" rx="50" ry="54" fill="' + K.huid + '" stroke="' + K.huidRand + '" stroke-width="2"/></g>';
  s += '<g class="vp-p-teelbal"><ellipse cx="390" cy="416" rx="26" ry="33" fill="' + K.teelbal + '" stroke="' + K.eierstokRand + '" stroke-width="2"/>' +
    '<path d="M378 400 q8 -6 14 2 q6 8 -2 14 q-8 6 -2 14 M382 420 q6 4 12 -2" stroke="#d4a978" stroke-width="1.5" fill="none"/></g>';
  s += '<g class="vp-p-bijbal"><path d="M406 386 C434 392 436 440 412 450 C422 430 422 400 406 386 Z" fill="' + K.bijbal + '" stroke="' + K.eierstokRand + '" stroke-width="1.6"/></g>';
  /* penis met zwellichaam, eikel en voorhuid */
  s += '<g class="vp-p-penis"><path d="M346 300 L271 404 C266 416 290 432 299 425 L376 322 Z" fill="' + K.huid + '" stroke="' + K.huidRand + '" stroke-width="2"/></g>';
  s += '<g class="vp-p-zwellichaam"><path d="M350 316 L284 408 L294 414 L362 322 Z" fill="' + (opt.erectie ? '#c64a52' : K.zwel) + '" stroke="#b5636a" stroke-width="1"/></g>';
  s += '<g class="vp-p-eikel"><ellipse cx="281" cy="428" rx="21" ry="16" transform="rotate(-54 281 428)" fill="#e9a6a2" stroke="' + K.huidRand + '" stroke-width="2"/></g>';
  s += '<g class="vp-p-voorhuid"><path d="M268 408 C266 420 284 436 298 428" stroke="' + K.huidRand + '" stroke-width="12" fill="none" stroke-linecap="round"/><path d="M268 408 C266 420 284 436 298 428" stroke="' + K.huid + '" stroke-width="8.5" fill="none" stroke-linecap="round"/></g>';
  /* plasbuis */
  s += '<g class="vp-p-plasbuis"><path d="' + PLASBUIS + ' L285 437" stroke="#b39436" stroke-width="7" fill="none" stroke-linecap="round"/><path d="' + PLASBUIS + ' L285 437" stroke="' + K.plasbuis + '" stroke-width="4" fill="none" stroke-linecap="round"/></g>';
  /* zaadleider */
  s += '<g class="vp-p-zaadleider"><path d="' + ZAADLEIDER + '" stroke="#34508f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="' + ZAADLEIDER + '" stroke="' + K.zaadleider + '" stroke-width="4" fill="none" stroke-linecap="round"/></g>';
  return s;
}
var MAN_DELEN = {
  teelbal: {naam: 'teelbal', tekst: 'Vanaf de puberteit maken de teelballen (zaadballen) elke dag miljoenen zaadcellen. Ze maken ook mannelijke geslachtshormonen, zoals testosteron.'},
  bijbal: {naam: 'bijbal', tekst: 'Ligt tegen de teelbal aan. Hier worden de zaadcellen tijdelijk bewaard tot een zaadlozing.'},
  balzak: {naam: 'balzak', tekst: 'Huidzak met de twee teelballen. De balzak hangt buiten het lichaam. Daar is het iets koeler, en dat is beter voor het maken van zaadcellen.'},
  zaadleider: {naam: 'zaadleider', tekst: 'Een buis van de bijbal naar de plasbuis. Bij een zaadlozing gaan de zaadcellen hierdoor naar de plasbuis.'},
  zaadblaasje: {naam: 'zaadblaasje', tekst: 'Maakt een vocht met suikers. Dat geeft de zaadcellen energie om te zwemmen.'},
  prostaat: {naam: 'prostaat', tekst: 'Een klier onder de blaas. Hij maakt vocht dat de zaadcellen in leven houdt. Zaadcellen met dit vocht heet sperma.'},
  plasbuis: {naam: 'plasbuis', tekst: 'Een buis van de blaas door de prostaat en de penis naar buiten. Door de plasbuis gaan urine én sperma, maar nooit tegelijk.'},
  penis: {naam: 'penis', tekst: 'Hiermee plas je. Bij geslachtsgemeenschap brengt de stijve penis het sperma in de vagina.'},
  zwellichaam: {naam: 'zwellichaam', tekst: 'Sponsachtig weefsel in de penis. Bij opwinding loopt het vol bloed. De penis wordt dan groter en stijf: een erectie.'},
  eikel: {naam: 'eikel', tekst: 'Het voorste, gevoeligste deel van de penis. Hier zit de plasbuisopening.'},
  voorhuid: {naam: 'voorhuid', tekst: 'Een plooi huid over de eikel. Hij beschermt de gevoelige eikel.'},
  blaas: {naam: 'urineblaas', tekst: 'Hoort niet bij de voortplantingsorganen. Hier wordt urine bewaard. De plasbuis begint onder de blaas.'},
  schaambeen: {naam: 'schaambeen', tekst: 'Een deel van je bekken. Het hoort niet bij de voortplantingsorganen, maar helpt je om je te oriënteren in de tekening.'}
};
function manLabels() {
  return deel('blaas', 'urineblaas', lbl(560, 78, 'urineblaas', 'start', 430, 128)) +
    deel('zaadleider', 'zaadleider', lbl(180, 120, 'zaadleider', 'end', 318, 170)) +
    deel('zaadblaasje', 'zaadblaasje', lbl(560, 196, 'zaadblaasje', 'start', 478, 206)) +
    deel('prostaat', 'prostaat', lbl(560, 270, 'prostaat', 'start', 428, 258)) +
    deel('schaambeen', 'schaambeen', lbl(180, 232, 'schaambeen', 'end', 296, 236)) +
    deel('plasbuis', 'plasbuis', lbl(180, 300, 'plasbuis', 'end', 370, 311)) +
    deel('zwellichaam', 'zwellichaam', lbl(180, 350, 'zwellichaam', 'end', 318, 364)) +
    deel('voorhuid', 'voorhuid', lbl(180, 404, 'voorhuid', 'end', 268, 410)) +
    deel('eikel', 'eikel', lbl(180, 452, 'eikel', 'end', 276, 438)) +
    deel('penis', 'penis', lbl(560, 330, 'penis', 'start', 360, 322)) +
    deel('bijbal', 'bijbal', lbl(560, 400, 'bijbal', 'start', 428, 410)) +
    deel('teelbal', 'teelbal', lbl(560, 440, 'teelbal', 'start', 398, 432)) +
    deel('balzak', 'balzak', lbl(560, 470, 'balzak', 'start', 418, 458));
}
function manHits() {
  var h = '';
  function v(id, inhoud) { h += '<g class="vp-hit" data-id="' + id + '">' + inhoud + '</g>'; }
  v('balzak', '<path d="M338 412 C338 360 438 360 438 412 C438 470 338 470 338 412 Z" class="vp-hitvlak"/>');
  v('penis', '<path d="M346 300 L271 404 C266 416 290 432 299 425 L376 322 Z" class="vp-hitvlak"/>');
  v('blaas', '<ellipse cx="398" cy="164" rx="60" ry="52" class="vp-hitvlak"/>');
  v('schaambeen', '<rect x="282" y="198" width="38" height="78" rx="18" transform="rotate(-24 301 237)" class="vp-hitvlak"/>');
  v('zaadblaasje', '<ellipse cx="468" cy="214" rx="17" ry="38" transform="rotate(-28 468 214)" class="vp-hitvlak"/>');
  v('prostaat', '<ellipse cx="402" cy="252" rx="34" ry="24" class="vp-hitvlak"/>');
  v('teelbal', '<ellipse cx="390" cy="416" rx="26" ry="33" class="vp-hitvlak"/>');
  v('bijbal', '<path d="M406 386 C434 392 436 440 412 450 C422 430 422 400 406 386 Z" class="vp-hitvlak"/>');
  v('zwellichaam', '<path d="M350 316 L284 408 L294 414 L362 322 Z" class="vp-hitvlak"/>');
  v('eikel', '<ellipse cx="281" cy="430" rx="18" ry="13" transform="rotate(-54 281 430)" class="vp-hitvlak"/>');
  v('voorhuid', '<path d="M268 408 C266 420 284 436 298 428" class="vp-hitlijn"/>');
  v('plasbuis', '<path d="' + PLASBUIS + '" class="vp-hitlijn"/>');
  v('zaadleider', '<path d="' + ZAADLEIDER + '" class="vp-hitlijn"/>');
  return h;
}
F.man = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 760 480', 'Mannelijke voortplantingsorganen, van opzij gezien, in doorsnede. De voorkant van het lichaam is links.', 'vp-plaat' + (opt.namen === false ? ' zonder-namen' : '') + (opt.klik ? ' klik' : ''));
  s += manSvg(opt);
  s += '<path class="vp-route" d="' + ZAADWEG + '" fill="none" stroke="none"/>';
  s += '<g class="vp-laag"></g>';
  if (opt.klik) s += manHits();
  s += '<g class="vp-namen">' + manLabels() + '</g>';
  s += T(40, 30, '← voorkant', 'start', 'k zacht');
  s += '</svg>';
  return {svg: s, start: function (root) { return koppelDelen(root, opt, MAN_DELEN); }};
};

/* ======================================================================
   3. Uitwendige geslachtsorganen (schematisch)
   ====================================================================== */
var UIT_DELEN = {
  schaamlippen: {naam: 'buitenste schaamlippen', tekst: 'Twee huidplooien aan de buitenkant van de vulva. Ze beschermen de openingen erbinnen.'},
  binnenschaamlippen: {naam: 'binnenste schaamlippen', tekst: 'Twee dunnere plooien binnen de buitenste schaamlippen. Ze beschermen de vaginaopening en de plasbuisopening. Bij iedereen zien ze er anders uit.'},
  clitoris: {naam: 'eikel van de clitoris', tekst: 'Het zichtbare, heel gevoelige deel van de clitoris. De rest van de clitoris, met zwellichamen, ligt dieper in het lichaam.'},
  plasopening_v: {naam: 'plasbuisopening', tekst: 'Hier komt de urine naar buiten. Deze opening ligt tussen de clitoris en de vaginaopening.'},
  vaginaopening: {naam: 'vaginaopening', tekst: 'De opening van de vagina. Menstruatiebloed komt hier naar buiten, en bij de bevalling de baby.'},
  anus: {naam: 'anus', tekst: 'Hoort niet bij de geslachtsorganen. Het is het einde van je darmkanaal.'},
  penis_u: {naam: 'penis', tekst: 'Met zwellichamen en de plasbuis. Hiermee plas je en bij geslachtsgemeenschap brengt de penis het sperma in de vagina.'},
  eikel_u: {naam: 'eikel', tekst: 'Het voorste, gevoeligste deel van de penis.'},
  voorhuid_u: {naam: 'voorhuid', tekst: 'Een plooi huid die de eikel bedekt en beschermt. Soms wordt de voorhuid verwijderd. Dat heet besnijdenis.'},
  plasopening_m: {naam: 'plasbuisopening', tekst: 'Hier komen urine en sperma naar buiten, nooit tegelijk.'},
  balzak_u: {naam: 'balzak met teelballen', tekst: 'In de balzak liggen de twee teelballen. Die maken zaadcellen en testosteron.'}
};
F.uitwendig = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 760 440', 'Uitwendige geslachtsorganen, schematisch. Links de vulva van onderen gezien, rechts de penis en de balzak van voren gezien.', 'vp-plaat' + (opt.namen === false ? ' zonder-namen' : '') + (opt.klik ? ' klik' : ''));
  var cx = 200;
  s += T(cx, 26, 'vulva (van onderen gezien)', 'middle', 'vet');
  s += '<path d="M' + cx + ' 58 C' + (cx - 78) + ' 92 ' + (cx - 86) + ' 300 ' + cx + ' 348 C' + (cx + 86) + ' 300 ' + (cx + 78) + ' 92 ' + cx + ' 58 Z" fill="' + K.huid + '" stroke="' + K.huidRand + '" stroke-width="2"/>';
  s += '<path d="M' + cx + ' 96 C' + (cx - 44) + ' 132 ' + (cx - 46) + ' 278 ' + cx + ' 318 C' + (cx + 46) + ' 278 ' + (cx + 44) + ' 132 ' + cx + ' 96 Z" fill="#e7a3a3" stroke="#b5636a" stroke-width="1.6"/>';
  s += '<path d="M' + cx + ' 128 C' + (cx - 20) + ' 162 ' + (cx - 21) + ' 268 ' + cx + ' 300 C' + (cx + 21) + ' 268 ' + (cx + 20) + ' 162 ' + cx + ' 128 Z" fill="#f8dada"/>';
  s += '<path d="M' + (cx - 12) + ' 122 Q' + cx + ' 102 ' + (cx + 12) + ' 122" stroke="#b5636a" stroke-width="2" fill="none"/><circle cx="' + cx + '" cy="124" r="6.5" fill="#d36b78" stroke="#a24855"/>';
  s += '<ellipse cx="' + cx + '" cy="170" rx="2.6" ry="4.5" fill="#7a3440"/>';
  s += '<ellipse cx="' + cx + '" cy="236" rx="12" ry="27" fill="#b9545e" stroke="#8d3a44" stroke-width="1.5"/>';
  s += '<circle cx="' + cx + '" cy="392" r="10" fill="#d9a48c" stroke="' + K.huidRand + '" stroke-width="1.6"/><circle cx="' + cx + '" cy="392" r="3" fill="#8a5a48"/>';
  var mx = 572;
  s += T(mx, 26, 'penis en balzak (van voren)', 'middle', 'vet');
  s += '<ellipse cx="' + (mx - 38) + '" cy="236" rx="40" ry="48" fill="#ebbaa3" stroke="' + K.huidRand + '" stroke-width="2"/><ellipse cx="' + (mx + 38) + '" cy="236" rx="40" ry="48" fill="#ebbaa3" stroke="' + K.huidRand + '" stroke-width="2"/>';
  s += '<ellipse cx="' + (mx - 38) + '" cy="240" rx="22" ry="29" fill="none" stroke="' + K.huidRand + '" stroke-width="1.4" stroke-dasharray="4 4"/><ellipse cx="' + (mx + 38) + '" cy="240" rx="22" ry="29" fill="none" stroke="' + K.huidRand + '" stroke-width="1.4" stroke-dasharray="4 4"/>';
  s += '<path d="M' + (mx - 22) + ' 72 L' + (mx - 22) + ' 268 L' + (mx + 22) + ' 268 L' + (mx + 22) + ' 72 Z" fill="' + K.huid + '" stroke="' + K.huidRand + '" stroke-width="2"/>';
  s += '<ellipse cx="' + mx + '" cy="290" rx="25" ry="28" fill="#e9a6a2" stroke="' + K.huidRand + '" stroke-width="2"/>';
  s += '<path d="M' + (mx - 25) + ' 268 C' + (mx - 26) + ' 286 ' + (mx + 26) + ' 286 ' + (mx + 25) + ' 268 L' + (mx + 22) + ' 262 L' + (mx - 22) + ' 262 Z" fill="' + K.huid + '" stroke="' + K.huidRand + '" stroke-width="2"/>';
  s += '<path d="M' + mx + ' 306 L' + mx + ' 316" stroke="#7a3440" stroke-width="3" stroke-linecap="round"/>';
  if (opt.klik) {
    s += '<g class="vp-hit" data-id="schaamlippen"><path d="M' + cx + ' 58 C' + (cx - 78) + ' 92 ' + (cx - 86) + ' 300 ' + cx + ' 348 C' + (cx + 86) + ' 300 ' + (cx + 78) + ' 92 ' + cx + ' 58 Z" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="binnenschaamlippen"><path d="M' + cx + ' 96 C' + (cx - 44) + ' 132 ' + (cx - 46) + ' 278 ' + cx + ' 318 C' + (cx + 46) + ' 278 ' + (cx + 44) + ' 132 ' + cx + ' 96 Z" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="vaginaopening"><ellipse cx="' + cx + '" cy="236" rx="15" ry="30" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="plasopening_v"><circle cx="' + cx + '" cy="170" r="10" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="clitoris"><circle cx="' + cx + '" cy="122" r="12" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="anus"><circle cx="' + cx + '" cy="392" r="14" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="balzak_u"><path d="M' + (mx - 78) + ' 236 C' + (mx - 78) + ' 170 ' + (mx + 78) + ' 170 ' + (mx + 78) + ' 236 C' + (mx + 78) + ' 300 ' + (mx - 78) + ' 300 ' + (mx - 78) + ' 236 Z" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="penis_u"><rect x="' + (mx - 22) + '" y="72" width="44" height="186" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="voorhuid_u"><rect x="' + (mx - 26) + '" y="258" width="52" height="22" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="eikel_u"><ellipse cx="' + mx + '" cy="296" rx="22" ry="16" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="plasopening_m"><circle cx="' + mx + '" cy="314" r="9" class="vp-hitvlak"/></g>';
  }
  s += '<g class="vp-namen">' +
    deel('clitoris', 'eikel van de clitoris', lbl(cx - 110, 112, 'eikel van de', 'end', cx - 6, 122) + '<text class="halo" x="' + (cx - 110) + '" y="130" text-anchor="end">clitoris</text>') +
    deel('plasopening_v', 'plasbuisopening', lbl(cx + 110, 160, 'plasbuisopening', 'start', cx + 3, 170)) +
    deel('binnenschaamlippen', 'binnenste schaamlippen', lbl(cx - 110, 200, 'binnenste', 'end', cx - 30, 210) + '<text class="halo" x="' + (cx - 110) + '" y="218" text-anchor="end">schaamlip</text>') +
    deel('vaginaopening', 'vaginaopening', lbl(cx + 110, 244, 'vaginaopening', 'start', cx + 11, 240)) +
    deel('schaamlippen', 'buitenste schaamlippen', lbl(cx - 110, 290, 'buitenste', 'end', cx - 58, 284) + '<text class="halo" x="' + (cx - 110) + '" y="308" text-anchor="end">schaamlip</text>') +
    deel('anus', 'anus', lbl(cx + 110, 396, 'anus', 'start', cx + 10, 392)) +
    deel('penis_u', 'penis', lbl(mx - 100, 130, 'penis', 'end', mx - 20, 130)) +
    deel('voorhuid_u', 'voorhuid', lbl(mx + 100, 262, 'voorhuid', 'start', mx + 24, 272)) +
    deel('eikel_u', 'eikel', lbl(mx - 100, 300, 'eikel', 'end', mx - 18, 296)) +
    deel('plasopening_m', 'plasbuisopening', lbl(mx - 100, 350, 'plasbuisopening', 'end', mx - 2, 314)) +
    deel('balzak_u', 'balzak met teelballen', lbl(mx + 100, 196, 'balzak met', 'start', mx + 62, 206) + '<text class="halo" x="' + (mx + 100) + '" y="214">teelballen</text>') +
    '</g>';
  s += '</svg>';
  return {svg: s, start: function (root) { return koppelDelen(root, opt, UIT_DELEN); }};
};

/* ======================================================================
   3b. Anatomie van opzij: tekening van Wikimedia Commons (CC BY-SA 4.0) met eigen Nederlandse namen
   Tekening: Tsaitgaist, bewerkt door Sciencia58, "Anatomy of male and female human genitalia - blanc".
   De app gebruikt een uitsnede (man of vrouw) en legt er klikbare punten en namen overheen.
   ====================================================================== */
var ANA_EXTRA = {
  endeldarm: {naam: 'endeldarm', tekst: 'Hoort niet bij de voortplantingsorganen. Het is het laatste stuk van je darmen. In de tekening ligt de endeldarm achter de geslachtsorganen.'},
  clitoris_a: {naam: 'clitoris', tekst: 'Het zichtbare deel, de eikel, is heel gevoelig. De rest van de clitoris ligt binnen in het lichaam en heeft zwellichamen, net als de penis.'},
  schaamlippen_a: {naam: 'schaamlippen', tekst: 'Huidplooien die de openingen van de vagina en de plasbuis beschermen.'}
};
var ANA = {
  man: {beeld: 'vp-anatomie-man.jpg', alt: 'Mannelijke geslachtsorganen van opzij gezien, als doorsnede. De voorkant van het lichaam is links.', punten: [
    ['zaadleider', 305, 430, 'L', 300], ['schaambeen', 275, 440, 'L', 410], ['zwellichaam', 230, 515, 'L', 510], ['plasbuis', 330, 568, 'L', 600],
    ['penis', 150, 640, 'L', 690], ['eikel', 150, 748, 'L', 770], ['balzak', 250, 800, 'L', 850],
    ['blaas', 470, 375, 'R', 300], ['zaadblaasje', 597, 412, 'R', 390], ['prostaat', 480, 485, 'R', 480], ['endeldarm', 650, 560, 'R', 570],
    ['bijbal', 325, 668, 'R', 660], ['teelbal', 300, 745, 'R', 790]]},
  vrouw: {beeld: 'vp-anatomie-vrouw.jpg', alt: 'Vrouwelijke geslachtsorganen van opzij gezien, als doorsnede. De voorkant van het lichaam is links.', punten: [
    ['eileider', 345, 212, 'L', 200], ['blaas', 380, 455, 'L', 380], ['schaambeen', 230, 470, 'L', 480], ['clitoris_a', 256, 602, 'L', 580], ['schaamlippen_a', 330, 648, 'L', 680],
    ['eierstok', 415, 232, 'R', 160], ['baarmoeder', 520, 345, 'R', 260], ['slijmvlies', 452, 322, 'R', 340], ['baarmoederhals', 540, 425, 'R', 420], ['vagina', 470, 535, 'R', 500], ['endeldarm', 600, 560, 'R', 590]]}
};
function anaDelen(wie) {
  var D = {}, bron = wie === 'man' ? MAN_DELEN : VROUW_DELEN;
  ANA[wie].punten.forEach(function (p) { D[p[0]] = bron[p[0]] || MAN_DELEN[p[0]] || ANA_EXTRA[p[0]]; });
  return D;
}
F.anatomie = function (opt) {
  opt = opt || {};
  var wie = opt.wie === 'man' ? 'man' : 'vrouw', A = ANA[wie], D = anaDelen(wie);
  var s = svgOpen('-200 40 1440 840', A.alt, 'vp-plaat vp-ana' + (opt.namen === false ? ' zonder-namen' : '') + (opt.klik ? ' klik' : ''));
  s += '<image href="' + A.beeld + '" x="0" y="0" width="900" height="934"/>';
    A.punten.forEach(function (p) {
    s += '<g class="vp-hit vp-anapunt" data-id="' + p[0] + '"><circle cx="' + p[1] + '" cy="' + p[2] + '" r="22" class="vp-hitvlak"/><circle cx="' + p[1] + '" cy="' + p[2] + '" r="9" class="vp-anabol"/></g>';
  });
  s += '<g class="vp-namen">' + A.punten.map(function (p) {
    var links = p[3] === 'L', x = links ? 62 : 912, naam = D[p[0]].naam;
    return deel(p[0], naam, '<g class="vp-lbl"><path class="vp-lijn vp-analijn" d="M' + (links ? x + 6 : x - 6) + ' ' + (p[4] - 9) + ' L' + p[1] + ' ' + p[2] + '"/><text class="halo" x="' + x + '" y="' + p[4] + '" text-anchor="' + (links ? 'end' : 'start') + '">' + naam + '</text></g>');
  }).join('') + '</g>';
  s += T(62, 80, '← voorkant', 'end', 'zacht');
  s += '</svg>';
  return {svg: s, start: function (root) { return koppelDelen(root, opt, D); }};
};
F.anaDelen = anaDelen;

/* ======================================================================
   3c. Platen van Wikimedia Commons, vertaald of met Nederlandse namen erover.
   Licenties gecontroleerd op 2 december 2026 (Commons-API). Elke plaat heeft een eigen bronregel.
   ====================================================================== */
function cc(naam, url) { return '<a href="' + url + '">' + naam + '</a>'; }
var BYSA4 = cc('CC BY-SA 4.0', 'https://creativecommons.org/licenses/by-sa/4.0/deed.nl'), BYSA3 = cc('CC BY-SA 3.0', 'https://creativecommons.org/licenses/by-sa/3.0/deed.nl');
var BY3 = cc('CC BY 3.0', 'https://creativecommons.org/licenses/by/3.0/deed.nl'), BY4 = cc('CC BY 4.0', 'https://creativecommons.org/licenses/by/4.0/deed.nl'), BYSA2 = cc('CC BY-SA 2.0', 'https://creativecommons.org/licenses/by-sa/2.0/deed.nl');
var LIBRE = 'Overgenomen via <i>General Human Anatomy</i> (Jennifer Lange e.a., LibreTexts). Engelse tekst vervangen door Nederlandse: Oefenlab.';
function commons(bestand) { return cc('Wikimedia Commons', 'https://commons.wikimedia.org/wiki/File:' + bestand); }
var PLATEN = {
  homologie: {beeld: 'vp-homologie.webp', w: 1500, h: 850, grootte: 34,
    alt: 'Penis en clitoris naast elkaar. Delen met dezelfde kleur zijn uit hetzelfde weefsel ontstaan: de schacht, de eikel, de bol en de benen. Bij de clitoris ligt het grootste deel binnen in het lichaam.',
    labels: [[700, 106, 'schacht (zwellichaam)'], [700, 226, 'voorhuid'], [700, 306, 'eikel'], [700, 442, 'bol (zwellichaam)'], [700, 576, 'been (zwellichaam)'], [612, 720, 'huid van de balzak', 'end'], [700, 720, 'buitenste schaamlippen'], [235, 795, 'penis', 'middle', 1.5], [1205, 795, 'clitoris', 'middle', 1.5]],
    bron: 'Tekening: Sciencia58, ' + commons('Clitoris_Penis_Homology_2.png') + ', CC0 (publiek domein). Nederlandse namen: Oefenlab.'},
  clitoris: {beeld: 'vp-clitoris.webp', w: 810, h: 707, grootte: 20,
    alt: 'De clitoris als geheel. Alleen de eikel is van buiten te zien. De zwellichamen en de benen liggen binnen in het lichaam, om de plasbuisopening en de vaginaopening heen.',
    labels: [[140, 135, 'eikel van de clitoris'], [116, 278, 'zwellichaam'], [32, 390, 'clitorisbeen'], [550, 283, 'plasbuis-'], [550, 305, 'opening'], [615, 338, 'bol'], [615, 359, '(zwellichaam)'], [673, 401, 'vagina-'], [673, 423, 'opening']],
    bron: 'Tekening: Amphis, bewerkt door Jesielt, ' + commons('Clitoris_anatomy_labeled-pt.jpg') + ', publiek domein. Portugese namen vervangen door Nederlandse: Oefenlab.'},
  erectie: {beeld: 'vp-erectie.webp', w: 1009, h: 867,
    alt: 'Een penis van opzij, in rust en bij een erectie. Daaronder een doorsnede in de lengte met de zwellichamen, de plasbuis en de bloedvaten.',
    bron: 'Tekening: Hariadhi, ' + commons('Erection.svg') + ', ' + BYSA4 + '. Vertaald naar het Nederlands en bijgesneden: Oefenlab (de bewerking valt ook onder CC BY-SA 4.0).'},
  manbinnen: {beeld: 'vp-man-binnen.webp', w: 1300, h: 610,
    alt: 'Mannelijke geslachtsorganen van opzij, met het aandeel van elk orgaan in het sperma: zaadblaasjes 65 tot 75 procent, prostaat 20 tot 30 procent, teelballen 1 tot 5 procent, klier van Cowper minder dan 1 procent.',
    bron: 'Tekening: RWhitwam, ' + commons('Male_genitalia,_internal.svg') + ', ' + BYSA4 + '. Vertaald naar het Nederlands: Oefenlab (de bewerking valt ook onder CC BY-SA 4.0).'},
  cyclusschema: {beeld: 'vp-cyclus-schema.webp', w: 1100, h: 1387,
    alt: 'Schema van de menstruatiecyclus van 28 dagen. Van boven naar beneden: wat er in de eierstok gebeurt, de lichaamstemperatuur, de hormonen FSH, LH, oestrogeen en progesteron, en de dikte van het baarmoederslijmvlies. De eisprong is rond dag 14.',
    bron: 'Schema: Chris 73 e.a., ' + commons('Cycle_menstruel_fr.svg') + ', ' + BYSA3 + '. Vertaald naar het Nederlands: Oefenlab (de bewerking valt ook onder CC BY-SA 3.0).'},
  bevrucht: {beeld: 'vp-bevrucht.webp', w: 1165, h: 900, grootte: 30,
    alt: 'De eicel springt uit de eierstok en komt in de eileider. Zaadcellen zwemmen door de baarmoeder omhoog naar de eileider. Rechtsboven is ingezoomd: veel zaadcellen rond één eicel.',
    labels: [[759, 58, 'bevruchting', 'middle'], [990, 122, 'zaadcel'], [996, 250, 'eicel'], [163, 233, 'eisprong', 'end'], [168, 385, 'eierstok', 'end'], [428, 500, 'eileider', 'end'], [562, 577, 'baarmoeder', 'end'], [484, 652, 'zaadcellen'], [484, 686, 'zwemmen naar'], [484, 720, 'de eileiders']],
    bron: 'Tekening: Blausen.com staff (2014), “Blausen 0404 – Fertilization”, ' + BY3 + '. ' + LIBRE},
  reis: {beeld: 'vp-reis.webp', w: 1117, h: 900, grootte: 22,
    alt: 'De eerste negen dagen na de bevruchting. Op dag 0 wordt de eicel bevrucht in de eileider. Daarna deelt de cel zich: 2 cellen op dag 2, dan 4 en 8 cellen op dag 3 tot 4. Op dag 5 is het een kiemblaasje in de baarmoeder. Op dag 8 tot 9 nestelt het zich in het slijmvlies.',
    labels: [[370, 296, 'dag 3–4'], [678, 304, 'dag 2 (2 cellen)'], [474, 327, '4 cellen'], [306, 364, '8 cellen'], [916, 377, 'dag 1 (zygote)'], [62, 474, 'dag 5'], [62, 498, 'kiemblaasje'], [196, 471, 'wordt het embryo'], [158, 553, 'holte', 'end'], [1113, 585, 'dag 0', 'end'], [1113, 609, 'bevruchting', 'end'], [38, 679, 'dag 8–9'], [38, 703, '(innesteling)'], [971, 740, 'eicel'], [560, 884, 'eierstok', 'middle', 1.1], [955, 300, 'eileider', 'start', 1.1], [40, 330, 'baarmoeder', 'start', 1.1]],
    bron: 'Tekening: OpenStax (CNX), “Figure 43 07 01”, ' + BY4 + '. ' + LIBRE},
  embryofotos: {beeld: 'vp-embryofotos.webp', w: 1320, h: 490, grootte: 26,
    alt: 'Drie foto’s door een microscoop. Links een bevruchte eicel met binnenin twee kernen. In het midden een embryo van vier cellen. Rechts een embryo van acht cellen.',
    labels: [[210, 466, 'bevruchte eicel', 'middle'], [660, 466, '4 cellen (dag 2)', 'middle'], [1110, 466, '8 cellen (dag 3)', 'middle']],
    bron: 'Foto’s: Nina Sesina, “Zygote 1”, ' + BYSA4 + '; ZEISS Microscopy, “Early Human Embryos”, ' + BYSA2 + '; Ekem, “Embryo 8-cells”, publiek domein. Via Wikimedia Commons en <i>General Human Anatomy</i> (Jennifer Lange e.a., LibreTexts). Bijgesneden en naast elkaar gezet: Oefenlab.'},
  innesteling: {beeld: 'vp-innesteling.webp', w: 1438, h: 1800, grootte: 32,
    alt: 'De innesteling in drie stappen. 1: het kiemblaasje groeit het slijmvlies in. 2: het slijmvlies groeit om het embryo heen. 3: het embryo groeit verder in de baarmoederwand. Rechts: meestal nestelt een embryo zich in de achterwand van de baarmoeder.',
    labels: [[124, 26, 'slijmvlies', 'middle'], [366, 26, 'baarmoederholte', 'middle'], [570, 164, 'cellen van het slijmvlies'], [568, 456, 'Het kiemblaasje groeit'], [568, 494, 'in het slijmvlies.'], [568, 904, 'Het slijmvlies groeit'], [568, 942, 'om het embryo heen.'], [568, 1502, 'Het embryo groeit verder'], [568, 1540, 'in de baarmoederwand.'], [568, 1578, '(hier 7 tot 8 weken)'], [1020, 1662, 'van voren', 'middle'], [1292, 1662, 'van opzij', 'middle'], [1172, 1736, 'Paars: hier nestelt een', 'middle'], [1172, 1774, 'embryo zich het vaakst.', 'middle']],
    bron: 'Tekening: OpenStax College, “Implantation”, ' + BY3 + '. ' + LIBRE},
  placenta: {beeld: 'vp-placenta.webp', w: 1735, h: 900, grootte: 30,
    alt: 'Links een jong embryo in de baarmoeder, met placenta, dooierzak, vruchtwater, navelstreng en de vruchtvliezen amnion en chorion. Rechts een stukje placenta vergroot: de vlokken met bloedvaten van het kind liggen in het bloed van de moeder.',
    labels: [[737, 191, 'placenta'], [730, 264, 'dooierzak'], [700, 336, 'vruchtwater'], [747, 544, 'baarmoeder'], [739, 626, 'chorion'], [695, 706, 'navelstreng'], [742, 787, 'amnion'], [1070, 98, 'vlokken', 'middle'], [1200, 58, 'bloedvaten van'], [1200, 94, 'de baarmoeder'], [1424, 24, 'bloed van'], [1424, 60, 'de moeder'], [1424, 96, 'tussen de vlokken'], [1733, 528, 'baar-', 'end'], [1733, 562, 'moeder', 'end'], [824, 846, 'ader in de'], [824, 882, 'navelstreng'], [1129, 846, 'slagader in'], [1129, 882, 'de navelstreng'], [1460, 846, 'placenta']],
    bron: 'Tekening: OpenStax College, “The Placenta”, ' + BY3 + '. ' + LIBRE},
  trimester: {beeld: 'vp-trimester.webp', w: 1350, h: 1800, grootte: 32,
    alt: 'Een vrouwenlichaam met drie cirkels: hoe groot de baarmoeder is na 3, 6 en 9 maanden zwangerschap. Na 9 maanden reikt de baarmoeder bijna tot aan de ribben.',
    labels: [[8, 900, 'na 9'], [8, 940, 'maanden'], [8, 1088, 'na 6'], [8, 1128, 'maanden'], [8, 1320, 'na 3'], [8, 1360, 'maanden']],
    bron: 'Tekening: OpenStax, “Size of Uterus Throughout Pregnancy” (Anatomy and Physiology, fig. 28.18), ' + BY4 + '. ' + LIBRE},
  bevalling: {beeld: 'vp-bevalling.webp', w: 1150, h: 1800, grootte: 26,
    alt: 'De drie fasen van de bevalling. Fase 1, ontsluiting: de baarmoedermond gaat open tot ruim 10 centimeter. Fase 2, uitdrijving: eerst het hoofd, dan draait het kind en komen de schouders, daarna de rest van het lichaam en de navelstreng. Fase 3, nageboorte: de placenta laat los en komt via de vagina naar buiten.',
    labels: [[4, 46, 'Fase 1:', 'start', 1], [4, 78, 'ontsluiting', 'start', 1], [460, 350, 'vruchtwater in'], [460, 380, 'de baarmoeder'], [456, 470, 'baarmoedermond'], [456, 528, 'vagina'], [260, 580, 'baarmoedermond dicht', 'middle'], [928, 566, 'baarmoedermond open', 'middle'], [928, 598, '(ruim 10 cm)', 'middle'], [4, 686, 'Fase 2:', 'start', 1], [4, 718, 'uitdrijving', 'start', 1], [188, 686, 'het hoofd komt eerst'], [754, 686, 'het kind draait;'], [754, 716, 'een schouder komt'], [182, 1064, 'de andere schouder komt'], [754, 1066, 'de rest van het lichaam'], [754, 1096, 'en de navelstreng'], [4, 1482, 'Fase 3:', 'start', 1], [4, 1514, 'nageboorte', 'start', 1], [476, 1490, 'de placenta laat los'], [476, 1520, 'en komt via de vagina'], [476, 1550, 'naar buiten']],
    bron: 'Tekening: OpenStax, “Stages of Childbirth” (Anatomy and Physiology, fig. 28.21), ' + BY4 + '. Foto van de placenta weggelaten. ' + LIBRE},
  gemeenschap: {beeld: 'vp-geslachtsgemeenschap.webp', w: 1100, h: 1030, verborgen: true,
    alt: 'Doorsnede van opzij van een man en een vrouw tijdens geslachtsgemeenschap. De penis zit in de vagina. De zaadcellen gaan van de teelbal via de zaadleider naar de plasbuis en komen bij de baarmoedermond terecht. De organen hebben nummers.',
    legenda: ['eikel van de clitoris', 'clitoris (zwellichaam)', 'kliertjes bij de plasbuis', 'baarmoeder', 'eileider', 'eierstok', 'vagina', 'schaamlippen', 'zaadblaasje', 'zaadleider (laatste stuk)', 'spuitkanaal', 'prostaat', 'bol van de penis (zwellichaam)', 'plasbuis', 'bijbal', 'teelbal', 'balzak', 'schacht van de penis (zwellichaam)', 'eikel van de penis'],
    bron: 'Tekening: Robert L. Dickinson en Avereanu, ' + commons('Human_sexual_intercourse_(drawing).png') + ', ' + BYSA4 + '. Verkleind; legenda in het Nederlands: Oefenlab.'}
};
F.plaat = function (opt) {
  var P = PLATEN[opt.id], g = P.grootte || 20;
  var s = '<svg class="tk vp-foto" viewBox="0 0 ' + P.w + ' ' + P.h + '" role="img" aria-label="' + P.alt.replace(/"/g, '&quot;') + '"><image href="' + P.beeld + '" x="0" y="0" width="' + P.w + '" height="' + P.h + '"/>';
  (P.labels || []).forEach(function (l) { s += '<text x="' + l[0] + '" y="' + l[1] + '" text-anchor="' + (l[3] || 'start') + '" style="font-size:' + f1(g * (l[4] || 1)) + 'px" class="vp-fotolbl' + (l[4] ? ' vet' : '') + '">' + l[2] + '</text>'; });
  s += '</svg>';
  return {svg: s, plaat: P};
};
F.PLATEN = PLATEN;

/* klikken en toetsenbord op de delen van een plaat */
function koppelDelen(root, opt, D) {
  var svg = q(root, 'svg');
  if (!svg) return null;
  if (opt.hl) qa(svg, '.vp-deel').forEach(function (g) { g.classList.toggle('aan', opt.hl.indexOf(g.dataset.id) >= 0); });
  if (opt.hl) svg.classList.add('dim');
  if (!opt.klik) return null;
  function kies(id) {
    qa(svg, '.vp-deel').forEach(function (g) { g.classList.toggle('gekozen', g.dataset.id === id); });
    qa(svg, '.vp-hit').forEach(function (g) { g.classList.toggle('gekozen', g.dataset.id === id); });
    opt.klik(id, D[id]);
  }
  qa(svg, '.vp-hit,.vp-deel').forEach(function (g) {
    g.addEventListener('click', function () { kies(g.dataset.id); });
  });
  qa(svg, '.vp-deel').forEach(function (g) {
    g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kies(g.dataset.id); } });
  });
  return null;
}

/* ======================================================================
   4. De weg van een cel: zaadcel (man) of eicel (vrouw), met afspeler
   ====================================================================== */
F.weg = function (opt) {
  opt = opt || {};
  var basis = opt.wie === 'vrouw' ? F.vrouw({namen: true, dik: 0.75}) : F.man({namen: true});
  return {svg: basis.svg, start: function (root) {
    var svg = q(root, 'svg'), route = q(svg, '.vp-route'), laag = q(svg, '.vp-laag'), L = route.getTotalLength();
    var cap = opt.bijschrift;
    var STAP = opt.wie === 'vrouw' ? [
      [0, 'In de eierstok rijpt een eicel in een blaasje.', ['eierstok']],
      [0.08, 'Eisprong: de rijpe eicel komt uit de eierstok. De trechter van de eileider vangt hem op.', ['eierstok', 'eileider']],
      [0.25, 'Trilhaartjes en spiertjes in de eileider duwen de eicel langzaam naar de baarmoeder.', ['eileider']],
      [0.62, 'Wordt de eicel niet bevrucht, dan sterft hij na 12 tot 24 uur.', ['eileider']],
      [0.9, 'Het baarmoederslijmvlies is dik geworden. Hierin kan een bevruchte eicel innestelen.', ['baarmoeder', 'slijmvlies']]
    ] : [
      [0, 'In de teelbal ontstaan zaadcellen.', ['teelbal']],
      [0.08, 'In de bijbal worden de zaadcellen bewaard.', ['bijbal']],
      [0.18, 'Bij een zaadlozing gaan ze door de zaadleider omhoog.', ['zaadleider']],
      [0.62, 'Het zaadblaasje voegt vocht toe met suikers.', ['zaadblaasje']],
      [0.73, 'De prostaat voegt vocht toe. Zaadcellen met vocht heet nu sperma.', ['prostaat']],
      [0.8, 'Het sperma gaat door de plasbuis in de penis naar buiten.', ['plasbuis', 'penis']]
    ];
    var n = opt.wie === 'vrouw' ? 1 : 9, cellen = [];
    for (var i = 0; i < n; i++) {
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.innerHTML = opt.wie === 'vrouw' ? '<circle r="9" fill="' + K.eicel + '" stroke="' + K.eicelRand + '" stroke-width="1.6"/><circle r="3" fill="' + K.eicelRand + '"/>' : zaadcel();
      laag.appendChild(g); cellen.push(g);
    }
    var vocht = document.createElementNS('http://www.w3.org/2000/svg', 'g'); laag.insertBefore(vocht, laag.firstChild);
    var follikel = null;
    if (opt.wie === 'vrouw') {
      follikel = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      follikel.setAttribute('cx', vx(-166)); follikel.setAttribute('cy', 194); follikel.setAttribute('fill', '#fbe9d6'); follikel.setAttribute('stroke', '#c99a70');
      laag.insertBefore(follikel, laag.firstChild);
    }
    var duur = 14, vorige = -1;
    function tick(t) {
      var p = t / duur, stap = 0;
      STAP.forEach(function (s, k) { if (p >= s[0]) stap = k; });
      if (stap !== vorige) {
        vorige = stap;
        if (cap) cap.textContent = (stap + 1) + '. ' + STAP[stap][1];
        qa(svg, '.vp-deel').forEach(function (d) { d.classList.toggle('aan', STAP[stap][2].indexOf(d.dataset.id) >= 0); });
        svg.classList.add('dim');
      }
      if (opt.wie === 'vrouw') {
        var rijp = fase(p, 0, 0.08);
        follikel.setAttribute('r', f1(4 + 9 * rijp));
        follikel.setAttribute('opacity', p < 0.09 ? 1 : 0);
        var c = cellen[0], x, y;
        if (p < 0.08) { x = vx(-166); y = 194; }
        else if (p < 0.14) { var a = fase(p, 0.08, 0.14); x = lerp(vx(-166), vx(-200), a); y = lerp(194, 164, a); }
        else { var pt = route.getPointAtLength(L * Math.min(0.62, fase(p, 0.14, 0.9) * 0.62)); x = pt.x; y = pt.y; }
        c.setAttribute('transform', 'translate(' + f1(x) + ' ' + f1(y) + ')');
        c.setAttribute('opacity', p > 0.62 ? f1(Math.max(0.15, 1 - fase(p, 0.62, 0.8))) : 1);
        return;
      }
      cellen.forEach(function (c, k) {
        var pp = klem(p * 1.1 - k * 0.012, 0, 1), d = L * pp, a = route.getPointAtLength(d), b = route.getPointAtLength(Math.min(L, d + 2));
        var hoek = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
        var golf = Math.sin(t * 9 + k) * 2.2;
        zetZaad(c, a.x + golf * Math.cos((hoek + 90) * Math.PI / 180), a.y + golf * Math.sin((hoek + 90) * Math.PI / 180), hoek, 1.15);
      });
      var dv = p > 0.62 ? '<circle cx="470" cy="210" r="' + f1(6 + 10 * fase(p, 0.62, 0.7)) + '" fill="#c9b8e8" opacity=".55"/>' : '';
      dv += p > 0.73 ? '<circle cx="402" cy="256" r="' + f1(6 + 10 * fase(p, 0.73, 0.8)) + '" fill="#e3c9e0" opacity=".6"/>' : '';
      vocht.innerHTML = dv;
    }
    var sp = speler(root, tick, {duur: duur, stil: duur * 0.85, knop: opt.knop});
    return sp.stop;
  }};
};

/* ======================================================================
   5. Erectie: doorsnede van de penis met zwellichamen
   ====================================================================== */
F.erectie = function (opt) {
  opt = opt || {};
  var b = opt.bloed == null ? 0 : opt.bloed;
  var R = 70 + 14 * b, rz = 25 + 9 * b, rp = 15 + 4 * b;
  var vul = 'rgb(' + Math.round(lerp(243, 192, b)) + ',' + Math.round(lerp(196, 38, b)) + ',' + Math.round(lerp(196, 45, b)) + ')';
  var s = svgOpen('0 0 520 300', 'Doorsnede van een penis. Twee grote zwellichamen bovenin en één kleiner zwellichaam om de plasbuis. ' + (b > 0.5 ? 'De zwellichamen zijn vol bloed.' : 'De zwellichamen bevatten weinig bloed.'));
  var cx = 170, cy = 150;
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + f1(R) + '" fill="' + K.huid + '" stroke="' + K.huidRand + '" stroke-width="2.5"/>';
  [[-1, 1], [1, 1]].forEach(function (z) {
    var x = cx + z[0] * (rz + 2), y = cy - 16;
    s += '<circle cx="' + f1(x) + '" cy="' + f1(y) + '" r="' + f1(rz) + '" fill="' + vul + '" stroke="#9b3b45" stroke-width="2"/>';
    for (var k = 0; k < 7; k++) { var a = k * 0.9 + z[0], rr = rz * 0.55; s += '<circle cx="' + f1(x + Math.cos(a) * rr) + '" cy="' + f1(y + Math.sin(a) * rr) + '" r="' + f1(3 + 2 * b) + '" fill="#fff" opacity="' + f1(0.5 - 0.4 * b) + '"/>'; }
  });
  s += '<circle cx="' + cx + '" cy="' + f1(cy + 34 + 4 * b) + '" r="' + f1(rp) + '" fill="' + vul + '" stroke="#9b3b45" stroke-width="2" opacity=".85"/>';
  s += '<circle cx="' + cx + '" cy="' + f1(cy + 34 + 4 * b) + '" r="4" fill="' + K.plasbuis + '" stroke="#a08a3c"/>';
  s += '<circle cx="' + cx + '" cy="' + f1(cy - R + 10) + '" r="' + f1(5 - 3 * b) + '" fill="#4a6fb3"/>';
  s += lbl(320, 70, 'zwellichamen', 'start', cx + rz, cy - 16 - rz * 0.4);
  s += lbl(320, 210, 'plasbuis', 'start', cx + 4, cy + 34 + 4 * b);
  s += lbl(320, 30, 'ader (bloed eruit)', 'start', cx + 4, cy - R + 10);
  s += lbl(320, 260, 'huid', 'start', cx + R * 0.7, cy + R * 0.7);
  s += T(cx, 292, b < 0.2 ? 'in rust' : b > 0.8 ? 'erectie' : 'zwellichamen lopen vol', 'middle', 'vet');
  s += '</svg>';
  return {svg: s};
};

/* ======================================================================
   6. Menstruatiecyclus: ring, baarmoeder, eierstok en grafiek
   ====================================================================== */
/* model van de cyclus (lesboekmodel) */
function cyclus(dag, L, bevrucht) {
  var ov = L - 14, m = {};
  m.ov = ov;
  m.mens = dag <= 5 && !bevrucht;
  if (dag <= 5) m.dik = bevrucht ? 1 : lerp(1, 0.12, (dag - 1) / 4);
  else if (dag <= ov) m.dik = lerp(0.15, 0.7, (dag - 5) / (ov - 5));
  else m.dik = lerp(0.7, 1, klem((dag - ov) / 7, 0, 1));
  m.follikel = dag < ov ? 4 + 10 * (dag / ov) : 0;
  m.geel = dag > ov ? 11 - 7 * klem((dag - ov - 7) / 7, 0, 1) : 0;
  if (bevrucht && dag > ov) m.geel = 11;
  m.vruchtbaar = dag >= ov - 5 && dag <= ov + 1;
  m.eicel = dag >= ov && dag <= ov + 1 ? (dag - ov) : -1;
  m.oestrogeen = hormoonO(dag, ov, L);
  m.progesteron = bevrucht && dag > ov ? klem((dag - ov) / 7, 0, 1) : hormoonP(dag, ov, L);
  m.fase = m.mens ? 'menstruatie' : dag < ov ? 'eicel rijpt, slijmvlies groeit' : dag === ov ? 'eisprong' : bevrucht ? 'zwanger: slijmvlies blijft dik' : 'slijmvlies dik en goed doorbloed';
  return m;
}
function hormoonO(d, ov, L) { var a = Math.exp(-Math.pow((d - (ov - 1)) / 2.6, 2)), b = 0.45 * Math.exp(-Math.pow((d - (ov + 7)) / 3.5, 2)); return 0.1 + 0.85 * a + b * 0.9; }
function hormoonP(d, ov, L) { return d <= ov ? 0.05 : 0.05 + 0.9 * Math.exp(-Math.pow((d - (ov + 7)) / 3.6, 2)); }

F.cyclus = function (opt) {
  opt = opt || {};
  var L = opt.L || 28, dag = klem(opt.dag || 1, 1, L), bev = !!opt.bevrucht, m = cyclus(dag, L, bev);
  var s = svgOpen('0 0 760 470', 'Menstruatiecyclus van ' + L + ' dagen. Dag ' + dag + ': ' + m.fase + '.', 'vp-cyclus');
  /* --- ring --- */
  var rcx = 170, rcy = 180, ro = 140, ri = 96;
  for (var d = 1; d <= L; d++) {
    var a0 = (d - 1) / L * 2 * Math.PI - Math.PI / 2, a1 = d / L * 2 * Math.PI - Math.PI / 2, mm = cyclus(d, L, bev);
    var kl = mm.mens ? '#c0262d' : mm.vruchtbaar ? '#fde68a' : '#eef1f6';
    if (bev && d > m.ov) kl = '#e3f3e8';
    var pad = 'M' + f1(rcx + Math.cos(a0) * ro) + ' ' + f1(rcy + Math.sin(a0) * ro) + ' A' + ro + ' ' + ro + ' 0 0 1 ' + f1(rcx + Math.cos(a1) * ro) + ' ' + f1(rcy + Math.sin(a1) * ro) +
      ' L' + f1(rcx + Math.cos(a1) * ri) + ' ' + f1(rcy + Math.sin(a1) * ri) + ' A' + ri + ' ' + ri + ' 0 0 0 ' + f1(rcx + Math.cos(a0) * ri) + ' ' + f1(rcy + Math.sin(a0) * ri) + 'Z';
    s += '<path d="' + pad + '" fill="' + kl + '" stroke="#fff" stroke-width="1.5"' + (d === dag ? ' class="vp-nu"' : '') + '/>';
    var am = (a0 + a1) / 2, rt = (ro + ri) / 2;
    if (L <= 35 && (d === 1 || d % 7 === 0 || d === m.ov)) s += '<text x="' + f1(rcx + Math.cos(am) * rt) + '" y="' + f1(rcy + Math.sin(am) * rt + 5) + '" text-anchor="middle" class="k' + (mm.mens ? ' wit' : '') + '">' + (d === m.ov ? '★' : d) + '</text>';
  }
  var aD = (dag - 0.5) / L * 2 * Math.PI - Math.PI / 2;
  s += '<path d="M' + f1(rcx + Math.cos(aD) * (ri - 4)) + ' ' + f1(rcy + Math.sin(aD) * (ri - 4)) + ' L' + f1(rcx + Math.cos(aD) * (ro + 12)) + ' ' + f1(rcy + Math.sin(aD) * (ro + 12)) + '" stroke="' + K.inkt + '" stroke-width="3.5" stroke-linecap="round"/>';
  s += T(rcx, rcy - 8, 'dag ' + dag, 'middle', 'groot');
  s += T(rcx, rcy + 18, 'van de ' + L, 'middle', 'k zacht');
  /* legenda */
  s += '<g transform="translate(30 345)"><rect width="14" height="14" fill="#c0262d"/>' + T(20, 12, 'menstruatie', 'start', 'k') +
    '<rect y="22" width="14" height="14" fill="#fde68a" stroke="#d4b23c"/>' + T(20, 34, 'vruchtbare dagen', 'start', 'k') +
    T(0, 58, '★', 'start', 'k') + T(20, 58, 'eisprong (dag ' + m.ov + ')', 'start', 'k') + '</g>';
  /* --- baarmoeder en eierstok (klein) --- */
  var sch = 0.62, tx = 352 - VX * sch + 120, ty = 0;
  s += '<g transform="translate(' + f1(tx) + ' ' + ty + ') scale(' + sch + ')">' + vrouwSvg({dik: m.dik});
  if (m.follikel) s += '<circle cx="' + vx(-166) + '" cy="194" r="' + f1(m.follikel) + '" fill="#fbe9d6" stroke="#c99a70" stroke-width="2"/>';
  if (m.geel) s += '<circle cx="' + vx(-162) + '" cy="196" r="' + f1(m.geel) + '" fill="#f2c94c" stroke="#a8862a" stroke-width="2"/>';
  if (dag === m.ov) s += '<circle cx="' + vx(-185) + '" cy="180" r="16" fill="none" stroke="rgb(240,180,20)" stroke-width="4"/>';
  if (m.eicel >= 0) { var ex = m.eicel === 0 ? vx(-196) : vx(-150), ey = m.eicel === 0 ? 168 : 103; s += '<circle cx="' + ex + '" cy="' + ey + '" r="8" fill="' + K.eicel + '" stroke="' + K.eicelRand + '" stroke-width="1.6"/>'; }
  if (bev && dag > m.ov) s += '<circle cx="' + vx(10) + '" cy="160" r="8" fill="#f7d77a" stroke="' + K.eicelRand + '" stroke-width="1.6"/>';
  if (m.mens) for (var k = 0; k < 6; k++) s += '<circle cx="' + vx((k % 2 ? 3 : -3)) + '" cy="' + (290 + k * 26) + '" r="' + (4 - k * 0.3) + '" fill="' + K.bloed + '"/>';
  s += '</g>';
  s += T(612, 30, 'eierstok en baarmoeder', 'middle', 'k zacht');
  var bijschrift = m.follikel ? 'eicel rijpt in een blaasje' : dag === m.ov ? 'eisprong!' : m.geel ? (opt.hormonen ? 'geel lichaam' : 'lege blaasje') : '';
  s += T(472, 290, bijschrift, 'middle', 'k vet');
  /* --- grafiek --- */
  var gx = 340, gy = 322, gw = 390, gh = 108;
  s += '<rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" fill="#fff" stroke="var(--ol-line)"/>';
  function px(dd) { return gx + (dd - 1) / (L - 1) * gw; }
  function lijn(fn, kl, streep) {
    var p = '';
    for (var dd = 1; dd <= L; dd += 0.5) p += (dd === 1 ? 'M' : ' L') + f1(px(dd)) + ' ' + f1(gy + gh - 8 - fn(dd) * (gh - 22));
    return '<path d="' + p + '" fill="none" stroke="' + kl + '" stroke-width="3"' + (streep ? ' stroke-dasharray="' + streep + '"' : '') + '/>';
  }
  s += lijn(function (dd) { return cyclus(dd, L, bev).dik; }, K.slijm);
  if (opt.hormonen) {
    s += lijn(function (dd) { return hormoonO(dd, m.ov, L) * 0.9; }, '#1d56b3', '8 5');
    s += lijn(function (dd) { return bev && dd > m.ov ? klem((dd - m.ov) / 7, 0, 1) * 0.9 : hormoonP(dd, m.ov, L) * 0.9; }, '#8a5a00', '2 5');
  }
  s += '<line x1="' + f1(px(dag)) + '" x2="' + f1(px(dag)) + '" y1="' + gy + '" y2="' + (gy + gh) + '" stroke="' + K.inkt + '" stroke-width="2"/>';
  s += T(gx, gy - 8, 'dikte van het baarmoederslijmvlies', 'start', 'k');
  s += T(gx, gy + gh + 18, 'dag 1', 'start', 'k zacht') + T(gx + gw, gy + gh + 18, 'dag ' + L, 'end', 'k zacht');
  if (opt.hormonen) s += '<g transform="translate(' + gx + ' ' + (gy + gh + 30) + ')"><line x2="24" y1="-4" y2="-4" stroke="' + K.slijm + '" stroke-width="3"/>' + T(30, 0, 'slijmvlies', 'start', 'k') +
    '<line x1="120" x2="144" y1="-4" y2="-4" stroke="#1d56b3" stroke-width="3" stroke-dasharray="8 5"/>' + T(150, 0, 'oestrogeen', 'start', 'k') +
    '<line x1="250" x2="274" y1="-4" y2="-4" stroke="#8a5a00" stroke-width="3" stroke-dasharray="2 5"/>' + T(280, 0, 'progesteron', 'start', 'k') + '</g>';
  s += '</svg>';
  return {svg: s, model: m};
};
F.cyclusModel = cyclus;

/* ======================================================================
   7. Bevruchting en innesteling (animatie)
   ====================================================================== */
F.bevruchting = function (opt) {
  opt = opt || {};
  var basis = F.vrouw({namen: opt.namen !== false, dik: 0.95});
  return {svg: basis.svg, start: function (root) {
    var svg = q(root, 'svg'), route = q(svg, '.vp-route'), laag = q(svg, '.vp-laag'), L = route.getTotalLength();
    var cap = opt.bijschrift, NS = 'http://www.w3.org/2000/svg', rnd = toeval(7);
    var STAP = [
      [0, 'Bij een zaadlozing komen miljoenen zaadcellen in de vagina.'],
      [2, 'De zaadcellen zwemmen met hun zweepstaartje door de baarmoedermond en de baarmoeder.'],
      [5.5, 'Een deel zwemt de goede eileider in. Daar zit een eicel. De meeste zaadcellen halen het niet.'],
      [9, 'Eén zaadcel dringt de eicel binnen. De kernen van eicel en zaadcel smelten samen: de bevruchting.'],
      [11.5, 'De bevruchte eicel deelt: 2, 4, 8 cellen… Het klompje cellen gaat naar de baarmoeder. Dat duurt ongeveer vijf dagen.'],
      [17, 'Het klompje cellen groeit vast in het dikke baarmoederslijmvlies: de innesteling. Nu heet het een embryo.']
    ];
    var EI = 0.36; /* plek van de eicel op de eiweg */
    var eiPt = route.getPointAtLength(L * EI);
    var zaad = [];
    for (var i = 0; i < 26; i++) {
      var g = document.createElementNS(NS, 'g'); g.innerHTML = zaadcel(); laag.appendChild(g);
      var links = i % 3 !== 0, doel = i === 0 ? 'ei' : (links ? 'L' : 'R');
      zaad.push({el: g, sx: vx((rnd() - 0.5) * 16), sy: 420 + rnd() * 20, mx: vx((rnd() - 0.5) * 50), my: 175 + rnd() * 60, doel: doel, stop: i === 0 ? 1 : 0.35 + rnd() * 0.6, v: i === 0 ? 1 : 0.65 + rnd() * 0.7, f: rnd() * 6});
    }
    var ei = document.createElementNS(NS, 'g'); laag.appendChild(ei);
    var flits = document.createElementNS(NS, 'circle'); flits.setAttribute('fill', 'none'); flits.setAttribute('stroke', 'rgb(240,180,20)'); flits.setAttribute('stroke-width', '4'); laag.appendChild(flits);
    var duur = 21, vorige = -1;
    function punt(z, p, t) {
      /* p 0..1 langs: vagina → baarmoedermond → midden baarmoeder → hoorn → eileider */
      var hoorn = z.doel === 'R' ? {x: vx(40), y: 150} : {x: vx(-40), y: 150};
      var x, y;
      if (p < 0.2) { var a = p / 0.2; x = lerp(z.sx, VX, a); y = lerp(z.sy, 300, a); }
      else if (p < 0.45) { var b = (p - 0.2) / 0.25; x = lerp(VX, z.mx, b); y = lerp(300, z.my, b); }
      else if (p < 0.6) { var c = (p - 0.45) / 0.15; x = lerp(z.mx, hoorn.x, c); y = lerp(z.my, hoorn.y, c); }
      else {
        var e = (p - 0.6) / 0.4, ld = L * (0.9 - e * (0.9 - EI) - 0.02);
        var pt = route.getPointAtLength(Math.max(0, ld));
        x = z.doel === 'R' ? 2 * VX - pt.x : pt.x; y = pt.y;
      }
      return {x: x, y: y};
    }
    function tick(t) {
      var stap = 0; STAP.forEach(function (s, k) { if (t >= s[0]) stap = k; });
      if (stap !== vorige) { vorige = stap; if (cap) cap.textContent = (stap + 1) + '. ' + STAP[stap][1]; }
      var zwem = fase(t, 0.6, 9);
      zaad.forEach(function (z) {
        var p = Math.min(zwem * z.v, z.stop), a = punt(z, p, t), b = punt(z, Math.min(1, p + 0.01), t);
        var hoek = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
        if (p >= z.stop - 0.001 && z.stop < 1) hoek += Math.sin(t * 3 + z.f) * 25;
        var w = Math.sin(t * 10 + z.f) * 1.6;
        zetZaad(z.el, a.x + w, a.y, hoek, 1.05);
        var zicht = t < 0.3 ? 0 : (z.doel === 'ei' ? (t > 10.5 ? 0 : 1) : 1 - fase(t, 7 + z.f * 0.3, 10 + z.f * 0.3));
        z.el.setAttribute('opacity', f1(zicht));
      });
      /* eicel / klompje cellen */
      var aantal = t < 11.5 ? 1 : t < 13 ? 2 : t < 14.5 ? 4 : 8;
      var weg = fase(t, 12, 17), pos;
      if (weg < 1) { var pt = route.getPointAtLength(L * lerp(EI, 1, weg)); pos = {x: pt.x, y: pt.y}; }
      else { var n2 = fase(t, 17, 18.5); pos = {x: lerp(vx(-20), vx(-14), n2), y: lerp(168, 156, n2)}; }
      var r = 10, h = '';
      if (aantal === 1) {
        h = '<circle r="' + r + '" fill="' + K.eicel + '" stroke="' + K.eicelRand + '" stroke-width="1.6"/>';
        if (t > 9 && t < 11) { var sm = fase(t, 9.6, 11); h += '<circle cx="' + f1(-3 * (1 - sm)) + '" r="2.6" fill="' + K.eicelRand + '"/><circle cx="' + f1(4 * (1 - sm)) + '" r="2.6" fill="' + K.zaad + '"/>'; }
        else h += '<circle r="3" fill="' + (t >= 11 ? '#6d5a1c' : K.eicelRand) + '"/>';
      } else {
        var cs = aantal === 2 ? [[-4, 0], [4, 0]] : aantal === 4 ? [[-4, -4], [4, -4], [-4, 4], [4, 4]] : [[-5, -5], [0, -6], [5, -5], [-6, 0], [6, 0], [-5, 5], [0, 6], [5, 5]];
        h = '<circle r="' + r + '" fill="none" stroke="' + K.eicelRand + '" stroke-width="1" opacity=".5"/>' + cs.map(function (c) { return '<circle cx="' + c[0] + '" cy="' + c[1] + '" r="' + (aantal === 8 ? 3.6 : aantal === 4 ? 4.4 : 5) + '" fill="' + K.eicel + '" stroke="' + K.eicelRand + '" stroke-width="1"/>'; }).join('');
      }
      ei.innerHTML = h; ei.setAttribute('transform', 'translate(' + f1(pos.x) + ' ' + f1(pos.y) + ')');
      var fl = t > 9 && t < 12 ? fase(t, 9, 12) : t > 18 && t < 21 ? fase(t, 18, 21) : -1;
      if (fl >= 0) { flits.setAttribute('cx', f1(t > 18 ? pos.x : eiPt.x)); flits.setAttribute('cy', f1(t > 18 ? pos.y : eiPt.y)); flits.setAttribute('r', f1(14 + 8 * fl)); flits.setAttribute('opacity', f1(1 - fl)); }
      else flits.setAttribute('opacity', 0);
    }
    var sp = speler(root, tick, {duur: duur, stil: duur, knop: opt.knop, wacht: opt.wacht || opt.start != null});
    if (opt.start != null) sp.zetTijd(MINDER ? duur : opt.start);
    if (opt.metSpeler) opt.metSpeler(sp);
    return sp.stop;
  }};
};

/* ======================================================================
   8. Zwangerschap: ongeboren kind in de baarmoeder
   ====================================================================== */
/* gemiddelde lengte (cm) per week na de bevruchting; 8–32 uit het lesboek, daarna afgerond */
var LENGTE = {4: 0.5, 6: 1.2, 8: 2.5, 10: 4.5, 12: 6.5, 14: 9, 16: 16, 18: 20, 20: 25, 22: 28, 24: 30, 26: 35.5, 28: 39, 30: 40, 32: 42, 34: 45, 36: 47, 38: 50};
function lengte(w) {
  var ks = Object.keys(LENGTE).map(Number).sort(function (a, b) { return a - b; });
  if (w <= ks[0]) return LENGTE[ks[0]];
  for (var i = 1; i < ks.length; i++) if (w <= ks[i]) { var a = ks[i - 1], b = ks[i]; return LENGTE[a] + (LENGTE[b] - LENGTE[a]) * (w - a) / (b - a); }
  return LENGTE[38];
}
var VRUCHT = [[2.5, 'druif'], [4.5, 'walnoot'], [7, 'appel'], [10, 'avocado'], [15, 'grapefruit'], [20, 'meloen'], [30, 'kleine watermeloen'], [45, 'grote watermeloen']];
function vrucht(cm) { var b = VRUCHT[0]; VRUCHT.forEach(function (v) { if (Math.abs(v[0] - cm) < Math.abs(b[0] - cm)) b = v; }); return b[1]; }
function kindje(s, w) {
  /* opgerold kindje, hoogte ongeveer s; w = weken */
  var huid = '#f2c9b0', rand = '#b98468';
  if (w < 8) {
    return '<path d="M0 ' + f1(-s * 0.45) + ' C' + f1(s * 0.42) + ' ' + f1(-s * 0.45) + ' ' + f1(s * 0.42) + ' ' + f1(s * 0.3) + ' ' + f1(s * 0.05) + ' ' + f1(s * 0.42) + ' C' + f1(-s * 0.1) + ' ' + f1(s * 0.48) + ' ' + f1(-s * 0.2) + ' ' + f1(s * 0.3) + ' ' + f1(-s * 0.05) + ' ' + f1(s * 0.18) + ' C' + f1(-s * 0.35) + ' ' + f1(s * 0.1) + ' ' + f1(-s * 0.4) + ' ' + f1(-s * 0.45) + ' 0 ' + f1(-s * 0.45) + ' Z" fill="#f4c7c0" stroke="' + rand + '" stroke-width="1.5"/>' +
      '<circle cx="' + f1(s * 0.05) + '" cy="' + f1(-s * 0.18) + '" r="' + f1(s * 0.06) + '" fill="#6b4a3a" opacity=".6"/>';
  }
  var hr = s * 0.24, dik = Math.max(2.5, s * 0.09);
  function ledemaat(d, w) { return '<path d="' + d + '" stroke="' + rand + '" stroke-width="' + f1(w + 3) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + d + '" stroke="' + huid + '" stroke-width="' + f1(Math.max(1, w)) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>'; }
  function P(x, y) { return f1(x * s) + ' ' + f1(y * s); }
  return /* been (achter) */ ledemaat('M' + P(0.12, 0.3) + ' C' + P(-0.02, 0.36) + ' ' + P(-0.12, 0.3) + ' ' + P(-0.1, 0.16) + ' L' + P(-0.16, 0.26), dik * 1.15) +
    /* romp */ '<path d="M' + P(-0.1, -0.06) + ' C' + P(0.16, -0.12) + ' ' + P(0.3, 0.12) + ' ' + P(0.2, 0.36) + ' C' + P(0.12, 0.46) + ' ' + P(-0.06, 0.42) + ' ' + P(-0.1, 0.3) + ' C' + P(-0.16, 0.16) + ' ' + P(-0.2, 0.02) + ' ' + P(-0.1, -0.06) + ' Z" fill="' + huid + '" stroke="' + rand + '" stroke-width="1.6"/>' +
    /* been (voor) */ ledemaat('M' + P(0.1, 0.32) + ' C' + P(-0.08, 0.4) + ' ' + P(-0.2, 0.3) + ' ' + P(-0.14, 0.14) + ' L' + P(-0.22, 0.2), dik * 1.25) +
    /* hoofd */ '<circle cx="' + f1(-s * 0.1) + '" cy="' + f1(-s * 0.24) + '" r="' + f1(hr) + '" fill="' + huid + '" stroke="' + rand + '" stroke-width="1.6"/>' +
    /* arm */ ledemaat('M' + P(0.02, 0.0) + ' C' + P(-0.08, 0.1) + ' ' + P(-0.2, 0.06) + ' ' + P(-0.24, -0.08), dik) +
    '<circle cx="' + f1(-s * 0.22) + '" cy="' + f1(-s * 0.28) + '" r="' + f1(Math.max(1.2, s * 0.016)) + '" fill="#5a3a2a"/>' +
    '<path d="M' + P(-0.02, -0.26) + ' q' + f1(s * 0.03) + ' ' + f1(s * 0.03) + ' 0 ' + f1(s * 0.06) + '" stroke="' + rand + '" stroke-width="1.4" fill="none"/>';
}
F.zwanger = function (opt) {
  opt = opt || {};
  var w = klem(opt.week || 8, 4, 38), cm = lengte(w);
  var s = svgOpen('0 0 760 470', 'Een ongeboren kind van ' + w + ' weken na de bevruchting in de baarmoeder. Het is ongeveer ' + String(Math.round(cm * 10) / 10).replace('.', ',') + ' centimeter lang.');
  var cx = 250, cy = 236, R = 70 + 125 * Math.pow((w - 4) / 34, 0.8);
  s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + f1(R + 14) + '" ry="' + f1(R * 1.08 + 14) + '" fill="' + K.spier + '" stroke="' + K.spierRand + '" stroke-width="2"/>';
  s += '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + f1(R) + '" ry="' + f1(R * 1.08) + '" fill="' + K.water + '" stroke="#7aa6d6" stroke-width="2" stroke-dasharray="' + (w < 8 ? '0' : '0') + '"/>';
  /* baarmoederhals onderaan */
  s += '<rect x="' + (cx - 16) + '" y="' + f1(cy + R * 1.08 + 8) + '" width="32" height="' + f1(Math.max(14, 470 - (cy + R * 1.08 + 8))) + '" fill="' + K.spier + '" stroke="' + K.spierRand + '" stroke-width="2"/>';
  s += '<rect x="' + (cx - 3) + '" y="' + f1(cy + R * 1.08 + 8) + '" width="6" height="' + f1(Math.max(14, 470 - (cy + R * 1.08 + 8))) + '" fill="' + K.holte + '"/>';
  /* placenta rechtsboven aan de wand */
  var pa = -0.7, px0 = cx + Math.cos(pa) * R * 0.94, py0 = cy + Math.sin(pa) * R * 1.02, pr = Math.max(10, R * 0.32);
  s += '<ellipse cx="' + f1(px0) + '" cy="' + f1(py0) + '" rx="' + f1(pr) + '" ry="' + f1(pr * 0.42) + '" transform="rotate(' + f1(pa * 180 / Math.PI + 90) + ' ' + f1(px0) + ' ' + f1(py0) + ')" fill="' + K.placenta + '" stroke="#7d2a40" stroke-width="2"/>';
  var sz = Math.min(R * 1.7, 4 + 5.2 * cm), omlaag = w >= 32;
  var kx = cx - R * 0.05, ky = cy + (omlaag ? R * 0.12 : 0);
  /* navelstreng */
  var bx = kx + (omlaag ? sz * 0.02 : -sz * 0.02), by = ky + (omlaag ? -sz * 0.2 : sz * 0.2);
  s += '<path d="M' + f1(bx) + ' ' + f1(by) + ' C' + f1(bx + R * 0.35) + ' ' + f1(by + R * 0.3) + ' ' + f1(px0 - R * 0.1) + ' ' + f1(py0 + R * 0.45) + ' ' + f1(px0 - pr * 0.25) + ' ' + f1(py0 + pr * 0.1) + '" stroke="#9c6fc0" stroke-width="' + f1(Math.max(3, sz * 0.035)) + '" fill="none" stroke-linecap="round"/>';
  s += '<g transform="translate(' + f1(kx) + ' ' + f1(ky) + ')' + (omlaag ? ' rotate(180)' : '') + '">' + kindje(sz, w) + '</g>';
  s += lbl(560, 70, 'baarmoederwand', 'start', cx + R * 0.72 + 10, cy - R * 0.85);
  s += lbl(560, 120, 'placenta', 'start', px0 + 4, py0);
  s += lbl(560, 180, 'navelstreng', 'start', px0 - R * 0.2, py0 + R * 0.4);
  s += lbl(560, 240, 'vruchtvliezen', 'start', cx + R * 0.99, cy + R * 0.2);
  s += lbl(560, 300, 'vruchtwater', 'start', cx + R * 0.7, cy + R * 0.55);
  s += lbl(560, 360, w < 8 ? 'embryo' : 'foetus', 'start', kx + sz * 0.2, ky);
  s += lbl(560, 430, 'baarmoedermond', 'start', cx + 14, 460);
  s += '</svg>';
  return {svg: s, cm: cm, vrucht: vrucht(cm)};
};
F.lengte = lengte; F.vrucht = vrucht;

/* ======================================================================
   9. Placenta van dichtbij: uitwisseling van stoffen
   ====================================================================== */
F.placenta = function (opt) {
  opt = opt || {};
  var stof = opt.stof || '';
  var s = svgOpen('0 0 760 420', 'Placenta van dichtbij. Links het bloed van de moeder, rechts het bloed van het kind in de vlokken. Zuurstof en voedingsstoffen gaan naar het kind, koolstofdioxide en afvalstoffen naar de moeder.' + (stof ? ' Ook ' + stof + ' gaat naar het kind.' : ''));
  s += '<rect x="20" y="40" width="330" height="340" rx="14" fill="#fbe4e2" stroke="#c0262d" stroke-width="2"/>';
  s += T(185, 30, 'bloed van de moeder', 'middle', 'vet');
  s += '<path d="M350 60 C410 60 410 120 470 120 L700 120 L700 300 L470 300 C410 300 410 360 350 360 Z" fill="#efe3f6" stroke="#7d4ea6" stroke-width="2"/>';
  for (var i = 0; i < 4; i++) s += '<path d="M360 ' + (90 + i * 80) + ' C330 ' + (90 + i * 80) + ' 300 ' + (110 + i * 80) + ' 330 ' + (125 + i * 80) + ' C360 ' + (140 + i * 80) + ' 380 ' + (120 + i * 80) + ' 360 ' + (90 + i * 80) + '" fill="#efe3f6" stroke="#7d4ea6" stroke-width="2"/>';
  s += T(585, 112, 'bloed van het kind', 'middle', 'vet');
  s += T(585, 330, '→ navelstreng → kind', 'middle', 'k');
  s += '<g class="vp-laag"></g>';
  s += '<g transform="translate(30 400)">' +
    '<circle cx="6" cy="-4" r="6" fill="#e8343c"/>' + T(18, 0, 'zuurstof', 'start', 'k') +
    '<rect x="100" y="-10" width="11" height="11" fill="#2e9e4f"/>' + T(118, 0, 'voedingsstoffen', 'start', 'k') +
    '<circle cx="256" cy="-4" r="6" fill="#4a4a4a"/>' + T(268, 0, 'koolstofdioxide', 'start', 'k') +
    '<rect x="406" y="-10" width="11" height="11" fill="#9a6a2a" transform="rotate(45 411 -4)"/>' + T(424, 0, 'afvalstoffen', 'start', 'k') +
    (stof ? '<path d="M556 -10 L566 2 L546 2 Z" fill="#7d4ea6"/>' + T(574, 0, stof, 'start', 'k') : '') + '</g>';
  s += '</svg>';
  return {svg: s, start: function (root) {
    var laag = q(root, '.vp-laag'), NS = 'http://www.w3.org/2000/svg', rnd = toeval(3), dots = [];
    var soorten = [['o2', 1, '#e8343c'], ['voed', 1, '#2e9e4f'], ['co2', -1, '#4a4a4a'], ['afval', -1, '#9a6a2a']];
    if (stof) soorten.push(['gif', 1, '#7d4ea6']);
    soorten.forEach(function (so, k) {
      for (var j = 0; j < 5; j++) {
        var el = document.createElementNS(NS, so[0] === 'o2' || so[0] === 'co2' ? 'circle' : 'path');
        if (el.tagName === 'circle') { el.setAttribute('r', 6); }
        else if (so[0] === 'gif') el.setAttribute('d', 'M0 -7 L7 5 L-7 5 Z');
        else el.setAttribute('d', 'M-5.5 -5.5 h11 v11 h-11 Z' + (so[0] === 'afval' ? '' : ''));
        if (so[0] === 'afval') el.setAttribute('d', 'M0 -7 L7 0 L0 7 L-7 0 Z');
        el.setAttribute('fill', so[2]); laag.appendChild(el);
        dots.push({el: el, r: so[1], y: 80 + ((k * 5 + j) * 53) % 270, f: rnd()});
      }
    });
    function tick(t) {
      dots.forEach(function (d) {
        var p = (t * 0.12 + d.f) % 1, x = d.r > 0 ? lerp(80, 660, p) : lerp(660, 80, p);
        var y = d.y + Math.sin(t * 2 + d.f * 6) * 6;
        d.el.setAttribute('transform', 'translate(' + f1(x) + ' ' + f1(y) + ')');
        d.el.setAttribute('opacity', f1(klem(Math.min(p, 1 - p) * 8, 0, 1)));
      });
    }
    var sp = speler(root, tick, {stil: 2.5, knop: opt.knop});
    return sp.stop;
  }};
};

/* ======================================================================
   10. Bevalling in drie fasen
   ====================================================================== */
F.bevalling = function (opt) {
  opt = opt || {};
  var f = opt.fase || 1;
  var namen = ['', 'Ontsluiting', 'Uitdrijving', 'Nageboorte'];
  var s = svgOpen('0 0 760 470', 'Bevalling, fase ' + f + ': ' + namen[f] + '.');
  var cx = 300, cy = 190, R = 140;
  var open = f === 1 ? 0.5 : 1;
  /* baarmoeder */
  s += '<path class="vp-wand" d="M' + (cx - R - 14) + ' ' + cy + ' C' + (cx - R - 14) + ' ' + (cy - R * 1.35) + ' ' + (cx + R + 14) + ' ' + (cy - R * 1.35) + ' ' + (cx + R + 14) + ' ' + cy + ' C' + (cx + R + 14) + ' ' + (cy + R * 0.8) + ' ' + (cx + 40 + 30 * open) + ' ' + (cy + R + 10) + ' ' + (cx + 30 + 30 * open) + ' ' + (cy + R + 40) + ' L' + (cx - 30 - 30 * open) + ' ' + (cy + R + 40) + ' C' + (cx - 40 - 30 * open) + ' ' + (cy + R + 10) + ' ' + (cx - R - 14) + ' ' + (cy + R * 0.8) + ' ' + (cx - R - 14) + ' ' + cy + ' Z" fill="' + K.spier + '" stroke="' + K.spierRand + '" stroke-width="2"/>';
  s += '<path d="M' + (cx - R) + ' ' + cy + ' C' + (cx - R) + ' ' + (cy - R * 1.25) + ' ' + (cx + R) + ' ' + (cy - R * 1.25) + ' ' + (cx + R) + ' ' + cy + ' C' + (cx + R) + ' ' + (cy + R * 0.75) + ' ' + (cx + 26 + 30 * open) + ' ' + (cy + R + 6) + ' ' + (cx + 18 + 30 * open) + ' ' + (cy + R + 40) + ' L' + (cx - 18 - 30 * open) + ' ' + (cy + R + 40) + ' C' + (cx - 26 - 30 * open) + ' ' + (cy + R + 6) + ' ' + (cx - R) + ' ' + (cy + R * 0.75) + ' ' + (cx - R) + ' ' + cy + ' Z" fill="' + (f === 1 ? K.water : K.holte) + '" stroke="' + (f === 1 ? '#7aa6d6' : 'none') + '" stroke-width="2"/>';
  /* vagina */
  s += '<path d="M' + (cx - 30 - 30 * open) + ' ' + (cy + R + 40) + ' L' + (cx - 46) + ' 470 L' + (cx + 46) + ' 470 L' + (cx + 30 + 30 * open) + ' ' + (cy + R + 40) + '" fill="' + K.holte + '" stroke="' + K.spierRand + '" stroke-width="2"/>';
  /* placenta */
  var plx = f === 3 ? cx : cx + 70, ply = f === 3 ? cy + R + 30 : cy - R * 0.8;
  s += '<ellipse cx="' + plx + '" cy="' + ply + '" rx="44" ry="17" transform="rotate(' + (f === 3 ? 90 : 20) + ' ' + plx + ' ' + ply + ')" fill="' + K.placenta + '" stroke="#7d2a40" stroke-width="2"/>';
  if (f < 3) {
    var ky = f === 1 ? cy - 10 : cy + 70;
    s += '<path d="M' + cx + ' ' + (ky + 80) + ' C' + (cx + 40) + ' ' + (ky + 20) + ' ' + (cx + 90) + ' ' + (cy - 60) + ' ' + (plx - 10) + ' ' + (ply + 10) + '" stroke="#9c6fc0" stroke-width="7" fill="none"/>';
    s += '<g transform="translate(' + cx + ' ' + ky + ') rotate(180)">' + kindje(250, 38) + '</g>';
  } else {
    s += '<path d="M' + plx + ' ' + (ply + 40) + ' C' + (plx + 20) + ' ' + (ply + 80) + ' ' + (plx - 30) + ' 430 ' + (plx + 10) + ' 470" stroke="#9c6fc0" stroke-width="7" fill="none"/>';
  }
  /* weeën */
  s += '<g class="vp-weeen">' + pijl(cx - R - 60, cy - 60, cx - R - 22, cy - 30, K.inkt, 3) + pijl(cx + R + 60, cy - 60, cx + R + 22, cy - 30, K.inkt, 3) + pijl(cx, cy - R * 1.25, cx, cy - R * 0.98, K.inkt, 3) + '</g>';
  s += T(610, 60, f + '. ' + namen[f], 'middle', 'groot');
  var uit = {
    1: ['Weeën: de spieren van de', 'baarmoederwand trekken samen.', 'De baarmoedermond gaat open.', 'De vruchtvliezen breken.'],
    2: ['Persweeën duwen de baby', 'door de baarmoedermond', 'en de vagina naar buiten.', 'De navelstreng wordt geknipt.'],
    3: ['De placenta laat los.', 'Met de vruchtvliezen en de', 'navelstreng komt hij naar', 'buiten: de nageboorte.']
  }[f];
  uit.forEach(function (r, i) { s += T(610, 100 + i * 24, r, 'middle', 'k'); });
  s += '</svg>';
  return {svg: s, start: function (root) {
    var w = q(root, '.vp-weeen');
    function tick(t) { var a = Math.max(0, Math.sin(t * 1.6)); w.setAttribute('opacity', f1(0.25 + 0.75 * a)); }
    var sp = speler(root, tick, {stil: 1, knop: opt.knop});
    return sp.stop;
  }};
};

/* ======================================================================
   11. Voorbehoedsmiddelen: waar wordt de weg naar zwangerschap onderbroken?
   ====================================================================== */
var MIDDELEN = {
  condoom: {naam: 'condoom', blok: [2], soa: true, tekst: 'Een hoesje van rubber dat je om de stijve penis rolt. Het vangt het sperma op. Zo komen er geen zaadcellen in de vagina.', gebruik: 'Elke keer een nieuw condoom, vóórdat de penis de vagina raakt. Let op de houdbaarheidsdatum.'},
  vrouwencondoom: {naam: 'vrouwencondoom', blok: [2], soa: true, tekst: 'Een zakje van dun plastic dat je in de vagina doet. Het vangt het sperma op.', gebruik: 'Elke keer een nieuw. Wordt minder vaak gebruikt dan het condoom.'},
  pil: {naam: 'pil', blok: [1], soa: false, tekst: 'Een pil met hormonen die je elke dag slikt. Er rijpt geen eicel en er is geen eisprong.', gebruik: 'Elke dag op ongeveer dezelfde tijd. Pil vergeten? Kijk in de bijsluiter wat je moet doen.'},
  koperspiraal: {naam: 'koperspiraal', blok: [2, 4], soa: false, tekst: 'Een klein T-vormig voorwerp in de baarmoeder. Het geeft langzaam koper af. Koper werkt slecht voor zaadcellen. Ook kan een bevruchte eicel zich niet innestelen.', gebruik: 'Een arts plaatst het. Het werkt jarenlang.'},
  hormoonspiraal: {naam: 'hormoonspiraal', blok: [2], soa: false, tekst: 'Een klein T-vormig voorwerp in de baarmoeder dat een hormoon afgeeft. Het slijm in de baarmoedermond wordt dik. Zaadcellen komen er moeilijk door.', gebruik: 'Een arts plaatst het. Het werkt jarenlang.'},
  prikpil: {naam: 'prikpil, pleister of ring', blok: [1], soa: false, tekst: 'Werkt met hormonen, net als de pil. Er is geen eisprong.', gebruik: 'Een prik elke drie maanden, een pleister elke week of een ring elke maand.'},
  sterilisatie_m: {naam: 'sterilisatie (man)', blok: [2], soa: false, tekst: 'Een arts sluit de zaadleiders af. Er komen geen zaadcellen meer in het sperma.', gebruik: 'Een operatie. Bijna niet terug te draaien: alleen als je zeker geen kinderen (meer) wilt.'},
  sterilisatie_v: {naam: 'sterilisatie (vrouw)', blok: [3], soa: false, tekst: 'Een arts sluit de eileiders af. Zaadcel en eicel kunnen elkaar niet meer bereiken.', gebruik: 'Een operatie. Bijna niet terug te draaien.'},
  morningafter: {naam: 'morning-afterpil', blok: [1], soa: false, nood: true, tekst: 'Een noodmiddel na onveilige seks. Hij stelt de eisprong uit. Zo kunnen zaadcellen de eicel niet bevruchten.', gebruik: 'Zo snel mogelijk na de seks, uiterlijk binnen 3 tot 5 dagen. Zonder recept bij drogist of apotheek. Geen gewoon voorbehoedsmiddel.'}
};
F.middel = function (opt) {
  opt = opt || {};
  var m = MIDDELEN[opt.middel || 'condoom'];
  var st = [['Eicel rijpt,', 'eisprong'], ['Zaadcellen in', 'de baarmoeder'], ['Zaadcel bereikt', 'de eicel: bevruchting'], ['Innesteling in', 'het slijmvlies']];
  var s = svgOpen('0 0 760 330', 'De weg naar een zwangerschap in vier stappen. ' + m.naam + ' onderbreekt de weg bij stap ' + m.blok.join(' en ') + '.');
  st.forEach(function (x, i) {
    var cx = 95 + i * 190, cy = 120, geblokt = m.blok.indexOf(i + 1) >= 0;
    s += '<circle cx="' + cx + '" cy="' + cy + '" r="62" fill="' + (geblokt ? '#fbe5e4' : '#fff') + '" stroke="' + (geblokt ? '#b3261e' : 'var(--ol-line)') + '" stroke-width="' + (geblokt ? 4 : 2) + '"/>';
    /* pictogram */
    if (i === 0) s += '<ellipse cx="' + (cx - 12) + '" cy="' + cy + '" rx="30" ry="19" fill="' + K.eierstok + '" stroke="' + K.eierstokRand + '" stroke-width="2"/><circle cx="' + (cx + 26) + '" cy="' + (cy - 18) + '" r="9" fill="' + K.eicel + '" stroke="' + K.eicelRand + '" stroke-width="1.5"/>';
    if (i === 1) for (var k = 0; k < 3; k++) s += '<g transform="translate(' + (cx + 10 - k * 12) + ' ' + (cy - 20 + k * 20) + ') rotate(-20)">' + zaadcel() + '</g>';
    if (i === 2) s += '<circle cx="' + cx + '" cy="' + cy + '" r="22" fill="' + K.eicel + '" stroke="' + K.eicelRand + '" stroke-width="2"/><circle cx="' + cx + '" cy="' + cy + '" r="5" fill="' + K.eicelRand + '"/><g transform="translate(' + (cx - 26) + ' ' + (cy - 8) + ') rotate(20)">' + zaadcel() + '</g>';
    if (i === 3) s += '<rect x="' + (cx - 40) + '" y="' + (cy + 4) + '" width="80" height="22" rx="6" fill="' + K.slijm + '"/>' + '<g transform="translate(' + cx + ' ' + (cy - 6) + ')"><circle r="12" fill="' + K.eicel + '" stroke="' + K.eicelRand + '"/><circle cx="-4" cy="-3" r="4" fill="#f9e2a0" stroke="' + K.eicelRand + '"/><circle cx="4" cy="-3" r="4" fill="#f9e2a0" stroke="' + K.eicelRand + '"/><circle cy="4" r="4" fill="#f9e2a0" stroke="' + K.eicelRand + '"/></g>';
    if (geblokt) s += '<g transform="translate(' + (cx + 40) + ' ' + (cy - 44) + ')"><circle r="17" fill="#b3261e"/><path d="M-7 -7 L7 7 M7 -7 L-7 7" stroke="#fff" stroke-width="4" stroke-linecap="round"/></g>';
    s += T(cx, cy + 92, (i + 1) + '. ' + x[0], 'middle', 'k' + (geblokt ? ' vet' : '')) + T(cx, cy + 112, x[1], 'middle', 'k' + (geblokt ? ' vet' : ''));
    if (i < 3) s += pijl(cx + 66, cy, cx + 124, cy, geblokt ? '#b3261e' : K.inkt, 3);
  });
  s += T(380, 300, m.naam + ': ' + (m.blok.length > 1 ? 'werkt bij stap ' + m.blok.join(' en ') : 'werkt bij stap ' + m.blok[0]), 'middle', 'vet');
  s += '</svg>';
  return {svg: s};
};
F.MIDDELEN = MIDDELEN;

/* ======================================================================
   12. Soa's: bacterie of virus
   ====================================================================== */
var SOAS = {
  chlamydia: {naam: 'chlamydia', door: 'bacterie', beter: true, tekst: 'De soa die in Nederland het meest voorkomt. Vaak merk je er niets van, maar je kunt wel anderen besmetten. Onbehandeld kan een vrouw onvruchtbaar worden. Te genezen met antibiotica.'},
  gonorroe: {naam: 'gonorroe', door: 'bacterie', beter: true, tekst: 'Kan pijn bij het plassen en vreemde afscheiding geven. Soms merk je niets. Te genezen met antibiotica.'},
  syfilis: {naam: 'syfilis', door: 'bacterie', beter: true, tekst: 'Begint vaak met een pijnloos zweertje. Onbehandeld kan het je organen beschadigen. Te genezen met antibiotica.'},
  herpes: {naam: 'genitale herpes', door: 'virus', beter: false, tekst: 'Geeft pijnlijke blaasjes. Het virus blijft in je lichaam en kan steeds terugkomen. Medicijnen helpen tegen de klachten.'},
  hiv: {naam: 'hiv', door: 'virus', beter: false, tekst: 'Hiv gaat niet meer over. Met medicijnen kun je er goed mee leven. Zonder medicijnen verzwakt hiv je afweer. Word je daardoor ziek, dan heet het aids. Hiv kan ook via besmet bloed (naalden) overgaan.'},
  hpv: {naam: 'HPV', door: 'virus', beter: false, tekst: 'Komt veel voor en gaat meestal vanzelf over. Sommige soorten kunnen later kanker geven, bijvoorbeeld baarmoederhalskanker. Er is een vaccinatie tegen HPV, vanaf je 10e jaar.'}
};
F.soa = function (opt) {
  opt = opt || {};
  var kies = SOAS[opt.soa] || null;
  var s = svgOpen('0 0 760 330', 'Soa\'s door bacteriën en door virussen.' + (kies ? ' Gekozen: ' + kies.naam + ', veroorzaakt door een ' + kies.door + '.' : ''));
  function kolom(x, titel, soort, plaatje) {
    var r = '<rect x="' + (x - 170) + '" y="14" width="340" height="302" rx="14" fill="#fff" stroke="' + (kies && kies.door === soort ? 'var(--vak)' : 'var(--ol-line)') + '" stroke-width="' + (kies && kies.door === soort ? 3 : 1.5) + '"/>';
    r += T(x, 46, titel, 'middle', 'vet') + plaatje;
    var lijst = Object.keys(SOAS).filter(function (k) { return SOAS[k].door === soort; });
    lijst.forEach(function (k, i) {
      var aan = kies && SOAS[k] === kies;
      r += '<rect x="' + (x - 110) + '" y="' + (172 + i * 40) + '" width="220" height="32" rx="16" fill="' + (aan ? 'var(--vak-soft)' : '#f3f6fb') + '" stroke="' + (aan ? 'var(--vak)' : 'var(--ol-line)') + '" stroke-width="' + (aan ? 2.5 : 1) + '"/>';
      r += T(x, 194 + i * 40, SOAS[k].naam, 'middle', aan ? 'vet' : '');
    });
    return r;
  }
  var bact = '', vir = '';
  for (var i = 0; i < 5; i++) bact += '<rect x="' + (140 + i * 22 - (i % 2) * 8) + '" y="' + (78 + (i % 2) * 28) + '" width="16" height="42" rx="8" fill="#9ccf8a" stroke="#4d7c3a" stroke-width="1.5" transform="rotate(' + (i * 17 - 30) + ' ' + (148 + i * 22) + ' ' + (98 + (i % 2) * 28) + ')"/>';
  bact += T(190, 156, 'te genezen met antibiotica', 'middle', 'k zacht');
  for (var j = 0; j < 3; j++) { var vx0 = 520 + j * 44, vy0 = 106 + (j % 2) * 14; vir += '<circle cx="' + vx0 + '" cy="' + vy0 + '" r="14" fill="#e7b7e0" stroke="#86527f" stroke-width="1.5"/>'; for (var a = 0; a < 8; a++) { var aa = a * Math.PI / 4; vir += '<line x1="' + f1(vx0 + Math.cos(aa) * 14) + '" y1="' + f1(vy0 + Math.sin(aa) * 14) + '" x2="' + f1(vx0 + Math.cos(aa) * 20) + '" y2="' + f1(vy0 + Math.sin(aa) * 20) + '" stroke="#86527f" stroke-width="2"/>'; } }
  vir += T(570, 156, 'gaat vaak niet meer weg', 'middle', 'k zacht');
  s += kolom(190, 'door bacteriën', 'bacterie', bact) + kolom(570, 'door virussen', 'virus', vir);
  s += '</svg>';
  return {svg: s};
};
F.SOAS = SOAS;

/* ======================================================================
   13. Puberteit: hormonen en groeispurt
   ====================================================================== */
F.hormonen = function (opt) {
  opt = opt || {};
  var wie = opt.wie || 'beide';
  var s = svgOpen('0 0 760 360', 'De hypofyse geeft een hormoon af aan het bloed. Dat zet de teelballen of de eierstokken aan om geslachtshormonen te maken. Die zorgen voor de secundaire geslachtskenmerken.');
  function vak(x, y, w, h, t1, t2, kl) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (kl || '#fff') + '" stroke="var(--ol-line)" stroke-width="2"/>' + T(x + w / 2, y + h / 2 - (t2 ? 4 : -5), t1, 'middle', 'vet') + (t2 ? T(x + w / 2, y + h / 2 + 18, t2, 'middle', 'k') : ''); }
  s += vak(280, 14, 200, 64, 'hypofyse', '(hormoonklier in je hoofd)', '#eef1f6');
  s += pijl(380, 80, 380, 118) + T(392, 104, 'hormoon via het bloed', 'start', 'k zacht');
  var M = wie !== 'meisje', V = wie !== 'jongen';
  if (M) { s += pijl(380, 122, 200, 150); s += vak(90, 152, 220, 56, 'teelballen', 'maken testosteron', '#e1eafa'); s += pijl(200, 210, 200, 236); s += vak(40, 238, 320, 112, '', '', '#fff'); ['lagere stem, baardgroei', 'meer spieren, bredere schouders', 'groei van penis en balzak', 'eerste zaadlozing'].forEach(function (r, i) { s += T(200, 262 + i * 24, r, 'middle', 'k'); }); }
  if (V) { s += pijl(380, 122, 560, 150); s += vak(450, 152, 220, 56, 'eierstokken', 'maken oestrogeen', '#fbe4e2'); s += pijl(560, 210, 560, 236); s += vak(400, 238, 320, 112, '', '', '#fff'); ['borsten groeien, bredere heupen', 'meer vetweefsel', 'groei van schaamlippen en clitoris', 'eerste menstruatie'].forEach(function (r, i) { s += T(560, 262 + i * 24, r, 'middle', 'k'); }); }
  s += '</svg>';
  return {svg: s};
};
/* ======================================================================
   14. Relaties, seksualiteit, wensen en grenzen (schema's zonder lichaam)
   ====================================================================== */
F.relaties = function (opt) {
  opt = opt || {};
  var th = opt.thema || 'relatie';
  function vak(x, y, w, h, t1, t2, kl) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (kl || '#fff') + '" stroke="var(--ol-line)" stroke-width="2"/>' + T(x + w / 2, y + h / 2 - (t2 ? 4 : -5), t1, 'middle', 'vet') + (t2 ? T(x + w / 2, y + h / 2 + 18, t2, 'middle', 'k zacht') : ''); }
  var s;
  if (th === 'relatie') {
    s = svgOpen('0 0 760 360', 'Om jou heen staan vriendschap, verliefdheid, een relatie en seksualiteit. Ze hangen met elkaar samen, maar het een hoeft niet tot het ander te leiden.');
    s += vak(300, 140, 160, 80, 'jij', 'je gevoelens, je keuzes', '#eef1f6');
    [[40, 30, 'vriendschap', 'samen lachen, steunen'], [520, 30, 'verliefd', 'kriebels, aan iemand denken'], [40, 250, 'relatie', 'samen, gelijkwaardig'], [520, 250, 'seksualiteit', 'aanraken, zoenen, seks']].forEach(function (v) {
      s += '<line x1="' + (v[0] + 100) + '" y1="' + (v[1] + 40) + '" x2="380" y2="180" stroke="var(--ol-line)" stroke-width="2"/>' + vak(v[0], v[1], 200, 80, v[2], v[3], '#fff');
    });
  } else if (th === 'orientatie') {
    s = svgOpen('0 0 760 360', 'Seksuele oriëntatie gaat over op wie je verliefd wordt of op wie je valt: op iemand van een ander geslacht, van hetzelfde geslacht, op allebei, of op niemand.');
    s += vak(230, 16, 300, 64, 'Op wie val je?', 'seksuele oriëntatie', '#eef1f6');
    [[20, 'hetero', 'een ander geslacht'], [205, 'homo of lesbisch', 'hetzelfde geslacht'], [390, 'biseksueel', 'beide'], [575, 'aseksueel', 'weinig of geen zin in seks']].forEach(function (v) {
      s += pijl(380, 82, v[0] + 82, 150) + vak(v[0], 152, 165, 84, v[1], v[2], '#fff');
    });
    s += T(380, 290, 'Het is iets wat je bent, geen keuze. Je mag er de tijd voor nemen om het te ontdekken.', 'middle', 'k zacht');
    s += T(380, 318, 'Discriminatie om wie je bent is in Nederland verboden.', 'middle', 'k zacht');
  } else if (th === 'gender') {
    s = svgOpen('0 0 760 360', 'Drie verschillende dingen: je lichaam bij de geboorte, je genderidentiteit (hoe je je voelt) en je genderexpressie (hoe je je laat zien).');
    [[20, 'lichaam', 'geslachtsorganen, chromosomen', 'bij de geboorte: jongen, meisje of intersekse', '#e1eafa'], [270, 'genderidentiteit', 'wie je voelt dat je bent', 'man, vrouw, allebei of geen van beide', '#fbe4e2'], [520, 'genderexpressie', 'hoe je je laat zien', 'kleding, haar, gedrag', '#eef6e8']].forEach(function (v) {
      s += vak(v[0], 40, 220, 90, v[1], v[2], v[4]) + T(v[0] + 110, 160, v[3], 'middle', 'k zacht');
    });
    s += vak(130, 210, 500, 110, '', '', '#fff');
    s += T(380, 245, 'Past je genderidentiteit niet bij je lichaam?', 'middle', 'vet');
    s += T(380, 273, 'Dan ben je transgender. Voel je je geen man of vrouw:', 'middle', 'k');
    s += T(380, 299, 'dan noem je jezelf misschien non-binair.', 'middle', 'k');
  } else if (th === 'grenzen') {
    s = svgOpen('0 0 760 360', 'Een stoplicht: groen betekent dat iemand duidelijk ja zegt. Oranje is twijfel, en twijfel betekent nee. Rood betekent nee of stop. Je mag altijd van gedachten veranderen.');
    s += '<rect x="60" y="20" width="120" height="320" rx="24" fill="#3f3a36"/>';
    [[80, '#16a34a', 'Ja, ik wil dit.', 'Duidelijk, zonder druk. Alleen ja is ja.'], [180, '#f59e0b', 'Ik weet het niet zo …', 'Twijfel betekent nee. Vraag het, wacht.'], [280, '#dc2626', 'Nee. Stop.', 'Je stopt meteen. Ook als je al bezig was.']].forEach(function (v) {
      s += '<circle cx="120" cy="' + v[0] + '" r="40" fill="' + v[1] + '"/>' + T(220, v[0] - 6, v[2], 'start', 'vet') + T(220, v[0] + 20, v[3], 'start', 'k zacht');
    });
  } else {
    s = svgOpen('0 0 760 360', 'Waar je terecht kunt met vragen: iemand die je vertrouwt, de huisarts, de mentor of vertrouwenspersoon op school, en de GGD.');
    s += vak(260, 140, 240, 80, 'Ik heb een vraag', 'of ik maak me zorgen', '#eef1f6');
    [[30, 24, 'iemand die je vertrouwt', 'ouder, vriend(in), familie'], [500, 24, 'huisarts', 'vertrouwelijk, ook zonder ouders'], [30, 256, 'school', 'mentor of vertrouwenspersoon'], [500, 256, 'GGD', 'soa-test en vragen over seks']].forEach(function (v) {
      s += '<line x1="' + (v[0] + 115) + '" y1="' + (v[1] + 40) + '" x2="380" y2="180" stroke="var(--ol-line)" stroke-width="2"/>' + vak(v[0], v[1], 230, 80, v[2], v[3], '#fff');
    });
  }
  s += '</svg>';
  return {svg: s};
};
F.groei = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 760 340', 'Hoeveel je per jaar groeit. Meisjes hebben hun groeispurt meestal eerder dan jongens. Schematisch, zonder echte meetwaarden.');
  var gx = 70, gy = 30, gw = 640, gh = 240;
  s += '<rect x="' + gx + '" y="' + gy + '" width="' + gw + '" height="' + gh + '" fill="#fff" stroke="var(--ol-line)"/>';
  function px(lft) { return gx + (lft - 6) / 12 * gw; }
  function curve(piek, hoogte, kl, streep) {
    var p = '';
    for (var l = 6; l <= 18.01; l += 0.25) { var v = 0.22 * Math.max(0, 1 - (l - 6) / 8) + hoogte * Math.exp(-Math.pow((l - piek) / 1.15, 2)) + (l < piek ? 0.18 : 0.18 * Math.max(0, 1 - (l - piek) / 3)); p += (l === 6 ? 'M' : ' L') + f1(px(l)) + ' ' + f1(gy + gh - v * gh * 0.85); }
    return '<path d="' + p + '" fill="none" stroke="' + kl + '" stroke-width="3.5"' + (streep ? ' stroke-dasharray="' + streep + '"' : '') + '/>';
  }
  s += curve(11.5, 0.6, '#c0262d') + curve(13.5, 0.75, '#1d56b3', '9 6');
  for (var l = 6; l <= 18; l += 2) s += T(px(l), gy + gh + 22, l, 'middle', 'k zacht');
  s += T(gx + gw / 2, gy + gh + 46, 'leeftijd (jaar)', 'middle', 'k');
  s += '<text class="k" transform="translate(' + (gx - 18) + ' ' + (gy + gh / 2) + ') rotate(-90)" text-anchor="middle">groei per jaar</text>';
  s += '<g transform="translate(' + (gx + gw - 200) + ' ' + (gy + 24) + ')"><line x2="30" y1="-4" y2="-4" stroke="#c0262d" stroke-width="3.5"/>' + T(38, 0, 'meisjes', 'start', 'k') + '<line x2="30" y1="20" y2="20" stroke="#1d56b3" stroke-width="3.5" stroke-dasharray="9 6"/>' + T(38, 24, 'jongens', 'start', 'k') + '</g>';
  s += T(px(11.5), gy + 40, 'groeispurt', 'middle', 'k vet');
  s += '</svg>';
  return {svg: s};
};

/* ======================================================================
   14. Eicel en zaadcel naast elkaar (niet op schaal)
   ====================================================================== */
F.cellen = function () {
  var s = svgOpen('0 0 760 300', 'Een eicel is groot en rond en kan zelf niet bewegen. Een zaadcel is veel kleiner en heeft een zweepstaartje.');
  s += '<circle cx="200" cy="150" r="100" fill="' + K.eicel + '" stroke="' + K.eicelRand + '" stroke-width="3"/><circle cx="200" cy="150" r="106" fill="none" stroke="#e8d28a" stroke-width="6" opacity=".7"/><circle cx="215" cy="140" r="24" fill="#d9b74a" stroke="' + K.eicelRand + '" stroke-width="2"/>';
  s += lbl(40, 40, 'eicel', 'start', 140, 80) + lbl(40, 270, 'kern', 'start', 205, 155);
  s += '<g transform="translate(560 150) rotate(180) scale(3.2)">' + zaadcel() + '</g>';
  s += lbl(700, 60, 'zaadcel', 'end', 560, 140) + lbl(700, 250, 'zweepstaartje', 'end', 640, 154) + lbl(470, 250, 'kop met kern', 'middle', 556, 158);
  s += T(380, 292, 'Niet op schaal: een eicel is in het echt zo’n 20 keer zo breed als de kop van een zaadcel.', 'middle', 'k zacht');
  s += '</svg>';
  return {svg: s};
};

/* ======================================================================
   15. Tweelingen: twee-eiig en eeneiig
   ====================================================================== */
F.tweeling = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 760 330', 'Links een twee-eiige tweeling: twee eicellen, elk bevrucht door een andere zaadcel. Rechts een eeneiige tweeling: één bevruchte eicel splitst in twee klompjes cellen.');
  function ei(x, y, r) { return '<circle cx="' + x + '" cy="' + y + '" r="' + (r || 20) + '" fill="' + K.eicel + '" stroke="' + K.eicelRand + '" stroke-width="2"/><circle cx="' + x + '" cy="' + y + '" r="5" fill="' + K.eicelRand + '"/>'; }
  function klomp(x, y) { var r = ''; [[-7, -7], [7, -7], [-7, 7], [7, 7]].forEach(function (c) { r += '<circle cx="' + (x + c[0]) + '" cy="' + (y + c[1]) + '" r="8" fill="' + K.eicel + '" stroke="' + K.eicelRand + '" stroke-width="1.4"/>'; }); return r; }
  function zc(x, y) { return '<g transform="translate(' + x + ' ' + y + ') rotate(90)">' + zaadcel() + '</g>'; }
  s += '<rect x="10" y="10" width="360" height="310" rx="14" fill="#fff" stroke="var(--ol-line)"/><rect x="390" y="10" width="360" height="310" rx="14" fill="#fff" stroke="var(--ol-line)"/>';
  s += T(190, 40, 'twee-eiige tweeling', 'middle', 'vet') + T(570, 40, 'eeneiige tweeling', 'middle', 'vet');
  s += zc(130, 72) + zc(250, 72) + ei(130, 110) + ei(250, 110) + pijl(130, 140, 130, 190) + pijl(250, 140, 250, 190) + klomp(130, 220) + klomp(250, 220);
  s += T(190, 280, 'lijken op elkaar als broers', 'middle', 'k') + T(190, 302, 'en zussen', 'middle', 'k');
  s += zc(570, 72) + ei(570, 110) + pijl(570, 140, 570, 168) + klomp(570, 186) + pijl(556, 206, 510, 236) + pijl(584, 206, 630, 236) + klomp(500, 254) + klomp(640, 254);
  s += T(570, 302, 'lijken heel erg op elkaar', 'middle', 'k');
  s += '</svg>';
  return {svg: s};
};

/* maakt id's in een tekening uniek (hier worden geen id's gebruikt, maar de app verwacht de functie) */
function uniek(html) { return html; }

window.VP = {fig: F, speler: speler, uniek: uniek, MINDER: MINDER, delen: {vrouw: VROUW_DELEN, man: MAN_DELEN, uitwendig: UIT_DELEN}, klem: klem};
})();
