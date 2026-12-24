/* Bloedsomlooplab – eigen SVG-tekeningen, aangeleverd hartbeeld en een kleine afspeler voor animaties.
   Elke figuur: TK.fig.naam(opties) → {svg:'HTML/SVG', start:function(root){… return stopFunctie}} */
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

/* hartfilmpje: hoogte van de lijn op moment f (0 tot 1) van één hartslag; 0 = de rustlijn, 1 = de hoogste piek.
   Eerst een kleine bult (de boezems trekken samen), dan de hoge piek (de kamers beginnen samen te trekken),
   daarna een brede bult (de kamers ontspannen weer). Past bij de drie fasen: A 0–0,15 · B 0,15–0,5 · C 0,5–1. */
function ecg(f) {
  f = ((f % 1) + 1) % 1;
  function bult(m, b, h) { var x = (f - m) / b; return Math.abs(x) < 1 ? h * Math.pow(Math.cos(x * Math.PI / 2), 2) : 0; }
  var y = bult(0.07, 0.05, 0.16) + bult(0.40, 0.08, 0.26);
  if (f > 0.145 && f < 0.16) y -= (f - 0.145) / 0.015 * 0.12;
  else if (f >= 0.16 && f < 0.175) y += -0.12 + (f - 0.16) / 0.015 * 1.12;
  else if (f >= 0.175 && f < 0.19) y += 1 - (f - 0.175) / 0.015 * 1.25;
  else if (f >= 0.19 && f < 0.205) y += -0.25 + (f - 0.19) / 0.015 * 0.25;
  return y;
}

var F = {};

/* ================= HART (doorsnede): de namen van de delen ================= */
var HART_DELEN = {
  'rechterboezem': {naam: 'rechterboezem', o2: 'arm'}, 'rechterkamer': {naam: 'rechterkamer', o2: 'arm'},
  'linkerboezem': {naam: 'linkerboezem', o2: 'rijk'}, 'linkerkamer': {naam: 'linkerkamer', o2: 'rijk'},
  'bovenste-holle-ader': {naam: 'bovenste holle ader', o2: 'arm'}, 'onderste-holle-ader': {naam: 'onderste holle ader', o2: 'arm'},
  'longslagader': {naam: 'longslagader', o2: 'arm'}, 'aorta': {naam: 'aorta', o2: 'rijk'}, 'longader': {naam: 'longaders', o2: 'rijk'},
  'hartklep': {naam: 'hartkleppen'}, 'halvemaanklep': {naam: 'halvemaanvormige kleppen'}, 'wand': {naam: 'dikke wand van de linkerkamer'}
};
/* de tekening zelf (F.hart) staat in bloedsomloop-hart.js */
F.HART_DELEN = HART_DELEN;

/* ================= HART van buiten: kransslagaders ================= */
F.krans = function (opt) {
  opt = opt || {};
  /* Bronpixels 1330 × 1182. Alleen deze uitsnede is schematisch; het
     aangeleverde beeld blijft ongewijzigd. Geen relatie met hart V3. */
  var beschrijving = 'Hart van buiten. Bovenste holle ader: blauw, linksboven in beeld. Aorta: rode boog bovenaan. Longslagader: blauw, bovenaan naar rechts. Kransslagaders: rode vaten links en rechts op de hartspier. Kransader: blauw vat rechts van het midden onderaan.';
  var snede =
      '<path d="M-34-9 Q0-12 32-9 L32 9 Q0 12-34 9Z" fill="#a62328" stroke="#65171b" stroke-width="2"/>' +
      '<path d="M-34-6 Q0-8 32-6 L32 6 Q0 8-34 6Z" fill="#f9ddd4"/>' +
      '<path d="M-28-6 Q-14-6-6-2 Q3 1 13-3 Q22-6 28-6 L28-7 L-28-7Z" fill="#e7bc62" stroke="#825417" stroke-width="1"/>' +
      '<path d="M-28 6 Q-15 6-6 3 Q3 1 13 4 Q22 6 28 6 L28 7 L-28 7Z" fill="#e7bc62" stroke="#825417" stroke-width="1"/>';
  var s = '<figure class="krans-beeld"><div class="krans-plaat">' +
    '<img src="hart-buitenaanzicht.webp" width="1330" height="1182" alt="' + beschrijving + '">' +
    '<svg class="krans-overlay" viewBox="0 0 1330 1182" aria-hidden="true" focusable="false">' +
    /* Middenlijn van de rode kransslagader rechts in beeld: (884,561)–(942,595).
       De vaatwand blijft breed; twee plaques vernauwen de binnenruimte.
       De oorspronkelijke witte aanwijslijn naar (949,599) blijft vrij. */
    '<g class="krans-snede" transform="translate(914 577) rotate(29)">' + snede +
    '</g></svg></div>' +
    '<figcaption><p class="krans-status" role="status"></p>' +
    '<div class="krans-detail"><p>Dezelfde plek vergroot: geel = afzettingen, licht = resterende binnenruimte. Schematische uitsnede van de vaatwand.</p>' +
      '<svg viewBox="865 535 110 85" role="img" aria-label="Vergrote kransslagader met twee afzettingen die de binnenruimte vernauwen.">' +
      '<image href="hart-buitenaanzicht.webp" width="1330" height="1182"/>' +
      '<g transform="translate(914 577) rotate(29)">' + snede + '</g></svg></div>' +
    '<p class="ol-muted">Buitenaanzicht. Links en rechts betekenen hier: links en rechts in beeld.</p>' +
    '<a href="hart-buitenaanzicht.webp" target="_blank" rel="noopener">Bekijk de basisafbeelding groter (nieuw tabblad)</a>' +
    '<details><summary>De zes aanduidingen in tekst</summary><dl>' +
      '<dt>Bovenste holle ader</dt><dd>Het grote blauwe vat linksboven voert bloed uit het bovenlichaam naar het hart.</dd>' +
      '<dt>Aorta</dt><dd>De rode boog bovenaan voert bloed vanuit de linkerkamer naar het lichaam.</dd>' +
      '<dt>Longslagader</dt><dd>Het grote blauwe vat naar rechts voert bloed naar de longen.</dd>' +
      '<dt>Kransslagader links in beeld</dt><dd>Het rode vat langs de linker buitenrand brengt zuurstof en voedingsstoffen naar de hartspier.</dd>' +
      '<dt>Kransslagader rechts in beeld</dt><dd>Het rode vat rechtsboven op de hartspier. Hier verschijnt de schematische vernauwing.</dd>' +
      '<dt>Kransader</dt><dd>Het blauwe vat rechts van het midden, onderaan, voert bloed uit de hartspier af.</dd>' +
    '</dl></details></figcaption></figure>';
  return {svg: s, start: function (root) {
    var beeld = q(root, '.krans-beeld'), status = q(root, '.krans-status');
    root._zetVerkalk = function (aan) {
      beeld.classList.toggle('is-vernauwd', !!aan);
      status.textContent = aan ? 'Schematische uitsnede: afzettingen vernauwen de binnenruimte van de kransslagader rechts in beeld. Er kan minder bloed door.' : 'Kransvaten zonder getoonde vernauwing.';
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
  var s = svgOpen('0 0 600 290', 'Drie bestanddelen naast elkaar. Rode bloedcel: een plat, rond schijfje met in het midden aan beide kanten een kuiltje; geen kern, vervoert zuurstof. Witte bloedcel: groter, met een kern, bestrijdt ziekteverwekkers. Bloedplaatje: klein stukje zonder kern, helpt bij de bloedstolling.');
  s += '<defs><radialGradient id="cl-top" cx=".42" cy=".3" r=".75"><stop offset="0" stop-color="#e8554c"/><stop offset=".7" stop-color="#c9302c"/><stop offset="1" stop-color="#a92420"/></radialGradient>' +
    '<radialGradient id="cl-kuil" cx=".5" cy=".62" r=".6"><stop offset="0" stop-color="#8e1c1a"/><stop offset=".75" stop-color="#b52a26"/><stop offset="1" stop-color="#c9302c" stop-opacity="0"/></radialGradient></defs>';
  s += rbc(100, 66, 40) + T(100, 126, 'van boven', 'middle', 'k zacht');
  // schuin van opzij: een schijfje met dikte, een dikke rand en een kuiltje in het midden
  s += '<g transform="translate(100 176)"><path d="M-54 0 V12 C-54 30 -30 40 0 40 C30 40 54 30 54 12 V0 Z" fill="#8a1b19"/><ellipse rx="54" ry="24" fill="url(#cl-top)" stroke="#8a1b19" stroke-width="1.5"/>' +
    '<ellipse cy="2" rx="27" ry="10" fill="url(#cl-kuil)"/><path d="M-42 -8 C-30 -18 -8 -21 12 -20" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" opacity=".35"/></g>' + T(100, 234, 'schuin van opzij', 'middle', 'k zacht');
  s += T(100, 258, 'rode bloedcel', 'middle', 'vet') + T(100, 278, 'geen kern · zuurstof', 'middle', 'k');
  s += wbc(300, 120, 58) + T(300, 258, 'witte bloedcel', 'middle', 'vet') + T(300, 278, 'met kern · afweer', 'middle', 'k');
  s += plaatje(480, 110).replace('rx="4" ry="2.6"', 'rx="14" ry="9"') + plaatje(510, 130).replace('rx="4" ry="2.6"', 'rx="10" ry="7"') + T(495, 258, 'bloedplaatje', 'middle', 'vet') + T(495, 278, 'geen kern · stolling', 'middle', 'k');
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
  s += '<g class="hrbc"></g><g class="o2s"></g>';
  s += pijl(30, 280, 130, 280, 'var(--ol-ink)') + T(140, 285, 'stroomrichting', 'start', 'k');
  s += '<text class="hm-t k vet" x="590" y="285" text-anchor="end"></text></svg>';
  return {svg: s, start: function (root) {
    var c = q(root, '.hrbc'), o = q(root, '.o2s'), tt = q(root, '.hm-t');
    return speler(root, function (t) {
      // Vier zuurstofmoleculen: elk stapt in bij het longblaasje, reist mee met de rode bloedcel en stapt uit bij een lichaamscel.
      var x = ((t * 70) % 700) - 50, k, oh = '', vast = 0;
      for (k = 0; k < 4; k++) {
        var XL = 95 + k * 28, XR = 403 + k * 52, dx = -12 + (k % 2) * 24, dy = 175 + Math.floor(k / 2) * 20;
        var inn = klem((x - XL + 45) / 45), uit = klem((x - XR) / 45);
        if (uit > 0) oh += '<circle cx="' + lerp(x + dx, XR, uit).toFixed(1) + '" cy="' + lerp(dy, 66, uit).toFixed(1) + '" r="5" fill="#2a8fd6" stroke="#fff"/>';
        else oh += '<circle cx="' + lerp(XL, x + dx, inn).toFixed(1) + '" cy="' + lerp(92, dy, inn).toFixed(1) + '" r="5" fill="#2a8fd6" stroke="#fff"/>';
        if (inn >= 1 && uit <= 0) vast++;
      }
      // in het longblaasje blijft zuurstof genoeg
      for (k = 0; k < 6; k++) oh += '<circle cx="' + (46 + k * 30) + '" cy="' + (38 + Math.sin(t * 1.2 + k * 2) * 6).toFixed(1) + '" r="5" fill="#2a8fd6"/>';
      c.innerHTML = rbc(x, 185, 26, vast > 1 ? '#d42e2a' : '#8e1f2a');
      o.innerHTML = oh;
      tt.textContent = x > 400 ? 'zuurstof gaat naar de cellen' : vast < 2 ? 'zuurstofarm: donkerrood' : vast > 1 ? 'zuurstof vast aan hemoglobine: helderrood' : 'zuurstof gaat naar de cellen';
    }, {stil: 4}).stop;
  }};
};

/* ================= GASWISSELING (H9) ================= */
F.gaswisseling = function () {
  var s = svgOpen('0 0 600 320', 'Gaswisseling. Links een longblaasje met daaromheen een haarvat: zuurstof gaat van het longblaasje naar het bloed, koolstofdioxide van het bloed naar het longblaasje. Rechts een haarvat in een spier: zuurstof gaat van het bloed naar de lichaamscellen, koolstofdioxide van de cellen naar het bloed.');
  s += '<circle cx="150" cy="150" r="90" fill="#e8f2fb" stroke="#7aa3c8" stroke-width="3"/>' + T(150, 150, 'longblaasje', 'middle', 'k vet');
  s += '<path d="M40 270 C40 160 60 60 150 50 C240 60 260 160 260 270" stroke="url(#gw-g)" stroke-width="18" fill="none"/>';
  s += '<defs><linearGradient id="gw-g" x1="0" x2="1"><stop offset=".1" stop-color="var(--arm)"/><stop offset=".9" stop-color="var(--rijk)"/></linearGradient></defs>';
  s += T(60, 26, 'zuurstof → bloed', 'start', 'k') + T(170, 200, 'koolstofdioxide', 'middle', 'k') + T(170, 216, '→ longblaasje', 'middle', 'k');
  for (var i = 0; i < 4; i++) s += '<rect x="' + (350 + (i % 2) * 110) + '" y="' + (40 + Math.floor(i / 2) * 140) + '" width="100" height="100" rx="10" fill="#f6e6d6" stroke="#b08a6a" stroke-width="2"/>';
  s += '<rect x="443" y="20" width="14" height="280" fill="url(#gw-g2)"/><defs><linearGradient id="gw-g2" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="var(--rijk)"/><stop offset="1" stop-color="var(--arm)"/></linearGradient></defs>';
  s += T(470, 156, 'haarvat in', 'start', 'k') + T(470, 172, 'een spier', 'start', 'k') + '<g class="gw"></g>';
  s += T(300, 312, 'blauw = zuurstof · grijs = koolstofdioxide', 'middle', 'k zacht') + '</svg>';
  // Punt op het haarvat om het longblaasje heen, f van 0 (aankomst) tot 1 (vertrek).
  function boog(f) {
    var P = f < .5 ? [[40, 270], [40, 160], [60, 60], [150, 50]] : [[150, 50], [240, 60], [260, 160], [260, 270]], u = f < .5 ? f * 2 : f * 2 - 1, v = 1 - u;
    return [0, 1].map(function (i) { return v * v * v * P[0][i] + 3 * v * v * u * P[1][i] + 3 * v * u * u * P[2][i] + u * u * u * P[3][i]; });
  }
  function gas(x, y, kl, op) { return '<circle cx="' + x.toFixed(1) + '" cy="' + y.toFixed(1) + '" r="5" fill="' + kl + '" stroke="#fff" opacity="' + op.toFixed(2) + '"/>'; }
  return {svg: s, start: function (root) {
    var g = q(root, '.gw');
    return speler(root, function (t) {
      var h = '', k, f, p, u;
      for (k = 0; k < 7; k++) { f = (t * .09 + k / 7) % 1; p = boog(f); h += rbc(p[0].toFixed(1), p[1].toFixed(1), 8, f < .5 ? '#8e1f2a' : '#d42e2a'); f = (t * .12 + k / 7) % 1; h += rbc(450, (20 + f * 280).toFixed(1), 6.5, f < .5 ? '#d42e2a' : '#8e1f2a'); }
      for (k = 0; k < 8; k++) {
        u = (t * .3 + k / 8) % 1; var op = Math.min(1, u * 5, (1 - u) * 5), a = boog(.3 + (k % 4) * .1), uit = k % 2;
        // long: zuurstof naar het bloed, koolstofdioxide naar het longblaasje
        h += uit ? gas(lerp(a[0], 150 + (k - 4) * 9, u), lerp(a[1], 118, u), '#666', op) : gas(lerp(150 + (k - 3) * 9, a[0], u), lerp(118, a[1], u), '#2a8fd6', op);
        // spier: zuurstof naar de cellen, koolstofdioxide naar het bloed
        var kant = k % 4 < 2 ? -1 : 1, y = k < 4 ? 90 : 230, cx = 450 + kant * 52, dy = uit ? 22 : -14;
        h += uit ? gas(lerp(cx, 450, u), y + dy, '#666', op) : gas(lerp(450, cx, u), y + dy, '#2a8fd6', op);
      }
      g.innerHTML = h;
    }, {stil: 2}).stop;
  }};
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
  s += '<path d="M600 330 H330 C298 330 285 318 285 302" stroke="#a7c46a" stroke-width="30" fill="none" stroke-linecap="round"/><path d="M600 330 H330 C298 330 285 318 285 302" stroke="#e9f2d6" stroke-width="22" fill="none" stroke-linecap="round"/>';
  s += T(470, 375, 'lymfevat', 'middle', 'k vet');
  s += '<g class="tr-deeltjes"></g>';
  s += '<g class="tr-nr"></g>';
  s += '<style>.tr-nr circle{fill:#fff;stroke:var(--ol-ink);stroke-width:2}.tr-nr text{font-weight:700;font-size:14px}</style></svg>';
  var NR = [[60, 80], [165, 140], [250, 165], [150, 235], [435, 140], [560, 80], [285, 306], [540, 330]];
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
        else if (stap === 6) { x2 = 285; y2 = lerp(150, 306, f2); }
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
  var s = svgOpen('0 0 560 400', 'De lever met haar bloedvaten, van voren gezien. De lever heeft een grote rechterkwab en een kleinere linkerkwab. De leverslagader brengt zuurstofrijk bloed. De poortader brengt bloed met voedingsstoffen uit maag en darmen. De leveraders voeren bloed af naar de onderste holle ader, die achter de lever langs loopt. Onder de lever zit de galblaas.');
  s += '<defs><radialGradient id="lv-g" cx=".36" cy=".3" r=".8"><stop offset="0" stop-color="#b6583e"/><stop offset=".6" stop-color="#8f3d2a"/><stop offset="1" stop-color="#6e2b1c"/></radialGradient>' +
    '<radialGradient id="lv-gal" cx=".4" cy=".35" r=".7"><stop offset="0" stop-color="#8fb85a"/><stop offset="1" stop-color="#4f7a2c"/></radialGradient>' +
    '<clipPath id="lv-clip"><path d="M40 150 C44 84 120 52 220 52 C300 52 356 62 420 84 C478 104 520 128 516 152 C512 176 470 196 420 214 C380 228 350 236 316 246 C290 262 250 292 196 296 C120 300 52 250 40 150 Z"/></clipPath></defs>';
  // onderste holle ader: loopt achter de lever langs
  s += '<path d="M318 14 V384" stroke="' + ARM + '" stroke-width="30" fill="none"/>';
  // lever: rechterkwab (links in beeld) en linkerkwab
  s += '<path d="M40 150 C44 84 120 52 220 52 C300 52 356 62 420 84 C478 104 520 128 516 152 C512 176 470 196 420 214 C380 228 350 236 316 246 C290 262 250 292 196 296 C120 300 52 250 40 150 Z" fill="url(#lv-g)" stroke="#4a1c10" stroke-width="3" stroke-linejoin="round"/>';
  // grens tussen de kwabben en wat glans
  s += '<path d="M330 60 C322 120 320 180 316 246" fill="none" stroke="#4a1c10" stroke-width="2.5" opacity=".7"/><path d="M90 96 C130 72 190 66 240 70" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".18"/>';
  // de holle ader schemert door de lever heen; de leveraders komen erin uit
  s += '<g clip-path="url(#lv-clip)"><path d="M318 14 V384" stroke="' + ARM + '" stroke-width="30" opacity=".38"/>' +
    '<path d="M318 96 C280 104 230 116 176 150 M318 110 C290 130 262 160 240 200 M318 100 C356 108 398 124 440 150" fill="none" stroke="' + ARM + '" stroke-width="9" stroke-linecap="round" opacity=".85"/></g>';
  // galblaas
  s += '<path d="M214 268 C196 276 188 300 200 316 C212 330 234 326 240 306 C244 292 236 274 228 264 Z" fill="url(#lv-gal)" stroke="#2f4f1a" stroke-width="2.5" stroke-linejoin="round"/>';
  // poortader en leverslagader komen onderaan de lever binnen
  s += '<path d="M276 386 C276 340 272 300 262 250 M262 268 C250 240 226 216 196 200 M264 262 C276 236 296 218 318 206" fill="none" stroke="#5d4f9c" stroke-width="15" stroke-linecap="round"/>' +
    '<path d="M246 386 C246 340 246 300 240 262" fill="none" stroke="' + RIJK + '" stroke-width="8" stroke-linecap="round"/>';
  s += '<text x="150" y="232" text-anchor="middle" class="vet" style="fill:#fff">lever</text><text x="150" y="250" text-anchor="middle" class="k" style="fill:#fff">rechterkwab</text><text x="420" y="160" text-anchor="middle" class="k" style="fill:#fff">linkerkwab</text>';
  s += T(340, 26, 'onderste holle ader', 'start', 'k vet') + T(470, 60, 'leveraders', 'start', 'k vet') + wijs(468, 64, 400, 126);
  s += T(380, 300, 'poortader', 'start', 'k vet') + T(380, 316, 'voedingsstoffen', 'start', 'k') + T(380, 332, 'uit de darmen', 'start', 'k') + wijs(376, 304, 284, 330);
  s += T(16, 348, 'leverslagader', 'start', 'k vet') + T(16, 364, 'zuurstofrijk bloed', 'start', 'k') + wijs(132, 352, 240, 356);
  s += T(96, 318, 'galblaas', 'start', 'k vet') + wijs(160, 314, 204, 304);
  return {svg: s + '</svg>'};
};

/* ================= NIEREN ================= */
F.nieren = function () {
  var s = svgOpen('0 0 560 450', 'De nieren en de urinewegen, van voren gezien. Twee boonvormige nieren liggen links en rechts van de wervelkolom, aan de kant van je rug. Elke nier krijgt bloed via de nierslagader uit de aorta en geeft schoon bloed af via de nierader aan de holle ader. In het nierbekken komt de urine samen. De urine gaat via de urineleiders naar de blaas en via de plasbuis naar buiten.');
  s += '<defs><radialGradient id="nr-g" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#b8503f"/><stop offset=".65" stop-color="#8f2e2e"/><stop offset="1" stop-color="#6a1f22"/></radialGradient>' +
    '<radialGradient id="nr-bl" cx=".4" cy=".3" r=".8"><stop offset="0" stop-color="#fbf1bd"/><stop offset="1" stop-color="#e3cf78"/></radialGradient></defs>';
  /* een nier; m = 1: de holle kant wijst naar rechts, m = -1: naar links. (x, y) = midden */
  function nier(x, y, m) {
    function X(d) { return (x + d * m).toFixed(1); }
    return '<path d="M' + X(-8) + ' ' + (y - 84) + ' C' + X(-62) + ' ' + (y - 86) + ' ' + X(-70) + ' ' + (y - 20) + ' ' + X(-62) + ' ' + (y + 26) + ' C' + X(-54) + ' ' + (y + 76) + ' ' + X(-16) + ' ' + (y + 92) + ' ' + X(14) + ' ' + (y + 82) +
      ' C' + X(42) + ' ' + (y + 72) + ' ' + X(44) + ' ' + (y + 40) + ' ' + X(30) + ' ' + (y + 22) + ' C' + X(22) + ' ' + (y + 10) + ' ' + X(22) + ' ' + (y - 10) + ' ' + X(32) + ' ' + (y - 24) + ' C' + X(48) + ' ' + (y - 48) + ' ' + X(34) + ' ' + (y - 82) + ' ' + X(-8) + ' ' + (y - 84) + ' Z" fill="url(#nr-g)" stroke="#4a1010" stroke-width="3" stroke-linejoin="round"/>' +
      // nierbekken: hier komt de urine samen
      '<path d="M' + X(30) + ' ' + (y - 16) + ' C' + X(8) + ' ' + (y - 26) + ' ' + X(-6) + ' ' + (y - 18) + ' ' + X(-10) + ' ' + y + ' C' + X(-6) + ' ' + (y + 20) + ' ' + X(8) + ' ' + (y + 28) + ' ' + X(28) + ' ' + (y + 18) + ' C' + X(22) + ' ' + (y + 8) + ' ' + X(22) + ' ' + (y - 6) + ' ' + X(30) + ' ' + (y - 16) + ' Z" fill="#f0dc8c" stroke="#8a7a30" stroke-width="2" stroke-linejoin="round"/>' +
      '<path d="M' + X(-44) + ' ' + (y - 52) + ' C' + X(-54) + ' ' + (y - 30) + ' ' + X(-54) + ' ' + (y - 6) + ' ' + X(-50) + ' ' + (y + 14) + '" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" opacity=".2"/>';
  }
  var YN = 150, XL = 132, XR = 428;
  // urineleiders (achter de bloedvaten)
  s += '<path d="M' + (XL + 22) + ' ' + (YN + 14) + ' C' + (XL + 50) + ' ' + (YN + 60) + ' 232 300 258 348 M' + (XR - 22) + ' ' + (YN + 14) + ' C' + (XR - 50) + ' ' + (YN + 60) + ' 328 300 302 348" fill="none" stroke="#8a7a30" stroke-width="11" stroke-linecap="round"/>' +
    '<path d="M' + (XL + 22) + ' ' + (YN + 14) + ' C' + (XL + 50) + ' ' + (YN + 60) + ' 232 300 258 348 M' + (XR - 22) + ' ' + (YN + 14) + ' C' + (XR - 50) + ' ' + (YN + 60) + ' 328 300 302 348" fill="none" stroke="#f0dc8c" stroke-width="7" stroke-linecap="round"/>';
  // aorta met de twee nierslagaders; de rechter loopt achter de holle ader langs
  s += '<path d="M302 14 V286" stroke="' + RIJK + '" stroke-width="22" fill="none"/>' +
    '<path d="M302 164 C250 168 200 166 ' + (XL + 22) + ' ' + (YN + 6) + ' M302 164 C340 168 376 164 ' + (XR - 22) + ' ' + (YN + 6) + '" fill="none" stroke="' + RIJK + '" stroke-width="10" stroke-linecap="round"/>';
  // holle ader met de twee nieraders; de linker loopt vóór de aorta langs
  s += '<path d="M258 14 V286" stroke="' + ARM + '" stroke-width="24" fill="none"/>' +
    '<path d="M258 132 C220 130 190 134 ' + (XL + 22) + ' ' + (YN - 8) + ' M258 132 C320 126 380 132 ' + (XR - 22) + ' ' + (YN - 8) + '" fill="none" stroke="' + ARM + '" stroke-width="11" stroke-linecap="round"/>';
  s += nier(XL, YN, 1) + nier(XR, YN, -1);
  // blaas en plasbuis
  s += '<path d="M280 436 V404" stroke="#8a7a30" stroke-width="11" stroke-linecap="round"/><path d="M280 436 V404" stroke="#f0dc8c" stroke-width="7" stroke-linecap="round"/>' +
    '<path d="M280 330 C244 330 222 352 226 378 C230 400 254 412 280 412 C306 412 330 400 334 378 C338 352 316 330 280 330 Z" fill="url(#nr-bl)" stroke="#8a7a30" stroke-width="3"/>';
  s += T(XL - 30, 50, 'nier', 'middle', 'vet') + T(XR + 30, 50, 'nier', 'middle', 'vet') + T(280, 378, 'blaas', 'middle', 'k vet');
  s += T(244, 26, 'holle ader', 'end', 'k vet') + T(318, 26, 'aorta', 'start', 'k vet');
  s += T(16, 270, 'nierbekken', 'start', 'k') + wijs(60, 256, XL + 12, YN + 6);
  s += T(16, 330, 'urineleider', 'start', 'k') + wijs(92, 322, 214, 286);
  s += T(380, 436, 'plasbuis', 'start', 'k') + wijs(376, 432, 286, 424);
  s += T(470, 262, 'nierader', 'start', 'k') + wijs(488, 248, 372, 132) + T(430, 300, 'nierslagader', 'start', 'k') + wijs(456, 286, 366, 166);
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
  var ZY = 374, ZH = 56;   // onder de grafiek, op dezelfde tijdas: hoe ziek je bent (ZY = de nullijn)
  var s = svgOpen('0 0 ' + W + ' ' + (H + 126), (opt.alt || 'Grafiek van de hoeveelheid antistof in het bloed tegen de tijd.') + ' Onder de grafiek staat op dezelfde tijdas hoe ziek je bent. Wie nog niet beschermd is, wordt na een besmetting ongeveer twee weken ziek. Wie al beschermd is, merkt er bijna niets van.');
  s += '<path d="M' + X0 + ' 30 V' + Y0 + ' H' + (X0 + XW) + '" stroke="var(--ol-ink)" stroke-width="2" fill="none"/>';
  s += '<text x="18" y="140" transform="rotate(-90 18 140)" text-anchor="middle" class="k">hoeveelheid antistof</text>' + T(X0 + XW / 2, ZY + 42, 'tijd in dagen', 'middle', 'k');
  // strook met de ziekteverschijnselen
  s += '<rect x="' + X0 + '" y="' + (ZY - ZH - 8) + '" width="' + XW + '" height="' + (ZH + 8) + '" fill="#fff" stroke="var(--ol-line)" stroke-width="1.5"/>' +
    T(X0, ZY - ZH - 16, 'ziekteverschijnselen', 'start', 'k vet') + T(X0 - 8, ZY - ZH + 6, 'veel', 'end', 'k') + T(X0 - 8, ZY, 'geen', 'end', 'k') +
    '<path class="gr-ziek" fill="#b3261e" fill-opacity=".22" stroke="#b3261e" stroke-width="3" stroke-linejoin="round"/>';
  for (var d2 = 0; d2 <= dagen; d2 += 30) s += '<path d="M' + (X0 + d2 / dagen * XW) + ' ' + ZY + ' v6" stroke="var(--ol-ink)"/>' + T(X0 + d2 / dagen * XW, ZY + 20, d2, 'middle', 'k');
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
    var lijn = q(root, '.gr-lijn'), evg = q(root, '.gr-ev'), zk = q(root, '.gr-ziek');
    root._grafiek = function (ev, tot) {
      var d = '';
      for (var t = 0; t <= Math.min(dagen, tot); t += .5) d += (t ? 'L' : 'M') + (X0 + t / dagen * XW).toFixed(1) + ' ' + (Y0 - niveau(ev, t) * YH).toFixed(1) + ' ';
      lijn.setAttribute('d', d);
      var dz = 'M' + X0 + ' ' + ZY, eind = Math.min(dagen, tot);
      for (var tz = 0; tz <= eind; tz += .5) dz += ' L' + (X0 + tz / dagen * XW).toFixed(1) + ' ' + (ZY - ziek(ev, tz) * ZH).toFixed(1);
      zk.setAttribute('d', dz + ' L' + (X0 + eind / dagen * XW).toFixed(1) + ' ' + ZY + ' Z');
      evg.innerHTML = ev.map(function (e, i) {
        var x = X0 + e.t / dagen * XW;
        return '<path d="M' + x + ' ' + ZY + ' V40" stroke="' + (e.soort === 'ziek' ? '#b3261e' : '#1f6f8b') + '" stroke-dasharray="3 4"/>' + '<text x="' + x + '" y="' + (32 - (i % 2) * 14) + '" text-anchor="middle" class="k vet">' + (e.label || (e.soort === 'ziek' ? 'besmetting' : 'prik')) + '</text>';
      }).join('');
    };
    if (opt.ev) root._grafiek(opt.ev, dagen);
  }};
};

/* ================= EHBO ================= */
/* kaartje met een nummer linksboven; het plaatje komt in het vak van 96 x 84 daaronder */
function kaart(x, y, w, h, nr) {
  return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="14" fill="#fff" stroke="var(--ol-line)" stroke-width="2"/>' +
    (nr ? '<circle cx="' + (x + 20) + '" cy="' + (y + 20) + '" r="13" fill="var(--vak)"/><text x="' + (x + 20) + '" y="' + (y + 25) + '" text-anchor="middle" style="fill:#fff;font-weight:700;font-size:15px">' + nr + '</text>' : '');
}
var HUID = '#f3cdb4', HUIDLIJN = '#a8735c';
/* een vinger met een snijwondje, van links naar rechts; (x, y) = midden */
function vinger(x, y, wond) {
  return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-46 -15 H24 C36 -15 44 -8 44 0 C44 8 36 15 24 15 H-46 Z" fill="' + HUID + '" stroke="' + HUIDLIJN + '" stroke-width="2" stroke-linejoin="round"/>' +
    '<path d="M27 -12 C36 -11 40 -6 40 0 C40 6 36 11 27 12 C24 5 24 -5 27 -12 Z" fill="#fbe9df" stroke="' + HUIDLIJN + '" stroke-width="1.2"/>' +
    '<path d="M-22 -14 q3 5 0 9 M-20 14 q-3 -5 0 -9" fill="none" stroke="' + HUIDLIJN + '" stroke-width="1.2" stroke-linecap="round"/>' +
    (wond === false ? '' : '<path d="M-10 -7 L8 5" stroke="#b3261e" stroke-width="4" stroke-linecap="round"/><path d="M-10 -7 L8 5" stroke="#e86a5e" stroke-width="1.5" stroke-linecap="round"/>') + '</g>';
}
F.ehbo4 = function () {
  var s = svgOpen('0 0 600 214', 'De vier vaste stappen bij een noodsituatie. 1: zorg voor veiligheid, getekend als een gevarendriehoek. 2: beoordeel het slachtoffer, getekend als een oog en een oor. 3: bel 1-1-2 als het ernstig is, getekend als een telefoon met 112 in beeld. 4: verleen eerste hulp, getekend als een groen vlak met een wit kruis.');
  var stappen = [['veiligheid', 'eerst jezelf'], ['beoordelen', 'kijk, luister, voel, ruik'], ['bel 1-1-2', 'luidspreker aan'], ['eerste hulp', 'niet verplaatsen']];
  stappen.forEach(function (st, i) {
    var x = 12 + i * 147, cx = x + 66;
    s += kaart(x, 14, 132, 192, i + 1);
    if (i === 0) s += '<path d="M' + cx + ' 40 L' + (cx + 44) + ' 116 H' + (cx - 44) + ' Z" fill="#fff" stroke="#c0262d" stroke-width="9" stroke-linejoin="round"/><path d="M' + cx + ' 66 V94" stroke="#16233b" stroke-width="8" stroke-linecap="round"/><circle cx="' + cx + '" cy="106" r="4.6" fill="#16233b"/>';
    if (i === 1) s += '<path d="M' + (cx - 46) + ' 66 C' + (cx - 26) + ' 44 ' + (cx + 6) + ' 44 ' + (cx + 26) + ' 66 C' + (cx + 6) + ' 88 ' + (cx - 26) + ' 88 ' + (cx - 46) + ' 66 Z" fill="#fff" stroke="#16233b" stroke-width="3" stroke-linejoin="round"/><circle cx="' + (cx - 10) + '" cy="66" r="13" fill="#5b7fb5"/><circle cx="' + (cx - 10) + '" cy="66" r="6" fill="#16233b"/><circle cx="' + (cx - 14) + '" cy="62" r="2.5" fill="#fff"/>' +
      '<path d="M' + (cx + 18) + ' 112 C' + (cx + 8) + ' 96 ' + (cx + 20) + ' 82 ' + (cx + 34) + ' 86 C' + (cx + 48) + ' 90 ' + (cx + 48) + ' 106 ' + (cx + 38) + ' 114 C' + (cx + 34) + ' 118 ' + (cx + 34) + ' 124 ' + (cx + 28) + ' 126 C' + (cx + 22) + ' 127 ' + (cx + 19) + ' 122 ' + (cx + 18) + ' 112 Z" fill="' + HUID + '" stroke="' + HUIDLIJN + '" stroke-width="2.5" stroke-linejoin="round"/><path d="M' + (cx + 24) + ' 104 C' + (cx + 22) + ' 96 ' + (cx + 30) + ' 92 ' + (cx + 36) + ' 97 C' + (cx + 40) + ' 101 ' + (cx + 36) + ' 106 ' + (cx + 32) + ' 110" fill="none" stroke="' + HUIDLIJN + '" stroke-width="2" stroke-linecap="round"/>';
    if (i === 2) s += '<rect x="' + (cx - 26) + '" y="36" width="52" height="88" rx="9" fill="#16233b"/><rect x="' + (cx - 21) + '" y="46" width="42" height="62" rx="3" fill="#fff"/><text x="' + cx + '" y="84" text-anchor="middle" style="font-weight:700;font-size:20px;fill:#b3261e">112</text><circle cx="' + cx + '" cy="116" r="3.4" fill="#fff"/>' +
      '<path d="M' + (cx + 34) + ' 64 q8 12 0 24 M' + (cx + 42) + ' 56 q14 20 0 40" fill="none" stroke="var(--vak)" stroke-width="3.5" stroke-linecap="round"/>';
    if (i === 3) s += '<rect x="' + (cx - 40) + '" y="40" width="80" height="80" rx="12" fill="#17703f"/><path d="M' + cx + ' 54 V106 M' + (cx - 26) + ' 80 H' + (cx + 26) + '" stroke="#fff" stroke-width="16"/>';
    s += T(cx, 160, st[0], 'middle', 'vet') + T(cx, 182, st[1], 'middle', 'k');
    if (i < 3) s += pijl(x + 134, 110, x + 146, 110, 'var(--ol-ink)', 2);
  });
  return {svg: s + '</svg>'};
};
F.snijwond = function () {
  var s = svgOpen('0 0 600 250', 'Een kleine snijwond verzorgen in vijf stappen. 1: houd de vinger onder de kraan en spoel de wond schoon met water. 2: maak de huid rondom schoon met een ontsmettingsmiddel op een gaasje. 3: trek de wondranden naar elkaar toe met hechtstrips. 4: bedek de wond met steriel verband. 5: neem bij twijfel contact op met de huisarts.');
  var st = [['spoel met', 'water'], ['ontsmet de', 'huid rondom'], ['hechtstrips', ''], ['steriel', 'verband'], ['twijfel?', 'huisarts']];
  st.forEach(function (t, i) {
    var x = 8 + i * 118, cx = x + 56;
    s += kaart(x, 14, 112, 222, i + 1);
    if (i === 0) {
      // kraan met waterstraal
      s += '<path d="M' + (cx + 34) + ' 40 H' + (cx + 6) + ' C' + (cx - 6) + ' 40 ' + (cx - 10) + ' 48 ' + (cx - 10) + ' 60" fill="none" stroke="#8a94a6" stroke-width="11" stroke-linecap="round"/><path d="M' + (cx + 22) + ' 30 V40 M' + (cx + 12) + ' 30 H' + (cx + 32) + '" stroke="#5c6779" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M' + (cx - 14) + ' 62 H' + (cx - 6) + ' L' + (cx - 5) + ' 112 H' + (cx - 15) + ' Z" fill="#7cc0ee" opacity=".85"/><path d="M' + (cx - 24) + ' 124 q-3 6 0 9 M' + (cx + 6) + ' 126 q3 6 0 9 M' + (cx - 10) + ' 132 v8" stroke="#5aa0e0" stroke-width="3" fill="none" stroke-linecap="round"/>' + vinger(cx, 116);
    }
    if (i === 1) {
      // flesje en gaasje
      s += vinger(cx - 4, 116) + '<rect x="' + (cx + 14) + '" y="52" width="28" height="44" rx="5" fill="#8a5a2b"/><rect x="' + (cx + 21) + '" y="40" width="14" height="14" rx="2" fill="#fff" stroke="#8a94a6" stroke-width="1.5"/><rect x="' + (cx + 17) + '" y="64" width="22" height="20" fill="#fff"/><path d="M' + (cx + 28) + ' 68 v12 M' + (cx + 22) + ' 74 h12" stroke="#b3261e" stroke-width="3"/>' +
        '<rect x="' + (cx - 40) + '" y="82" width="26" height="22" rx="3" fill="#fff" stroke="#8a94a6" stroke-width="1.5" transform="rotate(-18 ' + (cx - 27) + ' 93)"/><path d="M' + (cx - 36) + ' 90 l18 -6 M' + (cx - 34) + ' 97 l18 -6" stroke="#c9cfdb" stroke-width="1.5"/>' +
        '<circle cx="' + (cx - 4) + '" cy="116" r="24" fill="none" stroke="#c48a2a" stroke-width="3" stroke-dasharray="5 4"/>';
    }
    if (i === 2) {
      s += vinger(cx, 96);
      for (var k = 0; k < 3; k++) s += '<rect x="' + (cx - 16 + k * 9) + '" y="80" width="6" height="32" rx="1.5" fill="#fff" stroke="#8a94a6" stroke-width="1.2" transform="rotate(34 ' + (cx - 1) + ' 95)"/>';
      s += pijl(cx - 34, 62, cx - 12, 82, 'var(--ol-ink)', 2) + pijl(cx + 30, 130, cx + 10, 110, 'var(--ol-ink)', 2);
    }
    if (i === 3) {
      s += vinger(cx, 96, false) + '<path d="M' + (cx - 26) + ' 80 H' + (cx + 10) + ' V112 H' + (cx - 26) + ' Z" fill="#fff" stroke="#8a94a6" stroke-width="1.8" stroke-linejoin="round"/>';
      for (var m = 0; m < 4; m++) s += '<path d="M' + (cx - 20 + m * 8) + ' 80 l-6 32" stroke="#c9cfdb" stroke-width="1.6"/>';
      s += '<path d="M' + (cx + 10) + ' 88 l12 -6 l2 10 Z" fill="#fff" stroke="#8a94a6" stroke-width="1.5" stroke-linejoin="round"/>';
    }
    if (i === 4) {
      // stethoscoop
      s += '<g transform="translate(4 18) scale(.92)" style="transform-origin:' + cx + 'px 80px">' + '<path d="M' + (cx - 24) + ' 40 V70 C' + (cx - 24) + ' 92 ' + (cx + 8) + ' 92 ' + (cx + 8) + ' 70 V40" fill="none" stroke="#16233b" stroke-width="5" stroke-linecap="round"/><circle cx="' + (cx - 24) + '" cy="38" r="5" fill="#16233b"/><circle cx="' + (cx + 8) + '" cy="38" r="5" fill="#16233b"/>' +
        '<path d="M' + (cx - 8) + ' 88 V104 C' + (cx - 8) + ' 126 ' + (cx + 28) + ' 126 ' + (cx + 28) + ' 104 V96" fill="none" stroke="#16233b" stroke-width="5" stroke-linecap="round"/><circle cx="' + (cx + 28) + '" cy="86" r="11" fill="#fff" stroke="#16233b" stroke-width="5"/><circle cx="' + (cx + 28) + '" cy="86" r="3.5" fill="var(--vak)"/></g>';
    }
    s += T(cx, t[1] ? 176 : 186, t[0], 'middle', 'k vet') + T(cx, 196, t[1], 'middle', 'k vet');
  });
  return {svg: s + '</svg>'};
};
F.bloedneus = function () {
  var s = svgOpen('0 0 560 360', 'Bij een bloedneus: ga zitten met je hoofd een beetje naar voren. Knijp je neus dicht met duim en wijsvinger, net onder het neusbeen, op het zachte deel. Doe dat ongeveer tien minuten. Houd je hoofd niet achterover.');
  // hoofd van opzij, een beetje voorover gebogen
  s += '<g transform="rotate(14 230 220)">' +
    '<path d="M170 330 C170 300 178 286 176 270 L250 262 C250 282 262 300 300 312 C330 322 340 345 340 380 H96 C96 340 120 322 170 330 Z" fill="#5b7fb5" stroke="#16233b" stroke-width="2.5" stroke-linejoin="round"/>' +                 // schouders
    '<path d="M176 286 C172 262 176 250 172 232 L246 236 C246 254 252 268 258 278 C236 296 198 298 176 286 Z" fill="' + HUID + '" stroke="' + HUIDLIJN + '" stroke-width="2.5" stroke-linejoin="round"/>' +                                                 // nek
    '<path d="M150 70 C212 44 290 62 304 122 C306 134 306 142 308 150 C314 162 328 180 334 192 C336 198 330 202 320 202 C320 206 321 210 320 214 C324 218 322 224 316 226 C320 232 318 238 312 242 C314 256 306 270 288 274 C262 280 238 276 226 262 C200 262 150 250 130 210 C108 168 112 100 150 70 Z" fill="' + HUID + '" stroke="' + HUIDLIJN + '" stroke-width="2.5" stroke-linejoin="round"/>' +   // gezicht
    '<path d="M150 70 C212 40 296 60 306 126 C286 112 268 108 246 112 C240 138 226 150 210 152 C214 176 206 196 194 206 C176 214 150 236 134 216 C106 168 110 98 150 70 Z" fill="#6b4630" stroke="#3f2819" stroke-width="2.5" stroke-linejoin="round"/>' +                 // haar
    '<path d="M196 160 C184 150 174 162 180 178 C184 190 194 196 202 190" fill="' + HUID + '" stroke="' + HUIDLIJN + '" stroke-width="2.5" stroke-linecap="round"/><path d="M190 168 q-4 8 4 14" fill="none" stroke="' + HUIDLIJN + '" stroke-width="1.6" stroke-linecap="round"/>' +   // oor
    '<path d="M262 146 q12 -8 26 -2" fill="none" stroke="#3f2819" stroke-width="4" stroke-linecap="round"/><path d="M266 162 q10 -8 20 0" fill="none" stroke="#16233b" stroke-width="3" stroke-linecap="round"/>' +   // wenkbrauw en dicht oog
    '<path d="M296 232 q10 4 18 0" fill="none" stroke="#8a4a3c" stroke-width="3" stroke-linecap="round"/>' +   // mond
    '</g>';
  // hand: duim en wijsvinger knijpen de neus dicht
  s += '<g transform="translate(-50 -4)" stroke="' + HUIDLIJN + '" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round">' +
    '<path d="M548 360 L478 268 C470 256 470 244 480 236 L512 222 C530 218 548 232 556 250 L560 360 Z" fill="' + HUID + '"/>' +                          // handrug en pols
    '<path d="M486 236 C458 232 420 228 384 222 C372 220 372 204 384 204 C420 204 466 206 498 212 Z" fill="' + HUID + '"/>' +                               // wijsvinger (boven)
    '<path d="M482 262 C456 262 420 258 392 250 C380 246 382 232 394 232 C420 234 456 238 486 242 Z" fill="' + HUID + '"/>' +                               // duim (onder)
    '<path d="M500 222 q16 6 22 22 M512 244 q10 6 12 18" fill="none"/></g>';
  s += T(372, 136, 'knijp hier dicht:', 'start', 'k vet') + T(372, 154, 'het zachte deel,', 'start', 'k') + T(372, 172, 'onder het neusbeen', 'start', 'k') + wijs(384, 178, 346, 214);
  s += pijl(120, 44, 196, 60, 'var(--ol-good)', 3) + T(16, 34, 'hoofd een beetje voorover', 'start', 'k vet');
  s += '<circle cx="486" cy="60" r="30" fill="#fff" stroke="var(--ol-ink)" stroke-width="3"/><path d="M486 40 V60 L500 68" fill="none" stroke="var(--ol-ink)" stroke-width="3.5" stroke-linecap="round"/>' + T(486, 112, '± 10 minuten', 'middle', 'vet');
  s += '<path d="M316 316 l16 16 M332 316 l-16 16" stroke="var(--ol-bad)" stroke-width="4" stroke-linecap="round"/>' + T(342, 330, 'niet achterover!', 'start', 'k vet') + '</svg>';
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
  var s = svgOpen('0 0 600 214', 'Zo voorkom je dat ziekteverwekkers zich verspreiden. Handen wassen: handen met zeepbellen onder de kraan. Hoesten in je elleboog: iemand houdt de arm voor de mond. Papieren zakdoekjes gebruiken: een doos met zakdoekjes. Hygiënisch werken als je eten klaarmaakt: een schone snijplank met een mes en groente.');
  var st = [['handen wassen', ''], ['hoesten in', 'je elleboog'], ['papieren', 'zakdoekje'], ['schoon werken', 'met eten']];
  st.forEach(function (t, i) {
    var x = 12 + i * 147, cx = x + 66;
    s += kaart(x, 14, 132, 192);
    if (i === 0) {
      s += '<path d="M' + (cx + 40) + ' 38 H' + (cx + 12) + ' C' + cx + ' 38 ' + (cx - 4) + ' 46 ' + (cx - 4) + ' 58" fill="none" stroke="#8a94a6" stroke-width="11" stroke-linecap="round"/><path d="M' + (cx + 28) + ' 28 V38 M' + (cx + 18) + ' 28 H' + (cx + 38) + '" stroke="#5c6779" stroke-width="5" stroke-linecap="round"/>' +
        '<path d="M' + (cx - 8) + ' 60 H' + cx + ' L' + (cx + 1) + ' 96 H' + (cx - 9) + ' Z" fill="#7cc0ee" opacity=".85"/>' +
        // twee handen
        '<path d="M' + (cx - 46) + ' 124 C' + (cx - 40) + ' 104 ' + (cx - 20) + ' 92 ' + (cx + 2) + ' 94 C' + (cx + 14) + ' 95 ' + (cx + 16) + ' 106 ' + (cx + 6) + ' 110 L' + (cx - 8) + ' 114 C' + (cx - 14) + ' 124 ' + (cx - 24) + ' 132 ' + (cx - 40) + ' 134 Z" fill="' + HUID + '" stroke="' + HUIDLIJN + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M' + (cx + 44) + ' 128 C' + (cx + 38) + ' 108 ' + (cx + 20) + ' 98 ' + (cx - 2) + ' 102 C' + (cx - 14) + ' 104 ' + (cx - 14) + ' 116 ' + (cx - 4) + ' 118 L' + (cx + 10) + ' 120 C' + (cx + 16) + ' 130 ' + (cx + 26) + ' 136 ' + (cx + 40) + ' 138 Z" fill="' + HUID + '" stroke="' + HUIDLIJN + '" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<circle cx="' + (cx - 24) + '" cy="84" r="7" fill="#fff" stroke="#7aa3c8" stroke-width="1.8"/><circle cx="' + (cx + 24) + '" cy="88" r="5" fill="#fff" stroke="#7aa3c8" stroke-width="1.8"/><circle cx="' + (cx - 36) + '" cy="98" r="4" fill="#fff" stroke="#7aa3c8" stroke-width="1.8"/><circle cx="' + (cx + 34) + '" cy="104" r="3.4" fill="#fff" stroke="#7aa3c8" stroke-width="1.8"/>';
    }
    if (i === 1) {
      // hoofd van opzij met de arm voor de mond
      s += '<circle cx="' + (cx - 8) + '" cy="66" r="26" fill="' + HUID + '" stroke="' + HUIDLIJN + '" stroke-width="2.2"/><path d="M' + (cx - 34) + ' 62 C' + (cx - 34) + ' 40 ' + (cx - 6) + ' 32 ' + (cx + 12) + ' 46 C' + (cx - 2) + ' 46 ' + (cx - 14) + ' 52 ' + (cx - 18) + ' 66 C' + (cx - 26) + ' 66 ' + (cx - 30) + ' 70 ' + (cx - 32) + ' 76 Z" fill="#6b4630" stroke="#3f2819" stroke-width="2"/>' +
        '<path d="M' + (cx + 2) + ' 60 q6 -5 12 0" fill="none" stroke="#16233b" stroke-width="2.5" stroke-linecap="round"/>' +
        '<path d="M' + (cx - 40) + ' 136 C' + (cx - 40) + ' 108 ' + (cx - 26) + ' 96 ' + (cx - 6) + ' 96 C' + (cx + 8) + ' 96 ' + (cx + 14) + ' 106 ' + (cx + 14) + ' 136 Z" fill="#5b7fb5" stroke="#16233b" stroke-width="2.2" stroke-linejoin="round"/>' +
        '<path d="M' + (cx - 14) + ' 128 L' + (cx + 40) + ' 112 L' + (cx + 22) + ' 66" fill="none" stroke="#16233b" stroke-width="21" stroke-linecap="round" stroke-linejoin="round"/><path d="M' + (cx - 14) + ' 128 L' + (cx + 40) + ' 112 L' + (cx + 22) + ' 66" fill="none" stroke="#5b7fb5" stroke-width="16.5" stroke-linecap="round" stroke-linejoin="round"/>' +
        '<circle cx="' + (cx + 20) + '" cy="58" r="10" fill="' + HUID + '" stroke="' + HUIDLIJN + '" stroke-width="2.2"/>';
    }
    if (i === 2) {
      s += '<path d="M' + (cx - 44) + ' 84 H' + (cx + 44) + ' V130 H' + (cx - 44) + ' Z" fill="#cfe3f5" stroke="#16233b" stroke-width="2.5" stroke-linejoin="round"/><path d="M' + (cx - 44) + ' 84 L' + (cx - 30) + ' 70 H' + (cx + 30) + ' L' + (cx + 44) + ' 84 Z" fill="#a9cdee" stroke="#16233b" stroke-width="2.5" stroke-linejoin="round"/><ellipse cx="' + cx + '" cy="77" rx="20" ry="4" fill="#16233b"/>' +
        '<path d="M' + (cx - 16) + ' 77 C' + (cx - 22) + ' 54 ' + (cx - 10) + ' 40 ' + (cx - 2) + ' 34 C' + (cx + 2) + ' 44 ' + (cx + 12) + ' 40 ' + (cx + 20) + ' 46 C' + (cx + 14) + ' 56 ' + (cx + 20) + ' 66 ' + (cx + 16) + ' 77 Z" fill="#fff" stroke="#8a94a6" stroke-width="2" stroke-linejoin="round"/>' +
        '<path d="M' + (cx - 30) + ' 106 h60 M' + (cx - 30) + ' 116 h40" stroke="#7aa3c8" stroke-width="3" stroke-linecap="round"/>';
    }
    if (i === 3) {
      s += '<rect x="' + (cx - 48) + '" y="70" width="96" height="62" rx="8" fill="#e2c08c" stroke="#8a5a2b" stroke-width="2.5"/><circle cx="' + (cx + 38) + '" cy="80" r="4" fill="#fff" stroke="#8a5a2b" stroke-width="2"/>' +
        '<path d="M' + (cx - 40) + ' 112 C' + (cx - 20) + ' 96 ' + (cx - 4) + ' 96 ' + (cx + 6) + ' 100 C' + (cx - 6) + ' 112 ' + (cx - 22) + ' 120 ' + (cx - 38) + ' 120 Z" fill="#f08a24" stroke="#a3540c" stroke-width="2" stroke-linejoin="round"/><path d="M' + (cx + 6) + ' 100 l10 -10 M' + (cx + 6) + ' 100 l13 -3 M' + (cx + 6) + ' 100 l4 -13" stroke="#3f8f3f" stroke-width="3" stroke-linecap="round"/>' +
        '<path d="M' + (cx - 30) + ' 60 L' + (cx + 24) + ' 44 L' + (cx + 30) + ' 54 L' + (cx - 20) + ' 68 Z" fill="#dfe5ee" stroke="#5c6779" stroke-width="2" stroke-linejoin="round"/><path d="M' + (cx + 24) + ' 44 L' + (cx + 46) + ' 38 L' + (cx + 50) + ' 48 L' + (cx + 30) + ' 54 Z" fill="#16233b"/>' +
        '<path d="M' + (cx - 44) + ' 40 v12 M' + (cx - 50) + ' 46 h12" stroke="var(--vak)" stroke-width="3" stroke-linecap="round"/>';
    }
    s += T(cx, t[1] ? 164 : 174, t[0], 'middle', 'k vet') + T(cx, 184, t[1], 'middle', 'k vet');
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
  var s = svgOpen('0 0 560 270', 'Een hartfilmpje dat beweegt. Bij elke hartslag zie je een kleine bult, een hoge piek en een brede bult. In rust klopt het hart ongeveer 70 keer per minuut. Na inspanning sneller: de pieken staan dan dichter bij elkaar. Je telt 15 seconden je polsslag en vermenigvuldigt met 4.');
  s += '<rect x="20" y="20" width="520" height="150" rx="10" fill="#fff" stroke="var(--ol-line)" stroke-width="2"/>';
  for (var gx = 60; gx < 540; gx += 40) s += '<path d="M' + gx + ' 21 V169" stroke="var(--ol-line)" stroke-width="1" opacity=".6"/>';
  for (var gy = 50; gy < 170; gy += 30) s += '<path d="M21 ' + gy + ' H539" stroke="var(--ol-line)" stroke-width="1" opacity=".6"/>';
  s += '<path class="ps" fill="none" stroke="var(--rijk)" stroke-width="3" stroke-linejoin="round"/>';
  s += '<text class="pt vet" x="280" y="206" text-anchor="middle"></text><text class="pt2 k" x="280" y="232" text-anchor="middle"></text>' + T(280, 256, 'hoge piek = de kamers trekken samen = één hartslag', 'middle', 'k zacht');
  return {svg: s + '</svg>', start: function (root) {
    var p = q(root, '.ps'), tt = q(root, '.pt'), t2 = q(root, '.pt2');
    return speler(root, function (t) {
      var bpm = t % 16 < 8 ? 72 : 140, per = 60 / bpm, d = '';
      for (var x = 0; x <= 520; x += 1) {
        var tt0 = t - (520 - x) / 120, f = ((tt0 % per) + per) % per / per;
        d += (x ? 'L' : 'M') + (20 + x) + ' ' + (125 - ecg(f) * 78).toFixed(1);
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
window.TK = {uniek: uniek, fig: F, speler: speler, opLijn: opLijn, zacht: zacht, klem: klem, lerp: lerp, ecg: ecg, MINDER: MINDER};
})();
