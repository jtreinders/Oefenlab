/* Presentatie Oppervlakte (wiskunde).
   De leerdoelen en de uitleg volgen het Oppervlaktelab (wiskunde/oppervlaktelab.html).
   Er is nog geen vragenbank in het Toetslab; daarom staat er geen toets-link bij.
   Uitleg over de opbouw: LEESMIJ.txt. */
(function () {
var LAB = '../wiskunde/oppervlaktelab.html';
/* Het lab heeft geen kale weergave: deze delen verbergt het Presentatielab op de dia. */
var KAAL = 'header.top,details.docent';
var vrij = function (fig, titel, h) { return { src: LAB + '?tab=vrij&fig=' + fig, kaal: KAAL, titel: titel, h: h || 560, open: LAB + '?tab=vrij&fig=' + fig, breed: true }; };

/* ---------- tekenhulpjes: een rooster van hokjes van 40 px, y omhoog ---------- */
var C = 40, M = 44;
var r1 = function (n) { return Math.round(n * 10) / 10; };
function Blad(w, h, metRooster) {
  var b = { W: w * C + 2 * M, H: h * C + 2 * M, s: '' };
  b.p = function (q) { return [M + q[0] * C, M + (h - q[1]) * C]; };
  var pt = function (q) { var a = b.p(q); return r1(a[0]) + ',' + r1(a[1]); };
  if (metRooster !== false) {
    var d = '';
    for (var x = 0; x <= w; x++) d += 'M' + pt([x, 0]) + 'L' + pt([x, h]);
    for (var y = 0; y <= h; y++) d += 'M' + pt([0, y]) + 'L' + pt([w, y]);
    b.s += '<path style="fill:none;stroke:var(--ol-line);stroke-width:1" d="' + d + '"/>';
  }
  b.vlak = function (ps, cls) { b.s += '<polygon class="' + (cls || 'vlak') + '" points="' + ps.map(pt).join(' ') + '"/>'; return b; };
  b.lijn = function (p, q, cls) { var a = b.p(p), c = b.p(q); b.s += '<line class="' + (cls || 'lijn') + '" x1="' + r1(a[0]) + '" y1="' + r1(a[1]) + '" x2="' + r1(c[0]) + '" y2="' + r1(c[1]) + '"/>'; return b; };
  /* tekst bij punt q, dx/dy in pixels (dy omlaag) */
  b.t = function (q, t, dx, dy, cls, anker) { var a = b.p(q); b.s += '<text x="' + r1(a[0] + (dx || 0)) + '" y="' + r1(a[1] + (dy || 0) + 7) + '" text-anchor="' + (anker || 'middle') + '"' + (cls ? ' class="' + cls + '"' : '') + '>' + t + '</text>'; return b; };
  /* hokje voor een rechte hoek in q; u en v zijn de richtingen van de twee zijden (in hokjes) */
  b.rh = function (q, u, v) { var z = .35; b.s += '<path class="teken" d="M' + pt([q[0] + u[0] * z, q[1] + u[1] * z]) + 'L' + pt([q[0] + (u[0] + v[0]) * z, q[1] + (u[1] + v[1]) * z]) + 'L' + pt([q[0] + v[0] * z, q[1] + v[1] * z]) + '"/>'; return b; };
  /* cirkel met middelpunt q en straal r (in hokjes) */
  b.rond = function (q, r, stijl) { var a = b.p(q); b.s += '<circle class="vlak" cx="' + r1(a[0]) + '" cy="' + r1(a[1]) + '" r="' + r1(r * C) + '"' + (stijl ? ' style="' + stijl + '"' : '') + '/>'; return b; };
  b.stip = function (q) { var a = b.p(q); b.s += '<circle cx="' + r1(a[0]) + '" cy="' + r1(a[1]) + '" r="4" style="fill:var(--ol-ink)"/>'; return b; };
  b.geel = function (ps) { b.s += '<polygon style="fill:#fde68a;fill-opacity:.65;stroke:var(--ol-ink);stroke-width:1.5" points="' + ps.map(pt).join(' ') + '"/>'; return b; };
  b.klaar = function (alt, breed, groot) { return { viewBox: '0 0 ' + b.W + ' ' + b.H, svg: b.s, alt: alt, breed: !!breed, groot: !!groot }; };
  return b;
}

/* ---------- figuren ---------- */
var F = {};
F.hokjes = Blad(7, 4)
  .vlak([[1, 1], [6, 1], [6, 3], [1, 3]])
  .vlak([[1, 2], [2, 2], [2, 3], [1, 3]], 'weg')
  .t([1.5, 2.5], '1', 0, 0, 'klein').t([3.5, 1], '5 cm', 0, 24, 'klein').t([6, 2], '2 cm', 10, 0, 'klein', 'start')
  .klaar('Een rechthoek van 5 bij 2 hokjes op roosterpapier. Eén hokje is apart getekend.');
F.hoogtes = (function () {
  var b = Blad(19, 3.6, false);
  function voet(P, A, B) { var d = [B[0] - A[0], B[1] - A[1]], t = ((P[0] - A[0]) * d[0] + (P[1] - A[1]) * d[1]) / (d[0] * d[0] + d[1] * d[1]); return [A[0] + t * d[0], A[1] + t * d[1]]; }
  function een(a, c) { var d = [c[0] - a[0], c[1] - a[1]], l = Math.hypot(d[0], d[1]); return [d[0] / l, d[1] / l]; }
  function tri(ox, z1, z2, top) {
    var ps = { A: [ox, 0], B: [ox + 5, 0], C: [ox + 2, 3] }, V = voet(ps[top], ps[z1], ps[z2]);
    var cen = [ox + 7 / 3, 1], mz = [(ps[z1][0] + ps[z2][0]) / 2, (ps[z1][1] + ps[z2][1]) / 2], uit = een(cen, mz);
    var mh = [(ps[top][0] + V[0]) / 2, (ps[top][1] + V[1]) / 2], u = een(ps[top], V), n = [-u[1], u[0]];
    if (n[1] < 0 || (n[1] === 0 && n[0] < 0)) n = [-n[0], -n[1]];
    b.vlak([ps.A, ps.B, ps.C]).lijn(ps[z1], ps[z2], 'dik').lijn(ps[top], V, 'stip').rh(V, een(V, ps[z1]), een(V, ps[top]));
    b.t(mz, 'zijde', uit[0] * 34, -uit[1] * 24, 'klein').t(mh, 'hoogte', n[0] * 46, -n[1] * 18, 'klein');
  }
  tri(0, 'A', 'B', 'C'); tri(7, 'B', 'C', 'A'); tri(14, 'A', 'C', 'B');
  return b.klaar('Drie keer dezelfde driehoek. Elke keer is een andere zijde dik getekend, met de hoogte die erbij hoort als stippellijn.', true);
})();
F.driehoek = Blad(8, 6)
  .vlak([[1, 1], [7, 1], [7, 5], [1, 5]], 'weg').vlak([[1, 1], [7, 1], [5, 5]]).lijn([5, 5], [5, 1], 'stip').rh([5, 1], [-1, 0], [0, 1])
  .t([1, 1], 'A', -16, 14).t([7, 1], 'B', 16, 14).t([5, 5], 'C', 0, -20).t([5, 1], 'D', 0, 26, 'klein')
  .t([3, 1], '6 cm', 0, 26, 'klein').t([5, 3], '4 cm', -10, 0, 'klein', 'end')
  .klaar('Driehoek ABC met zijde AB van 6 cm en hoogte CD van 4 cm. Er staat een gestippelde rechthoek omheen.');
F.stomp = Blad(9, 5)
  .vlak([[1, 1], [5, 1], [7, 4]]).lijn([5, 1], [7, 1], 'stip').lijn([7, 4], [7, 1], 'stip').rh([7, 1], [-1, 0], [0, 1])
  .t([1, 1], 'A', -16, 14).t([5, 1], 'B', 0, 26).t([7, 4], 'C', 0, -20).t([7, 1], 'D', 16, 16, 'klein')
  .t([3, 1], '4 cm', 0, 26, 'klein').t([6, 1], '2 cm', 6, 26, 'klein').t([7, 2.5], '3 cm', 10, 0, 'klein', 'start')
  .klaar('Stomphoekige driehoek ABC. Zijde AB is 4 cm en is met een stippellijn 2 cm verlengd tot D. De hoogte CD is 3 cm en ligt buiten de driehoek.');
F.par = Blad(9, 6)
  .vlak([[1, 1], [6, 1], [8, 5], [3, 5]]).vlak([[1, 1], [3, 1], [3, 5]], 'weg').vlak([[6, 1], [8, 1], [8, 5]], 'weg')
  .lijn([3, 5], [3, 1], 'stip').rh([3, 1], [1, 0], [0, 1])
  .t([1, 1], 'A', -16, 14).t([6, 1], 'B', 0, 26).t([8, 5], 'C', 16, -10).t([3, 5], 'D', -10, -18).t([3, 1], 'E', 0, 26, 'klein')
  .t([4.5, 1], '5 cm', 0, 26, 'klein').t([3, 3], '4 cm', 10, 0, 'klein', 'start')
  .klaar('Parallellogram ABCD met zijde AB van 5 cm en hoogte DE van 4 cm. Het driehoekje links past in het gestippelde stuk rechts.');
F.trap = Blad(8, 6)
  .vlak([[1, 1], [7, 1], [6, 5], [3, 5]]).lijn([3, 5], [3, 1], 'stip').lijn([6, 5], [6, 1], 'stip').rh([3, 1], [1, 0], [0, 1]).rh([6, 1], [-1, 0], [0, 1])
  .t([1, 1], 'P', -16, 14).t([7, 1], 'Q', 16, 14).t([6, 5], 'R', 10, -18).t([3, 5], 'S', -10, -18)
  .t([2.35, 2.2], '①').t([4.5, 3], '②').t([6.3, 2.2], '③')
  .klaar('Trapezium PQRS op roosterpapier, verdeeld in een driehoek, een rechthoek en een driehoek.');
F.vlieger = Blad(8, 8)
  .vlak([[1, 5], [4, 1], [7, 5], [4, 7]]).lijn([1, 5], [7, 5], 'stip')
  .t([1, 5], 'K', -18, 0).t([4, 1], 'L', 0, 26).t([7, 5], 'M', 18, 0).t([4, 7], 'N', 0, -20)
  .t([4, 5.7], '①').t([4, 3.6], '②')
  .klaar('Vlieger KLMN op roosterpapier. Diagonaal KM verdeelt de vlieger in twee driehoeken.');
F.lijst = Blad(8, 6)
  .vlak([[1, 1], [7, 1], [7, 5], [1, 5]], 'weg').vlak([[3, 1], [7, 2], [5, 5], [1, 3]])
  .t([3, 1], 'K', 0, 26).t([7, 2], 'L', 18, 0).t([5, 5], 'M', 0, -20).t([1, 3], 'N', -18, 0)
  .t([1.6, 1.6], '①').t([6.2, 1.4], '②').t([6.4, 4.3], '③').t([2.1, 4.4], '④')
  .klaar('Vierhoek KLMN staat scheef op het rooster. Er staat een rechthoek van 6 bij 4 hokjes omheen. In de vier hoeken zitten driehoeken.');
F.balk = (function () {
  var b = Blad(9, 6.5, false), k = function (x, y, z) { return [1 + x + .5 * z, .8 + y + .32 * z]; }, l = 6, h = 4, d = 3;
  b.vlak([k(0, h, 0), k(l, h, 0), k(l, h, d), k(0, h, d)], 'weg').vlak([k(l, 0, 0), k(l, 0, d), k(l, h, d), k(l, h, 0)], 'weg')
    .vlak([k(0, 0, 0), k(l, 0, 0), k(l, h, 0), k(0, h, 0)])
    .lijn(k(0, 0, d), k(0, 0, 0), 'stip').lijn(k(0, 0, d), k(l, 0, d), 'stip').lijn(k(0, 0, d), k(0, h, d), 'stip')
    .t(k(l / 2, 0, 0), '6 cm', 0, 26, 'klein').t(k(l, 0, d / 2), '3 cm', 14, 14, 'klein', 'start').t(k(l, h / 2, d), '4 cm', 10, 0, 'klein', 'start');
  return b.klaar('Een balk van 6 cm lang, 3 cm breed en 4 cm hoog, scheef getekend.');
})();
F.uitslag = (function () {
  var b = Blad(9, 5, false), l = 3, d = 1.5, h = 2, r = function (x, y, w, hh, cls, naam, som) {
    b.vlak([[x, y], [x + w, y], [x + w, y + hh], [x, y + hh]], cls).t([x + w / 2, y + hh / 2], naam, 0, -12, 'klein').t([x + w / 2, y + hh / 2], som, 0, 12, 'klein'); };
  r(0, d, d, h, 'weg', 'links', '12'); r(d, d, l, h, 'vlak', 'voor', '24'); r(d + l, d, d, h, 'weg', 'rechts', '12'); r(2 * d + l, d, l, h, 'vlak', 'achter', '24');
  r(d, d + h, l, d, 'weg', 'boven', '18'); r(d, 0, l, d, 'weg', 'onder', '18');
  return b.klaar('De uitslag van de balk: zes rechthoeken. Voor en achter zijn 24 cm², links en rechts 12 cm², boven en onder 18 cm².', true);
})();
F.prisma = (function () {
  var b = Blad(9, 6.5, false), k = function (x, y, z) { return [1 + x + .5 * z, .8 + y + .32 * z]; }, a = 4, h = 3, L = 6;
  b.vlak([k(a, 0, 0), k(a, 0, L), k(0, h, L), k(0, h, 0)], 'weg').vlak([k(0, 0, 0), k(a, 0, 0), k(0, h, 0)])
    .lijn(k(0, 0, L), k(0, 0, 0), 'stip').lijn(k(0, 0, L), k(a, 0, L), 'stip').lijn(k(0, 0, L), k(0, h, L), 'stip').rh(k(0, 0, 0), [1, 0], [0, 1])
    .t(k(a / 2, 0, 0), '4 cm', 0, 26, 'klein').t(k(0, h / 2, 0), '3 cm', -10, 0, 'klein', 'end').t(k(a / 2, h / 2, 0), '5 cm', 14, -12, 'klein', 'start').t(k(a, 0, L / 2), '6 cm', 14, 14, 'klein', 'start');
  return b.klaar('Een prisma. De voorkant is een rechthoekige driehoek met zijden 3, 4 en 5 cm. Het prisma is 6 cm lang.');
})();
F.eenheden = Blad(6, 4, false)
  .vlak([[1, 1], [5, 1], [5, 3.5], [1, 3.5]]).rh([1, 1], [1, 0], [0, 1])
  .t([3, 1], '2 dm = 20 cm', 0, 26, 'klein').t([5, 2.25], '15 cm', 10, 0, 'klein', 'start')
  .klaar('Rechthoek van 2 dm bij 15 cm. 2 dm is 20 cm. De tekening is niet op schaal.');
F.akker = Blad(6, 4, false)
  .vlak([[1, 1], [5, 1], [5, 3.4], [1, 3.4]]).rh([1, 1], [1, 0], [0, 1])
  .t([3, 1], '500 m', 0, 26, 'klein').t([5, 2.2], '300 m', 10, 0, 'klein', 'start')
  .klaar('Een akker van 500 m bij 300 m. De tekening is niet op schaal.');
F.cirkel = Blad(8, 8).rond([4, 4], 3).lijn([1, 4], [7, 4], 'dik').lijn([4, 4], [4, 7], 'stip').stip([4, 4])
  .t([2.5, 4], 'd = 6 cm', 0, -22, 'klein').t([4, 5.6], 'r = 3 cm', 8, 0, 'klein', 'start').t([4, 4], 'M', 14, 18)
  .klaar('Cirkel met middelpunt M. De straal r is 3 cm, de diameter d is 6 cm.');
F.omtrek = Blad(8, 8).rond([4, 4], 3).rond([4, 4], 3, 'fill:none;stroke:var(--vak);stroke-width:5').lijn([1, 4], [7, 4], 'dik').stip([4, 4])
  .t([4, 4], 'd = 6 cm', 0, -22, 'klein').t([4, 7], 'omtrek', 0, -22, 'klein')
  .klaar('Cirkel met diameter 6 cm. De rand is dik getekend: dat is de omtrek.');
F.cirkelVk = Blad(8, 8).vlak([[1, 1], [7, 1], [7, 7], [1, 7]], 'weg').rond([4, 4], 3).geel([[4, 4], [7, 4], [7, 7], [4, 7]])
  .lijn([4, 1], [4, 7], 'stip').lijn([1, 4], [7, 4], 'stip').stip([4, 4])
  .t([5.5, 5.5], 'r × r').t([5.5, 4], '3 cm', 0, 18, 'klein')
  .klaar('Cirkel met straal 3 cm in een vierkant van vier vierkantjes van r × r. Eén vierkantje is geel.');
F.samen = (function () {
  var b = Blad(9, 6), arc = [];
  for (var i = 1; i < 40; i++) { var a = -Math.PI / 2 + Math.PI * i / 40; arc.push([6 + 2 * Math.cos(a), 3 + 2 * Math.sin(a)]); }
  b.vlak([[1, 1], [6, 1]].concat(arc, [[6, 5], [1, 5]])).lijn([6, 1], [6, 5], 'stip').lijn([6, 3], [8, 3], 'dik').stip([6, 3])
    .t([3.5, 3], '①').t([7, 3.9], '②').t([3.5, 1], '5 cm', 0, 26, 'klein').t([1, 3], '4 cm', -10, 0, 'klein', 'end').t([7, 3], '2 cm', 0, 20, 'klein');
  return b.klaar('Een rechthoek van 5 bij 4 cm met aan de rechterkant een halve cirkel met straal 2 cm.');
})();
F.huis = Blad(8, 7)
  .vlak([[1, 1], [7, 1], [7, 4], [4, 6], [1, 4]]).lijn([1, 4], [7, 4], 'stip').lijn([4, 6], [4, 4], 'stip').rh([4, 4], [1, 0], [0, 1])
  .t([1, 1], 'A', -16, 14).t([7, 1], 'B', 16, 14).t([7, 4], 'C', 16, 0).t([4, 6], 'D', 0, -20).t([1, 4], 'E', -16, 0)
  .t([4, 2.5], '①').t([5.3, 4.6], '②')
  .klaar('Vijfhoek ABCDE op roosterpapier, verdeeld in een rechthoek en een driehoek.');

PRESENTATIELAB.add({
  id: 'oppervlakte', vak: 'wiskunde', titel: 'Oppervlakte', jaren: [2],
  omschrijving: 'Oppervlakte van rechthoeken, driehoeken, parallellogrammen, andere vierhoeken (verdelen en inlijsten), cirkels, ruimtefiguren en samengestelde figuren. Met figuren die je op het bord kunt verslepen.',
  leerdoelen: [
    { id: 'rechthoek', t: 'Je kunt de oppervlakte van een rechthoek berekenen.', lab: [LAB + '?tab=oefen', 'Oefen in: Oppervlaktelab'] },
    { id: 'hoogte',    t: 'Je kunt bij een zijde van een driehoek de hoogte aanwijzen.', lab: [LAB + '?tab=uitleg', 'Bekijk de uitleg in: Oppervlaktelab'] },
    { id: 'driehoek',  t: 'Je kunt de oppervlakte van een driehoek berekenen.', lab: [LAB + '?tab=oefen', 'Oefen in: Oppervlaktelab'] },
    { id: 'stomp',     t: 'Je kunt de oppervlakte van een stomphoekige driehoek berekenen.' },
    { id: 'par',       t: 'Je kunt de oppervlakte van een parallellogram berekenen.' },
    { id: 'verdelen',  t: 'Je kunt de oppervlakte van een vierhoek berekenen met verdelen.' },
    { id: 'inlijsten', t: 'Je kunt de oppervlakte van een vierhoek berekenen met inlijsten.' },
    { id: 'omtrek',    t: 'Je kunt de omtrek van een cirkel berekenen.' },
    { id: 'cirkelopp', t: 'Je kunt de oppervlakte van een cirkel berekenen.' },
    { id: 'ruimte',    t: 'Je kunt de oppervlakte van een ruimtefiguur berekenen.' },
    { id: 'gemengd',   t: 'Je kunt de oppervlakte van een samengestelde figuur berekenen.' }
  ],
  dias: [

    /* ---------- 0. rechthoek ---------- */
    { ld: 'rechthoek', titel: 'Wat is oppervlakte?', stap: true,
      punten: ['De <b>oppervlakte</b> zegt hoe groot een vlak is.', 'Je meet in vierkante eenheden, zoals cm². Eén hokje van 1 cm bij 1 cm is 1 cm².', 'Deze rechthoek heeft 5 × 2 = 10 hokjes. De oppervlakte is 10 cm².'],
      regel: 'oppervlakte rechthoek = lengte × breedte',
      figuur: F.hokjes },
    { ld: 'rechthoek', titel: 'Eenheden gelijk maken', stap: true,
      punten: ['De lengte en de breedte moeten <b>dezelfde eenheid</b> hebben.', 'Reken eerst om: 2 dm = 20 cm.', '20 × 15 = 300 cm²'],
      figuur: F.eenheden },
    { ld: 'rechthoek', titel: 'm² en hectare', stap: true,
      punten: ['Grote oppervlakten geef je in m² of in <b>hectare</b> (ha).', '1 ha = 100 m × 100 m = 10.000 m².', 'Een akker van 500 m bij 300 m is 500 × 300 = 150.000 m². Dat is 15 ha.'],
      regel: '1 ha = 10.000 m²',
      figuur: F.akker },
    { ld: 'rechthoek', titel: 'Sleep de hoek',
      tekst: 'Maak de rechthoek groter en kleiner. Vergelijk de oppervlakte met de omtrek: dat zijn twee verschillende dingen.',
      live: vrij('rechthoek', 'Vrij proberen: rechthoek') },
    { ld: 'rechthoek', titel: 'Bereken',
      vraag: ['Een kamer is 4 m lang en 350 cm breed. Hoeveel m² is de vloer?', '350 cm = 3,5 m. 4 × 3,5 = 14 m².'] },
    { ld: 'rechthoek', titel: 'Bereken',
      vraag: ['Een strook grond is 6 m lang en 80 cm breed. Eén m² kost € 50. Wat kost de strook?', '80 cm = 0,8 m. 6 × 0,8 = 4,8 m². 4,8 × 50 = € 240.'] },

    /* ---------- 1. hoogte ---------- */
    { ld: 'hoogte', titel: 'Zijde en hoogte', stap: true,
      punten: ['Kies een zijde van de driehoek.', 'De <b>hoogte</b> loopt van het hoekpunt ertegenover recht naar die zijde.', 'De hoogte staat altijd <b>loodrecht</b> op de zijde. Bij elke zijde hoort een eigen hoogte.'],
      figuur: F.hoogtes },
    { ld: 'hoogte', titel: 'Welke lijn is de hoogte?',
      vraag: ['In driehoek ABC is CD een stippellijn naar zijde AB. Waaraan zie je of CD de hoogte bij zijde AB is?', 'CD moet loodrecht op AB staan. Je ziet dat aan het hokje van de rechte hoek bij D. Een schuine zijde zoals AC is nooit de hoogte bij AB.'] },

    /* ---------- 2. driehoek ---------- */
    { ld: 'driehoek', titel: 'De helft van een rechthoek', stap: true,
      punten: ['Teken een rechthoek om de driehoek.', 'De lengte van de rechthoek is de zijde. De breedte is de hoogte.', 'De driehoek vult precies de <b>helft</b> van de rechthoek.'],
      regel: 'oppervlakte driehoek = 0,5 × zijde × hoogte',
      figuur: F.driehoek },
    { ld: 'driehoek', titel: 'Reken het uit', stap: true,
      som: [['zijde AB = 6 cm', '', 'Kies een zijde.'], ['hoogte CD = 4 cm', '', 'Zoek de hoogte die erbij hoort.'], ['0,5 × 6 × 4', '', 'Vul de formule in.'], ['= 12 cm²', '', 'Vergeet de eenheid niet.']],
      figuur: F.driehoek },
    { ld: 'driehoek', titel: 'Sleep de punten',
      tekst: 'Sleep punt C opzij, op dezelfde hoogte. Voorspel eerst: wat gebeurt er met de oppervlakte?',
      live: vrij('driehoek', 'Vrij proberen: driehoek') },
    { ld: 'driehoek', titel: 'Bereken',
      vraag: ['Een driehoek heeft een zijde van 9 cm. De hoogte bij die zijde is 6 cm. Bereken de oppervlakte.', '0,5 × 9 × 6 = 27 cm².'],
      lab: [LAB + '?tab=oefen', 'Oefen dit in: Oppervlaktelab'] },
    { ld: 'driehoek', titel: 'Welke maten gebruik je?',
      vraag: ['Van een driehoek weet je: zijde PQ = 12 cm, zijde QR = 10 cm en de hoogte bij zijde PQ is 5 cm. Bereken de oppervlakte.', 'Je gebruikt zijde PQ en de hoogte die erbij hoort: 0,5 × 12 × 5 = 30 cm². Zijde QR heb je niet nodig.'] },

    /* ---------- 3. stomp ---------- */
    { ld: 'stomp', titel: 'De hoogte ligt buiten de driehoek', stap: true,
      punten: ['Deze driehoek heeft een <b>stompe hoek</b> bij B.', 'De hoogte uit C komt niet op zijde AB uit.', 'Maak zijde AB langer met een stippellijn. Teken de hoogte loodrecht op die lijn.'],
      figuur: F.stomp },
    { ld: 'stomp', titel: 'De zijde blijft AB', stap: true,
      punten: ['Het stuk BD is alleen een <b>hulplijn</b>. Het hoort niet bij de driehoek.', 'Je rekent met zijde AB = 4 cm, niet met AD = 6 cm.', 'De formule blijft hetzelfde: 0,5 × 4 × 3 = 6 cm².'],
      figuur: F.stomp },
    { ld: 'stomp', titel: 'Bereken',
      vraag: ['Driehoek KLM is stomphoekig. Zijde KL is 7 cm. Je verlengt KL met 3 cm om de hoogte te tekenen. De hoogte is 4 cm. Bereken de oppervlakte.', '0,5 × 7 × 4 = 14 cm². Het verlengde stuk van 3 cm telt niet mee.'] },

    /* ---------- 4. parallellogram ---------- */
    { ld: 'par', titel: 'Maak er een rechthoek van', stap: true,
      punten: ['Kies een zijde, hier AB. De hoogte DE staat loodrecht op AB.', 'Knip het driehoekje links af. Schuif het naar rechts, in het gestippelde stuk.', 'Je krijgt een rechthoek met dezelfde zijde en dezelfde hoogte.'],
      regel: 'oppervlakte parallellogram = zijde × hoogte',
      figuur: F.par },
    { ld: 'par', titel: 'Reken het uit', stap: true,
      som: [['zijde AB = 5 cm', '', ''], ['hoogte DE = 4 cm', '', 'De schuine zijde AD is niet de hoogte.'], ['5 × 4 = 20 cm²', '', 'Geen 0,5: die hoort bij een driehoek.']],
      figuur: F.par },
    { ld: 'par', titel: 'Maak het schever',
      tekst: 'Sleep punt D opzij. De zijde en de hoogte blijven gelijk. Wat doet de oppervlakte?',
      live: vrij('par', 'Vrij proberen: parallellogram') },
    { ld: 'par', titel: 'Bereken',
      vraag: ['Een parallellogram heeft een zijde van 8 cm en een schuine zijde van 6 cm. De hoogte bij de zijde van 8 cm is 5 cm. Bereken de oppervlakte.', '8 × 5 = 40 cm². De schuine zijde van 6 cm heb je niet nodig.'] },

    /* ---------- 5. verdelen ---------- */
    { ld: 'verdelen', titel: 'Verdelen', stap: true,
      tekst: 'Voor dit trapezium heb je geen formule. Verdeel het in figuren die je wel kunt berekenen. Eén hokje is 1 cm.',
      som: [['① 0,5 × 2 × 4 = 4 cm²', '', 'driehoek'], ['② 3 × 4 = 12 cm²', '', 'rechthoek'], ['③ 0,5 × 1 × 4 = 2 cm²', '', 'driehoek'], ['4 + 12 + 2 = 18 cm²', '', 'Tel de delen op.']],
      figuur: F.trap },
    { ld: 'verdelen', titel: 'Vlieger en ruit', stap: true,
      tekst: 'Een vlieger of ruit verdeel je langs een diagonaal in twee driehoeken. Diagonaal KM is de zijde van allebei.',
      som: [['KM = 6 cm', '', ''], ['① 0,5 × 6 × 2 = 6 cm²', '', 'driehoek KMN'], ['② 0,5 × 6 × 4 = 12 cm²', '', 'driehoek KLM'], ['6 + 12 = 18 cm²', '', 'Tel de delen op.']],
      figuur: F.vlieger },
    { ld: 'verdelen', titel: 'Bereken',
      vraag: ['Een trapezium bestaat uit een rechthoek van 5 bij 3 cm met links en rechts een rechthoekige driehoek. De driehoeken zijn 2 cm breed en 3 cm hoog. Bereken de oppervlakte.', 'Rechthoek: 5 × 3 = 15 cm². Elke driehoek: 0,5 × 2 × 3 = 3 cm². Samen: 15 + 3 + 3 = 21 cm².'] },

    /* ---------- 6. inlijsten ---------- */
    { ld: 'inlijsten', titel: 'Inlijsten', stap: true,
      punten: ['Deze vierhoek staat scheef op het rooster. Verdelen lukt niet goed.', 'Teken een <b>rechthoek om de vierhoek</b>. Dat heet inlijsten.', 'In de hoeken zitten vier rechthoekige driehoeken. Die kun je berekenen.', 'vierhoek = rechthoek − de vier driehoeken'],
      figuur: F.lijst },
    { ld: 'inlijsten', titel: 'Reken het uit', stap: true,
      som: [['6 × 4 = 24 cm²', '', 'rechthoek eromheen'], ['① 0,5 × 2 × 2 = 2', '', ''], ['② 0,5 × 4 × 1 = 2', '', ''], ['③ 0,5 × 2 × 3 = 3', '', ''], ['④ 0,5 × 4 × 2 = 4', '', ''], ['24 − 2 − 2 − 3 − 4', '', 'Trek de driehoeken van de rechthoek af.'], ['= 13 cm²', '', '']],
      figuur: F.lijst },
    { ld: 'inlijsten', titel: 'Sleep de hoekpunten',
      tekst: 'De rechthoek blijft even groot. Sleep een hoekpunt en kijk welke driehoeken veranderen.',
      live: vrij('lijst', 'Vrij proberen: vierhoek inlijsten', 600) },
    { ld: 'inlijsten', titel: 'Verdelen of inlijsten?',
      vraag: ['Wanneer kies je voor inlijsten en niet voor verdelen?', 'Als de figuur scheef op het rooster staat. Bij verdelen krijg je dan delen waarvan je de zijde en de hoogte niet kunt aflezen. De driehoeken in de hoeken van de rechthoek kun je wel berekenen.'] },

    /* ---------- cirkel: omtrek ---------- */
    { ld: 'omtrek', titel: 'Straal en diameter', stap: true,
      punten: ['De <b>straal</b> r gaat van het middelpunt M naar de rand.', 'De <b>diameter</b> d gaat door M, van rand tot rand.', 'De diameter is twee keer de straal: d = 2 × r.'],
      figuur: F.cirkel },
    { ld: 'omtrek', titel: 'De omtrek van een cirkel', stap: true,
      punten: ['De omtrek is de lengte van de rand.', 'Bij cirkels reken je met het getal <b>π</b> (pi). π is ongeveer 3,14.'],
      regel: 'omtrek cirkel = π × diameter',
      figuur: F.omtrek },
    { ld: 'omtrek', titel: 'Reken het uit', stap: true,
      som: [['diameter = 6 cm', '', ''], ['π × 6', '', 'Gebruik de π-knop van je rekenmachine.'], ['= 18,849...', '', ''], ['≈ 18,8 cm', '', 'Rond af zoals de opgave vraagt.']],
      figuur: F.omtrek },
    { ld: 'omtrek', titel: 'Maak de cirkel groter',
      tekst: 'Sleep het punt op de rand. Wat gebeurt er met de omtrek als de straal twee keer zo groot wordt?',
      live: vrij('cirkel', 'Vrij proberen: cirkel', 600) },
    { ld: 'omtrek', titel: 'Bereken',
      vraag: ['Een fietswiel heeft een straal van 35 cm. Bereken de omtrek. Rond af op één decimaal.', 'De diameter is 2 × 35 = 70 cm. π × 70 = 219,911... ≈ 219,9 cm.'] },

    /* ---------- cirkel: oppervlakte ---------- */
    { ld: 'cirkelopp', titel: 'De oppervlakte van een cirkel', stap: true,
      punten: ['Om de cirkel past een vierkant van vier vierkantjes van r × r.', 'De cirkel is iets meer dan drie van die vierkantjes.', 'Precies is het π × r × r.'],
      regel: 'oppervlakte cirkel = π × straal × straal',
      figuur: F.cirkelVk },
    { ld: 'cirkelopp', titel: 'Reken het uit', stap: true,
      som: [['straal = 3 cm', '', ''], ['π × 3 × 3', '', ''], ['= 28,274...', '', ''], ['≈ 28,3 cm²', '', 'Rond af zoals de opgave vraagt.']],
      figuur: F.cirkelVk },
    { ld: 'cirkelopp', titel: 'Bereken',
      vraag: ['Een rond tafelblad heeft een diameter van 1,2 m. Bereken de oppervlakte. Rond af op twee decimalen.', 'De straal is 1,2 : 2 = 0,6 m. π × 0,6 × 0,6 = 1,130... ≈ 1,13 m².'] },
    { ld: 'cirkelopp', titel: 'Let op',
      vraag: ['Welke fout maak je snel bij de oppervlakte van een cirkel?', 'Je rekent met de diameter in plaats van de straal. Dan wordt de uitkomst vier keer te groot. Halveer de diameter eerst.'] },

    /* ---------- 7. ruimtefiguren ---------- */
    { ld: 'ruimte', titel: 'De buitenkant', stap: true,
      punten: ['De <b>oppervlakte van een ruimtefiguur</b> is de oppervlakte van de hele buitenkant.', 'Je berekent elk zijvlak. Daarna tel je alles op.', 'Een balk heeft zes zijvlakken. Elk zijvlak is een rechthoek.'],
      figuur: F.balk },
    { ld: 'ruimte', titel: 'De uitslag van de balk', stap: true,
      som: [['2 × 6 × 4 = 48 cm²', '', 'voor en achter'], ['2 × 3 × 4 = 24 cm²', '', 'links en rechts'], ['2 × 6 × 3 = 36 cm²', '', 'boven en onder'], ['48 + 24 + 36 = 108 cm²', '', 'Tel alle zijvlakken op.']],
      figuur: F.uitslag },
    { ld: 'ruimte', titel: 'Kies zelf de maten',
      tekst: 'Verander de lengte, breedte en hoogte. Bekijk ook de uitslag.',
      live: vrij('balk', 'Vrij proberen: balk', 600) },
    { ld: 'ruimte', titel: 'Prisma', stap: true,
      tekst: 'Dit prisma heeft twee driehoeken en drie rechthoeken.',
      som: [['0,5 × 4 × 3 = 6 cm²', '', 'driehoek: die komt twee keer voor'], ['4 × 6 = 24 cm²', '', 'rechthoek onder'], ['3 × 6 = 18 cm²', '', 'rechthoek achter'], ['5 × 6 = 30 cm²', '', 'schuine rechthoek'], ['2 × 6 + 24 + 18 + 30', '', ''], ['= 84 cm²', '', 'Tel alle zijvlakken op.']],
      figuur: F.prisma },
    { ld: 'ruimte', titel: 'Bereken',
      vraag: ['Een kubus heeft ribben van 5 cm. Bereken de oppervlakte.', 'Eén zijvlak: 5 × 5 = 25 cm². Een kubus heeft zes zijvlakken: 6 × 25 = 150 cm².'] },
    { ld: 'ruimte', titel: 'Bereken',
      vraag: ['Een piramide heeft een vierkant grondvlak van 6 bij 6 cm. De vier zijvlakken zijn driehoeken met een hoogte van 8 cm. Bereken de oppervlakte.', 'Grondvlak: 6 × 6 = 36 cm². Eén driehoek: 0,5 × 6 × 8 = 24 cm². Samen: 36 + 4 × 24 = 132 cm².'],
      lab: [LAB + '?tab=oefen', 'Oefen dit in: Oppervlaktelab'] },

    /* ---------- gemengd ---------- */
    { ld: 'gemengd', titel: 'Rechthoek met een halve cirkel', stap: true,
      tekst: 'Verdeel de figuur in delen die je wel kunt berekenen. Eén hokje is 1 cm.',
      som: [['① 5 × 4 = 20 cm²', '', 'rechthoek'], ['② 0,5 × π × 2 × 2', '', 'halve cirkel: de straal is de helft van 4 cm'], ['= 6,283... ≈ 6,3 cm²', '', ''], ['20 + 6,3 = 26,3 cm²', '', 'Tel de delen op.']],
      figuur: F.samen },
    { ld: 'gemengd', titel: 'Vijfhoek', stap: true,
      tekst: 'Lijn EC verdeelt de vijfhoek in een rechthoek en een driehoek. Eén hokje is 1 cm.',
      som: [['① 6 × 3 = 18 cm²', '', 'rechthoek'], ['② 0,5 × 6 × 2 = 6 cm²', '', 'driehoek: zijde EC, hoogte 2 cm'], ['18 + 6 = 24 cm²', '', 'Tel de delen op.']],
      figuur: F.huis },
    { ld: 'gemengd', titel: 'Bereken',
      vraag: ['Een akker is 1,5 km lang en 400 m breed. Hoeveel hectare is de akker?', '1,5 km = 1500 m. 1500 × 400 = 600.000 m². 600.000 : 10.000 = 60 ha.'] },
    { ld: 'gemengd', titel: 'Bereken',
      vraag: ['Een vierkant heeft een omtrek van 36 cm. Bereken de oppervlakte.', 'De zijde is 36 : 4 = 9 cm. De oppervlakte is 9 × 9 = 81 cm².'],
      lab: [LAB + '?tab=oefen', 'Oefen dit in: Oppervlaktelab'] }
  ]
});
})();
