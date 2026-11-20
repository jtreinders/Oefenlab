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
  var s = svgOpen('0 0 460 400', 'Een klokmodel. Een glazen stolp met bovenin een buisje dat zich splitst naar twee ballonnen. De onderkant is afgesloten met een rubber vlies met een handvat. Trek je het vlies omlaag, dan worden de ballonnen groter en stroomt er lucht in.');
  s += '<path d="M120 310 L120 150 C120 70 320 70 320 150 L320 310" fill="rgba(200,225,240,.35)" stroke="#5b7a95" stroke-width="4"/>';
  s += '<rect x="200" y="62" width="40" height="22" rx="4" fill="#c9a26b" stroke="#7a5a12" stroke-width="2"/>';
  s += '<path d="M220 20 V158 M220 158 L188 190 M220 158 L252 190" fill="none" stroke="#8a7a63" stroke-width="9" stroke-linecap="round"/><path d="M220 20 V158 M220 158 L188 190 M220 158 L252 190" fill="none" stroke="#f6efe2" stroke-width="5" stroke-linecap="round"/>';
  s += '<ellipse class="kb kb1" cx="180" cy="222" fill="#f7a8b2" stroke="#b5485a" stroke-width="2.5"/><ellipse class="kb kb2" cx="260" cy="222" fill="#f7a8b2" stroke="#b5485a" stroke-width="2.5"/>';
  s += '<path class="kv" fill="#d98a7e" fill-opacity=".85" stroke="#7c2430" stroke-width="3"/><path class="kh" stroke="#7c2430" stroke-width="5" stroke-linecap="round"/><circle class="kk" r="10" fill="#7c2430"/>';
  s += '<g class="kp"></g>';
  s += '<text class="kt vet" x="230" y="392" text-anchor="middle"></text>';
  if (opt.vergelijk) {
    s += '<g class="kvg">' + T(340, 120, 'stolp = borstkas', 'start', 'k vet') + T(240, 40, 'buisje = luchtpijp', 'start', 'k vet') +
      T(340, 220, 'ballonnen = longen', 'start', 'k vet') + T(340, 330, 'vlies = middenrif', 'start', 'k vet') +
      '<path d="M336 116 L318 140 M236 36 L224 44 M336 216 L276 220 M336 326 L300 316" stroke="var(--ol-ink)" stroke-width="1" fill="none"/></g>';
  }
  return {svg: s + '</svg>', start: function (root) {
    var b1 = q(root, '.kb1'), b2 = q(root, '.kb2'), v = q(root, '.kv'), h = q(root, '.kh'), k = q(root, '.kk'), p = q(root, '.kp'), tt = q(root, '.kt'), vorige = 0;
    function zet(x, richting) {
      var neer = x * 46, y = 310 + neer;
      v.setAttribute('d', 'M118 310 Q220 ' + (310 + neer * 2) + ' 322 310 Q220 ' + (316 + neer * 2) + ' 118 310 Z');
      h.setAttribute('d', 'M220 ' + (y + 2) + ' V' + (y + 30)); k.setAttribute('cx', 220); k.setAttribute('cy', y + 34);
      var rx = 22 + 18 * x, ry = 26 + 22 * x;
      [b1, b2].forEach(function (b) { b.setAttribute('rx', rx.toFixed(1)); b.setAttribute('ry', ry.toFixed(1)); b.setAttribute('cy', (196 + ry).toFixed(1)); });
      p.innerHTML = richting > 0.002 ? pijl(256, 10, 228, 34, '#1d56b3', 3) + T(262, 14, 'lucht stroomt in', 'start', 'k') : richting < -0.002 ? pijl(228, 34, 256, 10, '#1d56b3', 3) + T(262, 14, 'lucht stroomt uit', 'start', 'k') : '';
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
    s += '<path d="M60 230 C40 120 120 30 280 30 C440 30 520 120 500 230 Z" fill="#eef6fd" stroke="#b5485a" stroke-width="5"/>';
    s += T(280, 92, 'longblaasje: lucht', 'middle', 'vet') + T(280, 114, 'veel zuurstof, weinig koolstofdioxide', 'middle', 'k zacht');
  } else {
    for (var c = 0; c < 4; c++) {
      var x0 = 34 + c * 126;
      s += '<rect x="' + x0 + '" y="36" width="118" height="180" rx="16" fill="#f3c7c0" stroke="#a0473f" stroke-width="2.5"/><ellipse cx="' + (x0 + 59) + '" cy="72" rx="16" ry="11" fill="#b56a62"/>' +
        '<ellipse cx="' + (x0 + 34) + '" cy="150" rx="13" ry="7" fill="#e3a14a" stroke="#9a6418"/><ellipse cx="' + (x0 + 84) + '" cy="176" rx="13" ry="7" fill="#e3a14a" stroke="#9a6418"/>';
    }
    s += T(280, 28, 'spiercellen: verbranding gebruikt zuurstof en maakt koolstofdioxide', 'middle', 'k vet');
  }
  s += '<path d="M10 248 H550 M10 318 H550" stroke="#c0262d" stroke-width="5"/><rect x="10" y="250" width="540" height="66" fill="#fbe9e6"/>';
  s += T(18, 344, 'haarvat: bloed', 'start', 'vet') + T(542, 344, long ? 'het bloed wordt zuurstofrijk →' : 'het bloed wordt zuurstofarm →', 'end', 'k zacht');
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
/* waarden uit het boek: stikstof 78/78, zuurstof 21/16, koolstofdioxide 0,03/4, edelgassen 0,9/0,9 (procent) */
var GASSEN = [['stikstof', 78, 78], ['zuurstof', 21, 16], ['koolstofdioxide', 0.03, 4], ['edelgassen', 0.9, 0.9]];
F.lucht = function (opt) {
  opt = opt || {};
  var toon = opt.toon || 'beide';
  var s = svgOpen('0 0 560 360', 'Staafdiagram van ingeademde en uitgeademde lucht. Stikstof: 78 procent en 78 procent. Zuurstof: 21 procent en 16 procent. Koolstofdioxide: 0,03 procent en 4 procent. Edelgassen: 0,9 procent en 0,9 procent. Uitgeademde lucht is ook warmer en bevat meer waterdamp.');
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
      h += '<g transform="translate(' + lerp(30, 290, zacht(inF)).toFixed(1) + ' 120)" opacity="' + (f < .5 ? 1 : 0) + '"><rect x="-12" y="-12" width="24" height="24" rx="5" fill="#f1c232" stroke="#9a7a12"/></g>';
      h += '<g transform="translate(' + lerp(30, 300, zacht(inF)).toFixed(1) + ' 156)" opacity="' + (f < .5 ? 1 : 0) + '">' + o2(6) + '</g>';
      h += '<g transform="translate(' + lerp(340, 530, zacht(uitF)).toFixed(1) + ' 120)" opacity="' + (f > .5 ? 1 : 0) + '">' + co2(6) + '</g>';
      h += '<g transform="translate(' + lerp(340, 530, zacht(uitF)).toFixed(1) + ' 158)" opacity="' + (f > .5 ? 1 : 0) + '"><circle r="7" fill="' + O + '"/><circle cx="-7" cy="6" r="4" fill="#fff" stroke="#999"/><circle cx="7" cy="6" r="4" fill="#fff" stroke="#999"/></g>';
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
  var s = svgOpen('0 0 560 300', 'Kringloop: een plant neemt koolstofdioxide op en maakt bij de fotosynthese zuurstof en glucose. Een mens ademt de zuurstof in en eet de glucose. Bij de verbranding ontstaat koolstofdioxide, dat de mens uitademt. De plant gebruikt het weer.');
  s += '<circle cx="470" cy="46" r="26" fill="#f6c84c"/>' + T(470, 90, 'zonlicht', 'middle', 'k');
  s += '<path d="M120 250 V150" stroke="#5c7a3a" stroke-width="8"/><ellipse cx="96" cy="150" rx="38" ry="18" fill="#7cb342" transform="rotate(-30 96 150)"/><ellipse cx="146" cy="130" rx="38" ry="18" fill="#7cb342" transform="rotate(25 146 130)"/><ellipse cx="118" cy="98" rx="30" ry="15" fill="#8bc34a" transform="rotate(-70 118 98)"/>';
  s += T(120, 276, 'plant: fotosynthese', 'middle', 'vet');
  s += '<circle cx="440" cy="150" r="22" fill="#f3cdb4" stroke="#a8735c" stroke-width="2"/><path d="M440 172 V232 M440 190 L412 214 M440 190 L468 214 M440 232 L420 262 M440 232 L460 262" stroke="#a8735c" stroke-width="7" stroke-linecap="round"/>';
  s += T(440, 290, 'mens: verbranding', 'middle', 'vet');
  s += pijl(180, 120, 390, 120, O, 4) + T(285, 108, 'zuurstof (en glucose in voedsel)', 'middle', 'k');
  s += pijl(390, 190, 180, 190, C, 4) + T(285, 214, 'koolstofdioxide (en water)', 'middle', 'k');
  s += pijl(450, 70, 180, 100, '#e0b020', 2);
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
    s = svgOpen('0 0 560 320', 'Een vis van opzij. De vis hapt water. Het water stroomt langs de kieuwen en gaat bij de kieuwdeksels naar buiten. De kieuwen bestaan uit dunne kieuwplaatjes met veel haarvaten. Het bloed neemt daar zuurstof op uit het water en geeft koolstofdioxide af.');
    s += '<path d="M60 150 C120 70 300 60 400 120 L500 70 L480 150 L500 230 L400 180 C300 240 120 230 60 150 Z" fill="#a9c7d6" stroke="#456b80" stroke-width="3"/>';
    s += '<circle cx="110" cy="130" r="9" fill="#fff" stroke="#456b80" stroke-width="2"/><circle cx="112" cy="130" r="4" fill="#222"/>';
    s += '<path class="vk" d="M170 92 C190 120 192 180 170 208" fill="none" stroke="#456b80" stroke-width="4"/>';
    for (var i = 0; i < 4; i++) s += '<path d="M' + (150 + i * 6) + ' 112 C' + (162 + i * 6) + ' 135 ' + (162 + i * 6) + ' 165 ' + (150 + i * 6) + ' 188" fill="none" stroke="#c0262d" stroke-width="5"/>';
    s += T(150, 250, 'kieuwen', 'middle', 'k vet') + T(196, 76, 'kieuwdeksel', 'start', 'k') + T(56, 196, 'bek', 'middle', 'k');
    s += '<g class="vw"></g>';
    s += '<g transform="translate(330 30)"><rect width="210" height="96" rx="10" fill="#fff" stroke="var(--ol-line)" stroke-width="2"/>' + T(105, 18, 'kieuwplaatjes (vergroot)', 'middle', 'k vet');
    for (var k = 0; k < 6; k++) s += '<rect x="' + (16 + k * 32) + '" y="28" width="22" height="58" rx="10" fill="#f3b3b8" stroke="#c0262d"/><path d="M' + (21 + k * 32) + ' 34 V80 M' + (27 + k * 32) + ' 34 V80 M' + (33 + k * 32) + ' 34 V80" stroke="#c0262d" stroke-width="1"/>';
    s += '</g>';
  } else if (soort === 'insect') {
    s = svgOpen('0 0 560 320', 'Een insect van opzij. Aan de zijkant van het lichaam zitten openingen naar buiten. Daar beginnen de tracheeën: buisjes die zich vertakken tot vlak bij de cellen. Daar gaat zuurstof uit de lucht de cellen in en koolstofdioxide eruit. Het achterlijf beweegt op en neer om lucht te pompen.');
    s += '<g class="ia"><ellipse cx="370" cy="160" rx="130" ry="56" fill="#d9c27a" stroke="#7a5a12" stroke-width="3"/>';
    for (i = 0; i < 6; i++) s += '<path d="M' + (280 + i * 34) + ' 112 V208" stroke="#7a5a12" stroke-width="1.5"/>';
    s += '</g><ellipse cx="200" cy="150" rx="56" ry="40" fill="#c9ad5e" stroke="#7a5a12" stroke-width="3"/><circle cx="118" cy="140" r="32" fill="#c9ad5e" stroke="#7a5a12" stroke-width="3"/><circle cx="104" cy="132" r="8" fill="#333"/>';
    s += '<path d="M180 188 L160 260 M210 190 L214 266 M232 184 L262 256" stroke="#7a5a12" stroke-width="4" stroke-linecap="round"/>';
    var tr = '';
    [[200, 150], [300, 140], [350, 140], [400, 140], [450, 150]].forEach(function (p, j) {
      tr += '<circle cx="' + p[0] + '" cy="' + (p[1] + 40) + '" r="5" fill="#fff" stroke="#333" stroke-width="2"/>';
      tr += '<path d="M' + p[0] + ' ' + (p[1] + 36) + ' C' + p[0] + ' ' + (p[1] + 10) + ' ' + (p[0] - 18) + ' ' + p[1] + ' ' + (p[0] - 26) + ' ' + (p[1] - 18) + ' M' + p[0] + ' ' + (p[1] + 20) + ' L' + (p[0] + 20) + ' ' + (p[1] - 10) + '" stroke="#5b7a95" stroke-width="2.5" fill="none"/>';
    });
    s += '<g class="it">' + tr + '</g>' + T(330, 236, 'openingen naar buiten', 'middle', 'k') + T(430, 96, 'tracheeën', 'middle', 'k vet') + '<g class="iw"></g>';
  } else if (soort === 'vogel') {
    s = svgOpen('0 0 560 320', 'Schema van de ademhaling van een vogel. Naast de longen heeft een vogel luchtzakken voor en achter de longen. Bij het inademen gaat verse lucht naar de achterste luchtzakken en gebruikte lucht uit de longen naar de voorste luchtzakken. Bij het uitademen gaat de verse lucht uit de achterste luchtzakken door de longen, en de lucht uit de voorste luchtzakken naar buiten. Zo stroomt er bij inademen én uitademen verse lucht door de longen.');
    s += '<rect x="30" y="140" width="110" height="26" rx="8" fill="#f6efe2" stroke="#8a7a63" stroke-width="2"/>' + T(85, 130, 'luchtpijp', 'middle', 'k');
    s += '<g class="vz"><ellipse cx="220" cy="210" rx="56" ry="40" fill="#dce9f5" stroke="#5b7a95" stroke-width="2"/><ellipse cx="460" cy="210" rx="70" ry="48" fill="#dce9f5" stroke="#5b7a95" stroke-width="2"/></g>';
    s += T(220, 274, 'voorste luchtzakken', 'middle', 'k') + T(460, 280, 'achterste luchtzakken', 'middle', 'k');
    s += '<rect x="270" y="110" width="130" height="56" rx="20" fill="#f7a8b2" stroke="#b5485a" stroke-width="2"/>' + T(335, 143, 'long', 'middle', 'vet');
    s += '<g class="vp"></g><text class="vt vet" x="280" y="40" text-anchor="middle"></text>';
  } else if (soort === 'kikker') {
    s = svgOpen('0 0 560 320', 'Links een kikkervisje in het water. Het ademt met uitwendige kieuwen en door de huid. Rechts een volwassen kikker. Die ademt met longen en door de huid.');
    s += '<rect x="0" y="0" width="270" height="320" fill="#e3f0f7"/>';
    s += '<ellipse cx="120" cy="160" rx="44" ry="32" fill="#4a5a3a"/><path d="M160 160 C200 130 230 190 260 150" stroke="#4a5a3a" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="100" cy="150" r="5" fill="#fff"/>';
    s += '<g stroke="#c0262d" stroke-width="4" stroke-linecap="round" fill="none"><path d="M128 132 l-8 -22 M128 132 l4 -24 M128 132 l14 -18"/><path d="M128 188 l-8 22 M128 188 l4 24 M128 188 l14 18"/></g>';
    s += T(135, 260, 'kikkervisje', 'middle', 'vet') + T(135, 282, 'uitwendige kieuwen + huid', 'middle', 'k');
    s += '<ellipse cx="420" cy="170" rx="80" ry="54" fill="#6a9a3a" stroke="#3a5a1a" stroke-width="3"/><circle cx="370" cy="122" r="16" fill="#6a9a3a" stroke="#3a5a1a" stroke-width="3"/><circle cx="370" cy="120" r="6" fill="#222"/>';
    s += '<path d="M352 210 L330 250 L300 254 M488 200 L520 250 L548 248" stroke="#3a5a1a" stroke-width="8" fill="none" stroke-linecap="round"/>';
    s += '<ellipse cx="405" cy="162" rx="22" ry="14" fill="#f7a8b2" stroke="#b5485a"/><ellipse cx="440" cy="162" rx="22" ry="14" fill="#f7a8b2" stroke="#b5485a"/>' + T(422, 140, 'longen', 'middle', 'k');
    s += T(420, 260, 'volwassen kikker', 'middle', 'vet') + T(420, 282, 'longen + huid', 'middle', 'k');
    s += '<g class="kh"></g>';
  } else {
    s = svgOpen('0 0 560 320', 'Een regenworm in de vochtige grond. De regenworm heeft geen longen, kieuwen of tracheeën. Zuurstof gaat door de dunne, vochtige huid het bloed in.');
    s += '<rect x="0" y="0" width="560" height="320" fill="#d8c3a0"/>';
    s += '<path d="M60 170 C140 120 220 220 300 170 C380 120 440 200 500 170" stroke="#c97b7b" stroke-width="30" fill="none" stroke-linecap="round"/>';
    for (i = 0; i < 16; i++) s += '<circle cx="' + (80 + i * 27) + '" cy="' + (170 + Math.sin(i * .9) * 28).toFixed(1) + '" r="1.5" fill="#8a4a4a"/>';
    s += '<g class="rw"></g>' + T(280, 280, 'zuurstof gaat door de vochtige huid naar binnen', 'middle', 'k vet');
  }
  s += '<g class="dw-leg">' + (soort === 'regenworm' || soort === 'kikker' ? '' : '') + '</g>';
  return {svg: s + '</svg>', start: function (root) {
    if (soort === 'vis') {
      var vw = q(root, '.vw'), vk = q(root, '.vk');
      return speler(root, function (t) {
        var f = (t * 0.5) % 1, open = Math.max(0, Math.sin(f * Math.PI * 2));
        vk.setAttribute('d', 'M170 92 C' + (190 + open * 14) + ' 120 ' + (192 + open * 14) + ' 180 ' + (170 + open * 6) + ' 208');
        var h = '';
        for (var k = 0; k < 6; k++) {
          var g = (t * 0.35 + k / 6) % 1, pts = [[20, 150], [66, 150], [130, 150], [168, 160], [210, 190], [250, 214]], p = opLijn(pts, g);
          h += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="5" fill="#2a7fbf" opacity=".8"/>';
        }
        vw.innerHTML = h + pijl(18, 136, 56, 136, '#2a7fbf', 3) + pijl(212, 214, 256, 236, '#2a7fbf', 3) + T(14, 126, 'water in', 'start', 'k') + T(260, 254, 'water uit', 'start', 'k');
      }, {stil: 1}).stop;
    }
    if (soort === 'insect') {
      var ia = q(root, '.ia'), iw = q(root, '.iw');
      return speler(root, function (t) {
        var p = Math.sin(t * 3) * 6;
        ia.setAttribute('transform', 'translate(0 ' + (p * .6).toFixed(1) + ') rotate(' + (p * .4).toFixed(2) + ' 250 160)');
        iw.innerHTML = T(370, 280, p > 0 ? 'achterlijf omlaag: lucht erin' : 'achterlijf omhoog: lucht eruit', 'middle', 'k zacht');
      }, {stil: 1}).stop;
    }
    if (soort === 'vogel') {
      var vp = q(root, '.vp'), vt = q(root, '.vt');
      var IN1 = [[30, 153], [140, 153], [250, 153], [400, 153], [440, 180]], IN2 = [[300, 140], [250, 180], [230, 196]];
      var UIT1 = [[440, 190], [420, 160], [380, 140], [300, 140]], UIT2 = [[220, 200], [160, 158], [30, 153]];
      return speler(root, function (t) {
        var x = (t * 0.25) % 1, inad = x < .5, f = (x % .5) * 2, h = '';
        vt.textContent = inad ? 'Inademen: verse lucht naar achteren, gebruikte lucht naar voren' : 'Uitademen: verse lucht door de long, gebruikte lucht naar buiten';
        for (var k = 0; k < 5; k++) {
          var g = (f + k * .2) % 1;
          var a = opLijn(inad ? IN1 : UIT1, g), b = opLijn(inad ? IN2 : UIT2, g);
          h += '<circle cx="' + a[0].toFixed(1) + '" cy="' + a[1].toFixed(1) + '" r="6" fill="' + O + '"/><circle cx="' + b[0].toFixed(1) + '" cy="' + b[1].toFixed(1) + '" r="6" fill="' + C + '"/>';
        }
        vp.innerHTML = h;
        var zz = q(root, '.vz'); zz.setAttribute('transform', 'translate(340 200) scale(' + (1 + (inad ? f : 1 - f) * .08).toFixed(3) + ') translate(-340 -200)');
      }, {stil: 1}).stop;
    }
    if (soort === 'kikker') {
      var kh = q(root, '.kh');
      return speler(root, function (t) {
        var h = '';
        for (var k = 0; k < 6; k++) {
          var g = (t * 0.3 + k / 6) % 1, a = k / 6 * Math.PI * 2, r = lerp(110, 60, g);
          h += '<g transform="translate(' + (420 + Math.cos(a) * r * 1.3).toFixed(1) + ' ' + (170 + Math.sin(a) * r * .9).toFixed(1) + ')" opacity="' + (1 - g).toFixed(2) + '">' + o2(4) + '</g>';
          h += '<g transform="translate(' + (128 + Math.cos(a) * lerp(80, 30, g)).toFixed(1) + ' ' + (160 + Math.sin(a) * lerp(80, 30, g)).toFixed(1) + ')" opacity="' + (1 - g).toFixed(2) + '">' + o2(4) + '</g>';
        }
        kh.innerHTML = h;
      }, {stil: 1}).stop;
    }
    var rw = q(root, '.rw');
    return speler(root, function (t) {
      var h = '';
      for (var k = 0; k < 10; k++) {
        var g = (t * 0.3 + k / 10) % 1, x = 80 + k * 42, y0 = 170 + Math.sin((x - 80) / 27 * .9) * 28;
        h += '<g transform="translate(' + x + ' ' + lerp(y0 - 70, y0 - 8, g).toFixed(1) + ')" opacity="' + (1 - g * .8).toFixed(2) + '">' + o2(4) + '</g>';
      }
      rw.innerHTML = h;
    }, {stil: 1}).stop;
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
