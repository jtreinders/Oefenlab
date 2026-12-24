/* Voortplanting – tekeningen (eigen werk, inline SVG) en een kleine afspeler voor animaties.
   Elke tekening: VP.fig.naam(opties) → {svg:'<svg…>', start:function(root){… return stopFunctie}}.
   Schematisch zoals in een schoolboek, maar met vormen die op de echte organen lijken. De vulva komt van Cancer Research UK (CC BY-SA 4.0).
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
/* eileider links, van de baarmoederhoorn naar de trechter bij de eierstok.
   Het begin ligt achter de baarmoederwand (die wordt erover getekend). */
var EILEIDER_L = 'M' + vx(-44) + ' 150 C' + vx(-58) + ' 142 ' + vx(-70) + ' 126 ' + vx(-92) + ' 112 C' + vx(-120) + ' 96 ' + vx(-168) + ' 94 ' + vx(-194) + ' 112 C' + vx(-210) + ' 124 ' + vx(-212) + ' 146 ' + vx(-201) + ' 163';
/* het brede, buitenste deel van de eileider (ampulla) */
var AMPULLA_L = 'M' + vx(-120) + ' 99 C' + vx(-150) + ' 92 ' + vx(-178) + ' 98 ' + vx(-194) + ' 112 C' + vx(-210) + ' 124 ' + vx(-212) + ' 146 ' + vx(-201) + ' 163';
/* dezelfde weg andersom: van trechter naar de baarmoederholte (voor de eicel) */
var EIWEG_L = 'M' + vx(-201) + ' 163 C' + vx(-212) + ' 146 ' + vx(-210) + ' 124 ' + vx(-194) + ' 112 C' + vx(-168) + ' 94 ' + vx(-120) + ' 96 ' + vx(-92) + ' 112 C' + vx(-70) + ' 126 ' + vx(-58) + ' 142 ' + vx(-44) + ' 150 L' + vx(-20) + ' 168';
/* Baarmoederdoorsnede opnieuw opgebouwd naar Illu cervix (Pixelsquid / US
   Government, publiek domein): commons.wikimedia.org/wiki/File:Illu_cervix.svg.
   De routepunten van de eileiders en de uitwendige mond blijven vast. */
function vrouwPad(d) {
  return d.replace(/@(-?\d+(?:\.\d+)?)/g, function (_, x) { return vx(Number(x)); });
}
var SLIJM = vrouwPad('M@-47 148 C@-27 137 @-24 151 @-9 154 C@-4 156 @4 156 @9 154 C@24 151 @27 137 @47 148 C@37 151 @32 160 @30 172 C@27 184 @30 199 @24 214 C@18 228 @10 241 @8 252 C@7 258 @10 264 @8 270 L@4 270 C@3 265 @4 258 @0 254 C@-4 258 @-3 265 @-4 270 L@-8 270 C@-10 264 @-7 258 @-8 252 C@-10 241 @-18 228 @-24 214 C@-30 199 @-27 184 @-30 172 C@-32 160 @-37 151 @-47 148 Z');
var BM_KROON = vrouwPad('M@-31 264 C@-32 247 @-50 234 @-60 216 C@-70 199 @-72 182 @-72 164 C@-72 150 @-76 142 @-79 139 C@-83 135 @-77 132 @-70 132 C@-52 117 @-25 107 @0 107 C@25 107 @52 117 @70 132 C@77 132 @83 135 @79 139 C@76 142 @72 150 @72 164 C@72 182 @70 199 @60 216 C@50 234 @32 247 @31 264');
var BM_LICHAAM = BM_KROON + ' Z';
var BAARMOEDER = BM_KROON + vrouwPad(' C@27 271 @33 276 @30 284 C@27 291 @30 303 @23 309 C@18 315 @8 315 @3 311 Q@0 308 @-3 311 C@-8 315 @-18 315 @-23 309 C@-30 303 @-27 291 @-30 284 C@-33 276 @-27 271 @-31 264 Z');
var VAGINA = vrouwPad('M@-27 269 C@-35 276 @-36 284 @-40 294 C@-50 311 @-46 337 @-45 363 Q@-44 398 @-40 444 L@40 444 Q@44 398 @45 363 C@46 337 @50 311 @40 294 C@36 284 @35 276 @27 269 Z');
var VAGHOLTE = vrouwPad('M@-27 295 C@-33 286 @-38 293 @-37 305 C@-38 327 @-34 351 @-33 371 C@-32 393 @-29 422 @-28 444 L@28 444 C@29 422 @32 393 @33 371 C@34 351 @38 327 @37 305 C@38 293 @33 286 @27 295 Z');
/* Unieke tekenlagen: de figuur kan meermaals op dezelfde pagina staan. */
var vrouwLaagNr = 0;
function vrouwLumen(dik) {
  function n(a, b) { return f1(lerp(a, b, dik)); }
  /* Alleen de bekleding wordt dikker; de aansluitingen op de eileiders
     en het halskanaal blijven op dezelfde plaats. */
  var schouder = n(34, 24), zijde = n(26, 18), laag = n(9, 6);
  return vrouwPad('M@-46 150 C@-30 143 @-25 ' + n(149, 156) + ' @-11 ' + n(155, 162) +
    ' Q@0 ' + n(160, 169) + ' @11 ' + n(155, 162) +
    ' C@25 ' + n(149, 156) + ' @30 143 @46 150 C@' + schouder + ' 153 @' + zijde + ' 165 @' + zijde + ' 179 C@' +
    zijde + ' 200 @' + zijde + ' 215 @' + n(16, 11) + ' 230 C@' + laag + ' 241 @4 248 @3 255 L@-3 255 C@-4 248 @-' +
    laag + ' 241 @-' + n(16, 11) + ' 230 C@-' + zijde + ' 215 @-' + zijde + ' 200 @-' + zijde + ' 179 C@-' + zijde +
    ' 165 @-' + schouder + ' 153 @-46 150 Z');
}
function vrouwHelft(verf) {
  var tr = vx(-201), ty = 163;
  /* franjes: vingers die over de eierstok heen grijpen */
  var franje = [[-16, 9], [-12, 18], [-4, 24], [5, 25], [13, 21], [19, 14]].map(function (p) {
    var d = 'M' + tr + ' ' + ty + ' q' + f1(p[0] * 0.4) + ' ' + f1(p[1] * 0.6) + ' ' + p[0] + ' ' + p[1];
    return '<path d="' + d + '" stroke="' + K.spierRand + '" stroke-width="7" stroke-linecap="round" fill="none"/><path d="' + d + '" stroke="' + verf.franje + '" stroke-width="4.4" stroke-linecap="round" fill="none"/>';
  }).join('');
  /* één lange franje ligt vast op de eierstok */
  var lang = 'M' + tr + ' ' + ty + ' C' + vx(-192) + ' 178 ' + vx(-182) + ' 184 ' + vx(-170) + ' 184';
  return '' +
    /* eierstokband: van de eierstok naar de baarmoeder */
    '<path d="M' + vx(-120) + ' 196 C' + vx(-100) + ' 190 ' + vx(-84) + ' 184 ' + vx(-66) + ' 182" stroke="#d9a4aa" stroke-width="6" fill="none" stroke-linecap="round"/>' +
    /* eierstok */
    '<g class="vp-p-eierstok"><path d="M' + vx(-186) + ' 195 C' + vx(-183) + ' 177 ' + vx(-160) + ' 173 ' + vx(-142) + ' 176 C' + vx(-124) + ' 174 ' + vx(-110) + ' 184 ' + vx(-113) + ' 196 C' + vx(-116) + ' 211 ' + vx(-135) + ' 220 ' + vx(-152) + ' 221 C' + vx(-171) + ' 224 ' + vx(-190) + ' 213 ' + vx(-186) + ' 195 Z" fill="' + verf.ovarium + '" stroke="#985b57" stroke-width="1.5"/>' +
    '<path d="M' + vx(-179) + ' 194 Q' + vx(-167) + ' 181 ' + vx(-149) + ' 181" fill="none" stroke="#fff1df" stroke-width="1.1" opacity=".8"/>' +
    [[-172, 201, 4], [-160, 186, 2], [-151, 210, 2.8], [-136, 200, 3.8], [-124, 191, 2.1], [-159, 197, 1.8]].map(function (p) {
      return '<circle cx="' + vx(p[0]) + '" cy="' + p[1] + '" r="' + p[2] + '" fill="#ffe5c9" stroke="#bc8174" stroke-width=".65"/>';
    }).join('') + '</g>' +
    /* De gesloten buitencontour maakt de overgang van de dunne isthmus
       naar de bredere ampulla geleidelijk, zonder knik in de wand. */
    '<g class="vp-p-eileider"><path d="M' + vx(-45) + ' 146 C' + vx(-64) + ' 137 ' + vx(-77) + ' 118 ' + vx(-100) + ' 107 C' + vx(-130) + ' 89 ' + vx(-171) + ' 88 ' + vx(-198) + ' 106 C' + vx(-218) + ' 119 ' + vx(-221) + ' 146 ' + vx(-206) + ' 165 Q' + vx(-201) + ' 171 ' + vx(-196) + ' 163 C' + vx(-206) + ' 143 ' + vx(-202) + ' 126 ' + vx(-189) + ' 117 C' + vx(-158) + ' 100 ' + vx(-128) + ' 103 ' + vx(-101) + ' 114 C' + vx(-78) + ' 125 ' + vx(-62) + ' 144 ' + vx(-46) + ' 153 Z" fill="' + verf.spier + '" stroke="' + K.spierRand + '" stroke-width="1.45"/>' +
    '<path d="' + EILEIDER_L + '" stroke="#fff0ea" stroke-opacity=".86" stroke-width="2.25" fill="none" stroke-linecap="round"/>' +
    /* trechter met franjes */
    '<path d="' + lang + '" stroke="' + K.spierRand + '" stroke-width="6" fill="none" stroke-linecap="round"/><path d="' + lang + '" stroke="' + K.spier + '" stroke-width="3.6" fill="none" stroke-linecap="round"/>' +
    franje + '</g>';
}
function vrouwSvg(opt) {
  opt = opt || {};
  var dik = opt.dik == null ? 0.7 : klem(opt.dik, 0, 1);
  var id = 'vp-doorsnede-' + (++vrouwLaagNr) + '-';
  var s = '<defs>';
  function grad(naam, kleuren, x2, y2) {
    var stops = kleuren.map(function (p) { return '<stop offset="' + p[0] + '" stop-color="' + p[1] + '"/>'; }).join('');
    s += '<linearGradient id="' + id + naam + '" x1="0%" y1="0%" x2="' + x2 + '%" y2="' + y2 + '%">' + stops + '</linearGradient>';
    return 'url(#' + id + naam + ')';
  }
  var verf = {
    spier: grad('spier', [[0, '#f6c4bb'], [.51, '#e58d8f'], [1, '#b95a6c']], 88, 85),
    hals: grad('hals', [[0, '#e6aaa1'], [.48, '#ce7b83'], [1, '#aa5265']], 95, 78),
    franje: grad('franje', [[0, '#f1b1a3'], [1, '#d47783']], 0, 100),
    ovarium: grad('eierstok', [[0, '#fde1c6'], [.55, '#e5b295'], [1, '#c98079']], 70, 100),
    slijm: grad('slijm', [[0, '#dc7884'], [.55, '#c3586e'], [1, '#973c56']], 59, 100),
    holte: grad('holte', [[0, '#fff1e9'], [.55, '#f5cbba'], [1, '#de9c98']], 85, 100)
  };
  s += '</defs>';
  /* Doorlopende binnenrand; oppervlakkige, zachte plooien blijven in de wand. */
  var plooi = vrouwPad('M@-43 343 Q@-40 340 @-38 342 M@40 350 Q@42 348 @44 350 M@-42 374 Q@-39 371 @-36 373 M@37 384 Q@40 381 @43 383 M@-40 410 Q@-36 407 @-33 409 M@33 418 Q@37 415 @40 417');
  s += '<g class="vp-p-vagina"><path d="' + VAGINA + '" fill="' + verf.hals + '" stroke="' + K.spierRand + '" stroke-width="1.7"/>' +
    '<path d="' + VAGHOLTE + '" fill="' + verf.holte + '" stroke="#a95762" stroke-width="1" stroke-opacity=".42"/>' +
    '<path d="' + plooi + '" stroke="#f8c7bb" stroke-width="1.75" stroke-linecap="round" fill="none" opacity=".39"/></g>';
  s += vrouwHelft(verf) + '<g transform="matrix(-1 0 0 1 ' + (2 * VX) + ' 0)">' + vrouwHelft(verf) + '</g>';
  s += '<g class="vp-p-baarmoeder"><path d="' + BAARMOEDER + '" fill="' + verf.spier + '" stroke="' + K.spierRand + '" stroke-width="1.6"/>' +
    '<path d="' + vrouwPad('M@-75 135 C@-51 115 @-19 108 @0 109 C@22 109 @52 117 @72 133 C@49 130 @36 132 @22 137 C@4 145 @-7 146 @-25 137 C@-41 130 @-57 131 @-75 135 Z') + '" fill="#ffe5d9" opacity=".46"/>' +
    '<path d="' + vrouwPad('M@-64 150 C@-70 184 @-61 212 @-49 225 Q@-36 242 @-34 252 M@62 151 C@69 175 @61 204 @51 218 M@54 166 C@56 187 @52 204 @43 218') + '" fill="none" stroke="#fdd7cc" stroke-width="2.35" opacity=".45" stroke-linecap="round"/>' +
    '<path d="' + vrouwPad('M@-23 264 C@-27 277 @-21 282 @-24 290 C@-28 300 @-21 308 @-15 309 Q@-8 311 @-4 304 M@23 264 C@27 277 @21 282 @24 290 C@28 300 @21 308 @15 309 Q@8 311 @4 304') + '" fill="none" stroke="#ffe0cc" stroke-width="1.5" opacity=".6" stroke-linecap="round"/></g>';
  s += '<g class="vp-p-slijmvlies"><path d="' + SLIJM + '" fill="' + verf.slijm + '" stroke="#af4d62" stroke-width=".8"/></g>';
  s += '<path class="vp-holte" d="' + vrouwLumen(dik) + '" fill="' + verf.holte + '" stroke="#bd6273" stroke-width=".65"/>';
  /* De twee smalle doorgangen liggen in de spierwand, als verlengde van de
     vaste animatieroute naar de hoeken van de baarmoederholte. */
  var doorgang = 'M' + vx(-70) + ' 130 C' + vx(-61) + ' 138 ' + vx(-52) + ' 146 ' + vx(-44) + ' 150';
  s += '<path d="' + doorgang + '" fill="none" stroke="#f8d4c7" stroke-width="2.1" stroke-linecap="round"/>' +
    '<path d="' + doorgang + '" transform="matrix(-1 0 0 1 ' + (2 * VX) + ' 0)" fill="none" stroke="#f8d4c7" stroke-width="2.1" stroke-linecap="round"/>';
  /* Binnenste vernauwing, plooien in het halskanaal en de uitwendige mond. */
  s += '<path d="' + vrouwPad('M@-3.1 252 C@-2 260 @-5 268 @-4.8 276 C@-7 287 @-4 297 @-3 304 Q@-5 309 @-3.5 313 Q@0 316 @3.5 313 Q@5 309 @3 304 C@4 297 @7 287 @4.8 276 C@5 268 @2 260 @3.1 252 Z') +
    '" fill="' + verf.holte + '" stroke="#a95767" stroke-opacity=".62" stroke-width=".75"/>';
  s += '<path d="' + vrouwPad('M@-3.8 270 q-4 -1 -7 -4 M@3.8 270 q4 -1 7 -4 M@-4.7 281 q-4 -1 -7 -4 M@4.7 281 q4 -1 7 -4 M@-4.7 292 q-4 -1 -6 -3 M@4.7 292 q4 -1 6 -3 M@-3.7 303 q-3 -1 -5 -3 M@3.7 303 q3 -1 5 -3') +
    '" stroke="#a35761" fill="none" stroke-width=".85" stroke-linecap="round" opacity=".59"/>';
  s += '<path d="' + vrouwPad('M@-10 311 C@-6.5 314 @-3.5 312 @0 313 C@3.5 312 @6.5 314 @10 311 M@-5.8 314 Q@0 318 @5.8 314') +
    '" fill="none" stroke="#81384f" stroke-width="1.35" stroke-linecap="round"/>';
  return s;
}
var VROUW_DELEN = {
  eierstok: {naam: 'eierstok', tekst: 'Hier liggen de eicellen. Vanaf de puberteit rijpt hier elke maand meestal één eicel. De eierstokken maken ook vrouwelijke geslachtshormonen.'},
  eileider: {naam: 'eileider', tekst: 'Een buis van de eierstok naar de baarmoeder. Het begin is een trechter met franjes. Die vangt de eicel op bij de eisprong. In de eileider vindt de bevruchting plaats.'},
  baarmoeder: {naam: 'baarmoeder', tekst: 'Een gespierd orgaan. Hier groeit een bevruchte eicel uit tot een baby. Bij de bevalling duwen de spieren van de baarmoeder de baby naar buiten.'},
  slijmvlies: {naam: 'baarmoederslijmvlies', tekst: 'De binnenste laag van de baarmoeder, met slijmklieren en bloedvaten. Elke maand wordt het dikker. Hierin kan een embryo innestelen. Wordt er niets ingenesteld, dan laat het los: de menstruatie.'},
  baarmoederhals: {naam: 'baarmoederhals', tekst: 'Het smalle onderste deel van de baarmoeder. Het verbindt de baarmoeder met de vagina.'},
  baarmoedermond: {naam: 'baarmoedermond', tekst: 'De opening van de baarmoeder naar de vagina. Slijm in de baarmoederhals verandert tijdens de cyclus. Tijdens de zwangerschap vormt dit slijm een slijmprop.'},
  vagina: {naam: 'vagina', tekst: 'Een gespierde buis van de baarmoedermond naar buiten. Hier komt bij geslachtsgemeenschap het sperma terecht. Bij de bevalling komt de baby hierdoor naar buiten. Ook menstruatiebloed verlaat zo het lichaam.'}
};
function vrouwLabels() {
  return deel('eileider', 'eileider', lbl(vx(232), 50, 'eileider', 'start', vx(150), 103)) +
    deel('eierstok', 'eierstok', lbl(vx(-232), 236, 'eierstok', 'end', vx(-160), 212)) +
    deel('baarmoeder', 'baarmoeder', lbl(vx(232), 98, 'baarmoeder', 'start', vx(58), 140)) +
    deel('slijmvlies', 'baarmoederslijmvlies', lbl(vx(232), 192, 'baarmoeder-', 'start', vx(28), 188) + '<text class="halo" x="' + vx(232) + '" y="210">slijmvlies</text>') +
    deel('baarmoederhals', 'baarmoederhals', lbl(vx(232), 276, 'baarmoederhals', 'start', vx(22), 284)) +
    deel('baarmoedermond', 'baarmoedermond', lbl(vx(232), 322, 'baarmoedermond', 'start', vx(8), 314)) +
    deel('vagina', 'vagina', lbl(vx(232), 400, 'vagina', 'start', vx(26), 400));
}
/* klikvlakken over de organen */
function vrouwHits() {
  var h = '';
  h += '<g class="vp-hit" data-id="eileider"><path d="' + EILEIDER_L + '" class="vp-hitlijn"/><path d="' + EILEIDER_L + '" class="vp-hitlijn" transform="matrix(-1 0 0 1 ' + (2 * VX) + ' 0)"/></g>';
  h += '<g class="vp-hit" data-id="eierstok"><ellipse cx="' + vx(-150) + '" cy="198" rx="40" ry="25" class="vp-hitvlak"/><ellipse cx="' + vx(150) + '" cy="198" rx="40" ry="25" class="vp-hitvlak"/></g>';
  h += '<g class="vp-hit" data-id="slijmvlies"><path d="' + SLIJM + '" class="vp-hitvlak"/></g>';
  h += '<g class="vp-hit" data-id="vagina"><path d="' + VAGINA + '" class="vp-hitvlak"/></g>';
  h += '<g class="vp-hit" data-id="baarmoederhals"><rect x="' + vx(-32) + '" y="262" width="64" height="40" class="vp-hitvlak"/></g>';
  h += '<g class="vp-hit" data-id="baarmoedermond"><rect x="' + vx(-22) + '" y="302" width="44" height="18" class="vp-hitvlak"/></g>';
  return h;
}
function baarmoederHitVoor() {
  return '<g class="vp-hit" data-id="baarmoeder"><path d="' + BM_LICHAAM + '" class="vp-hitvlak"/></g>';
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
   Eigen SVG; anatomische controle: OpenStax Anatomy and Physiology 2e, §27.1.
   De penis is berekend: e = 0 is slap (hangt omlaag), e = 1 is een erectie.
   ====================================================================== */
var ZAADLEIDER = 'M418 446 C444 420 444 372 424 346 C398 316 338 300 326 262 C312 214 312 120 372 98 C440 74 494 120 480 172 C471 181 459 197 455 217 C450 234 433 242 418 248';
/* Eén gedeeld traject van prostaat naar buiten voor tekening en animatie. */
var PLASBUIS_NA_PROSTAAT = 'C399 292 388 304 372 310';
var PLASBUIS_IN = 'M400 214 L400 270 ' + PLASBUIS_NA_PROSTAAT;
var SPUITKANAAL = 'Q407 254 400 270';
var ZAADWEG_IN = 'M394 414 C404 400 416 396 424 404 C432 414 430 436 418 446 ' + ZAADLEIDER.replace(/^M418 446 /, '') + ' ' + SPUITKANAAL + ' ' + PLASBUIS_NA_PROSTAAT;
var PB = {x: 372, y: 310}, PE = {x: 330, y: 300}; /* wortel in het lichaam, plek waar de penis naar buiten komt */
function penisVorm(e) {
  e = zacht(klem(e, 0, 1));
  /* slap: kort, hangt voor de balzak; stijf: langer en dikker, schuin omhoog */
  /* het vrije deel als een buigende lijn: beginrichting, totale buiging en lengte hangen af van e */
  var a0 = lerp(222, 158, e) * Math.PI / 180, buig = lerp(56, 0, e) * Math.PI / 180, lang = lerp(128, 166, e);
  var pts = [];
  for (var i = 0; i <= 4; i++) pts.push({x: lerp(PB.x, PE.x, i / 4), y: lerp(PB.y, PE.y, i / 4)});
  var x = PE.x, y = PE.y, N = 24;
  for (var j = 1; j <= N; j++) {
    var t = (j - 0.5) / N, a = a0 + buig * Math.pow(t, 1.4);
    x += Math.cos(a) * lang / N; y -= Math.sin(a) * lang / N;
    pts.push({x: x, y: y});
  }
  pts.forEach(function (p, k) {
    var a = pts[Math.max(0, k - 1)], b = pts[Math.min(pts.length - 1, k + 1)], l = Math.hypot(b.x - a.x, b.y - a.y) || 1;
    p.tx = (b.x - a.x) / l; p.ty = (b.y - a.y) / l; p.nx = -p.ty; p.ny = p.tx; /* n wijst naar de rugkant van de penis */
  });
  return {e: e, pts: pts, dik: lerp(24, 33, e), eikel: lerp(15, 19, e), kl: lerp(0, 1, e)};
}
function lijnDoor(pts, off, van, tot) {
  var d = '';
  for (var k = van; k <= tot; k++) { var p = pts[k]; d += (k === van ? 'M' : ' L') + f1(p.x + p.nx * off) + ' ' + f1(p.y + p.ny * off); }
  return d;
}
/* Het vrije deel beweegt, het achterste deel blijft verankerd in het bekken.
   De overgang gebruikt dezelfde punten en dwarsrichtingen als de schacht. */
function penisWortel(P) {
  var pts = P.pts, w = P.dik, p = pts[6];
  function rand(off) { return f1(p.x + p.nx * off) + ' ' + f1(p.y + p.ny * off); }
  return {
    rug: 'M' + rand(w * .39) + ' C311 272 326 272 344 280 C360 285 379 285 392 296 C402 305 388 311 373 307 C348 301 327 288 ' + rand(-w * .05) + ' Z',
    bol: 'M' + rand(-w * .08) + ' C326 287 351 306 378 309 C393 309 406 302 421 304 C435 308 438 322 431 330 C418 341 395 334 374 326 C342 318 329 300 ' + rand(-w * .4) + ' Z'
  };
}
function penisSvg(e, o) {
  o = o || {};
  var P = penisVorm(e), pts = P.pts, n = pts.length - 1, w = P.dik, tip = pts[n];
  var kz = 'rgb(' + Math.round(lerp(217, 180, P.kl)) + ',' + Math.round(lerp(124, 45, P.kl)) + ',' + Math.round(lerp(151, 77, P.kl)) + ')';
  var ks = 'rgb(' + Math.round(lerp(221, 193, P.kl)) + ',' + Math.round(lerp(149, 91, P.kl)) + ',' + Math.round(lerp(189, 138, P.kl)) + ')';
  var schacht = lijnDoor(pts, 0, 3, n - 2);
  var ea = Math.atan2(tip.ty, tip.tx) * 180 / Math.PI, gx = tip.x - tip.tx * 2, gy = tip.y - tip.ty * 2;
  var s = '';
  /* huid van de schacht */
  s += '<g class="vp-p-penis"><path d="' + schacht + '" stroke="' + K.huidRand + '" stroke-width="' + f1(w + 4) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
    '<path d="' + schacht + '" stroke="' + K.huid + '" stroke-width="' + f1(w) + '" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
  /* Zwellichamen: de bol ligt rond de plasbuis, onder het rugwaartse deel. */
  if (!o.buiten) {
    var wortel = penisWortel(P);
    s += '<g class="vp-p-zwellichaam"><path class="vp-wortel-bol" d="' + wortel.bol + '" fill="' + ks + '"/>' +
      '<path class="vp-wortel-rug" d="' + wortel.rug + '" fill="' + kz + '"/>' +
      '<path d="' + lijnDoor(pts, w * 0.16, 5, n - 3) + '" stroke="' + kz + '" stroke-width="' + f1(w * 0.42) + '" fill="none" stroke-linecap="round"/>' +
      '<path d="' + lijnDoor(pts, -w * 0.24, 5, n - 1) + '" stroke="' + ks + '" stroke-width="' + f1(w * 0.26) + '" fill="none" stroke-linecap="round"/></g>';
  }
  /* Eikel in doorsnede: afgeronde top en herkenbare rand bij de schacht.
     De doorsnede volgt hetzelfde bewegende assenstelsel als de plasbuis. */
  if (o.buiten) s += '<g class="vp-p-eikel"><ellipse cx="' + f1(gx) + '" cy="' + f1(gy) + '" rx="' + f1(P.eikel * 1.15) + '" ry="' + f1(w * 0.55) + '" transform="rotate(' + f1(ea) + ' ' + f1(gx) + ' ' + f1(gy) + ')" fill="#e8a5a1" stroke="' + K.huidRand + '" stroke-width="2"/></g>';
  else {
    var r = P.eikel, h = w * 0.55;
    s += '<g class="vp-p-eikel" transform="translate(' + f1(gx) + ' ' + f1(gy) + ') rotate(' + f1(ea) + ') scale(' + f1(r / 15) + ' ' + f1(h / 13) + ')">' +
      '<path d="M-12 -12 C-3 -14 6 -13 13 -9 C20 -5 19 4 14 9 C7 14 -5 14 -13 11 C-11 5 -11 -4 -12 -12Z" fill="#d2859d" stroke="#995866" stroke-width="1.8"/>' +
      '<path d="M-8 -8 C0 -11 10 -10 14 -5 C10 -5 2 -7 -8 -4Z" fill="#ecadc0"/></g>';
  }
  /* voorhuid: bij een slappe penis over de eikel, bij een erectie teruggeschoven */
  var vh = o.terug != null ? lerp(P.eikel * 0.55, -P.eikel * 0.9, o.terug) : lerp(P.eikel * 0.55, P.eikel * 0.05, P.e), m = pts[n - 3], vx2 = m.x + m.tx * vh, vy2 = m.y + m.ty * vh;
  var vhd = 'M' + f1(m.x - m.tx * 6) + ' ' + f1(m.y - m.ty * 6) + ' L' + f1(vx2) + ' ' + f1(vy2);
  if (o.buiten) s += '<g class="vp-p-voorhuid"><path d="' + vhd + '" stroke="' + K.huidRand + '" stroke-width="' + f1(w + 6) + '" fill="none"/><path d="' + vhd + '" stroke="#f0c6ad" stroke-width="' + f1(w + 2) + '" fill="none"/></g>';
  else {
    var vhEind = pts[n - 3];
    /* Volg de gebogen huidrand. Bij een erectie blijft de eikel vrij. */
    var vhRand = lijnDoor(pts, w * 0.48, n - 6, n - 3);
    if (P.e < 1) vhRand += ' L' + f1(lerp(vhEind.x + vhEind.nx * w * 0.48, gx + tip.nx * w * 0.44, 1 - P.e)) + ' ' + f1(lerp(vhEind.y + vhEind.ny * w * 0.48, gy + tip.ny * w * 0.44, 1 - P.e));
    s += '<g class="vp-p-voorhuid"><path d="' + vhRand + '" stroke="#a8735c" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<path d="' + vhRand + '" stroke="#f2cdb6" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
  }
  /* plasbuis */
  var pb = PLASBUIS_IN + ' ' + lijnDoor(pts, -w * 0.24, 1, n).replace(/^M/, 'L') + ' L' + f1(tip.x + tip.tx * (P.eikel * 0.9) - w * 0.1 * tip.nx) + ' ' + f1(tip.y + tip.ty * (P.eikel * 0.9) - w * 0.1 * tip.ny);
  if (!o.buiten) s += '<g class="vp-p-plasbuis"><path d="' + pb + '" stroke="#b39436" stroke-width="6.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="' + pb + '" stroke="' + K.plasbuis + '" stroke-width="3.6" fill="none" stroke-linecap="round" stroke-linejoin="round"/></g>';
  return {svg: s, P: P, plasbuis: pb};
}
/* punten voor de aanwijslijntjes van de penisdelen */
function penisPunten(P) {
  var pts = P.pts, n = pts.length - 1, w = P.dik, mid = pts[Math.round(n * 0.55)], t = pts[n], v = pts[n - 4], z = pts[Math.round(n * 0.4)], pl = pts[Math.round(n * 0.75)];
  return {
    penis: {x: mid.x - mid.nx * w * 0.42, y: mid.y - mid.ny * w * 0.42},
    zwellichaam: {x: z.x + z.nx * w * 0.16, y: z.y + z.ny * w * 0.16},
    plasbuis: {x: pl.x - pl.nx * w * 0.24, y: pl.y - pl.ny * w * 0.24},
    eikel: {x: t.x + t.tx * 6, y: t.y + t.ty * 6},
    voorhuid: {x: v.x + v.nx * (w * 0.5 + 1), y: v.y + v.ny * (w * 0.5 + 1)}
  };
}
/* Balzak en organen in één zijdoorsnede. Dezelfde contouren voor beeld en klikvlakken.
   Het andere exemplaar ligt achter het snijvlak en is daarom niet getekend. */
var BALZAK_M = 'M351 327 C370 322 388 326 410 325 C420 324 429 322 437 318 C438 339 431 352 443 376 C458 409 454 438 435 459 C421 475 395 480 373 471 C348 462 337 439 338 412 C339 382 349 358 351 327 Z';
var TEELBAL_M = 'M363 410 C367 390 381 379 396 381 C412 383 421 399 419 418 C417 439 408 452 391 454 C373 456 360 438 363 410 Z';
var BIJBAL_M = 'M382 381 C391 373 408 374 418 385 C429 398 430 415 427 432 C425 444 421 452 411 453 C408 452 408 449 412 444 C418 435 422 417 419 405 C417 392 409 382 398 382 C392 381 388 384 384 386 Z';
function balzakDoorsnedeSvg() {
  return '<g class="vp-p-balzak"><path d="' + BALZAK_M + '" fill="#edc5a0"/>' +
    '<path d="M351 337 C347 368 339 382 338 412 C337 439 348 462 373 471 C395 480 421 475 435 459 C454 438 458 409 443 376 C435 361 433 349 435 339" fill="none" stroke="#925239" stroke-width="2.2" stroke-linecap="round"/>' +
    '<path d="M351 351 C347 368 341 394 341 415 C341 440 351 458 373 468 C394 477 420 471 433 456 C451 436 451 408 442 385 C447 417 440 443 423 457 C403 474 367 464 354 443 C344 426 344 386 351 351Z" fill="#be7855" opacity=".6"/>' +
    '<path d="M357 405 C359 383 374 369 395 368 C415 366 433 379 440 402 C448 427 437 450 414 462 C392 472 371 461 362 447 C355 437 353 421 357 405Z" fill="#f3c9a7" stroke="#9e684e" stroke-width="1.3"/>' +
    '<path d="M344 400 q4 -4 9 -3 M343 414 q4 -4 9 -3 M346 441 q3 -4 8 -4 M356 457 q3 -4 8 -4 M428 456 q6 -1 9 -5" fill="none" stroke="#965d44" stroke-width="1.1" stroke-linecap="round" opacity=".7"/></g>' +
    '<g class="vp-p-teelbal"><path d="' + TEELBAL_M + '" fill="#bcb6db" stroke="#655582" stroke-width="1.9"/>' +
    '<path d="M370 409 C372 393 383 384 394 386 C406 388 412 400 410 412 C410 427 405 438 393 441 C378 444 367 431 370 409Z" fill="#e1dcf0"/>' +
    '<path d="M366 421 C369 437 378 448 391 448 C401 448 410 440 415 428" stroke="#8774a4" stroke-width="2" fill="none" stroke-linecap="round"/></g>' +
    '<g class="vp-p-bijbal"><path d="' + BIJBAL_M + '" fill="#7570ba" stroke="#49417f" stroke-width="1.8"/>' +
    '<path d="M389 380 C403 376 414 383 421 396 C427 410 426 427 421 439" stroke="#b6a9dc" stroke-width="1.7" fill="none" stroke-linecap="round"/></g>';
}
function bekkenManSvg() {
  /* De buikwand loopt lang door en buigt pas bij het schaambeen naar binnen.
     De onderrug loopt via een lage, brede bilronding naar het bovenbeen. */
  var buikwand = 'M246 44 C242 80 243 117 248 145 C254 180 266 206 280 232 C294 258 297 277 293 294 C293 301 299 307 304 309';
  var lies = 'C316 311 325 309 330 314 C337 320 331 328 324 341';
  var voorkantBeen = 'C317 354 314 383 311 410 C308 437 311 492 312 529';
  var achterkant = 'M484 529 C483 505 484 477 483 452 C482 432 482 414 492 403 C513 382 539 369 548 342 C558 311 557 275 552 244 C543 199 535 169 534 131 C531 102 525 75 519 44';
  /* Wervels en heiligbeen schematisch in beeld, maar geen antwoordopties. */
  var wervels = [
    'M466 44 H490 Q498 60 510 75 L489 83 Q479 63 466 44Z',
    'M490 90 Q502 83 514 82 Q521 96 524 109 L505 116 Q500 102 490 90Z',
    'M506 124 L525 117 Q532 130 533 144 L518 150 Q514 135 506 124Z',
    'M519 158 L534 151 Q538 163 538 174 L526 181 Q524 170 519 158Z',
    'M527 188 L539 182 Q543 195 543 205 L532 210 Q531 198 527 188Z',
    'M533 217 L543 213 Q546 224 545 233 L535 237 Q535 226 533 217Z',
    'M536 244 L545 240 Q546 257 539 271 L533 275 Q536 262 536 244Z'
  ];
  return '<g aria-hidden="true"><path class="vp-bovenbeen" d="' + buikwand + ' ' + lies + ' ' + voorkantBeen + ' ' + achterkant.replace(/^M/, 'L') + ' Z" fill="#edc5a0"/>' +
    '<path d="M383 352 C441 377 516 343 549 289 C550 333 528 363 495 391 C476 408 474 426 474 452 C473 481 479 505 478 529 H458 C453 483 452 450 453 416 C451 398 437 387 413 378 C398 372 390 362 383 352Z" fill="#c9956d" opacity=".34"/>' +
    '<path d="M274 44 H502 C518 89 520 132 528 173 C538 219 549 263 534 302 C520 341 480 366 438 368 C408 369 383 358 355 337 C344 318 329 305 313 296 C307 283 308 263 299 246 C283 215 272 182 269 153 C265 112 267 74 274 44Z" fill="#f7dfb9"/>' +
    '<path d="M276 44 H467 C483 84 485 116 482 154 C480 176 468 193 442 203 C418 212 386 201 358 189 C328 178 297 156 287 124 C281 102 276 72 276 44Z" fill="#e7d8b7"/>' +
    '<path d="M256 44 H271 C267 82 268 118 277 150 C286 183 301 206 317 221 L305 232 C287 211 272 187 263 157 C251 120 249 83 256 44Z" fill="#d99476" opacity=".76"/>' +
    '<path d="' + buikwand + ' M324 341 ' + voorkantBeen + ' ' + achterkant + '" fill="none" stroke="#ad795b" stroke-width="1.8" stroke-linecap="round"/>' +
    '<path d="M457 44 H503 C519 78 532 108 539 153 C546 190 550 231 546 250 C544 267 540 277 528 282 C536 261 534 224 529 198 C519 153 505 107 487 76 C472 73 465 57 457 44Z" fill="#e8c99e"/>' +
    wervels.map(function (d) { return '<path d="' + d + '" fill="#fff1d2" stroke="#c3a17c" stroke-width="1.25" stroke-linejoin="round"/>'; }).join('') +
    '<path d="M486 104 C501 106 511 125 508 147 C506 162 498 169 502 184 C517 182 527 194 529 211 C534 245 519 274 498 295 C481 312 465 318 458 333 C453 341 449 342 445 339 C440 322 452 300 467 283 C480 267 484 247 483 231 C483 218 481 208 485 193 C487 176 475 159 469 145 C462 129 467 109 486 104Z" fill="#b38e76" stroke="#a2806a" stroke-width="1.4"/>' +
    '<path d="M474 120 C481 111 494 115 499 126 C504 138 498 148 490 150 C479 153 469 131 474 120Z M507 195 C528 198 524 232 520 252 C515 277 496 291 479 306 C467 316 460 325 453 331 C456 312 470 299 483 282 C497 264 499 244 497 224 C495 207 498 197 507 195Z" fill="#846857" opacity=".72"/></g>';
}
/* Compacte klier tussen blaas en endeldarm, boven de prostaat.
   Eén van beide zaadblaasjes is zichtbaar in deze zijdoorsnede. */
var ZAADBLAASJE_M = 'M455 230 C455 226 459 222 460 219 C457 217 461 211 464 209 C462 206 464 202 467 199 C465 194 469 191 472 189 C472 185 478 182 481 185 C486 185 487 190 485 194 C488 198 485 203 481 206 C482 210 478 214 474 216 C474 221 469 225 465 226 C463 230 459 232 455 230Z';
var ZAADBLAASJE_PUNT = [476, 202];
function zaadblaasjeSvg() {
  return '<g class="vp-p-zaadblaasje"><path d="' + ZAADBLAASJE_M + '" fill="#e0a07e" stroke="#955e43" stroke-width="1.7" stroke-linejoin="round"/>' +
    '<path d="M458 227 Q465 224 463 219 Q473 215 469 210 Q479 205 475 200 Q484 196 480 189" fill="none" stroke="#f8d7b6" stroke-width="2.2" stroke-linecap="round"/></g>';
}
function manSvg(opt) {
  opt = opt || {};
  var e = opt.e != null ? opt.e : (opt.erectie ? 1 : 0);
  var s = '';
  s += bekkenManSvg();
  /* Schaambeen, blaas en prostaat blijven op hun plaats ten opzichte van de bewegende penis. */
  s += '<g class="vp-p-schaambeen"><rect x="282" y="198" width="38" height="78" rx="18" transform="rotate(-24 301 237)" fill="#fff1cd" stroke="#b69770" stroke-width="2"/></g>';
  s += '<g class="vp-p-blaas"><ellipse cx="398" cy="164" rx="60" ry="52" fill="#dea748" stroke="#9c7027" stroke-width="2"/>' +
    '<path d="M344 161 C344 135 367 119 398 119 C429 119 449 134 452 159 C454 184 436 197 407 208 L400 215 L393 208 C366 204 344 190 344 161Z" fill="#f8d875"/></g>';
  s += zaadblaasjeSvg();
  s += '<g class="vp-p-prostaat"><path d="M370 246 C372 228 432 226 436 246 C440 268 420 280 402 280 C384 280 368 266 370 246 Z" fill="#bc8abc" stroke="#744875" stroke-width="2"/>' +
    '<path d="M377 244 C385 235 414 233 428 242 C424 247 414 245 404 251 C391 259 384 256 377 251Z" fill="#d5aed2"/></g>';
  s += balzakDoorsnedeSvg();
  /* Klier en zaadleider komen samen. Vanaf daar loopt het spuitkanaal door de prostaat. */
  s += '<path d="M457 230 C450 234 443 233 436 237 C428 243 422 245 418 248 ' + SPUITKANAAL + '" fill="none" stroke="#f3dcc3" stroke-width="5" stroke-linecap="round"/>' +
    '<path d="M457 230 C450 234 443 233 436 237 C428 243 422 245 418 248 ' + SPUITKANAAL + '" fill="none" stroke="#9a634f" stroke-width="2.5" stroke-linecap="round"/>';
  s += '<g class="vp-penis">' + penisSvg(e).svg + '</g>';
  /* Teken de zaadleider over de inwendige basis, zodat de route zichtbaar blijft. */
  s += '<g class="vp-p-zaadleider"><path d="' + ZAADLEIDER + '" stroke="#34508f" stroke-width="7" fill="none" stroke-linecap="round"/><path d="' + ZAADLEIDER + '" stroke="' + K.zaadleider + '" stroke-width="4" fill="none" stroke-linecap="round"/></g>';
  return s;
}
var MAN_DELEN = {
  teelbal: {naam: 'teelbal', tekst: 'Vanaf de puberteit maken de teelballen (zaadballen) elke dag miljoenen zaadcellen. Ze maken ook mannelijke geslachtshormonen, zoals testosteron.'},
  bijbal: {naam: 'bijbal', tekst: 'Ligt tegen de teelbal aan. Hier worden de zaadcellen tijdelijk bewaard tot een zaadlozing.'},
  balzak: {naam: 'balzak', tekst: 'Huidzak met de twee teelballen. De balzak hangt buiten het lichaam. Daar is het iets koeler, en dat is beter voor het maken van zaadcellen. In deze doorsnede zie je één teelbal. De andere ligt erachter.'},
  zaadleider: {naam: 'zaadleider', tekst: 'Een buis van de bijbal naar de plasbuis. Bij een zaadlozing gaan de zaadcellen hierdoor naar de plasbuis.'},
  zaadblaasje: {naam: 'zaadblaasje', tekst: 'Achter de blaas en boven de prostaat liggen twee zaadblaasjes. In dit zijaanzicht zie je er één. Ze maken vocht met suikers. Dat geeft de zaadcellen energie om te zwemmen.'},
  prostaat: {naam: 'prostaat', tekst: 'Een klier onder de blaas. Hij maakt vocht dat de zaadcellen in leven houdt. Zaadcellen met dit vocht heet sperma.'},
  plasbuis: {naam: 'plasbuis', tekst: 'Een buis van de blaas door de prostaat en de penis naar buiten. Door de plasbuis gaan urine én sperma, maar nooit tegelijk.'},
  penis: {naam: 'penis', tekst: 'Hiermee plas je. Meestal is de penis slap en hangt hij omlaag. Bij opwinding wordt hij groter en stijf. Bij geslachtsgemeenschap brengt de stijve penis het sperma in de vagina.'},
  zwellichaam: {naam: 'zwellichaam', tekst: 'Sponsachtig weefsel in de penis. Bij opwinding loopt het vol bloed. De penis wordt dan groter en stijf: een erectie.'},
  eikel: {naam: 'eikel', tekst: 'Het voorste, gevoeligste deel van de penis. Hier zit de plasbuisopening.'},
  voorhuid: {naam: 'voorhuid', tekst: 'Een plooi huid over de eikel. Hij beschermt de gevoelige eikel. Bij een erectie schuift hij terug.'},
  blaas: {naam: 'urineblaas', tekst: 'Hoort niet bij de voortplantingsorganen. Hier wordt urine bewaard. De plasbuis begint onder de blaas.'},
  schaambeen: {naam: 'schaambeen', tekst: 'Een deel van je bekken. Het hoort niet bij de voortplantingsorganen, maar helpt je om je te oriënteren in de tekening.'}
};
/* namen links: hoogte verschilt bij slap (0) en stijf (1) */
var MAN_LINKS = {zaadleider: [110, 110], schaambeen: [200, 170], zwellichaam: [290, 282], plasbuis: [334, 310], voorhuid: [400, 253], eikel: [446, 221]};
function manLbl(id, e, P) {
  var pp = penisPunten(P), D = MAN_DELEN[id];
  var vast = {zaadleider: [318, 170], schaambeen: [296, 236], blaas: [430, 128], zaadblaasje: ZAADBLAASJE_PUNT, prostaat: [430, 254], bijbal: [423, 401], teelbal: [394, 423], balzak: [432, 458]};
  var doel = pp[id] ? [pp[id].x, pp[id].y] : vast[id];
  if (MAN_LINKS[id]) return lbl(134, lerp(MAN_LINKS[id][0], MAN_LINKS[id][1], P.e), D.naam, 'end', doel[0], doel[1]);
  var rechts = {blaas: 78, zaadblaasje: 196, prostaat: 268, penis: 330, bijbal: 404, teelbal: 440, balzak: 472};
  return lbl(560, rechts[id], D.naam, 'start', doel[0], doel[1]);
}
var MAN_VOLGORDE = ['blaas', 'zaadleider', 'zaadblaasje', 'prostaat', 'schaambeen', 'plasbuis', 'zwellichaam', 'voorhuid', 'eikel', 'penis', 'bijbal', 'teelbal', 'balzak'];
function manLabels(e) {
  var P = penisVorm(e);
  return MAN_VOLGORDE.map(function (id) { return deel(id, MAN_DELEN[id].naam, manLbl(id, e, P)); }).join('');
}
function manHits(e) {
  var h = '', P = penisVorm(e), n = P.pts.length - 1, w = P.dik, pts = P.pts, t = pts[n];
  function v(id, inhoud) { h += '<g class="vp-hit" data-id="' + id + '">' + inhoud + '</g>'; }
  v('balzak', '<path d="' + BALZAK_M + '" class="vp-hitvlak"/>');
  v('penis', '<path d="' + lijnDoor(pts, 0, 0, n - 2) + '" stroke="#000" stroke-width="' + f1(w) + '" fill="none" opacity="0"/>');
  v('blaas', '<ellipse cx="398" cy="164" rx="60" ry="52" class="vp-hitvlak"/>');
  v('schaambeen', '<rect x="282" y="198" width="38" height="78" rx="18" transform="rotate(-24 301 237)" class="vp-hitvlak"/>');
  v('zaadblaasje', '<path d="' + ZAADBLAASJE_M + '" class="vp-hitvlak"/>');
  v('prostaat', '<ellipse cx="403" cy="254" rx="34" ry="26" class="vp-hitvlak"/>');
  v('teelbal', '<path d="' + TEELBAL_M + '" class="vp-hitvlak"/>');
  v('bijbal', '<path d="' + BIJBAL_M + '" class="vp-hitvlak"/>');
  var wortel = penisWortel(P);
  v('zwellichaam', '<path d="' + wortel.bol + '" class="vp-hitvlak"/><path d="' + wortel.rug + '" class="vp-hitvlak"/><path d="' + lijnDoor(pts, w * 0.16, 5, n - 3) + '" stroke="#000" stroke-width="' + f1(w * 0.42) + '" fill="none" opacity="0"/>');
  v('eikel', '<circle cx="' + f1(t.x) + '" cy="' + f1(t.y) + '" r="' + f1(P.eikel) + '" class="vp-hitvlak"/>');
  v('voorhuid', '<circle cx="' + f1(pts[n - 3].x) + '" cy="' + f1(pts[n - 3].y) + '" r="' + f1(w * 0.55) + '" class="vp-hitvlak"/>');
  v('plasbuis', '<path d="' + penisSvg(e).plasbuis + '" class="vp-hitlijn" style="stroke-width:9"/><path d="' + PLASBUIS_IN + '" class="vp-hitlijn"/>');
  v('zaadleider', '<path d="' + ZAADLEIDER + '" class="vp-hitlijn"/>');
  return h;
}
function zaadweg(e) { return ZAADWEG_IN + ' ' + penisSvg(e).plasbuis.replace(PLASBUIS_IN + ' ', '').replace(/^L/, 'L'); }
F.man = function (opt) {
  opt = opt || {};
  var e = opt.e != null ? opt.e : (opt.erectie ? 1 : 0);
  var s = svgOpen('0 0 760 535', 'Mannelijke voortplantingsorganen, van opzij gezien, in doorsnede. De voorkant van het lichaam is links. ' + (e > 0.5 ? 'De penis is stijf.' : 'De penis is slap en hangt omlaag.'), 'vp-plaat' + (opt.namen === false ? ' zonder-namen' : '') + (opt.klik ? ' klik' : ''));
  s += manSvg({e: e});
  s += '<path class="vp-route" d="' + zaadweg(1) + '" fill="none" stroke="none"/>';
  s += '<g class="vp-laag"></g>';
  if (opt.klik) s += manHits(e);
  s += '<g class="vp-namen">' + manLabels(e) + '</g>';
  s += T(40, 30, '← voorkant', 'start', 'k zacht');
  s += '</svg>';
  return {svg: s, start: function (root) { return koppelDelen(root, opt, MAN_DELEN); }};
};
/* penis en namen opnieuw tekenen (voor de animatie) */
function zetPenis(svg, e) {
  q(svg, '.vp-penis').innerHTML = penisSvg(e).svg;
  var P = penisVorm(e);
  ['penis', 'zwellichaam', 'plasbuis', 'eikel', 'voorhuid', 'zaadleider', 'schaambeen'].forEach(function (id) {
    var g = q(svg, '.vp-namen .vp-deel[data-id="' + id + '"]'); if (g) g.innerHTML = manLbl(id, e, P);
  });
}

/* ======================================================================
   3. Uitwendige geslachtsorganen: vulva (Cancer Research UK) en penis met balzak (eigen tekening)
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
/* vulva: tekening van Cancer Research UK (Wikimedia Commons, CC BY-SA 4.0), zonder de Engelse namen */
var VULVA_CRUK = '<path fill="#F9ECE6" d="M310.953,62.469c-1.662-1.107-3.5-2.584-4.977-3.877c-1.846-1.661-3.692-3.322-4.983-5.723 c-1.847-3.323-3.693-7.015-4.801-10.707c-1.662-5.539-1.291-10.893-0.369-16.615l-151.878-0.246 c0.923,5.723,1.292,11.076-0.369,16.615c-1.108,3.691-2.955,7.384-4.8,10.706c-1.293,2.4-3.139,4.063-4.985,5.723 c-1.477,1.293-3.076,2.523-4.738,3.631l-0.597,0.555c-3.272,1.456-6.492,3.124-9.618,4.86c-7.938,4.246-15.692,9.784-22.337,15.692 c-2.77,2.583-5.354,5.354-7.938,7.938c-1.662,1.661-3.508,3.507-4.8,5.352l51.444,112.303c11.526-7.597,20.202-14.109,26.863-19.788 l1.196-0.396c2.018-1.846,8.271-1.846,11.096-1.846c3.428,0,7.261-0.184,10.891-0.37c7.666-0.738,15.331-0.924,22.391-4.062 c3.631-1.662,7.866-5.168,9.481-8.677c1.614-4.062,2.888-8.307,2.687-12.368l0.143,0.246c-0.201,4.062,1.073,8.307,2.687,12.369 c1.614,3.508,5.85,7.015,9.48,8.675c7.062,3.14,14.726,3.323,22.393,4.062c3.631,0.185,7.465,0.369,10.893,0.369 c2.822,0,9.078,0,11.095,1.847l0.771,0.034c6.717,5.762,15.517,12.39,27.288,20.15l51.443-112.301 c-1.293-1.847-3.14-3.693-4.801-5.354c-2.584-2.584-5.169-5.354-7.938-7.938c-6.646-5.908-14.396-11.445-22.337-15.692 c-3.012-1.674-6.114-3.285-9.265-4.702L310.953,62.469z"/> <g> <g> <path fill="#E5AB97" d="M208.094,75.381c1.313,6.563-3.983,11.569-6.029,17.354c-1.262,3.569-1.768,7.424-2.927,11.04 c-1.136,3.543-1.931,6.874-1.887,10.616c0.038,3.255,0.935,6.298,1.922,9.37c1.073,3.338,1.253,6.902,2.697,10.123 c2.32,5.176,6.903,9.126,11.829,11.802c0.405,0.22,0.897-0.351,0.511-0.663c-2.212-1.783-4.66-3.219-6.797-5.111 c-2.419-2.141-4.126-4.802-5.233-7.821c-1.198-3.266-1.594-6.806-2.699-10.127c-1.203-3.617-1.69-7.267-1.399-11.07 c0.296-3.867,1.907-7.507,2.853-11.237c0.861-3.395,1.336-6.746,2.915-9.911c2.337-4.686,5.598-8.893,4.436-14.415 C208.257,75.206,208.07,75.259,208.094,75.381L208.094,75.381z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M219.203,82.74c-0.084,1.16-1.344,2.861-1.741,3.992c-0.669,1.903-0.799,3.837-1.874,5.59 c-1.299,2.118-3.134,3.646-3.203,6.293c-0.007,0.261,0.41,0.325,0.46,0.063c0.576-2.994,2.807-4.553,3.867-7.241 c0.685-1.737,0.928-3.627,1.537-5.399c0.472-1.372,1.351-1.867,1.445-3.299C219.716,82.423,219.226,82.426,219.203,82.74 L219.203,82.74z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M219.163,91.314c-2.291,2.4-4.716,4.665-6.288,7.627c-0.494,0.931-1.291,2.149-1.278,3.257 c0.014,1.192-0.726,1.664-1.031,2.709c-0.3,1.028-0.287,1.785,0.023,2.822c0.48,1.606-1.219,4.155-1.404,5.813 c-0.38,3.398,0.544,6.48,2.272,9.396c0.183,0.309,0.641,0.037,0.479-0.28c-1.817-3.543-2.851-6.748-1.945-10.739 c0.292-1.284,1.01-2.329,1.24-3.629c0.037-0.207-0.077-0.609-0.094-0.711c-0.243-1.451,0.008-2.929,1.131-3.963 c0.072-0.066,0.102-0.183,0.073-0.276c-0.625-2.024,1.099-4.409,2.128-6.054c1.332-2.129,3.223-3.916,4.899-5.768 C219.492,91.381,219.292,91.178,219.163,91.314L219.163,91.314z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M209.933,120.32c-1.191,2.879-0.413,5.771,1.132,8.355c2.034,3.402,4.782,6.113,6.464,9.783 c0.142,0.31,0.665,0.088,0.55-0.232c-0.938-2.595-2.469-4.814-4.171-6.965c-2.518-3.182-5.17-6.511-3.403-10.783 C210.651,120.125,210.077,119.972,209.933,120.32L209.933,120.32z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M217.604,96.904c-0.676,3.281-2.671,6.024-3.834,9.133c-1.181,3.155-1.237,6.72-0.809,10.021 c0.849,6.538,4.885,12.082,5.448,18.741c0.032,0.382,0.588,0.392,0.602,0c0.207-6.154-3.736-11.542-5.26-17.316 c-0.978-3.708-0.743-7.71,0.418-11.335c1.023-3.194,3.129-5.814,3.803-9.142C218.022,96.765,217.654,96.662,217.604,96.904 L217.604,96.904z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M231.609,75.33c-1.095,5.201,1.733,9.411,4.109,13.792c1.669,3.079,2.232,6.302,3.029,9.67 c0.832,3.517,2.195,6.891,2.848,10.445c0.73,3.977,0.245,8.095-0.927,11.928c-1.019,3.334-1.726,6.682-2.647,10.033 c-1.861,6.767-7.274,9.74-12.341,13.824c-0.387,0.311,0.105,0.882,0.511,0.663c4.694-2.549,9.133-6.293,11.529-11.128 c1.567-3.163,1.775-6.676,2.755-10.018c0.999-3.412,2.006-6.567,2.165-10.148c0.148-3.334-0.546-6.62-1.596-9.764 c-1.231-3.687-2.108-7.467-3.022-11.243c-1.533-6.334-7.632-10.963-6.226-18.002C231.822,75.259,231.635,75.206,231.609,75.33 L231.609,75.33z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M220.196,82.74c0.057,0.857,0.208,1.289,0.737,1.977c1.292,1.679,1.463,4.144,2.01,6.121 c0.815,2.948,3.499,4.689,4.104,7.841c0.05,0.262,0.467,0.198,0.46-0.063c-0.066-2.573-1.814-4.287-3.203-6.293 c-0.981-1.417-1.193-3.134-1.624-4.761c-0.391-1.476-1.885-3.344-1.992-4.822C220.665,82.426,220.175,82.423,220.196,82.74 L220.196,82.74z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M220.524,91.518c1.506,1.665,3.056,3.273,4.413,5.067c1.233,1.63,3.265,4.649,2.616,6.755 c-0.028,0.093,0.001,0.209,0.073,0.276c1.509,1.391,1.024,2.946,1.024,4.599c0,1.206,0.922,2.616,1.251,3.704 c1.151,3.814-0.222,7.379-1.944,10.739c-0.163,0.317,0.295,0.589,0.479,0.28c1.575-2.658,2.498-5.474,2.362-8.582 c-0.073-1.687-0.66-3.285-1.307-4.821c-0.613-1.46,0.286-3.08-0.165-4.628c-0.231-0.792-1.049-1.185-1.038-2.077 c0.014-1.243-0.418-2.25-0.976-3.345c-1.63-3.2-4.133-5.603-6.584-8.172C220.599,91.178,220.4,91.381,220.524,91.518 L220.524,91.518z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M229.387,120.479c1.76,4.25-0.864,7.627-3.403,10.783c-1.715,2.132-3.236,4.378-4.169,6.965 c-0.115,0.32,0.408,0.542,0.55,0.232c1.551-3.388,3.784-6.236,6.021-9.187c1.938-2.556,2.832-5.915,1.574-8.951 C229.814,119.972,229.24,120.125,229.387,120.479L229.387,120.479z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M221.919,97.006c0.612,3.031,2.354,5.48,3.492,8.311c1.556,3.868,1.647,8.136,0.728,12.166 c-1.342,5.888-5.469,11.076-5.259,17.316c0.013,0.392,0.569,0.382,0.602,0c0.563-6.659,4.598-12.203,5.448-18.741 c0.442-3.404,0.243-6.75-0.809-10.021c-1.022-3.182-3.151-5.816-3.833-9.133C222.239,96.662,221.871,96.765,221.919,97.006 L221.919,97.006z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M219.38,98.917c-1.111,0.87-1.646,2.118-1.257,3.503c0.303,1.081,1.228,1.882,2.33,2.021 c1.491,0.188,2.374-1.1,2.669-2.368c0.145-0.62,0.19-1.333-0.229-1.859c-0.595-0.748-1.538-1.057-2.135-1.8 c-0.086-0.107-0.237-0.092-0.347-0.045c-0.126,0.056-0.253,0.11-0.38,0.165c-0.357,0.154-0.042,0.734,0.312,0.533 c0.12-0.068,0.239-0.136,0.358-0.204c-0.116-0.015-0.231-0.03-0.347-0.045c0.771,0.772,2.338,1.217,2.435,2.436 c0.108,1.368-0.736,2.705-2.147,2.839c-1.058,0.102-1.879-0.866-2.199-1.762c-0.443-1.24,0.132-2.468,1.075-3.277 C219.615,98.972,219.477,98.841,219.38,98.917L219.38,98.917z"/> </g> </g> <g> <path fill="#E8B29E" d="M219.819,100.647c-0.923,2.214,2.031,2.03,1.107,0.185c-0.184,0-0.37-0.185-0.554-0.369 c-0.369-0.185-0.186,0.185-0.369,0.369"/> <g> <path fill="#B1877B" d="M219.612,100.59c-0.226,0.542-0.349,1.238,0.13,1.685c0.327,0.305,0.866,0.317,1.219,0.057 c0.458-0.337,0.467-0.947,0.26-1.432c-0.052-0.122-0.086-0.266-0.229-0.306c-0.3-0.083-0.406-0.443-0.733-0.456 c-0.381-0.015-0.416,0.335-0.496,0.626c-0.055,0.197,0.183,0.415,0.367,0.282c0.148-0.106,0.214-0.204,0.248-0.387 c0.004-0.025,0.009-0.051,0.014-0.077c-0.123,0.149-0.098,0.255,0.075,0.316c0.067,0.052,0.277,0.105,0.31,0.188 c0.106,0.268,0.147,0.64-0.122,0.827c-0.184,0.128-0.438,0.122-0.608-0.024c-0.33-0.284-0.143-0.854-0.02-1.187 C220.124,100.44,219.715,100.341,219.612,100.59L219.612,100.59z"/> </g> </g> <g> <radialGradient id="vpVulvaGrad" cx="220.3579" cy="126.2524" r="5.1506" gradientUnits="userSpaceOnUse"> <stop offset="0" style="stop-color:#FFFFFF"/> <stop offset="0.3202" style="stop-color:#F7E4D1"/> <stop offset="1" style="stop-color:#E3B6AD"/> </radialGradient> <path fill="url(#vpVulvaGrad)" d="M219.449,109.692c-1.477-0.739-2.584,1.477-2.584,2.77c0,0.922,0.369,1.107,0.185,2.031 c-0.185,0.553-0.554,1.107-0.738,1.661c-0.554,1.293-0.369,2.4-0.738,3.877c-0.554,1.846,0,2.769,0.554,4.431 c0.369,1.477,0.553,2.4,2.03,3.323c1.108,0.738,2.954,0.923,4.062,0c0.923-0.738,1.108-2.031,1.662-2.954 c0.737-1.477,0.553-2.215,0.367-3.876c-0.184-1.293,0.556-2.954,0-4.431c-0.184-0.739-0.737-1.108-0.921-1.847 c0-0.554,0.184-1.107,0.184-1.846c0-0.923-0.923-2.401-1.661-2.954c-0.554-0.554-1.293-0.554-2.215-0.554"/> <g> <path fill="#E5AB97" d="M219.506,109.485c-1.434-0.416-2.176,0.591-2.693,1.826c-0.531,1.267,0.228,2.554-0.345,3.887 c-0.458,1.066-0.753,2.046-0.888,3.201c-0.146,1.25-0.723,2.696-0.381,3.979c0.336,1.263,0.721,2.559,1.174,3.786 c0.621,1.682,2.477,2.458,4.131,2.509c2.215,0.068,2.811-2.131,3.6-3.713c1.031-2.069,0.452-4.673,0.656-6.919 c0.096-1.056-0.309-2.024-0.846-2.901c-0.438-0.715,0-2.543-0.306-3.462c-0.652-1.954-2.095-2.65-3.973-2.823 c-0.6-0.055-0.609,0.978,0,0.938c2.475-0.163,3.706,2.05,3.393,4.229c-0.125,0.869,0.143,1.288,0.647,2.031 c1.002,1.475,0.166,3.977,0.378,5.664c0.224,1.778-0.544,3.263-1.23,4.847c-1.551,3.579-5.637,0.762-6.304-1.567 c-0.603-2.102-0.985-3.508-0.54-5.745c0.144-0.72,0.188-1.569,0.315-2.274c0.22-1.217,0.721-1.387,1.003-2.416 c0.3-1.089-1.117-5.487,2.094-4.662C219.66,109.969,219.771,109.563,219.506,109.485L219.506,109.485z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M184.063,70.1c4.986-3.15,11-4.415,16.641-5.916c6.373-1.697,12.944-1.798,19.488-1.489 c12.43,0.587,24.799,3.867,36.296,8.479c0.279,0.112,0.439-0.325,0.198-0.471c-5.363-3.25-12.071-4.404-18.08-5.887 c-6.014-1.484-12.22-2.425-18.414-2.784c-6.31-0.366-12.618-0.108-18.783,1.344c-3.091,0.729-6.156,1.749-9.201,2.654 c-2.961,0.88-5.78,2.005-8.259,3.876C183.835,69.99,183.936,70.18,184.063,70.1L184.063,70.1z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M176.527,77.295c5.298,5.581,8.021,13.348,10.504,20.497c2.659,7.651,4.723,14.952,5.005,23.107 c0.282,8.167-0.816,16.343-2.512,24.315c-1.5,7.05-3.225,13.925-7.051,20.112c-9.504,15.366-24.327,26.759-38.928,36.962 c-2.833,1.98-5.683,3.938-8.544,5.876c-0.434,0.294-0.034,0.997,0.414,0.708c16.511-10.638,33.647-22.86,45.126-39.113 c2.191-3.102,4.197-6.353,5.715-9.838c2.951-6.777,4.268-14.618,5.409-21.881c1.186-7.546,1.483-15.171,0.753-22.775 c-0.701-7.3-3.475-14.356-6.159-21.121c-2.405-6.061-4.917-12.305-9.544-17.037C176.595,76.984,176.409,77.171,176.527,77.295 L176.527,77.295z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M83.834,96.257c2.174-2.9,4.897-5.34,7.444-7.903c2.621-2.637,5.266-5.204,8.126-7.582 c5.611-4.665,11.656-8.81,18.018-12.383c6.046-3.396,12.514-7.04,19.312-8.635c4.802-1.127,9.866-1.335,14.78-1.53 c0.523-0.021,0.525-0.797,0-0.813c-4.978-0.141-10.138,0.48-14.982,1.608c-6.86,1.598-13.349,5.407-19.448,8.789 c-6.427,3.564-12.428,7.873-18.057,12.586c-2.848,2.385-5.426,5.037-7.997,7.711c-2.517,2.618-5.205,5.116-7.337,8.068 C83.63,96.261,83.772,96.34,83.834,96.257L83.834,96.257z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M143.791,25.185c0.569,3.688,0.921,7.346,0.636,11.075c-0.305,3.985-1.725,7.682-3.395,11.271 c-1.404,3.018-2.946,5.994-5.27,8.406c-2.082,2.161-4.542,3.855-6.891,5.698c-0.235,0.185,0.066,0.549,0.312,0.405 c6.092-3.561,9.808-8.787,12.684-15.075c3.253-7.112,3.436-14.248,2.231-21.864C144.067,24.896,143.759,24.983,143.791,25.185 L143.791,25.185z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M163.397,188.465c2.056-1.608,5.222-1.6,7.705-1.698c2.568-0.101,5.144-0.003,7.713-0.046 c6.729-0.112,13.581-0.543,20.219-1.68c6.045-1.036,11.52-3.302,15.836-7.735c3.84-3.945,5.686-10.901,5.341-16.292 c-0.033-0.509-0.789-0.518-0.797,0c-0.112,7.094-2.301,13.886-8.05,18.317c-5.292,4.079-12.328,5.032-18.771,5.723 c-6.199,0.665-12.443,1.144-18.679,1.188c-3.333,0.024-8.008-0.245-10.777,1.963C162.952,188.354,163.213,188.608,163.397,188.465 L163.397,188.465z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M219.928,150.649c-1.101-0.266-1.543,0.286-1.216,1.34c0.103,0.33,0.233,0.648,0.325,0.982 c0.12,0.431-0.68,0.662-0.954,0.79c-0.614,0.289-0.758,0.912-0.742,1.528c0.004,0.18,0.131,0.404,0.328,0.432 c0.876,0.124,1.522-0.169,2.101-0.847c-0.214,0-0.429,0-0.644,0c0.194,0.154,0.331,0.214,0.571,0.301 c-0.106-0.187-0.212-0.374-0.318-0.561c-0.12,0.821-1.371,4.596,0.438,4.549c0.958-0.025,1.587-0.737,1.464-1.673 c-0.072-0.545-0.31-1.054-0.51-1.561c-0.088-0.223-0.157-0.447-0.21-0.681c0.026,0.114,0.795,0.297,1.01,0.385 c0.192,0.079,0.376-0.085,0.439-0.25c0.032-0.068,0.065-0.137,0.097-0.206c0.096-0.116,0.161-0.305,0.057-0.442 c-0.673-0.885-1.35-1.313-2.462-0.978c0.186,0.141,0.371,0.283,0.556,0.424c0.075-0.655,0.944-1.083,1.354-1.53 c0.208-0.228,0.152-0.683-0.197-0.747c-0.722-0.132-1.238-0.046-1.825,0.407c0.184,0.238,0.367,0.476,0.551,0.714 c0.45-0.51,0.752-0.998,0.858-1.676c0.038-0.244-0.058-0.498-0.321-0.565c-0.529-0.135-1.076-0.299-1.385,0.244 c-0.189,0.333,0.199,0.761,0.54,0.54c0.2,0.034,0.4,0.068,0.601,0.102c-0.107-0.188-0.214-0.376-0.321-0.565 c-0.018,0.496-0.223,0.922-0.616,1.276c-0.394,0.452,0.188,0.999,0.644,0.644c0.345-0.086,0.691-0.173,1.037-0.26 c-0.066-0.249-0.131-0.498-0.197-0.747c-0.724,0.813-1.474,0.983-1.601,2.162c-0.03,0.283,0.304,0.501,0.556,0.424 c0.642-0.198,1.624-0.107,1.386,0.588c0.146-0.083,0.293-0.167,0.439-0.25c-0.508-0.195-1.517-0.738-1.958-0.119 c-0.377,0.529,0.013,1.242,0.222,1.757c0.159,0.393,0.403,0.886,0.344,1.322c-0.063,0.462-0.535,0.262-0.565-0.045 c-0.021-0.216,0-0.439,0.014-0.655c0.052-0.804,0.329-1.559,0.44-2.349c0.037-0.261-0.061-0.468-0.318-0.561 c-0.057-0.022-0.113-0.044-0.169-0.066c-0.182-0.143-0.47-0.205-0.644,0c-0.305,0.487-0.751,0.69-1.338,0.612 c0.149,0.149,0.298,0.298,0.447,0.447c-0.044-1.18,1.378-0.79,1.632-1.73c0.078-0.289,0.054-0.525-0.001-0.816 c-0.041-0.215-0.663-1.417-0.157-1.303C220.224,151.556,220.443,150.773,219.928,150.649L219.928,150.649z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M263.054,77.354c-4.669,4.771-7.024,10.98-9.545,17.037c-2.806,6.742-5.308,13.842-6.156,21.121 c-0.884,7.569-0.364,15.262,0.751,22.775c1.077,7.25,2.47,15.13,5.409,21.882c6.56,15.068,20.183,26.667,32.905,36.395 c5.801,4.435,11.8,8.601,17.937,12.555c0.448,0.289,0.848-0.414,0.414-0.708c-16.563-11.221-34.129-23.136-45.588-39.93 c-7.323-10.734-9.889-24.119-11.104-36.885c-0.761-8.002-0.524-16.191,1.524-23.989c1.941-7.39,4.801-14.846,8.051-21.754 c1.436-3.05,3.265-5.863,5.589-8.311C263.359,77.417,263.174,77.231,263.054,77.354L263.054,77.354z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M356.076,96.42c-1.955-2.705-4.384-5.002-6.693-7.398c-2.795-2.898-5.579-5.764-8.643-8.382 c-5.583-4.771-11.668-8.97-18.056-12.586c-6.109-3.458-12.598-7.048-19.448-8.788c-4.786-1.215-10.048-1.749-14.981-1.609 c-0.524,0.015-0.522,0.792,0,0.813c4.941,0.196,9.934,0.493,14.779,1.531c6.805,1.457,13.272,5.313,19.311,8.634 c6.39,3.515,12.393,7.754,18.018,12.383c2.631,2.165,5.065,4.508,7.469,6.919c2.765,2.772,5.748,5.424,8.103,8.565 C355.996,96.586,356.139,96.507,356.076,96.42L356.076,96.42z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M295.67,25.345c-1.217,7.7-0.923,14.656,2.231,21.865c2.786,6.368,6.838,11.747,12.922,15.323 c0.246,0.145,0.547-0.22,0.313-0.405c-2.242-1.772-4.507-3.463-6.595-5.421c-2.442-2.29-3.926-5.153-5.407-8.108 c-3.796-7.57-4.435-14.883-3.155-23.169C296.01,25.229,295.702,25.141,295.67,25.345L295.67,25.345z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M276.633,188.45c-2.662-2.121-7.075-1.909-10.283-1.957c-6.11-0.09-12.182-0.517-18.262-1.102 c-6.585-0.634-13.422-1.584-19.032-5.346c-6.261-4.199-8.586-11.527-8.701-18.787c-0.008-0.518-0.764-0.509-0.797,0 c-0.336,5.268,1.448,11.616,4.816,15.708c3.877,4.712,9.667,6.945,15.469,8.151c6.577,1.366,13.5,1.61,20.194,1.823 c2.67,0.085,5.341,0.01,8.011,0.055c2.645,0.045,6.136,0.003,8.325,1.714C276.557,188.854,276.818,188.598,276.633,188.45 L276.633,188.45z"/> </g> </g> <g> <path fill="#F9ECE6" d="M218.65,90.985c0.369,1.662-1.108,3.508,1.106,3.877c0.739,0.184,1.479-0.185,1.846-0.923 c0.554-1.108-0.367-1.662-0.553-2.77"/> <g> <path fill="#E5AB97" d="M218.455,91.04c0.16,0.952-0.254,1.859-0.181,2.805c0.061,0.779,0.73,1.119,1.413,1.272 c0.923,0.208,1.698-0.238,2.153-1.038c0.579-1.018-0.241-2.022-0.542-2.977c-0.083-0.265-0.544-0.231-0.506,0.068 c0.085,0.673,0.475,1.181,0.674,1.817c0.432,1.382-1.374,1.902-2.322,1.416c-0.6-0.308-0.378-1.233-0.306-1.753 c0.081-0.58,0.124-1.142,0.009-1.719C218.795,90.672,218.412,90.785,218.455,91.04L218.455,91.04z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M216.552,123.461c1.522,3.102,5.731,2.299,7.687,0.01c0.207-0.241-0.107-0.556-0.348-0.348 c-2.033,1.756-5.393,3.082-7.19,0.25C216.64,123.28,216.503,123.362,216.552,123.461L216.552,123.461z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M217.672,121.676c1.732,1.304,5.687,2.414,6.546-0.462c0.094-0.314-0.357-0.494-0.521-0.22 c-1.258,2.102-4.107,1.618-5.958,0.567C217.663,121.519,217.605,121.626,217.672,121.676L217.672,121.676z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M217.522,119.163c1.877,2,5.649,1.622,6.731-1.091c0.074-0.185-0.2-0.326-0.327-0.19 c-0.761,0.818-1.396,1.518-2.474,1.931c-1.333,0.51-2.762,0.143-3.804-0.776C217.563,118.96,217.442,119.078,217.522,119.163 L217.522,119.163z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M218.202,116.564c1.563,1.426,4.565,0.929,5.334-1.131c0.068-0.181-0.211-0.35-0.333-0.193 c-1.029,1.323-3.148,2.135-4.554,0.877C218.346,115.846,217.899,116.289,218.202,116.564L218.202,116.564z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M218.959,113.768c1.393,1.098,3.312,0.476,4.367-0.804c0.117-0.142-0.065-0.333-0.204-0.204 c-1.086,1.009-2.667,1.794-4.049,0.861C218.985,113.561,218.875,113.702,218.959,113.768L218.959,113.768z"/> </g> </g> <g> <g> <path fill="#E5AB97" d="M219.658,111.931c0.787,0.5,1.669,0.249,2.466-0.097c0.213-0.092,0.058-0.417-0.153-0.364 c-0.713,0.179-1.428,0.545-2.139,0.164C219.636,111.529,219.471,111.812,219.658,111.931L219.658,111.931z"/> </g> </g> <g> <g> <path fill="#FFFFFF" d="M220.375,93.068c-0.035,0.327-0.186,0.489-0.505,0.51c-0.228,0.016-0.477-0.268-0.626-0.409 c-0.232-0.218-0.579,0-0.516,0.3c0.137,0.655,0.697,0.952,1.334,0.857c0.548-0.082,0.813-0.79,0.812-1.259 C220.874,92.739,220.408,92.754,220.375,93.068L220.375,93.068z"/> </g> </g> <g> <g> <path fill="#FFFFFF" d="M219.107,101.611c0.049-0.361,0.2-0.653,0.331-0.988c0.115-0.295,0.373-0.305,0.678-0.333 c0.277-0.026,0.536,0.017,0.799,0.102c0.25,0.081,0.383,0.297,0.609,0.411c0.267,0.134,0.694-0.023,0.658-0.378 c-0.093-0.933-1.291-1.198-2.066-1.138c-0.414,0.032-0.833,0.175-1.156,0.439c-0.449,0.368-0.368,1.299-0.344,1.819 C218.628,101.813,219.067,101.902,219.107,101.611L219.107,101.611z"/> </g> </g> <path fill="none" stroke="#1D1D1B" stroke-width="0.5" d="M323.154,137.694"/>';
/* plaats in de tekening: uitsnede 185..255 × 70..165 van het origineel, vergroot 3,3 keer */
function vu(u, v) { return [106.5 + (u - 185) * 3.3, 58 + (v - 70) * 3.3]; }
var UIT_V = {clitoris: vu(220, 92.4), plasopening_v: vu(220, 101.4), vaginaopening: vu(220, 117.5), binnenschaamlippen: vu(211.2, 116), schaamlippen: vu(200.5, 112), anus: vu(220, 153.6)};
/* penis en balzak van voren: dezelfde tekening als bij Penis wassen, met en zonder voorhuid */
var UIT_P = {met: 610, zonder: 930, y: 64, k: 0.86};
function pm(c, x, y) { return [c + x * UIT_P.k, UIT_P.y + y * UIT_P.k]; }
var uitNr = 0;
F.uitwendig = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 1090 440', 'Uitwendige geslachtsorganen. Links de vulva van onderen gezien. Rechts de penis en de balzak van voren gezien: met voorhuid en zonder voorhuid.', 'vp-plaat' + (opt.namen === false ? ' zonder-namen' : '') + (opt.klik ? ' klik' : ''));
  var cx = 222, mx = 770, V = UIT_V, uid = 'vp-uit-' + (++uitNr), g = function (n) { return 'url(#' + uid + '-' + n + ')'; }, M = UIT_P.met, Z = UIT_P.zonder;
  s += '<svg x="106.5" y="58" width="231" height="313.5" viewBox="185 70 70 95" overflow="hidden">' + VULVA_CRUK + '</svg>';
  s += T(cx, 26, 'vulva (van onderen gezien)', 'middle', 'vet');
  s += penisVoorDefs(uid);
  s += '<g transform="translate(' + M + ' ' + UIT_P.y + ') scale(' + UIT_P.k + ')">' + penisVoorPaneel(g, 0, true, false, 0) + '</g>';
  s += '<g transform="translate(' + Z + ' ' + UIT_P.y + ') scale(' + UIT_P.k + ')">' + penisVoorPaneel(g, 0, false, false, 0) + '</g>';
  s += T(mx, 26, 'penis en balzak (van voren)', 'middle', 'vet');
  if (opt.klik) {
    s += '<g class="vp-hit" data-id="schaamlippen"><ellipse cx="' + f1(V.schaamlippen[0]) + '" cy="' + f1(V.schaamlippen[1]) + '" rx="16" ry="40" class="vp-hitvlak"/><ellipse cx="' + f1(2 * cx - V.schaamlippen[0]) + '" cy="' + f1(V.schaamlippen[1]) + '" rx="16" ry="40" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="binnenschaamlippen"><ellipse cx="' + f1(V.binnenschaamlippen[0]) + '" cy="' + f1(V.binnenschaamlippen[1]) + '" rx="10" ry="34" class="vp-hitvlak"/><ellipse cx="' + f1(2 * cx - V.binnenschaamlippen[0]) + '" cy="' + f1(V.binnenschaamlippen[1]) + '" rx="10" ry="34" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="vaginaopening"><ellipse cx="' + cx + '" cy="' + f1(V.vaginaopening[1]) + '" rx="12" ry="24" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="plasopening_v"><circle cx="' + cx + '" cy="' + f1(V.plasopening_v[1]) + '" r="10" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="clitoris"><circle cx="' + cx + '" cy="' + f1(V.clitoris[1]) + '" r="11" class="vp-hitvlak"/></g>';
    s += '<g class="vp-hit" data-id="anus"><circle cx="' + cx + '" cy="' + f1(V.anus[1]) + '" r="16" class="vp-hitvlak"/></g>';
    var hm = '<g transform="translate(' + M + ' ' + UIT_P.y + ') scale(' + UIT_P.k + ')">', hz = '<g transform="translate(' + Z + ' ' + UIT_P.y + ') scale(' + UIT_P.k + ')">';
    s += hm + '<g class="vp-hit" data-id="balzak_u"><ellipse cx="-56" cy="196" rx="26" ry="46" class="vp-hitvlak"/><ellipse cx="56" cy="196" rx="26" ry="46" class="vp-hitvlak"/></g>' +
      '<g class="vp-hit" data-id="penis_u"><rect x="-36" y="42" width="72" height="108" class="vp-hitvlak"/></g>' +
      '<g class="vp-hit" data-id="voorhuid_u"><rect x="-40" y="150" width="80" height="76" class="vp-hitvlak"/></g></g>';
    s += hz + '<g class="vp-hit" data-id="eikel_u"><ellipse cx="0" cy="186" rx="40" ry="36" class="vp-hitvlak"/></g>' +
      '<g class="vp-hit" data-id="plasopening_m"><circle cx="3" cy="221" r="9" class="vp-hitvlak"/></g></g>';
  }
  s += '<g class="vp-namen">' +
    deel('clitoris', 'eikel van de clitoris', lbl(cx - 122, 150, 'eikel van de', 'end', V.clitoris[0], V.clitoris[1]) + '<text class="halo" x="' + (cx - 122) + '" y="168" text-anchor="end">clitoris</text>') +
    deel('plasopening_v', 'plasbuisopening', lbl(cx + 124, 172, 'plasbuisopening', 'start', V.plasopening_v[0] + 2, V.plasopening_v[1])) +
    deel('binnenschaamlippen', 'binnenste schaamlippen', lbl(cx - 122, 222, 'binnenste', 'end', V.binnenschaamlippen[0], V.binnenschaamlippen[1] - 8) + '<text class="halo" x="' + (cx - 122) + '" y="240" text-anchor="end">schaamlip</text>') +
    deel('vaginaopening', 'vaginaopening', lbl(cx + 124, 262, 'vaginaopening', 'start', V.vaginaopening[0] + 4, V.vaginaopening[1])) +
    deel('schaamlippen', 'buitenste schaamlippen', lbl(cx - 122, 300, 'buitenste', 'end', V.schaamlippen[0], V.schaamlippen[1] + 20) + '<text class="halo" x="' + (cx - 122) + '" y="318" text-anchor="end">schaamlip</text>') +
    deel('anus', 'anus', lbl(cx + 124, 376, 'anus', 'start', V.anus[0] + 4, V.anus[1])) +
    deel('penis_u', 'penis', lbl(pm(M, 70, 60)[0], pm(M, 70, 60)[1], 'penis', 'start', pm(M, 30, 92)[0], pm(M, 30, 92)[1])) +
    deel('voorhuid_u', 'voorhuid', lbl(pm(M, 78, 162)[0], pm(M, 78, 162)[1], 'voorhuid', 'start', pm(M, 25, 178)[0], pm(M, 25, 178)[1])) +
    deel('balzak_u', 'balzak met teelballen', lbl(pm(M, 78, 236)[0], pm(M, 78, 236)[1], 'balzak', 'start', pm(M, 58, 206)[0], pm(M, 58, 206)[1])) +
    deel('eikel_u', 'eikel', lbl(pm(Z, 80, 168)[0], pm(Z, 80, 168)[1], 'eikel', 'start', pm(Z, 24, 182)[0], pm(Z, 24, 182)[1])) +
    deel('plasopening_m', 'plasbuisopening', lbl(pm(Z, 72, 226)[0], pm(Z, 72, 226)[1], 'plasbuis-', 'start', pm(Z, 4, 222)[0], pm(Z, 4, 222)[1]) + '<text class="halo" x="' + f1(pm(Z, 72, 226)[0]) + '" y="' + f1(pm(Z, 72, 226)[1] + 18) + '">opening</text>') +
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
      [0, 'Bij opwinding stroomt er extra bloed naar de zwellichamen van de penis.', ['zwellichaam']],
      [0.11, 'De zwellichamen lopen vol bloed. De penis wordt groter en stijf en komt omhoog: een erectie.', ['zwellichaam', 'penis']],
      [0.25, 'In de teelbal ontstaan zaadcellen.', ['teelbal']],
      [0.31, 'In de bijbal worden de zaadcellen bewaard.', ['bijbal']],
      [0.38, 'Bij een zaadlozing gaan ze door de zaadleider omhoog.', ['zaadleider']],
      [0.7, 'Het zaadblaasje voegt vocht toe met suikers.', ['zaadblaasje']],
      [0.78, 'De prostaat voegt vocht toe. Zaadcellen met vocht heet nu sperma.', ['prostaat']],
      [0.83, 'Het sperma gaat door de plasbuis in de stijve penis naar buiten.', ['plasbuis', 'penis']]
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
    var duur = opt.wie === 'vrouw' ? 14 : 20, vorige = -1, ePen = -1;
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
      /* eerst de erectie, dan de zaadcellen */
      var e = zacht(fase(t, 0.6, 4.6));
      if (Math.abs(e - ePen) > 0.004) { ePen = e; zetPenis(svg, e); }
      var pz = fase(t, 5, duur);
      cellen.forEach(function (c, k) {
        c.setAttribute('opacity', t < 5 ? 0 : 1);
        var pp = klem(pz * 1.1 - k * 0.012, 0, 1), d = L * pp, a = route.getPointAtLength(d), b = route.getPointAtLength(Math.min(L, d + 2));
        var hoek = Math.atan2(b.y - a.y, b.x - a.x) * 180 / Math.PI;
        var golf = Math.sin(t * 9 + k) * 2.2;
        zetZaad(c, a.x + golf * Math.cos((hoek + 90) * Math.PI / 180), a.y + golf * Math.sin((hoek + 90) * Math.PI / 180), hoek, 1.15);
      });
      var dv = pz > 0.62 ? '<circle cx="' + ZAADBLAASJE_PUNT[0] + '" cy="' + ZAADBLAASJE_PUNT[1] + '" r="' + f1(6 + 7 * fase(pz, 0.62, 0.7)) + '" fill="#ffe2b8" opacity=".55"/>' : '';
      dv += pz > 0.73 ? '<circle cx="402" cy="256" r="' + f1(6 + 10 * fase(pz, 0.73, 0.8)) + '" fill="#e3c9e0" opacity=".6"/>' : '';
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

/* Vergelijkende, stilstaande kaart: dezelfde anatomische SVG als de animatie.
   De drie regels in de uitleg beschrijven opeenvolgende momenten, niet drie eicellen. */
F.begrippenBevruchting = function () {
  var s = svgOpen('120 42 520 280', 'Uitsnede van de vrouwelijke voortplantingsorganen. 1: eisprong bij de eierstok. 2: bevruchting meestal in het brede deel van de eileider. 3: innesteling in het baarmoederslijmvlies, dagen later.');
  s += vrouwSvg({dik: 0.95});
  // Gebruik de vaste route- en orgaancoördinaten van de bestaande doorsnede.
  var plekken = [
    {n: 1, x: 148, y: 222, tx: vx(-175), ty: 177},
    {n: 2, x: 238, y: 65, tx: vx(-145), ty: 99},
    {n: 3, x: 415, y: 65, tx: vx(-14), ty: 156}
  ];
  s += plekken.map(function (p) {
    return '<g class="vp-begrip-plek" data-stap="' + p.n + '">' +
      '<path d="M' + p.x + ' ' + p.y + ' L' + p.tx + ' ' + p.ty + '" stroke="#fff" stroke-width="5" fill="none"/>' +
      '<path d="M' + p.x + ' ' + p.y + ' L' + p.tx + ' ' + p.ty + '" stroke="#27364d" stroke-width="2.5" fill="none"/>' +
      '<circle cx="' + p.tx + '" cy="' + p.ty + '" r="4" fill="#27364d" stroke="#fff" stroke-width="1.5"/>' +
      '<circle cx="' + p.x + '" cy="' + p.y + '" r="18" fill="#27364d" stroke="#fff" stroke-width="2"/>' +
      '<text x="' + p.x + '" y="' + (p.y + 7) + '" text-anchor="middle" class="wit" style="fill:#fff;font-size:23px;font-weight:700">' + p.n + '</text></g>';
  }).join('');
  return {svg: s + '</svg>'};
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
/* omtrek van de baarmoeder als peer: hals onderaan op (cx, yh), bolle bovenkant op yh - H, halve breedte W */
function peer(cx, yh, W, H, hals) {
  var t = yh - H;
  return 'M' + f1(cx - hals) + ' ' + f1(yh) +
    ' C' + f1(cx - hals - W * 0.25) + ' ' + f1(yh - H * 0.12) + ' ' + f1(cx - W) + ' ' + f1(yh - H * 0.34) + ' ' + f1(cx - W) + ' ' + f1(yh - H * 0.6) +
    ' C' + f1(cx - W) + ' ' + f1(t + H * 0.12) + ' ' + f1(cx - W * 0.55) + ' ' + f1(t) + ' ' + f1(cx) + ' ' + f1(t) +
    ' C' + f1(cx + W * 0.55) + ' ' + f1(t) + ' ' + f1(cx + W) + ' ' + f1(t + H * 0.12) + ' ' + f1(cx + W) + ' ' + f1(yh - H * 0.6) +
    ' C' + f1(cx + W) + ' ' + f1(yh - H * 0.34) + ' ' + f1(cx + hals + W * 0.25) + ' ' + f1(yh - H * 0.12) + ' ' + f1(cx + hals) + ' ' + f1(yh) + ' Z';
}
var zwangerschapPlaatNr = 0;
function zwangerBaarmoeder(cx, onder, W, H, hals, g, laat) {
  function pt(x, y) { return f1(cx + x * (W + (x > 0 ? -25 : 4) * laat)) + ' ' + f1(onder + y * H); }
  // Achterwand blijft vóór de wervelkolom. De fundus groeit naar boven
  // en naar voren; de onderkant versmalt naar de baarmoederhals.
  return 'M' + f1(hals - 11) + ' ' + f1(onder) +
    ' C' + pt(lerp(-.52, -.65, g), -.04) + ' ' + pt(-.85, -.16) + ' ' + pt(-.79, -.38) +
    ' C' + pt(-.76, -.59) + ' ' + pt(-.66, -.80) + ' ' + pt(-.36, -.94) +
    ' C' + pt(-.13, -1.05) + ' ' + pt(.29, -1.02) + ' ' + pt(.56, -.94) +
    ' C' + pt(.88, -.84) + ' ' + pt(1.05, -.68) + ' ' + pt(1, -.51) +
    ' C' + pt(.96, -.31) + ' ' + pt(.91, -.13) + ' ' + pt(.28, -.05) +
    ' C' + pt(-.04, -.005) + ' ' + f1(hals + 17) + ' ' + f1(onder - 1) + ' ' + f1(hals + 11) + ' ' + f1(onder) + 'Z';
}
function zwangerLichaam(g, borst, laat, v) {
  function pt(x, y) { return f1(x) + ' ' + f1(y); }
  var buik = 339 + 165 * g - 42 * laat, onderbuik = 350 + 70 * g - 15 * laat, rib = 321 + 82 * g - 16 * laat;
  var borstX = 330 + 30 * borst, borstY = 82 + 7 * borst;
  var onderBorstX = 310 + 10 * borst, onderBorstY = 109 + 3 * borst;
  // De aansluitende Bézier-curven delen hun raakrichting. Zo lopen
  // bovenbeen, onderbuik, borstkas en borst zonder knikken in elkaar over.
  var F = [
    'M133 491 H336',
    'C330 466 336 441 346 423',
    'C356 405 ' + pt(onderbuik - (7 + 11 * g), 392) + ' ' + pt(onderbuik, 376),
    'C' + pt(onderbuik + (7 + 11 * g), 360) + ' ' + pt(buik, 305) + ' ' + pt(buik, 249 - 4 * g),
    'C' + pt(buik, 193 - 4 * g) + ' ' + pt(rib + 45 * g, 149) + ' ' + pt(rib, 129),
    'C' + pt(rib - 32 * g, 115) + ' ' + pt(onderBorstX + 1, onderBorstY + 9) + ' ' + pt(onderBorstX, onderBorstY),
    'C' + pt(onderBorstX - 1, onderBorstY - 9) + ' ' + pt(borstX + 1, borstY + 19) + ' ' + pt(borstX, borstY),
    'C' + pt(borstX - 1, borstY - 20) + ' 301 55 295 31',
    'H135 C141 74 157 122 159 168 C161 216 139 269 119 308',
    'C103 339 86 353 86 381 C86 406 102 421 115 437',
    'C128 453 129 471 133 491Z'
  ].join(' ');
  // Houd de schaduw zacht; de vorm zit in het silhouet, niet in extra lijnen.
  var s = '<g class="vp-zw-lichaam"><path d="' + F + '" fill="' + v('huid') + '" stroke="#b37c68" stroke-width="1.7"/>' +
    '<path class="vp-zw-borst" d="M' + pt(301 + 13 * borst, 63 + 4 * borst) +
      ' C' + pt(313 + 17 * borst, 64 + 4 * borst) + ' ' + pt(borstX - 5, borstY - 9) + ' ' + pt(borstX - 8, borstY + 2) +
      ' C' + pt(borstX - 10, borstY + 13) + ' ' + pt(onderBorstX - 1, onderBorstY - 7) + ' ' + pt(onderBorstX - 2, onderBorstY - 8) +
      ' C' + pt(onderBorstX + 2, onderBorstY - 18) + ' ' + pt(316 + 11 * borst, 81 + 3 * borst) + ' ' + pt(301 + 13 * borst, 63 + 4 * borst) +
      'Z" fill="#c58671" opacity=".19"/>' +
    '<path d="M154 31 C161 86 177 133 179 174 C177 231 153 291 131 333 C117 361 107 382 117 402 C124 416 138 430 146 447 C152 461 153 476 155 490 H169 C166 464 162 442 153 424 C141 403 141 384 149 363 C165 320 179 288 194 235 C214 172 193 85 176 31Z" fill="#edc0a2" opacity=".44"/>' +
    '<path d="M145 36 C149 82 176 137 171 181 C168 228 142 288 123 322 C115 338 112 362 116 375 C120 381 124 383 130 382 C124 368 129 349 143 320 C162 281 187 228 188 179 C192 127 164 71 163 36Z" fill="#d5aa8b"/>';
  [[152,55,18,-16],[158,79,18,-14],[164,103,18,-10],[170,128,19,-6],[174,154,18,0],[174,181,18,4],
   [170,207,18,13],[162,233,17,19],[152,258,16,24],[140,282,15,28],[129,304,14,29],[123,325,12,22]]
    .forEach(function (b) { s += '<rect x="' + (b[0]-b[2]/2) + '" y="' + (b[1]-8) + '" width="' + b[2] + '" height="16" rx="3.6" transform="rotate(' + b[3] + ' ' + b[0] + ' ' + b[1] + ')" fill="#f7e7cd" stroke="#b6967b" stroke-width="1"/>'; });
  s += '<path d="M153 336 C166 331 173 347 168 365 C162 389 170 412 196 428 C204 434 209 444 201 450 C195 449 194 439 187 435 C160 420 146 404 146 382 C146 368 149 352 153 336Z" fill="#a87d70" opacity=".76"/>' +
    '<path d="M278 412 C290 394 314 390 330 402 C344 414 341 434 327 444 C310 454 282 445 275 431 C272 425 274 418 278 412Z" fill="#d7a24f" stroke="#a77838" stroke-width="1.6"/>' +
    '<path d="M284 416 C295 402 314 398 327 409 C338 418 331 434 320 438 C307 444 282 435 282 424Z" fill="#f6d87c"/>' +
    '<path transform="translate(-13 0)" d="M329 442 C329 430 342 427 352 433 C360 439 352 455 343 459 C336 462 330 456 329 442Z" fill="#f9e9cf" stroke="#bf987a" stroke-width="1.2"/></g>';
  return s;
}
function zwangerFoetus(w, v) {
  var huid = v('kind'), tint = '#d99d8d', rand = '#9e655d';
  if (w < 8) {
    return '<g class="vp-zw-embryo"><path d="M-39 -84 C-1 -104 41 -87 53 -49 C60 -31 51 -17 40 0 C32 15 39 38 25 61 C10 89 -22 91 -48 72 C-62 60 -61 37 -48 36 C-38 37 -33 57 -19 53 C1 48 1 32 -9 18 C-15 9 -34 9 -47 -3 C-65 -20 -66 -65 -39 -84Z" fill="' + huid + '" stroke="' + rand + '" stroke-width="3"/>' +
      '<path d="M-43 -60 C-38 -78 -10 -86 9 -79 M15 33 Q32 42 17 58" fill="none" stroke="#fde0c4" stroke-width="5" stroke-linecap="round"/>' +
      (w >= 6 ? '<path d="M4 13 Q-20 15 -24 27 Q-13 34 3 26 M13 50 Q-3 62 -8 68" fill="none" stroke="#ba7d70" stroke-width="4" stroke-linecap="round"/>' : '') + '</g>';
  }
  var ouder = zacht(fase(w, 8, 24)), kop = f1(lerp(1, .84, ouder)), hoogte = f1(lerp(1, .91, ouder));
  var s = '<g class="vp-zw-foetus">' +
    /* achterste been en arm geven diepte, zonder losse bolletjes of rechte staven */
    '<path d="M24 49 C16 66 -4 73 -25 65 C-41 57 -52 47 -52 29 C-53 16 -64 10 -68 1 C-71 -4 -66 -9 -60 -7 C-47 -2 -39 7 -33 20 C-24 39 -5 40 14 35Z" fill="#d5a28f" stroke="' + rand + '" stroke-width="2.4"/>' +
    '<path d="M12 -18 C3 -4 -9 8 -24 5 C-39 3 -48 -8 -55 -17 C-61 -24 -54 -29 -48 -26 C-36 -19 -30 -13 -22 -12 C-13 -13 -9 -27 1 -30Z" fill="#d9a28d" stroke="' + rand + '" stroke-width="2.1"/>' +
    '<path d="M4 -41 C28 -43 50 -30 59 -7 C72 16 70 50 56 70 C43 90 14 98 -7 86 C-26 76 -23 57 -19 44 C-15 31 -21 19 -21 6 C-19 -13 -5 -25 4 -41Z" fill="' + huid + '" stroke="' + rand + '" stroke-width="2.6"/>' +
    '<path d="M29 -22 C50 -7 62 17 60 43 C58 63 43 80 24 83 C12 85 6 80 2 73 C16 74 31 66 40 53 C52 33 48 3 29 -22Z" fill="' + tint + '" opacity=".5"/>' +
    '<path d="M30 50 C15 46 2 31 -9 23 C-24 11 -39 17 -43 25 C-47 34 -42 40 -32 40 C-24 39 -17 46 -11 54 C-1 67 11 76 25 76 C39 75 47 66 45 58 C44 51 37 49 30 50Z" fill="' + huid + '" stroke="' + rand + '" stroke-width="2.45"/>' +
    '<path d="M-41 26 C-48 21 -54 23 -56 28 C-63 31 -65 37 -60 40 C-62 44 -56 47 -53 44 C-50 47 -45 43 -43 40" fill="' + huid + '" stroke="' + rand + '" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<g transform="translate(-3 -35) scale(' + kop + ' ' + hoogte + ') translate(3 35)">' +
    '<path d="M-38 -101 C-13 -108 22 -95 29 -73 C35 -55 20 -36 7 -25 C-5 -14 -18 -14 -31 -21 C-42 -26 -44 -33 -46 -40 C-50 -40 -54 -41 -54 -45 C-54 -49 -48 -51 -49 -56 C-50 -60 -55 -63 -54 -67 C-52 -71 -48 -73 -49 -78 C-50 -87 -45 -97 -38 -101Z" fill="' + huid + '" stroke="' + rand + '" stroke-width="2.6"/>' +
    '<path d="M-43 -82 C-35 -97 -13 -100 8 -92 C0 -91 -14 -89 -23 -85 C-31 -81 -37 -77 -43 -82Z" fill="#ffe1c1" opacity=".66"/>' +
    '<path d="M-43 -65 Q-36 -61 -31 -62 M-43 -45 q4 1 6 1 M-4 -64 C5 -68 10 -58 5 -51 Q1 -49 -1 -54" stroke="#965f5d" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>' +
    '<path d="M22 -23 C14 -19 14 -6 3 0 C-11 8 -24 -2 -32 -11 C-34 -15 -35 -21 -40 -24 C-43 -26 -46 -22 -45 -17 C-49 -20 -53 -17 -50 -13 C-54 -13 -55 -8 -50 -4 C-49 5 -38 16 -26 22 C-12 30 5 26 19 16 C33 7 37 -8 32 -18 C30 -22 26 -24 22 -23Z" fill="' + huid + '" stroke="' + rand + '" stroke-width="2.25"/>' +
    '<path d="M12 14 Q1 21 -10 20 M-38 -8 q4 3 5 8" stroke="#c58b7a" stroke-width="1.5" fill="none" stroke-linecap="round"/></g>';
  return s;
}
F.zwanger = function (opt) {
  opt = opt || {};
  var w = klem(opt.week || 8, 4, 38), cm = lengte(w), g = Math.pow((w - 4) / 34, .94), uid = 'vp-zw-' + (++zwangerschapPlaatNr);
  function v(n) { return 'url(#' + uid + '-' + n + ')'; }
  var s = svgOpen('0 0 760 510', 'Zijdoorsnede bij ' + w + ' weken na de bevruchting. Het ongeboren kind is ongeveer ' +
    String(Math.round(cm * 10) / 10).replace('.', ',') + ' centimeter lang. De baarmoeder, buik en borst groeien mee. De ligging en de borstgroei in deze tekening zijn voorbeelden.', 'vp-plaat vp-zwangerschap');
  // In deze voorbeeldligging kantelt het hoofd naar het bekken. De
  // buik en baarmoeder worden daarbij vooraan minder bol, niet korter.
  var laat = zacht(fase(w, 27, 38));
  var borst = .70 * zacht(fase(w, 4, 23)) + .30 * zacht(fase(w, 15, 38));
  var cx = 267 + 62 * g, W = 48 + 72 * g, H = 85 + 192 * g, yh = 402, hals = 237, wand = lerp(10, 8, g);
  var Wi = W - wand, Hi = H - 2 * wand, yi = yh - wand, binnen = zwangerBaarmoeder(cx, yi, Wi, Hi, hals, g, laat);
  s += '<defs><clipPath id="' + uid + '-holte"><path d="' + binnen + '"/></clipPath>' +
    '<linearGradient id="' + uid + '-huid" x1="0%" y1="10%" x2="95%" y2="100%"><stop stop-color="#f8d3b8"/><stop offset="1" stop-color="#dda088"/></linearGradient>' +
    '<radialGradient id="' + uid + '-wand"><stop stop-color="#f1bcbb"/><stop offset=".74" stop-color="#d17587"/><stop offset="1" stop-color="#a44d65"/></radialGradient>' +
    '<radialGradient id="' + uid + '-water" cx="47%" cy="47%" r="74%"><stop stop-color="#e4d6e5"/><stop offset=".72" stop-color="#b497b4"/><stop offset="1" stop-color="#795b7e"/></radialGradient>' +
    '<radialGradient id="' + uid + '-kind" cx="37%" cy="29%" r="70%"><stop stop-color="#ffe2c4"/><stop offset=".67" stop-color="#ebae95"/><stop offset="1" stop-color="#d69585"/></radialGradient></defs>';
  s += zwangerLichaam(g, borst, laat, v);
  s += '<path d="M219 488 C218 472 223 453 231 438 L256 439 C257 458 248 475 249 490Z" fill="#e1a3a2" stroke="#a35f68" stroke-width="1.65"/>' +
    '<path d="M234 484 C234 466 237 457 242 445" fill="none" stroke="#f8ddda" stroke-width="8" stroke-linecap="round"/>' +
    '<path class="vp-bm" d="' + zwangerBaarmoeder(cx, yh, W, H, hals, g, laat) + '" fill="' + v('wand') + '" stroke="#954862" stroke-width="2.35"/>' +
    '<path d="M226 398 C225 414 224 427 228 438 C231 446 247 449 254 438 C259 426 253 411 249 397Z" fill="#dc8d9c" stroke="#96495e" stroke-width="1.7"/>' +
    '<path d="M238 404 C236 419 238 430 240 439" stroke="#f4d0b1" stroke-width="5" fill="none" stroke-linecap="round"/>' +
    '<ellipse cx="240" cy="441" rx="5.6" ry="2.2" fill="#884757"/>' +
    '<path class="vp-zw-vruchtwater" d="' + binnen + '" fill="' + v('water') + '" stroke="#eac7d3" stroke-width="2.4"/>';
  var voor = W - 25 * laat, voorBinnen = Wi - 25 * laat;
  var pcx = cx + voorBinnen * .64, pcy = yi - Hi * .86, p = Math.max(10, Wi * .33), dik = Math.max(6, p * .29);
  var sz = Math.min(Wi * 1.89, Hi * .94, 10 + 5.25 * cm) * (1 - .10 * Math.sin(Math.PI * fase(w, 29, 35))), draai = lerp(-14, 198, zacht(fase(w, 29, 35)));
  var kx = cx + Wi * (.07 + .05 * Math.sin(Math.PI * fase(w, 29, 36))) - 8 * laat, ky = yi - Hi * lerp(.55, .49, g) + 11 * zacht(fase(w, 32, 38)), rad = draai * Math.PI / 180;
  var z = sz / 205, ox = (w < 8 ? -7 : -17) * z, oy = (w < 8 ? 24 : 34) * z;
  var bx = kx + ox * Math.cos(rad) - oy * Math.sin(rad), by = ky + ox * Math.sin(rad) + oy * Math.cos(rad);
  s += '<g clip-path="' + v('holte') + '"><g class="vp-zw-placenta" transform="translate(' + f1(pcx) + ' ' + f1(pcy) + ') rotate(39)">' +
    '<path d="M' + f1(-p) + ' 0 Q0 ' + f1(-2.2 * dik) + ' ' + f1(p) + ' 0 Q' + f1(.50 * p) + ' ' + f1(.68 * dik) + ' 0 ' + f1(.6 * dik) +
    ' Q' + f1(-.63 * p) + ' ' + f1(.72 * dik) + ' ' + f1(-p) + ' 0Z" fill="#a64d6a" stroke="#753552" stroke-width="1.6"/>' +
    '<path d="M' + f1(-.72 * p) + ' 0 Q0 ' + f1(-dik * .75) + ' ' + f1(.72 * p) + ' 0" fill="none" stroke="#e599a6" stroke-width="1.6" stroke-linecap="round"/>' +
    '<path d="M0 0 Q' + f1(.25 * p) + ' -1 ' + f1(.4 * p) + ' ' + f1(-dik * .55) + ' M0 0 Q' + f1(-.24 * p) + ' 1 ' + f1(-.52 * p) + ' ' + f1(-dik * .35) + '" stroke="#e9a2ad" stroke-width="1.2" fill="none"/></g>';
  var cord = 'M' + f1(pcx) + ' ' + f1(pcy) + ' C' + f1(pcx - Wi * .08) + ' ' + f1(pcy + Hi * .24) + ' ' +
    f1(bx - Wi * .50) + ' ' + f1(by - Hi * .12) + ' ' + f1(bx) + ' ' + f1(by);
  s += '<path class="vp-zw-navelstreng" d="' + cord + '" stroke="#875582" stroke-width="' + f1(Math.max(2.5, 6 * g + 2.2)) + '" fill="none" stroke-linecap="round"/>' +
    '<path d="' + cord + '" stroke="#e5acc4" stroke-width="' + f1(Math.max(1.2, 3 * g + 1.1)) + '" fill="none" stroke-linecap="round"/>' +
    '<g class="vp-zw-kind" transform="translate(' + f1(kx) + ' ' + f1(ky) + ') rotate(' + f1(draai) + ') scale(' + (Math.round(z * 1000) / 1000) + ')">' + zwangerFoetus(w, v) + '</g></g>';
  var q = lerp(.32, .10, zacht(fase(w, 27, 30))), r = 1 - q;
  var cordX = r*r*r*pcx + 3*r*r*q*(pcx - Wi*.08) + 3*r*q*q*(bx - Wi*.50) + q*q*q*bx;
  var cordY = r*r*r*pcy + 3*r*r*q*(pcy + Hi*.24) + 3*r*q*q*(by - Hi*.12) + q*q*q*by;
  var delen = [
    ['baarmoederwand', cx + .997 * voor, yh - H * .58],
    ['placenta', pcx, pcy],
    ['navelstreng', cordX, cordY],
    ['vruchtvliezen', cx + .947 * voorBinnen, yi - Hi * .40],
    ['vruchtwater', cx + voorBinnen * (.79 + .135 * zacht(fase(w, 27, 33))), yi - Hi * (.48 + .09 * zacht(fase(w, 27, 34)))],
    [w < 8 ? 'embryo' : 'foetus', kx, ky],
    ['baarmoedermond', 240, 441]
  ];
  delen.sort(function (a, b) { return a[2] - b[2]; });
  var hoogtes = delen.map(function (d) { return klem(d[2] + 5, 61, 460); });
  for (var i = 1; i < hoogtes.length; i++) hoogtes[i] = Math.max(hoogtes[i], hoogtes[i-1] + 32);
  if (hoogtes[hoogtes.length - 1] > 460) hoogtes[hoogtes.length - 1] = 460;
  for (var j = hoogtes.length - 2; j >= 0; j--) hoogtes[j] = Math.min(hoogtes[j], hoogtes[j+1] - 32);
  delen.forEach(function (d, k) { s += lbl(555, hoogtes[k], d[0], 'start', d[1], d[2]); });
  s += T(534, 37, 'voorkant →', 'end', 'zacht');
  s += '</svg>';
  return {svg: s, cm: cm, vrucht: vrucht(cm)};
};
F.lengte = lengte; F.vrucht = vrucht;

/* ======================================================================
   9. Placenta van dichtbij: uitwisseling van stoffen
   ====================================================================== */
var PLVAT = [
  {d: 'M745 90 H560 L500 110 H180 Q158 112 158 130', kleur: '#a58cc0'}, {d: 'M745 310 H560 L500 290 H180 Q158 288 158 270', kleur: '#a58cc0'},
  {d: 'M158 130 Q158 148 180 150 H500 L570 200 H745 M158 270 Q158 252 180 250 H500 L570 200', kleur: '#f0a09c'}];
F.placenta = function (opt) {
  opt = opt || {};
  var stof = opt.stof || '';
  var s = svgOpen('0 0 760 420', 'Placenta van dichtbij. Links het bloed van de moeder, rechts het bloed van het kind in de vlokken. Zuurstof en voedingsstoffen gaan naar het kind, koolstofdioxide en afvalstoffen naar de moeder.' + (stof ? ' Ook ' + stof + ' gaat naar het kind.' : ''));
  /* links een ruimte met bloed van de moeder; twee vlokken met een haarvat van het kind steken erin; rechts de navelstreng */
  s += '<path d="M20 40 H500 V380 H20 Z" fill="#f6c9c6" stroke="#c0262d" stroke-width="2"/>' + T(150, 30, 'bloed van de moeder', 'middle', 'vet');
  s += '<path d="M500 40 V380 H545 C560 330 580 322 620 322 L745 322 L745 78 L620 78 C580 78 560 70 545 40 Z" fill="#efe3f6" stroke="#7d4ea6" stroke-width="2"/>';
  [130, 270].forEach(function (y) { s += '<path d="M505 ' + (y - 42) + ' H175 C120 ' + (y - 42) + ' 120 ' + (y + 42) + ' 175 ' + (y + 42) + ' H505 Z" fill="#efe3f6" stroke="#7d4ea6" stroke-width="2.5"/>'; });
  s += '<path d="M498 90 V170 M498 230 V310" stroke="#efe3f6" stroke-width="16"/>';
  s += PLVAT.map(function (v) { return '<path d="' + v.d + '" fill="none" stroke="#5c2a3a" stroke-width="22" stroke-linejoin="round"/>'; }).join('') +
    PLVAT.map(function (v) { return '<path d="' + v.d + '" fill="none" stroke="' + v.kleur + '" stroke-width="18" stroke-linejoin="round"/>'; }).join('');
  s += T(300, 137, 'vlok', 'middle', 'k vet halo') + T(300, 277, 'vlok', 'middle', 'k vet halo') + T(655, 70, 'navelstreng', 'middle', 'vet');
  s += T(655, 118, '← van het kind (slagader)', 'middle', 'k halo') + T(655, 228, 'naar het kind (ader) →', 'middle', 'k halo') + T(655, 340, '← van het kind (slagader)', 'middle', 'k halo');
  s += '<g class="vp-laag"></g>';
  s += '<g transform="translate(30 400)">' +
    '<circle cx="6" cy="-4" r="6" fill="#e8343c"/>' + T(18, 0, 'zuurstof', 'start', 'k') +
    '<rect x="100" y="-10" width="11" height="11" fill="#2e9e4f"/>' + T(118, 0, 'voedingsstoffen', 'start', 'k') +
    '<circle cx="256" cy="-4" r="6" fill="#4a4a4a"/>' + T(268, 0, 'koolstofdioxide', 'start', 'k') +
    '<rect x="406" y="-10" width="11" height="11" fill="#9a6a2a" transform="rotate(45 411 -4)"/>' + T(424, 0, 'afvalstoffen', 'start', 'k') +
    (stof ? '<path d="M556 -10 L566 2 L546 2 Z" fill="#7d4ea6"/>' + T(574, 0, stof, 'start', 'k') : '') + '</g>';
  s += '</svg>';
  return {svg: s, start: function (root) {
    var laag = q(root, '.vp-laag');
    function lang(p) { var L = [0]; for (var i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return L; }
    function plek(w, d) { var i = 1; while (i < w.L.length - 1 && w.L[i] < d) i++; var u = (d - w.L[i - 1]) / ((w.L[i] - w.L[i - 1]) || 1); return [lerp(w.p[i - 1][0], w.p[i][0], u), lerp(w.p[i - 1][1], w.p[i][1], u)]; }
    var spiegel = function (p) { return p.map(function (q) { return [q[0], 400 - q[1]]; }); }, wegen = [];
    function weg(p, soort, n) { [p, spiegel(p)].forEach(function (x, k) { var w = {p: x, soort: soort}; w.L = lang(x); w.n = n; w.fase = k * .37; wegen.push(w); }); }
    /* bloedcellen: van de moeder om de vlokken heen, van het kind door de vaten */
    weg([[22, 192], [470, 192], [470, 178], [430, 178]], 'moeder', 9); weg([[22, 58], [480, 58], [480, 74], [22, 74]], 'moeder', 16);
    weg([[745, 90], [560, 90], [500, 110], [180, 110], [158, 130], [180, 150], [500, 150], [570, 200], [745, 200]], 'kind', 26);
    /* zuurstof en voedsel: door de wand van de vlok het haarvat in en met de ader mee; koolstofdioxide en afval andersom */
    [250, 340, 420].forEach(function (x, k) {
      var heen = [[22, 186], [x, 186], [x, 150], [500, 150], [570, 200], [745, 200]], terug = [[745, 90], [560, 90], [500, 110], [x, 110], [x, 72], [22, 72]];
      weg(heen, 'o2', 2); weg(heen.map(function (q) { return q.slice(); }), k === 1 && stof ? 'gif' : 'voed', 2); weg(terug, 'co2', 2); weg(terug, 'afval', 1);
    });
    wegen.forEach(function (w, k) { if (w.soort !== 'moeder' && w.soort !== 'kind') w.fase += k * .173; });
    var teken = {
      moeder: function () { return '<ellipse rx="7" ry="5" fill="#d9534f" stroke="#8f1f24" stroke-width="1"/>'; }, kind: function (f) { return '<ellipse rx="6" ry="4.3" fill="' + (f < .5 ? '#7d5a9c' : '#d9534f') + '" stroke="#4a2440" stroke-width="1"/>'; },
      o2: function () { return '<circle r="5.500" fill="#e8343c" stroke="#fff" stroke-width="1.5"/>'; }, voed: function () { return '<rect x="-5" y="-5" width="10" height="10" fill="#2e9e4f" stroke="#fff" stroke-width="1.5"/>'; },
      co2: function () { return '<circle r="5.500" fill="#4a4a4a" stroke="#fff" stroke-width="1.5"/>'; }, afval: function () { return '<path d="M0 -7 L7 0 L0 7 L-7 0 Z" fill="#9a6a2a" stroke="#fff" stroke-width="1.500"/>'; },
      gif: function () { return '<path d="M0 -8 L8 6 L-8 6 Z" fill="#7d4ea6" stroke="#fff" stroke-width="1.5"/>'; }
    };
    function tick(t) {
      var h = '';
      wegen.forEach(function (w) {
        var tot = w.L[w.L.length - 1];
        for (var i = 0; i < w.n; i++) { var f = ((t * 46 / tot + i / w.n + w.fase) % 1 + 1) % 1, p = plek(w, f * tot); h += '<g transform="translate(' + f1(p[0]) + ' ' + f1(p[1]) + ')">' + teken[w.soort](f) + '</g>'; }
      });
      laag.innerHTML = h;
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
  /* Eén beeld van de fase. p loopt van 0 naar 1 en gaat alleen tijdens een wee vooruit; wee = hoe sterk de spier nu samentrekt. */
  function beeld(p, wee) {
    var h = '', cx = 270, cy = 170, k = f === 3 ? lerp(1, .74, p) : 1, R = 140 * k - 3 * wee, dik = 15 + (f === 3 ? 12 * p : 0) + 4 * wee;
    var half = f === 1 ? lerp(5, 62, p) : f === 2 ? 70 : lerp(62, 30, p), hals = cy + 140 * k + 45, pas = f === 2 ? 72 : f === 1 ? 34 : 44;
    var wand = function (r, m, onder) { return 'M' + f1(cx - r) + ' ' + cy + ' C' + f1(cx - r) + ' ' + f1(cy - r * 1.3) + ' ' + f1(cx + r) + ' ' + f1(cy - r * 1.3) + ' ' + f1(cx + r) + ' ' + cy + ' C' + f1(cx + r) + ' ' + f1(cy + r * .75) + ' ' + f1(cx + m + 8) + ' ' + f1(onder - 34) + ' ' + f1(cx + m) + ' ' + f1(onder) + ' L' + f1(cx - m) + ' ' + f1(onder) + ' C' + f1(cx - m - 8) + ' ' + f1(onder - 34) + ' ' + f1(cx - r) + ' ' + f1(cy + r * .75) + ' ' + f1(cx - r) + ' ' + cy + ' Z'; };
    /* vagina */
    h += '<path d="M' + f1(cx - half - 10) + ' ' + f1(hals - 4) + ' L' + (cx - pas) + ' 470 H' + (cx + pas) + ' L' + f1(cx + half + 10) + ' ' + f1(hals - 4) + ' Z" fill="' + K.holte + '" stroke="' + K.spierRand + '" stroke-width="2.5"/>';
    h += '<path d="' + wand(R + dik, half + 15, hals) + '" fill="' + K.spier + '" stroke="' + K.spierRand + '" stroke-width="2"/>';
    var water = f === 1 && p < .8;
    h += '<path d="' + wand(R, half, hals + 1) + '" fill="' + (water ? K.water : K.holte) + '"/>' + (water ? '<path d="' + wand(R - 3, Math.max(3, half - 6), hals - 14) + '" fill="none" stroke="#7aa6d6" stroke-width="2.5"/>' : '');
    /* placenta, navelstreng en kind */
    var los = f === 3 ? klem((p - .12) / .88, 0, 1) : 0, px = lerp(cx + 78 * k, cx, klem(los * 2, 0, 1)), py = lerp(cy - 88 * k, 520, los * los), draai = lerp(34, 90, klem(los * 2, 0, 1));
    var plac = '<ellipse cx="' + f1(px) + '" cy="' + f1(py) + '" rx="46" ry="15" transform="rotate(' + f1(draai) + ' ' + f1(px) + ' ' + f1(py) + ')" fill="' + K.placenta + '" stroke="#7d2a40" stroke-width="2"/>';
    if (f < 3) {
      var ky = f === 1 ? cy + 12 + 10 * p : lerp(cy + 24, 500, p);
      h += '<clipPath id="vp-bv-uit"><rect x="0" y="0" width="760" height="470"/></clipPath><g clip-path="url(#vp-bv-uit)"><path d="M' + (cx + 20) + ' ' + f1(ky - 34) + ' C' + (cx + 92) + ' ' + f1(Math.min(ky + 30, 430)) + ' ' + (cx + 96) + ' ' + f1(cy - 20) + ' ' + f1(px - 6) + ' ' + f1(py + 10) + '" stroke="#9c6fc0" stroke-width="7" fill="none"/>' + plac +
        '<g transform="translate(' + (cx - 20) + ' ' + f1(ky) + ') rotate(180)">' + kindje(222, 38) + '</g></g>';
    } else h += '<path d="M' + f1(px) + ' ' + f1(py + 20) + ' C' + f1(px + 24) + ' ' + f1(py + 70) + ' ' + (cx - 26) + ' ' + f1(Math.max(py + 90, 420)) + ' ' + (cx + 6) + ' 480" stroke="#9c6fc0" stroke-width="7" fill="none"/>' + plac;
    /* weeën */
    var q2 = 30 - 8 * wee, r2 = R + dik;
    h += '<g opacity="' + f1(.25 + .75 * wee) + '">' + pijl(cx - r2 - 28 - q2, cy - 50, cx - r2 - 4, cy - 26, K.inkt, 3) + pijl(cx + r2 + 28 + q2, cy - 50, cx + r2 + 4, cy - 26, K.inkt, 3) + pijl(cx, cy - r2 - 30, cx, cy - r2 * .98 - 2, K.inkt, 3) + '</g>';
    if (f === 1) h += T(cx + 96, hals + 14, 'baarmoedermond ' + Math.max(1, Math.round(p * 10)) + ' cm open', 'start', 'k halo');
    return h;
  }
  s += '<g class="vp-bev"></g>';
  s += T(622, 60, f + '. ' + namen[f], 'middle', 'groot');
  var uit = {
    1: ['Weeën: de spieren van de', 'baarmoederwand trekken samen.', 'De baarmoedermond gaat open.', 'De vruchtvliezen breken.'],
    2: ['Persweeën duwen de baby', 'door de baarmoedermond', 'en de vagina naar buiten.', 'De navelstreng wordt geknipt.'],
    3: ['De placenta laat los.', 'Met de vruchtvliezen en de', 'navelstreng komt hij naar', 'buiten: de nageboorte.']
  }[f];
  uit.forEach(function (r, i) { s += T(622, 100 + i * 24, r, 'middle', 'k'); });
  s += '</svg>';
  return {svg: s, start: function (root) {
    var g = q(root, '.vp-bev'), N = 5, T0 = 3.4;
    function tick(t) {
      var u = (t / T0) % (N + 1), i = Math.floor(u), x = u - i, wee = i < N && x < .6 ? Math.sin(x / .6 * Math.PI) : 0;
      g.innerHTML = beeld(i >= N ? 1 : (i + (x < .6 ? (1 - Math.cos(x / .6 * Math.PI)) / 2 : 1)) / N, wee);
    }
    var sp = speler(root, tick, {stil: 9, knop: opt.knop});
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
/* voorbeelden: hoe zien de middelen eruit? (eigen tekeningen) */
function middelPlaatje(k) {
  var r = '#5b6474', s = '';
  function bij(x, y, t) { return T(x, y, t, 'middle', 'k zacht'); }
  function spiraal(x, y, koper) {
    var g = '<g transform="translate(' + x + ' ' + y + ')">' +
      '<path d="M-38 -44 C-20 -54 20 -54 38 -44" stroke="' + r + '" stroke-width="11" fill="none" stroke-linecap="round"/><path d="M-38 -44 C-20 -54 20 -54 38 -44" stroke="#f4f4f4" stroke-width="8" fill="none" stroke-linecap="round"/>' +
      '<rect x="-4.5" y="-50" width="9" height="88" rx="4" fill="#f4f4f4" stroke="' + r + '" stroke-width="1.4"/>';
    if (koper) for (var i = 0; i < 9; i++) g += '<path d="M-6 ' + (-34 + i * 7) + ' l12 3" stroke="#b8732e" stroke-width="3" stroke-linecap="round"/>';
    else g += '<rect x="-8" y="-38" width="16" height="50" rx="7" fill="#e8eef7" stroke="#7d8db0" stroke-width="1.6"/>';
    g += '<path d="M-1 38 C-4 56 2 70 -3 86 M2 38 C5 56 0 70 4 86" stroke="#6b4a2a" stroke-width="1.3" fill="none"/></g>';
    return g;
  }
  if (k === 'condoom') {
    s += '<g transform="translate(220 92)"><rect x="-52" y="-52" width="104" height="104" rx="8" fill="#3a63b8"/><path d="M-52 -52 h104 v8 h-104z M-52 44 h104 v8 h-104z" fill="#2c4d93"/><circle r="30" fill="none" stroke="#5e82cc" stroke-width="6"/><circle r="22" fill="none" stroke="#5e82cc" stroke-width="2"/></g>' + bij(220, 170, 'verpakt');
    s += '<g transform="translate(380 92)"><circle r="34" fill="#f3e9c8" stroke="#b9a46a" stroke-width="2"/><circle r="24" fill="#fff" stroke="#b9a46a" stroke-width="1.5"/><circle r="27" fill="none" stroke="#d8c78f" stroke-width="5"/><circle r="9" fill="#f3e9c8" stroke="#b9a46a" stroke-width="1.5"/></g>' + bij(380, 170, 'opgerold');
    s += '<g transform="translate(540 92)"><path d="M-20 52 L-20 -38 C-20 -58 20 -58 20 -38 L20 52" fill="#f3e9c8" fill-opacity=".85" stroke="#b9a46a" stroke-width="2"/><path d="M-9 -52 C-9 -66 9 -66 9 -52" fill="#f3e9c8" stroke="#b9a46a" stroke-width="2"/><rect x="-26" y="48" width="52" height="10" rx="5" fill="#e6d59e" stroke="#b9a46a" stroke-width="2"/></g>' + bij(540, 170, 'uitgerold');
  } else if (k === 'vrouwencondoom') {
    s += '<g transform="translate(380 90)"><ellipse cx="-120" cy="0" rx="14" ry="44" fill="none" stroke="#b9a46a" stroke-width="5"/><path d="M-120 -44 C-40 -52 60 -40 104 -22 C124 -12 124 12 104 22 C60 40 -40 52 -120 44" fill="#f3e9c8" fill-opacity=".7" stroke="#b9a46a" stroke-width="2"/><ellipse cx="96" cy="0" rx="9" ry="20" fill="none" stroke="#b9a46a" stroke-width="4"/></g>' + bij(260, 170, 'buitenste ring (blijft buiten)') + bij(476, 170, 'binnenste ring (gaat naar binnen)');
  } else if (k === 'pil' || k === 'morningafter') {
    if (k === 'pil') {
      s += '<g transform="translate(220 22)"><rect width="320" height="136" rx="12" fill="#e9edf3" stroke="#9aa3b2" stroke-width="2"/>';
      var dagen = ['ma', 'di', 'wo', 'do', 'vr', 'za', 'zo'];
      for (var rr = 0; rr < 3; rr++) for (var c = 0; c < 7; c++) {
        var x = 30 + c * 43, y = 34 + rr * 40, op = rr === 0 && c < 4;
        s += '<circle cx="' + x + '" cy="' + y + '" r="13" fill="' + (op ? '#d5dbe4' : '#f7f2fb') + '" stroke="#9aa3b2" stroke-width="1.5"' + (op ? ' stroke-dasharray="3 3"' : '') + '/>' + (op ? '' : '<circle cx="' + x + '" cy="' + y + '" r="8" fill="#e0b6e6"/>');
        if (rr === 0) s += '<text x="' + x + '" y="14" text-anchor="middle" class="k zacht" style="font-size:11px">' + dagen[c] + '</text>';
      }
      s += '</g>' + bij(380, 178, 'strip met 21 pillen: elke dag één');
    } else {
      s += '<g transform="translate(300 92)"><rect x="-70" y="-46" width="140" height="92" rx="8" fill="#fff" stroke="#9aa3b2" stroke-width="2"/><rect x="-70" y="-46" width="140" height="22" rx="8" fill="#e8b04a"/><rect x="-40" y="-6" width="80" height="36" rx="8" fill="#e9edf3" stroke="#9aa3b2"/><circle cx="0" cy="12" r="10" fill="#f6f1e4" stroke="#b9a46a" stroke-width="1.5"/></g>' + bij(300, 170, 'doosje met één pil');
      s += '<g transform="translate(470 92)"><circle r="16" fill="#f6f1e4" stroke="#b9a46a" stroke-width="2"/><path d="M-10 0 h20" stroke="#b9a46a" stroke-width="1.5"/></g>' + bij(470, 170, 'de pil (zonder recept)');
    }
  } else if (k === 'koperspiraal') {
    s += spiraal(380, 76, true) + bij(380, 178, 'koperspiraal: koperdraad om de steel (ongeveer 3 cm)');
  } else if (k === 'hormoonspiraal') {
    s += spiraal(380, 76, false) + bij(380, 178, 'hormoonspiraal: houdertje met hormoon (ongeveer 3 cm)');
  } else if (k === 'prikpil') {
    s += '<g transform="translate(220 92) rotate(-30)"><rect x="-50" y="-11" width="80" height="22" rx="4" fill="#eef3fa" stroke="#7d8db0" stroke-width="2"/><rect x="-46" y="-8" width="44" height="16" fill="#d9c7ef"/><rect x="30" y="-4" width="20" height="8" fill="#c8ced8" stroke="#7d8db0"/><path d="M50 0 L84 0" stroke="#7d8db0" stroke-width="2"/><rect x="-66" y="-14" width="16" height="28" rx="3" fill="#c8ced8" stroke="#7d8db0" stroke-width="2"/></g>' + bij(220, 170, 'prikpil');
    s += '<g transform="translate(390 92)"><rect x="-40" y="-40" width="80" height="80" rx="12" fill="#efd6c6" stroke="#b98a6c" stroke-width="2"/><rect x="-28" y="-28" width="56" height="56" rx="8" fill="#f6e5da" stroke="#d9b39a" stroke-dasharray="4 3"/></g>' + bij(390, 170, 'pleister');
    s += '<g transform="translate(550 92)"><ellipse rx="44" ry="44" fill="none" stroke="#c8ced8" stroke-width="10"/><ellipse rx="44" ry="44" fill="none" stroke="#9aa3b2" stroke-width="1.5"/></g>' + bij(550, 170, 'vaginale ring');
  } else if (k === 'sterilisatie_m' || k === 'sterilisatie_v') {
    var kl = k === 'sterilisatie_m' ? K.zaadleider : K.spier, rd = k === 'sterilisatie_m' ? '#34508f' : K.spierRand;
    s += '<path d="M150 92 C230 60 290 92 350 92 M410 92 C470 92 530 124 610 92" stroke="' + rd + '" stroke-width="16" fill="none" stroke-linecap="round"/><path d="M150 92 C230 60 290 92 350 92 M410 92 C470 92 530 124 610 92" stroke="' + kl + '" stroke-width="11" fill="none" stroke-linecap="round"/>';
    s += '<rect x="344" y="78" width="10" height="28" rx="3" fill="#6b7280"/><rect x="406" y="78" width="10" height="28" rx="3" fill="#6b7280"/><path d="M366 70 L394 114 M394 70 L366 114" stroke="#b3261e" stroke-width="3"/>';
    s += bij(380, 160, (k === 'sterilisatie_m' ? 'zaadleider' : 'eileider') + ' doorgeknipt en afgesloten');
  }
  return s;
}
F.middel = function (opt) {
  opt = opt || {};
  var m = MIDDELEN[opt.middel || 'condoom'];
  var st = [['Eicel rijpt,', 'eisprong'], ['Zaadcellen in', 'de baarmoeder'], ['Zaadcel bereikt', 'de eicel: bevruchting'], ['Innesteling in', 'het slijmvlies']];
  var s = svgOpen('0 0 760 530', 'Zo ziet ' + m.naam + ' eruit. Daaronder: de weg naar een zwangerschap in vier stappen. ' + m.naam + ' onderbreekt de weg bij stap ' + m.blok.join(' en ') + '.');
  s += '<rect x="20" y="6" width="720" height="186" rx="14" fill="#f8f9fb" stroke="var(--ol-line)"/>' + middelPlaatje(opt.middel || 'condoom') + '<g transform="translate(0 200)">';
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
  s += '</g></svg>';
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

/* ======================================================================
   12. Je lichaam verzorgen: tekeningen (eigen werk) en twee animaties
   ====================================================================== */
function vak2(x, y, w, h, kop, regels, kl) {
  var s = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="' + (kl || '#fff') + '" stroke="var(--ol-line)" stroke-width="2"/>' + T(x + 16, y + 30, kop, 'start', 'vet');
  regels.forEach(function (r, i) { s += T(x + 16, y + 58 + i * 24, r, 'start', 'k'); });
  return s;
}
function druppel(x, y, r) { return '<path d="M' + x + ' ' + (y - r * 1.6) + ' C' + (x + r * 0.6) + ' ' + (y - r * 0.6) + ' ' + (x + r) + ' ' + (y - r * 0.1) + ' ' + (x + r) + ' ' + (y + r * 0.3) + ' A' + r + ' ' + r + ' 0 0 1 ' + (x - r) + ' ' + (y + r * 0.3) + ' C' + (x - r) + ' ' + (y - r * 0.1) + ' ' + (x - r * 0.6) + ' ' + (y - r * 0.6) + ' ' + x + ' ' + (y - r * 1.6) + ' Z" fill="#9cc7ee" stroke="#3f78b5" stroke-width="1.6"/>'; }
function nee(x, y) { return '<circle cx="' + x + '" cy="' + y + '" r="14" fill="#fff" stroke="#b3261e" stroke-width="3"/><path d="M' + (x - 9) + ' ' + (y + 9) + ' L' + (x + 9) + ' ' + (y - 9) + '" stroke="#b3261e" stroke-width="3"/>'; }
/* onderbuik en bovenbeen (man, zijaanzicht), dekt de wortel van de penis af */
/* vrouw van opzij, schematisch (voorkant links) */
/* Twee nieuwe, zelfstandig getekende vooraanzichten bij ‘Penis wassen’.
   De meegegeven voorbeelden zijn uitsluitend als vormreferentie gebruikt. */
var penisVoorNr = 0;
function penisVoorDefs(uid) {
  var s = '';
  s += '<defs>' +
    '<radialGradient id="' + uid + '-lichaam" cx="45%" cy="24%" r="83%"><stop stop-color="#f0c4a8"/><stop offset=".56" stop-color="#dfad91"/><stop offset="1" stop-color="#be866d"/></radialGradient>' +
    '<radialGradient id="' + uid + '-balzak" cx="38%" cy="36%" r="74%"><stop stop-color="#efbea3"/><stop offset=".63" stop-color="#d29479"/><stop offset="1" stop-color="#a86e5e"/></radialGradient>' +
    '<linearGradient id="' + uid + '-schacht" x1="5%" x2="95%" y1="0%" y2="15%"><stop stop-color="#b77964"/><stop offset=".33" stop-color="#edbca1"/><stop offset=".53" stop-color="#eab39a"/><stop offset=".83" stop-color="#c88a73"/><stop offset="1" stop-color="#a97262"/></linearGradient>' +
    '<radialGradient id="' + uid + '-eikel" cx="41%" cy="35%" r="72%"><stop stop-color="#e6a49b"/><stop offset=".6" stop-color="#c98984"/><stop offset="1" stop-color="#a56c68"/></radialGradient>' +
    '<linearGradient id="' + uid + '-lies" x1="0%" x2="100%"><stop stop-color="#8f5f54" stop-opacity=".04"/><stop offset=".66" stop-color="#8f5f54" stop-opacity=".38"/><stop offset="1" stop-color="#8f5f54" stop-opacity=".15"/></linearGradient>' +
    '</defs>';
  return s;
}
function penisVoorPaneel(g, cx, voorhuid, metLbl, cy) {
  var p = '<g class="vp-voor-' + (voorhuid ? 'met' : 'zonder') + '" transform="translate(' + cx + ' ' + (cy == null ? 55 : cy) + ')">' +
    '<rect x="-175" y="-18" width="350" height="320" rx="14" fill="#fcf5ee" stroke="#ded0c4"/>' +
    '<path d="M-131 -1 H131 Q139 -1 139 7 V266 Q139 273 132 273 H39 C37 258 32 247 22 239 C11 231 3 227 -4 230 C-16 237 -22 248 -27 261 L-31 273 H-132 Q-139 273 -139 266 V7 Q-139 -1 -131 -1Z" fill="' + g('lichaam') + '"/>' +
    '<path d="M-113 16 C-94 43 -81 68 -77 92 C-73 115 -76 138 -84 160 C-94 193 -83 227 -61 244 C-51 250 -40 255 -31 257 L-31 273 H-63 C-87 254 -100 231 -101 200 C-101 168 -93 144 -96 111 C-99 73 -108 51 -125 22Z" fill="' + g('lies') + '"/>' +
    '<path d="M110 10 C91 46 77 69 75 102 C72 133 82 156 87 176 C96 208 87 238 69 252 C56 261 48 261 39 263 L39 273 H68 C96 251 107 225 102 193 C97 156 88 135 89 106 C91 70 109 40 122 16Z" fill="#a16b59" opacity=".2"/>' +
    '<path d="M-71 105 C-62 116 -76 149 -79 173 C-82 199 -72 224 -54 234 C-38 244 -21 241 -6 244 C10 247 25 255 44 251 C65 247 77 230 81 206 C86 176 73 148 72 118 C70 105 67 100 61 104 C50 110 40 115 26 118 C7 127 -10 127 -30 116 C-49 106 -63 97 -71 105Z" fill="' + g('balzak') + '" stroke="#a36b59" stroke-width="1.25"/>' +
    '<path d="M-68 146 C-66 159 -71 179 -67 197 C-64 214 -54 224 -42 227 M66 150 C61 166 75 184 69 206 C65 224 54 237 44 239" fill="none" stroke="#efbda1" stroke-width="3" opacity=".49" stroke-linecap="round"/>' +
    '<path d="M-63 177 q8 -4 16 -1 M-65 188 q10 -4 18 -1 M-60 199 q9 -4 15 -2 M50 193 q8 1 14 6 M50 208 q8 -1 13 5 M45 225 q8 -1 11 2 M15 237 q-8 -3 -12 -11" fill="none" stroke="#976052" stroke-width="1.2" stroke-linecap="round" opacity=".57"/>' +
    '<path d="M-39 62 C-32 44 -12 40 5 41 C28 41 41 55 42 73 C39 95 39 124 44 146 C52 163 48 185 40 206 C32 229 22 234 0 236 C-23 233 -32 218 -40 201 C-47 181 -49 158 -44 142 C-42 119 -45 83 -39 62Z" fill="#824f4b" opacity=".24"/>';
  var schacht = 'M-33 62 C-29 47 -14 42 0 42 C16 42 32 49 34 64 C34 88 31 109 34 129 C35 143 37 151 37 160';
  if (voorhuid) {
    p += '<path class="vp-voor-voorhuid" d="' + schacht + ' C43 174 36 188 30 200 C26 210 26 220 21 222 C12 225 -8 225 -19 223 C-26 222 -24 217 -27 210 C-31 202 -34 193 -37 184 C-41 174 -39 163 -36 152 C-31 133 -35 109 -35 89 C-35 77 -35 70 -33 62Z" fill="' + g('schacht') + '" stroke="#a56f5e" stroke-width="1.25"/>' +
      '<path d="M-36 161 C-22 150 17 148 36 161 C26 155 17 157 7 162 C-7 166 -23 164 -36 166Z" fill="#edbda5" opacity=".55"/>' +
      '<path d="M-30 181 C-13 174 12 174 29 179 M-26 191 C-11 184 11 185 25 189 M-24 202 C-13 198 9 197 24 200 M-21 213 C-9 210 13 210 23 212" stroke="#a77564" stroke-width="1.05" fill="none" stroke-linecap="round" opacity=".64"/>' +
      '<path d="M-15 222 Q-9 220 -3 223 Q3 225 9 222 Q15 220 20 222" stroke="#80574e" stroke-width="1.3" fill="none" stroke-linecap="round"/>';
  } else {
    p += '<path class="vp-voor-schacht" d="' + schacht + ' C24 176 -23 176 -37 160 C-34 140 -34 117 -35 90 C-36 77 -35 70 -33 62Z" fill="' + g('schacht') + '" stroke="#a56f5e" stroke-width="1.25"/>' +
      '<path class="vp-voor-eikel" d="M-38 162 C-28 151 -10 148 5 150 C20 150 33 155 39 162 C43 168 39 178 34 187 C29 201 25 212 17 219 C10 225 -4 228 -12 224 C-24 220 -29 206 -34 193 C-38 183 -44 170 -38 162Z" fill="' + g('eikel') + '" stroke="#875b55" stroke-width="1.55"/>' +
      '<path d="M-36 162 C-20 151 11 149 29 157 C34 159 37 161 39 164" stroke="#edb5aa" stroke-width="2.15" fill="none" stroke-linecap="round"/>' +
      '<path d="M-19 195 C-14 208 -8 215 1 215" stroke="#efafa4" stroke-width="3" fill="none" stroke-linecap="round" opacity=".5"/>' +
      '<path class="vp-voor-plasopening" d="M3 219 q-1 3 1 6" stroke="#754c49" stroke-width="2.15" fill="none" stroke-linecap="round"/>';
  }
  p += '<path d="M-20 68 C-24 88 -22 106 -19 123 C-17 132 -18 141 -21 148" stroke="#f8d3b9" stroke-width="6" fill="none" opacity=".26" stroke-linecap="round"/>' +
    '<path d="M-29 133 Q-17 130 -9 132 M-33 142 Q-21 137 -10 140 M18 83 C14 104 17 120 22 128" stroke="#8f5e54" stroke-width="1.05" fill="none" opacity=".4" stroke-linecap="round"/>';
  if (metLbl !== false) p += (voorhuid ? lbl(78, 162, 'voorhuid', 'start', 25, 178) : lbl(80, 175, 'eikel', 'start', 24, 182));
  p += '<rect x="-174" y="270" width="348" height="32" fill="#fcf5ee"/>' +
    T(0, 291, voorhuid ? 'Met voorhuid' : 'Zonder voorhuid', 'middle', 'vet');
  return p + '</g>';
}

function penisVooraanzichtSvg() {
  var uid = 'vp-voor-' + (++penisVoorNr);
  var s = svgOpen('0 0 760 473', 'Twee anatomische vooraanzichten van de penis en de balzak in rust. Links bedekt de voorhuid de eikel. Rechts, zonder voorhuid, zie je de ronde rand van de eikel en de opening van de plasbuis. Met een voorhuid: schuif die voorzichtig terug als dat lukt, spoel met lauw water en schuif hem daarna weer naar voren.', 'vp-plaat vp-voor');
  var g = function (naam) { return 'url(#' + uid + '-' + naam + ')'; };
  s += penisVoorDefs(uid);
  s += penisVoorPaneel(g, 196, true) + penisVoorPaneel(g, 564, false);
  s += '<rect x="21" y="374" width="718" height="85" rx="9" fill="#eef5ef"/>' +
    T(36, 393, 'Wassen: spoel met lauw water, zonder zeep.', 'start', 'vet') +
    T(36, 412, 'Heb je een voorhuid? Schuif die alleen terug als dat makkelijk gaat.', 'start', 'k') +
    T(36, 431, 'Schuif hem na het wassen weer naar voren.', 'start', 'k') +
    T(36, 450, 'Onder de voorhuid kan een wit laagje zitten: smegma.', 'start', 'k');
  return s + '</svg>';
}
function vrouwZij() {
  var s = '';
  s += '<path d="M150 30 C140 130 150 250 214 330 C236 360 262 384 292 396 M560 30 C590 140 600 270 548 360 C530 390 500 404 470 404" fill="none" stroke="#c9cfdb" stroke-width="2" stroke-dasharray="6 6"/>';
  s += '<rect x="214" y="260" width="34" height="74" rx="16" transform="rotate(-30 231 297)" fill="' + K.bot + '" stroke="' + K.botRand + '" stroke-width="2"/>';
  s += '<ellipse cx="282" cy="262" rx="40" ry="34" fill="' + K.blaas + '" stroke="' + K.blaasRand + '" stroke-width="2"/>';
  s += '<path d="M440 400 C432 330 440 250 470 170 L496 180 C468 256 462 334 470 400 Z" fill="#d9b9a4" stroke="#8a6a55" stroke-width="2"/>';
  /* vagina: schuin naar achteren omhoog */
  s += '<path d="M318 394 C340 350 370 300 392 262 L420 276 C398 314 368 362 346 402 Z" fill="' + K.spier + '" stroke="' + K.spierRand + '" stroke-width="2"/>';
  s += '<path d="M328 398 C350 354 378 308 402 268" stroke="' + K.holte + '" stroke-width="7" fill="none" stroke-linecap="round"/>';
  /* baarmoeder, naar voren gekanteld over de blaas */
  s += '<path d="M392 266 C386 236 366 214 340 196 C316 180 300 156 318 136 C336 116 372 130 392 150 C414 172 428 210 420 262 Z" fill="' + K.spier + '" stroke="' + K.spierRand + '" stroke-width="2"/>';
  s += '<path d="M404 252 C398 226 384 206 362 188 C346 174 340 160 350 152" stroke="' + K.slijm + '" stroke-width="5" fill="none" stroke-linecap="round"/>';
  s += T(476, 152, 'endeldarm', 'start', 'k zacht') + T(282, 214, 'blaas', 'middle', 'k zacht') + T(328, 116, 'baarmoeder', 'middle', 'k zacht') + T(186, 352, 'schaambeen', 'end', 'k zacht');
  s += T(160, 50, '← voorkant', 'start', 'k zacht');
  return s;
}
/* Voorlichtingsplaat: één hand voelt één teelbal, in een transparant vooraanzicht
   van de hele balzak. Anatomische kleuren sluiten aan op de zijdoorsnede. */
var voelPlaatNr = 0;
function teelballenVoelenSvg() {
  var uid = 'vp-voelen-' + (++voelPlaatNr);
  var s = svgOpen('0 0 760 405', 'Vooraanzicht van de balzak. Door de huid schematisch doorzichtig te tekenen zie je twee teelballen, met de bijballen erachter. De wijs- en middelvinger liggen boven één teelbal, met de duim eronder. Rol die teelbal voorzichtig tussen de vingers. Voel je een hard knobbeltje of verandert de grootte? Ga dan naar de huisarts.', 'vp-plaat vp-voelen');
  s += '<defs><linearGradient id="' + uid + '-huid" x1="0%" y1="0%" x2="95%" y2="100%"><stop stop-color="#f8d3b6"/><stop offset="1" stop-color="#d69781"/></linearGradient>' +
    '<radialGradient id="' + uid + '-teelbal" cx="36%" cy="28%" r="70%"><stop stop-color="#efedf8"/><stop offset=".65" stop-color="#d1cbe7"/><stop offset="1" stop-color="#aaa0c7"/></radialGradient>' +
    '<linearGradient id="' + uid + '-hand" x1="2%" y1="100%" x2="78%" y2="10%"><stop stop-color="#ce976e"/><stop offset=".55" stop-color="#eebc94"/><stop offset="1" stop-color="#f5cfab"/></linearGradient></defs>';
  var huid = 'url(#' + uid + '-huid)', teel = 'url(#' + uid + '-teelbal)', hand = 'url(#' + uid + '-hand)';
  /* De ophanging en huid omsluiten twee afzonderlijke teelballen. */
  s += '<g class="vp-vl-balzak"><path d="M253 74 C276 72 298 74 319 82 C334 89 345 88 365 80 C384 72 410 70 427 78 C424 103 421 120 430 140 C443 168 452 194 451 222 C450 258 429 283 398 291 C378 296 353 285 337 285 C319 286 307 294 284 286 C254 276 231 255 227 223 C223 195 232 171 240 147 C247 125 248 99 253 74Z" fill="' + huid + '" stroke="#9e684e" stroke-width="2.2"/>' +
    '<path d="M264 97 C285 91 305 99 324 110 C340 119 356 108 371 100 C384 92 408 91 418 98 C416 121 418 132 427 155 C443 188 445 220 435 243 C425 267 406 282 383 279 C364 278 350 269 338 270 C314 271 312 278 289 274 C264 269 243 245 240 221 C237 199 246 175 253 151 C260 127 260 111 264 97Z" fill="#f3c3b4" stroke="#ad735e" stroke-width="1.25"/>' +
    '<path d="M329 116 C345 147 341 183 337 212 C334 233 331 255 338 270" stroke="#b37c6b" stroke-width="1.5" stroke-dasharray="3.5 4" fill="none"/>' +
    '<path d="M243 178 q5 -2 9 -1 M238 190 q5 -3 9 -2 M439 192 q-5 -3 -9 -2 M443 215 q-4 -5 -8 -4 M423 265 q-5 -1 -9 1" stroke="#ad735e" stroke-width="1.4" fill="none" stroke-linecap="round"/></g>';
  s += '<g class="vp-vl-zaadleiders" fill="none" stroke-linecap="round"><path d="M279 80 C284 106 278 127 262 155 C249 177 245 205 256 227 M405 79 C400 110 412 128 424 154 C435 178 435 204 421 223" stroke="#53679a" stroke-width="5"/><path d="M279 80 C284 106 278 127 262 155 C249 177 245 205 256 227 M405 79 C400 110 412 128 424 154 C435 178 435 204 421 223" stroke="#8ba7d4" stroke-width="2.7"/></g>';
  s += '<path class="vp-vl-teelbal-links" d="M266 165 C280 147 303 145 318 164 C333 184 331 219 315 244 C308 256 293 264 282 260 C265 255 254 234 253 210 C251 190 255 176 266 165Z" fill="' + teel + '" stroke="#655582" stroke-width="2"/>' +
    '<path class="vp-vl-teelbal-rechts" d="M366 152 C381 134 404 138 418 156 C432 175 430 209 418 236 C410 254 395 266 380 261 C362 255 350 235 350 211 C349 188 352 170 366 152Z" fill="' + teel + '" stroke="#655582" stroke-width="2"/>' +
    '<path class="vp-vl-bijbal-links" d="M252 230 C245 212 247 189 252 173 C258 149 274 136 295 138 C308 139 320 147 322 157 C323 164 315 166 311 162 C303 154 296 151 285 153 C274 154 266 166 261 181 C255 198 254 215 257 227 C258 230 255 233 252 230Z" fill="#7570ba" stroke="#49417f" stroke-width="1.7"/>' +
    '<path class="vp-vl-bijbal-rechts" d="M419 227 C427 210 430 191 425 173 C420 149 407 134 387 132 C371 130 359 136 355 147 C351 157 359 164 366 158 C374 151 380 146 389 148 C406 151 414 165 419 182 C424 197 421 211 417 224 C416 228 418 230 419 227Z" fill="#7570ba" stroke="#49417f" stroke-width="1.7"/>' +
    '<path d="M256 188 C258 173 264 160 273 153 M366 145 Q381 133 397 140 Q414 147 420 166" stroke="#b6a9dc" stroke-width="2" fill="none" stroke-linecap="round"/>';
  /* Naar de gebruikersfoto's: twee geflecteerde vingers boven, duim ertegenover.
     De achterste vinger zit iets hoger; ringvinger en pink zijn hier verborgen. */
  s += '<g class="vp-vl-hand">' +
    '<path class="vp-vl-middelvinger" d="M92 151 C102 132 122 121 147 112 C166 104 187 90 207 86 C222 83 234 88 246 92 C261 94 278 97 290 103 C305 110 310 117 319 125 C332 135 335 144 328 152 C322 160 311 159 302 154 C290 148 285 138 276 131 C262 134 243 131 228 125 C215 130 201 131 189 134 C164 141 153 150 142 163Z" fill="#d9a681" stroke="#8e5e47" stroke-width="1.8" stroke-linejoin="round"/>' +
    '<path d="M159 116 C179 106 195 94 214 93 C230 93 237 97 248 100 C268 99 281 104 294 110 C280 110 264 110 248 115 C228 109 211 116 192 123Z" fill="#f3c9a7" opacity=".7"/>' +
    '<path class="vp-vl-middelvinger-gewrichten" d="M224 97 Q230 104 229 111 M275 111 Q281 117 281 124" fill="none" stroke="#a16b50" stroke-width="1.4" stroke-linecap="round"/>' +
    '<path class="vp-vl-handvorm" d="M0 278 C28 267 37 230 46 190 C49 165 61 147 79 137 C98 125 116 126 134 131 C152 135 176 132 197 135 C220 137 240 142 260 145 C281 148 295 158 310 165 C326 170 329 184 315 192 C300 198 279 185 261 176 C240 179 216 176 200 169 C178 176 154 173 143 164 C134 180 137 194 147 206 C159 221 180 228 199 233 C216 237 232 234 248 232 C265 229 277 231 286 237 C299 241 309 250 312 259 C315 268 309 274 300 275 C289 276 279 269 271 273 C255 282 236 284 219 289 C194 297 171 311 145 322 C121 333 101 336 81 339 C52 347 25 358 0 371Z" fill="' + hand + '" stroke="#8e5e47" stroke-width="2.15" stroke-linejoin="round"/>' +
    '<path d="M48 274 C68 281 82 291 103 298 C124 304 147 296 170 284 C189 274 204 268 222 270 C238 272 254 271 272 261 C285 253 299 258 309 267 C306 275 295 274 286 270 C279 270 275 273 270 274 C252 282 236 284 219 289 C194 297 171 311 145 322 C119 334 98 335 81 339 C65 331 54 310 48 274Z" fill="#b87955" opacity=".29"/>' +
    '<path d="M56 185 C62 157 80 143 102 139 C117 136 124 142 133 145 C169 151 186 140 213 148 C189 151 174 158 153 155 C124 152 108 156 92 167 C75 179 66 195 65 211Z" fill="#f9dab9" opacity=".62"/>' +
    '<path d="M121 183 C118 216 143 237 175 246 C190 251 205 250 219 248 M245 238 Q254 245 255 253 M82 286 Q103 297 121 293" stroke="#a16b50" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
    '<path class="vp-vl-wijsvinger-gewrichten" d="M197 140 Q195 148 201 161 M259 148 Q257 156 260 166" stroke="#a16b50" stroke-width="1.5" fill="none" stroke-linecap="round"/>' +
    '<path d="M307 171 Q317 171 321 177 Q323 184 317 188 Q309 188 304 183 Q301 176 307 171Z M287 247 C295 246 303 251 307 257 C310 263 307 267 301 268 C294 268 287 264 284 259 C281 255 282 249 287 247Z" fill="#f6d2b7" stroke="#a87459" stroke-width="1.1"/></g>';
  s += '<g class="vp-vl-rol" fill="none" stroke="#17703f" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round">' +
    '<path d="M271 203 Q273 183 287 175 M279 175 L287 174 L285 183"/>' +
    '<path d="M308 211 Q305 229 293 237 M301 238 L293 238 L294 229"/></g>';
  s += lbl(213, 59, 'wijs- en middelvinger', 'end', 305, 155) + lbl(172, 370, 'duim', 'end', 294, 259) +
    lbl(501, 112, 'bijbal: voelt zachter', 'start', 392, 143) +
    lbl(501, 181, 'teelbal: glad en stevig', 'start', 390, 201) +
    lbl(501, 246, 'balzak', 'start', 438, 247) +
    T(501, 286, 'Voel één teelbal tegelijk.', 'start', 'vet') +
    T(501, 309, 'Rol hem voorzichtig.', 'start', 'k') +
    T(501, 339, 'Hard knobbeltje of', 'start', 'k') + T(501, 357, 'verandering?', 'start', 'k') +
    T(501, 382, '→ naar de huisarts', 'start', 'vet');
  return s + '</svg>';
}
/* Eigen zijdoorsnede voor tamponinstructie. Voorkant links, onderrug rechts.
   Beeldreferentie: Tsaitgaist/Sciencia58. De clitoris valt buiten dit vereenvoudigde
   beeld zodat de ingang en het kanaal van de vagina volledig zichtbaar zijn. */
/* Zijdoorsnede van het onderlichaam van een vrouw (voorkant links), zonder vagina en baarmoeder.
   Gebruikt door de tampon-tekening en door Geslachtsgemeenschap. */
function vrouwZijBasis() {
  var s = '';
  var voor = 'M202 43 C194 82 195 127 203 161 C211 197 228 235 242 268 C256 299 261 337 257 361 C253 386 242 433 244 504';
  var achter = 'M483 504 C483 481 482 457 486 440 C493 413 513 403 533 378 C559 346 564 315 561 282 C557 239 539 198 527 158 C514 119 508 79 490 43';
  s += '<path class="vp-tz-contour" d="' + voor + ' ' + achter.replace(/^M/, 'L') + 'Z" fill="#edc5a0"/>' +
    '<path d="M239 43 H474 C493 90 496 128 509 167 C522 206 540 252 539 289 C537 332 521 359 494 382 C478 397 458 418 437 424 C407 432 383 421 365 413 C345 404 333 413 314 415 C285 416 271 395 269 367 C268 321 262 283 243 239 C219 186 205 151 210 111 C213 82 226 53 239 43Z" fill="#f7dfb9"/>' +
    '<path d="M247 43 H443 C470 102 478 163 451 199 C432 225 395 228 362 214 C333 201 326 172 291 154 C267 141 250 111 247 43Z" fill="#e7d8b7"/>' +
    '<path d="M207 43 H222 C216 93 218 143 232 181 C246 224 261 239 278 253 L263 263 C245 242 228 217 217 183 C199 138 201 80 207 43Z" fill="#d99476" opacity=".7"/>' +
    '<path d="' + voor + ' ' + achter + '" fill="none" stroke="#ad795b" stroke-width="1.8"/>' +
    '<path d="M447 43 H478 C493 78 500 116 515 156 C528 194 541 240 533 268 C529 281 521 291 510 298 C518 278 518 255 514 232 C508 192 486 142 474 114 C462 86 452 65 447 43Z" fill="#e8c99e"/>';
  [
    'M453 43 H474 Q482 60 486 75 L467 85 Q459 63 453 43Z',
    'M469 93 L491 83 Q499 100 501 117 L481 124Z',
    'M483 132 L503 124 Q508 138 513 155 L496 163Z',
    'M498 172 L516 165 Q522 180 525 192 L510 198Z',
    'M512 207 L528 200 Q533 215 535 228 L522 236Z',
    'M523 245 L536 236 Q537 264 527 276 L519 279 Q525 265 523 245Z'
  ].forEach(function (b) { s += '<path d="' + b + '" fill="#fff1d2" stroke="#c3a17c" stroke-width="1.3"/>'; });
  /* Endeldarm achter het vaginakanaal, plasbuis en blaas ervoor. */
  s += '<path class="vp-tz-endeldarm" d="M447 111 C469 100 487 124 491 151 C492 171 486 186 489 204 C496 223 513 239 509 263 C506 289 496 318 471 342 C451 361 433 375 427 393 C423 405 424 419 414 423 C406 421 408 404 405 392 C400 377 409 353 427 334 C450 308 454 279 449 250 C447 234 439 225 442 199 C446 178 429 168 426 147 C422 128 430 116 447 111Z" fill="#b38e76" stroke="#9e7a65" stroke-width="1.6"/>' +
    '<path d="M438 135 C442 119 468 119 477 137 C486 156 472 173 459 168 C450 165 433 150 438 135Z M467 225 C501 224 501 260 492 288 C482 319 463 337 441 354 C430 365 422 383 420 393 C420 374 429 355 440 343 C463 312 466 281 463 258 C460 245 459 233 467 225Z" fill="#846857" opacity=".65"/>' +
    '<path d="M237 254 C237 241 251 235 263 243 C276 253 296 283 309 307 C318 322 309 332 295 328 C271 320 246 287 237 267Z" fill="#fff1cd" stroke="#b69770" stroke-width="2"/>' +
    '<path class="vp-tz-blaas" d="M283 226 C304 213 334 218 350 235 C373 260 364 289 343 302 C333 309 315 309 304 303 C285 294 266 273 265 253 C264 242 272 232 283 226Z" fill="#dfa54c" stroke="#9c7027" stroke-width="2"/>' +
    '<path d="M282 237 C302 224 325 229 341 243 C356 258 350 283 336 291 C318 303 283 280 277 260 C275 251 276 243 282 237Z" fill="#f8d875"/>' +
    '<path class="vp-tz-plasbuis" d="M321 296 C320 318 303 335 297 354 C294 365 292 374 287 381" stroke="#9c7027" stroke-width="6.4" fill="none" stroke-linecap="round"/>' +
    '<path d="M321 296 C320 318 303 335 297 354 C294 365 292 374 287 381" stroke="#f8dd88" stroke-width="3.3" fill="none" stroke-linecap="round"/>';
  return s;
}
/* baarmoeder met slijmvlies, in dezelfde maat als vrouwZijBasis */
function vrouwZijBaarmoeder() {
  return '<path class="vp-tz-baarmoeder" d="M346 145 C367 146 389 160 400 177 C414 196 428 230 425 253 C424 269 414 280 405 285 C397 289 386 282 388 273 C389 267 390 260 387 252 C379 228 362 214 340 198 C321 184 309 166 321 153 C327 146 336 144 346 145Z" fill="#b94b60" stroke="#93394d" stroke-width="2"/>' +
    '<path d="M341 160 C359 162 382 180 392 199 C403 218 412 242 406 264 Q404 271 401 275" stroke="#e99ea9" stroke-width="5.6" fill="none" stroke-linecap="round"/>';
}
function tamponZijSvg() {
  var s = svgOpen('0 0 720 510', 'Zijdoorsnede met de voorkant links. De vagina ligt tussen blaas en endeldarm. De pijl wijst schuin naar achteren, richting de onderrug. De tampon ligt in de vagina, vóór de baarmoederhals. Het touwtje hangt door de vaginale opening naar buiten.', 'vp-plaat vp-tamponzij');
  s += vrouwZijBasis();
  /* Open doorsnede van het kanaal: geen ander orgaan of label over de ingang. */
  s += '<path class="vp-tz-vagina" d="M294 405 C315 372 342 331 365 299 C378 280 393 267 400 258 C413 259 424 270 420 285 C415 297 400 309 389 325 C365 357 338 394 327 418 Q312 421 294 405Z" fill="#c56c7e" stroke="#9a4c5d" stroke-width="2"/>' +
    '<path class="vp-tz-kanaal" d="M309 408 C327 378 356 334 376 306 C390 286 400 278 407 270" stroke="#f9dbe1" stroke-width="18" fill="none" stroke-linecap="round"/>' +
    vrouwZijBaarmoeder() +
    '<path d="M270 374 C274 378 283 391 286 402 C290 414 295 420 305 421 M328 414 C342 415 350 423 361 424" fill="none" stroke="#b87968" stroke-width="1.7" stroke-linecap="round"/>';
  /* De tampon ligt in het kanaal, met ruimte tot de baarmoederhals.
     Het touwtje volgt datzelfde kanaal en komt uit de vaginale opening. */
  s += '<path class="vp-tz-touwtje" d="M353 343 C343 359 332 373 322 389 C316 398 314 405 309 408 C305 414 306 422 300 429 C296 433 292 432 288 436" fill="none" stroke="#275f9a" stroke-width="2.7" stroke-linecap="round"/>' +
    '<g class="vp-tz-tampon" transform="translate(369 321) rotate(-54.5)"><rect x="-28" y="-9" width="56" height="18" rx="8.5" fill="#fffdf8" stroke="#697382" stroke-width="1.8"/><path d="M-19 -3 H20 M-19 2 H20" fill="none" stroke="#d7dce4" stroke-width="1.1"/></g>';
  s += T(48, 77, '← voorkant', 'start', 'zacht') +
    lbl(153, 241, 'blaas', 'end', 302, 252) + lbl(153, 302, 'schaambeen', 'end', 268, 284) +
    lbl(567, 139, 'baarmoeder', 'start', 363, 170) + lbl(588, 227, 'endeldarm', 'start', 483, 252) +
    lbl(567, 315, 'tampon', 'start', 369, 321) + lbl(567, 356, 'vagina', 'start', 348, 373) +
    lbl(567, 449, 'touwtje', 'start', 298, 431);
  s += pijl(246, 486, 300, 415, '#17703f', 3.8) +
    T(195, 441, 'schuin naar', 'end', 'vet') + T(195, 463, 'je onderrug', 'end', 'vet');
  return s + '</svg>';
}
F.verzorging = function (opt) {
  opt = opt || {};
  var th = opt.thema || 'penis', s;
  if (th === 'penis') return {svg: penisVooraanzichtSvg()};
  if (th === 'vulva') {
    var V = UIT_V, cx = 222;
    s = svgOpen('0 40 760 400', 'De vulva van onderen gezien. Was de schaamlippen van voren naar achteren met lauw water. De vagina maakt zichzelf schoon.');
    s += '<svg x="106.5" y="58" width="231" height="313.5" viewBox="185 70 70 95" overflow="hidden">' + VULVA_CRUK + '</svg>';
    s += lbl(cx - 122, 230, 'binnenste', 'end', V.binnenschaamlippen[0], V.binnenschaamlippen[1] - 8) + '<text class="halo" x="' + (cx - 122) + '" y="248" text-anchor="end">schaamlip</text>';
    s += lbl(cx - 122, 306, 'buitenste', 'end', V.schaamlippen[0], V.schaamlippen[1] + 20) + '<text class="halo" x="' + (cx - 122) + '" y="324" text-anchor="end">schaamlip</text>';
    s += lbl(cx + 124, 262, 'vagina', 'start', V.vaginaopening[0] + 4, V.vaginaopening[1]);
    s += '<path d="M' + (cx + 70) + ' 120 L' + (cx + 70) + ' 340" stroke="#3f78b5" stroke-width="4" marker-end="url(#vpPijlB)"/><defs><marker id="vpPijlB" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#3f78b5"/></marker></defs>';
    s += T(cx + 84, 120, 'van voren', 'start', 'k zacht') + T(cx + 84, 344, 'naar achteren', 'start', 'k zacht');
    s += vak2(440, 70, 300, 150, 'Vulva', ['Spoel met lauw water.', 'Geen zeep, spray of doekjes:', 'die maken de huid droog.']);
    s += vak2(440, 240, 300, 150, 'Vagina', ['Niet van binnen wassen.', 'De vagina maakt zichzelf', 'schoon met afscheiding.'], '#f3f8f3');
    s += '</svg>';
    return {svg: s};
  }
  if (th === 'middelen') {
    function foto(id, alt) {
      return '<img src="beelden/menstruatie/' + id + '.webp" width="416" height="416" decoding="async" alt="' + alt + '">';
    }
    function kaart(naam, beschrijving, inhoud, breed) {
      return '<li class="vp-product' + (breed ? ' vp-product-breed' : '') + '"><figure>' + inhoud +
        '<figcaption><strong>' + naam + '</strong><span>' + beschrijving + '</span></figcaption></figure></li>';
    }
    s = '<div class="vp-producten"><ul class="vp-producten-lijst" role="list" aria-label="Menstruatiemiddelen vergelijken">';
    s += kaart('Maandverband', 'In je onderbroek', foto('maandverband', 'Een wit maandverband met vleugels en een dikke, doorgestikte kern.'));
    s += kaart('Inlegkruisje', 'Dun, voor weinig bloed', foto('inlegkruisje', 'Een smal en dun wit verbandje zonder vleugels.'));
    s += kaart('Menstruatie&shy;ondergoed', 'Wasbaar', foto('menstruatieondergoed', 'Donkerblauwe onderbroek met een zwarte, dikkere laag in het kruis.'));
    s += kaart('Tampon', 'In de vagina, met touwtje', '<div class="vp-product-paar"><div>' +
      foto('tampon-zonder-huls', 'Witte tampon van samengeperst katoen met een blauw touwtje.') + '<span>Zonder huls</span></div><div>' +
      foto('tampon-met-huls', 'Roze inbrenghuls met een smallere drukstang en een wit touwtje.') + '<span>Met huls</span></div></div>', true);
    s += kaart('Menstruatiecup', 'In de vagina, uitwassen', foto('menstruatiecup', 'Een open siliconen bekertje met een ronde rand en een kort steeltje.'), true);
    s += '</ul><p class="bron">AI-gegenereerde productbeelden, niet op schaal.</p></div>';
    return {html: s};
  }
  if (th === 'tampon') return {svg: tamponZijSvg()};
  if (th === 'teelbal') return {svg: teelballenVoelenSvg()};
  if (th === 'borst') {
    s = svgOpen('0 0 760 330', 'Ken je lichaam. Let op veranderingen aan je borsten: een knobbeltje, een deukje in de huid, een tepel die naar binnen trekt, vocht uit de tepel, roodheid. Zie je zo’n verandering, ga dan naar de huisarts.');
    s += vak2(10, 10, 360, 310, 'Kijken en voelen', ['Weet hoe je borsten er', 'normaal uitzien en voelen.', 'Ze veranderen in de puberteit', 'en rond de menstruatie.', 'Dat is normaal.', '', 'Bevolkingsonderzoek:', 'pas vanaf 50 jaar.']);
    s += vak2(390, 10, 360, 310, 'Ga naar de huisarts bij', ['• een knobbeltje dat blijft', '• een deukje in de huid', '• een tepel die naar binnen trekt', '• vocht uit de tepel', '• roodheid of een korstje', '', 'Meestal is het onschuldig.'], '#fff8ee');
    s += '</svg>';
    return {svg: s};
  }
  if (th === 'overgang') {
    s = svgOpen('0 0 760 380', 'Grafiek: rond 45 tot 55 jaar maken de eierstokken steeds minder hormonen. De menstruatie wordt onregelmatig en stopt. De laatste menstruatie heet de menopauze.');
    var x0 = 70, y0 = 230, bx = function (l) { return x0 + (l - 10) * 12; };
    s += '<path d="M' + x0 + ' 40 L' + x0 + ' ' + y0 + ' L' + bx(60) + ' ' + y0 + '" stroke="var(--ol-ink)" stroke-width="2" fill="none"/>';
    for (var l = 10; l <= 60; l += 10) s += T(bx(l), y0 + 22, l + ' jaar', 'middle', 'k zacht');
    s += T(x0 - 8, 30, 'hormonen uit de eierstokken', 'start', 'k zacht');
    s += '<rect x="' + bx(45) + '" y="40" width="' + (bx(55) - bx(45)) + '" height="' + (y0 - 40) + '" fill="#fff3d6"/>' + T((bx(45) + bx(55)) / 2, 60, 'overgang', 'middle', 'vet');
    s += '<path d="M' + bx(10) + ' 210 C' + bx(13) + ' 120 ' + bx(16) + ' 90 ' + bx(20) + ' 86 L' + bx(42) + ' 92 C' + bx(46) + ' 100 ' + bx(50) + ' 160 ' + bx(53) + ' 200 L' + bx(60) + ' 212" stroke="#c9475c" stroke-width="4" fill="none"/>';
    s += '<path d="M' + bx(51) + ' 78 L' + bx(51) + ' ' + y0 + '" stroke="var(--ol-ink)" stroke-width="2" stroke-dasharray="5 4"/>' + T(bx(51) + 6, 96, 'menopauze', 'start', 'k') + T(bx(51) + 6, 116, '(laatste menstruatie)', 'start', 'k zacht');
    s += vak2(10, 270, 740, 100, 'Klachten die kunnen passen bij de overgang', ['opvliegers en zweten · slecht slapen · stemmingswisselingen · onregelmatige menstruatie', 'droge vagina · botten worden zwakker. Niet iedereen heeft er last van.']);
    s += '</svg>';
    return {svg: s};
  }
};
/* Condoomgebruik, in dezelfde anatomische zijdoorsnede als het orgaanschema.
   Volgorde: Sense.info, “Hoe doe je een condoom om?” */
var CONDOOM_STAPPEN = [
  [0, 'Doe het condoom om als de penis stijf is en vóór seksueel contact.'],
  [3, 'Controleer de houdbaarheidsdatum en scheur de verpakking voorzichtig open. Gebruik geen tanden of schaar.'],
  [6, 'Knijp het tuutje dicht zodat er geen lucht in zit. Zet het condoom met de rolrand naar buiten op de eikel.'],
  [9, 'Houd het tuutje dicht en rol het condoom met je andere hand af tot aan de basis. Laat daarna het tuutje los.'],
  [13, 'Bij de zaadlozing gaat het sperma door de plasbuis naar het tuutje. Daar blijft het zitten.'],
  [17.5, 'Houd de rolrand vast bij het terugtrekken, terwijl de penis nog stijf is.'],
  [20.5, 'Haal het condoom voorzichtig af. Zorg dat het sperma in het tuutje blijft.'],
  [23.5, 'Leg een knoop in het open uiteinde. Gooi het gebruikte condoom in de prullenbak, niet in het toilet.']
];
var CONDOOM_DUUR = 29;
function condoomTuut(pinch, vol) {
  var r = lerp(3, 7, Math.max(1 - pinch, vol)), einde = 34;
  return '<g class="vp-cond-tuut"><path d="M-9 -16 Q12 -16 17 ' + f1(-r) + ' Q23 ' + f1(-r - 1) + ' 29 ' + f1(-r) +
    ' Q' + einde + ' ' + f1(-r) + ' ' + einde + ' 0 Q' + einde + ' ' + f1(r) + ' 29 ' + f1(r) + ' Q23 ' + f1(r + 1) + ' 17 ' + f1(r) +
    ' Q12 16 -9 16" fill="#d2eeea" fill-opacity=".72" stroke="#226b69" stroke-width="2.8" stroke-linecap="round"/>' +
    (vol > 0 ? '<ellipse class="vp-cond-vulling" cx="25.5" cy="0" rx="' + f1(5 + 2.8 * vol) + '" ry="' + f1(2.6 + 2.8 * vol) +
      '" fill="#fcfbdd" stroke="#846221" stroke-width="1.25"/>' : '') + '</g>';
}
function condoomLos(t, x, y, hoek) {
  var knopen = zacht(fase(t, 23.5, 25.9)), weg = zacht(fase(t, 26.6, 28.5));
  var lus = lerp(20, 6, knopen);
  var pak = '<g class="vp-cond-los" transform="translate(' + f1(lerp(x, 160, weg)) + ' ' +
    f1(lerp(y, 474, weg)) + ') rotate(' + f1(lerp(hoek, 0, weg)) + ') scale(' + f1(lerp(1, .32, weg)) + ')" opacity="' + f1(1 - weg) + '">' +
    '<path d="M0 -12 C-21 -12 -36 -8 -55 -8 L-69 -12 Q-78 -9 -78 0 Q-78 9 -69 12 L-55 8 C-36 8 -21 12 0 12Z" fill="#d2eeea" stroke="#226b69" stroke-width="2.3"/>' +
    '<ellipse cx="-69" cy="0" rx="6" ry="6" fill="#fcfbdd" stroke="#846221" stroke-width="1.3"/>';
  if (t < 23.5) pak += '<ellipse class="vp-cond-opening" cx="0" cy="0" rx="4" ry="12" fill="#f3faf9" stroke="#226b69" stroke-width="2.1"/>';
  else pak += '<path class="vp-cond-knoop" d="M-10 0 C-8 ' + f1(-lus) + ' ' + f1(lus) + ' ' + f1(-lus) + ' 9 -2 C3 8 -5 5 -10 0 Q-2 2 6 10" fill="none" stroke="#226b69" stroke-width="3.2" stroke-linecap="round"/>';
  return pak + '</g>';
}
function condoomBeeld(t) {
  var e = t < 20.5 ? zacht(fase(t, .35, 2.9)) : 1 - zacht(fase(t, 22.8, 26)),
    penis = penisSvg(e), P = penis.P, pts = P.pts, n = pts.length - 1, w = P.dik, tip = pts[n],
    rad = Math.atan2(tip.ty, tip.tx), hoek = rad * 180 / Math.PI, c = '', pak = '', stroom = '';
  var rol = zacht(fase(t, 9.1, 12.35)), ring = n - 2 - rol * (n - 6), k0 = Math.floor(ring), u = ring - k0;
  var kp = pts[k0], volgend = pts[k0 + 1], rx = lerp(kp.x, volgend.x, u), ry = lerp(kp.y, volgend.y, u);
  var ringHoek = Math.atan2(lerp(kp.ty, volgend.ty, u), lerp(kp.tx, volgend.tx, u)) * 180 / Math.PI;
  if (t >= 3 && t < 7) {
    var open = fase(t, 4.2, 5.6);
    pak = '<g transform="translate(208 150)"><rect x="-29" y="-29" width="58" height="58" rx="6" fill="#3a63b8"/><circle r="17" fill="none" stroke="#7ea0df" stroke-width="4"/>' +
      '<path d="M9 -29 H29 V-9Z" fill="#f7fbff" opacity="' + f1(open) + '"/><path d="M' + f1(11 + 12 * open) + ' ' + f1(-30 - 12 * open) +
      ' h18 v18 z" fill="#3a63b8" opacity="' + f1(open) + '"/></g>';
  }
  var op = penis.plasbuis.match(/ L([\d.]+) ([\d.]+)$/);
  var tx = +op[1], ty = +op[2], weg = zacht(fase(t, 20.5, 22.7));
  if (t >= 5.6 && t < 7.7) {
    var pos = zacht(fase(t, 5.6, 7.7));
    c += '<g transform="translate(' + f1(lerp(208, tx, pos)) + ' ' + f1(lerp(150, ty, pos)) + ') rotate(' + f1(hoek) + ')">' +
      condoomTuut(1, 0) + '<ellipse rx="6" ry="16" fill="#d2eeea" stroke="#226b69" stroke-width="3"/></g>';
  }
  if (t >= 7.7 && t < 22.7) {
    var vol = zacht(fase(t, 15.43, 16.25)), knijp = 1 - fase(t, 12.35, 12.8);
    var ronding = w / 2 + 4, boven = [], onder = [], nx = lerp(kp.nx, volgend.nx, u), ny = lerp(kp.ny, volgend.ny, u);
    function xy(x, y) { return f1(x) + ' ' + f1(y); }
    boven.push(xy(rx + nx * ronding, ry + ny * ronding));
    onder.push(xy(rx - nx * ronding, ry - ny * ronding));
    for (var k = k0 + 1; k <= n; k++) {
      var pp = pts[k];
      boven.push(xy(pp.x + pp.nx * ronding, pp.y + pp.ny * ronding));
      onder.push(xy(pp.x - pp.nx * ronding, pp.y - pp.ny * ronding));
    }
    var kap = xy(tip.x + tip.tx * 31, tip.y + tip.ty * 31);
    var aan = 'M' + boven.join(' L') + ' Q' + kap + ' ' + onder.reverse().join(' L') + 'Z';
    c += '<g class="vp-cond-huls" transform="translate(' + f1(-28 * weg) + ' ' + f1(47 * weg) + ')" opacity="' + f1(1 - fase(weg, .8, 1)) + '">' +
      '<path d="' + aan + '" fill="#c5eee8" fill-opacity=".29" stroke="#226b69" stroke-width="2.7" stroke-linejoin="round"/>' +
      '<g transform="translate(' + f1(tx) + ' ' + f1(ty) + ') rotate(' + f1(hoek) + ')">' + condoomTuut(knijp, vol) + '</g>' +
      '<ellipse class="vp-cond-rolrand" cx="' + f1(rx) + '" cy="' + f1(ry) + '" rx="4.3" ry="' + f1(w / 2 + 5) + '" transform="rotate(' +
      f1(ringHoek) + ' ' + f1(rx) + ' ' + f1(ry) + ')" fill="none" stroke="#226b69" stroke-width="3.2"/>';
    if (t >= 17.5 && t < 20.5) c += '<circle cx="' + f1(rx) + '" cy="' + f1(ry) + '" r="' + f1(w / 2 + 11) + '" fill="none" stroke="#17703f" stroke-width="2.8" stroke-dasharray="6 4"/>';
    c += '</g>';
    if (t < 13 || (t >= 15.43 && t < 17.5)) c += lbl(74, 166, vol > 0 ? 'sperma in het tuutje' : 'tuutje', 'start', tx + tip.tx * 28, ty + tip.ty * 28);
  }
  if (t >= 13.2 && t < 15.82) {
    // De animatie begint bij het spuitkanaal, dus niet in de urineblaas.
    var route = 'M418 248 ' + SPUITKANAAL + ' ' + PLASBUIS_NA_PROSTAAT + ' ' +
      penis.plasbuis.slice(PLASBUIS_IN.length + 1) + ' L' + f1(tx + tip.tx * 25) + ' ' + f1(ty + tip.ty * 25);
    var afstand = fase(t, 13.2, 15.7) * 112;
    stroom = '<g class="vp-cond-stroom"><path d="' + route + '" pathLength="100" stroke="#73551f" stroke-width="5.6" fill="none" stroke-linecap="round" stroke-dasharray="13 140" stroke-dashoffset="' + f1(13 - afstand) + '"/>' +
      '<path d="' + route + '" pathLength="100" stroke="#fff9cd" stroke-width="3.4" fill="none" stroke-linecap="round" stroke-dasharray="13 140" stroke-dashoffset="' + f1(13 - afstand) + '"/></g>';
  }
  if (t >= 22.46) {
    var neer = zacht(fase(t, 22.46, 23.45));
    c += '<g opacity="' + f1(fase(t, 22.46, 22.7)) + '">' + condoomLos(t, lerp(247, 215, neer), lerp(285, 380, neer), lerp(-24, -12, neer)) + '</g>';
    if (t >= 25.2 && t < 26.6) c += lbl(78, 340, 'knoop', 'start', 216, 379);
  }
  if (t >= 26.45) {
    pak += '<g transform="translate(160 484)"><path d="M-21 -25 H21 L16 27 H-16 Z" fill="#c8ced8" stroke="#596574" stroke-width="2"/>' +
      '<rect x="-25" y="-31" width="50" height="7" rx="3" fill="#7e8c9d"/></g>' + T(160, 529, 'prullenbak', 'middle', 'k zacht');
  }
  return {penis: penis.svg, condoom: c, pak: pak, stroom: stroom};
}
F.condoom = function (opt) {
  opt = opt || {};
  var s = svgOpen('64 38 504 501', 'Schematische zijdoorsnede. Het condoom wordt aangebracht, vangt bij zaadlozing het sperma op in het tuutje en wordt afgedaan en dichtgeknoopt.', 'vp-plaat');
  s += manSvg({e: 0}) + '<g class="vp-cond"></g><g class="vp-cond-route"></g><g class="vp-pak"></g></svg>';
  return {svg: s, start: function (root) {
    var svg = q(root, 'svg'), gp = q(svg, '.vp-penis'), gc = q(svg, '.vp-cond'), gr = q(svg, '.vp-cond-route'), gk = q(svg, '.vp-pak'), cap = opt.bijschrift, vorige = -1;
    function tick(t) {
      var stap = 0; CONDOOM_STAPPEN.forEach(function (x, k) { if (t >= x[0]) stap = k; });
      if (stap !== vorige) { vorige = stap; if (cap) cap.textContent = (stap + 1) + '. ' + CONDOOM_STAPPEN[stap][1]; }
      var beeld = condoomBeeld(t);
      gp.innerHTML = beeld.penis;
      gc.innerHTML = beeld.condoom;
      gr.innerHTML = beeld.stroom;
      gk.innerHTML = beeld.pak;
    }
    var sp = speler(root, tick, {duur: CONDOOM_DUUR, stil: 16.3, knop: opt.knop});
    return sp.stop;
  }};
};
/* vrouwencondoom in drie stappen */
F.vrouwencondoom = function (opt) {
  opt = opt || {};
  var st = klem(opt.stap || 1, 1, 3);
  var s = svgOpen('100 20 640 420', ['', 'Stap 1: knijp de binnenste ring samen.', 'Stap 2: duw de binnenste ring met je vinger zo diep mogelijk de vagina in.', 'Stap 3: de buitenste ring blijft buiten en bedekt de schaamlippen.'][st]);
  if (st > 1) s += vrouwZij();
  var zak = 'M322 410 C330 396 338 384 346 372 C364 340 384 304 404 270 L418 278 C400 312 380 346 360 380 C354 392 348 402 344 414 Z';
  if (st === 1) {
    s += '<g transform="translate(420 220)"><path d="M-150 -40 C-60 -50 60 -38 104 -20 C124 -10 124 10 104 20 C60 38 -60 50 -150 40 Z" fill="#f3e9c8" fill-opacity=".7" stroke="#b9a46a" stroke-width="2"/>' +
      '<ellipse cx="-150" cy="0" rx="14" ry="44" fill="none" stroke="#b9a46a" stroke-width="5"/>' +
      '<path d="M96 -20 C80 -20 80 0 96 0 C112 0 112 20 96 20" fill="none" stroke="#b9a46a" stroke-width="5"/>' +
      '<path d="M96 -64 L96 -30 M96 64 L96 30" stroke="#17703f" stroke-width="4" marker-end="url(#vpPijlG3)"/></g>';
    s += T(516, 330, 'binnenste ring samenknijpen', 'middle', 'k') + T(270, 330, 'buitenste ring', 'middle', 'k');
  } else {
    s += '<path d="' + zak + '" fill="#f3e9c8" fill-opacity=".75" stroke="#b9a46a" stroke-width="2"/>';
    s += '<ellipse cx="410" cy="268" rx="5" ry="16" transform="rotate(-58 410 268)" fill="none" stroke="#b9a46a" stroke-width="5"/>';
    if (st === 3) s += '<ellipse cx="333" cy="414" rx="22" ry="6" transform="rotate(-20 333 414)" fill="none" stroke="#b9a46a" stroke-width="6"/>' + lbl(600, 390, 'buitenste ring', 'start', 352, 410);
    else s += '<path d="M260 420 L330 340" stroke="#17703f" stroke-width="4" marker-end="url(#vpPijlG3)"/>';
    s += lbl(600, 230, 'binnenste ring', 'start', 416, 262) + lbl(600, 310, 'vrouwencondoom', 'start', 374, 324);
  }
  s += '<defs><marker id="vpPijlG3" viewBox="0 0 10 10" refX="5" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#17703f"/></marker></defs>';
  s += '</svg>';
  return {svg: s};
};

/* ======================================================================
   Geslachtsgemeenschap in doorsnede (eigen tekening) met de zaadlozing:
   alleen de zaadcellen bewegen. De vrouw ligt op haar rug, het hoofd rechts.
   ====================================================================== */
var GEM_ROUTE = 'M392 292 L404 272 C410 250 403 220 392 199 C380 178 360 163 341 158 C332 156 326 154 324 150 C318 118 336 92 364 88 L368 89';
F.gemeenschap = function (opt) {
  opt = opt || {};
  var s = svgOpen('110 20 830 460', 'Doorsnede van opzij van geslachtsgemeenschap. De stijve penis zit in de vagina. Bij de zaadlozing komt het sperma bij de baarmoedermond. De zaadcellen zwemmen door de baarmoeder naar de eileider, waar een eicel kan zitten.', 'vp-plaat');
  /* de man: dezelfde zijdoorsnede als bij Geslachtsorganen, met erectie, gespiegeld en gedraaid
     zodat de eikel bovenin de vagina ligt */
  var P = penisVorm(1), tip = P.pts[P.pts.length - 1], tp = P.pts[P.pts.length - 2];
  var k = 0.72, doel = {x: 461, y: 294}, hoekDoel = Math.atan2(46, 138), hoekPenis = Math.atan2(tip.y - tp.y, -(tip.x - tp.x));
  var r = (hoekDoel - hoekPenis) * 180 / Math.PI;
  var tf = 'translate(' + doel.x + ' ' + doel.y + ') rotate(' + f1(r) + ') scale(' + (-k) + ' ' + k + ') translate(' + f1(-tip.x) + ' ' + f1(-tip.y) + ')';
  function naar(x, y) { var dx = -(x - tip.x) * k, dy = (y - tip.y) * k, c = Math.cos(r * Math.PI / 180), sn = Math.sin(r * Math.PI / 180); return [doel.x + dx * c - dy * sn, doel.y + dx * sn + dy * c]; }

  /* de vrouw: dezelfde zijdoorsnede als bij de tampon, maar liggend op haar rug.
     Haar vagina ligt in het verlengde van de penis. */
  var sw = 0.9, wtip = {x: 394, y: 288}, wr = 72.6;
  var wtf = 'translate(' + doel.x + ' ' + doel.y + ') rotate(' + wr + ') scale(' + sw + ') translate(' + (-wtip.x) + ' ' + (-wtip.y) + ')';
  function wnaar(x, y) { var dx = (x - wtip.x) * sw, dy = (y - wtip.y) * sw, c = Math.cos(wr * Math.PI / 180), sn = Math.sin(wr * Math.PI / 180); return [doel.x + dx * c - dy * sn, doel.y + dx * sn + dy * c]; }
  var VAG = 'M300 420 L396 286';
  s += '<defs><clipPath id="vpGemVrouw"><rect x="150" y="30" width="460" height="402"/></clipPath>' +
    '<filter id="vpGemRand" x="-10%" y="-10%" width="120%" height="120%"><feMorphology in="SourceAlpha" operator="dilate" radius="2.2" result="dik"/><feFlood flood-color="#3b2a22"/><feComposite in2="dik" operator="in" result="rand"/><feMerge><feMergeNode in="rand"/><feMergeNode in="SourceGraphic"/></feMerge></filter>' +
    '<clipPath id="vpGemClip"><path d="M299 456 L266 433 L382 271 L414 295 Z"/></clipPath></defs>';
  /* eerst de man, daarna de vrouw eroverheen: zo blijft alleen zijn bekken zichtbaar */
  s += '<g transform="' + tf + '">' + manSvg({e: 1}) + '</g>';
  s += '<g transform="' + wtf + '"><g clip-path="url(#vpGemVrouw)">' + vrouwZijBasis();
  /* eileider en eierstok (in werkelijkheid opzij van de baarmoeder) */
  s += '<path d="M324 152 C318 118 336 92 364 88 C384 86 396 98 392 112" stroke="#9a4c5d" stroke-width="10" fill="none" stroke-linecap="round"/><path d="M324 152 C318 118 336 92 364 88 C384 86 396 98 392 112" stroke="#e99ea9" stroke-width="6" fill="none" stroke-linecap="round"/>' +
    '<path d="M392 112 l10 4 M392 112 l6 10 M392 112 l-2 12" stroke="#c56c7e" stroke-width="3.5" stroke-linecap="round"/>' +
    '<ellipse cx="410" cy="132" rx="15" ry="10" transform="rotate(30 410 132)" fill="' + K.eierstok + '" stroke="' + K.eierstokRand + '" stroke-width="2"/>';
  /* vagina, opgerekt rond de penis: donkere wand, lichte holte */
  s += '<path d="' + VAG + '" stroke="#9a4c5d" stroke-width="58" stroke-linecap="round"/><path d="' + VAG + '" stroke="#c56c7e" stroke-width="54" stroke-linecap="round"/><path d="' + VAG + '" stroke="#f9dbe1" stroke-width="40" stroke-linecap="round"/>';
  s += vrouwZijBaarmoeder() + '</g></g>';
  /* de penis opnieuw, in de vagina, met een donkere rand zodat hij los staat van de vaginawand */
  s += '<g transform="' + wtf + '"><g clip-path="url(#vpGemClip)"><g transform="translate(' + wtip.x + ' ' + wtip.y + ') scale(' + (1 / sw) + ') rotate(' + (-wr) + ') translate(' + (-doel.x) + ' ' + (-doel.y) + ')"><g filter="url(#vpGemRand)"><g transform="' + tf + '">' + penisSvg(1).svg + '</g></g></g></g></g>';
  s += '<g transform="' + wtf + '"><path class="vp-route" d="' + GEM_ROUTE + '" fill="none" stroke="none"/><g class="vp-laag"></g>' +
    '<circle cx="368" cy="89" r="7" fill="#fbe9d6" stroke="#c99a70" stroke-width="1.5"/></g>';
  var pk = penisPunten(P), lp = naar(pk.penis.x, pk.penis.y), lb = naar(410, 440);
  function wl(x, y, tekst, a, lx, ly) { var w = wnaar(lx, ly); return lbl(x, y, tekst, a, w[0], w[1]); }
  s += '<g class="vp-namen">' +
    lbl(190, 330, 'penis', 'end', lp[0], lp[1]) + lbl(190, 380, 'balzak', 'end', lb[0], lb[1]) +
    wl(380, 470, 'vagina', 'middle', 350, 406) + wl(560, 80, 'blaas', 'start', 315, 262) + wl(700, 120, 'baarmoeder', 'start', 372, 190) +
    wl(820, 210, 'eileider', 'start', 340, 100) + wl(820, 250, 'eierstok', 'start', 412, 134) + wl(820, 290, 'eicel', 'start', 368, 89) +
    wl(620, 440, 'baarmoedermond', 'start', 404, 272) +
    T(170, 70, 'man', 'start', 'k zacht') + T(820, 380, 'vrouw', 'start', 'k zacht') + '</g>';
  s += '</svg>';
  var STAP = [
    [0, 'De stijve penis zit in de vagina. Het topje van de penis is vlak bij de baarmoedermond.'],
    [2.2, 'Bij de zaadlozing komt het sperma uit de plasbuis. Het komt in de vagina, vlak bij de baarmoedermond.'],
    [4.4, 'De zaadcellen zwemmen door de baarmoedermond de baarmoeder in.'],
    [7.2, 'Verder zwemmen ze naar de eileiders. De meeste halen het niet.'],
    [10.2, 'Zit er een eicel in de eileider, dan kan één zaadcel hem bevruchten. Zie ook: Bevruchting.']
  ];
  return {svg: s, start: function (root) {
    var svg = q(root, 'svg'), laag = q(svg, '.vp-laag'), route = q(svg, '.vp-route'), L = route.getTotalLength(), cap = opt.bijschrift, vorige = -1;
    var N = 14, cellen = [];
    for (var i = 0; i < N; i++) {
      var g = document.createElementNS('http://www.w3.org/2000/svg', 'g');
      g.innerHTML = '<path d="M0 0 q-5 -3 -10 0 t-8 0" stroke="#4a5160" stroke-width="1.2" fill="none"/><ellipse cx="2" cy="0" rx="3" ry="2.2" fill="#fff" stroke="#4a5160" stroke-width="1.2"/>';
      laag.appendChild(g); cellen.push(g);
    }
    var plas = document.createElementNS('http://www.w3.org/2000/svg', 'ellipse');
    plas.setAttribute('fill', '#fffdf4'); plas.setAttribute('stroke', '#d9cfa8'); plas.setAttribute('transform', 'rotate(-54 394 286)');
    laag.insertBefore(plas, laag.firstChild);
    function tick(t) {
      var stap = 0; STAP.forEach(function (x, k) { if (t >= x[0]) stap = k; });
      if (stap !== vorige) { vorige = stap; if (cap) cap.textContent = (stap + 1) + '. ' + STAP[stap][1]; }
      var sp = fase(t, 2.2, 3.6) * (1 - 0.6 * fase(t, 6, 9));
      plas.setAttribute('cx', '394'); plas.setAttribute('cy', '286'); plas.setAttribute('rx', f1(2 + 12 * sp)); plas.setAttribute('ry', f1(1 + 6 * sp)); plas.setAttribute('opacity', sp > 0.01 ? '.95' : '0');
      cellen.forEach(function (c, k) {
        var ver = [1, 0.97, 0.9, 0.8, 0.72, 0.62, 0.55, 0.47, 0.4, 0.33, 0.28, 0.22, 0.16, 0.1][k];
        var p = fase(t, 4.2 + k * 0.12, 11) * ver;
        if (t < 3.4) { c.setAttribute('opacity', 0); return; }
        var pt = route.getPointAtLength(p * L), pv = route.getPointAtLength(Math.max(0, p * L - 2));
        var a = Math.atan2(pt.y - pv.y, pt.x - pv.x) * 180 / Math.PI;
        var jx = p < 0.02 ? (k % 4 - 1.5) * 4 : 0, jy = p < 0.02 ? (k % 3 - 1) * 3 : 0;
        c.setAttribute('opacity', 1);
        c.setAttribute('transform', 'translate(' + f1(pt.x + jx) + ' ' + f1(pt.y + jy) + ') rotate(' + f1(a) + ') scale(.9)');
      });
    }
    var sp = speler(root, tick, {duur: 13, stil: 11.5, knop: opt.knop});
    return sp.stop;
  }};
};

/* maakt id's in een tekening uniek (hier worden geen id's gebruikt, maar de app verwacht de functie) */
function uniek(html) { return html; }

window.VP = {fig: F, speler: speler, uniek: uniek, MINDER: MINDER, delen: {vrouw: VROUW_DELEN, man: MAN_DELEN, uitwendig: UIT_DELEN}, klem: klem};
})();
