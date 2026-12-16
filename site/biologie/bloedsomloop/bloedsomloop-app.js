/* Bloedsomlooplab – de app: tabbladen, niveau, uitleg, vrij proberen en oefenen.
   Voortgang en keuzes alleen in localStorage (voorvoegsel bloedsomloop_). */
(function () {
'use strict';
var PL = window.PLAAT, TK = window.TK, F = TK.fig, U = window.UITLEG, V = window.VRAGEN;
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function lees(k, d) { try { var v = localStorage.getItem('bloedsomloop_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
function bewaar(k, v) { try { localStorage.setItem('bloedsomloop_' + k, JSON.stringify(v)); } catch (e) { /* geblokkeerd: dan maar niet onthouden */ } }
function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function fb(soort, oordeel, tekst) {
  var ic = {goed: '✓', fout: '✗', hint: '!', info: 'i'}[soort];
  return '<div class="ol-feedback is-' + soort + '" role="status"><span class="ol-fb-icon" aria-hidden="true">' + ic + '</span><p><b>' + oordeel + '</b>' + (tekst ? ' ' + tekst : '') + '</p></div>';
}
var NIVNAAM = {bb: 'BB', k: 'Kader', tl: 'TL', vwo: 'vwo'};
/* past iets bij het gekozen niveau? lijst = 'k tl' enzovoort (leeg = altijd). Vwo krijgt alles van tl, plus wat alleen voor vwo is. */
function pastLijst(lijst) { if (!lijst) return true; var a = lijst.split(' '); return a.indexOf(niv) >= 0 || (niv === 'vwo' && a.indexOf('tl') >= 0); }
/* paragraafnummer: het kgt-boek heeft hoofdstuk 8, het vwo-boek hoofdstuk 9 */
function nrVan(o) { return niv === 'vwo' ? (o.nrVwo != null ? o.nrVwo : o.nr.replace(/^8\./, '9.')) : o.nr; }
function ondZichtbaar(o) { return pastLijst(o.niv); }

/* ================= niveau ================= */
var urlKeuze = new URLSearchParams(location.search);
var niv = urlKeuze.get('niveau') || lees('niveau', 'tl');
if (!NIVNAAM[niv]) niv = 'tl';
var opNiveau = [];
function zetNiveau(n, stil) {
  niv = n; bewaar('niveau', n);
  $$('#niveau button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.niv === n ? 'true' : 'false'); });
  if (!stil) opNiveau.forEach(function (f) { f(); });
}
$$('#niveau button').forEach(function (b) { b.addEventListener('click', function () { zetNiveau(b.dataset.niv); }); });
zetNiveau(niv, true);

/* ================= tabbladen ================= */
var TABS = ['oefenen', 'vrij', 'uitleg'], opTab = {};
function zetTab(t, focus) {
  TABS.forEach(function (x) {
    var knop = $('#tab-' + x), p = $('#p-' + x), aan = x === t;
    knop.setAttribute('aria-selected', aan ? 'true' : 'false'); knop.tabIndex = aan ? 0 : -1; p.hidden = !aan;
  });
  bewaar('tab', t);
  if (focus) $('#tab-' + t).focus();
  if (opTab[t]) opTab[t]();
}
TABS.forEach(function (x, i) {
  var k = $('#tab-' + x);
  k.addEventListener('click', function () { zetTab(x); });
  k.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); zetTab(TABS[(i + (e.key === 'ArrowRight' ? 1 : 2)) % 3], true); }
  });
});

/* ================= het schema (plaat) ================= */
/* opt: niv, klik(id), namen, nummers, stroom ('alles'|'klein'|'groot'|null), hl:[ids], knop (afspeelknop) */
function maakPlaat(doos, opt) {
  opt = opt || {};
  var n = opt.niv || niv, hv = opt.hart === 'echt' ? 'echt' : 'schema';
  doos.innerHTML = TK.uniek(PL.svg({niv: n, hart: hv}));
  var svg = $('svg', doos);
  PL.pijlen(svg, n);
  svg.classList.toggle('zonder-namen', opt.namen === false);
  svg.classList.toggle('met-nummers', !!opt.nummers);
  if (opt.klik) {
    svg.classList.add('klik');
    $$('.pl-deel', svg).forEach(function (g) {
      var id = g.dataset.id;
      g.setAttribute('tabindex', '0'); g.setAttribute('role', 'button');
      g.setAttribute('aria-label', opt.verbergNaam ? 'onderdeel van de bloedsomloop' : PL.D[id].naam);
      g.addEventListener('click', function () { opt.klik(id, g); });
      g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); opt.klik(id, g); } });
    });
  }
  var api = {svg: svg, niv: n};
  api.markeer = function (ids) {
    svg.classList.toggle('dim', !!(ids && ids.length));
    $$('.pl-deel', svg).forEach(function (g) { g.classList.toggle('aan', !!ids && ids.indexOf(g.dataset.id) >= 0); });
  };
  if (opt.hl) api.markeer(opt.hl);
  /* bloed laten stromen */
  var cellen = $('.pl-cellen', svg), deeltjes = [], routes = [];
  function bouwRoutes(soort) {
    routes = []; deeltjes = [];
    PL.zetHart(hv);
    var G = PL.grote(n);
    /* elke route krijgt een eigen haarvaatje (spoor), zodat de bloedcellen in een orgaan naast elkaar stromen */
    if (soort === 'klein') [0, 1, 2].forEach(function (sp) { routes.push(PL.routePunten(PL.KLEIN, n, sp)); });
    else Object.keys(G).forEach(function (k, ki) { routes.push(PL.routePunten(soort === 'groot' ? G[k] : G[k].concat(PL.KLEIN), n, ki)); });
    routes.forEach(function (r, ri) {
      var tot = 0; r[0].d = 0;
      for (var i = 1; i < r.length; i++) { tot += Math.hypot(r[i].x - r[i - 1].x, r[i].y - r[i - 1].y); r[i].d = tot; }
      r.tot = tot;
      var aantal = soort === 'klein' ? 2 : Math.max(3, Math.round(tot / 150));
      for (var k = 0; k < aantal; k++) deeltjes.push({r: ri, f: k / aantal + ri * (soort === 'klein' ? 0.17 : 0.037)});
    });
    cellen.innerHTML = deeltjes.map(function () { return '<circle class="pl-cel" r="5"/>'; }).join('');
    if (soort === 'klein') api.markeer(['rechterkamer', 'longslagader', 'longen', 'longader', 'linkerboezem']);
    else if (soort === 'groot') api.markeer(PL.delen(n).filter(function (id) { return ['longslagader', 'longen', 'longader'].indexOf(id) < 0; }));
    else if (!opt.hl) api.markeer(null);
  }
  function plaats(t) {
    var els = cellen.children;
    deeltjes.forEach(function (p, i) {
      var r = routes[p.r], d = ((p.f + t * 55 / r.tot) % 1) * r.tot, j = 1;
      while (j < r.length - 1 && r[j].d < d) j++;
      var a = r[j - 1], b = r[j], u = b.d > a.d ? (d - a.d) / (b.d - a.d) : 0;
      var o2 = u < 0.5 ? a.o2 : b.o2;
      els[i].setAttribute('cx', (a.x + (b.x - a.x) * u).toFixed(1)); els[i].setAttribute('cy', (a.y + (b.y - a.y) * u).toFixed(1));
      els[i].setAttribute('fill', o2 === 'rijk' ? 'var(--rijk)' : 'var(--arm)');
    });
  }
  api.stroom = function (soort) {
    if (api.sp) { api.sp.stop(); api.sp = null; }
    if (!soort) { cellen.innerHTML = ''; return; }
    bouwRoutes(soort);
    api.sp = TK.speler(opt.knopDoos || doos, plaats, {stil: 3, knop: opt.knop});
  };
  api.stop = function () { if (api.sp) api.sp.stop(); };
  if (opt.stroom) api.stroom(opt.stroom);
  return api;
}

/* ================= UITLEG ================= */
var uOnd = lees('u_ond', 0), uStap = 0, uStop = null;
function stappenVan(o) { return o.stappen.filter(function (s) { return pastLijst(s.niv); }); }
function tekenUitlegChips() {
  if (!U[uOnd] || !ondZichtbaar(U[uOnd])) { uOnd = 0; uStap = 0; }
  $('#u-onderwerpen').innerHTML = U.map(function (o, i) {
    if (!ondZichtbaar(o)) return '';
    return '<button aria-pressed="' + (i === uOnd) + '" data-i="' + i + '"><span class="nr">' + nrVan(o) + '</span>' + o.kort + '</button>';
  }).join('');
  $$('#u-onderwerpen button').forEach(function (b) { b.addEventListener('click', function () { uOnd = +b.dataset.i; uStap = 0; bewaar('u_ond', uOnd); tekenUitlegChips(); tekenStap(); }); });
}
function stopFig() { if (uStop) { try { uStop(); } catch (e) {} uStop = null; } }
// Authentieke voorbeelden naast de schematische uitleg; nooit in de nakijkbare opgave.
function bloedFoto(doos, naam) {
  var micro = naam === 'micro' || naam === 'cellen';
  if (!micro && naam !== 'buis') return;
  var f = micro ? {
    src:'beelden/bloed-uitstrijkje.webp', w:500, h:375,
    alt:'Gekleurd bloeduitstrijkje: veel roze rode bloedcellen, enkele kleine paarse bloedplaatjes en een grote witte bloedcel met paarse kern.',
    uitleg:'Echte microscoopfoto van gekleurd bloed. De kleine paarse deeltjes zijn bloedplaatjes, de grote paarse cel is een witte bloedcel. De roze schijfjes zijn rode bloedcellen.',
    auteur:'Echinaceapallida', bron:'https://commons.wikimedia.org/wiki/File:Blood-neutrophil4.jpg'
  } : {
    src:'beelden/bloed-centrifuge.webp', w:800, h:600,
    alt:'Close-up van gecentrifugeerd bloed: boven helder plasma, op de grens een dunne bleke laag en onder rode bloedcellen.',
    uitleg:'Echt bloed na centrifugeren. Op de grens tussen plasma (boven) en rode bloedcellen (onder) zie je het dunne laagje witte bloedcellen en bloedplaatjes. Dit is een uitsnede rond de grens; gebruik het schema voor de verhoudingen.',
    auteur:'Lajoswinkler', bron:'https://commons.wikimedia.org/wiki/File:Thrombocyte-leukocyte_(buffy_coat)_layer.png'
  };
  doos.insertAdjacentHTML('beforeend','<figure class="b-praktijkfoto"><img src="'+f.src+'" width="'+f.w+'" height="'+f.h+'" alt="'+f.alt+'"><figcaption>'+f.uitleg+'<small>Foto: <a href="'+f.bron+'">'+f.auteur+'</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.nl">CC BY-SA 4.0</a> · omgezet naar WebP.</small></figcaption></figure>');
}
function toonFig(doos, naam, o, extra) {
  doos.innerHTML = '';
  if (naam === 'linie1' && window.AFWEER_ZOOM) return window.AFWEER_ZOOM.toon(doos);
  if (naam === 'plaat') {
    var knop = document.createElement('button'); knop.className = 'speel'; knop.type = 'button';
    var p = maakPlaat(doos, {niv: niv, namen: o.namen !== false, hl: o.hl, knop: knop});
    if (o.stroom) { doos.appendChild(knop); p.stroom(o.stroom); }
    return p.stop;
  }
  var opt = {}; Object.keys(o || {}).forEach(function (k) { opt[k] = o[k]; });
  Object.keys(extra || {}).forEach(function (k) { opt[k] = extra[k]; });
  if (naam === 'hart' && opt.traag) { opt.bpm = function () { return 18; }; }
  var fig = F[naam](opt);
  doos.innerHTML = TK.uniek(fig.svg);
  bloedFoto(doos, naam);
  return fig.start ? fig.start(doos) : null;
}
function volgendOnd() { for (var i = uOnd + 1; i < U.length; i++) if (ondZichtbaar(U[i])) return i; return -1; }
function tekenStap() {
  if (!U[uOnd] || !ondZichtbaar(U[uOnd])) tekenUitlegChips();
  var o = U[uOnd], st = stappenVan(o), ld = (niv === 'vwo' && o.leerdoelenVwo) || o.leerdoelen;
  if (uStap >= st.length) uStap = st.length - 1;
  var s = st[uStap];
  $('#u-ld').innerHTML = '<li class="ld-kop">' + nrVan(o) + ' ' + esc(o.titel) + ' · aan het eind kun je:</li>' + ld.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('');
  $('#u-stapnr').textContent = 'Stap ' + (uStap + 1) + ' van ' + st.length;
  $('#u-titel').textContent = s.titel;
  $('#u-tekst').innerHTML = (s.ttekst && s.ttekst[niv]) || s.tekst;
  $('#u-vorige').disabled = uStap === 0;
  var laatste = uStap === st.length - 1 && volgendOnd() < 0;
  $('#u-volgende').disabled = laatste;
  $('#u-volgende').textContent = uStap === st.length - 1 && !laatste ? 'Volgende onderwerp →' : 'Volgende →';
  $('#u-bol').innerHTML = st.map(function (x, i) { return '<button' + (i === uStap ? ' aria-current="step"' : '') + ' aria-label="Stap ' + (i + 1) + ': ' + esc(x.titel) + '">' + (i + 1) + '</button>'; }).join('');
  $$('#u-bol button').forEach(function (b, i) { b.addEventListener('click', function () { uStap = i; tekenStap(); }); });
  stopFig();
  var extra = {};
  var lijst = $('#tr-lijst');
  if (lijst) {
    lijst.innerHTML = F.TRANSPORT_STAPPEN.map(function (t) { return '<li>' + t + '</li>'; }).join('');
    extra.opStap = function (k) { $$('li', lijst).forEach(function (li, i) { if (i === k) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); }); };
  }
  if (s.opt && s.opt.cyclus) {
    var ol = $('#u-tekst ol');
    extra.opFase = function (f) { $$('li', ol).forEach(function (li, i) { if ('ABC'[i] === f) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); }); };
  }
  if (s.opt && s.opt.route) {
    var ol2 = $('#u-tekst ol');
    var volg = ['bovenste-holle-ader', 'rechterboezem', 'rechterkamer', 'longslagader', 'longader', 'linkerboezem', 'linkerkamer', 'aorta'];
    var basis = toonFig($('#u-fig'), 'hart', s.opt, extra);
    var doos = $('#u-fig');
    var oud = doos._hart.route;
    doos._hart.route = function (f) { var id = oud(f), k = volg.indexOf(id); $$('li', ol2).forEach(function (li, i) { if (i === k) li.setAttribute('aria-current', 'step'); else li.removeAttribute('aria-current'); }); return id; };
    uStop = basis; return;
  }
  uStop = toonFig($('#u-fig'), s.fig, s.opt || {}, extra);
}
$('#u-vorige').addEventListener('click', function () { if (uStap > 0) { uStap--; tekenStap(); $('#u-titel').focus(); } });
$('#u-volgende').addEventListener('click', function () {
  var st = stappenVan(U[uOnd]);
  if (uStap < st.length - 1) uStap++;
  else if (volgendOnd() >= 0) { uOnd = volgendOnd(); uStap = 0; bewaar('u_ond', uOnd); tekenUitlegChips(); }
  tekenStap(); $('#u-titel').focus();
});
opTab.uitleg = function () { tekenStap(); };

/* ================= VRIJ PROBEREN ================= */
var vDeel = lees('v_deel', 'kaart');
function zetDeel(d) {
  vDeel = d; bewaar('v_deel', d);
  $$('#v-delen button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.deel === d ? 'true' : 'false'); });
  ['kaart', 'hart', 'bloed', 'afweer'].forEach(function (x) { $('#v-' + x).hidden = x !== d; });
  if (d === 'kaart') kaart.start(); else kaart.pauze();
  if (d === 'hart') hartLab.start(); else hartLab.stop();
  if (d === 'bloed') bloedLab.start();
  if (d === 'afweer') afweerLab.start();
}
$$('#v-delen button').forEach(function (b) { b.addEventListener('click', function () { zetDeel(b.dataset.deel); }); });
opTab.vrij = function () { zetDeel(vDeel); };

/* ---------- bloedsomloop ---------- */
var kaart = (function () {
  var p = null, modus = 'bekijk', stroom = 'alles', drie = false, d3 = null, hartvorm = lees('hartvorm', 'schema') === 'echt' ? 'echt' : 'schema';
  var cel = null, route = [], kleur = {};
  function info(id) {
    var d = PL.D[id], h = '<h3>' + esc(d.naam.charAt(0).toUpperCase() + d.naam.slice(1)) + (d.nr && niv !== 'bb' ? ' <span class="ol-muted">(' + d.nr + ')</span>' : '') + '</h3>';
    if (d.soort === 'slagader' || d.soort === 'ader') {
      h += '<p style="margin:6px 0"><span class="soort">' + d.soort + '</span><span class="soort ' + d.o2 + '">' + (d.o2 === 'rijk' ? 'zuurstofrijk' : 'zuurstofarm') + '</span></p>';
      h += '<dl><dt>van</dt><dd>' + esc(d.van) + '</dd><dt>naar</dt><dd>' + esc(d.naar) + '</dd></dl>';
      if (d.extra) h += '<p style="margin:0">' + esc(d.extra) + '</p>';
    } else {
      if (d.soort === 'hartdeel') h += '<p style="margin:6px 0"><span class="soort">deel van het hart</span><span class="soort ' + d.o2 + '">' + (d.o2 === 'rijk' ? 'zuurstofrijk' : 'zuurstofarm') + '</span></p>';
      else if (d.soort === 'hartonderdeel') h += '<p style="margin:6px 0"><span class="soort">onderdeel van het hart</span></p>';
      else h += '<p style="margin:6px 0"><span class="soort">orgaan met haarvaten</span></p>';
      h += '<p style="margin:0">' + esc(d.tekst) + '</p>';
    }
    return h;
  }
  function klik(id, g) {
    if (modus === 'bekijk') {
      $$('.pl-deel', p.svg).forEach(function (x) { x.classList.toggle('gekozen', x === g); });
      $('#k-info').innerHTML = info(id);
    } else if (modus === 'kleur') {
      var d = PL.D[id]; if (d.soort !== 'slagader' && d.soort !== 'ader') return;
      kleur[id] = kleur[id] === 'rijk' ? 'arm' : kleur[id] === 'arm' ? null : 'rijk';
      g.classList.toggle('kleur-rijk', kleur[id] === 'rijk'); g.classList.toggle('kleur-arm', kleur[id] === 'arm');
      g.setAttribute('aria-label', d.naam + (kleur[id] ? (kleur[id] === 'rijk' ? ': rood' : ': blauw') : ': grijs'));
      g.classList.remove('goed', 'fout');
    } else if (modus === 'stuur') {
      var vg = PL.volgt(niv)[cel] || [];
      if (vg.indexOf(id) >= 0) stap(id);
    }
  }
  function teken() {
    if (p) p.stop();
    PL.zetHart(hartvorm);
    $$('#k-hartvorm button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.h === hartvorm ? 'true' : 'false'); });
    $('#k-harttip').hidden = hartvorm !== 'echt' || modus !== 'bekijk';
    p = maakPlaat($('#k-plaat'), {niv: niv, hart: hartvorm, klik: klik, namen: $('#k-namen').checked || modus !== 'bekijk', knop: $('#k-speel'), knopDoos: $('#k-speel').parentNode});
    if (modus === 'kleur') { p.svg.classList.add('grijs', 'zonder-namen'); p.svg.classList.remove('zonder-namen'); Object.keys(kleur).forEach(function (id) { var g = $('.pl-deel[data-id="' + id + '"]', p.svg); if (g && kleur[id]) g.classList.add('kleur-' + kleur[id]); }); }
    if (modus === 'bekijk') p.stroom(stroom);
    if (modus === 'stuur') { tekenCel(); }
    $('#k-speel').hidden = modus !== 'bekijk';
  }
  /* ----- stuur een bloedcel ----- */
  function startStuur() { cel = 'rechterboezem'; route = [cel]; $('#k-stuurfb').innerHTML = ''; tekenCel(); }
  function tekenCel() {
    if (!p || !cel) return;
    PL.zetHart(hartvorm);
    var vg = PL.volgt(niv)[cel] || [];
    $$('.pl-deel', p.svg).forEach(function (g) { g.classList.toggle('gekozen', g.dataset.id === cel); g.classList.toggle('pl-volgt', vg.indexOf(g.dataset.id) >= 0); });
    var pt = PL.pts(cel, null, niv), m = pt[Math.floor(pt.length / 2)];
    $('.pl-cellen', p.svg).innerHTML = '<circle class="pl-cel stuurcel" r="10" cx="' + m[0] + '" cy="' + m[1] + '" fill="' + (o2Van(cel) === 'rijk' ? 'var(--rijk)' : 'var(--arm)') + '"/>';
    $('#k-waar').textContent = 'Je bent in: ' + PL.D[cel].naam + ' (' + (o2Van(cel) === 'rijk' ? 'zuurstofrijk' : 'zuurstofarm') + ')';
    var al = {};
    $('#k-keuzes').innerHTML = schud(PL.delen(niv)).filter(function (id) { return vg.indexOf(id) >= 0 || (Math.random() < .5 && id !== cel && !al[id]); }).slice(0, Math.max(3, vg.length + 1)).map(function (id) { return '<button class="ol-btn-ghost" data-id="' + id + '">' + PL.D[id].naam + '</button>'; }).join('');
    // zorg dat alle goede keuzes erbij staan
    vg.forEach(function (id) { if (!$('#k-keuzes [data-id="' + id + '"]')) $('#k-keuzes').insertAdjacentHTML('beforeend', '<button class="ol-btn-ghost" data-id="' + id + '">' + PL.D[id].naam + '</button>'); });
    $$('#k-keuzes button').forEach(function (b) { b.addEventListener('click', function () { kies(b.dataset.id); }); });
    $('#k-route').innerHTML = route.map(function (id) { return '<span class="' + (o2Van(id) === 'rijk' ? 'r' : 'a') + '">' + PL.D[id].naam + '</span>'; }).join('→');
  }
  function o2Van(id) { var d = PL.D[id]; if (d.o2) return d.o2; return id === 'longen' ? 'rijk' : 'arm'; }
  function kies(id) {
    var vg = PL.volgt(niv)[cel] || [];
    if (vg.indexOf(id) < 0) {
      var d = PL.D[cel], uitl = 'Vanuit de ' + d.naam + ' kan het bloed niet naar de ' + PL.D[id].naam + '.';
      if (d.soort === 'slagader') uitl += ' Een slagader brengt bloed naar een orgaan.';
      if (d.soort === 'ader') uitl += ' Een ader brengt bloed terug naar het hart' + (cel === 'poortader' ? ' (behalve de poortader: die gaat naar de lever)' : '') + '.';
      $('#k-stuurfb').innerHTML = fb('fout', 'Die kant kan het bloed niet op.', uitl + ' Kijk naar de pijltjes in het schema.');
      return;
    }
    stap(id);
  }
  function stap(id) {
    PL.zetHart(hartvorm);
    var van = PL.pts(cel, null, niv), vorige = van[van.length - 1];
    cel = id; route.push(id);
    var langs = route.indexOf('longen') >= 0, orgaan = route.some(function (r) { return PL.D[r].soort === 'orgaan' && r !== 'longen'; });
    if (id === 'rechterboezem' && route.length > 2 || (id === 'rechterboezem' && langs)) {
      $('#k-stuurfb').innerHTML = langs && orgaan ? fb('goed', 'Een hele ronde!', 'Je bent door de kleine én de grote bloedsomloop gegaan, en twee keer door het hart. Dat is de dubbele bloedsomloop.') : fb('info', 'Terug in de rechterboezem.', 'Ga verder: ga ook langs ' + (langs ? 'een orgaan' : 'de longen') + '.');
      if (langs && orgaan) { route = ['rechterboezem']; }
    } else if (PL.D[id].soort === 'orgaan') {
      $('#k-stuurfb').innerHTML = fb('info', id === 'longen' ? 'In de longen.' : 'In de haarvaten van: ' + PL.D[id].naam + '.', id === 'longen' ? 'Je neemt zuurstof op en geeft koolstofdioxide af. Je wordt zuurstofrijk.' : id === 'darm' ? 'Je geeft zuurstof af en neemt voedingsstoffen op. Je wordt zuurstofarm en voedselrijk.' : 'Je geeft zuurstof en voedingsstoffen af aan de cellen. Je neemt koolstofdioxide en afvalstoffen mee. Je wordt zuurstofarm.');
    } else $('#k-stuurfb').innerHTML = '';
    // korte animatie langs het nieuwe stuk
    var pts = PL.pts(id, vorige, niv), t0 = performance.now(), duur = TK.MINDER ? 1 : 500;
    var c = $('.stuurcel', p.svg);
    (function anim(nu) {
      var f = Math.min(1, (nu - t0) / duur), q = TK.opLijn(pts, f * 0.5);
      if (c) { c.setAttribute('cx', q[0]); c.setAttribute('cy', q[1]); }
      if (f < 1) requestAnimationFrame(anim); else tekenCel();
    })(t0);
  }
  /* ----- zelf kleuren ----- */
  function controleerKleur() {
    var fout = 0, leeg = 0, uitz = [];
    PL.delen(niv).forEach(function (id) {
      var d = PL.D[id]; if (d.soort !== 'slagader' && d.soort !== 'ader') return;
      var g = $('.pl-deel[data-id="' + id + '"]', p.svg);
      if (!kleur[id]) { leeg++; return; }
      var ok = kleur[id] === d.o2; g.classList.toggle('goed', ok); g.classList.toggle('fout', !ok);
      if (!ok) { fout++; if (id === 'longslagader' || id === 'longader') uitz.push(d.naam); }
    });
    if (!fout && !leeg) $('#k-kfb').innerHTML = fb('goed', 'Alles goed gekleurd!', 'Let op de uitzonderingen: de longslagader is blauw en de longader is rood.');
    else if (!fout) $('#k-kfb').innerHTML = fb('hint', 'Tot nu toe goed.', 'Er zijn nog ' + leeg + ' grijze bloedvaten.');
    else $('#k-kfb').innerHTML = fb('fout', fout + ' bloedvat' + (fout > 1 ? 'en zijn' : ' is') + ' fout gekleurd.', (uitz.length ? 'Denk aan de uitzondering: ' + uitz.join(' en ') + '. ' : '') + 'De foute zijn rood omlijnd. Klik erop om de kleur te veranderen.');
  }
  function hintKleur() {
    $('#k-kfb').innerHTML = fb('hint', 'Hint.', 'Bloed dat uit de longen komt, is zuurstofrijk (rood). Bloed dat uit de organen komt, is zuurstofarm (blauw). Volg de pijltjes: waar komt het bloed vandaan?');
  }
  function zetModus(m) {
    modus = m;
    $$('#k-modus button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.m === m ? 'true' : 'false'); });
    ['bekijk', 'stuur', 'kleur'].forEach(function (x) { $('#k-' + x).hidden = x !== m; });
    if (m === 'stuur') startStuur();
    if (m === 'kleur') { kleur = {}; $('#k-kfb').innerHTML = ''; }
    if (drie && d3) d3.modus && d3.modus(m);
    teken();
  }
  $$('#k-modus button').forEach(function (b) { b.addEventListener('click', function () { zetModus(b.dataset.m); }); });
  $('#k-namen').addEventListener('change', function () { if (p) p.svg.classList.toggle('zonder-namen', !this.checked); if (d3 && d3.namen) d3.namen(this.checked); });
  $$('#k-stroom button').forEach(function (b) {
    b.addEventListener('click', function () {
      stroom = b.dataset.s; $$('#k-stroom button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      if (drie && d3) d3.stroom(stroom); else if (p) p.stroom(stroom);
    });
  });
  $$('#k-hartvorm button').forEach(function (b) { b.addEventListener('click', function () { hartvorm = b.dataset.h === 'echt' ? 'echt' : 'schema'; bewaar('hartvorm', hartvorm); if (!drie) teken(); }); });
  $('#k-opnieuw').addEventListener('click', function () { startStuur(); });
  $('#k-kcontrole').addEventListener('click', controleerKleur);
  $('#k-khint').addEventListener('click', hintKleur);
  $('#k-kopnieuw').addEventListener('click', function () { kleur = {}; $('#k-kfb').innerHTML = ''; teken(); });
  /* 2D / 3D */
  function zet3D(aan) {
    drie = aan;
    $('#k-2d').setAttribute('aria-pressed', aan ? 'false' : 'true'); $('#k-3d').setAttribute('aria-pressed', aan ? 'true' : 'false');
    $('#k-2dwrap').hidden = aan; $('#k-3dwrap').hidden = !aan;
    $('#k-modus').hidden = aan; $('#k-hartvorm').hidden = aan; if (aan && modus !== 'bekijk') zetModus('bekijk');
    if (aan) {
      if (p) p.stop();
      if (!d3) laad3D(); else d3.start(stroom);
    } else { if (d3) d3.pauze(); teken(); }
  }
  function laad3D() {
    var s = document.createElement('script');
    s.src = 'bloedsomloop-torso.js';
    s.onload = function () {
      import('./bloedsomloop-3d.js').then(function (m) {
        d3 = m.maak($('#stage3d'), {niv: niv, knop: $('#k-speel'), namen: $('#k-namen').checked, opKies: function (id) { if (PL.D[id]) $('#k-info').innerHTML = info(id); else if (m.INFO && m.INFO[id]) $('#k-info').innerHTML = m.INFO[id]; }});
        d3.start(stroom);
      }).catch(function (e) { $('#stage3d').innerHTML = '<div class="melding">Het 3D-lichaam kan hier niet laden. Gebruik het 2D-schema.</div>'; if (window.console) console.warn(e); });
    };
    s.onerror = function () { $('#stage3d').innerHTML = '<div class="melding">Het 3D-lichaam kan hier niet laden. Gebruik het 2D-schema.</div>'; };
    document.head.appendChild(s);
  }
  $('#k-2d').addEventListener('click', function () { zet3D(false); });
  $('#k-3d').addEventListener('click', function () { zet3D(true); });
  opNiveau.push(function () { if (modus === 'stuur') startStuur(); kleur = {}; if (d3 && d3.niveau) d3.niveau(niv); if (!drie) teken(); });
  return {
    start: function () { if (drie) { if (d3) d3.start(stroom); } else teken(); },
    pauze: function () { if (p) p.stop(); if (d3) d3.pauze(); }
  };
})();

/* ---------- hart ---------- */
var hartLab = (function () {
  var doos = $('#h-fig'), api = null, bpm = 70, kr = null;
  var FT = {
    A: '<p style="margin:0">De <b>boezems</b> trekken samen. De <b>hartkleppen</b> staan open. Het bloed stroomt naar de kamers. De halvemaanvormige kleppen zijn dicht.</p>',
    B: '<p style="margin:0">De <b>kamers</b> trekken samen. De <b>hartkleppen</b> gaan dicht, zodat het bloed niet terug kan naar de boezems. De <b>halvemaanvormige kleppen</b> worden opengeduwd. Het bloed gaat de longslagader en de aorta in.</p>',
    C: '<p style="margin:0">Het hart <b>ontspant</b>. De halvemaanvormige kleppen gaan dicht. De hartkleppen gaan open. Bloed uit de holle aders en longaders stroomt de boezems in.</p>'
  };
  function start() {
    if (api) { if (api.speler && !api.speler.speelt() && !TK.MINDER) {} return; }
    var fig = F.hart({cyclus: true, letters: niv === 'vwo', namen: $('#h-namen').checked, bpm: function () { return bpm; }, traag: function () { return bpm > 0 ? 70 / Math.min(bpm, 70) * 3 / 1 : 1; },
      opFase: function (f) { $('#h-fase').textContent = {A: 'Fase A: de boezems trekken samen', B: 'Fase B: de kamers trekken samen', C: 'Fase C: het hart ontspant'}[f]; $('#h-fasetekst').innerHTML = FT[f]; }});
    doos.innerHTML = TK.uniek(fig.svg); fig.start(doos); api = doos._hart;
    api.speler.knop.hidden = true;
    zetKnop();
    var k = F.krans({verkalk: $('#h-verkalk').checked}); $('#h-krans').innerHTML = TK.uniek(k.svg); k.start($('#h-krans')); kr = $('#h-krans');
    zetBpm(bpm);
  }
  function zetKnop() { $('#h-speel').textContent = api && api.speler.speelt() ? 'Pauze' : 'Afspelen'; }
  opNiveau.push(function () { var e = $('#h-fig .hv-ecg'); if (e) e.classList.toggle('letters', niv === 'vwo'); });   // P, QRS en T alleen bij vwo
  $('#h-speel').addEventListener('click', function () { if (!api) return; if (api.speler.speelt()) api.speler.pauze(); else api.speler.speel(); zetKnop(); });
  $('#h-stap').addEventListener('click', function () {
    if (!api) return; api.speler.pauze(); zetKnop();
    var huidige = api._laatst || 'A', volg = {A: 0.3, B: 0.7, C: 0.07}[huidige];
    api.zetFase(volg);
  });
  $('#h-namen').addEventListener('change', function () { var s = $('svg', doos); if (s) s.classList.toggle('zonder-namen', !this.checked); });
  function zetBpm(v) {
    bpm = v; $('#h-bpm').value = v; $('#h-bpmw').textContent = v;
    var liter = (v * 70 / 1000).toFixed(1).replace('.', ',');
    $('#h-pomp').innerHTML = 'Elke slag pompt ongeveer 70 mL. Per minuut is dat <b>' + liter + ' liter</b>. ' +
      (v >= 120 ? 'Je spieren hebben nu veel zuurstof en voedingsstoffen nodig. Daarom klopt je hart snel.' : v < 55 ? 'Tijdens het slapen heeft je lichaam weinig nodig. Je hart klopt rustig.' : 'Dit is een gewone hartslag in rust (60–100).') +
      ' <span class="ol-muted">De animatie loopt vertraagd, zodat je de kleppen kunt zien.</span>';
  }
  $('#h-bpm').addEventListener('input', function () { zetBpm(+this.value); });
  $$('#v-hart [data-bpm]').forEach(function (b) { b.addEventListener('click', function () { zetBpm(+b.dataset.bpm); }); });
  $('#h-verkalk').addEventListener('change', function () {
    if (kr && kr._zetVerkalk) kr._zetVerkalk(this.checked);
    $('#h-verkalktekst').innerHTML = this.checked ? fb('fout', 'Vernauwde kransslagader.', 'Er komt minder bloed door. Een deel van de hartspier krijgt te weinig zuurstof en voedingsstoffen. Het hart kan onregelmatig gaan pompen of stoppen: een hartinfarct.') : '';
  });
  return {start: start, stop: function () { if (api && api.speler) api.speler.pauze(); zetKnop(); }};
})();

/* ---------- bloed ---------- */
var bloedLab = (function () {
  var modus = 'micro', stop = null;
  var INFO = {
    rood: ['Rode bloedcel', 'Vervoert zuurstof. Plat en rond met een deuk in het midden. Buigzaam, zodat hij door de kleinste haarvaten past. Geen kern. In de rode bloedcel zit hemoglobine: daar hecht de zuurstof aan.'],
    wit: ['Witte bloedcel', 'Bestrijdt ziekteverwekkers. Heeft een kern en kan van vorm veranderen. Zo kan hij door de wand van een haarvat naar buiten. Er zijn er veel minder van dan rode bloedcellen.'],
    plaatje: ['Bloedplaatje', 'Helpt bij de bloedstolling. Het is geen cel en heeft geen kern. Het is veel kleiner dan een bloedcel.'],
    plasma: ['Bloedplasma', 'De lichtgele vloeistof van het bloed. Voor 90% water. Vervoert voedingsstoffen, afvalstoffen en hormonen. Er zitten ook stoffen in die helpen bij de bloedstolling.']
  };
  function teken() {
    if (stop) { stop(); stop = null; }
    var doos = $('#b-fig');
    $$('#b-modus button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.b === modus ? 'true' : 'false'); });
    if (modus === 'micro') {
      doos.innerHTML = TK.uniek(F.micro({namen: false}).svg);
      bloedFoto(doos, 'micro');
      $('#b-info').innerHTML = '<h3>Bloed onder de microscoop</h3><p style="margin:0">Klik op een rode bloedcel, de witte bloedcel, een bloedplaatje of de vloeistof ertussen. Of gebruik Tab en Enter.</p>';
      $$('.mc-deel', doos).forEach(function (g) {
        function kies() { $$('.mc-deel', doos).forEach(function (x) { x.classList.toggle('aan', x === g); }); var i = INFO[g.dataset.d]; $('#b-info').innerHTML = '<h3>' + i[0] + '</h3><p style="margin:0">' + i[1] + '</p>'; }
        g.addEventListener('click', kies); g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kies(); } });
      });
    } else if (modus === 'buis') {
      doos.innerHTML = TK.uniek(F.buis().svg);
      bloedFoto(doos, 'buis');
      $('#b-info').innerHTML = '<h3>Bloed in een buisje</h3><p>Laat je bloed een tijdje staan, of draai het snel rond in een centrifuge. De zware cellen zakken naar beneden.</p><ul style="margin:0;padding-left:1.2em"><li>55% bloedplasma</li><li>45% bloedcellen en bloedplaatjes, waarvan 99% rode bloedcellen</li></ul><p style="margin:8px 0 0">Een volwassene heeft ongeveer 5 liter bloed: zo\'n 7% van het lichaamsgewicht.</p>';
    } else {
      var fig = F.stolling({opStap: function (k) { $('#b-info').innerHTML = '<h3>Bloedstolling</h3>' + '<ol class="ol-steps">' + ['Er komt bloed uit de wond.', 'Bloedplaatjes plakken vast aan de wand van de wond.', 'Er ontstaat een prop van bloedplaatjes. Dit stopt de bloeding.', 'Bloedplaatjes geven stofjes af. Er ontstaan eiwitdraden die samentrekken: een korstje.'].map(function (t, i) { return '<li' + (i === k ? ' aria-current="step"' : '') + '>' + t + '</li>'; }).join('') + '</ol>'; }});
      doos.innerHTML = TK.uniek(fig.svg); stop = fig.start(doos);
    }
  }
  $$('#b-modus button').forEach(function (b) { b.addEventListener('click', function () { modus = b.dataset.b; teken(); }); });
  return {start: teken};
})();

/* ---------- afweer ---------- */
var afweerLab = (function () {
  var ev = [], dag = 0, gr = null, klaar = false;
  function start() {
    if (klaar) return; klaar = true;
    gr = F.grafiek({dagen: 120, alt: 'Grafiek van de hoeveelheid antistof in het bloed in de loop van 120 dagen. De lijn verandert als je een besmetting of een prik toevoegt.'});
    $('#a-fig').innerHTML = TK.uniek(gr.svg); gr.start($('#a-fig'));
    teken();
  }
  function teken() {
    $('#a-fig')._grafiek(ev, dag);
    var z = 0; for (var t = Math.max(0, dag - 1); t <= dag; t += .5) z = Math.max(z, gr.ziek(ev, t));
    $('#a-balk').style.width = Math.round(z * 100) + '%';
    $('#a-ziekw').textContent = 'dag ' + Math.round(dag) + ': ' + (z > .5 ? 'flink ziek' : z > .08 ? 'een beetje ziek' : 'niet ziek');
    $('#a-wacht').disabled = dag >= 120;
    $('#a-ziek').disabled = $('#a-prik').disabled = dag >= 115;
  }
  function wacht(d) {
    var doel = Math.min(120, dag + d), van = dag, t0 = performance.now(), duur = TK.MINDER ? 1 : 1400;
    (function anim(nu) { var f = Math.min(1, (nu - t0) / duur); dag = van + (doel - van) * f; teken(); if (f < 1) requestAnimationFrame(anim); })(t0);
  }
  $('#a-ziek').addEventListener('click', function () {
    var eerder = ev.some(function (e) { return e.t < dag; });
    ev.push({t: dag, soort: 'ziek'});
    $('#a-fb').innerHTML = eerder ? fb('goed', 'Je afweer kent dit virus al.', 'Speciale witte bloedcellen onthouden de antistof. Ze maken nu snel heel veel antistoffen. Kijk naar de grafiek: je wordt niet of nauwelijks ziek.')
      : fb('info', 'Eerste besmetting.', 'Je witte bloedcellen moeten de antistof nog leren maken. Dat duurt een paar dagen. Ondertussen word je ziek. Klik op "Een maand verder".');
    wacht(30);
  });
  $('#a-prik').addEventListener('click', function () {
    ev.push({t: dag, soort: 'prik'});
    $('#a-fb').innerHTML = fb('info', 'Vaccinatie.', 'De prik bevat een verzwakte ziekteverwekker. Je wordt er niet ziek van. Je afweer maakt wel antistoffen en onthoudt hoe dat moet. Probeer nu een besmetting.');
    wacht(30);
  });
  $('#a-wacht').addEventListener('click', function () { wacht(30); });
  $('#a-opnieuw').addEventListener('click', function () { ev = []; dag = 0; $('#a-fb').innerHTML = ''; teken(); });
  return {start: start};
})();

/* ================= OEFENEN ================= */
var oKeuze = lees('o_keuze', 'alles'), ronde = null;
function tekenOefenChips() {
  var OND = [{id: 'alles', kort: 'Alles door elkaar'}].concat(U.filter(ondZichtbaar).map(function (o) { return {id: o.id, kort: (nrVan(o) + ' ' + o.kort).trim()}; }));
  if (!OND.some(function (o) { return o.id === oKeuze; })) oKeuze = 'alles';
  $('#o-kies').innerHTML = OND.map(function (o) { return '<button aria-pressed="' + (o.id === oKeuze) + '" data-o="' + o.id + '">' + o.kort + '</button>'; }).join('');
  $$('#o-kies button').forEach(function (b) { b.addEventListener('click', function () { oKeuze = b.dataset.o; bewaar('o_keuze', oKeuze); tekenOefenChips(); nieuweRonde(); }); });
  var best = lees('beste', {}), k = best[oKeuze + '_' + niv];
  $('#o-beste').textContent = k ? 'Jouw beste ronde hier (' + NIVNAAM[niv] + '): ' + k + ' van de 10.' : 'Een ronde heeft 10 vragen. Bij 8 goed heb je hem gehaald.';
}
function pastNiv(v) { return pastLijst(v.niv); }
/* vragen bij het schema, gemaakt uit de gegevens */
function plaatVragen() {
  var uit = [], ids = PL.delen(niv);
  ids.forEach(function (id) {
    var d = PL.D[id];
    if (d.soort === 'slagader' || d.soort === 'ader') {
      uit.push({o: 'omloop', type: 'wijs', q: 'Klik in het schema op de ' + d.naam + '.', a: id});
      uit.push({o: 'omloop', type: 'mc', q: 'Stroomt er zuurstofrijk of zuurstofarm bloed door de ' + d.naam + '?', opts: ['zuurstofrijk', 'zuurstofarm'], a: d.o2 === 'rijk' ? 0 : 1, vast: 1, uitleg: 'De ' + d.naam + ' gaat van ' + d.van + ' naar ' + d.naar + '. ' + (d.extra && /Uitzondering/.test(d.extra) ? d.extra : 'Het bloed is daar ' + (d.o2 === 'rijk' ? 'zuurstofrijk.' : 'zuurstofarm.'))});
      if (niv !== 'bb') {
        var andere = schud(ids.filter(function (x) { var e = PL.D[x]; return x !== id && (e.soort === 'slagader' || e.soort === 'ader'); })).slice(0, 3).map(function (x) { return PL.D[x].naam; });
        uit.push({o: 'omloop', type: 'nummer', q: 'Welk bloedvat heeft nummer ' + d.nr + '?', opts: [d.naam].concat(andere), a: 0, nr: id, uitleg: 'Nummer ' + d.nr + ' is de ' + d.naam + ': van ' + d.van + ' naar ' + d.naar + '.'});
      }
    } else if (d.soort === 'hartdeel') uit.push({o: 'hart', type: 'wijs', q: 'Klik in het schema op de ' + d.naam + ' (' + d.kort + ').', a: id});
    else uit.push({o: 'omloop', type: 'wijs', q: 'Klik in het schema op de haarvaten van: ' + d.naam + '.', a: id});
  });
  return uit;
}
function nieuweRonde() {
  var pool = V.filter(pastNiv).filter(function (v) { return oKeuze === 'alles' || v.o === oKeuze; });
  var pv = plaatVragen().filter(function (v) { return oKeuze === 'alles' || v.o === oKeuze; });
  var gekozen = [];
  var nPlaat = oKeuze === 'omloop' ? 5 : oKeuze === 'alles' ? 3 : oKeuze === 'hart' ? 2 : 0;
  gekozen = schud(pv).slice(0, nPlaat);
  // spreid over soorten: eerst wat volgordevragen, dan de rest
  var vlg = schud(pool.filter(function (v) { return v.type === 'volgorde'; })).slice(0, 2);
  var rest = schud(pool.filter(function (v) { return v.type !== 'volgorde'; }));
  gekozen = gekozen.concat(vlg).concat(rest).slice(0, 10);
  if (gekozen.length < 10) gekozen = gekozen.concat(schud(pv.filter(function (v) { return gekozen.indexOf(v) < 0; }))).slice(0, 10);
  ronde = {vragen: schud(gekozen), i: 0, goed: 0, uitslag: [], fouten: []};
  toonVraag();
}
function tekenVoortgang() {
  $('#o-voortgang').innerHTML = ronde.vragen.map(function (v, i) { var u = ronde.uitslag[i]; return '<i class="' + (u === true ? 'g' : u === false ? 'f' : i === ronde.i ? 'n' : '') + '"></i>'; }).join('');
  $('#o-goed').textContent = ronde.goed; $('#o-nr').textContent = Math.min(ronde.i + 1, ronde.vragen.length) + '/' + ronde.vragen.length;
}
var vStop = null;
function toonVraag() {
  if (vStop) { try { vStop(); } catch (e) {} vStop = null; }
  tekenVoortgang();
  var kaartEl = $('#o-kaart');
  if (ronde.i >= ronde.vragen.length) return eindRonde();
  var v = ronde.vragen[ronde.i], antw = null, nagekeken = false, hintGebruikt = false;
  var h = '<p class="vraag" id="o-vraag" tabindex="-1">' + esc(v.q) + '</p><div id="o-in"></div>' +
    '<div id="o-fb" aria-live="polite"></div><div class="ol-row"><button class="ol-btn" id="o-controle">Controleer</button><button class="ol-btn-ghost" id="o-hint">Hint</button><button class="ol-btn-ghost" id="o-volg" hidden>Volgende →</button></div>';
  kaartEl.innerHTML = h;
  var inEl = $('#o-in');
  var opts, volg;
  if (v.type === 'mc' || v.type === 'nummer') {
    var ix = v.opts.map(function (o, i) { return i; });
    if (!v.vast) ix = schud(ix);
    if (v.type === 'nummer') {
      var fd = document.createElement('div'); fd.className = 'figuur vraagfig smal'; inEl.appendChild(fd);
      var pp = maakPlaat(fd, {niv: niv, nummers: true, hl: [v.nr]});
      pp.svg.classList.add('dim'); $$('.pl-nr', pp.svg).forEach(function (g) { if (g.dataset.id !== v.nr) g.style.opacity = .35; });
    }
    var od = document.createElement('div'); od.className = 'opties'; od.setAttribute('role', 'group'); od.setAttribute('aria-labelledby', 'o-vraag');
    od.innerHTML = ix.map(function (i) { return '<button aria-pressed="false" data-i="' + i + '">' + esc(v.opts[i]) + '</button>'; }).join('');
    inEl.appendChild(od); opts = od;
    $$('button', od).forEach(function (b) { b.addEventListener('click', function () { if (nagekeken) return; antw = +b.dataset.i; $$('button', od).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); }); });
  } else if (v.type === 'volgorde') {
    var orde = schud(v.items.map(function (x, i) { return i; }));
    if (orde.every(function (x, i) { return x === i; })) orde.reverse();
    volg = orde;
    var ul = document.createElement('ol'); ul.className = 'volg'; inEl.appendChild(ul);
    var tekenVolg = function (focusI, richting) {
      ul.innerHTML = volg.map(function (x, i) {
        return '<li data-x="' + x + '"><span class="n">' + (i + 1) + '</span><span class="t">' + esc(v.items[x]) + '</span>' +
          '<button aria-label="' + esc(v.items[x]) + ' omhoog"' + (i === 0 ? ' disabled' : '') + ' data-op="' + i + '">↑</button><button aria-label="' + esc(v.items[x]) + ' omlaag"' + (i === volg.length - 1 ? ' disabled' : '') + ' data-neer="' + i + '">↓</button></li>';
      }).join('');
      $$('button', ul).forEach(function (b) {
        b.addEventListener('click', function () {
          if (nagekeken) return;
          var i = b.dataset.op != null ? +b.dataset.op : +b.dataset.neer, j = b.dataset.op != null ? i - 1 : i + 1;
          var t = volg[i]; volg[i] = volg[j]; volg[j] = t; tekenVolg(j, b.dataset.op != null ? 'op' : 'neer');
        });
      });
      if (focusI != null) { var k = $$('li', ul)[focusI]; var kn = k && $(richting === 'op' ? '[data-op]' : '[data-neer]', k); if (kn && kn.disabled) kn = $('button:not([disabled])', k); if (kn) kn.focus(); }
    };
    tekenVolg();
    antw = true;
  } else if (v.type === 'wijs' || v.type === 'wijshart') {
    var fd2 = document.createElement('div'); fd2.className = 'figuur vraagfig' + (v.type === 'wijs' ? ' smal' : ''); inEl.appendChild(fd2);
    var kiesDeel = function (id, g) {
      if (nagekeken) return; antw = id;
      $$('[data-id]', fd2).forEach(function (x) { x.classList.toggle('gekozen', x === g); });
      $('#o-fb').innerHTML = '<p class="ol-muted" style="margin:0">Gekozen. Klik op Controleer.</p>';
    };
    if (v.type === 'wijs') {
      var plaat = maakPlaat(fd2, {niv: niv, klik: kiesDeel, namen: false, verbergNaam: true});
      fd2._plaat = plaat;
    } else {
      var fig = F.hart({klik: true, namen: false});
      fd2.innerHTML = TK.uniek(fig.svg); fig.start(fd2);
      $$('.hd', fd2).forEach(function (g) {
        g.setAttribute('aria-label', 'deel van het hart');
        g.addEventListener('click', function () { kiesDeel(g.dataset.id, g); });
        g.addEventListener('keydown', function (e) { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); kiesDeel(g.dataset.id, g); } });
      });
    }
  }
  function controleer() {
    if (nagekeken) return;
    var ok, uitleg = v.uitleg || '';
    if (v.type === 'mc' || v.type === 'nummer') {
      if (antw == null) { $('#o-fb').innerHTML = fb('hint', 'Kies eerst een antwoord.'); return; }
      ok = antw === v.a;
      $$('button', opts).forEach(function (b) { var i = +b.dataset.i; b.disabled = true; if (i === v.a) b.classList.add('goed'); else if (i === antw) b.classList.add('fout'); });
      if (!ok) uitleg = 'Het goede antwoord is: ' + v.opts[v.a] + '. ' + uitleg;
    } else if (v.type === 'volgorde') {
      var aantalGoed = 0;
      $$('.volg li', inEl).forEach(function (li, i) { var g = +li.dataset.x === i; if (g) aantalGoed++; li.classList.add(g ? 'goed' : 'fout'); li.insertAdjacentHTML('beforeend', '<span class="ol-sr">' + (g ? 'goed' : 'fout') + '</span>'); $$('button', li).forEach(function (b) { b.disabled = true; }); });
      ok = aantalGoed === v.items.length;
      uitleg = ok ? 'Alles staat op de goede plek.' : aantalGoed + ' van de ' + v.items.length + ' staan goed. De goede volgorde is: ' + v.items.join(' → ') + '.';
    } else {
      if (antw == null) { $('#o-fb').innerHTML = fb('hint', 'Klik eerst op een onderdeel in de tekening.'); return; }
      ok = antw === v.a;
      var dood = $('.figuur', inEl);
      $$('[data-id]', dood).forEach(function (g) { g.classList.remove('gekozen'); if (g.dataset.id === v.a) g.classList.add('goed'); else if (g.dataset.id === antw) g.classList.add('fout'); });
      var naamA = v.type === 'wijs' ? PL.D[v.a].naam : F.HART_DELEN[v.a].naam, naamK = v.type === 'wijs' ? PL.D[antw].naam : (F.HART_DELEN[antw] || {naam: antw}).naam;
      if (v.type === 'wijs' && dood._plaat) dood._plaat.svg.classList.remove('zonder-namen');
      if (v.type === 'wijshart') { var s = $('svg', dood); s.classList.remove('zonder-namen'); }
      uitleg = ok ? (v.type === 'wijs' ? infoKort(v.a) : '') : 'Jij klikte op: ' + naamK + '. Het goede antwoord is groen omlijnd: ' + naamA + '. ' + (v.type === 'wijs' ? infoKort(v.a) : '');
    }
    nagekeken = true;
    ronde.uitslag[ronde.i] = ok; if (ok) ronde.goed++; else ronde.fouten.push(v);
    $('#o-fb').innerHTML = fb(ok ? 'goed' : 'fout', ok ? (hintGebruikt ? 'Goed, met een hint.' : 'Goed!') : 'Niet goed.', uitleg);
    $('#o-controle').hidden = true; $('#o-hint').hidden = true; $('#o-volg').hidden = false; $('#o-volg').focus();
    tekenVoortgang();
  }
  function infoKort(id) { var d = PL.D[id]; if (d.soort === 'slagader' || d.soort === 'ader') return 'De ' + d.naam + ' is een ' + d.soort + ' van ' + d.van + ' naar ' + d.naar + '.'; return ''; }
  function hint() {
    hintGebruikt = true;
    var t = '';
    if (v.type === 'mc' || v.type === 'nummer') {
      var fout = $$('button', opts).filter(function (b) { return +b.dataset.i !== v.a && !b.disabled; });
      if (fout.length > 1) { var w = fout[Math.floor(Math.random() * fout.length)]; w.disabled = true; w.style.opacity = .4; if (antw === +w.dataset.i) antw = null; t = 'Eén fout antwoord is weggehaald.'; }
      else t = 'Er zijn nog maar twee antwoorden over. Denk goed na!';
    } else if (v.type === 'volgorde') t = 'De eerste is: ' + v.items[0] + '. De laatste is: ' + v.items[v.items.length - 1] + '.';
    else if (v.type === 'wijs') {
      var d = PL.D[v.a];
      t = d.soort === 'slagader' ? 'Slagaders staan rechts in het schema: ze gaan van het hart af. Zoek het bloedvat dat naar ' + d.naar + ' gaat.' : d.soort === 'ader' ? 'Aders staan links in het schema: ze gaan terug naar het hart. Zoek het bloedvat dat van ' + d.van + ' komt.' : d.soort === 'hartdeel' ? 'Let op: in een tekening zit de rechterhelft van het hart links. Boezems zitten boven, kamers onder.' : 'Organen zijn de vakjes met een netje van haarvaten.';
    } else t = 'Let op: in de tekening zit de rechterhelft van het hart links. Boezems zitten boven, kamers onder. Slagaders vertrekken uit de kamers.';
    $('#o-fb').innerHTML = fb('hint', 'Hint.', t);
  }
  $('#o-controle').addEventListener('click', controleer);
  $('#o-hint').addEventListener('click', hint);
  $('#o-volg').addEventListener('click', function () { ronde.i++; toonVraag(); $('#o-vraag') && $('#o-vraag').focus(); });
}
function eindRonde() {
  var g = ronde.goed, gehaald = g >= 8;
  var best = lees('beste', {}), k = oKeuze + '_' + niv;
  if (!best[k] || g > best[k]) { best[k] = g; bewaar('beste', best); }
  var h = '<h2 class="ol-h2" tabindex="-1" id="o-eind">Ronde klaar: ' + g + ' van de 10 goed</h2>' +
    fb(gehaald ? 'goed' : 'hint', gehaald ? 'Gehaald!' : 'Nog niet gehaald.', gehaald ? 'Probeer nog een ronde, of kies een ander onderwerp.' : 'Je hebt 8 goed nodig. Kijk hieronder wat er misging en lees de uitleg nog eens door.');
  if (ronde.fouten.length) {
    var onderw = {};
    ronde.fouten.forEach(function (v) { onderw[v.o] = (onderw[v.o] || 0) + 1; });
    h += '<p style="margin:0">Fout gegaan:</p><ul style="margin:0;padding-left:1.2em">' + ronde.fouten.map(function (v) { return '<li>' + esc(v.q) + '</li>'; }).join('') + '</ul>';
    var meest = Object.keys(onderw).sort(function (a, b) { return onderw[b] - onderw[a]; })[0], ond = U.filter(function (o) { return o.id === meest; })[0];
    if (ond) h += '<p style="margin:0">Tip: lees de uitleg van <b>' + nrVan(ond) + ' ' + esc(ond.kort) + '</b> nog eens.</p><div class="ol-row"><button class="ol-btn-ghost" id="o-naaruitleg">Naar de uitleg van ' + ond.nr + '</button></div>';
  }
  h += '<div class="ol-row"><button class="ol-btn" id="o-nieuw">Nog een ronde</button></div>';
  $('#o-kaart').innerHTML = h; $('#o-eind').focus();
  $('#o-nieuw').addEventListener('click', nieuweRonde);
  var nu = $('#o-naaruitleg');
  if (nu) nu.addEventListener('click', function () { var m = ronde.fouten.map(function (v) { return v.o; }); var tel = {}; m.forEach(function (x) { tel[x] = (tel[x] || 0) + 1; }); var best2 = Object.keys(tel).sort(function (a, b) { return tel[b] - tel[a]; })[0]; uOnd = U.map(function (o) { return o.id; }).indexOf(best2); uStap = 0; bewaar('u_ond', uOnd); tekenUitlegChips(); zetTab('uitleg'); });
  tekenOefenChips();
}
opTab.oefenen = function () { if (!ronde) { tekenOefenChips(); nieuweRonde(); } };
opNiveau.push(function () {
  tekenOefenChips(); if (!$('#p-oefenen').hidden) nieuweRonde(); else ronde = null;
  tekenUitlegChips(); if (!$('#p-uitleg').hidden) tekenStap();
});

/* ================= start ================= */
/* Expliciete links gaan vóór opgeslagen keuzes. #oefen wordt door leren/ gebruikt. */
var onderwerp = urlKeuze.get('onderwerp');
var ondIndex = U.findIndex(function (o) { return o.id === onderwerp && ondZichtbaar(o); });
if (ondIndex >= 0) { uOnd = ondIndex; oKeuze = onderwerp; }
var stapKeuze = Number(urlKeuze.get('stap'));
if (Number.isInteger(stapKeuze) && stapKeuze > 0 && U[uOnd] && ondZichtbaar(U[uOnd])) uStap = Math.min(stapKeuze, stappenVan(U[uOnd]).length) - 1;
var deelKeuze = urlKeuze.get('deel');
if (['kaart', 'hart', 'bloed', 'afweer'].indexOf(deelKeuze) >= 0) vDeel = deelKeuze;
function tabVanHash() { return {'#oefen': 'oefenen', '#oefenen': 'oefenen', '#uitleg': 'uitleg', '#vrij': 'vrij'}[location.hash]; }
var hashTab = tabVanHash();
window.addEventListener('hashchange', function () { var t = tabVanHash(); if (t) zetTab(t); });
var eerste = hashTab || urlKeuze.get('tab') || lees('tab', null);
if (eerste === 'oefen') eerste = 'oefenen';
tekenUitlegChips();
zetTab(eerste && TABS.indexOf(eerste) >= 0 ? eerste : 'vrij');
})();
