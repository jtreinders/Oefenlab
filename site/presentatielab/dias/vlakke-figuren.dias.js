/* Presentatie Vlakke figuren (wiskunde).
   De leerdoelen zijn dezelfde als in het Toetslab (toetslab/banken/vlakke-figuren.vragen.js).
   De uitleg volgt het leerpad wiskunde/vlakke-figuren/. Uitleg over de opbouw: LEESMIJ.txt. */
(function () {
var V = '../wiskunde/vlakke-figuren/';
/* Labs zonder kale weergave: deze delen verbergt het Presentatielab op de dia. */
var KAAL = 'nav.top,header,#views,#nav,.view>.panel>h2';
var KAAL_SPELER = KAAL + ',.panel.uitleg,#extra';

/* ---------- tekenhulpjes (coördinaten in het viewBox, y naar beneden) ---------- */
var r1 = function (n) { return Math.round(n * 10) / 10; };
var sub = function (a, b) { return [a[0] - b[0], a[1] - b[1]]; };
var len = function (v) { return Math.hypot(v[0], v[1]); };
var een = function (v) { var l = len(v) || 1; return [v[0] / l, v[1] / l]; };
var op = function (p, v, s) { return [p[0] + v[0] * s, p[1] + v[1] * s]; };
var pt = function (p) { return r1(p[0]) + ',' + r1(p[1]); };
function vlak(ps, cls) { return '<polygon class="' + (cls || 'vlak') + '" points="' + ps.map(pt).join(' ') + '"/>'; }
function lijn(a, b, cls) { return '<line class="' + (cls || 'lijn') + '" x1="' + r1(a[0]) + '" y1="' + r1(a[1]) + '" x2="' + r1(b[0]) + '" y2="' + r1(b[1]) + '"/>'; }
function tekst(p, t, anker, cls) { return '<text x="' + r1(p[0]) + '" y="' + r1(p[1]) + '" text-anchor="' + (anker || 'middle') + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + t + '</text>'; }
/* n streepjes midden op zijde ab: even lange zijden */
function streep(a, b, n) {
  n = n || 1; var u = een(sub(b, a)), m = op(a, sub(b, a), .5), nr = [-u[1], u[0]], s = '';
  for (var k = 0; k < n; k++) { var c = op(m, u, (k - (n - 1) / 2) * 7); s += 'M' + pt(op(c, nr, -9)) + 'L' + pt(op(c, nr, 9)); }
  return '<path class="teken" d="' + s + '"/>';
}
/* n pijltjes midden op zijde ab: evenwijdige zijden (wijzen van a naar b) */
function pijl(a, b, n) {
  n = n || 1; var u = een(sub(b, a)), m = op(a, sub(b, a), .5), nr = [-u[1], u[0]], s = '';
  for (var k = 0; k < n; k++) { var c = op(m, u, k * 10 - (n - 1) * 5 + 4); s += 'M' + pt(op(op(c, u, -9), nr, 8)) + 'L' + pt(c) + 'L' + pt(op(op(c, u, -9), nr, -8)); }
  return '<path class="teken" d="' + s + '"/>';
}
/* hokje voor een rechte hoek in p, tussen de zijden naar a en naar b */
function rh(p, a, b, z) {
  z = z || 16; var ua = een(sub(a, p)), ub = een(sub(b, p));
  return '<path class="teken" d="M' + pt(op(p, ua, z)) + 'L' + pt(op(op(p, ua, z), ub, z)) + 'L' + pt(op(p, ub, z)) + '"/>';
}
/* boogje voor de hoek in p tussen de zijden naar a en naar b, met een getal erbij */
function boog(p, a, b, t, r) {
  r = r || 34; var ua = een(sub(a, p)), ub = een(sub(b, p)), kr = ua[0] * ub[1] - ua[1] * ub[0];
  var s = '<path class="teken" d="M' + pt(op(p, ua, r)) + 'A' + r + ' ' + r + ' 0 0 ' + (kr > 0 ? 1 : 0) + ' ' + pt(op(p, ub, r)) + '"/>';
  if (t) { var m = een([ua[0] + ub[0], ua[1] + ub[1]]), q = op(p, m, r + 24); s += tekst([q[0], q[1] + 8], t, 'middle', 'klein'); }
  return s;
}
/* letters bij de hoekpunten, van het midden af */
function letters(ps, ns) {
  var c = [0, 0]; ps.forEach(function (p) { c[0] += p[0] / ps.length; c[1] += p[1] / ps.length; });
  return ps.map(function (p, i) { var q = op(p, een(sub(p, c)), 22); return tekst([q[0], q[1] + 8], ns[i]); }).join('');
}
/* maat langs een zijde, aan de kant van de normaal (positief = links van a→b in beeld) */
function maat(a, b, t, afst) {
  var u = een(sub(b, a)), nr = [u[1], -u[0]], m = op(op(a, sub(b, a), .5), nr, afst || 24);
  return tekst([m[0], m[1] + 8], t, 'middle', 'klein');
}
function fig(w, h, svg, alt, breed) { return { viewBox: '0 0 ' + w + ' ' + h, svg: svg, alt: alt, breed: !!breed }; }

/* ---------- figuren ---------- */
var F = {};
F.soorten = (function () {
  var s = '', y = 150, sh = function (pts, naam, x) { s += vlak(pts) + tekst([x, 200], naam, 'middle', 'klein'); };
  sh([[20, y], [110, y], [60, 70]], 'driehoek', 65);
  sh([[150, y], [240, y], [250, 80], [160, 70]], 'vierhoek', 200);
  var vijf = [], zes = [];
  for (var i = 0; i < 5; i++) { var h = -Math.PI / 2 + i * 2 * Math.PI / 5; vijf.push([335 + 46 * Math.cos(h), 112 + 46 * Math.sin(h)]); }
  for (var j = 0; j < 6; j++) { var g = j * Math.PI / 3; zes.push([460 + 46 * Math.cos(g), 110 + 46 * Math.sin(g)]); }
  sh(vijf, 'vijfhoek', 335); sh(zes, 'zeshoek', 460);
  s += '<circle class="vlak" cx="580" cy="110" r="44"/>' + tekst([580, 200], 'cirkel', 'middle', 'klein');
  return fig(640, 215, s, 'Een driehoek, een vierhoek, een vijfhoek, een zeshoek en een cirkel, met de naam eronder.', true);
})();
F.tekens = (function () {
  var s = '';
  s += lijn([20, 40], [130, 40], 'dik') + lijn([20, 100], [130, 100], 'dik') + streep([20, 40], [130, 40]) + streep([20, 100], [130, 100]) + tekst([75, 160], 'even lang', 'middle', 'klein');
  s += lijn([190, 120], [300, 120], 'dik') + lijn([190, 120], [190, 20], 'dik') + rh([190, 120], [300, 120], [190, 20], 20) + tekst([245, 160], 'rechte hoek', 'middle', 'klein');
  s += lijn([350, 40], [470, 40], 'dik') + lijn([350, 100], [470, 100], 'dik') + pijl([350, 40], [470, 40]) + pijl([350, 100], [470, 100]) + tekst([410, 160], 'evenwijdig', 'middle', 'klein');
  s += vlak([[520, 120], [620, 120], [570, 30]]) + lijn([570, 18], [570, 132], 'stip') + tekst([570, 160], 'symmetrieas', 'middle', 'klein');
  return fig(640, 175, s, 'Vier tekens: streepjes voor even lange zijden, een hokje voor een rechte hoek, pijltjes voor evenwijdige zijden en een stippellijn voor een symmetrieas.', true);
})();
F.driehoeken = (function () {
  var s = '';
  var a = [[20, 150], [130, 150], [20, 50]]; s += vlak(a) + rh(a[0], a[1], a[2]) + tekst([75, 195], 'rechthoekig', 'middle', 'klein');
  var b = [[170, 150], [270, 150], [220, 30]]; s += vlak(b) + streep(b[0], b[2]) + streep(b[1], b[2]) + lijn([220, 18], [220, 162], 'stip') + tekst([220, 195], 'gelijkbenig', 'middle', 'klein');
  var c = [[320, 150], [430, 150], [375, 54.7]]; s += vlak(c) + streep(c[0], c[1]) + streep(c[1], c[2]) + streep(c[2], c[0]) + tekst([375, 195], 'gelijkzijdig', 'middle', 'klein');
  var d = [[480, 150], [600, 150], [480, 30]]; s += vlak(d) + rh(d[0], d[1], d[2]) + streep(d[0], d[1]) + streep(d[0], d[2]) + tekst([540, 195], 'gelijkbenig rechthoekig', 'middle', 'klein');
  return fig(640, 210, s, 'Vier driehoeken: rechthoekig met een rechte hoek, gelijkbenig met twee even lange zijden en een symmetrieas, gelijkzijdig met drie even lange zijden, en gelijkbenig rechthoekig.', true);
})();
F.vierhoeken = (function () {
  var s = '', nm = function (x, y, t) { s += tekst([x, y], t, 'middle', 'klein'); };
  var a = [[20, 120], [110, 120], [110, 30], [20, 30]];
  s += vlak(a) + rh(a[0], a[1], a[3]) + rh(a[1], a[2], a[0]) + rh(a[2], a[3], a[1]) + rh(a[3], a[0], a[2]) + streep(a[0], a[1]) + streep(a[1], a[2]) + streep(a[2], a[3]) + streep(a[3], a[0]); nm(65, 155, 'vierkant');
  var b = [[150, 120], [290, 120], [290, 50], [150, 50]];
  s += vlak(b) + rh(b[0], b[1], b[3]) + rh(b[1], b[2], b[0]) + rh(b[2], b[3], b[1]) + rh(b[3], b[0], b[2]); nm(220, 155, 'rechthoek');
  var c = [[330, 120], [450, 120], [490, 40], [370, 40]];
  s += vlak(c) + pijl(c[0], c[1]) + pijl(c[3], c[2]) + pijl(c[0], c[3], 2) + pijl(c[1], c[2], 2); nm(410, 155, 'parallellogram');
  var d = [[560, 130], [610, 80], [560, 30], [510, 80]];
  s += vlak(d) + streep(d[0], d[1]) + streep(d[1], d[2]) + streep(d[2], d[3]) + streep(d[3], d[0]); nm(560, 165, 'ruit');
  var e = [[120, 330], [170, 230], [120, 200], [70, 230]];
  s += vlak(e) + streep(e[1], e[2]) + streep(e[2], e[3]) + streep(e[0], e[1], 2) + streep(e[3], e[0], 2) + lijn([120, 188], [120, 342], 'stip'); nm(120, 370, 'vlieger');
  var f = [[230, 320], [400, 320], [350, 230], [270, 230]];
  s += vlak(f) + pijl(f[0], f[1]) + pijl(f[3], f[2]); nm(315, 370, 'trapezium');
  var g = [[450, 320], [620, 320], [580, 230], [490, 230]];
  s += vlak(g) + pijl(g[0], g[1]) + pijl(g[3], g[2]) + streep(g[0], g[3]) + streep(g[1], g[2]) + lijn([535, 218], [535, 332], 'stip'); nm(535, 370, 'gelijkbenig trapezium');
  return fig(640, 385, s, 'Zeven vierhoeken met hun tekens: vierkant, rechthoek, parallellogram, ruit, vlieger, trapezium en gelijkbenig trapezium.', true);
})();
F.gelijkbenig = (function () {
  var p = [[60, 260], [340, 260], [200, 40]];
  var s = vlak(p) + streep(p[0], p[2]) + streep(p[1], p[2]) + boog(p[2], p[0], p[1], '40°', 46) + boog(p[0], p[1], p[2], '?') + boog(p[1], p[2], p[0], '?') + letters(p, ['A', 'B', 'C']);
  return fig(400, 300, s, 'Gelijkbenige driehoek ABC met AC en BC even lang. Hoek C is 40 graden. De hoeken A en B zijn onbekend.');
})();
F.vierhoekDiag = (function () {
  var p = [[50, 250], [330, 270], [360, 80], [110, 60]];
  var s = vlak(p) + lijn(p[0], p[2], 'stip') + letters(p, ['A', 'B', 'C', 'D']) + tekst([255, 210], '180°', 'middle', 'klein') + tekst([170, 120], '180°', 'middle', 'klein');
  return fig(410, 310, s, 'Vierhoek ABCD met diagonaal AC. De diagonaal verdeelt de vierhoek in twee driehoeken van elk 180 graden.');
})();
F.parallellogram = (function () {
  var p = [[40, 240], [290, 240], [370, 60], [120, 60]];
  var s = vlak(p) + pijl(p[0], p[1]) + pijl(p[3], p[2]) + pijl(p[0], p[3], 2) + pijl(p[1], p[2], 2) + boog(p[0], p[1], p[3], '66°') + boog(p[2], p[3], p[1], '?') + boog(p[1], p[2], p[0], '?') + letters(p, ['A', 'B', 'C', 'D']);
  return fig(410, 290, s, 'Parallellogram ABCD. Hoek A is 66 graden. De hoeken B en C zijn onbekend.');
})();
F.rooster = (function () {
  var s = '', x0 = 30, y0 = 30, c = 44;
  s += vlak([[x0, y0], [x0 + 8 * c, y0], [x0 + 8 * c, y0 + 3 * c], [x0, y0 + 3 * c]]);
  for (var i = 1; i < 8; i++) s += lijn([x0 + i * c, y0], [x0 + i * c, y0 + 3 * c]);
  for (var j = 1; j < 3; j++) s += lijn([x0, y0 + j * c], [x0 + 8 * c, y0 + j * c]);
  s += maat([x0, y0 + 3 * c], [x0 + 8 * c, y0 + 3 * c], '8 cm', -26) + maat([x0 + 8 * c, y0 + 3 * c], [x0 + 8 * c, y0], '3 cm', -36);
  return fig(440, 210, s, 'Een rechthoek van 8 cm bij 3 cm, verdeeld in 24 hokjes van 1 bij 1 cm.');
})();
F.rechthoek = (function () {
  var p = [[40, 200], [360, 200], [360, 80], [40, 80]];
  var s = vlak(p) + rh(p[0], p[1], p[3]) + maat(p[0], p[1], 'l = 8 cm', -28) + maat(p[1], p[2], 'b = 3 cm', -52);
  return fig(480, 250, s, 'Rechthoek met lengte 8 cm en breedte 3 cm.');
})();
F.driehoekH = (function () {
  var p = [[30, 230], [350, 230], [250, 70]], v = [250, 230];
  var s = vlak([[30, 230], [350, 230], [350, 70], [30, 70]], 'weg') + vlak(p) + lijn(p[2], v, 'stip') + rh(v, p[1], p[2]) + maat(p[0], p[1], 'basis b = 8 cm', -28) + tekst([238, 162], 'h = 3 cm', 'end', 'klein');
  return fig(400, 280, s, 'Driehoek met basis 8 cm en een gestippelde hoogte van 3 cm, loodrecht op de basis. Om de driehoek staat een rechthoek van 8 bij 3 cm.');
})();
F.parallellogramH = (function () {
  var p = [[40, 220], [300, 220], [380, 80], [120, 80]], v = [120, 220];
  var s = vlak(p) + lijn(p[3], v, 'stip') + rh(v, p[1], p[3]) + vlak([[300, 220], [380, 220], [380, 80]], 'weg') + maat(p[0], p[1], 'basis b = 8 cm', -28) + tekst([132, 160], 'h = 3 cm', 'start', 'klein');
  return fig(420, 270, s, 'Parallellogram met basis 8 cm en gestippelde hoogte 3 cm. Het driehoekje links past rechts in het gestippelde stuk: zo wordt het een rechthoek.');
})();
F.trapezium = (function () {
  var p = [[40, 220], [360, 220], [260, 80], [100, 80]], v = [100, 220];
  var s = vlak(p) + pijl(p[0], p[1]) + pijl(p[3], p[2]) + lijn(p[3], v, 'stip') + rh(v, p[1], p[3]) + maat(p[0], p[1], 'a = 8 cm', -28) + maat(p[3], p[2], 'b = 4 cm', 26) + tekst([112, 160], 'h = 3 cm', 'start', 'klein');
  return fig(400, 270, s, 'Trapezium met evenwijdige zijden van 8 cm en 4 cm en een gestippelde hoogte van 3 cm.');
})();
F.vlieger = (function () {
  var p = [[200, 300], [320, 110], [200, 40], [80, 110]];
  var s = vlak(p) + lijn(p[0], p[2], 'stip') + lijn(p[1], p[3], 'stip') + rh([200, 110], p[1], p[2], 14) + tekst([150, 142], 'd₂ = 6 cm', 'middle', 'klein') +
    lijn([214, 230], [330, 230], 'lijn') + tekst([336, 236], 'd₁ = 8 cm', 'start', 'klein');
  return fig(470, 320, s, 'Vlieger met loodrechte diagonalen van 8 cm en 6 cm.');
})();
F.cirkel = (function () {
  var s = '<circle class="vlak" cx="190" cy="150" r="120"/>' + lijn([190, 150], [310, 150], 'dik') + lijn([70, 150], [190, 150], 'stip') + '<circle cx="190" cy="150" r="5" style="fill:var(--ol-ink)"/>' + tekst([250, 136], 'r = 5 cm', 'middle', 'klein') + tekst([130, 182], 'd = 10 cm', 'middle', 'klein') + tekst([190, 196], 'M', 'middle');
  return fig(380, 300, s, 'Cirkel met middelpunt M, straal r van 5 cm en middellijn d van 10 cm.');
})();
F.lvorm = (function () {
  var c = 50, x = 80, y = 34;
  var p = [[x, y + 4 * c], [x + 8 * c, y + 4 * c], [x + 8 * c, y + c], [x + 5 * c, y + c], [x + 5 * c, y], [x, y]];
  var s = vlak([[x + 5 * c, y], [x + 8 * c, y], [x + 8 * c, y + c], [x + 5 * c, y + c]], 'weg') + vlak(p) + maat(p[0], p[1], '8 cm', -28) + maat(p[1], p[2], '3 cm', -36) + maat(p[5], p[0], '4 cm', -36) + maat(p[4], p[5], '5 cm', -26) + maat([x + 5 * c, y], [x + 8 * c, y], '3 cm', 26) + maat(p[2], [x + 8 * c, y], '1 cm', -36);
  return fig(560, 300, s, 'L-vorm: een rechthoek van 8 bij 4 cm waar rechtsboven een stuk van 3 bij 1 cm uit is gehaald.');
})();
F.gevel = (function () {
  var c = 40, x = 40, y = 40;
  var s = vlak([[x, y + 4 * c], [x + 8 * c, y + 4 * c], [x + 8 * c, y + 2 * c], [x, y + 2 * c]]) + vlak([[x, y + 2 * c], [x + 8 * c, y + 2 * c], [x + 4 * c, y]]) +
    lijn([x + 4 * c, y], [x + 4 * c, y + 2 * c], 'stip') + maat([x, y + 4 * c], [x + 8 * c, y + 4 * c], '8 m', -28) + maat([x + 8 * c, y + 4 * c], [x + 8 * c, y + 2 * c], '3 m', -34) + tekst([x + 4 * c + 10, y + 1.4 * c], '2 m', 'start', 'klein');
  return fig(420, 260, s, 'Gevel: een rechthoek van 8 m breed en 3 m hoog met daarop een driehoekig dak van 2 m hoog.');
})();
F.vergroten = (function () {
  var s = vlak([[30, 200], [110, 200], [110, 160], [30, 160]]) + maat([30, 200], [110, 200], '4 cm', -26) + maat([110, 200], [110, 160], '2 cm', -34) +
    vlak([[200, 200], [440, 200], [440, 80], [200, 80]]) + maat([200, 200], [440, 200], '12 cm', -26) + maat([440, 200], [440, 80], '6 cm', -34) + tekst([155, 140], '× 3', 'middle');
  return fig(500, 250, s, 'Een rechthoek van 4 bij 2 cm wordt drie keer zo groot: 12 bij 6 cm.');
})();
F.kwadraat = (function () {
  var s = vlak([[30, 200], [90, 200], [90, 140], [30, 140]]) + tekst([60, 230], '1 hokje', 'middle', 'klein') +
    vlak([[160, 200], [280, 200], [280, 80], [160, 80]]) + lijn([220, 80], [220, 200]) + lijn([160, 140], [280, 140]) + tekst([220, 230], '× 2: 4 hokjes', 'middle', 'klein') +
    vlak([[350, 200], [530, 200], [530, 20], [350, 20]]) + lijn([410, 20], [410, 200]) + lijn([470, 20], [470, 200]) + lijn([350, 80], [530, 80]) + lijn([350, 140], [530, 140]) + tekst([440, 230], '× 3: 9 hokjes', 'middle', 'klein');
  return fig(560, 245, s, 'Een vierkant twee keer zo groot bevat 4 kleine vierkanten. Drie keer zo groot bevat 9 kleine vierkanten.');
})();

PRESENTATIELAB.add({
  id: 'vlakke-figuren', vak: 'wiskunde', titel: 'Vlakke figuren', jaren: [2, 3],
  omschrijving: 'Namen en tekens, hoeken, omtrek en oppervlakte, samengestelde figuren en schaal. Met figuren die je op het bord kunt verslepen.',
  niveaus: [['k', 'vmbo kader/TL'], ['t', 'TL']],
  toets: 'vlakke-figuren',
  leerdoelen: [
    { id: 'namen',     t: 'Je kunt vlakke figuren herkennen en hun eigenschappen noemen.', lab: [V + 'namen.html', 'Oefen in: Namen van vlakke figuren'] },
    { id: 'hoeken',    t: 'Je kunt hoeken berekenen en evenwijdigheid en symmetrie gebruiken.', lab: [V + 'hoeken-vierhoek.html', 'Oefen in: Hoeken in vierhoeken'] },
    { id: 'maten',     t: 'Je kunt omtrek en oppervlakte berekenen.' },
    { id: 'samen',     t: 'Je kunt rekenen met samengestelde figuren.' },
    { id: 'ontbreekt', t: 'Je kunt ontbrekende afmetingen berekenen.' },
    { id: 'schaal',    t: 'Je kunt rekenen met schaal en vergrotingsfactor.' }
  ],
  dias: [

    /* ---------- 1. namen ---------- */
    { ld: 'namen', titel: 'Vlakke figuren', stap: true,
      punten: ['Een <b>vlakke figuur</b> is plat: je tekent hem op papier.', 'Een figuur met alleen rechte zijden heet een <b>veelhoek</b>.', 'Het aantal hoekpunten geeft de naam: driehoek, vierhoek, vijfhoek, zeshoek.', 'Ronde figuren zijn de cirkel en de ellips.'],
      figuur: F.soorten, lab: [V + 'namen.html', 'Oefen dit in: Namen van vlakke figuren'] },
    { ld: 'namen', titel: 'Tekens in een tekening',
      tekst: 'Met tekens laat je eigenschappen zien. Je hoeft dan niet te meten.',
      punten: ['<b>Streepjes</b>: deze zijden zijn even lang.', '<b>Hokje</b>: een rechte hoek van 90°.', '<b>Pijltjes</b>: deze zijden zijn evenwijdig.', '<b>Stippellijn</b>: een symmetrieas.'],
      figuur: F.tekens },
    { ld: 'namen', titel: 'Soorten driehoeken', stap: true,
      punten: ['<b>Rechthoekig</b>: één hoek is 90°.', '<b>Gelijkbenig</b>: twee zijden even lang. Er is een symmetrieas.', '<b>Gelijkzijdig</b>: alle drie de zijden even lang.', '<b>Gelijkbenig rechthoekig</b>: allebei tegelijk.'],
      figuur: F.driehoeken },
    { ld: 'namen', titel: 'Soorten vierhoeken',
      figuur: F.vierhoeken,
      regel: 'Kies altijd de naam die het best past. Een vierkant is ook een rechthoek, maar je noemt het een vierkant.' },
    { ld: 'namen', titel: 'Welke figuur maak je?',
      tekst: 'Sleep de hoekpunten. Het lab zegt welke figuur het is en wat de eigenschappen zijn.',
      punten: ['Maak een gelijkbenige driehoek.', 'Maak er een rechthoekige driehoek van.'],
      live: { src: V + 'namen.html#vrij', kaal: KAAL, titel: 'Vrij proberen: figuren verslepen', h: 560, open: V + 'namen.html#vrij' } },
    { ld: 'namen', titel: 'Hoe heet de vierhoek?', stap: true,
      tekst: 'Stel jezelf drie vragen, in deze volgorde:',
      punten: ['1. Hoeveel paar evenwijdige zijden? Twee paar: parallellogram, ruit, rechthoek of vierkant. Eén paar: trapezium. Geen: vlieger of gewone vierhoek.', '2. Zijn er rechte hoeken?', '3. Welke zijden zijn even lang?'],
      lab: [V + 'door-elkaar.html', 'Oefen dit in: Alles door elkaar'] },
    { ld: 'namen', titel: 'Parallellogram, ruit, rechthoek, vierkant',
      tekst: 'Sleep de hoekpunten. Zet de diagonalen aan.',
      punten: ['Maak een parallellogram.', 'Maak er een ruit van. Wat zie je aan de diagonalen?', 'Maak er een vierkant van.'],
      live: { src: V + 'parallellogram-ruit.html#vrij', kaal: KAAL, titel: 'Vrij proberen: parallellogram en ruit', h: 600, open: V + 'parallellogram-ruit.html#vrij' },
      lab: [V + 'parallellogram-ruit.html', 'Oefen dit in: Parallellogram en ruit'] },
    { ld: 'namen', titel: 'Hoe heet hij?',
      vraag: ['Een vierhoek heeft vier even lange zijden. Hij heeft geen rechte hoeken. Hoe heet hij?', 'Een ruit. Met vier rechte hoeken was het een vierkant geweest.'] },
    { ld: 'namen', titel: 'Klopt het?',
      vraag: ['A: Elk vierkant is een rechthoek. B: Elke rechthoek is een vierkant. Welke klopt?', 'A klopt. Een vierkant heeft vier rechte hoeken, dus het is ook een rechthoek. B klopt niet: bij een rechthoek hoeven de zijden niet allemaal even lang te zijn.'] },

    /* ---------- 2. hoeken ---------- */
    { ld: 'hoeken', titel: 'De hoeken van een driehoek',
      regel: 'De drie hoeken van een driehoek zijn samen 180°. Dat heet de hoekensom.',
      punten: ['Scheur de hoeken af en leg ze naast elkaar.', 'Samen vormen ze een rechte lijn: een gestrekte hoek van 180°.'],
      live: { src: V + 'hoeken-driehoek.html#uitleg', kaal: KAAL_SPELER, titel: 'Animatie: de hoeken van een driehoek', h: 560, open: V + 'hoeken-driehoek.html#uitleg' },
      lab: [V + 'hoeken-driehoek.html', 'Oefen dit in: Hoeken in een driehoek'] },
    { ld: 'hoeken', titel: 'Bijzondere driehoeken', stap: true,
      punten: ['<b>Gelijkbenig</b>: de twee hoeken bij de basis zijn even groot.', '<b>Gelijkzijdig</b>: alle hoeken zijn 60°.', '<b>Rechthoekig</b>: één hoek is 90°. De andere twee zijn samen 90°.', 'Twee hoeken die samen een rechte lijn vormen, zijn samen 180°.'],
      figuur: F.driehoeken },
    { ld: 'hoeken', titel: 'Voorbeeld: gelijkbenige driehoek', stap: true,
      som: [['∠A + ∠B = 180° − 40° = 140°', '', 'A en B zijn samen wat er overblijft.'], ['∠A = ∠B = 140° : 2 = 70°', '', 'De basishoeken zijn even groot.'], ['70° + 70° + 40° = 180°', '✓', 'Controleer met de hoekensom.']],
      figuur: F.gelijkbenig },
    { ld: 'hoeken', titel: 'De hoeken van een vierhoek', stap: true,
      regel: 'De vier hoeken van een vierhoek zijn samen 360°.',
      punten: ['Een diagonaal verdeelt de vierhoek in twee driehoeken.', '2 × 180° = 360°.', 'Een vijfhoek: 3 driehoeken, dus 540°. Een zeshoek: 4 driehoeken, dus 720°.'],
      figuur: F.vierhoekDiag, lab: [V + 'hoeken-vierhoek.html', 'Oefen dit in: Hoeken in vierhoeken'] },
    { ld: 'hoeken', titel: 'Eigenschappen helpen', stap: true,
      tekst: 'In een parallellogram zijn de overstaande hoeken even groot.',
      som: [['∠C = ∠A = 66°', '', 'Overstaande hoeken.'], ['∠B + ∠D = 360° − 66° − 66° = 228°', '', 'Hoekensom van een vierhoek.'], ['∠B = ∠D = 228° : 2 = 114°', '', 'Ook B en D zijn overstaand.']],
      figuur: F.parallellogram },
    { ld: 'hoeken', titel: 'Kijk zelf: altijd 360°?',
      tekst: 'Sleep de hoekpunten. Kies een driehoek, vierhoek, vijfhoek of zeshoek. Tel de hoeken op.',
      live: { src: V + 'hoeken-vierhoek.html#vrij', kaal: KAAL, titel: 'Vrij proberen: hoeken in veelhoeken', h: 600, open: V + 'hoeken-vierhoek.html#vrij' } },
    { ld: 'hoeken', titel: 'Bereken de hoek',
      vraag: ['In een rechthoekige driehoek is één scherpe hoek 34°. Hoe groot is de andere scherpe hoek?', '56°. De twee scherpe hoeken zijn samen 90°, en 90° − 34° = 56°.'] },
    { ld: 'hoeken', titel: 'Bereken de hoek',
      vraag: ['Drie hoeken van een vierhoek zijn 90°, 85° en 105°. Hoe groot is de vierde hoek?', '80°. 360° − 90° − 85° − 105° = 80°.'] },
    { ld: 'hoeken', lv: 't', titel: 'Een veelhoek',
      vraag: ['Hoeveel graden zijn de hoeken van een achthoek samen?', '1080°. Een achthoek verdeel je in 8 − 2 = 6 driehoeken: 6 × 180° = 1080°.'] },

    /* ---------- 3. maten ---------- */
    { ld: 'maten', titel: 'Omtrek en oppervlakte', stap: true,
      punten: ['De <b>omtrek</b> is de lengte van de rand. Die meet je in cm.', 'De <b>oppervlakte</b> is hoe groot het vlak is. Die meet je in cm²: het aantal hokjes van 1 bij 1 cm.', 'Deze rechthoek: omtrek 8 + 3 + 8 + 3 = 22 cm. Oppervlakte 24 hokjes = 24 cm².'],
      figuur: F.rooster },
    { ld: 'maten', titel: 'Rechthoek', stap: true,
      som: [['O = 2 × l + 2 × b', '', 'Omtrek: twee keer de lengte en twee keer de breedte.'], ['O = 2 × 8 + 2 × 3 = 22 cm', '', ''], ['A = l × b', '', 'Oppervlakte: lengte keer breedte.'], ['A = 8 × 3 = 24 cm²', '', '']],
      figuur: F.rechthoek },
    { ld: 'maten', titel: 'Driehoek', stap: true,
      regel: 'A = basis × hoogte : 2',
      punten: ['De <b>hoogte</b> staat loodrecht op de basis.', 'Om de driehoek past een rechthoek van 8 bij 3 cm.', 'De driehoek is precies de helft: A = 8 × 3 : 2 = 12 cm².'],
      figuur: F.driehoekH },
    { ld: 'maten', titel: 'Parallellogram', stap: true,
      regel: 'A = basis × hoogte',
      punten: ['Knip links het driehoekje eraf.', 'Leg het rechts in het gestippelde stuk. Nu is het een rechthoek.', 'A = 8 × 3 = 24 cm².'],
      figuur: F.parallellogramH },
    { ld: 'maten', titel: 'Trapezium', stap: true,
      regel: 'A = (a + b) : 2 × hoogte',
      punten: ['a en b zijn de twee evenwijdige zijden.', 'Neem het gemiddelde: (8 + 4) : 2 = 6 cm.', 'A = 6 × 3 = 18 cm².'],
      figuur: F.trapezium },
    { ld: 'maten', titel: 'Vlieger en ruit', stap: true,
      regel: 'A = d₁ × d₂ : 2',
      punten: ['d₁ en d₂ zijn de diagonalen. Ze staan loodrecht op elkaar.', 'Om de vlieger past een rechthoek van 8 bij 6 cm. De vlieger is de helft.', 'A = 8 × 6 : 2 = 24 cm².'],
      figuur: F.vlieger },
    { ld: 'maten', titel: 'Cirkel', stap: true,
      punten: ['De <b>straal</b> r gaat van het middelpunt naar de rand. De <b>middellijn</b> d is twee keer de straal.', 'Omtrek: O = π × d = 3,14 × 10 = 31,4 cm.', 'Oppervlakte: A = π × r × r = 3,14 × 5 × 5 = 78,5 cm².'],
      regel: 'Gebruik π ≈ 3,14.',
      figuur: F.cirkel },
    { ld: 'maten', titel: 'Bereken',
      vraag: ['Een rechthoek is 12 cm lang en 5 cm breed. Bereken de omtrek en de oppervlakte.', 'O = 2 × 12 + 2 × 5 = 34 cm. A = 12 × 5 = 60 cm².'] },
    { ld: 'maten', titel: 'Bereken',
      vraag: ['Een driehoek heeft basis 10 cm en hoogte 7 cm. Bereken de oppervlakte.', 'A = 10 × 7 : 2 = 35 cm².'] },
    { ld: 'maten', titel: 'Bereken',
      vraag: ['Een cirkel heeft straal 3 cm. Bereken de oppervlakte. Gebruik π ≈ 3,14.', 'A = 3,14 × 3 × 3 = 28,26 cm².'] },

    /* ---------- 4. samen ---------- */
    { ld: 'samen', titel: 'Samengestelde figuren', stap: true,
      punten: ['Maak er figuren van die je kent.', 'Of: neem de grote figuur en haal eraf wat ontbreekt.', 'Hier: 8 × 4 − 3 × 1 = 32 − 3 = 29 cm².'],
      figuur: F.lvorm },
    { ld: 'samen', titel: 'Een gevel', stap: true,
      som: [['rechthoek: 8 × 3 = 24 m²', '', ''], ['dak: 8 × 2 : 2 = 8 m²', '', 'Het dak is een driehoek met basis 8 m en hoogte 2 m.'], ['samen: 24 + 8 = 32 m²', '', '']],
      figuur: F.gevel },
    { ld: 'samen', lv: 't', titel: 'De omtrek van de L-vorm', stap: true,
      punten: ['Volg de rand en tel alle zijden op: 8 + 3 + 3 + 1 + 5 + 4 = 24 cm.', 'Dat is net zoveel als de omtrek van de hele rechthoek: 2 × 8 + 2 × 4 = 24 cm.', 'De oppervlakte is kleiner geworden, maar de omtrek niet.'],
      figuur: F.lvorm },
    { ld: 'samen', titel: 'Bereken',
      vraag: ['Een fotolijst is van buiten 10 bij 5 cm. De opening is 8 bij 3 cm. Hoe groot is de oppervlakte van alleen de lijst?', '10 × 5 − 8 × 3 = 50 − 24 = 26 cm².'] },
    { ld: 'samen', titel: 'Bereken',
      vraag: ['Een tuin is 12 m bij 6 m. In een hoek ligt een terras van 4 m bij 3 m. De rest is gras. Hoeveel m² gras is er?', '12 × 6 − 4 × 3 = 72 − 12 = 60 m² gras.'] },

    /* ---------- 5. ontbreekt ---------- */
    { ld: 'ontbreekt', titel: 'Terugrekenen', stap: true,
      tekst: 'Een rechthoek heeft een oppervlakte van 24 cm². De breedte is 3 cm. Hoe lang is hij?',
      som: [['A = l × b', '', 'Schrijf de formule op.'], ['24 = l × 3', '', 'Vul in wat je weet.'], ['l = 24 : 3 = 8 cm', '', 'Welk getal keer 3 is 24?']] },
    { ld: 'ontbreekt', titel: 'Met de omtrek', stap: true,
      tekst: 'Een rechthoek heeft een omtrek van 22 cm. De breedte is 3 cm. Hoe lang is hij?',
      som: [['22 : 2 = 11 cm', '', 'Eén lengte en één breedte samen.'], ['l = 11 − 3 = 8 cm', '', 'Haal de breedte eraf.']] },
    { ld: 'ontbreekt', lv: 't', titel: 'Bij een driehoek', stap: true,
      tekst: 'Een driehoek heeft een oppervlakte van 12 cm². De hoogte is 3 cm. Hoe lang is de basis?',
      som: [['12 = b × 3 : 2', '', 'Vul in wat je weet.'], ['b × 3 = 24', '× 2', 'Eerst terug van : 2.'], ['b = 24 : 3 = 8 cm', '', '']] },
    { ld: 'ontbreekt', titel: 'Bereken',
      vraag: ['Een parallellogram heeft een oppervlakte van 40 cm². De basis is 8 cm. Hoe groot is de hoogte?', 'h = 40 : 8 = 5 cm.'] },
    { ld: 'ontbreekt', titel: 'Het schoolplein',
      vraag: ['Een rechthoekig schoolplein heeft een oppervlakte van 24 m². Het is 3 m breed. Langs één lange zijde komt een hek. Hoeveel meter hek is nodig?', 'De lengte is 24 : 3 = 8 m. Het hek komt langs één lange zijde, dus 8 m hek.'] },

    /* ---------- 6. schaal ---------- */
    { ld: 'schaal', titel: 'Schaal', stap: true,
      punten: ['Schaal 1 : 500 betekent: 1 cm op de kaart is 500 cm in het echt.', 'Op de kaart is AB 2 cm. In het echt: 2 × 500 = 1000 cm.', 'Reken om naar meter: 1000 cm = 10 m.'],
      na: '<b>Van cm naar m:</b> deel door 100.' },
    { ld: 'schaal', titel: 'Vergroten en verkleinen', stap: true,
      punten: ['Bij vergroten worden alle lengtes even veel keer zo groot.', 'De <b>vermenigvuldigingsfactor</b> = nieuw : oud.', 'Hier: 12 : 4 = 3. Ook 6 : 2 = 3.', 'Is de factor kleiner dan 1? Dan verklein je.'],
      figuur: F.vergroten },
    { ld: 'schaal', lv: 't', titel: 'En de oppervlakte?', stap: true,
      punten: ['Lengtes en de omtrek worden k keer zo groot.', 'De oppervlakte wordt k × k keer zo groot.', 'Twee keer zo groot: 4 keer zoveel hokjes. Drie keer: 9 keer zoveel.'],
      figuur: F.kwadraat },
    { ld: 'schaal', titel: 'Bereken',
      vraag: ['Op een plattegrond met schaal 1 : 200 is een muur 3,5 cm. Hoe lang is de muur in het echt?', '3,5 × 200 = 700 cm = 7 m.'] },
    { ld: 'schaal', lv: 't', titel: 'Bereken',
      vraag: ['Een rechthoek heeft een oppervlakte van 10 cm². Alle lengtes worden 3 keer zo groot. Hoe groot wordt de oppervlakte?', '10 × 3 × 3 = 90 cm².'] }
  ]
});
})();
