/* Bloedsomlooplab – de hartdoorsnede (TK.fig.hart), op een lichte achtergrond.
   Het beeld is hart-v3.jpg: een AI-beeld dat JT als uitgangspunt koos, zonder labels en zonder kleppen
   (gemaakt met bronnen/bloedsomlooplab/maak-hart.py). Deze code tekent dat beeld op een canvas en
   - laat boezems en kamers echt samentrekken (het beeld wordt plaatselijk vervormd);
   - tekent de kleppen erover en laat ze open en dicht gaan;
   - zet er een svg overheen met namen, stroompijlen, klikgebieden en de bloedcel;
   - toont bij de hartslag een hartfilmpje dat meeloopt.
   Alle coördinaten zijn pixels van het oorspronkelijke beeld (1159 x 1358).

   opt.hl: delen die oplichten; opt.namen (standaard aan); opt.cyclus: hartslag animeren;
   opt.route: een bloedcel volgt de weg door het hart; opt.klik: delen klikbaar; opt.letters: P, QRS en T bij het hartfilmpje. */
(function () {
'use strict';
var TK = window.TK, D = window.HART_DATA;
if (!TK || !D) return;
var F = TK.fig, DELEN = F.HART_DELEN, zacht = TK.zacht, klem = TK.klem, opLijn = TK.opLijn, ecg = TK.ecg;
var VB = [-100, 80, 1350, 1225];              // het zichtbare deel: het hart met links en rechts ruimte voor de namen
var RIJK = 'var(--rijk)', ARM = 'var(--arm)';

/* ---------- beelden (één keer laden, gedeeld door alle harttekeningen op de pagina) ---------- */
var beeld = new Image(), kleppen = new Image(), wachters = [];
function klaar() { return beeld.complete && beeld.naturalWidth > 0; }
function bijLaden() { var w = wachters.slice(); w.forEach(function (f) { f(); }); }
beeld.onload = bijLaden; kleppen.onload = bijLaden;
beeld.src = 'hart-v3.jpg'; kleppen.src = 'hart-v3-kleppen.png';

/* ---------- samentrekken: verplaatsing op een grof raster ---------- */
var NX = D.nx, NY = D.ny, ST = D.stap;
function verplaats(x, y, a, v) {   // punt (x, y) bij boezemkracht a en kamerkracht v (elk 0 tot 1)
  var gx = (x - D.x0) / ST, gy = (y - D.y0) / ST;
  if (gx < 0 || gy < 0 || gx >= NX - 1 || gy >= NY - 1) return [x, y];
  var i = Math.floor(gx), j = Math.floor(gy), fx = gx - i, fy = gy - j, k = (j * NX + i) * 2, o = NX * 2;
  function mix(A, c) { return (A[k + c] * (1 - fx) + A[k + 2 + c] * fx) * (1 - fy) + (A[k + o + c] * (1 - fx) + A[k + o + 2 + c] * fx) * fy; }
  return [x + a * mix(D.boezems, 0) + v * mix(D.kamers, 0), y + a * mix(D.boezems, 1) + v * mix(D.kamers, 1)];
}

/* ---------- kleppen ---------- */
/* hartkleppen: per klep twee slippen. schar = waar de slip vastzit, punt = de vrije rand als de klep dicht is,
   open = hoeveel graden de slip wegdraait als de klep opengaat, kort = hoeveel korter hij dan lijkt */
var HARTKLEP = [
  {schar: [243, 803], punt: [366, 826], open: 52, kort: 0.80, bol: -22},
  {schar: [400, 708], punt: [370, 826], open: -30, kort: 0.92, bol: 14},
  {schar: [606, 690], punt: [694, 776], open: 44, kort: 0.82, bol: -16},
  {schar: [777, 690], punt: [698, 776], open: -44, kort: 0.82, bol: 16}
];
/* halvemaanvormige kleppen: het donkere gat dat je ziet als ze open zijn */
var GAT = [{c: [478, 580], rx: 43, ry: 33, kleur: '#06143a'}, {c: [571, 689], rx: 36, ry: 25, kleur: '#3d0508'}];

/* ---------- klikgebieden ---------- */
var ZONES = [
  ['wand', ['M790 690 L835 740 L880 830 L908 930 L905 1030 L870 1120 L810 1195 L762 1160 L800 1105 L832 1045 L848 950 L838 850 L808 760 L775 705 Z']],
  ['bovenste-holle-ader', ['M214 235 L240 208 L295 208 L320 235 L322 400 L335 450 L300 438 L235 468 L205 470 L213 400 Z']],
  ['onderste-holle-ader', ['M215 965 L240 985 L290 1035 L328 1080 L326 1232 L300 1256 L250 1259 L220 1235 Z']],
  ['aorta', ['M372 545 L355 460 L358 380 L385 300 L402 240 L392 125 L440 104 L470 160 L500 100 L552 96 L562 150 L600 114 L642 126 L618 206 L680 236 L718 286 L730 340 L700 334 L640 318 L560 345 L500 390 L450 460 L430 540 L400 562 Z']],
  ['longslagader', ['M425 558 L442 478 L492 398 L562 348 L682 318 L800 338 L822 362 L820 420 L796 440 L700 414 L610 430 L555 480 L528 558 L480 536 Z']],
  ['longader', ['M775 472 L858 438 L892 452 L896 502 L908 526 L908 576 L882 592 L800 592 L784 540 Z', 'M130 548 L180 534 L216 556 L212 600 L150 606 Z']],
  ['rechterboezem', ['M235 470 L300 440 L345 500 L385 590 L398 690 L385 740 L340 760 L280 775 L245 790 L215 740 L205 650 L210 560 Z']],
  ['linkerboezem', ['M575 470 L640 435 L720 440 L775 490 L800 560 L805 640 L770 690 L700 712 L625 690 L585 640 L565 560 Z']],
  ['rechterkamer', ['M250 812 L330 792 L395 752 L402 700 L408 640 L432 602 L520 602 L525 700 L522 800 L552 900 L600 1000 L602 1085 L540 1085 L440 1050 L350 990 L290 920 L255 862 Z']],
  ['linkerkamer', ['M615 702 L700 722 L775 702 L800 760 L830 850 L840 950 L820 1050 L790 1110 L750 1115 L700 1060 L650 980 L600 880 L560 790 L545 740 L575 722 Z']],
  ['hartklep', ['M228 800 L262 762 L372 736 L392 690 L416 690 L420 790 L392 858 L300 838 Z', 'M592 674 L700 700 L790 670 L788 728 L712 806 L680 806 L612 732 Z']],
  ['halvemaanklep', ['M478 524 C512 524 534 548 534 582 C534 612 512 632 478 632 C444 632 420 612 420 582 C420 548 444 524 478 524 Z', 'M571 648 C600 648 620 666 620 690 C620 714 600 730 571 730 C542 730 522 714 522 690 C522 666 542 648 571 648 Z']]
];

/* ---------- de weg van een bloedcel door het hart ---------- */
var HART_ROUTE = [
  ['bovenste-holle-ader', [[265, 225], [268, 330], [276, 440]]],
  ['rechterboezem', [[276, 440], [286, 560], [312, 690], [352, 806]]],
  ['rechterkamer', [[352, 806], [372, 890], [432, 990], [506, 1040], [500, 930], [472, 800], [462, 680], [478, 596]]],
  ['longslagader', [[478, 596], [490, 500], [542, 420], [640, 372], [730, 370], [800, 384]]],
  ['longader', [[892, 548], [845, 566], [800, 592]]],
  ['linkerboezem', [[800, 592], [730, 612], [700, 690], [698, 770]]],
  ['linkerkamer', [[698, 770], [720, 880], [700, 1000], [650, 940], [600, 800], [573, 706]]],
  ['aorta', [[573, 706], [556, 640], [500, 560], [410, 500], [386, 400], [432, 292], [540, 236], [640, 242], [702, 304]]]
];
TK.HART_ROUTE = HART_ROUTE;

/* ---------- namen ---------- */
/* [regels, x, y, uitlijning, [lijn van, naar ...]] */
var NAMEN = [
  [['bovenste', 'holle ader'], -88, 150, 'start', [[118, 178, 246, 246]]],
  [['rechter-', 'boezem'], -88, 560, 'start', [[78, 580, 282, 610]]],
  [['halvemaan-', 'vormige', 'kleppen'], -88, 668, 'start', [[122, 700, 452, 588], [122, 716, 546, 692]]],
  [['hartklep'], -88, 842, 'start', [[82, 830, 300, 808]]],
  [['rechter-', 'kamer'], -88, 940, 'start', [[70, 960, 400, 962]]],
  [['onderste', 'holle ader'], -88, 1150, 'start', [[118, 1178, 250, 1170]]],
  [['aorta'], 1008, 262, 'start', [[998, 250, 622, 250]]],
  [['longslagader'], 1008, 376, 'start', [[998, 364, 666, 364]]],
  [['longaders'], 1008, 512, 'start', [[998, 500, 880, 474], [998, 500, 894, 548]]],
  [['linker-', 'boezem'], 1008, 612, 'start', [[998, 628, 742, 630]]],
  [['hartklep'], 1008, 772, 'start', [[998, 760, 740, 742]]],
  [['linker-', 'kamer'], 1008, 892, 'start', [[998, 908, 756, 918]]],
  [['dikke', 'wand'], 1008, 1040, 'start', [[998, 1056, 880, 1030]]]
];

function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;'); }

F.hart = function (opt) {
  opt = opt || {};
  var hl = opt.hl || [];
  var alt = opt.alt || 'Doorsnede van het hart, van voren gezien. Links in het beeld zit de rechterhelft van het hart met zuurstofarm bloed (blauw): de rechterboezem en de rechterkamer. Rechts in het beeld de linkerboezem en de linkerkamer met zuurstofrijk bloed (rood) en een dikke wand. Tussen boezem en kamer zitten hartkleppen. Waar het bloed de kamers verlaat, zitten halvemaanvormige kleppen.';
  var s = '<div class="hartv3"><div class="hv-beeld"><canvas class="hv-canvas" aria-hidden="true"></canvas>';
  s += '<svg class="tk hart hv-svg' + (opt.namen === false ? ' zonder-namen' : '') + (opt.klik ? ' klik' : '') + '" viewBox="' + VB.join(' ') + '" role="img" aria-label="' + esc(alt) + '">';
  s += '<defs><marker id="hv-punt" viewBox="0 0 10 10" refX="6" refY="5" markerWidth="3.4" markerHeight="3.4" orient="auto"><path d="M0 0 L10 5 L0 10 Z" fill="#fff" stroke="#111" stroke-width="1"/></marker></defs>';
  // klikgebieden
  ZONES.forEach(function (z) {
    var id = z[0];
    s += '<g class="hd' + (hl.indexOf(id) >= 0 ? ' hl' : '') + '" data-id="' + id + '"' + (opt.klik ? ' tabindex="0" role="button" aria-label="' + esc(DELEN[id].naam) + '"' : '') + '>' +
      z[1].map(function (d) { return '<path class="zone" d="' + d + '"/>'; }).join('') + '</g>';
  });
  // stroompijlen (voor de hartslag): eerst een donkere rand, daarover de witte streepjes
  function stroom(n, lijnen) {
    return '<g class="stroom s' + n + '">' + lijnen.map(function (d) { return '<path class="rand" d="' + d + '"/><path class="streep" d="' + d + '" marker-end="url(#hv-punt)"/>'; }).join('') + '</g>';
  }
  s += '<g class="stromen" aria-hidden="true">' +
    stroom('A', ['M296 620 C304 720 324 800 362 900', 'M690 590 C690 670 696 740 698 850']) +
    stroom('B', ['M470 930 C452 820 452 700 478 600 C500 500 566 416 680 376', 'M704 980 C640 920 600 810 574 706 C566 676 558 652 548 632', 'M408 500 C388 390 452 286 580 248']) +
    stroom('C', ['M265 250 C265 350 270 450 286 570', 'M270 1236 L270 1050', 'M884 470 C850 488 790 512 728 544', 'M898 550 C870 560 824 590 772 616']) +
    '</g>';
  // namen
  s += '<g class="nm">';
  NAMEN.forEach(function (n) {
    n[4].forEach(function (l) { s += '<path class="wijs-r" d="M' + l[0] + ' ' + l[1] + ' L' + l[2] + ' ' + l[3] + '"/><path class="wijs-w" d="M' + l[0] + ' ' + l[1] + ' L' + l[2] + ' ' + l[3] + '"/><circle class="wijs-b" cx="' + l[2] + '" cy="' + l[3] + '" r="9"/>'; });
    n[0].forEach(function (t, i) { s += '<text x="' + n[1] + '" y="' + (n[2] + i * 44) + '" text-anchor="' + n[3] + '">' + t + '</text>'; });
  });
  s += '</g>';
  s += '<g class="cel" transform="translate(-200 -200)"><circle r="21" fill="#fff" stroke="#111" stroke-width="3"/><circle class="cel-in" r="14" fill="' + ARM + '"/></g>';
  s += '</svg></div>';
  if (opt.cyclus || opt.route) s += '<p class="hv-fase" aria-hidden="true"></p>';
  if (opt.cyclus) {
    // hartfilmpje: één hartslag, met de drie fasen eronder
    var X0 = 30, XW = 540, Y0 = 92, YH = 62, d = '', i;
    for (i = 0; i <= 270; i++) d += (i ? 'L' : 'M') + (X0 + i / 270 * XW).toFixed(1) + ' ' + (Y0 - ecg(i / 270) * YH).toFixed(1);
    var banden = [['A', 0, 0.15, 'boezems'], ['B', 0.15, 0.5, 'kamers trekken samen'], ['C', 0.5, 1, 'hart ontspant']];
    s += '<svg class="tk hv-ecg' + (opt.letters ? ' letters' : '') + '" viewBox="0 0 600 170" role="img" aria-label="Hartfilmpje van één hartslag. Een kleine bult: de boezems trekken samen. Een hoge piek: de kamers beginnen samen te trekken. Een brede bult: de kamers ontspannen weer. Daarna is de lijn vlak: het hart ontspant en vult zich met bloed. Een streepje loopt mee met de animatie.">';
    banden.forEach(function (b) {
      var x = X0 + b[1] * XW, w = (b[2] - b[1]) * XW;
      s += '<g class="band b' + b[0] + '"><rect x="' + x + '" y="14" width="' + w + '" height="146" rx="6"/>' +
        '<text class="vet" x="' + (x + 8) + '" y="152">' + b[0] + '</text><text class="k" x="' + (x + 24) + '" y="152">' + b[3] + '</text></g>';
    });
    s += '<path d="M' + X0 + ' ' + Y0 + ' H' + (X0 + XW) + '" stroke="var(--ol-line)" stroke-width="1.5"/>';
    s += '<path class="lijn-ecg" d="' + d + '"/>';
    s += '<g class="ltr"><text class="k vet" x="' + (X0 + 0.07 * XW) + '" y="72" text-anchor="middle">P</text><text class="k vet" x="' + (X0 + 0.215 * XW) + '" y="34" text-anchor="start">QRS</text><text class="k vet" x="' + (X0 + 0.40 * XW) + '" y="66" text-anchor="middle">T</text></g>';
    s += '<g class="wijzer"><path d="M0 16 V132" stroke="var(--ol-ink)" stroke-width="2"/><circle class="stip" r="6" cy="' + Y0 + '" fill="var(--rijk)" stroke="#fff" stroke-width="2"/></g>';
    s += '<text class="k zacht" x="' + (X0 + XW) + '" y="12" text-anchor="end">hartfilmpje van één hartslag</text></svg>';
  }
  s += '</div>';

  return {svg: s, start: function (root) {
    var doos = root.querySelector('.hv-beeld'), cv = root.querySelector('.hv-canvas'), ctx = cv.getContext('2d');
    var svg = root.querySelector('svg.hart'), fase = root.querySelector('.hv-fase') || {textContent: ''};
    var cel = svg.querySelector('.cel'), celIn = svg.querySelector('.cel-in');
    var st = {A: svg.querySelector('.sA'), B: svg.querySelector('.sB'), C: svg.querySelector('.sC')};
    var wijzer = root.querySelector('.hv-ecg .wijzer'), stip = root.querySelector('.hv-ecg .stip'), banden = {};
    ['A', 'B', 'C'].forEach(function (n) { banden[n] = root.querySelector('.hv-ecg .b' + n); });
    var stand = {hk: 1, hm: 0, a: 0, v: 0}, weg = false;

    function maat() {   // het canvas wordt niet groter dan nodig (hooguit 1000 pixels breed): tekenen moet vlot blijven
      var b = doos.clientWidth; if (!b) return false;
      var dpr = Math.min(2, window.devicePixelRatio || 1, 1000 / b), w = Math.round(b * dpr), h = Math.round(w * VB[3] / VB[2]);
      if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; }
      return true;
    }
    /* één driehoek van het beeld, van (u, v) in het beeld naar (x, y) op het canvas */
    function driehoek(x0, y0, x1, y1, x2, y2, u0, v0, u1, v1, u2, v2) {
      var den = (u1 - u0) * (v2 - v0) - (u2 - u0) * (v1 - v0); if (!den) return;
      var a = ((x1 - x0) * (v2 - v0) - (x2 - x0) * (v1 - v0)) / den, c = ((x2 - x0) * (u1 - u0) - (x1 - x0) * (u2 - u0)) / den;
      var b = ((y1 - y0) * (v2 - v0) - (y2 - y0) * (v1 - v0)) / den, dd = ((y2 - y0) * (u1 - u0) - (y1 - y0) * (u2 - u0)) / den;
      var e = x0 - a * u0 - c * v0, f = y0 - b * u0 - dd * v0;
      var mx = (x0 + x1 + x2) / 3, my = (y0 + y1 + y2) / 3, r = 1.06;   // iets ruimer, zodat er geen naden tussen de driehoeken komen
      ctx.save(); ctx.beginPath();
      ctx.moveTo(mx + (x0 - mx) * r, my + (y0 - my) * r); ctx.lineTo(mx + (x1 - mx) * r, my + (y1 - my) * r); ctx.lineTo(mx + (x2 - mx) * r, my + (y2 - my) * r);
      ctx.closePath(); ctx.clip(); ctx.transform(a, b, c, dd, e, f); ctx.drawImage(beeld, 0, 0); ctx.restore();
    }
    function teken() {
      if (weg || !maat()) return;
      var k = cv.width / VB[2], a = stand.a, v = stand.v, i, j;
      ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.fillStyle = '#fbfcfe'; ctx.fillRect(0, 0, cv.width, cv.height);
      if (!klaar()) return;
      function X(x) { return (x - VB[0]) * k; } function Y(y) { return (y - VB[1]) * k; }
      ctx.drawImage(beeld, X(D.x0), Y(D.y0), D.w * k, D.h * k);
      if (a > 0.004 || v > 0.004) {
        var P = new Float32Array(NX * NY * 2), M = new Uint8Array(NX * NY), BZ = D.boezems, KM = D.kamers;
        for (j = 0; j < NY; j++) for (i = 0; i < NX; i++) {
          var n = (j * NX + i) * 2, dx = a * BZ[n] + v * KM[n], dy = a * BZ[n + 1] + v * KM[n + 1];
          P[n] = X(D.x0 + i * ST + dx); P[n + 1] = Y(D.y0 + j * ST + dy); M[j * NX + i] = Math.abs(dx) + Math.abs(dy) > 0.35 ? 1 : 0;
        }
        for (j = 0; j < NY - 1; j++) for (i = 0; i < NX - 1; i++) {
          var q0 = j * NX + i, q1 = q0 + 1, q2 = q0 + NX, q3 = q2 + 1;
          if (!(M[q0] || M[q1] || M[q2] || M[q3])) continue;
          var u0 = i * ST, v0 = j * ST, u1 = u0 + ST, v1 = v0 + ST;
          driehoek(P[q0 * 2], P[q0 * 2 + 1], P[q1 * 2], P[q1 * 2 + 1], P[q2 * 2], P[q2 * 2 + 1], u0, v0, u1, v0, u0, v1);
          driehoek(P[q1 * 2], P[q1 * 2 + 1], P[q3 * 2], P[q3 * 2 + 1], P[q2 * 2], P[q2 * 2 + 1], u1, v0, u1, v1, u0, v1);
        }
      }
      ctx.setTransform(k, 0, 0, k, -VB[0] * k, -VB[1] * k);
      // halvemaanvormige kleppen: het gat, en daarover de twee helften die opzij schuiven
      var hm = stand.hm;
      GAT.forEach(function (g) {
        if (hm < 0.02) return;
        var c = verplaats(g.c[0], g.c[1], a, v);
        ctx.save(); ctx.globalAlpha = Math.min(1, hm * 1.3); ctx.fillStyle = g.kleur;
        ctx.beginPath(); ctx.ellipse(c[0], c[1], g.rx, g.ry, 0, 0, Math.PI * 2); ctx.fill(); ctx.restore();
      });
      if (kleppen.complete && kleppen.naturalWidth) Object.keys(D.slippen).forEach(function (naam) {
        var sl = D.slippen[naam], h = verplaats(sl.schar[0], sl.schar[1], a, v);
        ctx.save(); ctx.translate(h[0], h[1]); ctx.scale(1 - 0.66 * hm, 1 - 0.1 * hm);
        ctx.drawImage(kleppen, sl.sx, sl.sy, sl.w, sl.h, sl.x - sl.schar[0], sl.y - sl.schar[1], sl.w, sl.h); ctx.restore();
      });
      // hartkleppen: twee slippen per klep
      HARTKLEP.forEach(function (s) {
        var h = verplaats(s.schar[0], s.schar[1], a, v), o = stand.hk;
        var dx = s.punt[0] - s.schar[0], dy = s.punt[1] - s.schar[1], hoek = o * s.open * Math.PI / 180, sch = 1 - (1 - s.kort) * o;
        var px = (dx * Math.cos(hoek) - dy * Math.sin(hoek)) * sch, py = (dx * Math.sin(hoek) + dy * Math.cos(hoek)) * sch;
        var len = Math.hypot(px, py), nx = -py / len, ny = px / len, bol = s.bol * (1 - 0.5 * o);
        var mx = h[0] + px * 0.5 + nx * bol, my = h[1] + py * 0.5 + ny * bol, tx = h[0] + px, ty = h[1] + py;
        var dik = 11;
        ctx.beginPath();
        ctx.moveTo(h[0] - nx * dik, h[1] - ny * dik);
        ctx.quadraticCurveTo(mx - nx * dik * 0.7, my - ny * dik * 0.7, tx, ty);
        ctx.quadraticCurveTo(mx + nx * dik * 0.7, my + ny * dik * 0.7, h[0] + nx * dik, h[1] + ny * dik);
        ctx.closePath();
        var gr = ctx.createLinearGradient(h[0], h[1], tx, ty);
        gr.addColorStop(0, '#e9c9b6'); gr.addColorStop(0.55, '#fbeee3'); gr.addColorStop(1, '#f1d9c8');
        ctx.fillStyle = gr; ctx.strokeStyle = '#8e5a4c'; ctx.lineWidth = 2.5; ctx.lineJoin = 'round';
        ctx.shadowColor = 'rgba(0,0,0,.45)'; ctx.shadowBlur = 8; ctx.fill(); ctx.shadowBlur = 0; ctx.stroke();
      });
    }
    /* stand van de kleppen: hk 0 = dicht, 1 = open; hm idem; boezem en kamer: hoe ver ze zijn samengetrokken (0 tot 1) */
    function standen(hk, hm, boezem, kamer) { stand.hk = hk; stand.hm = hm; stand.a = boezem || 0; stand.v = kamer || 0; teken(); }

    wachters.push(teken);
    var kijk = window.ResizeObserver ? new ResizeObserver(teken) : null;
    if (kijk) kijk.observe(doos); else window.addEventListener('resize', teken);
    function opruimen() { weg = true; var i = wachters.indexOf(teken); if (i >= 0) wachters.splice(i, 1); if (kijk) kijk.disconnect(); else window.removeEventListener('resize', teken); }

    standen(1, 0, 0, 0);
    var api = {standen: standen, fase: fase, teken: teken};
    if (opt.cyclus) {
      /* één hartslag: A 0–0,15 · B 0,15–0,5 · C 0,5–1 (deel van de periode) */
      api.periode = function () { return 60 / (opt.bpm ? opt.bpm() : 60) * (typeof opt.traag === 'function' ? opt.traag() : 1); };
      api.zetFase = function (f) {
        var hk, hm, b = 0, k = 0, naam;
        if (f < 0.15) { hk = 1; hm = 0; b = Math.sin(f / 0.15 * Math.PI); naam = 'A'; }
        else if (f < 0.5) { var u = (f - 0.15) / 0.35; hk = 1 - zacht(u * 5); hm = zacht((u - 0.12) * 5) * (u < 0.9 ? 1 : 1 - (u - 0.9) * 10); k = Math.sin(u * Math.PI); naam = 'B'; }
        else { var w = (f - 0.5) / 0.5; hm = 0; hk = zacht(w * 4); naam = 'C'; }
        standen(hk, Math.max(0, hm), b, k);
        Object.keys(st).forEach(function (n) {
          st[n].style.opacity = n === naam ? 1 : 0;
          Array.prototype.forEach.call(st[n].querySelectorAll('.streep'), function (p) { p.style.strokeDashoffset = (-f * 420).toFixed(1); });
        });
        var titels = {A: 'A · De boezems trekken samen', B: 'B · De kamers trekken samen', C: 'C · Het hart ontspant'};
        fase.textContent = titels[naam];
        if (wijzer) {
          wijzer.setAttribute('transform', 'translate(' + (30 + f * 540).toFixed(1) + ' 0)');
          stip.setAttribute('cy', (92 - ecg(f) * 62).toFixed(1));
          Object.keys(banden).forEach(function (n) { if (banden[n]) banden[n].classList.toggle('nu', n === naam); });
        }
        if (opt.opFase && api._laatst !== naam) { api._laatst = naam; opt.opFase(naam); }
        return naam;
      };
      api.zetFase(0.05);
    }
    if (opt.route) {
      api.route = function (f) {   // f van 0 tot 1 over de hele weg
        var n = HART_ROUTE.length, i = Math.min(n - 1, Math.floor(f * n)), u = f * n - i;
        var p = opLijn(HART_ROUTE[i][1], u), id = HART_ROUTE[i][0];
        cel.setAttribute('transform', 'translate(' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + ')');
        celIn.setAttribute('fill', DELEN[id].o2 === 'rijk' ? RIJK : ARM);
        // de aorta loopt een stukje achter de longslagader langs: de bloedcel is daar half doorzichtig
        cel.style.opacity = id === 'aorta' && u > 0.1 && u < 0.36 ? 0.45 : 1;
        Array.prototype.forEach.call(svg.querySelectorAll('.hd'), function (e) { e.classList.toggle('hl', e.getAttribute('data-id') === id); });
        var hk = (id === 'rechterboezem' || id === 'linkerboezem') ? 1 : 0, hm = (id === 'longslagader' || id === 'aorta' || (id.indexOf('kamer') > 0 && u > 0.7)) ? 1 : 0;
        standen(hk || (id.indexOf('kamer') > 0 && u < 0.2) ? 1 : 0, hm, 0, 0);
        fase.textContent = (i + 1) + ' · ' + DELEN[id].naam + (id === 'longslagader' ? ' → naar de longen' : id === 'longader' ? ' ← van de longen' : '');
        return id;
      };
    }
    root._hart = api;
    /* de pauzeknop van de speler komt rechtsonder in het beeld: rechtsboven staat hij op een telefoon over het woord 'aorta' */
    function knopInBeeld() { var k = root.querySelector('.speel'); if (k && k.parentNode !== doos) doos.appendChild(k); }
    if (opt.cyclus && opt.speel !== false) {
      var fT = 0;
      var sp = TK.speler(root, function (t, dt) { fT = (fT + dt / api.periode()) % 1; api.zetFase(fT); }, {stil: 0});
      api.speler = sp; knopInBeeld(); return function () { sp.stop(); opruimen(); };
    }
    if (opt.route && opt.speel !== false) {
      var sp2 = TK.speler(root, function (t) { api.route((t % 16) / 16); }, {duur: 16, stil: 15.9});
      knopInBeeld(); return function () { sp2.stop(); opruimen(); };
    }
    return opruimen;
  }};
};
})();
