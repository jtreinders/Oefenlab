/* Ademhalingslab – tekeningen (eigen werk, inline SVG) en een kleine afspeler voor animaties.
   Elke tekening: TK.fig.naam(opties) → {svg:'<svg…>', start:function(root){… return stopFunctie}}.
   De afspeler en de hulpjes zijn dezelfde als in het Bloedsomlooplab. */
(function () {
'use strict';
var MINDER = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
var RIJK = 'var(--rijk)', ARM = 'var(--arm)', O = '#e8343c', C = '#4a4a4a';

/* ---------- afspeler ---------- */
function speler(root, tick, opt) {
  opt = opt || {};
  var knop = opt.knop || root.querySelector(':scope > .speel');
  if (!knop) { knop = document.createElement('button'); knop.className = 'speel'; knop.type = 'button'; root.appendChild(knop); }
  var t = 0, laatst = null, loopt = !MINDER, klaar = false, raf = 0, weg = false;
  function zet() {
    knop.textContent = klaar ? '↻' : loopt ? '❚❚' : '▶';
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
    if (klaar) { t = 0; klaar = false; loopt = true; } else loopt = !loopt;
    laatst = null; zet(); tick(t, 0);
  }
  knop.addEventListener('click', klik);
  if (MINDER && opt.stil != null) t = opt.stil;
  tick(t, 0);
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
function pijl(x1, y1, x2, y2, kleur, dik) {
  var a = Math.atan2(y2 - y1, x2 - x1), k = kleur || 'var(--ol-ink)', w = dik || 3, l = 6 + w * 2;
  var hx = x2 - Math.cos(a) * l, hy = y2 - Math.sin(a) * l;
  return '<path d="M' + x1 + ' ' + y1 + ' L' + hx.toFixed(1) + ' ' + hy.toFixed(1) + '" stroke="' + k + '" stroke-width="' + w + '" fill="none" stroke-linecap="round"/>' +
    '<path d="M' + x2 + ' ' + y2 + ' L' + (hx + Math.cos(a + 1.57) * l * .55).toFixed(1) + ' ' + (hy + Math.sin(a + 1.57) * l * .55).toFixed(1) + ' L' + (hx - Math.cos(a + 1.57) * l * .55).toFixed(1) + ' ' + (hy - Math.sin(a + 1.57) * l * .55).toFixed(1) + ' Z" fill="' + k + '"/>';
}
function svgOpen(vb, alt, cls) { return '<svg class="tk' + (cls ? ' ' + cls : '') + '" viewBox="' + vb + '" role="img" aria-label="' + alt.replace(/"/g, '&quot;') + '">'; }
function q(root, s) { return root.querySelector(s); }
function qa(root, s) { return Array.prototype.slice.call(root.querySelectorAll(s)); }
function lerp(a, b, t) { return a + (b - a) * t; }
function klem(x) { return Math.max(0, Math.min(1, x)); }
function zacht(x) { x = klem(x); return x * x * (3 - 2 * x); }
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
/* vast 'toeval': dezelfde getallen bij elke keer tekenen */
function toeval(n) { var x = Math.sin(n * 12.9898) * 43758.5453; return x - Math.floor(x); }
/* moleculen: zuurstof (O₂) en koolstofdioxide (CO₂), in de atoomkleuren van de andere labs */
function o2(r) { r = r || 5; return '<g class="mol o2"><circle cx="' + (-r * .75) + '" cy="0" r="' + r + '" fill="' + O + '" stroke="#fff" stroke-width="1"/><circle cx="' + (r * .75) + '" cy="0" r="' + r + '" fill="' + O + '" stroke="#fff" stroke-width="1"/></g>'; }
function co2(r) { r = r || 5; return '<g class="mol co2"><circle cx="' + (-r * 1.2) + '" cy="0" r="' + (r * .85) + '" fill="' + O + '" stroke="#fff" stroke-width="1"/><circle cx="' + (r * 1.2) + '" cy="0" r="' + (r * .85) + '" fill="' + O + '" stroke="#fff" stroke-width="1"/><circle r="' + r + '" fill="' + C + '" stroke="#fff" stroke-width="1"/></g>'; }
function rbc(x, y, r, kl) { return '<g transform="translate(' + x + ' ' + y + ')"><ellipse rx="' + r + '" ry="' + (r * .78) + '" fill="' + (kl || '#c9302c') + '"/><ellipse rx="' + (r * .42) + '" ry="' + (r * .32) + '" fill="rgba(255,255,255,.35)"/></g>'; }
function mengKleur(t) { var a = [29, 86, 179], r = [192, 38, 45]; return 'rgb(' + [0, 1, 2].map(function (i) { return Math.round(a[i] + (r[i] - a[i]) * klem(t)); }).join(',') + ')'; }
function legenda(x, y) {
  return '<g transform="translate(' + x + ' ' + y + ')"><g transform="translate(8 0)">' + o2(4) + '</g>' + T(22, 5, 'zuurstof', 'start', 'k') +
    '<g transform="translate(108 0)">' + co2(4) + '</g>' + T(124, 5, 'koolstofdioxide', 'start', 'k') + '</g>';
}
var F = {};

/* ================= KLOKMODEL ================= */
/* opt.handmatig: geen eigen beweging; de app zet de stand met root._klok(v), v = 0 (vlies omhoog) … 1 (vlies omlaag).
   opt.vergelijk: toon wat elk deel voorstelt. */
F.klok = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 460 440', 'Een klokmodel. Een glazen stolp met bovenin een kurk met een glazen buisje. Het buisje splitst zich naar twee ballonnen in de stolp. De onderkant is afgesloten met een rubber vlies met een handvat. Trek je het vlies omlaag, dan worden de ballonnen groter en stroomt er lucht in.');
  s += '<defs><linearGradient id="kl-glas" x1="0" x2="1"><stop offset="0" stop-color="#cfe3f1" stop-opacity=".75"/><stop offset=".35" stop-color="#eef6fb" stop-opacity=".35"/><stop offset="1" stop-color="#b9d3e6" stop-opacity=".7"/></linearGradient>' +
    '<radialGradient id="kl-ballon" cx=".38" cy=".32" r=".75"><stop offset="0" stop-color="#ffd9df"/><stop offset=".55" stop-color="#f39aa8"/><stop offset="1" stop-color="#c85a6c"/></radialGradient>' +
    '<linearGradient id="kl-kurk" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d9b47a"/><stop offset="1" stop-color="#a77b3e"/></linearGradient>' +
    '<linearGradient id="kl-rubber" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e09a8e"/><stop offset="1" stop-color="#a9473b"/></linearGradient>' +
    '<radialGradient id="kl-knop" cx=".35" cy=".35" r=".7"><stop offset="0" stop-color="#b8565b"/><stop offset="1" stop-color="#5d1a20"/></radialGradient></defs>';
  /* tafelblad met schaduw */
  s += '<ellipse cx="220" cy="414" rx="170" ry="9" fill="#000" opacity=".07"/>';
  /* stolp: glas met lichtrand */
  s += '<path d="M118 316 L118 150 C118 66 322 66 322 150 L322 316" fill="url(#kl-glas)" stroke="#5b7a95" stroke-width="4" stroke-linejoin="round"/>';
  s += '<path d="M134 300 L134 156 C134 104 168 84 196 80" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".8"/>';
  s += '<path d="M306 210 L306 290" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".6"/>';
  s += '<path d="M112 316 H328" stroke="#5b7a95" stroke-width="6" stroke-linecap="round"/>';
  /* kurk en glazen buisje */
  s += '<path d="M198 58 L242 58 L238 84 L202 84 Z" fill="url(#kl-kurk)" stroke="#7a5a12" stroke-width="2"/>';
  var buis = 'M220 18 V156 M220 156 Q214 166 190 186 M220 156 Q226 166 250 186';
  s += '<path d="' + buis + '" fill="none" stroke="#6f8aa0" stroke-width="10" stroke-linecap="round"/><path d="' + buis + '" fill="none" stroke="#eef5fa" stroke-width="6" stroke-linecap="round"/>';
  s += '<path d="M218 22 V150" stroke="#fff" stroke-width="1.6" opacity=".9"/>';
  /* ballonnen (met knoopje aan het buisje) */
  s += '<g class="kb kb1"><path class="kbv" fill="url(#kl-ballon)" stroke="#a8485a" stroke-width="2"/><path class="kbg" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>';
  s += '<g class="kb kb2"><path class="kbv" fill="url(#kl-ballon)" stroke="#a8485a" stroke-width="2"/><path class="kbg" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" opacity=".7"/></g>';
  s += '<circle cx="190" cy="187" r="4.5" fill="#b5485a"/><circle cx="250" cy="187" r="4.5" fill="#b5485a"/>';
  /* rubber vlies, vastgebonden met een touwtje */
  s += '<path class="kv" fill="url(#kl-rubber)" stroke="#7c2430" stroke-width="2"/>';
  s += '<path d="M110 312 V322 M330 312 V322" stroke="#3d2b1f" stroke-width="5" stroke-linecap="round"/><path d="M110 317 H330" stroke="#3d2b1f" stroke-width="2.5" stroke-dasharray="2 4"/>';
  s += '<path class="kh" stroke="#5d1a20" stroke-width="5" stroke-linecap="round"/><circle class="kk" r="11" fill="url(#kl-knop)" stroke="#3e0f14" stroke-width="1.5"/>';
  s += '<g class="kp"></g>';
  s += '<text class="kt vet" x="230" y="434" text-anchor="middle"></text>';
  if (opt.vergelijk) {
    s += '<g class="kvg">' + T(338, 112, 'stolp = borstkas', 'start', 'k vet') + T(258, 40, 'buisje = luchtpijp', 'start', 'k vet') +
      T(338, 210, 'ballonnen = longen', 'start', 'k vet') + T(338, 344, 'vlies = middenrif', 'start', 'k vet') +
      '<path d="M334 108 L316 132 M254 36 L226 44 M334 206 L280 214 M334 340 L300 330" stroke="var(--ol-ink)" stroke-width="1" fill="none"/></g>';
  }
  /* ballon: druppelvorm die vanaf het knoopje groter wordt */
  function ballon(cx, top, rx, ry) {
    var b = top + 2 * ry;
    return 'M' + cx + ' ' + top + ' C' + (cx + rx * .55) + ' ' + top + ' ' + (cx + rx) + ' ' + (top + ry * .55) + ' ' + (cx + rx) + ' ' + (top + ry * 1.05) +
      ' C' + (cx + rx) + ' ' + (b - ry * .3) + ' ' + (cx + rx * .5) + ' ' + b + ' ' + cx + ' ' + b +
      ' C' + (cx - rx * .5) + ' ' + b + ' ' + (cx - rx) + ' ' + (b - ry * .3) + ' ' + (cx - rx) + ' ' + (top + ry * 1.05) +
      ' C' + (cx - rx) + ' ' + (top + ry * .55) + ' ' + (cx - rx * .55) + ' ' + top + ' ' + cx + ' ' + top + ' Z';
  }
  return {svg: s + '</svg>', start: function (root) {
    var b1 = q(root, '.kb1'), b2 = q(root, '.kb2'), v = q(root, '.kv'), h = q(root, '.kh'), k = q(root, '.kk'), p = q(root, '.kp'), tt = q(root, '.kt'), vorige = 0;
    function zet(x, richting) {
      var neer = x * 46, y = 316 + neer;
      v.setAttribute('d', 'M116 316 Q220 ' + (316 + neer * 2) + ' 324 316 Q220 ' + (324 + neer * 2) + ' 116 316 Z');
      h.setAttribute('d', 'M220 ' + (y + 3) + ' V' + (y + 30)); k.setAttribute('cx', 220); k.setAttribute('cy', y + 36);
      var rx = 20 + 18 * x, ry = 24 + 20 * x;
      [[b1, 178], [b2, 262]].forEach(function (bb) {
        var cx = bb[1];
        q(bb[0], '.kbv').setAttribute('d', ballon(cx, 186, rx, ry));
        q(bb[0], '.kbg').setAttribute('d', 'M' + (cx - rx * .55).toFixed(1) + ' ' + (186 + ry * .9).toFixed(1) + ' Q' + (cx - rx * .5).toFixed(1) + ' ' + (186 + ry * .45).toFixed(1) + ' ' + (cx - rx * .15).toFixed(1) + ' ' + (186 + ry * .3).toFixed(1));
      });
      p.innerHTML = richting > 0.002 ? pijl(262, 8, 230, 30, '#1d56b3', 3) + T(268, 14, 'lucht stroomt in', 'start', 'k') : richting < -0.002 ? pijl(230, 30, 262, 8, '#1d56b3', 3) + T(268, 14, 'lucht stroomt uit', 'start', 'k') : '';
      tt.textContent = x > 0.66 ? 'Vlies omlaag: de ruimte in de stolp is groter, de ballonnen ook.' : x < 0.34 ? 'Vlies omhoog: de ballonnen zijn klein.' : 'Het vlies beweegt…';
    }
    root._klok = function (x) { zet(x, x - vorige); vorige = x; };
    if (opt.handmatig) { zet(0, 0); return function () {}; }
    return speler(root, function (t) { var x = (1 - Math.cos(t * 1.2)) / 2; zet(x, x - vorige); vorige = x; }, {stil: 2.6}).stop;
  }};
};

/* ================= GASWISSELING ================= */
/* opt.plek: 'long' (longblaasje en haarvat) of 'spier' (haarvat en spiercellen) */
F.gaswisseling = function (opt) {
  opt = opt || {};
  var long = opt.plek !== 'spier';
  var s = svgOpen('0 0 560 360', long ?
    'Een longblaasje met daaronder een haarvat. In het longblaasje zit lucht met veel zuurstof. Rode bloedcellen stromen van links naar rechts door het haarvat. Zuurstof gaat van het longblaasje naar het bloed, koolstofdioxide van het bloed naar het longblaasje. Het bloed wordt van zuurstofarm zuurstofrijk.' :
    'Spiercellen met daaronder een haarvat. Het bloed stroomt van links naar rechts. Zuurstof gaat van het bloed naar de spiercellen, koolstofdioxide van de spiercellen naar het bloed. Het bloed wordt van zuurstofrijk zuurstofarm.');
  if (long) {
    s += '<defs><radialGradient id="gw-lucht" cx=".5" cy=".7" r=".8"><stop offset="0" stop-color="#f7fbff"/><stop offset="1" stop-color="#dcebf7"/></radialGradient></defs>';
    var wand = 'M60 230 C40 120 120 30 280 30 C440 30 520 120 500 230';
    s += '<path d="' + wand + ' Z" fill="url(#gw-lucht)"/>';
    /* wand van één laag platte cellen, met een dun vochtlaagje aan de binnenkant */
    s += '<path d="' + wand + '" fill="none" stroke="#f0b6bf" stroke-width="12"/><path d="' + wand + '" fill="none" stroke="#9fd0e8" stroke-width="2" transform="translate(0 7) scale(1 .97)" opacity=".8"/>';
    s += '<path d="' + wand + '" fill="none" stroke="#b5485a" stroke-width="1.5" transform="translate(0 -6)"/><path d="' + wand + '" fill="none" stroke="#b5485a" stroke-width="1.5" transform="translate(0 6) scale(1 .975)"/>';
    s += '<path d="M60 230 H500" stroke="#f0b6bf" stroke-width="10"/><path d="M60 225 H500 M60 235 H500" stroke="#b5485a" stroke-width="1.5"/>';
    for (var w = 0; w < 6; w++) { var wx = 100 + w * 74; s += '<path d="M' + wx + ' 225 V235" stroke="#b5485a" stroke-width="1.5"/><ellipse cx="' + (wx + 36) + '" cy="230" rx="10" ry="3.2" fill="#8f3a4a"/>'; }
    s += T(280, 76, 'longblaasje: lucht', 'middle', 'vet') + T(280, 98, 'veel zuurstof, weinig koolstofdioxide', 'middle', 'k zacht') + T(280, 120, 'wand: één laag platte cellen met een vochtlaagje', 'middle', 'k');
  } else {
    for (var c = 0; c < 4; c++) {
      var x0 = 34 + c * 126;
      s += '<rect x="' + x0 + '" y="36" width="118" height="180" rx="16" fill="#f3c7c0" stroke="#a0473f" stroke-width="2.5"/><ellipse cx="' + (x0 + 59) + '" cy="72" rx="16" ry="11" fill="#b56a62"/>' +
        '<ellipse cx="' + (x0 + 34) + '" cy="150" rx="13" ry="7" fill="#e3a14a" stroke="#9a6418"/><ellipse cx="' + (x0 + 84) + '" cy="176" rx="13" ry="7" fill="#e3a14a" stroke="#9a6418"/>';
    }
    s += T(280, 28, 'spiercellen: verbranding gebruikt zuurstof en maakt koolstofdioxide', 'middle', 'k vet');
  }
  s += '<rect x="10" y="250" width="540" height="66" fill="#fbe9e6"/><path d="M10 248 H550 M10 318 H550" stroke="#e9a0a0" stroke-width="7"/><path d="M10 244.5 H550 M10 251.5 H550 M10 314.5 H550 M10 321.5 H550" stroke="#a0262d" stroke-width="1.3"/>';
  for (var hv = 0; hv < 7; hv++) { var hx = 50 + hv * 80; s += '<path d="M' + hx + ' 244.5 V251.5 M' + (hx + 40) + ' 314.5 V321.5" stroke="#a0262d" stroke-width="1.3"/><ellipse cx="' + (hx + 40) + '" cy="248" rx="9" ry="2.6" fill="#7c1d24"/><ellipse cx="' + hx + '" cy="318" rx="9" ry="2.6" fill="#7c1d24"/>'; }
  s += T(18, 344, 'haarvat: bloed (wand ook één cellaag)', 'start', 'vet') + T(542, 344, long ? 'het bloed wordt zuurstofrijk →' : 'het bloed wordt zuurstofarm →', 'end', 'k zacht');
  s += '<g class="gc"></g><g class="gm"></g>' + legenda(330, long ? 140 : 236) + '</svg>';
  return {svg: s, start: function (root) {
    var gc = q(root, '.gc'), gm = q(root, '.gm');
    var NC = 7, NO = 12, NCO = 10;
    gc.innerHTML = Array(NC + 1).join('<g class="cel"></g>');
    var mol = '';
    for (var i = 0; i < NO; i++) mol += '<g class="m o">' + o2(5) + '</g>';
    for (i = 0; i < NCO; i++) mol += '<g class="m c">' + co2(5) + '</g>';
    gm.innerHTML = mol;
    var cellen = qa(gc, '.cel'), mo = qa(gm, '.o'), mc = qa(gm, '.c');
    return speler(root, function (t) {
      cellen.forEach(function (g, k) {
        var x = ((t * 40 + k * 560 / NC) % 600) - 20, f = klem((x - 120) / 320), kl = long ? mengKleur(f) : mengKleur(1 - f);
        g.innerHTML = rbc(x.toFixed(1), 283, 15, kl);
      });
      /* zuurstof: in de long van boven naar beneden het bloed in; bij de spier van het bloed omhoog de cel in */
      mo.forEach(function (g, i) {
        var f = ((t * 0.16 + i / NO) % 1), x0 = 90 + toeval(i + 1) * 380, y0 = long ? 150 + toeval(i + 7) * 60 : 283, y1 = long ? 283 : 120 + toeval(i + 3) * 70;
        var x = x0 + (long ? f * 40 : f * 20), y = lerp(y0, y1, zacht(f * 1.15));
        g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')'); g.style.opacity = f > .9 ? (1 - f) * 10 : 1;
      });
      mc.forEach(function (g, i) {
        var f = ((t * 0.14 + i / NCO + .5) % 1), x0 = 90 + toeval(i + 21) * 380, y0 = long ? 283 : 120 + toeval(i + 13) * 70, y1 = long ? 140 + toeval(i + 17) * 70 : 283;
        var x = x0 + f * 30, y = lerp(y0, y1, zacht(f * 1.15));
        g.setAttribute('transform', 'translate(' + x.toFixed(1) + ' ' + y.toFixed(1) + ')'); g.style.opacity = f > .9 ? (1 - f) * 10 : 1;
      });
    }, {stil: 3}).stop;
  }};
};

/* ================= LUCHT IN EN UIT ================= */
/* stikstof 78/78, zuurstof 21/16, koolstofdioxide 0,04/4, edelgassen 0,9/0,9 (procent). Koolstofdioxide in de buitenlucht: 0,04% (WMO 2025: 427 ppm); lesboeken noemen vaak nog 0,03% (besluit JT 27-12-2026, #2520). */
var GASSEN = [['stikstof', 78, 78], ['zuurstof', 21, 16], ['koolstofdioxide', 0.04, 4], ['edelgassen', 0.9, 0.9]];
F.lucht = function (opt) {
  opt = opt || {};
  var toon = opt.toon || 'beide';
  var s = svgOpen('0 0 560 360', 'Staafdiagram van ingeademde en uitgeademde lucht. Stikstof: 78 procent en 78 procent. Zuurstof: 21 procent en 16 procent. Koolstofdioxide: 0,04 procent en 4 procent. Edelgassen: 0,9 procent en 0,9 procent. Uitgeademde lucht is ook warmer en bevat meer waterdamp.');
  var x0 = 70, y0 = 280, h = 230, max = 80;
  for (var g = 0; g <= 80; g += 20) s += '<path d="M' + x0 + ' ' + (y0 - g / max * h) + ' H540" stroke="var(--ol-line)" stroke-width="1"/>' + T(x0 - 8, y0 - g / max * h + 5, g + '%', 'end', 'k zacht');
  GASSEN.forEach(function (r, i) {
    var gx = x0 + 20 + i * 118;
    [1, 2].forEach(function (k) {
      if ((toon === 'in' && k === 2) || (toon === 'uit' && k === 1)) return;
      var v = r[k], hh = Math.max(v / max * h, 1.5), bx = gx + (toon === 'beide' ? (k - 1) * 40 : 20);
      s += '<rect x="' + bx + '" y="' + (y0 - hh).toFixed(1) + '" width="36" height="' + hh.toFixed(1) + '" fill="' + (k === 1 ? '#9cc3e6' : '#33658a') + '"/>' +
        T(bx + 18, (y0 - hh - 6).toFixed(1), String(v).replace('.', ',') + '%', 'middle', 'k vet');
    });
    s += T(gx + 38, y0 + 22, r[0], 'middle', 'k');
  });
  s += '<path d="M' + x0 + ' ' + y0 + ' H540" stroke="var(--ol-ink)" stroke-width="2"/>';
  if (toon !== 'uit') s += '<rect x="80" y="318" width="16" height="12" fill="#9cc3e6"/>' + T(102, 329, 'ingeademde lucht', 'start', 'k');
  if (toon !== 'in') s += '<rect x="250" y="318" width="16" height="12" fill="#33658a"/>' + T(272, 329, 'uitgeademde lucht', 'start', 'k');
  s += T(70, 352, 'Uitgeademde lucht is ook warmer en bevat meer waterdamp.', 'start', 'k zacht');
  return {svg: s + '</svg>'};
};

/* ================= INSPANNING EN REGELING ================= */
/* root._zet(x): x = 0 (rust) … 1 (heel hard rennen). opt.niveau: beginstand. */
F.inspanning = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 560 400', 'Bovenaan een grafiek van de hoeveelheid lucht in de longen tegen de tijd. Bij inspanning worden de golven hoger en sneller. Daaronder een kringetje: spiercellen verbranden meer en maken meer koolstofdioxide. Zintuigen in de halsslagaders meten dat. Het ademcentrum in de hersenen stuurt dan meer signalen naar de ademhalingsspieren. Je ademt sneller en dieper, en er komt meer zuurstof bij de spieren.');
  s += '<rect x="40" y="16" width="500" height="132" rx="8" fill="#fff" stroke="var(--ol-line)" stroke-width="2"/>' + T(50, 34, 'lucht in de longen', 'start', 'k zacht') + T(530, 142, 'tijd →', 'end', 'k zacht');
  s += '<path class="ig" fill="none" stroke="#33658a" stroke-width="3" stroke-linejoin="round"/>';
  var BOX = [['spiercellen', 'verbranden glucose', 20, 186], ['bloed', 'meer koolstofdioxide', 200, 186], ['halsslagader', 'zintuigen meten het', 380, 186],
    ['ademcentrum', 'in de hersenen', 380, 300], ['ademhalingsspieren', 'werken harder', 200, 300], ['longen', 'sneller en dieper', 20, 300]];
  BOX.forEach(function (b, i) {
    s += '<g class="ib" data-i="' + i + '"><rect x="' + b[2] + '" y="' + b[3] + '" width="160" height="64" rx="12" fill="#fff" stroke="var(--vak)" stroke-width="2.5"/>' +
      T(b[2] + 80, b[3] + 27, b[0], 'middle', 'vet') + T(b[2] + 80, b[3] + 50, b[1], 'middle', 'k') + '</g>';
  });
  var PIJL = [[180, 218, 200, 218], [360, 218, 380, 218], [460, 250, 460, 300], [380, 332, 360, 332], [200, 332, 180, 332], [100, 300, 100, 250]];
  PIJL.forEach(function (p) { s += pijl(p[0], p[1], p[2], p[3], 'var(--vak)', 3); });
  s += '<g class="ip"></g>';
  s += T(110, 280, 'meer zuurstof', 'start', 'k zacht');
  s += '<rect x="214" y="256" width="132" height="12" rx="6" fill="#eee" stroke="var(--ol-line)"/><rect class="im" x="214" y="256" height="12" rx="6" fill="' + C + '"/>';
  return {svg: s + '</svg>', start: function (root) {
    var gr = q(root, '.ig'), pp = q(root, '.ip'), im = q(root, '.im'), boxen = qa(root, '.ib'), x = opt.niveau || 0, fase = 0, laatsteT = 0;
    root._zet = function (v) { x = v; };
    var hist = [];
    return speler(root, function (t) {
      var dt = Math.max(0, t - laatsteT); laatsteT = t;
      var freq = 0.22 + 0.5 * x, amp = 14 + 34 * x;           // golven per seconde (vertraagd getoond) en diepte
      fase += dt * freq * Math.PI * 2;
      hist.push(110 - amp * (0.5 - 0.5 * Math.cos(fase)) - 6);
      if (hist.length > 240) hist.shift();
      gr.setAttribute('d', hist.map(function (y, i) { return (i ? 'L' : 'M') + (536 - (hist.length - 1 - i) * 2) + ' ' + y.toFixed(1); }).join(' '));
      im.setAttribute('width', (14 + 118 * x).toFixed(1));
      /* een stipje loopt rond langs de pijlen; sneller bij meer inspanning */
      var r = (t * (0.12 + 0.35 * x)) % 1, seg = Math.floor(r * 6), f = r * 6 - seg, PL = [[100, 218], [290, 218], [460, 218], [460, 332], [290, 332], [100, 332]];
      var a = PL[seg], b = PL[(seg + 1) % 6], px = lerp(a[0], b[0], f), py = lerp(a[1], b[1], f);
      pp.innerHTML = '<circle cx="' + px.toFixed(1) + '" cy="' + py.toFixed(1) + '" r="8" fill="var(--ol-hint)" stroke="#fff" stroke-width="2"/>';
      boxen.forEach(function (bx, i) { q(bx, 'rect').setAttribute('fill', i === seg ? 'var(--vak-soft)' : '#fff'); });
    }, {stil: 4}).stop;
  }};
};

/* ================= GEZONDE EN ZIEKE LONGEN ================= */
var TOESTAND = {
  gezond: {naam: 'gezond', lumen: 52, spier: 14, slijm: 6, haar: 1, slijmklodders: 0, rood: false, stof: 0, teer: false, kapot: false, lucht: 3, gas: 3},
  fijnstof: {naam: 'fijnstof', lumen: 52, spier: 14, slijm: 6, haar: 1, slijmklodders: 0, rood: false, stof: 14, teer: false, kapot: false, lucht: 3, gas: 2},
  roken: {naam: 'roken', lumen: 46, spier: 14, slijm: 9, haar: 0.35, slijmklodders: 4, rood: false, stof: 6, teer: true, kapot: false, lucht: 2, gas: 2},
  astma: {naam: 'astma-aanval', lumen: 24, spier: 26, slijm: 16, haar: 1, slijmklodders: 2, rood: false, stof: 0, teer: false, kapot: false, lucht: 1, gas: 2},
  bronchitis: {naam: 'bronchitis', lumen: 34, spier: 14, slijm: 14, haar: 0.7, slijmklodders: 6, rood: true, stof: 0, teer: false, kapot: false, lucht: 2, gas: 2},
  emfyseem: {naam: 'longemfyseem (COPD)', lumen: 44, spier: 14, slijm: 9, haar: 0.6, slijmklodders: 3, rood: false, stof: 0, teer: false, kapot: true, lucht: 2, gas: 1}
};
var NIVEAUWOORD = ['', 'weinig', 'minder', 'goed'];
F.longziek = function (opt) {
  opt = opt || {};
  var z = TOESTAND[opt.toestand] || TOESTAND.gezond;
  var s = svgOpen('0 0 560 360', 'Links een doorsnede van een kleine luchtweg, rechts een trosje longblaasjes met haarvaten. Toestand: ' + z.naam + '. Lucht door de luchtweg: ' + NIVEAUWOORD[z.lucht] + '. Gaswisseling: ' + NIVEAUWOORD[z.gas] + '.');
  var cx = 140, cy = 150, R = 110, binnen = z.lumen + z.slijm;
  s += T(cx, 20, 'luchtweg (doorsnede)', 'middle', 'k vet') + T(410, 20, 'longblaasjes', 'middle', 'k vet');
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + R + '" fill="#f0e2cf" stroke="#8a7a63" stroke-width="2"/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + (binnen + z.spier) + '" fill="#d98a7e" stroke="#7c2430" stroke-width="1.5"/>';
  s += '<circle cx="' + cx + '" cy="' + cy + '" r="' + binnen + '" fill="' + (z.rood ? '#e7837a' : '#f4c9c2') + '"/>';
  s += '<circle class="lz-lumen" cx="' + cx + '" cy="' + cy + '" r="' + z.lumen + '" fill="#fff"/>';
  /* trilhaartjes */
  var n = Math.round(36 * z.haar);
  for (var i = 0; i < n; i++) {
    var a = i / n * Math.PI * 2 + 0.1, r1 = z.lumen, r2 = z.lumen - 8;
    s += '<path d="M' + (cx + Math.cos(a) * r1).toFixed(1) + ' ' + (cy + Math.sin(a) * r1).toFixed(1) + ' L' + (cx + Math.cos(a + .08) * r2).toFixed(1) + ' ' + (cy + Math.sin(a + .08) * r2).toFixed(1) + '" stroke="#b5485a" stroke-width="1.6"/>';
  }
  for (i = 0; i < z.slijmklodders; i++) {
    var b = toeval(i + 3) * Math.PI * 2, rr = z.lumen - 10;
    s += '<ellipse cx="' + (cx + Math.cos(b) * rr).toFixed(1) + '" cy="' + (cy + Math.sin(b) * rr).toFixed(1) + '" rx="10" ry="7" fill="#e6dc8f" stroke="#a89a3a"/>';
  }
  s += '<g class="lz-lucht"></g>';
  /* longblaasjes */
  var ax = 410, ay = 150;
  s += '<path d="M' + (ax - 140) + ' ' + (ay + 70) + ' L' + (ax - 60) + ' ' + (ay + 20) + '" stroke="#8a7a63" stroke-width="12" stroke-linecap="round"/>';
  if (z.kapot) {
    s += '<path d="M' + (ax - 70) + ' ' + ay + ' C' + (ax - 70) + ' ' + (ay - 90) + ' ' + (ax + 90) + ' ' + (ay - 96) + ' ' + (ax + 96) + ' ' + (ay - 6) + ' C' + (ax + 100) + ' ' + (ay + 80) + ' ' + (ax - 50) + ' ' + (ay + 90) + ' ' + (ax - 70) + ' ' + ay + ' Z" fill="#f7c6cc" stroke="#b5485a" stroke-width="2"/>';
    s += '<path d="M' + (ax - 40) + ' ' + (ay + 62) + ' C' + (ax) + ' ' + (ay + 40) + ' ' + (ax + 40) + ' ' + (ay + 70) + ' ' + (ax + 80) + ' ' + (ay + 40) + '" stroke="#c0262d" stroke-width="2" fill="none"/>';
    s += T(ax + 10, ay + 4, 'één groot, slap blaasje', 'middle', 'k');
  } else {
    var POS = [[0, 0], [-34, -28], [34, -28], [-42, 18], [42, 18], [0, 42], [-12, -60], [22, -62], [-62, -14], [62, -14], [-28, 62], [30, 62]];
    POS.forEach(function (p) { s += '<circle cx="' + (ax + p[0]) + '" cy="' + (ay + p[1]) + '" r="24" fill="#f7c6cc" stroke="' + (z.teer ? '#7a5230' : '#b5485a') + '" stroke-width="' + (z.teer ? 6 : 2) + '"/>'; });
    for (var k = 0; k < 7; k++) {
      var yy = ay - 70 + k * 23;
      s += '<path d="M' + (ax - 90) + ' ' + yy + ' C' + (ax - 30) + ' ' + (yy - 12) + ' ' + (ax + 30) + ' ' + (yy + 12) + ' ' + (ax + 90) + ' ' + yy + '" stroke="' + (k % 2 ? '#c0262d' : '#1d56b3') + '" stroke-width="2" fill="none" opacity=".8"/>';
    }
  }
  for (i = 0; i < z.stof; i++) s += '<circle cx="' + (ax - 70 + toeval(i + 40) * 140).toFixed(1) + '" cy="' + (ay - 70 + toeval(i + 60) * 140).toFixed(1) + '" r="3.5" fill="#222"/>';
  /* twee meters */
  function meter(y, naam, w) {
    var kl = w === 3 ? 'var(--ol-good)' : w === 2 ? 'var(--ol-hint)' : 'var(--ol-bad)';
    return T(30, y, naam, 'start', 'k') + '<rect x="230" y="' + (y - 13) + '" width="240" height="16" rx="8" fill="#eee" stroke="var(--ol-line)"/><rect x="230" y="' + (y - 13) + '" width="' + (w * 80) + '" height="16" rx="8" fill="' + kl + '"/>' + T(480, y, NIVEAUWOORD[w], 'start', 'k vet');
  }
  s += meter(310, 'Lucht door de luchtweg', z.lucht) + meter(340, 'Gaswisseling', z.gas);
  return {svg: s + '</svg>', start: function (root) {
    var laag = q(root, '.lz-lucht'), N = 9;
    laag.innerHTML = Array(N + 1).join('<circle r="4" fill="#7fb3e0"/>');
    var ds = qa(laag, 'circle');
    return speler(root, function (t) {
      ds.forEach(function (d, i) {
        var a = toeval(i + 1) * Math.PI * 2, rr = toeval(i + 9) * (z.lumen - 14), f = ((t * 0.25 * z.lucht + i / N) % 1);
        var sc = 0.4 + f;
        d.setAttribute('cx', (cx + Math.cos(a) * rr * sc).toFixed(1)); d.setAttribute('cy', (cy + Math.sin(a) * rr * sc).toFixed(1));
        d.style.opacity = (1 - f).toFixed(2);
      });
    }, {stil: 1}).stop;
  }};
};
F.TOESTAND = TOESTAND;

/* ================= FIJNSTOF: HOE VER KOMT HET? ================= */
F.fijnstof = function () {
  var s = svgOpen('0 0 560 300', 'Hoe ver komt fijnstof? Deeltjes kleiner dan 10 micrometer komen tot in de keel- en neusholte en het bovenste deel van de luchtpijp. Deeltjes kleiner dan 2,5 micrometer komen tot in de luchtpijp, de bronchiën en de longblaasjes. Deeltjes kleiner dan 0,1 micrometer komen tot in de longblaasjes en kunnen in het bloed komen. Ter vergelijking: een haar is 50 tot 70 micrometer dik.');
  var ST = [['neus en keel', 150], ['luchtpijp', 260], ['bronchiën', 350], ['longblaasjes', 440], ['bloed', 520]];
  s += '<path d="M110 60 H540" stroke="var(--ol-line)" stroke-width="2"/>';
  ST.forEach(function (st) { s += '<circle cx="' + st[1] + '" cy="60" r="6" fill="#fff" stroke="var(--ol-ink)" stroke-width="2"/>' + T(st[1], 40, st[0], 'middle', 'k vet'); });
  var RIJ = [['kleiner dan 10 µm', 6, 260, 'ff'], ['kleiner dan 2,5 µm', 4, 440, 'f2'], ['kleiner dan 0,1 µm', 2.5, 520, 'f3']];
  RIJ.forEach(function (r, i) {
    var y = 110 + i * 60;
    s += T(20, y + 5, r[0], 'start', 'k') + '<path d="M150 ' + y + ' H' + r[2] + '" stroke="#555" stroke-width="2" stroke-dasharray="4 4"/>' + '<circle class="fs fs' + i + '" cy="' + y + '" r="' + r[1] + '" fill="#222"/>' + pijl(r[2] - 12, y, r[2] + 2, y, '#555', 2);
  });
  s += T(20, 290, 'Een haar is 50 tot 70 µm dik. 1 µm (micrometer) = 0,001 mm.', 'start', 'k zacht');
  return {svg: s + '</svg>', start: function (root) {
    var ds = qa(root, '.fs'), eind = [260, 440, 520];
    return speler(root, function (t) { ds.forEach(function (d, i) { var f = (t * 0.22 + i * 0.2) % 1.3; d.setAttribute('cx', lerp(120, eind[i], klem(f)).toFixed(1)); }); }, {stil: 3}).stop;
  }};
};

/* ================= STELSELS WERKEN SAMEN ================= */
F.stelsels = function () {
  var s = svgOpen('0 0 560 330', 'Drie stelsels werken samen. Via het ademhalingsstelsel komt zuurstof in het bloed. Via het verteringsstelsel komt glucose in het bloed. Het bloedvatenstelsel brengt beide naar alle cellen. In de cellen vindt verbranding plaats. Koolstofdioxide gaat via het bloed terug naar de longen.');
  function vak(x, y, w, h, t1, t2, kl) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="12" fill="#fff" stroke="' + kl + '" stroke-width="3"/>' + T(x + w / 2, y + 28, t1, 'middle', 'vet') + T(x + w / 2, y + 50, t2, 'middle', 'k'); }
  s += vak(20, 20, 170, 66, 'longen', 'ademhalingsstelsel', '#33658a') + vak(370, 20, 170, 66, 'darmen', 'verteringsstelsel', '#7a5a12');
  s += vak(195, 130, 170, 66, 'bloed', 'bloedvatenstelsel', '#c0262d') + vak(195, 244, 170, 70, 'lichaamscel', 'verbranding → energie', 'var(--vak)');
  s += pijl(120, 88, 210, 130, O, 3) + T(118, 122, 'zuurstof', 'end', 'k');
  s += pijl(440, 88, 350, 130, '#b38a1a', 3) + T(442, 122, 'glucose', 'start', 'k');
  s += pijl(260, 198, 260, 244, O, 3) + pijl(300, 198, 300, 244, '#b38a1a', 3);
  s += pijl(340, 244, 340, 198, C, 3) + T(352, 228, 'koolstofdioxide', 'start', 'k');
  s += pijl(196, 150, 110, 90, C, 3);
  return {svg: s + '</svg>'};
};

/* ================= VERBRANDING IN EEN CEL ================= */
F.verbranding = function (opt) {
  opt = opt || {};
  var s = svgOpen('0 0 560 300', 'Verbranding in een cel: glucose en zuurstof gaan de cel in. In de cel komt energie vrij. Er ontstaan koolstofdioxide en water. Schema: glucose + zuurstof → koolstofdioxide + water + energie.');
  s += '<ellipse cx="280" cy="130" rx="150" ry="96" fill="#f3e6d0" stroke="#9a7a4a" stroke-width="3"/><ellipse cx="230" cy="110" rx="26" ry="20" fill="#d8c3a0"/>';
  s += '<g transform="translate(320 150)"><ellipse rx="44" ry="22" fill="#e3a14a" stroke="#9a6418" stroke-width="2"/><path d="M-30 0 q8 -14 16 0 q8 14 16 0 q8 -14 16 0 q8 14 12 0" fill="none" stroke="#9a6418" stroke-width="2"/></g>';
  s += T(320, 192, opt.mito ? 'mitochondrium' : 'hier vindt de verbranding plaats', 'middle', 'k');
  s += '<g class="vb"></g>';
  s += T(280, 270, 'glucose + zuurstof → koolstofdioxide + water + energie', 'middle', 'vet');
  return {svg: s + '</svg>', start: function (root) {
    var g = q(root, '.vb');
    return speler(root, function (t) {
      var f = (t * 0.25) % 1, h = '';
      var inF = klem(f / 0.45), uitF = klem((f - 0.55) / 0.45);
      h += '<g transform="translate(' + lerp(30, 304, zacht(inF)).toFixed(1) + ' ' + lerp(120, 144, zacht(inF)).toFixed(1) + ')" opacity="' + (f < .5 ? 1 : 0) + '"><rect x="-12" y="-12" width="24" height="24" rx="5" fill="#f1c232" stroke="#9a7a12"/></g>';
      h += '<g transform="translate(' + lerp(30, 334, zacht(inF)).toFixed(1) + ' ' + lerp(156, 158, zacht(inF)).toFixed(1) + ')" opacity="' + (f < .5 ? 1 : 0) + '">' + o2(6) + '</g>';
      h += '<g transform="translate(' + lerp(326, 530, zacht(uitF)).toFixed(1) + ' ' + lerp(142, 120, zacht(uitF)).toFixed(1) + ')" opacity="' + (f > .5 ? 1 : 0) + '">' + co2(6) + '</g>';
      h += '<g transform="translate(' + lerp(326, 530, zacht(uitF)).toFixed(1) + ' 158)" opacity="' + (f > .5 ? 1 : 0) + '"><circle r="7" fill="' + O + '"/><circle cx="-7" cy="6" r="4" fill="#fff" stroke="#999"/><circle cx="7" cy="6" r="4" fill="#fff" stroke="#999"/></g>';
      var e = f > .45 && f < .75 ? 1 - Math.abs(f - .6) / .15 : 0;
      h += '<g opacity="' + e.toFixed(2) + '"><path d="M320 92 l-10 22 h12 l-8 22 l22 -30 h-12 l8 -14 z" fill="#f1c232" stroke="#9a7a12"/>' + T(352, 84, 'energie', 'start', 'vet') + '</g>';
      h += T(40, 96, 'glucose', 'start', 'k') + T(40, 186, 'zuurstof', 'start', 'k');
      if (f > .5) h += T(530, 96, 'koolstofdioxide', 'end', 'k') + T(530, 186, 'water', 'end', 'k');
      g.innerHTML = h;
    }, {stil: 2.4}).stop;
  }};
};

/* ================= KRINGLOOP FOTOSYNTHESE – VERBRANDING ================= */
F.kringloop = function () {
  var s = svgOpen('0 0 560 320', 'Kringloop: een plant neemt koolstofdioxide en water op en maakt met zonlicht bij de fotosynthese glucose en zuurstof. Een mens ademt de zuurstof in en eet voedsel met glucose. Bij de verbranding in de cellen ontstaan koolstofdioxide en water. De mens ademt koolstofdioxide uit en de plant gebruikt het weer.');
  s += '<defs><radialGradient id="kr-zon" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#fff3b0"/><stop offset=".6" stop-color="#f6c84c"/><stop offset="1" stop-color="#f0a92c"/></radialGradient>' +
    '<linearGradient id="kr-blad" x1="0" x2="1"><stop offset="0" stop-color="#9ccc65"/><stop offset="1" stop-color="#558b2f"/></linearGradient>' +
    '<linearGradient id="kr-pot" x1="0" x2="1"><stop offset="0" stop-color="#c8743f"/><stop offset=".5" stop-color="#e09060"/><stop offset="1" stop-color="#a85a2c"/></linearGradient>' +
    '<linearGradient id="kr-shirt" x1="0" x2="1"><stop offset="0" stop-color="#3f7fbf"/><stop offset="1" stop-color="#2a5d93"/></linearGradient></defs>';
  /* zon met stralen */
  var str = '';
  for (var i = 0; i < 12; i++) { var a = i / 12 * Math.PI * 2; str += '<path d="M' + (278 + Math.cos(a) * 30).toFixed(1) + ' ' + (44 + Math.sin(a) * 30).toFixed(1) + ' L' + (278 + Math.cos(a) * 40).toFixed(1) + ' ' + (44 + Math.sin(a) * 40).toFixed(1) + '"/>'; }
  s += '<g stroke="#f0a92c" stroke-width="3" stroke-linecap="round">' + str + '</g><circle cx="278" cy="44" r="24" fill="url(#kr-zon)"/>';
  s += pijl(250, 60, 172, 104, '#e0b020', 2) + T(212, 72, 'zonlicht', 'end', 'k');
  /* plant in pot */
  s += '<path d="M78 262 L162 262 L152 304 L88 304 Z" fill="url(#kr-pot)" stroke="#8a4a22" stroke-width="2"/><rect x="72" y="254" width="96" height="12" rx="4" fill="#b8642f" stroke="#8a4a22" stroke-width="2"/><ellipse cx="120" cy="256" rx="40" ry="5" fill="#5d4030"/>';
  s += '<path d="M120 256 C118 220 124 190 120 120" fill="none" stroke="#4e7a2a" stroke-width="5" stroke-linecap="round"/>';
  function blad(x, y, l, w, r) {
    return '<g transform="translate(' + x + ' ' + y + ') rotate(' + r + ')"><path d="M0 0 C' + (l * .3) + ' ' + (-w) + ' ' + (l * .75) + ' ' + (-w) + ' ' + l + ' 0 C' + (l * .75) + ' ' + w + ' ' + (l * .3) + ' ' + w + ' 0 0 Z" fill="url(#kr-blad)" stroke="#3f6b22" stroke-width="1.5"/>' +
      '<path d="M2 0 H' + (l - 4) + ' M' + (l * .3) + ' 0 l' + (l * .12) + ' ' + (-w * .5) + ' M' + (l * .3) + ' 0 l' + (l * .12) + ' ' + (w * .5) + ' M' + (l * .55) + ' 0 l' + (l * .12) + ' ' + (-w * .45) + ' M' + (l * .55) + ' 0 l' + (l * .12) + ' ' + (w * .45) + '" stroke="#e8f5d8" stroke-width="1.2" fill="none"/></g>';
  }
  s += blad(120, 230, 56, 16, 200) + blad(121, 210, 60, 17, -20) + blad(120, 180, 52, 15, 210) + blad(121, 160, 54, 15, -30) + blad(120, 126, 40, 13, -80);
  s += T(120, 318, 'plant: fotosynthese', 'middle', 'vet');
  /* mens */
  s += '<g transform="translate(440 0)">' +
    '<path d="M-26 300 L-20 236 L20 236 L26 300 L8 300 L2 252 L-2 252 L-8 300 Z" fill="#33495f"/>' +
    '<path d="M-30 240 C-32 200 -30 176 -20 168 L20 168 C30 176 32 200 30 240 Z" fill="url(#kr-shirt)"/>' +
    '<path d="M-22 172 C-40 186 -46 210 -44 232" fill="none" stroke="#2a5d93" stroke-width="12" stroke-linecap="round"/><path d="M22 172 C40 186 46 210 44 232" fill="none" stroke="#2a5d93" stroke-width="12" stroke-linecap="round"/>' +
    '<circle cx="-44" cy="236" r="6" fill="#e9b996"/><circle cx="44" cy="236" r="6" fill="#e9b996"/>' +
    '<rect x="-7" y="152" width="14" height="18" fill="#e9b996"/><circle cx="0" cy="138" r="22" fill="#f1c8a6" stroke="#c99a76" stroke-width="1.5"/>' +
    '<path d="M-22 134 C-22 112 22 108 22 130 C14 120 -8 118 -22 134 Z" fill="#5b3a26"/><circle cx="-8" cy="140" r="2.2" fill="#333"/><path d="M-4 150 q5 3 10 0" stroke="#a0604a" stroke-width="2" fill="none"/></g>';
  s += T(440, 318, 'mens: verbranding', 'middle', 'vet');
  /* de kringloop: twee bogen */
  s += '<path d="M176 150 C240 96 340 96 396 140" fill="none" stroke="' + O + '" stroke-width="5" stroke-linecap="round"/>' + pijl(386, 132, 402, 146, O, 5);
  s += '<path d="M396 240 C340 290 240 290 176 236" fill="none" stroke="' + C + '" stroke-width="5" stroke-linecap="round"/>' + pijl(186, 244, 170, 230, C, 5);
  s += '<g transform="translate(220 150)">' + o2(6) + '</g>' + T(236, 155, 'zuurstof en glucose', 'start', 'k vet');
  s += '<g transform="translate(198 302)">' + co2(6) + '</g>' + T(218, 307, 'koolstofdioxide en water', 'start', 'k vet');
  s += T(286, 206, 'kringloop', 'middle', 'zacht');
  return {svg: s + '</svg>'};
};

/* ================= NEUS: SLIJM EN TRILHAREN ================= */
F.neus = function () {
  var s = svgOpen('0 0 560 300', 'Vergroting van het neusslijmvlies. Bovenop de cellen ligt een laagje slijm. Stofdeeltjes blijven aan het slijm plakken. De trilharen maken een golvende beweging en verplaatsen het slijm naar de keelholte.');
  s += '<rect x="20" y="40" width="520" height="80" fill="#eef6fd"/>' + T(30, 62, 'ingeademde lucht met stof', 'start', 'k vet');
  s += '<rect x="20" y="150" width="520" height="22" fill="#e6dc8f" opacity=".9"/>' + T(530, 166, 'slijm', 'end', 'k');
  for (var i = 0; i < 9; i++) s += '<rect x="' + (24 + i * 58) + '" y="196" width="54" height="80" rx="6" fill="#f4c9c2" stroke="#b5485a"/><ellipse cx="' + (51 + i * 58) + '" cy="240" rx="9" ry="7" fill="#b5485a"/>';
  s += T(280, 294, 'cellen van het neusslijmvlies met trilharen', 'middle', 'k');
  s += '<g class="nh"></g><g class="ns"></g>' + pijl(470, 140, 540, 140, 'var(--vak)', 3) + T(468, 136, 'naar de keelholte', 'end', 'k');
  return {svg: s + '</svg>', start: function (root) {
    var nh = q(root, '.nh'), ns = q(root, '.ns');
    return speler(root, function (t) {
      var h = '';
      for (var i = 0; i < 26; i++) {
        var x = 30 + i * 20, w = Math.sin(t * 5 - i * .6) * 8;
        h += '<path d="M' + x + ' 196 Q' + (x + w / 2) + ' 186 ' + (x + w) + ' 176" stroke="#b5485a" stroke-width="2" fill="none"/>';
      }
      nh.innerHTML = h;
      var d = '';
      for (var k = 0; k < 8; k++) {
        var f = (t * 0.18 + k / 8) % 1, x0 = 40 + toeval(k + 2) * 300, x = f < .4 ? x0 + f * 60 : x0 + 24 + (f - .4) * 260, y = f < .4 ? lerp(78, 160, f / .4) : 160;
        d += '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="4" fill="#5a4a3a"/>';
      }
      ns.innerHTML = d;
    }, {stil: 2}).stop;
  }};
};

/* ================= LUCHTPIJP EN SLOKDARM (DOORSNEDE) ================= */
F.luchtpijp = function () {
  var s = svgOpen('0 0 560 300', 'Doorsnede van de luchtpijp en de slokdarm. De luchtpijp heeft een ring van kraakbeen in de vorm van een hoefijzer. De open kant ligt tegen de slokdarm. Als er een hap eten door de slokdarm gaat, kan de slokdarm een beetje opzij uitzetten.');
  s += '<g class="lp"></g>';
  s += T(190, 280, 'luchtpijp', 'middle', 'vet') + T(390, 280, 'slokdarm', 'middle', 'vet') + T(150, 40, 'kraakbeen (hoefijzer)', 'middle', 'k');
  return {svg: s + '</svg>', start: function (root) {
    var g = q(root, '.lp');
    return speler(root, function (t) {
      var f = (t * 0.25) % 1, hap = f > .3 && f < .8 ? Math.sin((f - .3) / .5 * Math.PI) : 0, sr = 46 + hap * 22, sx = 390 - hap * 10;
      var h = '<circle cx="190" cy="150" r="78" fill="#f4c9c2" stroke="#b5485a" stroke-width="2"/><circle cx="190" cy="150" r="56" fill="#fff"/>';
      h += '<path d="M' + (190 + 72 * Math.cos(-0.65)).toFixed(1) + ' ' + (150 + 72 * Math.sin(-0.65)).toFixed(1) + ' A72 72 0 1 0 ' + (190 + 72 * Math.cos(0.65)).toFixed(1) + ' ' + (150 + 72 * Math.sin(0.65)).toFixed(1) + '" fill="none" stroke="#cfe0ea" stroke-width="16" stroke-linecap="round"/>';
      h += '<path d="M' + (190 + 72 * Math.cos(-0.65)).toFixed(1) + ' ' + (150 + 72 * Math.sin(-0.65)).toFixed(1) + ' A72 72 0 1 0 ' + (190 + 72 * Math.cos(0.65)).toFixed(1) + ' ' + (150 + 72 * Math.sin(0.65)).toFixed(1) + '" fill="none" stroke="#8aa9bd" stroke-width="2"/>';
      h += '<circle cx="' + sx + '" cy="150" r="' + sr.toFixed(1) + '" fill="#efc2ad" stroke="#a8735c" stroke-width="3"/>';
      if (hap > .05) h += '<circle cx="' + sx + '" cy="150" r="' + (sr - 10).toFixed(1) + '" fill="#c9965a"/>' + T(sx, 154, 'hap', 'middle', 'k vet');
      g.innerHTML = h;
    }, {stil: 2}).stop;
  }};
};

/* ================= ADEMHALING BIJ DIEREN ================= */
F.dier = function (opt) {
  opt = opt || {};
  var soort = opt.soort || 'vis', s;
  if (soort === 'vis') {
    s = svgOpen('0 0 560 330', 'Een vis van opzij. De vis hapt water. Het water stroomt langs de kieuwen en gaat bij de kieuwdeksels naar buiten. De kieuwen zitten aan kieuwbogen en bestaan uit dunne kieuwplaatjes met veel haarvaten. Het bloed neemt daar zuurstof op uit het water en geeft koolstofdioxide af.');
    s += '<defs><linearGradient id="dv-lijf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#5f8fa8"/><stop offset=".55" stop-color="#a9c7d6"/><stop offset="1" stop-color="#e8f1f5"/></linearGradient>' +
      '<linearGradient id="dv-vin" x1="0" x2="1"><stop offset="0" stop-color="#7aa3b8"/><stop offset="1" stop-color="#c3d9e3"/></linearGradient>' +
      '<pattern id="dv-schub" width="14" height="12" patternUnits="userSpaceOnUse"><path d="M0 6 q7 -8 14 0" fill="none" stroke="#3f6b80" stroke-width="1" opacity=".35"/></pattern>' +
      '<radialGradient id="dv-water" cx=".5" cy=".4" r=".8"><stop offset="0" stop-color="#eaf5fb"/><stop offset="1" stop-color="#cfe6f2"/></radialGradient></defs>';
    s += '<rect x="0" y="0" width="560" height="330" fill="url(#dv-water)"/>';
    /* vinnen */
    s += '<path d="M200 74 C230 26 300 22 340 62 L322 82 C290 66 250 66 220 84 Z" fill="url(#dv-vin)" stroke="#3f6b80" stroke-width="2"/>';
    s += '<path d="M392 120 L470 66 C480 110 480 150 476 160 C480 172 480 210 470 252 L392 196 Z" fill="url(#dv-vin)" stroke="#3f6b80" stroke-width="2"/>';
    s += '<path d="M250 214 C262 250 300 262 320 254 L300 216 Z M330 210 C342 240 372 246 386 238 L366 204 Z" fill="url(#dv-vin)" stroke="#3f6b80" stroke-width="2"/>';
    var straal = ''; for (var i = 0; i < 7; i++) straal += 'M' + (404 + i * 8) + ' ' + (130 + i * 1) + ' L' + (466 - i * 0) + ' ' + (80 + i * 14) + ' ';
    s += '<path d="' + straal + '" stroke="#3f6b80" stroke-width="1" opacity=".5"/>';
    /* lijf met schubben */
    var lijf = 'M58 158 C78 96 180 70 300 78 C360 82 396 116 404 158 C396 200 360 232 300 236 C180 244 78 220 58 158 Z';
    s += '<path d="' + lijf + '" fill="url(#dv-lijf)" stroke="#2f5568" stroke-width="3"/><path d="' + lijf + '" fill="url(#dv-schub)"/>';
    s += '<path d="M120 172 C200 160 300 160 396 160" stroke="#2f5568" stroke-width="1.5" stroke-dasharray="5 4" fill="none" opacity=".5"/>';
    /* kieuwen onder het kieuwdeksel (half doorzichtig) */
    for (i = 0; i < 4; i++) {
      var x0 = 136 + i * 9, kam = '';
      for (var k = 0; k < 9; k++) { var yy = 116 + k * 9; kam += 'M' + (x0 + 2) + ' ' + yy + ' l9 ' + (k < 4 ? -2 : 2); }
      s += '<path d="M' + x0 + ' 112 C' + (x0 + 10) + ' 140 ' + (x0 + 10) + ' 176 ' + x0 + ' 200" fill="none" stroke="#9a1b22" stroke-width="5" stroke-linecap="round"/><path d="' + kam + '" stroke="#d7454c" stroke-width="2.5" stroke-linecap="round"/>';
    }
    s += '<path class="vk" d="M128 92 C176 112 184 196 132 222 C150 190 150 124 128 92 Z" fill="#8db3c6" fill-opacity=".55" stroke="#2f5568" stroke-width="3"/>';
    /* kop: oog en bek */
    s += '<circle cx="98" cy="132" r="12" fill="#fff" stroke="#2f5568" stroke-width="2"/><circle cx="100" cy="132" r="6" fill="#1b1b1b"/><circle cx="102" cy="129" r="2" fill="#fff"/>';
    s += '<path class="vb" d="M58 158 L80 164" stroke="#2f5568" stroke-width="3" stroke-linecap="round"/>';
    s += T(164, 270, 'kieuwen', 'middle', 'k vet halo') + '<path d="M164 258 L150 206" stroke="var(--ol-ink)" stroke-width="1"/>';
    s += T(150, 56, 'kieuwdeksel', 'end', 'k halo') + '<path d="M146 62 L150 98" stroke="var(--ol-ink)" stroke-width="1"/>';
    s += '<g class="vw"></g>';
    /* vergroting: kieuwboog met kieuwplaatjes */
    s += '<g transform="translate(400 222)"><rect width="150" height="100" rx="10" fill="#fff" stroke="var(--ol-line)" stroke-width="2"/>' + T(75, 16, 'vergroot', 'middle', 'k zacht') +
      '<path d="M14 82 C50 70 100 70 136 82" fill="none" stroke="#9a1b22" stroke-width="6"/>';
    for (k = 0; k < 8; k++) {
      var gx = 22 + k * 15;
      s += '<path d="M' + gx + ' 78 C' + (gx - 3) + ' 60 ' + (gx - 2) + ' 38 ' + gx + ' 26" fill="none" stroke="#e57b82" stroke-width="7" stroke-linecap="round"/><path d="M' + gx + ' 74 C' + (gx - 2) + ' 58 ' + (gx - 1) + ' 40 ' + gx + ' 30" fill="none" stroke="#9a1b22" stroke-width="1.2"/>';
    }
    s += T(75, 96, 'kieuwboog met kieuwplaatjes', 'middle', 'k') + '</g>';
  } else if (soort === 'insect') {
    s = svgOpen('0 0 560 330', 'Een insect van opzij, met kop, borststuk en achterlijf. Aan de zijkant van het lichaam zitten kleine openingen naar buiten. Daar beginnen de tracheeën: buisjes die zich vertakken tot vlak bij de cellen. Daar gaat zuurstof uit de lucht de cellen in en koolstofdioxide eruit. Het achterlijf beweegt op en neer om lucht te pompen.');
    s += '<defs><linearGradient id="di-lijf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e0b84a"/><stop offset="1" stop-color="#9a7418"/></linearGradient>' +
      '<linearGradient id="di-vleugel" x1="0" x2="1"><stop offset="0" stop-color="#e8f2f8" stop-opacity=".9"/><stop offset="1" stop-color="#c9dfec" stop-opacity=".5"/></linearGradient></defs>';
    s += '<rect x="0" y="282" width="560" height="48" fill="#e8ecd8"/>';
    /* vleugels */
    s += '<path d="M230 112 C260 30 380 18 440 50 C400 70 320 96 250 120 Z" fill="url(#di-vleugel)" stroke="#7d93a3" stroke-width="1.5"/>';
    s += '<path d="M250 118 C300 70 390 76 420 96 C380 108 310 120 262 126 Z" fill="url(#di-vleugel)" stroke="#7d93a3" stroke-width="1.5"/>';
    s += '<path d="M244 108 C300 60 360 46 420 52 M260 116 C320 92 370 90 410 96" fill="none" stroke="#7d93a3" stroke-width="1" opacity=".7"/>';
    /* achterlijf (beweegt) met streepjes */
    s += '<g class="ia"><path d="M286 150 C300 108 420 104 478 142 C500 158 498 186 474 196 C420 222 300 214 286 176 Z" fill="url(#di-lijf)" stroke="#5c4410" stroke-width="2.5"/>';
    for (i = 0; i < 6; i++) s += '<path d="M' + (318 + i * 28) + ' ' + (118 + Math.abs(i - 2.5) * 2) + ' C' + (312 + i * 28) + ' 160 ' + (314 + i * 28) + ' 186 ' + (320 + i * 28) + ' ' + (206 - Math.abs(i - 2.5) * 2) + '" fill="none" stroke="#5c4410" stroke-width="2" opacity=".6"/>';
    s += '</g>';
    /* borststuk en kop */
    s += '<ellipse cx="236" cy="158" rx="58" ry="40" fill="url(#di-lijf)" stroke="#5c4410" stroke-width="2.5"/>';
    s += '<ellipse cx="148" cy="150" rx="34" ry="30" fill="url(#di-lijf)" stroke="#5c4410" stroke-width="2.5"/><ellipse cx="136" cy="140" rx="13" ry="16" fill="#4a3a1a"/><path d="M130 132 l6 4 M132 142 l7 2 M134 150 l6 0" stroke="#7a6a3a" stroke-width="1.2"/>';
    s += '<path d="M150 124 C140 92 120 76 96 70 M158 124 C160 90 150 66 136 54" fill="none" stroke="#5c4410" stroke-width="3" stroke-linecap="round"/>';
    s += '<path d="M120 172 L112 186" stroke="#5c4410" stroke-width="4" stroke-linecap="round"/>';
    /* zes poten (drie te zien per kant, met gewrichten) */
    [[214, 190, 190, 232, 170, 280], [240, 194, 236, 240, 222, 282], [266, 190, 296, 236, 326, 282]].forEach(function (p) {
      s += '<path d="M' + p[0] + ' ' + p[1] + ' L' + p[2] + ' ' + p[3] + ' L' + p[4] + ' ' + p[5] + '" fill="none" stroke="#5c4410" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/>';
    });
    /* tracheeën met openingen */
    var tr = '', open = '';
    [[214, 196, 'b'], [262, 196, 'b'], [322, 210, 'a'], [362, 212, 'a'], [402, 210, 'a'], [442, 202, 'a']].forEach(function (p) {
      open += '<circle cx="' + p[0] + '" cy="' + p[1] + '" r="4.5" fill="#fff" stroke="#3a2a10" stroke-width="2"/>';
      tr += '<path d="M' + p[0] + ' ' + (p[1] - 4) + ' C' + p[0] + ' ' + (p[1] - 30) + ' ' + (p[0] - 6) + ' ' + (p[1] - 46) + ' ' + (p[0] - 18) + ' ' + (p[1] - 66) +
        ' M' + p[0] + ' ' + (p[1] - 24) + ' C' + (p[0] + 10) + ' ' + (p[1] - 40) + ' ' + (p[0] + 16) + ' ' + (p[1] - 52) + ' ' + (p[0] + 24) + ' ' + (p[1] - 60) +
        ' M' + (p[0] - 6) + ' ' + (p[1] - 46) + ' l-12 6 M' + (p[0] + 10) + ' ' + (p[1] - 40) + ' l12 4" />';
    });
    s += '<path d="M206 156 H452" stroke="#cfe3f0" stroke-width="7" stroke-linecap="round" opacity=".9"/><g class="it" fill="none" stroke="#cfe3f0" stroke-width="4" stroke-linecap="round">' + tr + '</g>';
    s += '<g fill="none" stroke="#5b7a95" stroke-width="1.5" stroke-linecap="round" opacity=".8"><path d="M206 156 H452"/>' + tr + '</g>' + open;
    s += T(340, 250, 'openingen naar buiten', 'middle', 'k halo') + '<path d="M340 238 L362 216" stroke="var(--ol-ink)" stroke-width="1"/>' + T(452, 96, 'tracheeën', 'start', 'k vet halo') + '<path d="M450 92 L414 140" stroke="var(--ol-ink)" stroke-width="1"/>';
    s += T(148, 206, 'kop', 'middle', 'k halo') + T(236, 224, 'borststuk', 'middle', 'k halo') + '<g class="iw"></g>';
  } else if (soort === 'vogel') {
    s = svgOpen('0 0 560 330', 'Een vogel van opzij, met binnenin de ademhaling. Naast de longen heeft een vogel luchtzakken voor en achter de longen. Bij het inademen gaat verse lucht naar de achterste luchtzakken en gebruikte lucht uit de longen naar de voorste luchtzakken. Bij het uitademen gaat de verse lucht uit de achterste luchtzakken door de longen, en de lucht uit de voorste luchtzakken naar buiten. Zo stroomt er bij inademen én uitademen verse lucht door de longen.');
    s += '<defs><linearGradient id="dg-lijf" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d9cdb8"/><stop offset="1" stop-color="#f4ede2"/></linearGradient>' +
      '<radialGradient id="dg-zak" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#f2f8fd"/><stop offset="1" stop-color="#bcd5ea"/></radialGradient>' +
      '<radialGradient id="dg-long" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#ffc9d0"/><stop offset="1" stop-color="#d8707f"/></radialGradient></defs>';
    /* lijf, vleugel, kop, snavel, poten */
    s += '<path d="M118 120 C110 84 140 60 170 66 C196 72 206 96 200 116 C250 104 360 104 420 132 L520 120 L470 168 C450 214 380 252 290 252 C200 252 150 214 140 170 C126 156 120 140 118 120 Z" fill="url(#dg-lijf)" stroke="#8a7a63" stroke-width="2.5"/>';
    s += '<path d="M220 130 C290 110 400 118 470 150 C420 168 330 178 250 170 C230 160 220 146 220 130 Z" fill="#cbbb9f" stroke="#8a7a63" stroke-width="1.5" opacity=".55"/>';
    s += '<path d="M118 104 L82 112 L118 120 Z" fill="#e2a33a" stroke="#9a6a18" stroke-width="2"/><circle cx="150" cy="94" r="7" fill="#fff" stroke="#555"/><circle cx="148" cy="94" r="3.5" fill="#111"/>';
    s += '<path d="M260 250 L250 296 L232 306 M250 296 L262 306 M310 250 L320 296 L302 306 M320 296 L334 306" fill="none" stroke="#9a6a18" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>';
    /* luchtpijp, luchtzakken, long */
    s += '<path d="M124 116 C150 126 170 138 196 150 L240 160" fill="none" stroke="#8a7a63" stroke-width="10" stroke-linecap="round"/><path d="M124 116 C150 126 170 138 196 150 L240 160" fill="none" stroke="#f6efe2" stroke-width="6" stroke-linecap="round"/>';
    s += '<g class="vz"><path d="M200 180 C180 156 208 130 236 146 C262 160 260 200 238 210 C222 216 208 200 200 180 Z" fill="url(#dg-zak)" stroke="#5b7a95" stroke-width="2"/>' +
      '<path d="M330 200 C310 166 360 140 410 158 C450 172 450 222 410 232 C370 240 342 228 330 200 Z" fill="url(#dg-zak)" stroke="#5b7a95" stroke-width="2"/></g>';
    s += '<path d="M244 140 C260 124 312 124 330 140 C338 152 322 168 290 168 C258 168 238 156 244 140 Z" fill="url(#dg-long)" stroke="#b5485a" stroke-width="2"/>' + T(288, 114, 'long', 'middle', 'k vet halo');
    /* de grote luchtweg loopt langs de long naar achteren; kleine takken verbinden de long met beide luchtzakken */
    var hoofdweg = 'M240 160 C252 176 262 182 284 183 L330 186 L352 194', takken = 'M330 158 L346 172 M246 152 L236 166';
    s += '<path d="' + hoofdweg + '" fill="none" stroke="#8a7a63" stroke-width="10" stroke-linecap="round"/><path d="' + hoofdweg + '" fill="none" stroke="#f6efe2" stroke-width="6" stroke-linecap="round"/><path d="' + takken + '" fill="none" stroke="#8a7a63" stroke-width="9" stroke-linecap="round"/><path d="' + takken + '" fill="none" stroke="#f6efe2" stroke-width="5" stroke-linecap="round"/>';
    s += T(292, 208, 'luchtweg langs de long', 'middle', 'k halo');
    s += T(200, 238, 'voorste luchtzakken', 'middle', 'k halo') + T(396, 262, 'achterste luchtzakken', 'middle', 'k halo') + T(118, 168, 'luchtpijp', 'middle', 'k halo');
    s += '<g class="vp"></g><text class="vt vet" x="290" y="34" text-anchor="middle"></text>';
  } else if (soort === 'kikker') {
    s = svgOpen('0 0 560 330', 'Links een kikkervisje in het water. Het ademt met uitwendige kieuwen en door de huid. Rechts een volwassen kikker op een blad. Die ademt met longen en door de huid.');
    s += '<defs><linearGradient id="dk-water" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#d4ebf5"/><stop offset="1" stop-color="#9fcbe0"/></linearGradient>' +
      '<radialGradient id="dk-kikker" cx=".45" cy=".35" r=".75"><stop offset="0" stop-color="#9ccc65"/><stop offset="1" stop-color="#4e7d2a"/></radialGradient>' +
      '<radialGradient id="dk-visje" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#7d7a5a"/><stop offset="1" stop-color="#3a3826"/></radialGradient></defs>';
    s += '<rect x="0" y="0" width="268" height="330" fill="url(#dk-water)"/><rect x="268" y="0" width="292" height="330" fill="#f4f6ee"/>';
    s += '<path d="M10 300 C40 260 60 300 80 250 M230 310 C220 270 250 260 240 220" stroke="#5c8a3a" stroke-width="5" fill="none" stroke-linecap="round"/>';
    /* kikkervisje */
    s += '<path d="M150 160 C190 130 230 190 262 146 C246 194 196 188 160 176 Z" fill="#6b6848" opacity=".8"/>';
    s += '<ellipse cx="116" cy="160" rx="46" ry="34" fill="url(#dk-visje)" stroke="#2d2b1c" stroke-width="2"/><circle cx="96" cy="150" r="6" fill="#f5f2dc"/><circle cx="95" cy="150" r="3" fill="#111"/>';
    s += '<g stroke="#c0262d" stroke-width="3.5" stroke-linecap="round" fill="none"><path d="M130 132 q-10 -14 -8 -26 M130 132 q2 -16 10 -24 M132 132 q12 -10 22 -12"/><path d="M130 188 q-10 14 -8 26 M130 188 q2 16 10 24 M132 188 q12 10 22 12"/></g>';
    s += T(134, 268, 'kikkervisje', 'middle', 'vet') + T(134, 290, 'uitwendige kieuwen + huid', 'middle', 'k');
    /* volwassen kikker op een blad */
    s += '<ellipse cx="420" cy="232" rx="130" ry="26" fill="#7cb342" opacity=".55"/>';
    s += '<path d="M354 210 C334 222 318 236 300 236 L322 244 M486 206 C512 214 530 232 546 236 L524 244" fill="none" stroke="#3f6b22" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>';
    s += '<path d="M330 196 C330 146 380 120 426 124 C478 128 508 160 506 196 C504 222 470 232 420 232 C370 232 330 222 330 196 Z" fill="url(#dk-kikker)" stroke="#2f5a16" stroke-width="2.5"/>';
    s += '<circle cx="368" cy="132" r="16" fill="url(#dk-kikker)" stroke="#2f5a16" stroke-width="2"/><circle cx="368" cy="130" r="8" fill="#e8d86a"/><ellipse cx="368" cy="130" rx="7" ry="3" fill="#111"/>';
    s += '<path d="M336 170 C356 180 380 182 400 178" stroke="#2f5a16" stroke-width="2" fill="none"/>';
    [[440, 150], [470, 170], [420, 196], [462, 204], [394, 160]].forEach(function (p) { s += '<ellipse cx="' + p[0] + '" cy="' + p[1] + '" rx="7" ry="5" fill="#3f6b22" opacity=".55"/>'; });
    s += '<ellipse cx="412" cy="180" rx="22" ry="13" fill="#f7a8b2" stroke="#b5485a" opacity=".9"/><ellipse cx="446" cy="180" rx="22" ry="13" fill="#f7a8b2" stroke="#b5485a" opacity=".9"/>' + T(428, 184, 'longen', 'middle', 'k vet');
    s += T(424, 280, 'volwassen kikker', 'middle', 'vet') + T(424, 302, 'longen + huid', 'middle', 'k');
    s += '<g class="kh"></g>';
  } else {
    s = svgOpen('0 0 560 330', 'Een regenworm in een gang in de vochtige grond. De regenworm heeft geen longen, kieuwen of tracheeën. Zuurstof gaat door de dunne, vochtige huid het bloed in.');
    s += '<defs><linearGradient id="dr-worm" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#e3a0a0"/><stop offset=".5" stop-color="#c97b7b"/><stop offset="1" stop-color="#9a5252"/></linearGradient>' +
      '<pattern id="dr-grond" width="40" height="40" patternUnits="userSpaceOnUse"><rect width="40" height="40" fill="#c8ad86"/><circle cx="8" cy="10" r="3" fill="#a88c64"/><circle cx="28" cy="24" r="4" fill="#b59a72"/><circle cx="18" cy="34" r="2" fill="#8f7550"/><circle cx="34" cy="6" r="2" fill="#d6c19c"/></pattern></defs>';
    s += '<rect x="0" y="0" width="560" height="330" fill="url(#dr-grond)"/><rect x="0" y="0" width="560" height="36" fill="#7cb342"/><path d="M0 36 H560" stroke="#5d4030" stroke-width="3"/>';
    var pad = 'M60 180 C140 130 220 230 300 180 C380 130 440 210 500 180';
    s += '<path d="' + pad + '" stroke="#8a6f4a" stroke-width="54" fill="none" stroke-linecap="round" opacity=".6"/>';
    s += '<path d="' + pad + '" stroke="#7a4040" stroke-width="34" fill="none" stroke-linecap="round"/><path d="' + pad + '" stroke="url(#dr-worm)" stroke-width="30" fill="none" stroke-linecap="round"/>';
    s += '<path d="' + pad + '" stroke="#f3cccc" stroke-width="5" fill="none" stroke-linecap="round" stroke-dasharray="2 9" opacity=".9"/>';
    s += '<path d="M150 168 C170 172 186 186 200 194" stroke="#d98d8d" stroke-width="34" fill="none" opacity=".75"/>';
    s += '<path d="' + pad + '" stroke="#fff" stroke-width="2" fill="none" stroke-dasharray="40 60" opacity=".5" transform="translate(0 -9)"/>';
    s += '<g class="rw"></g>' + T(280, 300, 'zuurstof gaat door de vochtige huid naar binnen', 'middle', 'k vet');
  }
  return {svg: s + '</svg>', start: function (root) {
    if (soort === 'vis') {
      var vw = q(root, '.vw'), vk = q(root, '.vk'), vb = q(root, '.vb');
      return speler(root, function (t) {
        var f = (t * 0.5) % 1, open = Math.max(0, Math.sin(f * Math.PI * 2)), mond = Math.max(0, Math.sin(f * Math.PI * 2 + 1.6));
        vk.setAttribute('d', 'M128 92 C' + (176 + open * 12) + ' 112 ' + (184 + open * 16) + ' 196 ' + (132 + open * 6) + ' 222 C150 190 150 124 128 92 Z');
        vb.setAttribute('d', 'M58 ' + (158 - mond * 5) + ' L80 164 L58 ' + (158 + mond * 6));
        var h = '';
        for (var k = 0; k < 7; k++) {
          var g = (t * 0.35 + k / 7) % 1, pts = [[10, 158], [56, 160], [100, 168], [140, 166], [178, 190], [214, 234]], p = opLijn(pts, g);
          h += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="5" fill="#2a7fbf" opacity=".75"/>';
        }
        vw.innerHTML = h + pijl(8, 142, 46, 142, '#2a7fbf', 3) + pijl(198, 236, 240, 262, '#2a7fbf', 3) + T(8, 132, 'water in', 'start', 'k') + T(244, 274, 'water uit', 'start', 'k');
      }, {stil: 1}).stop;
    }
    if (soort === 'insect') {
      var ia = q(root, '.ia'), iw = q(root, '.iw');
      return speler(root, function (t) {
        var p = Math.sin(t * 3) * 6;
        ia.setAttribute('transform', 'rotate(' + (p * .5).toFixed(2) + ' 290 162)');
        iw.innerHTML = T(400, 312, p > 0 ? 'achterlijf omlaag: lucht erin' : 'achterlijf omhoog: lucht eruit', 'middle', 'k zacht');
      }, {stil: 1}).stop;
    }
    if (soort === 'vogel') {
      var vp = q(root, '.vp'), vt = q(root, '.vt'), zz = q(root, '.vz');
      var IN1 = [[90, 112], [124, 116], [196, 150], [240, 160], [262, 181], [330, 186], [352, 194], [390, 200]], IN2 = [[316, 148], [262, 146], [246, 152], [236, 166], [226, 182]];
      var UIT1 = [[390, 200], [350, 178], [330, 158], [300, 148], [262, 146]], UIT2 = [[222, 182], [226, 164], [232, 157], [196, 150], [124, 116], [86, 112]];
      return speler(root, function (t) {
        var x = (t * 0.25) % 1, inad = x < .5, f = (x % .5) * 2, h = '';
        vt.textContent = inad ? 'Inademen: verse lucht naar achteren, gebruikte lucht naar voren' : 'Uitademen: verse lucht door de long, gebruikte lucht naar buiten';
        for (var k = 0; k < 5; k++) {
          var g = (f + k * .2) % 1, a = opLijn(inad ? IN1 : UIT1, g), b = opLijn(inad ? IN2 : UIT2, g);
          h += '<circle cx="' + a[0].toFixed(1) + '" cy="' + a[1].toFixed(1) + '" r="5.5" fill="' + O + '" stroke="#fff" stroke-width="1.2"/><circle cx="' + b[0].toFixed(1) + '" cy="' + b[1].toFixed(1) + '" r="5.5" fill="' + C + '" stroke="#fff" stroke-width="1.2"/>';
        }
        vp.innerHTML = h;
        zz.setAttribute('transform', 'translate(320 190) scale(' + (1 + (inad ? f : 1 - f) * .07).toFixed(3) + ') translate(-320 -190)');
      }, {stil: 1}).stop;
    }
    if (soort === 'kikker') {
      var kh = q(root, '.kh');
      return speler(root, function (t) {
        var h = '';
        for (var k = 0; k < 6; k++) {
          var g = (t * 0.3 + k / 6) % 1, a = k / 6 * Math.PI * 2 + .3, r = lerp(150, 80, g);
          h += '<g transform="translate(' + (418 + Math.cos(a) * r * 1.05).toFixed(1) + ' ' + (180 + Math.sin(a) * r * .55).toFixed(1) + ')" opacity="' + (1 - g).toFixed(2) + '">' + o2(4) + '</g>';
          h += '<g transform="translate(' + (120 + Math.cos(a) * lerp(84, 36, g)).toFixed(1) + ' ' + (160 + Math.sin(a) * lerp(84, 36, g)).toFixed(1) + ')" opacity="' + (1 - g).toFixed(2) + '">' + o2(4) + '</g>';
        }
        kh.innerHTML = h;
      }, {stil: 1}).stop;
    }
    var rw = q(root, '.rw');
    return speler(root, function (t) {
      var h = '';
      for (var k = 0; k < 10; k++) {
        var g = (t * 0.3 + k / 10) % 1, x = 80 + k * 42, y0 = 180 + Math.sin((x - 60) / 120 * Math.PI) * -26;
        h += '<g transform="translate(' + x + ' ' + lerp(y0 - 80, y0 - 14, g).toFixed(1) + ')" opacity="' + (1 - g * .8).toFixed(2) + '">' + o2(4) + '</g>';
      }
      rw.innerHTML = h;
    }, {stil: 1}).stop;
  }};
};

/* ================= ANATOMIE (tekening van LadyofHats, publiek domein) ================= */
/* De tekening zelf staat in ademhaling-anatomie.jpg (uitsnede van "Respiratory system complete numbered.svg",
   Mariana Ruiz Villarreal (LadyofHats), Wikimedia Commons, publiek domein; nummers en lijnen weggehaald).
   opt.namen: namen tonen; opt.klik(id, g): een onderdeel is gekozen; opt.alleen: lijst met id's die je ziet. */
var ANA = [
  ['neusholte', 178.6, 123, 112, 104, 'end'], ['mondholte', 209.3, 215.9, 128, 230, 'end'], ['keelholte', 255.1, 223.7, 306, 214, 'start'],
  ['strotklepje', 240.7, 243.3, 160, 262, 'end'], ['strottenhoofd', 248.6, 285.9, 160, 296, 'end'], ['slokdarm', 259.7, 278, 306, 262, 'start'],
  ['luchtpijp', 246, 318.6, 306, 312, 'start'], ['bronchien', 277.4, 416, 430, 396, 'start'], ['longen', 157, 431.7, 98, 440, 'end'],
  ['middenrif', 117.7, 600.5, 100, 640, 'end'], ['longblaasjes', 372.9, 125.6, 352, 60, 'middle'], ['haarvaten', 481.5, 140.6, 500, 60, 'middle']];
var ANANAAM = {bronchien: 'bronchiën'};
F.anatomie = function (opt) {
  opt = opt || {};
  var s = svgOpen('30 44 535 661', 'Tekening van het ademhalingsstelsel: neusholte, mondholte, keelholte, strotklepje, strottenhoofd, slokdarm, luchtpijp, bronchiën, longen en middenrif. Rechtsboven een vergroting van longblaasjes met haarvaten.', 'ana');
  s += '<image href="ademhaling-anatomie.jpg" x="30" y="44" width="535" height="661"/>';
  ANA.forEach(function (a) {
    if (opt.alleen && opt.alleen.indexOf(a[0]) < 0) return;
    var naam = ANANAAM[a[0]] || a[0], tx = a[5] === 'end' ? a[3] - 4 : a[5] === 'start' ? a[3] + 4 : a[3];
    s += '<g class="an-deel" data-id="' + a[0] + '" tabindex="0" role="button" aria-label="' + naam + '">' +
      '<path class="an-lijn" d="M' + a[1] + ' ' + a[2] + ' L' + a[3] + ' ' + (a[4] - 4) + '" stroke="#16233b" stroke-width="1" fill="none"/>' +
      '<circle cx="' + a[1] + '" cy="' + a[2] + '" r="9" fill="transparent"/><circle class="an-punt" cx="' + a[1] + '" cy="' + a[2] + '" r="4.5" fill="#fff" stroke="#16233b" stroke-width="2"/>' +
      '<text class="an-naam k vet halo" x="' + tx + '" y="' + a[4] + '" text-anchor="' + a[5] + '">' + naam + '</text></g>';
  });
  return {svg: s + '</svg>', start: function (root) {
    var delen = qa(root, '.an-deel');
    function namen(aan) { delen.forEach(function (g) { q(g, '.an-naam').style.display = aan ? '' : 'none'; q(g, '.an-lijn').style.display = aan ? '' : 'none'; }); }
    namen(opt.namen !== false);
    root._namen = namen;
    delen.forEach(function (g) {
      function kies() { delen.forEach(function (x) { x.classList.toggle('gekozen', x === g); }); if (opt.klik) opt.klik(g.dataset.id, g); }
      g.addEventListener('click', kies);
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kies(); } });
    });
    return function () {};
  }};
};

/* maakt id's in een tekening uniek, zodat dezelfde tekening twee keer op de pagina kan staan */
var teller = 0;
function uniek(html) {
  var n = ++teller;
  return html.replace(/ id="([^"]+)"/g, ' id="$1-u' + n + '"').replace(/url\(#([^)]+)\)/g, 'url(#$1-u' + n + ')');
}
window.TK = {uniek: uniek, fig: F, speler: speler, opLijn: opLijn, zacht: zacht, klem: klem, lerp: lerp, toeval: toeval, o2: o2, co2: co2, MINDER: MINDER};
})();
