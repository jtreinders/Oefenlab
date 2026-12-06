/* Ademhalingslab – de plaat van het ademhalingsstelsel, gebouwd op de tekening van Mariana Ruiz Villarreal (LadyofHats),
   Wikimedia Commons, publiek domein. De tekening is opgesplitst in drie lagen (achtergrond, longen, middenrif):
   ademhaling-plaat-achter.webp, -longen.webp en -middenrif.webp. Zie bronnen/ademhaling/README.md.
   Eigen werk erbovenop: ribben en tussenribspieren (een laag die je kunt uitzetten), hart, ademcentrum, halsslagader,
   luchtdeeltjes, klikvlakken en namen.
   De namen en uitleg van de onderdelen staan in ademhaling-plaat.js (ADEMPLAAT.D). ADEMPLAAT2.maak(doos, opt) → api. */
(function () {
'use strict';
var TK = window.TK, D = window.ADEMPLAAT.D, VOLGORDE = window.ADEMPLAAT.VOLGORDE;

/* ---------- vaste maten (in de eenheden van de tekening) ---------- */
var VB = [-50, 44, 640, 661];                 // viewBox
var IMG = [30, 44, 535, 661];                 // plek van de lagen
var CX = 258, TOP = 300;                      // vast punt bij het groter worden van de longen
var CARINA = [257, 408];
var MRBODEM = 690;                            // onderkant van het middenrif: vast punt bij platter worden
var EINDEN = [
  [[236, 425], [205, 410], [175, 385]], [[236, 425], [200, 450], [158, 470]], [[236, 426], [222, 470], [190, 520]], [[240, 440], [235, 500], [222, 545]],
  [[280, 425], [312, 410], [345, 380]], [[280, 425], [322, 452], [372, 470]], [[281, 427], [305, 480], [340, 530]]
].map(function (t) { return [CARINA].concat(t); });
var NEUSROUTE = [[116, 166], [142, 160], [175, 146], [215, 138], [245, 148], [252, 175], [250, 210], [246, 240], [238, 268], [240, 292], [246, 345], [254, 395]];
var MONDROUTE = [[136, 210], [162, 206], [195, 212], [228, 222], [246, 234], [242, 252], [238, 268], [240, 292], [246, 345], [254, 395]];
var STOF = [[158, 153], [178, 146], [200, 150], [222, 142], [238, 152], [190, 157]];

function P(a) { return 'M' + a.map(function (p) { return p[0] + ' ' + p[1]; }).join(' L'); }
function Z(a) { return P(a) + ' Z'; }
function T(x, y, s, a, c) { return '<text x="' + x + '" y="' + y + '"' + (a ? ' text-anchor="' + a + '"' : '') + (c ? ' class="' + c + '"' : '') + '>' + s + '</text>'; }
function deel(id, inhoud, hit, soort) {
  return '<g class="ad-deel" data-id="' + id + '">' + inhoud + '<path class="ad-hit ' + (soort || 'lijn') + '" d="' + hit + '"/></g>';
}
function beeld(naam) { return '<image href="ademhaling-plaat-' + naam + '.webp" x="' + IMG[0] + '" y="' + IMG[1] + '" width="' + IMG[2] + '" height="' + IMG[3] + '"/>'; }

/* klikvlakken van de delen die in de tekening zelf staan */
var HIT = {
  neusholte: [Z([[138, 166], [150, 122], [200, 112], [246, 118], [258, 150], [250, 168], [200, 168], [160, 172]]), 'vlak'],
  mondholte: [Z([[176, 190], [196, 184], [236, 186], [242, 214], [236, 246], [200, 248], [178, 232]]), 'vlak'],
  keelholte: [Z([[240, 168], [262, 168], [266, 238], [258, 262], [236, 262], [242, 214]]), 'vlak'],
  strotklepje: [Z([[225, 254], [232, 241], [245, 233], [251, 238], [240, 250], [230, 258]]), 'vlak'],
  strottenhoofd: [Z([[222, 262], [242, 256], [252, 264], [254, 296], [238, 302], [222, 292]]), 'vlak'],
  luchtpijp: ['M245 304 L252 402', 'lijn'],
  slokdarm: ['M259 252 L262 310', 'lijn'],
  longen: [Z([[108, 562], [110, 440], [140, 352], [190, 318], [228, 330], [234, 412], [222, 470], [240, 562]]) + ' ' + Z([[276, 562], [272, 420], [282, 330], [320, 318], [380, 350], [410, 450], [412, 562]]), 'vlak'],
  bronchien: [EINDEN.map(function (e) { return P(e.slice(0, 3)); }).join(' '), 'lijn'],
  middenrif: [Z([[108, 578], [150, 562], [240, 570], [268, 556], [300, 566], [400, 560], [412, 600], [386, 688], [330, 640], [268, 590], [200, 650], [138, 690], [106, 620]]), 'vlak'],
  longblaasjes: [Z([[316, 68], [533, 68], [533, 258], [316, 258]]), 'vlak']
};

/* namen met een lijntje: [tekst, x, y, punt, id, anker] */
var NAMEN = [
  ['neusholte', -44, 140, [178, 146]], ['mondholte', -44, 214, [204, 216]], ['keelholte', -44, 262, [244, 232]],
  ['strotklepje', -44, 290, [238, 246]], ['strottenhoofd', -44, 316, [240, 282]],
  ['luchtpijp', -44, 342, [246, 336]], ['ribben', -44, 372, [126, 384]], ['bronchiën', -44, 430, [222, 436], 'bronchien'],
  ['longen', -44, 488, [150, 488]], ['tussenribspieren', -44, 540, [116, 523]], ['middenrif', -44, 630, [150, 640]],
  ['ademcentrum', 296, 58, [272, 144]], ['halsslagader', 586, 300, [274, 278], null, 'end'], ['slokdarm', 586, 328, [261, 300], null, 'end'],
  ['longblaasjes', 586, 272, [520, 238], null, 'end'], ['hart', 586, 600, [304, 528], null, 'end']
];

/* ribben en tussenribspieren (eigen tekening), vóór de longen */
function ribPad(i, kant) {
  var y = 336 + i * 27, half = 112 + 9 * Math.min(i, 5), x0 = i < 7 ? 8 : 8 + (i - 6) * 26, k = kant;
  var a = CX + k * x0, b = CX + k * half;
  return 'M' + a + ' ' + (y + (i < 7 ? 0 : -6)) + ' C' + (CX + k * (x0 + 40)) + ' ' + (y - 10) + ' ' + (CX + k * (half - 34)) + ' ' + (y - 22) + ' ' + (b - k * 2) + ' ' + (y + 2) +
    ' C' + (b + k * 8) + ' ' + (y + 14) + ' ' + (b + k * 9) + ' ' + (y + 30) + ' ' + (b + k * 6) + ' ' + (y + 44);
}

function svg(opt) {
  opt = opt || {};
  var s = '<svg class="plaat ad-plaat ad-plaat2" viewBox="' + VB.join(' ') + '" role="img" aria-label="Het ademhalingsstelsel. Bovenaan het hoofd van opzij, met de neusholte, de mondholte en de keelholte. Daaronder de luchtpijp. In de borst splitst de luchtpijp zich in twee bronchiën, die zich vertakken in de twee longen. Rechtsboven een vergroting van de longblaasjes met haarvaten. Onder de longen ligt het middenrif. Over de longen liggen de ribben met de tussenribspieren.">';
  s += '<defs><mask id="ad-gatmask"><rect x="-60" y="30" width="700" height="700" fill="#fff"/><g class="ad-gaten" fill="#000" stroke="#000" stroke-width="22" stroke-linecap="round" stroke-linejoin="round"></g></mask></defs>';
  s += beeld('achter');
  /* ademcentrum en halsslagader */
  s += deel('ademcentrum', '<ellipse class="ad-vorm" cx="272" cy="144" rx="9" ry="14" fill="#c9a8e0" stroke="#6d4a8a" stroke-width="1.5" opacity=".9"/><circle cx="272" cy="144" r="3.5" fill="#6d4a8a"/>', 'M262 128 L282 128 L282 160 L262 160 Z', 'vlak');
  s += deel('halsslagader', '<path class="ad-vorm" d="M276 250 C276 270 274 290 276 312" fill="none" stroke="#c0262d" stroke-width="4" stroke-linecap="round"/><circle cx="275" cy="278" r="4.5" fill="#fff" stroke="#c0262d" stroke-width="2"/>', 'M276 250 L276 312');
  s += '<g class="ad-longen">' + beeld('longen') + '</g>';
  /* hart: tussen de longen, iets naar links; half doorzichtig zodat de longen zichtbaar blijven */
  s += deel('hart', '<path class="ad-vorm" d="M262 476 C262 456 290 450 304 462 C320 450 346 458 344 484 C340 516 308 540 290 552 C270 538 262 506 262 476 Z" fill="#c9625b" fill-opacity=".72" stroke="#8f3a34" stroke-width="1.5"/>', 'M262 476 C262 456 290 450 304 462 C320 450 346 458 344 484 C340 516 308 540 290 552 C270 538 262 506 262 476 Z', 'vlak');
  s += '<g class="ad-mrlaag">' + beeld('middenrif') + '</g>';
  /* sluier voor het markeren van delen (hl): alles wordt lichter, behalve de gekozen delen */
  s += '<rect class="ad-sluier" x="-60" y="30" width="700" height="700" fill="#fbfcfe" opacity="0" mask="url(#ad-gatmask)"/>';
  /* ribben */
  var rib = '', spier = '', ribHit = '', spHit = '';
  for (var i = 0; i < 9; i++) [-1, 1].forEach(function (k) {
    var d = ribPad(i, k); rib += '<path d="' + d + '"/>'; ribHit += d + ' ';
    if (i < 8) {
      var y = 336 + i * 27;
      for (var m = 0; m < 4; m++) {
        var x = CX + k * (40 + m * 22 + i * 2), yy = y + 2 - m * 3 + (m > 2 ? 6 : 0);
        var sp = 'M' + x + ' ' + (yy + 4) + ' L' + (x + k * 8) + ' ' + (yy + 20);
        spier += '<path d="' + sp + '"/>'; spHit += sp + ' ';
      }
    }
  });
  var borstbeen = 'M252 324 C252 318 264 318 264 324 L265 506 C265 514 251 514 251 506 Z';
  s += '<g class="ad-borstkas">' +
    deel('tussenribspieren', '<g class="ad-vorm" fill="none" stroke="#c4574c" stroke-width="2.2" stroke-linecap="round" opacity=".65">' + spier + '</g>', spHit) +
    deel('ribben', '<g class="ad-vorm"><path d="' + borstbeen + '" fill="#f6eedd" stroke="#a89470" stroke-width="1.2" opacity=".6"/><g fill="none" stroke-linecap="round"><g stroke="#a89470" stroke-width="7" opacity=".4">' + rib + '</g><g stroke="#f6eedd" stroke-width="4.6" opacity=".75">' + rib + '</g></g></g>', ribHit + borstbeen) + '</g>';
  /* klikvlakken voor de delen uit de tekening */
  var vast = '', long = '', mr = '';
  Object.keys(HIT).forEach(function (id) {
    var h = deel(id, '', HIT[id][0], HIT[id][1]);
    if (id === 'longen' || id === 'bronchien' || id === 'luchtpijp') long += h; else if (id === 'middenrif') mr += h; else vast += h;
  });
  s += vast + '<g class="ad-longhit">' + long + '</g><g class="ad-mrhit">' + mr + '</g>';
  /* meter: lucht in de longen */
  s += '<g class="ad-meter"> <rect x="520" y="540" width="22" height="120" rx="6" fill="#fff" stroke="var(--ol-line)" stroke-width="2"/><rect class="ad-meterw" x="523" y="543" width="16" height="0" rx="4" fill="#7fb3e0"/>' +
    T(531, 676, 'lucht in', 'middle', 'ad-klein') + T(531, 690, 'de longen', 'middle', 'ad-klein') + '</g>';
  /* namen */
  var nm = '';
  NAMEN.forEach(function (n) {
    var id = n[4] || n[0], anker = n[5] || 'start', tx = n[1], ty = n[2], p = n[3];
    var lx = anker === 'end' ? tx - (n[0].length * 7.4 + 6) : tx + n[0].length * 7.4 + 6;
    if (id === 'ademcentrum') lx = tx - 4;
    nm += '<g class="ad-lbl" data-voor="' + id + '"><path d="M' + lx.toFixed(0) + ' ' + (ty - 5) + ' L' + p[0] + ' ' + p[1] + '" stroke="var(--ol-ink)" stroke-width="1" fill="none"/><circle cx="' + p[0] + '" cy="' + p[1] + '" r="2.5" fill="var(--ol-ink)"/>' +
      T(tx, ty, n[0], anker, 'ad-vnaam halo') + '</g>';
  });
  s += '<g class="ad-namen" pointer-events="none">' + nm + '</g>';  // namen en stipjes houden geen klik tegen
  s += '<g class="ad-stof" pointer-events="none"></g><g class="ad-lucht" pointer-events="none"></g></svg>';  // deeltjes houden geen klik tegen
  return s;
}

function maak(doos, opt) {
  opt = opt || {};
  doos.innerHTML = TK.uniek(svg(opt));
  var el = doos.querySelector('svg'), api = {svg: el};
  var q = function (s) { return el.querySelector(s); };
  var longen = q('.ad-longen'), longhit = q('.ad-longhit'), mrlaag = q('.ad-mrlaag'), mrhit = q('.ad-mrhit'), borst = q('.ad-borstkas');
  var meter = q('.ad-meterw'), luchtLaag = q('.ad-lucht'), stofLaag = q('.ad-stof'), sluier = q('.ad-sluier'), gaten = q('.ad-gaten');
  var modus = opt.modus || 'borst', via = opt.via || 'neus', luchtAan = opt.lucht !== false, tempo = opt.tempo || 1;
  el.classList.toggle('zonder-namen', opt.namen === false);
  if (opt.ribben === false) borst.style.display = 'none';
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
  /* markeren: een lichte sluier over alles, met gaten op de plek van de gekozen delen uit de tekening */
  var hl = null;
  function tekenGaten() {
    if (!hl || !hl.length) { sluier.setAttribute('opacity', '0'); gaten.innerHTML = ''; return; }
    sluier.setAttribute('opacity', '.68');
    var lt = longen.getAttribute('transform') || '', mt = mrlaag.getAttribute('transform') || '';
    gaten.innerHTML = hl.filter(function (id) { return HIT[id]; }).map(function (id) {
      var h = HIT[id], tr = (id === 'longen' || id === 'bronchien' || id === 'luchtpijp') ? lt : id === 'middenrif' ? mt : '';
      return '<path d="' + h[0] + '"' + (h[1] === 'vlak' ? ' stroke-width="4"' : ' fill="none"') + (tr ? ' transform="' + tr + '"' : '') + '/>';
    }).join('');
  }
  api.markeer = function (ids) {
    hl = ids && ids.length ? ids : null;
    el.classList.toggle('dim', !!hl);
    Array.prototype.forEach.call(el.querySelectorAll('.ad-deel'), function (g) { g.classList.toggle('aan', !!hl && hl.indexOf(g.dataset.id) >= 0); });
    tekenGaten();
  };
  if (opt.hl) api.markeer(opt.hl);
  api.namen = function (aan) { el.classList.toggle('zonder-namen', !aan); };
  api.ribben = function (aan) { borst.style.display = aan ? '' : 'none'; };

  /* de stand van de ademhaling: a = 0 (uitgeademd) … 1 (ingeademd) */
  var sx = 1, sy = 1;
  function zet(a) {
    var b = modus === 'borst' ? a : 0, k = modus === 'buik' ? a : 0;
    sx = 1 + 0.06 * b + 0.012 * k; sy = 1 + 0.015 * b + 0.065 * k;
    var lt = 'translate(' + CX + ' ' + TOP + ') scale(' + sx.toFixed(4) + ' ' + sy.toFixed(4) + ') translate(' + (-CX) + ' ' + (-TOP) + ')';
    longen.setAttribute('transform', lt); longhit.setAttribute('transform', lt);
    var mt = 'translate(0 ' + MRBODEM + ') scale(1 ' + (1 - 0.13 * k - 0.025 * b).toFixed(4) + ') translate(0 ' + (-MRBODEM) + ')';
    mrlaag.setAttribute('transform', mt); mrhit.setAttribute('transform', mt);
    borst.setAttribute('transform', 'translate(' + CX + ' ' + TOP + ') scale(' + (1 + 0.055 * b).toFixed(4) + ' 1) translate(' + (-CX) + ' ' + (-TOP - 7 * b).toFixed(2) + ')');
    var h = 114 * (0.35 + 0.65 * a); meter.setAttribute('height', h.toFixed(1)); meter.setAttribute('y', (657 - h).toFixed(1));
    if (hl) tekenGaten();
  }
  function inLong(p) { return p[1] > TOP ? [CX + (p[0] - CX) * sx, TOP + (p[1] - TOP) * sy] : p; }
  var N = 14, deeltjes = [];
  function bouwLucht() {
    var basis = via === 'mond' ? MONDROUTE : NEUSROUTE;
    deeltjes = [];
    for (var i = 0; i < N; i++) deeltjes.push({pad: basis.concat(EINDEN[i % EINDEN.length]), s: i / N * 0.55});
    luchtLaag.innerHTML = deeltjes.map(function () { return '<circle r="4.6" stroke="#fff" stroke-width="1.4"/>'; }).join('');
    stofLaag.innerHTML = via === 'neus' ? STOF.map(function (p) { return '<circle class="ad-stofje" cx="' + p[0] + '" cy="' + p[1] + '" r="2.4"/>'; }).join('') : '';
  }
  function plaatsLucht(a, inademen) {
    var els = luchtLaag.children;
    deeltjes.forEach(function (d, i) {
      var f = inademen ? TK.klem(a * 1.6 - d.s) : 1 - TK.klem((1 - a) * 1.6 - d.s);
      var zicht = luchtAan && f > 0.01 && f < 0.985;
      els[i].style.display = zicht ? '' : 'none';
      if (!zicht) return;
      var p = inLong(TK.opLijn(d.pad, f));
      els[i].setAttribute('cx', p[0].toFixed(1)); els[i].setAttribute('cy', p[1].toFixed(1));
      els[i].setAttribute('fill', inademen ? '#e8343c' : '#4a4a4a');
    });
  }
  bouwLucht();
  var IN = 2.4, UIT = 3.0;
  function fase(t) {
    var per = IN + UIT, x = ((t * tempo) % per + per) % per;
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
  api.punt = function (id) {
    var P2 = {neusholte: [196, 148], mondholte: [210, 216], keelholte: [252, 205], strotklepje: [238, 246], strottenhoofd: [240, 282], luchtpijp: [245, 340], slokdarm: [261, 290], bronchien: inLong([232, 428]), longen: inLong([168, 470]),
      longblaasjes: [420, 150], middenrif: [258, 610], bloed: [478, 172], ribben: [140, 372], tussenribspieren: [400, 470], ademcentrum: [272, 144], halsslagader: [276, 278], hart: [300, 520]};
    return P2[id];
  };
  zet(0);
  if (opt.stil) { tick(0.6); api.stop = function () {}; }
  else { api.sp = TK.speler(opt.knopDoos || doos, tick, {stil: 1.6, knop: opt.knop}); api.stop = function () { api.sp.stop(); }; }
  return api;
}

window.ADEMPLAAT2 = {D: D, VOLGORDE: VOLGORDE, maak: maak, svg: svg};
})();
