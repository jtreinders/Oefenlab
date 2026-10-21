/* Bloedsomlooplab – tekeningen (eigen werk, inline SVG) en een kleine afspeler voor animaties.
   Elke tekening: TK.fig.naam(opties) → {svg:'<svg…>', start:function(root){… return stopFunctie}} */
(function () {
'use strict';
var RIJK = 'var(--rijk)', ARM = 'var(--arm)';
var MINDER = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- afspeler ---------- */
/* maakt (of gebruikt) een afspeelknop in root; tick(t) krijgt de tijd in seconden.
   opt.duur: na zoveel seconden stopt hij en wordt de knop "opnieuw". Zonder duur loopt hij door. */
function speler(root, tick, opt) {
  opt = opt || {};
  var knop = opt.knop || root.querySelector(':scope > .speel');
  if (!knop) { knop = document.createElement('button'); knop.className = 'speel'; knop.type = 'button'; root.appendChild(knop); }
  var t = 0, laatst = null, loopt = !MINDER, klaar = false, raf = 0, weg = false;
  function zet() {
    var s = klaar ? '↻' : loopt ? '❚❚' : '▶';
    knop.textContent = s;
    knop.setAttribute('aria-label', klaar ? 'Opnieuw afspelen' : loopt ? 'Pauze' : 'Afspelen');
    if (opt.opZet) opt.opZet(loopt, klaar);
  }
  function frame(nu) {
    if (weg) return;
    if (laatst == null) laatst = nu;
    var dt = Math.max(0, Math.min(0.1, (nu - laatst) / 1000)); laatst = nu;
    if (loopt) {
      t += dt * (opt.snelheid ? opt.snelheid() : 1);
      if (opt.duur && t >= opt.duur) { t = opt.duur; loopt = false; klaar = true; zet(); }
      tick(t, dt);
    }
    raf = requestAnimationFrame(frame);
  }
  function klik() {
    if (klaar) { t = 0; klaar = false; loopt = true; }
    else loopt = !loopt;
    laatst = null; zet(); tick(t, 0);
  }
  knop.addEventListener('click', klik);
  tick(MINDER && opt.stil != null ? opt.stil : 0, 0);
  if (MINDER && opt.stil != null) t = opt.stil;
  zet(); raf = requestAnimationFrame(frame);
  return {
    stop: function () { weg = true; cancelAnimationFrame(raf); knop.removeEventListener('click', klik); },
    zetTijd: function (x) { t = x; klaar = false; tick(t, 0); zet(); },
    tijd: function () { return t; },
    speelt: function () { return loopt; },
    pauze: function () { loopt = false; zet(); },
    speel: function () { loopt = true; klaar = false; laatst = null; zet(); },
    knop: knop
  };
}

/* ---------- hulpjes ---------- */
function T(x, y, s, a, c) { return '<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + (c ? ' class="' + c + '"' : '') + '>' + s + '</text>'; }
function wijs(x1, y1, x2, y2) { return '<path class="wijs" d="M' + x1 + ' ' + y1 + ' L' + x2 + ' ' + y2 + '"/><circle cx="' + x2 + '" cy="' + y2 + '" r="3" fill="var(--ol-ink)"/>'; }
function pijl(x1, y1, x2, y2, kleur, dik) {
  var a = Math.atan2(y2 - y1, x2 - x1), k = kleur || 'var(--ol-ink)', w = dik || 3, l = 6 + w * 2;
  var hx = x2 - Math.cos(a) * l, hy = y2 - Math.sin(a) * l;
  return '<path d="M' + x1 + ' ' + y1 + ' L' + hx.toFixed(1) + ' ' + hy.toFixed(1) + '" stroke="' + k + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"/>' +
    '<path d="M' + x2 + ' ' + y2 + ' L' + (hx + Math.cos(a + 1.57) * l * .55).toFixed(1) + ' ' + (hy + Math.sin(a + 1.57) * l * .55).toFixed(1) + ' L' + (hx - Math.cos(a + 1.57) * l * .55).toFixed(1) + ' ' + (hy - Math.sin(a + 1.57) * l * .55).toFixed(1) + 'Z" fill="' + k + '"/>';
}
function svgOpen(vb, alt, cls) { return '<svg class="tk' + (cls ? ' ' + cls : '') + '" viewBox="' + vb + '" role="img" aria-label="' + alt.replace(/"/g, '&quot;') + '">'; }
function q(root, s) { return root.querySelector(s); }
function qa(root, s) { return Array.prototype.slice.call(root.querySelectorAll(s)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function klem(x) { return Math.max(0, Math.min(1, x)); }
function zacht(x) { x = klem(x); return x * x * (3 - 2 * x); }
/* punt op een lijn van punten, f van 0 tot 1 */
function opLijn(pts, f) {
  var lens = [], tot = 0;
  for (var i = 1; i < pts.length; i++) { var l = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); lens.push(l); tot += l; }
  var d = klem(f) * tot;
  for (i = 1; i < pts.length; i++) {
    if (d <= lens[i - 1] || i === pts.length - 1) { var u = lens[i - 1] ? d / lens[i - 1] : 0; return [lerp(pts[i - 1][0], pts[i][0], klem(u)), lerp(pts[i - 1][1], pts[i][1], klem(u)), i - 1]; }
    d -= lens[i - 1];
  }
  return pts[pts.length - 1];
}

var F = {};

/* ================= HART (doorsnede) ================= */
/* opt.hl: delen die oplichten; opt.namen (standaard aan); opt.cyclus: hartslag animeren;
   opt.route: een bloedcel volgt de weg door het hart; opt.klik: delen klikbaar */
var HART_DELEN = {
  'rechterboezem': {naam: 'rechterboezem', o2: 'arm'}, 'rechterkamer': {naam: 'rechterkamer', o2: 'arm'},
  'linkerboezem': {naam: 'linkerboezem', o2: 'rijk'}, 'linkerkamer': {naam: 'linkerkamer', o2: 'rijk'},
  'bovenste-holle-ader': {naam: 'bovenste holle ader', o2: 'arm'}, 'onderste-holle-ader': {naam: 'onderste holle ader', o2: 'arm'},
  'longslagader': {naam: 'longslagader', o2: 'arm'}, 'aorta': {naam: 'aorta', o2: 'rijk'}, 'longader': {naam: 'longaders', o2: 'rijk'},
  'hartklep': {naam: 'hartkleppen'}, 'halvemaanklep': {naam: 'halvemaanvormige kleppen'}, 'wand': {naam: 'dikke wand van de linkerkamer'}
};
var HART_ROUTE = [
  ['bovenste-holle-ader', [[129, 30], [129, 150]]],
  ['rechterboezem', [[129, 150], [150, 200], [152, 262]]],
  ['rechterkamer', [[152, 262], [165, 360], [205, 380], [232, 300], [232, 262]]],
  ['longslagader', [[232, 262], [232, 118], [40, 118]]],
  ['longader', [[540, 185], [455, 190]]],
  ['linkerboezem', [[455, 190], [405, 205], [402, 262]]],
  ['linkerkamer', [[402, 262], [395, 360], [345, 390], [322, 300], [322, 262]]],
  ['aorta', [[322, 262], [322, 80], [345, 40], [390, 30], [435, 40], [445, 80], [445, 100]]]
];
F.hart = function (opt) {
  opt = opt || {};
  var hl = opt.hl || [];
  function g(id, inh) { return '<g class="hd' + (hl.indexOf(id) >= 0 ? ' hl' : '') + '" data-id="' + id + '"' + (opt.klik ? ' tabindex="0" role="button" aria-label="' + HART_DELEN[id].naam + '"' : '') + '>' + inh + '</g>'; }
  var s = svgOpen('0 0 560 520', opt.alt || 'Doorsnede van het hart, van voren gezien. Links in de tekening zit de rechterhelft van het hart met zuurstofarm bloed: de rechterboezem en de rechterkamer. Rechts in de tekening de linkerboezem en de linkerkamer met zuurstofrijk bloed en een dikke wand. Tussen boezem en kamer zitten hartkleppen. Waar het bloed de kamers verlaat, zitten halvemaanvormige kleppen.', 'hart' + (opt.namen === false ? ' zonder-namen' : ''));
  s += '<style>.hart .hd.hl .holte,.hart .hd.hl .buis{stroke:var(--ol-ink);stroke-width:4}.hart .hd.hl .klep{stroke:#111;stroke-width:9}.hart.zonder-namen .nm{display:none}.hart .hd[tabindex]{cursor:pointer}.hart .hd:focus{outline:none}.hart .hd:focus-visible .holte,.hart .hd:focus-visible .buis{stroke:var(--ol-ink);stroke-width:5}.hart .hd.goed .holte,.hart .hd.goed .buis{stroke:var(--ol-good);stroke-width:6}.hart .hd.fout .holte,.hart .hd.fout .buis{stroke:var(--ol-bad);stroke-width:6}.hart .kk{font-size:11px}.hart .stroom{fill:none;stroke-width:4;stroke-dasharray:10 9;stroke-linecap:round;opacity:0}</style>';
  // bloedvaten (buizen)
  s += g('onderste-holle-ader', '<path class="buis" d="M40 515 C40 420 60 300 92 238" stroke="' + ARM + '" stroke-width="40" fill="none"/>');
  s += g('bovenste-holle-ader', '<rect class="buis" x="108" y="18" width="42" height="140" rx="8" fill="' + ARM + '"/>');
  s += g('longader', '<path class="buis" d="M548 178 H440 M548 222 H440" stroke="' + RIJK + '" stroke-width="22" fill="none"/>');
  s += g('longslagader', '<path class="buis" d="M232 270 V118 M250 118 H22 M232 118 H540" stroke="' + ARM + '" stroke-width="34" fill="none"/>');
  s += g('aorta', '<path class="buis" d="M322 270 V80 C322 40 355 28 390 28 C425 28 445 45 445 80 V96" stroke="' + RIJK + '" stroke-width="38" fill="none"/>');
  // hartspier
  s += g('wand', '<path class="spier" d="M80 190 C70 140 120 120 170 128 L215 140 L345 140 C400 125 470 135 480 190 C497 260 475 340 412 410 C360 465 292 500 255 502 C200 472 118 420 93 340 C76 285 82 230 80 190 Z" fill="#d98a7e" stroke="#7c2430" stroke-width="3"/>');
  // holtes
  s += g('rechterboezem', '<path class="holte" d="M96 200 C96 160 125 142 152 142 C185 142 206 165 206 200 C206 230 200 245 200 262 L106 262 C100 245 96 228 96 200 Z" fill="var(--arm-bg)" stroke="#7c2430" stroke-width="2"/>');
  s += g('linkerboezem', '<path class="holte" d="M358 200 C358 165 380 148 405 148 C432 148 453 168 453 200 C453 230 447 245 445 262 L362 262 C360 245 358 228 358 200 Z" fill="var(--rijk-bg)" stroke="#7c2430" stroke-width="2"/>');
  s += g('rechterkamer', '<path class="holte" d="M104 266 L256 266 C258 330 248 395 230 440 C160 410 108 350 104 266 Z" fill="var(--arm-bg)" stroke="#7c2430" stroke-width="2"/>');
  s += g('linkerkamer', '<path class="holte" d="M300 266 L446 266 C440 330 405 392 304 436 C300 380 300 320 300 266 Z" fill="var(--rijk-bg)" stroke="#7c2430" stroke-width="2"/>');
  // uitstroombuis in het hart
  s += '<rect x="214" y="150" width="36" height="118" fill="var(--arm-bg)"/><rect x="304" y="150" width="36" height="118" fill="var(--rijk-bg)"/>';
  // kleppen
  s += g('hartklep', '<g class="klep-r"><path class="klep k1" d="M108 264 l46 0" stroke="#f4efe0" stroke-width="7" stroke-linecap="round"/><path class="klep k2" d="M198 264 l-46 0" stroke="#f4efe0" stroke-width="7" stroke-linecap="round"/></g>' +
    '<g class="klep-l"><path class="klep k3" d="M364 264 l40 0" stroke="#f4efe0" stroke-width="7" stroke-linecap="round"/><path class="klep k4" d="M443 264 l-40 0" stroke="#f4efe0" stroke-width="7" stroke-linecap="round"/></g>');
  s += g('halvemaanklep', '<path class="klep h1" d="M216 262 q16 -14 16 0" stroke="#f4efe0" stroke-width="6" fill="none" stroke-linecap="round"/><path class="klep h2" d="M248 262 q-16 -14 -16 0" stroke="#f4efe0" stroke-width="6" fill="none" stroke-linecap="round"/>' +
    '<path class="klep h3" d="M306 262 q16 -14 16 0" stroke="#f4efe0" stroke-width="6" fill="none" stroke-linecap="round"/><path class="klep h4" d="M338 262 q-16 -14 -16 0" stroke="#f4efe0" stroke-width="6" fill="none" stroke-linecap="round"/>');
  // stroompijlen (voor de hartslag)
  s += '<g class="stromen"><path class="stroom sA" d="M152 210 V300 M405 210 V300" stroke="var(--ol-ink)"/><path class="stroom sB" d="M232 400 V140 M322 400 V140" stroke="var(--ol-ink)"/><path class="stroom sC" d="M129 40 V200 M60 470 C70 360 85 280 120 230 M530 200 H420" stroke="var(--ol-ink)"/></g>';
  // namen
  s += '<g class="nm">' +
    T(129, 14, 'bovenste holle ader', 'middle', 'k') + T(22, 78, 'longslagader', 'start', 'k vet') + T(22, 92, 'naar de longen', 'start', 'k') + T(546, 96, 'naar de longen', 'end', 'k') +
    T(466, 60, 'naar het', 'start', 'k') + T(466, 74, 'lichaam', 'start', 'k') + T(256, 18, 'aorta', 'start', 'k vet') + wijs(292, 24, 330, 44) +
    T(548, 205, 'longaders', 'end', 'k vet') + T(548, 252, 'van de longen', 'end', 'k') +
    T(152, 205, 'rechter-', 'middle', 'k vet') + T(152, 221, 'boezem', 'middle', 'k vet') + T(405, 205, 'linker-', 'middle', 'k vet') + T(405, 221, 'boezem', 'middle', 'k vet') +
    T(170, 320, 'rechter-', 'middle', 'k vet') + T(170, 336, 'kamer', 'middle', 'k vet') + T(380, 320, 'linker-', 'middle', 'k vet') + T(380, 336, 'kamer', 'middle', 'k vet') +
    T(20, 300, 'hartklep', 'start', 'k') + wijs(62, 290, 118, 264) + T(4, 535, '', 'start') +
    T(470, 300, 'hartklep', 'start', 'k') + wijs(500, 290, 432, 264) +
    T(277, 190, 'halve-', 'middle', 'kk') + T(277, 202, 'maan-', 'middle', 'kk') + T(277, 214, 'vormige', 'middle', 'kk') + T(277, 226, 'kleppen', 'middle', 'kk') + '<path class="wijs" d="M262 232 L244 252 M292 232 L310 252"/>' +
    T(462, 420, 'dikke', 'start', 'k') + T(462, 434, 'wand', 'start', 'k') + wijs(470, 405, 432, 380) +
    T(62, 470, 'onderste', 'start', 'k') + T(62, 484, 'holle ader', 'start', 'k') +
    '</g>';
  s += '<text class="fase vet" x="280" y="508" text-anchor="middle"></text>';
  s += '<circle class="cel" r="10" cx="-50" cy="-50" fill="' + ARM + '" stroke="#fff" stroke-width="2"/>';
  s += '</svg>';

  return {svg: s, start: function (root) {
    var svg = q(root, 'svg');
    var holtes = {rb: q(svg, '[data-id=rechterboezem] path'), lb: q(svg, '[data-id=linkerboezem] path'), rk: q(svg, '[data-id=rechterkamer] path'), lk: q(svg, '[data-id=linkerkamer] path')};
    var kl = {k1: q(svg, '.k1'), k2: q(svg, '.k2'), k3: q(svg, '.k3'), k4: q(svg, '.k4'), h1: q(svg, '.h1'), h2: q(svg, '.h2'), h3: q(svg, '.h3'), h4: q(svg, '.h4')};
    var st = {A: q(svg, '.sA'), B: q(svg, '.sB'), C: q(svg, '.sC')};
    var fase = q(svg, '.fase'), cel = q(svg, '.cel');
    /* stand van de kleppen: hk 0 = dicht, 1 = open; hm idem */
    function standen(hk, hm, boezem, kamer) {
      var a = hk * 68;
      kl.k1.setAttribute('transform', 'rotate(' + a + ' 108 264)'); kl.k2.setAttribute('transform', 'rotate(' + (-a) + ' 198 264)');
      kl.k3.setAttribute('transform', 'rotate(' + a + ' 364 264)'); kl.k4.setAttribute('transform', 'rotate(' + (-a) + ' 443 264)');
      var b = hm * 75;
      kl.h1.setAttribute('transform', 'rotate(' + (-b) + ' 216 262)'); kl.h2.setAttribute('transform', 'rotate(' + b + ' 248 262)');
      kl.h3.setAttribute('transform', 'rotate(' + (-b) + ' 306 262)'); kl.h4.setAttribute('transform', 'rotate(' + b + ' 338 262)');
      var sb = 1 - 0.14 * boezem, sk = 1 - 0.2 * kamer;
      holtes.rb.setAttribute('transform', 'translate(152 262) scale(' + sb + ') translate(-152 -262)');
      holtes.lb.setAttribute('transform', 'translate(405 262) scale(' + sb + ') translate(-405 -262)');
      holtes.rk.setAttribute('transform', 'translate(180 266) scale(' + sk + ') translate(-180 -266)');
      holtes.lk.setAttribute('transform', 'translate(372 266) scale(' + sk + ') translate(-372 -266)');
    }
    standen(1, 0, 0, 0);
    var api = {standen: standen, fase: fase};
    if (opt.cyclus) {
      /* één hartslag: A 0–0,15 · B 0,15–0,5 · C 0,5–1 (deel van de periode) */
      api.periode = function () { return 60 / (opt.bpm ? opt.bpm() : 60) * (typeof opt.traag === 'function' ? opt.traag() : 1); };
      api.zetFase = function (f) {
        var hk, hm, b = 0, k = 0, naam, actief;
        if (f < 0.15) { hk = 1; hm = 0; b = Math.sin(f / 0.15 * Math.PI); naam = 'A'; }
        else if (f < 0.5) { var u = (f - 0.15) / 0.35; hk = 1 - zacht(u * 5); hm = zacht((u - 0.12) * 5) * (u < 0.9 ? 1 : 1 - (u - 0.9) * 10); k = Math.sin(u * Math.PI); naam = 'B'; }
        else { var w = (f - 0.5) / 0.5; hm = 0; hk = zacht(w * 4); naam = 'C'; }
        standen(hk, Math.max(0, hm), b, k);
        Object.keys(st).forEach(function (n) { st[n].style.opacity = n === naam ? 1 : 0; st[n].style.strokeDashoffset = (-f * 120).toFixed(1); });
        var titels = {A: 'A · De boezems trekken samen', B: 'B · De kamers trekken samen', C: 'C · Het hart ontspant'};
        fase.textContent = titels[naam];
        if (opt.opFase && api._laatst !== naam) { api._laatst = naam; opt.opFase(naam); }
        return naam;
      };
      api.zetFase(0.05);
    }
    if (opt.route) {
      api.route = function (f) {   // f van 0 tot 1 over de hele weg
        var n = HART_ROUTE.length, i = Math.min(n - 1, Math.floor(f * n)), u = f * n - i;
        var p = opLijn(HART_ROUTE[i][1], u), id = HART_ROUTE[i][0];
        cel.setAttribute('cx', p[0].toFixed(1)); cel.setAttribute('cy', p[1].toFixed(1));
        cel.setAttribute('fill', HART_DELEN[id].o2 === 'rijk' ? RIJK : ARM);
        qa(svg, '.hd').forEach(function (e) { e.classList.toggle('hl', e.getAttribute('data-id') === id); });
        var hk = (id === 'rechterboezem' || id === 'linkerboezem') ? 1 : 0, hm = (id === 'longslagader' || id === 'aorta' || (id.indexOf('kamer') > 0 && u > 0.7)) ? 1 : 0;
        standen(hk || (id.indexOf('kamer') > 0 && u < 0.2) ? 1 : 0, hm, 0, 0);
        fase.textContent = (i + 1) + ' · ' + HART_DELEN[id].naam + (id === 'longslagader' ? ' → naar de longen' : id === 'longader' ? ' ← van de longen' : '');
        return id;
      };
    }
    root._hart = api;
    if (opt.cyclus && opt.speel !== false) {
      var fT = 0;
      var sp = speler(root, function (t, dt) { fT = (fT + dt / api.periode()) % 1; api.zetFase(fT); }, {stil: 0});
      api.speler = sp; return sp.stop;
    }
    if (opt.route && opt.speel !== false) {
      var sp2 = speler(root, function (t) { api.route((t % 16) / 16); }, {duur: 16, stil: 15.9});
      return sp2.stop;
    }
  }};
};
F.HART_DELEN = HART_DELEN;

/* ================= HART van buiten: kransslagaders ================= */
F.krans = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 480 420', 'Het hart van buiten gezien. Vanuit de aorta lopen twee rode kransslagaders over de hartspier. Ze vertakken zich. Blauwe kransaders voeren het bloed weer af.' + (opt.verkalk ? ' Eén kransslagader is vernauwd. Het deel van de hartspier daaronder krijgt te weinig zuurstof.' : ''));
  s += '<path d="M170 60 V20 M290 70 V20" stroke="' + ARM + '" stroke-width="30"/>';
  s += '<path d="M228 120 V45 C228 20 260 12 290 12 C330 12 345 30 345 60 V90" stroke="' + RIJK + '" stroke-width="34" fill="none"/>';
  s += '<path class="spier" d="M110 120 C80 140 70 220 120 300 C160 360 220 405 245 410 C280 395 350 340 385 280 C420 220 410 140 370 120 C330 100 290 110 245 112 C200 110 140 100 110 120 Z" fill="#d98a7e" stroke="#7c2430" stroke-width="3"/>';
  s += '<path class="tekort" d="M300 255 C330 270 350 300 330 330 C300 360 270 340 262 310 C255 285 270 245 300 255 Z" fill="#7d5a5a" opacity="0"/>';
  s += '<g fill="none" stroke-linecap="round">' +
    '<path d="M215 125 C170 130 140 160 135 210 C130 260 160 310 200 350" stroke="' + RIJK + '" stroke-width="7"/>' +
    '<path d="M150 180 C175 200 185 230 180 260" stroke="' + RIJK + '" stroke-width="4"/>' +
    '<path class="kslag" d="M245 125 C265 160 275 200 285 240 C295 280 300 320 280 380" stroke="' + RIJK + '" stroke-width="7"/>' +
    '<path class="ktak" d="M275 200 C300 215 330 230 355 260" stroke="' + RIJK + '" stroke-width="4"/>' +
    '<path d="M290 120 C320 170 330 210 300 300" stroke="' + ARM + '" stroke-width="5"/>' +
    '<path d="M180 140 C210 180 220 250 240 330" stroke="' + ARM + '" stroke-width="4"/></g>';
  s += '<circle class="prop" cx="279" cy="220" r="0" fill="#f2d7a6" stroke="#8a5a00" stroke-width="2"/>';
  s += T(228, 100, '', 'middle') + T(372, 54, 'aorta', 'start', 'k vet') +
    T(20, 210, 'kransslagader', 'start', 'k vet') + wijs(70, 218, 138, 220) +
    T(360, 180, 'kransslagader', 'start', 'k vet') + wijs(380, 190, 284, 232) +
    T(380, 330, 'kransader', 'start', 'k vet') + wijs(400, 320, 306, 285);
  s += '<text class="tekort-t k vet" x="240" y="402" text-anchor="middle" opacity="0">te weinig zuurstof</text>';
  s += '</svg>';
  return {svg: s, start: function (root) {
    var svg = q(root, 'svg');
    root._zetVerkalk = function (aan) {
      q(svg, '.prop').setAttribute('r', aan ? 7 : 0);
      q(svg, '.tekort').setAttribute('opacity', aan ? 0.75 : 0);
      q(svg, '.tekort-t').setAttribute('opacity', aan ? 1 : 0);
      q(svg, '.ktak').style.opacity = aan ? 0.35 : 1;
    };
    root._zetVerkalk(!!opt.verkalk);
  }};
};

/* ================= SLAGADER / HAARVAT / ADER ================= */
F.vaten = function (opt) {
  var s = svgOpen('0 0 600 330', 'Drie bloedvaten in doorsnede. Een slagader heeft een dikke wand met spierweefsel en elastisch weefsel. Een haarvat heeft een wand van één laag platte cellen. Een ader heeft een dunne wand met weinig spierweefsel en een grote holte.');
  // slagader
  s += '<circle cx="100" cy="150" r="78" fill="#e8b4a8" stroke="#7c2430" stroke-width="2"/><circle cx="100" cy="150" r="60" fill="#cf7c6c"/><circle cx="100" cy="150" r="40" fill="#f4e7c8"/><circle cx="100" cy="150" r="30" fill="var(--rijk-bg)" stroke="#7c2430" stroke-width="1.5"/>';
  s += T(100, 270, 'slagader', 'middle', 'vet') + T(100, 290, 'dikke, gespierde wand', 'middle', 'k') + T(100, 306, 'veel druk', 'middle', 'k zacht');
  s += wijs(150, 40, 128, 100) + T(150, 34, 'spierweefsel', 'middle', 'k') + wijs(40, 40, 92, 112) + T(40, 34, 'elastisch', 'middle', 'k');
  // haarvat
  s += '<circle cx="300" cy="150" r="20" fill="#fff" stroke="#7c2430" stroke-width="3"/><circle cx="300" cy="150" r="14" fill="var(--rijk-bg)"/><ellipse cx="300" cy="150" rx="10" ry="6" fill="var(--rijk)"/>';
  s += T(300, 270, 'haarvat', 'middle', 'vet') + T(300, 290, 'één laag platte cellen', 'middle', 'k') + T(300, 306, 'stoffen gaan erdoor', 'middle', 'k zacht');
  s += wijs(300, 90, 300, 128) + T(300, 82, 'rode bloedcel past net', 'middle', 'k');
  // ader
  s += '<path d="M440 150 C440 95 470 82 500 82 C540 82 565 105 565 150 C565 205 535 220 500 220 C460 220 440 200 440 150 Z" fill="#c9cfe0" stroke="#3a4b78" stroke-width="2"/>' +
    '<path d="M452 150 C452 105 476 95 500 95 C532 95 552 115 552 150 C552 195 530 207 500 207 C468 207 452 190 452 150 Z" fill="var(--arm-bg)"/>';
  s += T(500, 270, 'ader', 'middle', 'vet') + T(500, 290, 'dunne wand, kleppen', 'middle', 'k') + T(500, 306, 'weinig druk', 'middle', 'k zacht');
  s += wijs(560, 40, 552, 110) + T(560, 34, 'grote holte', 'middle', 'k');
  s += '</svg>';
  return {svg: s};
};

/* van slagader via haarvaten naar ader */
F.netwerk = function () {
  var s = svgOpen('0 0 600 300', 'Van slagader naar haarvaten naar ader. Een grote slagader vertakt in kleine slagaders, die vertakken in een netwerk van haarvaten. Die komen samen in kleine aders en een grote ader. De kleur verandert van rood naar blauw.');
  s += '<defs><linearGradient id="nw-g" x1="0" x2="1"><stop offset="0" stop-color="var(--rijk)"/><stop offset="1" stop-color="var(--arm)"/></linearGradient></defs>';
  s += '<path d="M10 150 H120" stroke="' + RIJK + '" stroke-width="26" fill="none"/>';
  s += '<path d="M115 150 C150 150 160 90 200 90 M115 150 C150 150 160 210 200 210" stroke="' + RIJK + '" stroke-width="14" fill="none"/>';
  var n = '';
  [[90, -1], [90, 1], [210, -1], [210, 1]].forEach(function (p) {
    for (var i = 0; i < 4; i++) {
      var y0 = p[0], dy = (i - 1.5) * 13;
      n += '<path d="M198 ' + y0 + ' C240 ' + (y0 + dy * 2) + ' 280 ' + (y0 - dy * 2) + ' 300 ' + (y0 + dy) + ' S360 ' + (y0 - dy) + ' 402 ' + y0 + '" stroke="url(#nw-g)" stroke-width="3" fill="none"/>';
    }
  });
  s += n;
  s += '<path d="M400 90 C440 90 450 150 485 150 M400 210 C440 210 450 150 485 150" stroke="' + ARM + '" stroke-width="14" fill="none"/><path d="M480 150 H590" stroke="' + ARM + '" stroke-width="26" fill="none"/>';
  s += T(60, 120, 'grote slagader', 'middle', 'k vet') + T(170, 60, 'kleine slagaders', 'middle', 'k') + T(300, 32, 'haarvaten', 'middle', 'k vet') + T(430, 60, 'kleine aders', 'middle', 'k') + T(540, 120, 'grote ader', 'middle', 'k vet');
  s += pijl(20, 270, 120, 270, RIJK) + T(130, 275, 'vanaf het hart', 'start', 'k') + pijl(480, 270, 580, 270, ARM) + T(470, 275, 'naar het hart', 'end', 'k');
  s += '</svg>';
  return {svg: s};
};

/* ================= KLEPPEN IN EEN ADER ================= */
F.klepader = function () {
  var s = svgOpen('0 0 420 420', 'Een ader in het been, in de lengte doorgesneden. Het bloed stroomt omhoog naar het hart. Er zitten kleppen in de ader. Als het bloed omhoog stroomt, gaan de kleppen open. Zakt het bloed terug, dan sluiten de kleppen.');
  s += '<rect x="150" y="10" width="120" height="400" fill="var(--arm-bg)"/><path d="M150 10 V410 M270 10 V410" stroke="#3a4b78" stroke-width="6"/>';
  [120, 300].forEach(function (y, i) {
    s += '<path class="kl kl' + i + 'a" d="M153 ' + y + ' l55 -30" stroke="#3a4b78" stroke-width="6" stroke-linecap="round"/><path class="kl kl' + i + 'b" d="M267 ' + y + ' l-55 -30" stroke="#3a4b78" stroke-width="6" stroke-linecap="round"/>';
  });
  for (var i = 0; i < 9; i++) s += '<ellipse class="bc" rx="11" ry="7" fill="' + ARM + '" cx="210" cy="400"/>';
  s += T(290, 120, 'klep', 'start', 'k vet') + T(290, 300, 'klep', 'start', 'k vet');
  s += pijl(360, 380, 360, 40, 'var(--ol-ink)') + T(370, 30, 'naar het hart', 'end', 'k');
  s += '<text class="st k vet" x="20" y="400"></text>';
  s += '</svg>';
  return {svg: s, start: function (root) {
    var svg = q(root, 'svg'), bc = qa(svg, '.bc'), st = q(svg, '.st');
    var kl = [[q(svg, '.kl0a'), q(svg, '.kl0b'), 120], [q(svg, '.kl1a'), q(svg, '.kl1b'), 300]];
    function zet(t) {
      var c = t % 4, omhoog = c < 2.6, open = omhoog ? zacht(c / 0.4) : 1 - zacht((c - 2.6) / 0.3);
      kl.forEach(function (k) {
        var a = -open * 52;
        k[0].setAttribute('transform', 'rotate(' + a + ' 153 ' + k[2] + ')'); k[1].setAttribute('transform', 'rotate(' + (-a) + ' 267 ' + k[2] + ')');
      });
      st.textContent = omhoog ? 'spieren knijpen: bloed omhoog, kleppen open' : 'bloed zakt terug: kleppen dicht';
      bc.forEach(function (b, i) {
        var basis = (i * 47) % 400, y;
        var weg = Math.floor(t / 4) * 120 + (omhoog ? zacht(c / 2.6) * 120 : 120 - Math.min(14, (c - 2.6) * 30));
        y = 400 - ((basis + weg) % 400);
        b.setAttribute('cy', y.toFixed(1)); b.setAttribute('cx', 180 + (i * 23) % 60);
      });
    }
    return speler(root, zet, {stil: 1}).stop;
  }};
};

/* ================= STELSELS WERKEN SAMEN ================= */
F.stelsels = function () {
  var s = svgOpen('0 0 600 440', 'Schema: het ademhalingsstelsel neemt zuurstof op en geeft koolstofdioxide af. Het verteringsstelsel neemt voedingsstoffen op. Het hart pompt het bloed rond. Het bloed brengt zuurstof en voedingsstoffen naar de spiercellen. De spieren geven koolstofdioxide en afvalstoffen af aan het bloed. De nieren halen afvalstoffen uit het bloed.');
  function blok(x, y, w, t1, t2, kl) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="64" rx="12" fill="#fff" stroke="' + (kl || 'var(--ol-line)') + '" stroke-width="2.5"/>' + T(x + w / 2, y + 28, t1, 'middle', 'vet') + T(x + w / 2, y + 48, t2, 'middle', 'k zacht'); }
  s += '<ellipse cx="300" cy="220" rx="150" ry="95" fill="none" stroke="var(--ol-line)" stroke-width="22"/>';
  s += '<path class="ring" d="M300 125 A150 95 0 1 1 299.9 125" fill="none" stroke="' + RIJK + '" stroke-width="6" stroke-dasharray="14 12"/>';
  s += blok(220, 188, 160, 'hart', 'pompt het bloed rond', '#7c2430');
  s += blok(20, 20, 200, 'ademhalingsstelsel', 'longen');
  s += blok(380, 20, 200, 'verteringsstelsel', 'dunne darm');
  s += blok(20, 360, 200, 'spierstelsel', 'spiercellen bewegen');
  s += blok(380, 360, 200, 'nieren', 'urine');
  s += pijl(120, 86, 180, 150, RIJK) + T(165, 108, 'zuurstof', 'start', 'k') + pijl(160, 165, 100, 100, ARM) + T(35, 130, 'koolstofdioxide', 'start', 'k');
  s += pijl(480, 86, 420, 150, 'var(--ol-hint)') + T(440, 108, 'voedingsstoffen', 'start', 'k');
  s += pijl(180, 295, 120, 356, RIJK) + T(16, 312, 'zuurstof en', 'start', 'k') + T(16, 328, 'voedingsstoffen', 'start', 'k');
  s += pijl(140, 356, 200, 300, ARM) + T(206, 340, 'koolstofdioxide,', 'start', 'k') + T(206, 356, 'afvalstoffen', 'start', 'k');
  s += pijl(420, 295, 480, 356, 'var(--ol-hint)') + T(498, 312, 'afvalstoffen', 'start', 'k');
  s += '</svg>';
  return {svg: s, start: function (root) {
    var r = q(root, '.ring');
    return speler(root, function (t) { r.style.strokeDashoffset = (-t * 40).toFixed(1); }, {stil: 0}).stop;
  }};
};

/* ================= EMMER: 5 liter per minuut ================= */
F.emmer = function () {
  var s = svgOpen('0 0 560 360', 'Een emmer die zich in één minuut vult met 5 liter. Bij elke hartslag komt er ongeveer 70 milliliter bij. Na 70 slagen is de emmer bijna vol.');
  s += '<path d="M320 90 L340 320 H500 L520 90 Z" fill="#fff" stroke="var(--ol-ink)" stroke-width="3"/>';
  s += '<clipPath id="em-c"><path d="M320 90 L340 320 H500 L520 90 Z"/></clipPath><rect class="water" clip-path="url(#em-c)" x="300" y="320" width="240" height="0" fill="var(--rijk)" opacity=".85"/>';
  for (var i = 1; i <= 5; i++) s += '<path d="M' + (338 - i * 3) + ' ' + (320 - i * 46) + ' h18" stroke="var(--ol-ink)" stroke-width="2"/>' + T(310, 325 - i * 46, i + ' L', 'end', 'k');
  s += '<g class="hartje"><path d="M140 140 C140 110 100 100 90 130 C80 100 40 110 40 140 C40 180 90 210 90 230 C90 210 140 180 140 140 Z" fill="#c0262d" transform="translate(30 0)"/></g>';
  s += pijl(190, 170, 300, 170, RIJK, 4);
  s += T(120, 280, '0', 'middle', 'groot slagen') + T(120, 304, 'hartslagen', 'middle', 'k') + T(420, 350, '', 'middle', 'k');
  s += '<text class="tijd k" x="120" y="330" text-anchor="middle"></text>';
  s += '<style>.tk .groot{font:700 34px var(--ol-mono)}</style></svg>';
  return {svg: s, start: function (root) {
    var w = q(root, '.water'), sl = q(root, '.slagen'), h = q(root, '.hartje'), tijd = q(root, '.tijd');
    return speler(root, function (t) {
      var sec = Math.min(60, t * 6), n = Math.floor(sec * 70 / 60), liter = n * 0.07;
      var hh = Math.min(230, liter / 5 * 230);
      w.setAttribute('y', (320 - hh).toFixed(1)); w.setAttribute('height', hh.toFixed(1));
      sl.textContent = n; tijd.textContent = Math.floor(sec) + ' seconden · ' + liter.toFixed(1).replace('.', ',') + ' liter';
      var p = (sec * 70 / 60) % 1, sc = p < .15 ? 1.12 : 1;
      h.setAttribute('transform', 'translate(115 165) scale(' + sc + ') translate(-115 -165)');
    }, {duur: 10.5, stil: 10.5}).stop;
  }};
};

/* ================= BLOEDCELLEN ================= */
function rbc(x, y, r, kl) { return '<g transform="translate(' + x + ' ' + y + ')"><ellipse rx="' + r + '" ry="' + r + '" fill="' + (kl || '#c9302c') + '"/><ellipse rx="' + (r * .45) + '" ry="' + (r * .45) + '" fill="#e88a84"/></g>'; }
function wbc(x, y, r) { return '<g transform="translate(' + x + ' ' + y + ')"><path d="M' + (-r) + ' 0 C' + (-r) + ' ' + (-r * .9) + ' ' + (-r * .2) + ' ' + (-r * 1.05) + ' ' + (r * .3) + ' ' + (-r * .95) + ' C' + r + ' ' + (-r * .8) + ' ' + (r * 1.05) + ' ' + (r * .1) + ' ' + (r * .85) + ' ' + (r * .6) + ' C' + (r * .6) + ' ' + r + ' ' + (-r * .4) + ' ' + (r * 1.05) + ' ' + (-r * .8) + ' ' + (r * .6) + ' Z" fill="#efe9f6" stroke="#6a4c93" stroke-width="2"/><path d="M' + (-r * .4) + ' ' + (-r * .2) + ' c' + (r * .2) + ' ' + (-r * .4) + ' ' + (r * .5) + ' ' + (-r * .1) + ' ' + (r * .4) + ' ' + (r * .2) + ' c' + (r * .3) + ' ' + (r * .2) + ' ' + (r * .1) + ' ' + (r * .5) + ' ' + (-r * .3) + ' ' + (r * .35) + 'z" fill="#6a4c93"/></g>'; }
function plaatje(x, y) { return '<ellipse cx="' + x + '" cy="' + y + '" rx="4" ry="2.6" fill="#b88bd1" stroke="#6a4c93" stroke-width="1"/>'; }
F.rbc = rbc; F.wbc = wbc;

F.micro = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 500 420', 'Bloed onder de microscoop. Je ziet veel rode bloedcellen: ronde platte schijfjes met een deuk in het midden. Er is één grote witte bloedcel met een kern. De kleine stipjes zijn bloedplaatjes. Daartussen zit de vloeistof: bloedplasma.');
  s += '<defs><clipPath id="mc"><circle cx="210" cy="210" r="190"/></clipPath></defs><circle cx="210" cy="210" r="192" fill="#f8efcc" stroke="var(--ol-ink)" stroke-width="4"/>';
  s += '<g clip-path="url(#mc)" class="mc-in">';
  var pos = [[60, 90], [120, 60], [180, 100], [250, 70], [320, 110], [90, 160], [150, 200], [300, 180], [360, 220], [60, 250], [130, 290], [200, 320], [260, 270], [330, 300], [100, 360], [180, 380], [280, 360], [370, 150], [40, 190], [230, 150], [390, 280], [340, 380], [20, 320], [160, 20], [300, 20]];
  s += '<g class="mc-deel" data-d="rood" tabindex="0" role="button" aria-label="rode bloedcel">' + pos.map(function (p) { return rbc(p[0], p[1], 24); }).join('') + '</g>';
  s += '<g class="mc-deel" data-d="wit" tabindex="0" role="button" aria-label="witte bloedcel">' + wbc(225, 230, 38) + '</g>';
  s += '<g class="mc-deel" data-d="plaatje" tabindex="0" role="button" aria-label="bloedplaatjes">' + [[110, 120], [205, 55], [280, 130], [80, 220], [175, 255], [300, 235], [240, 330], [120, 330], [350, 340], [380, 200]].map(function (p) { return plaatje(p[0], p[1]); }).join('') + '<circle cx="110" cy="120" r="14" fill="transparent"/></g>';
  s += '<g class="mc-deel" data-d="plasma" tabindex="0" role="button" aria-label="bloedplasma"><circle cx="40" cy="120" r="15" fill="transparent"/><circle cx="160" cy="150" r="12" fill="transparent"/></g>';
  s += '</g>';
  if (opt.namen !== false) s += '<g class="mc-nm">' + wijs(430, 60, 255, 72) + T(432, 64, 'rode', 'start', 'k vet') + T(432, 80, 'bloedcel', 'start', 'k vet') +
    wijs(430, 230, 262, 230) + T(432, 226, 'witte', 'start', 'k vet') + T(432, 242, 'bloedcel', 'start', 'k vet') +
    wijs(430, 140, 284, 131) + T(432, 136, 'bloed-', 'start', 'k vet') + T(432, 152, 'plaatje', 'start', 'k vet') +
    wijs(430, 330, 200, 290) + T(432, 326, 'bloed-', 'start', 'k vet') + T(432, 342, 'plasma', 'start', 'k vet') + '</g>';
  s += '<style>.mc-deel{cursor:pointer}.mc-deel:focus{outline:none}.mc-deel:focus-visible,.mc-deel.aan{filter:drop-shadow(0 0 3px #16233b)}</style></svg>';
  return {svg: s};
};

F.buis = function () {
  var s = svgOpen('0 0 460 420', 'Een buisje bloed dat een tijdje heeft stilgestaan of is gecentrifugeerd. Bovenin 55 procent lichtgeel bloedplasma. Daaronder een heel dun wit laagje met witte bloedcellen en bloedplaatjes. Onderin 45 procent rode bloedcellen.');
  s += '<clipPath id="bc"><path d="M160 30 V340 A40 40 0 0 0 240 340 V30 Z"/></clipPath>';
  s += '<g clip-path="url(#bc)"><rect class="b-plasma" x="150" y="30" width="100" height="176" fill="#f3d97a"/><rect class="b-wit" x="150" y="206" width="100" height="8" fill="#fbfbf4"/><rect class="b-rood" x="150" y="214" width="100" height="170" fill="#9e1c1c"/></g>';
  s += '<path d="M160 20 V340 A40 40 0 0 0 240 340 V20" fill="none" stroke="var(--ol-ink)" stroke-width="4"/>';
  s += '<g class="b-nm">' + wijs(270, 110, 236, 110) + T(275, 106, 'bloedplasma', 'start', 'vet') + T(275, 126, '55% · lichtgeel, vooral water', 'start', 'k') +
    wijs(270, 210, 236, 210) + T(275, 206, 'witte bloedcellen en', 'start', 'k vet') + T(275, 222, 'bloedplaatjes (1% van de cellen)', 'start', 'k') +
    wijs(270, 290, 236, 290) + T(275, 286, 'rode bloedcellen', 'start', 'vet') + T(275, 306, '99% van de cellen', 'start', 'k') +
    '<path d="M130 30 H120 V205 H130 M130 215 H120 V380 H130" fill="none" stroke="var(--ol-ink)" stroke-width="2"/>' + T(112, 122, '55%', 'end', 'vet') + T(112, 300, '45%', 'end', 'vet') + '</g>';
  s += '</svg>';
  return {svg: s};
};

F.cellen = function () {
  var s = svgOpen('0 0 600 280', 'Drie bestanddelen naast elkaar. Rode bloedcel: plat en rond met een deuk, geen kern, vervoert zuurstof. Witte bloedcel: groter, met een kern, bestrijdt ziekteverwekkers. Bloedplaatje: klein stukje zonder kern, helpt bij de bloedstolling.');
  s += rbc(100, 100, 46) + '<ellipse cx="100" cy="190" rx="46" ry="14" fill="#c9302c"/><ellipse cx="100" cy="190" rx="18" ry="6" fill="#e88a84"/>' + T(100, 230, 'rode bloedcel', 'middle', 'vet') + T(100, 250, 'geen kern · zuurstof', 'middle', 'k') + T(100, 172, 'van opzij', 'middle', 'k zacht');
  s += wbc(300, 110, 58) + T(300, 230, 'witte bloedcel', 'middle', 'vet') + T(300, 250, 'met kern · afweer', 'middle', 'k');
  s += plaatje(480, 100).replace('rx="4" ry="2.6"', 'rx="14" ry="9"') + plaatje(510, 120).replace('rx="4" ry="2.6"', 'rx="10" ry="7"') + T(495, 230, 'bloedplaatje', 'middle', 'vet') + T(495, 250, 'geen kern · stolling', 'middle', 'k');
  s += '</svg>';
  return {svg: s};
};

/* ================= BLOEDSTOLLING (4 stappen) ================= */
F.stolling = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 560 360', 'Bloedstolling in vier stappen. 1: er is een wond in de huid en het bloedvat, er komt bloed uit. 2: bloedplaatjes plakken vast aan de wand van de wond. 3: er ontstaat een prop van bloedplaatjes, die de bloeding stopt. 4: bloedplaatjes geven stofjes af waardoor eiwitdraden ontstaan. De draden trekken samen en er ontstaat een korstje.');
  s += '<rect x="0" y="40" width="560" height="70" fill="#f1d3c2"/><rect x="0" y="110" width="560" height="60" fill="#e7b9a5"/>';
  s += '<path d="M0 200 H230 M330 200 H560 M0 300 H560" stroke="#7c2430" stroke-width="6"/><rect x="0" y="203" width="560" height="94" fill="var(--rijk-bg)"/>';
  s += '<path class="wond" d="M230 40 L250 200 H310 L330 40 Z" fill="#fff"/>';
  s += '<path class="wondrand" d="M230 40 L250 200 M330 40 L310 200" stroke="#7c2430" stroke-width="3" fill="none"/>';
  s += '<g class="uitbloed"></g><g class="pltjs"></g><g class="draden" fill="none" stroke="#d8a23a" stroke-width="2"></g>';
  s += '<path class="korst" d="M228 34 C250 20 310 20 332 34 L322 70 H238 Z" fill="#7a2a1a" opacity="0"/>';
  s += '<g class="stap-t">' + T(280, 345, '', 'middle', 'vet') + '</g>' + T(20, 30, 'huid', 'start', 'k') + T(20, 250, 'bloedvat', 'start', 'k');
  s += '</svg>';
  return {svg: s, start: function (root) {
    var svg = q(root, 'svg'), pl = q(svg, '.pltjs'), ub = q(svg, '.uitbloed'), dr = q(svg, '.draden'), korst = q(svg, '.korst'), tt = q(svg, '.stap-t text'), wond = q(svg, '.wond');
    var P = [], i;
    for (i = 0; i < 26; i++) P.push({x0: 30 + i * 21, y0: 220 + (i * 37) % 70, doel: [240 + (i % 5) * 18 + (i % 3) * 4, 180 - Math.floor(i / 5) * 26 + (i % 2) * 8]});
    var titels = ['1 · Er komt bloed uit de wond.', '2 · Bloedplaatjes plakken vast aan de wand van de wond.', '3 · Er ontstaat een prop. De bloeding stopt.', '4 · Eiwitdraden trekken de wond dicht: een korstje.'];
    function zet(t) {
      var stap = Math.min(3, Math.floor(t / 3)), u = (t % 3) / 3;
      if (t >= 12) { stap = 3; u = 1; }
      tt.textContent = titels[stap];
      if (opt.opStap) opt.opStap(stap);
      var h = '';
      var bl = stap === 0 ? u : stap === 1 ? 1 - u * .4 : stap === 2 ? .6 - u * .6 : 0;
      for (i = 0; i < 6; i++) h += '<ellipse cx="' + (260 + i * 7) + '" cy="' + (190 - bl * (40 + i * 22)) + '" rx="8" ry="6" fill="#c9302c" opacity="' + (bl > .02 ? 1 : 0) + '"/>';
      ub.innerHTML = h;
      var ph = '';
      P.forEach(function (p, k) {
        var f = stap === 0 ? 0 : stap === 1 ? zacht(u * 1.6 - k * .02) * (k < 10 ? 1 : 0) : stap === 2 ? (k < 10 ? 1 : zacht(u * 1.6 - (k - 10) * .03)) : 1;
        var x = lerp(p.x0 + (stap === 0 ? Math.sin(t * 2 + k) * 6 : 0), p.doel[0], f), y = lerp(p.y0, p.doel[1], f);
        ph += '<ellipse cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" rx="7" ry="4.5" fill="#b88bd1" stroke="#6a4c93" stroke-width="1"/>';
      });
      pl.innerHTML = ph;
      var dh = '';
      if (stap === 3) {
        for (i = 0; i < 9; i++) { var yy = 60 + i * 15, sq = lerp(1, .8, u); dh += '<path d="M' + (236 + i * 2) + ' ' + yy + ' C270 ' + (yy - 12 * sq) + ' 290 ' + (yy + 12 * sq) + ' ' + (324 - i * 2) + ' ' + yy + '"/>'; }
      }
      dr.innerHTML = dh; dr.style.opacity = stap === 3 ? Math.min(1, u * 2) : 0;
      korst.setAttribute('opacity', stap === 3 ? zacht(u * 1.5 - .5) : 0);
      wond.setAttribute('transform', stap === 3 ? 'translate(280 40) scale(' + lerp(1, .82, zacht(u)) + ' 1) translate(-280 -40)' : '');
    }
    if (opt.stap != null) { zet(opt.stap * 3 + 2.99); return; }
    return speler(root, zet, {duur: 12.5, stil: 12.5}).stop;
  }};
};

/* ================= ZUURSTOF EN HEMOGLOBINE ================= */
F.hemo = function () {
  var s = svgOpen('0 0 600 300', 'Een rode bloedcel stroomt door een haarvat. Links ligt het haarvat langs een longblaasje: zuurstof gaat aan de hemoglobine in de rode bloedcel vastzitten. Rechts ligt het haarvat langs lichaamscellen: de rode bloedcel geeft de zuurstof weer af.');
  s += '<rect x="20" y="20" width="200" height="90" rx="40" fill="#e8f2fb" stroke="#7aa3c8" stroke-width="2"/>' + T(120, 60, 'longblaasje', 'middle', 'k vet') + T(120, 80, 'veel zuurstof', 'middle', 'k');
  for (var i = 0; i < 4; i++) s += '<rect x="' + (380 + i * 52) + '" y="20" width="46" height="90" rx="8" fill="#f6e6d6" stroke="#b08a6a" stroke-width="2"/>';
  s += T(480, 132, 'lichaamscellen', 'middle', 'k vet');
  s += '<defs><linearGradient id="hm-g" x1="0" x2="1"><stop offset=".3" stop-color="var(--arm-bg)"/><stop offset=".4" stop-color="var(--rijk-bg)"/><stop offset=".7" stop-color="var(--rijk-bg)"/><stop offset=".8" stop-color="var(--arm-bg)"/></linearGradient></defs>';
  s += '<rect x="0" y="150" width="600" height="70" fill="url(#hm-g)"/><path d="M0 150 H600 M0 220 H600" stroke="#7c2430" stroke-width="3"/>' + T(300, 250, 'haarvat', 'middle', 'k vet');
  s += '<g class="o2s"></g><g class="hrbc"></g>';
  s += pijl(30, 280, 130, 280, 'var(--ol-ink)') + T(140, 285, 'stroomrichting', 'start', 'k');
  s += '<text class="hm-t k vet" x="590" y="285" text-anchor="end"></text></svg>';
  return {svg: s, start: function (root) {
    var c = q(root, '.hrbc'), o = q(root, '.o2s'), tt = q(root, '.hm-t');
    return speler(root, function (t) {
      var x = ((t * 70) % 700) - 50, beladen = x > 150 && x < 450 ? klem((x - 120) / 60) : x >= 450 ? 1 - klem((x - 420) / 80) : 0;
      if (x > 520) beladen = 0;
      var h = rbc(x, 185, 26, beladen > .5 ? '#d42e2a' : '#8e1f2a');
      for (var k = 0; k < 4; k++) if (beladen > k / 4) h += '<circle cx="' + (x - 12 + (k % 2) * 24) + '" cy="' + (175 + Math.floor(k / 2) * 20) + '" r="5" fill="#2a8fd6" stroke="#fff"/>';
      c.innerHTML = h;
      var oh = '';
      for (k = 0; k < 6; k++) { var f = ((t * .6 + k / 6) % 1); oh += '<circle cx="' + (60 + k * 24) + '" cy="' + lerp(80, 165, f) + '" r="5" fill="#2a8fd6" opacity="' + (1 - f * .6) + '"/>'; }
      for (k = 0; k < 5; k++) { var g = ((t * .6 + k / 5) % 1); oh += '<circle cx="' + (400 + k * 40) + '" cy="' + lerp(165, 60, g) + '" r="5" fill="#2a8fd6" opacity="' + (1 - g * .6) + '"/>'; }
      o.innerHTML = oh;
      tt.textContent = x < 150 ? 'zuurstofarm: donkerrood' : x < 450 ? 'zuurstof vast aan hemoglobine: helderrood' : 'zuurstof gaat naar de cellen';
    }, {stil: 4}).stop;
  }};
};

/* ================= GASWISSELING (H9) ================= */
F.gaswisseling = function () {
  var s = svgOpen('0 0 600 320', 'Gaswisseling. Links een longblaasje met daaromheen een haarvat: zuurstof gaat van het longblaasje naar het bloed, koolstofdioxide van het bloed naar het longblaasje. Rechts een haarvat in een spier: zuurstof gaat van het bloed naar de lichaamscellen, koolstofdioxide van de cellen naar het bloed.');
  s += '<circle cx="150" cy="150" r="90" fill="#e8f2fb" stroke="#7aa3c8" stroke-width="3"/>' + T(150, 150, 'longblaasje', 'middle', 'k vet');
  s += '<path d="M40 270 C40 160 60 60 150 50 C240 60 260 160 260 270" stroke="url(#gw-g)" stroke-width="18" fill="none"/>';
  s += '<defs><linearGradient id="gw-g" x1="0" x2="1"><stop offset=".1" stop-color="var(--arm)"/><stop offset=".9" stop-color="var(--rijk)"/></linearGradient></defs>';
  s += pijl(120, 110, 80, 80, '#2a8fd6', 3) + T(60, 30, 'zuurstof → bloed', 'start', 'k') + pijl(190, 80, 160, 115, '#666', 3) + T(170, 200, 'koolstofdioxide', 'middle', 'k') + T(170, 216, '→ longblaasje', 'middle', 'k');
  for (var i = 0; i < 4; i++) s += '<rect x="' + (350 + (i % 2) * 110) + '" y="' + (40 + Math.floor(i / 2) * 140) + '" width="100" height="100" rx="10" fill="#f6e6d6" stroke="#b08a6a" stroke-width="2"/>';
  s += '<rect x="443" y="20" width="14" height="280" fill="url(#gw-g2)"/><defs><linearGradient id="gw-g2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--rijk)"/><stop offset="1" stop-color="var(--arm)"/></linearGradient></defs>';
  s += pijl(450, 90, 400, 90, '#2a8fd6', 3) + pijl(400, 230, 448, 230, '#666', 3) + T(470, 180, 'haarvat in', 'start', 'k') + T(470, 196, 'een spier', 'start', 'k');
  s += T(300, 312, 'blauw pijltje = zuurstof · grijs pijltje = koolstofdioxide', 'middle', 'k zacht') + '</svg>';
  return {svg: s};
};

/* ================= TRANSPORT NAAR DE CELLEN (8 stappen) ================= */
var TRANSPORT_STAPPEN = [
  'De bloedsomloop brengt voedingsstoffen in het bloedplasma tot vlak bij je cellen.',
  'Bloedplasma met voedingsstoffen verlaat het haarvat door gaatjes in de bloedvatwand.',
  'Het bloedplasma komt tussen je cellen en heet dan weefselvloeistof.',
  'Je cellen nemen voedingsstoffen op en geven afvalstoffen af aan de weefselvloeistof.',
  'Het grootste deel van de weefselvloeistof met afvalstoffen keert terug in het haarvat.',
  'Het bloedplasma vervoert de afvalstoffen verder in de bloedsomloop.',
  'Een klein deel van de weefselvloeistof stroomt in een lymfevat.',
  'Lymfe voert de afvalstoffen af.'
];
F.TRANSPORT_STAPPEN = TRANSPORT_STAPPEN;
F.transport = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 600 400', 'Een haarvat loopt langs weefselcellen. Bloedplasma met voedingsstoffen gaat door gaatjes in de wand naar buiten en heet dan weefselvloeistof. De cellen nemen voedingsstoffen op en geven afvalstoffen af. De meeste weefselvloeistof gaat terug het haarvat in. Een klein deel gaat een lymfevat in en heet dan lymfe.');
  s += '<defs><linearGradient id="tr-g" x1="0" x2="1"><stop offset="0" stop-color="var(--rijk-bg)"/><stop offset="1" stop-color="var(--arm-bg)"/></linearGradient></defs>';
  s += '<rect x="0" y="40" width="600" height="80" fill="url(#tr-g)"/><path d="M0 40 H600" stroke="#7c2430" stroke-width="4"/><path d="M0 120 H150 M180 120 H420 M450 120 H600" stroke="#7c2430" stroke-width="4"/>';
  s += T(20, 30, 'haarvat', 'start', 'k vet') + pijl(470, 25, 580, 25, 'var(--ol-ink)', 2) + T(462, 30, 'naar het hart', 'end', 'k');
  s += '<rect x="0" y="122" width="600" height="190" fill="#fbf6e4"/>';
  for (var i = 0; i < 4; i++) s += '<rect x="' + (40 + i * 130) + '" y="190" width="100" height="90" rx="14" fill="#f6e6d6" stroke="#b08a6a" stroke-width="2"/><circle cx="' + (90 + i * 130) + '" cy="235" r="12" fill="#b08a6a"/>';
  s += T(150, 300, 'weefselcellen', 'middle', 'k zacht') + T(560, 160, 'weefsel-', 'end', 'k') + T(560, 176, 'vloeistof', 'end', 'k');
  s += '<path d="M600 330 H360 C330 330 320 310 330 290" stroke="#a7c46a" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M600 330 H360 C330 330 320 310 330 290" stroke="#e9f2d6" stroke-width="22" fill="none" stroke-linecap="round"/>';
  s += T(470, 375, 'lymfevat', 'middle', 'k vet');
  s += '<g class="tr-deeltjes"></g>';
  s += '<g class="tr-nr"></g>';
  s += '<style>.tr-nr circle{fill:#fff;stroke:var(--ol-ink);stroke-width:2}.tr-nr text{font-weight:700;font-size:14px}</style></svg>';
  var NR = [[60, 80], [165, 140], [250, 165], [150, 235], [435, 140], [560, 80], [335, 280], [540, 330]];
  return {svg: s, start: function (root) {
    var g = q(root, '.tr-deeltjes'), nr = q(root, '.tr-nr');
    function zet(t) {
      var stap = Math.min(7, Math.floor(t / 2.2)); if (opt.stap != null) stap = opt.stap;
      var u = (t % 2.2) / 2.2;
      if (opt.opStap) opt.opStap(stap);
      nr.innerHTML = NR.map(function (p, k) { return k > stap ? '' : '<g' + (k === stap ? ' style="opacity:1"' : ' style="opacity:.55"') + '><circle cx="' + p[0] + '" cy="' + p[1] + '" r="12"/><text x="' + p[0] + '" y="' + (p[1] + 5) + '" text-anchor="middle">' + (k + 1) + '</text></g>'; }).join('');
      var h = '', k;
      // voedingsstoffen (geel) en afvalstoffen (grijs)
      for (k = 0; k < 7; k++) {
        var f = (t * .25 + k / 7) % 1, x, y;
        if (stap === 0) { x = f * 600; y = 80; }
        else if (stap === 1) { x = 150 + k * 4; y = lerp(80, 150, f); }
        else if (stap === 2) { x = 160 + k * 50; y = 160 + Math.sin(t + k) * 6; }
        else { x = 60 + k * 70; y = lerp(160, 210, f); }
        h += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="6" fill="#e0a800" stroke="#7a5a00"/>';
      }
      if (stap >= 3) for (k = 0; k < 6; k++) {
        var f2 = (t * .25 + k / 6) % 1, x2, y2;
        if (stap === 3) { x2 = 90 + (k % 4) * 130; y2 = lerp(190, 150, f2); }
        else if (stap === 4) { x2 = 435 + k * 3; y2 = lerp(150, 85, f2); }
        else if (stap === 5) { x2 = 440 + f2 * 160; y2 = 85; }
        else if (stap === 6) { x2 = lerp(300, 335, f2); y2 = lerp(170, 290, f2); }
        else { x2 = 360 + f2 * 240; y2 = 330; }
        h += '<rect x="' + (x2 - 5).toFixed(1) + '" y="' + (y2 - 5).toFixed(1) + '" width="10" height="10" fill="#7d8796" stroke="#3a4250"/>';
      }
      g.innerHTML = h;
    }
    if (opt.stap != null) { var sp0 = speler(root, zet, {stil: 1}); return sp0.stop; }
    return speler(root, zet, {stil: 17, duur: 17.6}).stop;
  }};
};

/* ================= LEVER ================= */
F.lever = function () {
  var s = svgOpen('0 0 560 380', 'De lever met haar bloedvaten. De leverslagader brengt zuurstofrijk bloed. De poortader brengt bloed met voedingsstoffen uit maag en darmen. De leveraders voeren bloed af naar de onderste holle ader. Onder de lever zit de galblaas.');
  s += '<path d="M60 120 C80 60 250 40 420 70 C500 85 520 120 470 160 C420 200 330 230 230 240 C140 248 70 220 60 120 Z" fill="#8a3d2a" stroke="#4a1c10" stroke-width="3"/>';
  s += '<ellipse cx="250" cy="250" rx="26" ry="16" fill="#5f8f3a" stroke="#2f4f1a" stroke-width="2"/>';
  s += '<path d="M300 20 V330" stroke="' + ARM + '" stroke-width="26"/>';
  s += '<path d="M300 90 C270 95 240 100 210 110" stroke="' + ARM + '" stroke-width="12" fill="none"/>';
  s += '<path d="M200 340 C200 290 205 260 215 220" stroke="#5d4f9c" stroke-width="18" fill="none"/>';
  s += '<path d="M330 340 C330 290 320 260 300 230" stroke="' + RIJK + '" stroke-width="10" fill="none"/>';
  s += T(318, 18, 'onderste holle ader', 'start', 'k vet') + T(150, 80, 'leverader', 'end', 'k') + wijs(155, 76, 215, 106);
  s += T(20, 300, 'poortader', 'start', 'k vet') + T(20, 316, 'voedingsstoffen', 'start', 'k') + T(20, 332, 'uit de darmen', 'start', 'k') + wijs(110, 306, 200, 300);
  s += T(345, 330, 'leverslagader', 'start', 'k vet') + T(345, 346, 'zuurstofrijk bloed', 'start', 'k');
  s += T(250, 290, 'galblaas', 'middle', 'k') + T(150, 160, 'lever', 'middle', 'vet');
  s += '<style>.tk text.wit{fill:#fff}</style>';
  s += '</svg>';
  return {svg: s.replace(T(150, 160, 'lever', 'middle', 'vet'), '<text x="150" y="160" text-anchor="middle" class="vet" style="fill:#fff">lever</text>')};
};

/* ================= NIEREN ================= */
F.nieren = function () {
  var s = svgOpen('0 0 560 430', 'De nieren en de urinewegen. Twee nieren liggen links en rechts van de wervelkolom, aan de kant van je rug. Elke nier krijgt bloed via de nierslagader uit de aorta en geeft schoon bloed af via de nierader aan de holle ader. De urine gaat via de urineleiders naar de blaas en via de plasbuis naar buiten.');
  function nier(x, m) {
    return '<path d="M' + x + ' 70 C' + (x - 70 * m) + ' 70 ' + (x - 75 * m) + ' 220 ' + x + ' 220 C' + (x + 40 * m) + ' 220 ' + (x + 30 * m) + ' 165 ' + (x + 45 * m) + ' 145 C' + (x + 30 * m) + ' 125 ' + (x + 40 * m) + ' 70 ' + x + ' 70 Z" fill="#8f2e2e" stroke="#4a1010" stroke-width="3"/>';
  }
  s += '<path d="M150 170 C160 250 230 300 250 335 M410 170 C400 250 330 300 310 335" stroke="#e8d27a" stroke-width="8" fill="none"/>';
  s += nier(150, 1) + nier(410, -1);
  s += '<path d="M262 10 V260" stroke="' + ARM + '" stroke-width="20"/><path d="M298 10 V260" stroke="' + RIJK + '" stroke-width="18"/>';
  s += '<path d="M195 130 H262 M365 130 H262" stroke="' + ARM + '" stroke-width="9"/>';
  s += '<path d="M195 155 H298 M365 155 H298" stroke="' + RIJK + '" stroke-width="9"/>';
  s += '<ellipse cx="280" cy="360" rx="52" ry="36" fill="#f3e6a6" stroke="#8a7a30" stroke-width="3"/><path d="M280 396 V428" stroke="#e8d27a" stroke-width="8"/>';
  s += T(110, 60, 'nier', 'middle', 'vet') + T(450, 60, 'nier', 'middle', 'vet') + T(280, 365, 'blaas', 'middle', 'k vet');
  s += T(16, 300, 'urineleider', 'start', 'k') + wijs(90, 290, 190, 262) + T(345, 422, 'plasbuis', 'start', 'k') + wijs(343, 418, 286, 414);
  s += T(470, 118, 'nierader', 'start', 'k') + wijs(468, 122, 372, 130) + T(470, 176, 'nierslagader', 'start', 'k') + wijs(468, 170, 372, 155);
  s += T(250, 22, 'holle ader', 'end', 'k') + T(310, 22, 'aorta', 'start', 'k');
  return {svg: s + '</svg>'};
};

/* ================= AFWEER ================= */
function bacterie(x, y, r, kl) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (r || 0) + ')"><rect x="-14" y="-6" width="28" height="12" rx="6" fill="' + (kl || '#6aa84f') + '" stroke="#2f5f1f" stroke-width="1.5"/></g>'; }
function virus(x, y) { var h = '<g transform="translate(' + x + ' ' + y + ')"><circle r="8" fill="#e06666" stroke="#7c1f1f" stroke-width="1.5"/>'; for (var a = 0; a < 8; a++) { var c = Math.cos(a * .785), s = Math.sin(a * .785); h += '<path d="M' + (c * 8) + ' ' + (s * 8) + ' L' + (c * 13) + ' ' + (s * 13) + '" stroke="#7c1f1f" stroke-width="2"/>'; } return h + '</g>'; }
function schimmel(x, y) { return '<g transform="translate(' + x + ' ' + y + ')" fill="none" stroke="#8a6d3b" stroke-width="3" stroke-linecap="round"><path d="M0 18 V-4 M0 4 L-12 -10 M0 0 L12 -14"/><circle cx="0" cy="-6" r="4" fill="#c9a76b"/><circle cx="-12" cy="-12" r="4" fill="#c9a76b"/><circle cx="12" cy="-16" r="4" fill="#c9a76b"/></g>'; }
function antistof(x, y, a) { return '<g transform="translate(' + x + ' ' + y + ') rotate(' + (a || 0) + ')"><path d="M0 10 V0 L-7 -9 M0 0 L7 -9" stroke="#1f6f8b" stroke-width="3" fill="none" stroke-linecap="round"/></g>'; }
F.bacterie = bacterie; F.virus = virus; F.antistof = antistof;

F.verwekkers = function () {
  var s = svgOpen('0 0 560 220', 'Drie soorten ziekteverwekkers. Bacteriën, bijvoorbeeld bij longontsteking. Virussen, bijvoorbeeld bij griep. Schimmels, bijvoorbeeld bij zwemmerseczeem.');
  s += bacterie(70, 80, 10) + bacterie(110, 100, -30) + bacterie(90, 120, 60) + T(95, 170, 'bacteriën', 'middle', 'vet') + T(95, 190, 'longontsteking', 'middle', 'k');
  s += virus(260, 80) + virus(300, 110) + virus(270, 125) + T(280, 170, 'virussen', 'middle', 'vet') + T(280, 190, 'griep', 'middle', 'k');
  s += schimmel(440, 100) + schimmel(475, 110) + T(460, 170, 'schimmels', 'middle', 'vet') + T(460, 190, 'zwemmerseczeem', 'middle', 'k');
  return {svg: s + '</svg>'};
};

F.linie1 = function () {
  var s = svgOpen('-90 0 650 420', 'De eerste verdedigingslinie aan de buitenkant van je lichaam: de huid, de slijmvliezen in neus en luchtwegen, traanvocht, speeksel en maagzuur. Ze houden ziekteverwekkers tegen.');
  s += '<path d="M240 30 C190 30 170 70 175 110 C178 140 195 160 210 168 L205 200 C140 210 120 240 115 300 L105 420 H415 L405 300 C400 240 380 210 315 200 L310 168 C325 160 342 140 345 110 C350 70 330 30 280 30 Z" fill="#f1d3c2" stroke="#7c4a3a" stroke-width="3"/>';
  s += '<ellipse cx="235" cy="95" rx="10" ry="6" fill="#fff" stroke="#555"/><ellipse cx="285" cy="95" rx="10" ry="6" fill="#fff" stroke="#555"/><path d="M245 140 Q260 150 275 140" stroke="#7c4a3a" stroke-width="3" fill="none"/>';
  s += '<ellipse cx="270" cy="320" rx="50" ry="34" fill="#f2c4b0" stroke="#7c4a3a" stroke-width="2"/>';
  s += wijs(80, 60, 228, 100) + T(76, 50, 'traanvocht', 'end', 'k vet');
  s += wijs(80, 130, 258, 118) + T(76, 126, 'slijmvliezen', 'end', 'k vet') + T(76, 142, 'in de neus', 'end', 'k');
  s += wijs(470, 140, 262, 145) + T(474, 136, 'speeksel', 'start', 'k vet');
  s += wijs(470, 260, 405, 290) + T(474, 256, 'huid', 'start', 'k vet');
  s += wijs(470, 330, 315, 322) + T(474, 326, 'maagzuur', 'start', 'k vet');
  s += wijs(80, 250, 230, 205) + T(76, 246, 'slijmvliezen', 'end', 'k vet') + T(76, 262, 'in de luchtwegen', 'end', 'k');
  s += bacterie(160, 30, 20) + bacterie(420, 200, -40) + virus(470, 60);
  return {svg: s + '</svg>'};
};

F.vreetcel = function () {
  var s = svgOpen('0 0 560 300', 'Een witte bloedcel sluit een bacterie in en eet hem op, in vier stappen: de witte bloedcel komt bij de bacterie, omsluit hem met uitstulpingen, de bacterie zit binnenin, en wordt afgebroken.');
  s += '<path class="vc" fill="#efe9f6" stroke="#6a4c93" stroke-width="3"/><circle class="vk" r="22" fill="#6a4c93"/><g class="vb"></g>';
  s += '<text class="vt vet" x="280" y="285" text-anchor="middle"></text></svg>';
  return {svg: s, start: function (root) {
    var vc = q(root, '.vc'), vk = q(root, '.vk'), vb = q(root, '.vb'), vt = q(root, '.vt');
    var tit = ['1 · De witte bloedcel herkent de bacterie.', '2 · Hij stulpt om de bacterie heen.', '3 · De bacterie zit ingesloten.', '4 · De bacterie wordt afgebroken.'];
    return speler(root, function (t) {
      var st = Math.min(3, Math.floor(t / 2.5)), u = zacht((t % 2.5) / 2.5); if (t >= 10) { st = 3; u = 1; }
      vt.textContent = tit[st];
      var cx = st === 0 ? lerp(160, 230, u) : 230, arm = st === 1 ? u : st >= 2 ? 1 : 0;
      var d = 'M' + (cx - 100) + ' 140 C' + (cx - 100) + ' 60 ' + (cx - 20) + ' 40 ' + (cx + 20) + ' 50 C' + (cx + 70 + 70 * arm) + ' ' + (60 - 30 * arm) + ' ' + (cx + 150 + 40 * arm) + ' ' + (80 - 20 * arm) + ' ' + (cx + 120 + 60 * arm) + ' ' + (120 - 10 * arm) +
        ' C' + (cx + 90) + ' 125 ' + (cx + 90) + ' 155 ' + (cx + 120 + 60 * arm) + ' ' + (160 + 10 * arm) + ' C' + (cx + 150 + 40 * arm) + ' ' + (200 + 20 * arm) + ' ' + (cx + 70) + ' 240 ' + (cx + 10) + ' 235 C' + (cx - 60) + ' 230 ' + (cx - 100) + ' 210 ' + (cx - 100) + ' 140 Z';
      vc.setAttribute('d', d); vk.setAttribute('cx', cx - 30); vk.setAttribute('cy', 150);
      var bx = st <= 1 ? 360 : lerp(360, cx + 40, st === 2 ? u : 1);
      var op = st === 3 ? 1 - u : 1;
      vb.innerHTML = '<g opacity="' + op.toFixed(2) + '">' + bacterie(bx, 140, 0) + (st === 3 ? bacterie(bx + 10, 150, 60) : '') + '</g>';
    }, {duur: 10.5, stil: 7}).stop;
  }};
};

F.antistoffen = function () {
  var s = svgOpen('0 0 560 300', 'Een witte bloedcel maakt antistoffen. De antistoffen passen precies op één soort ziekteverwekker en plakken eraan vast. Zo worden de ziekteverwekkers onschadelijk gemaakt.');
  s += wbc(110, 150, 70);
  for (var i = 0; i < 9; i++) s += antistof(210 + (i % 3) * 40, 70 + Math.floor(i / 3) * 70, -90 + i * 25);
  s += virus(430, 90) + antistof(412, 90, 90) + antistof(448, 90, -90) + antistof(430, 72, 180) + virus(470, 200) + antistof(452, 200, 90) + antistof(470, 218, 0);
  s += T(110, 260, 'witte bloedcel', 'middle', 'k vet') + T(250, 280, 'antistoffen', 'middle', 'k vet') + T(450, 270, 'virussen met antistoffen', 'middle', 'k vet');
  return {svg: s + '</svg>'};
};

/* grafiek: hoeveelheid antistof in de tijd. gebeurtenissen: [{t:dag, soort:'ziek'|'prik'}] */
F.grafiek = function (opt) {
  opt = opt || {};
  var W = 560, H = 300, X0 = 60, Y0 = 250, XW = 470, YH = 210, dagen = opt.dagen || 120;
  var s = svgOpen('0 0 ' + W + ' ' + (H + 20), opt.alt || 'Grafiek van de hoeveelheid antistof in het bloed tegen de tijd.');
  s += '<path d="M' + X0 + ' 30 V' + Y0 + ' H' + (X0 + XW) + '" stroke="var(--ol-ink)" stroke-width="2" fill="none"/>';
  s += '<text x="18" y="140" transform="rotate(-90 18 140)" text-anchor="middle" class="k">hoeveelheid antistof</text>' + T(X0 + XW / 2, Y0 + 40, 'tijd in dagen', 'middle', 'k');
  for (var d = 0; d <= dagen; d += 30) s += '<path d="M' + (X0 + d / dagen * XW) + ' ' + Y0 + ' v6" stroke="var(--ol-ink)"/>' + T(X0 + d / dagen * XW, Y0 + 20, d, 'middle', 'k');
  s += '<path class="gr-lijn" fill="none" stroke="#1f6f8b" stroke-width="4"/><g class="gr-ev"></g><path class="gr-grens" d="M' + X0 + ' ' + (Y0 - YH * .35) + ' H' + (X0 + XW) + '" stroke="var(--ol-soft)" stroke-dasharray="5 5"/>' + T(X0 + XW, Y0 - YH * .35 - 6, 'genoeg om te beschermen', 'end', 'k zacht');
  s += '</svg>';
  /* model: na elke ontmoeting stijgt de antistof. 1e keer: na ~5 dagen, langzaam, piek 0,5. 2e keer (of na prik): binnen 2 dagen, piek 1. */
  function niveau(ev, t) {
    var v = 0, gezien = 0;
    ev.forEach(function (e) {
      if (t < e.t) return;
      var x = t - e.t, eerst = gezien === 0, piek = eerst ? (e.soort === 'prik' ? .45 : .55) : 1, wacht = eerst ? 6 : 1.5, op = eerst ? 10 : 4;
      var a = x < wacht ? 0 : x < wacht + op ? piek * zacht((x - wacht) / op) : piek * Math.exp(-(x - wacht - op) / (eerst ? 25 : 45));
      v = Math.max(v, a + (eerst ? 0 : 0.08)); gezien++;
    });
    return Math.min(1.05, v);
  }
  function ziek(ev, t) {
    /* ziek als er een besmetting is en de antistof op dat moment nog onder de grens zit */
    var z = 0;
    ev.forEach(function (e) {
      if (e.soort !== 'ziek' || t < e.t || t > e.t + 14) return;
      var bescherm = niveau(ev, e.t + 1) > .35 || ev.some(function (f) { return f !== e && f.t < e.t; });
      var x = t - e.t, k = bescherm ? .12 : 1;
      z = Math.max(z, k * (x < 2 ? x / 2 : x < 9 ? 1 : 1 - (x - 9) / 5));
    });
    return klem(z);
  }
  return {svg: s, niveau: niveau, ziek: ziek, start: function (root) {
    var lijn = q(root, '.gr-lijn'), evg = q(root, '.gr-ev');
    root._grafiek = function (ev, tot) {
      var d = '';
      for (var t = 0; t <= Math.min(dagen, tot); t += .5) d += (t ? 'L' : 'M') + (X0 + t / dagen * XW).toFixed(1) + ' ' + (Y0 - niveau(ev, t) * YH).toFixed(1) + ' ';
      lijn.setAttribute('d', d);
      evg.innerHTML = ev.map(function (e, i) {
        var x = X0 + e.t / dagen * XW;
        return '<path d="M' + x + ' ' + Y0 + ' V40" stroke="' + (e.soort === 'ziek' ? '#b3261e' : '#1f6f8b') + '" stroke-dasharray="3 4"/>' + '<text x="' + x + '" y="' + (32 - (i % 2) * 14) + '" text-anchor="middle" class="k vet">' + (e.label || (e.soort === 'ziek' ? 'besmetting' : 'prik')) + '</text>';
      }).join('');
    };
    if (opt.ev) root._grafiek(opt.ev, dagen);
  }};
};

/* ================= EHBO ================= */
F.ehbo4 = function () {
  var s = svgOpen('0 0 600 250', 'De vier vaste stappen bij een noodsituatie: 1 zorg voor veiligheid, 2 beoordeel het slachtoffer, 3 bel 1-1-2 als het ernstig is, 4 verleen eerste hulp.');
  var stappen = [['1', 'veiligheid', 'eerst jezelf'], ['2', 'beoordelen', 'kijk, luister, voel, ruik'], ['3', 'bel 1-1-2', 'luidspreker aan'], ['4', 'eerste hulp', 'niet verplaatsen']];
  stappen.forEach(function (st, i) {
    var x = 20 + i * 147;
    s += '<rect x="' + x + '" y="30" width="130" height="150" rx="14" fill="#fff" stroke="var(--ol-line)" stroke-width="2.5"/><circle cx="' + (x + 65) + '" cy="72" r="26" fill="var(--vak)"/>' +
      '<text x="' + (x + 65) + '" y="81" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:24px">' + st[0] + '</text>' + T(x + 65, 130, st[1], 'middle', 'vet') + T(x + 65, 152, st[2], 'middle', 'k');
    if (i < 3) s += pijl(x + 132, 105, x + 146, 105, 'var(--ol-ink)', 2);
  });
  return {svg: s + '</svg>'};
};
F.snijwond = function () {
  var s = svgOpen('0 0 600 240', 'Een kleine snijwond verzorgen: spoel de wond schoon met water, maak de huid rondom schoon met een ontsmettingsmiddel, trek de wondranden naar elkaar toe met hechtstrips, bedek met steriel verband, en neem bij twijfel contact op met de huisarts.');
  var st = ['spoel met water', 'ontsmet de huid rondom', 'hechtstrips', 'steriel verband', 'twijfel? huisarts'];
  st.forEach(function (t, i) {
    var x = 12 + i * 118;
    s += '<rect x="' + x + '" y="20" width="106" height="150" rx="12" fill="#fff" stroke="var(--ol-line)" stroke-width="2"/>' +
      '<ellipse cx="' + (x + 53) + '" cy="80" rx="40" ry="26" fill="#f1d3c2"/><path d="M' + (x + 30) + ' 80 H' + (x + 76) + '" stroke="#c0262d" stroke-width="' + (i < 2 ? 4 : 2) + '"/>';
    if (i === 0) s += '<path d="M' + (x + 53) + ' 30 v26" stroke="#5aa0e0" stroke-width="4" stroke-dasharray="4 4"/>';
    if (i === 1) s += '<circle cx="' + (x + 53) + '" cy="80" r="36" fill="none" stroke="#c48a2a" stroke-width="3" stroke-dasharray="4 3"/>';
    if (i === 2) for (var k = 0; k < 3; k++) s += '<rect x="' + (x + 36 + k * 12) + '" y="64" width="6" height="32" fill="#fff" stroke="#999"/>';
    if (i === 3) s += '<rect x="' + (x + 18) + '" y="58" width="70" height="44" rx="4" fill="#fff" stroke="#999"/>';
    if (i === 4) s += '<text x="' + (x + 53) + '" y="88" text-anchor="middle" style="font-size:26px;font-weight:700;fill:var(--ol-hint)">?</text>';
    s += T(x + 53, 140, (i + 1) + '', 'middle', 'vet') + T(x + 53, 200, t.split(' ').slice(0, 2).join(' '), 'middle', 'k') + T(x + 53, 216, t.split(' ').slice(2).join(' '), 'middle', 'k');
  });
  return {svg: s + '</svg>'};
};
F.bloedneus = function () {
  var s = svgOpen('0 0 560 320', 'Bij een bloedneus: ga zitten met je hoofd een beetje naar voren. Knijp je neus dicht net onder het neusbeen, op het zachte deel. Doe dat ongeveer tien minuten. Houd je hoofd niet achterover.');
  s += '<g transform="rotate(12 220 200)"><path d="M150 60 C230 40 300 70 312 128 L316 150 C326 168 342 190 348 204 C343 212 333 214 324 212 L321 222 C329 228 329 236 321 240 C327 246 325 254 317 258 C321 275 311 292 289 296 C259 300 240 302 228 330 L218 380 H120 L130 300 C90 270 80 220 85 170 C90 110 110 75 150 60 Z" fill="#f1d3c2" stroke="#7c4a3a" stroke-width="3"/>' +
    '<ellipse cx="270" cy="140" rx="9" ry="6" fill="#fff" stroke="#555"/>' +
    '</g><path d="M440 190 L352 216 M440 268 L350 244" stroke="#7c4a3a" stroke-width="24" stroke-linecap="round"/><path d="M440 190 L352 216 M440 268 L350 244" stroke="#e8c2ad" stroke-width="19" stroke-linecap="round"/>';
  s += wijs(420, 128, 350, 228) + T(424, 108, 'knijp hier dicht:', 'start', 'k vet') + T(424, 124, 'het zachte deel,', 'start', 'k') + T(424, 140, 'onder het neusbeen', 'start', 'k');
  s += pijl(120, 40, 190, 52, 'var(--ol-good)', 3) + T(20, 30, 'hoofd een beetje voorover', 'start', 'k vet');
  s += T(460, 310, '± 10 minuten', 'middle', 'vet');
  s += T(20, 300, 'niet achterover!', 'start', 'k vet') + '</svg>';
  return {svg: s};
};

F.aed = function () {
  var s = svgOpen('0 0 520 260', 'Het logo van een AED: een hart met een bliksemschicht. Een AED geeft het hart een elektrische schok als dat nodig is. Het apparaat zegt precies wat je moet doen.');
  s += '<rect x="20" y="20" width="200" height="200" rx="20" fill="#17703f"/><path d="M120 190 C60 150 40 120 40 90 C40 60 70 45 95 55 C108 60 115 70 120 80 C125 70 132 60 145 55 C170 45 200 60 200 90 C200 120 180 150 120 190 Z" fill="#fff"/><path d="M128 70 L104 120 H124 L110 165 L146 105 H124 Z" fill="#17703f"/>';
  s += T(250, 70, 'AED', 'start', 'vet') + T(250, 100, 'herkent storingen in de hartslag', 'start', 'k') + T(250, 124, 'geeft zo nodig een schok', 'start', 'k') + T(250, 148, 'test eerst of een schok nodig is', 'start', 'k') + T(250, 172, 'vertelt wat je moet doen', 'start', 'k');
  return {svg: s + '</svg>'};
};
F.verbanddoos = function () {
  var s = svgOpen('0 0 600 250', 'Wat zit er in een verbanddoos: pleisters (wondpleister, kleefpleister, hechtstrips), verband (steriel gaas, snelverband, zwachtel), een pincet, een verbandschaar en een ontsmettingsmiddel.');
  var d = [['pleisters', 'wondpleister, kleefpleister, hechtstrips'], ['verband', 'steriel gaas, snelverband, zwachtel'], ['pincet', 'splinter of teek eruit'], ['verbandschaar', 'één scherpe, één stompe punt'], ['ontsmetten', 'bijvoorbeeld jodium']];
  d.forEach(function (x, i) {
    var y = 20 + i * 44;
    s += '<rect x="20" y="' + y + '" width="34" height="34" rx="6" fill="var(--vak-soft)" stroke="var(--vak)" stroke-width="2"/>' + T(37, y + 23, i + 1, 'middle', 'vet') + T(70, y + 15, x[0], 'start', 'vet') + T(70, y + 31, x[1], 'start', 'k');
  });
  s += '<rect x="400" y="60" width="170" height="130" rx="12" fill="#17703f"/><path d="M485 85 V165 M445 125 H525" stroke="#fff" stroke-width="18"/>';
  return {svg: s + '</svg>'};
};
F.hygiene = function () {
  var s = svgOpen('0 0 600 200', 'Zo voorkom je dat ziekteverwekkers zich verspreiden: handen wassen, hoesten in je elleboog, papieren zakdoekjes gebruiken en hygiënisch werken als je eten klaarmaakt.');
  ['handen wassen', 'hoesten in je elleboog', 'papieren zakdoekje', 'schoon werken met eten'].forEach(function (t, i) {
    var x = 15 + i * 147;
    s += '<rect x="' + x + '" y="20" width="130" height="160" rx="14" fill="#fff" stroke="var(--ol-line)" stroke-width="2"/>' + '<circle cx="' + (x + 65) + '" cy="80" r="34" fill="var(--vak-soft)" stroke="var(--vak)" stroke-width="2"/>' +
      '<path d="M' + (x + 50) + ' 80 l10 10 l22 -22" stroke="var(--vak)" stroke-width="6" fill="none" stroke-linecap="round"/>' + T(x + 65, 140, t.split(' ').slice(0, 2).join(' '), 'middle', 'k vet') + T(x + 65, 158, t.split(' ').slice(2).join(' '), 'middle', 'k vet');
  });
  return {svg: s + '</svg>'};
};

/* ================= VERKALKING ================= */
F.verkalking = function () {
  var s = svgOpen('0 0 600 260', 'Aderverkalking in vier stappen: een gezond bloedvat, een bloedvat met een beetje vet aan de binnenkant, een vernauwd bloedvat, en een bloedvat dat helemaal dicht zit door een bloedprop.');
  var st = [['gezond', 0], ['vetafzetting', .3], ['vernauwd', .62], ['dicht: bloedprop', 1]];
  st.forEach(function (x, i) {
    var cx = 75 + i * 150, v = x[1];
    s += '<circle cx="' + cx + '" cy="110" r="60" fill="#e8b4a8" stroke="#7c2430" stroke-width="2"/><circle cx="' + cx + '" cy="110" r="46" fill="var(--rijk-bg)"/>';
    if (v) s += '<path d="M' + (cx - 46) + ' 110 A46 46 0 0 1 ' + (cx + 46) + ' 110 C' + (cx + 30) + ' ' + (110 + 40 * v - 10) + ' ' + (cx - 30) + ' ' + (110 + 40 * v - 10) + ' ' + (cx - 46) + ' 110 Z" fill="#f2d7a6" stroke="#8a5a00" stroke-width="1.5"/>';
    if (v >= 1) s += '<circle cx="' + cx + '" cy="135" r="15" fill="#7a1f1f"/>';
    s += T(cx, 200, x[0], 'middle', 'k vet');
  });
  s += T(300, 245, 'dwarsdoorsnede van een slagader', 'middle', 'k zacht');
  return {svg: s + '</svg>'};
};

/* ================= HARTSLAG METEN ================= */
F.pols = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 560 260', 'Een hartslaglijn die beweegt. In rust klopt het hart ongeveer 70 keer per minuut. Na inspanning sneller. Je telt 15 seconden je polsslag en vermenigvuldigt met 4.');
  s += '<rect x="20" y="20" width="520" height="140" rx="10" fill="#fff" stroke="var(--ol-line)" stroke-width="2"/><path class="ps" fill="none" stroke="var(--rijk)" stroke-width="3"/>';
  s += '<text class="pt vet" x="280" y="200" text-anchor="middle"></text><text class="pt2 k" x="280" y="228" text-anchor="middle"></text>';
  return {svg: s + '</svg>', start: function (root) {
    var p = q(root, '.ps'), tt = q(root, '.pt'), t2 = q(root, '.pt2');
    return speler(root, function (t) {
      var bpm = t % 16 < 8 ? 72 : 140, per = 60 / bpm, d = '';
      for (var x = 0; x <= 520; x += 2) {
        var tt0 = t - (520 - x) / 120, f = ((tt0 % per) + per) % per / per, y = 90;
        if (f < .04) y = 90 - f / .04 * 50; else if (f < .08) y = 40 + (f - .04) / .04 * 80; else if (f < .11) y = 120 - (f - .08) / .03 * 30;
        d += (x ? 'L' : 'M') + (20 + x) + ' ' + y.toFixed(1);
      }
      p.setAttribute('d', d);
      tt.textContent = bpm === 72 ? 'In rust: 72 slagen per minuut' : 'Na 10 kniebuigingen: 140 slagen per minuut';
      t2.textContent = 'In 15 seconden tel je ' + bpm / 4 + ' slagen. ' + bpm / 4 + ' × 4 = ' + bpm + '.';
    }, {stil: 2}).stop;
  }};
};

/* maakt id's in een tekening uniek, zodat dezelfde tekening twee keer op de pagina kan staan */
var teller = 0;
function uniek(html) {
  var n = ++teller;
  return html.replace(/ id="([^"]+)"/g, ' id="$1-u' + n + '"').replace(/url\(#([^)]+)\)/g, 'url(#$1-u' + n + ')');
}
window.TK = {uniek: uniek, fig: F, speler: speler, opLijn: opLijn, zacht: zacht, MINDER: MINDER, HART_ROUTE: HART_ROUTE};
})();
