/* Ademhalingslab – de app: tabbladen, uitleg, vrij proberen en oefenen.
   Voortgang en keuzes alleen in localStorage (voorvoegsel ademhaling_). */
(function () {
'use strict';
var AP = window.ADEMPLAAT2, TK = window.TK, F = TK.fig, U = window.UITLEG, V = window.VRAGEN;
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function lees(k, d) { try { var v = localStorage.getItem('ademhaling_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
function bewaar(k, v) { try { localStorage.setItem('ademhaling_' + k, JSON.stringify(v)); } catch (e) { /* geblokkeerd: dan maar niet onthouden */ } }
function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function hoofd(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function fb(soort, oordeel, tekst) {
  var ic = {goed: '✓', fout: '✗', hint: '!', info: 'i'}[soort];
  return '<div class="ol-feedback is-' + soort + '" role="status"><span class="ol-fb-icon" aria-hidden="true">' + ic + '</span><p><b>' + oordeel + '</b>' + (tekst ? ' ' + tekst : '') + '</p></div>';
}
function seg(sel, attr, waarde) { $$(sel + ' button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset[attr] === waarde ? 'true' : 'false'); }); }

/* ================= tabbladen ================= */
var urlKeuze = new URLSearchParams(location.search);
var TABS = ['vrij', 'uitleg', 'oefenen'], opTab = {}, wegTab = {};
var huidigeTab = null;
function zetTab(t, focus) {
  if (huidigeTab && huidigeTab !== t && wegTab[huidigeTab]) wegTab[huidigeTab]();
  huidigeTab = t;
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

/* uitleg bij delen die alleen in de anatomietekening (Uitleg) en de 3D-luchtwegen staan */
var ANAEXTRA = {
  haarvaten: {naam: 'haarvaten', tekst: 'Heel dunne bloedvaten. Ze liggen als een netje om de longblaasjes. Hun wand is maar één cel dik. Daardoor gaat zuurstof makkelijk het bloed in en koolstofdioxide eruit.'},
  longkwab: {naam: 'longen en longkwabben', tekst: 'Elke long bestaat uit delen: de longkwabben. De rechterlong heeft drie kwabben, de linkerlong twee. Links is minder ruimte, want daar ligt ook het hart. In elke kwab vertakken de bronchiën zich tot heel veel longblaasjes.'}
};

/* een tekening in een doos zetten; geeft een stopfunctie terug */
function toonFig(doos, naam, opt) {
  doos.innerHTML = '';
  opt = opt || {};
  if (naam === 'plaat') {
    var knop = document.createElement('button'); knop.className = 'speel'; knop.type = 'button'; doos.appendChild(knop);
    var o = {}; Object.keys(opt).forEach(function (k) { o[k] = opt[k]; });
    o.knop = knop; o.knopDoos = doos;
    var holder = document.createElement('div'); doos.appendChild(holder);
    var p = AP.maak(holder, o);
    return p.stop;
  }
  if (naam === 'anatomie' && !opt.klik) {
    var uit = document.createElement('div');
    opt = {klik: function (id) { var d = AP.D[id] || ANAEXTRA[id]; uit.innerHTML = d ? '<p style="margin:8px 0 0"><b>' + esc(hoofd(d.naam)) + ':</b> ' + esc(d.tekst) + '</p>' : ''; }};
    var f2 = F.anatomie(opt); doos.innerHTML = TK.uniek(f2.svg); doos.appendChild(uit);
    return f2.start(doos);
  }
  var fig = F[naam](opt);
  doos.innerHTML = TK.uniek(fig.svg);
  return fig.start ? fig.start(doos) : null;
}

/* ================= UITLEG ================= */
var uOnd = lees('u_ond', 0), uStap = 0, uStop = null;
if (!U[uOnd]) uOnd = 0;
function tekenUitlegChips() {
  $('#u-onderwerpen').innerHTML = U.map(function (o, i) { return '<button aria-pressed="' + (i === uOnd) + '" data-i="' + i + '">' + esc(o.kort) + '</button>'; }).join('');
  $$('#u-onderwerpen button').forEach(function (b) { b.addEventListener('click', function () { uOnd = +b.dataset.i; uStap = 0; bewaar('u_ond', uOnd); tekenUitlegChips(); tekenStap(); }); });
}
function stopFig() { if (uStop) { try { uStop(); } catch (e) {} uStop = null; } }
function gaNaarStap(id) {
  for (var i = 0; i < U.length; i++) for (var j = 0; j < U[i].stappen.length; j++) if (U[i].stappen[j].id === id) { uOnd = i; uStap = j; bewaar('u_ond', uOnd); tekenUitlegChips(); zetTab('uitleg'); $('#u-titel').focus(); return; }
}
/* Hulpknoppen onder de staptekst (gedeeld/uitleghulp.js): de teksten staan in uitleghulp.js, met de id van de stap als sleutel. */
function tekenHulp(s, laatste) { $('#u-hulp').innerHTML = UitlegHulp.html(s.id, window.HULP_ADEMHALING, {titel: s.titel, laatste: laatste}); UitlegHulp.koppel({gaNaar: gaNaarStap}); }
function tekenStap() {
  var o = U[uOnd], st = o.stappen;
  if (uStap >= st.length) uStap = st.length - 1;
  var s = st[uStap];
  $('#u-ld').innerHTML = '<li class="ld-kop">' + esc(o.titel) + ' · aan het eind kun je:</li>' + o.leerdoelen.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('');
  $('#u-stapnr').textContent = 'Stap ' + (uStap + 1) + ' van ' + st.length;
  $('#u-titel').textContent = s.titel;
  $('#u-tekst').innerHTML = s.tekst;
  $('#u-vorige').disabled = uStap === 0;
  var laatste = uStap === st.length - 1 && uOnd === U.length - 1;
  $('#u-volgende').disabled = laatste;
  tekenHulp(s, laatste);
  $('#u-volgende').textContent = uStap === st.length - 1 && !laatste ? 'Volgende onderwerp →' : 'Volgende →';
  $('#u-bol').innerHTML = st.map(function (x, i) { return '<button' + (i === uStap ? ' aria-current="step"' : '') + ' aria-label="Stap ' + (i + 1) + ': ' + esc(x.titel) + '">' + (i + 1) + '</button>'; }).join('');
  $$('#u-bol button').forEach(function (b, i) { b.addEventListener('click', function () { uStap = i; tekenStap(); }); });
  stopFig();
  uStop = toonFig($('#u-fig'), s.fig, s.opt);
}
$('#u-vorige').addEventListener('click', function () { if (uStap > 0) { uStap--; tekenStap(); $('#u-titel').focus(); } });
$('#u-volgende').addEventListener('click', function () {
  if (uStap < U[uOnd].stappen.length - 1) uStap++;
  else if (uOnd < U.length - 1) { uOnd++; uStap = 0; bewaar('u_ond', uOnd); tekenUitlegChips(); }
  tekenStap(); $('#u-titel').focus();
});
opTab.uitleg = function () { tekenStap(); };
wegTab.uitleg = stopFig;

/* ================= VRIJ PROBEREN ================= */
var DELEN = ['stelsel', 'klok', 'gas', 'lucht', 'inspanning', 'gezond', 'dieren'];
var vDeel = lees('v_deel', 'stelsel');
if (DELEN.indexOf(vDeel) < 0) vDeel = 'stelsel';
var lab = {};
function zetDeel(d) {
  if (lab[vDeel] && vDeel !== d) lab[vDeel].stop();
  vDeel = d; bewaar('v_deel', d);
  seg('#v-delen', 'deel', d);
  DELEN.forEach(function (x) { $('#v-' + x).hidden = x !== d; });
  lab[d].start();
}
$$('#v-delen button').forEach(function (b) { b.addEventListener('click', function () { zetDeel(b.dataset.deel); }); });
opTab.vrij = function () { zetDeel(vDeel); };
wegTab.vrij = function () { if (lab[vDeel]) lab[vDeel].stop(); };

/* ---------- het ademhalingsstelsel ---------- */
lab.stelsel = (function () {
  var p = null, modus = 'bekijk', soort = lees('soort', 'borst'), via = 'neus', drie = false, d3 = null;
  function info(id) {
    var d = AP.D[id];
    return '<h3>' + esc(hoofd(d.naam)) + '</h3><p>' + esc(d.tekst) + '</p>';
  }
  function klik(id, g) {
    if (modus === 'bekijk') {
      $$('.ad-deel', p.svg).forEach(function (x) { x.classList.toggle('gekozen', x === g); });
      $('#s-info').innerHTML = info(id);
    } else if (modus === 'benoem') benoemKlik(id, g);
  }
  function teken() {
    if (p) p.stop();
    p = AP.maak($('#s-plaat'), {klik: klik, namen: modus === 'bekijk' ? $('#s-namen').checked : modus === 'volg', modus: soort, via: via,
      lucht: modus === 'bekijk' ? $('#s-lucht').checked : false, ribben: modus !== 'bekijk' || $('#s-ribben').checked, knop: $('#s-speel'), knopDoos: $('#s-speel').parentNode, verbergNaam: modus === 'benoem', stil: modus !== 'bekijk',
      opFase: function (inad) { $('#s-fase').textContent = inad ? (soort === 'borst' ? 'Inademen: de tussenribspieren trekken samen.' : 'Inademen: het middenrif trekt samen en wordt platter.') : (soort === 'borst' ? 'Uitademen: de tussenribspieren ontspannen.' : 'Uitademen: het middenrif ontspant en wordt weer bol.'); }});
    $('#s-speel').hidden = modus !== 'bekijk';
    if (modus === 'volg') tekenVolg();
    if (modus === 'benoem') toonDoel();
  }
  /* ----- volg de lucht ----- */
  var VOLGT = {start: ['neusholte', 'mondholte'], neusholte: ['keelholte'], mondholte: ['keelholte'], keelholte: ['luchtpijp'], luchtpijp: ['bronchien'], bronchien: ['longblaasjes'], longblaasjes: ['bloed']};
  var AFLEIDERS = {start: ['slokdarm'], neusholte: ['mondholte', 'luchtpijp'], mondholte: ['slokdarm', 'luchtpijp'], keelholte: ['slokdarm', 'bronchien'], luchtpijp: ['slokdarm', 'longblaasjes', 'hart'], bronchien: ['middenrif', 'hart'], longblaasjes: ['middenrif', 'luchtpijp']};
  var FOUT = {
    slokdarm: 'Via de slokdarm kom je in de maag. Daar hoort voedsel, geen lucht. Lucht gaat de luchtpijp in.',
    hart: 'Het hart pompt bloed. Lucht komt er nooit in.',
    middenrif: 'Het middenrif is een spier en pees onder de longen. Daar gaat geen lucht doorheen.'
  };
  var plek = 'start', route = [];
  function naamVan(id) { return id === 'bloed' ? 'het bloed (haarvat)' : id === 'start' ? 'de lucht voor het gezicht' : AP.D[id].naam; }
  function tekenVolg() {
    if (!p) return;
    var vg = VOLGT[plek] || [];
    $$('.ad-deel', p.svg).forEach(function (g) { g.classList.toggle('gekozen', g.dataset.id === plek); g.classList.toggle('volgt', false); });
    var laag = $('.ad-lucht', p.svg), pt = plek === 'start' ? [118, 170] : p.punt(plek);
    laag.innerHTML = '<g class="ad-zelf" transform="translate(' + pt[0] + ' ' + pt[1] + ')"><circle r="15" fill="#fff" stroke="#e8343c" stroke-width="3"/><g transform="scale(1.4)">' + TK.o2(4.5) + '</g></g>';
    $('#s-waar').textContent = 'Je bent in: ' + naamVan(plek);
    if (plek === 'bloed') { $('#s-keuzes').innerHTML = ''; return; }
    var keuzes = schud(vg.concat(AFLEIDERS[plek] || []));
    $('#s-keuzes').innerHTML = keuzes.map(function (id) { return '<button class="ol-btn-ghost" data-id="' + id + '">' + esc(naamVan(id)) + '</button>'; }).join('');
    $$('#s-keuzes button').forEach(function (b) { b.addEventListener('click', function () { kies(b.dataset.id); }); });
    $('#s-route').innerHTML = route.map(function (id) { return '<span>' + esc(naamVan(id)) + '</span>'; }).join('→');
  }
  function kies(id) {
    var vg = VOLGT[plek] || [];
    if (vg.indexOf(id) < 0) {
      $('#s-volgfb').innerHTML = fb('fout', 'Die kant kan de lucht niet op.', FOUT[id] || ('Vanuit ' + naamVan(plek) + ' gaat de lucht niet direct naar ' + naamVan(id) + '. Kijk naar de tekening.'));
      return;
    }
    route.push(id); plek = id;
    var t = '';
    if (id === 'neusholte') t = fb('info', 'Goede keus!', 'Je wordt schoner, warmer en vochtiger. Stof blijft hangen in het slijm.');
    else if (id === 'mondholte') t = fb('info', 'Dat kan ook.', 'Maar door de neus word je schoner, warmer en vochtiger.');
    else if (id === 'longblaasjes') t = fb('info', 'In een longblaasje.', 'Hier liggen haarvaten vlak tegen de lucht. Waar ga je nu heen?');
    else if (id === 'bloed') t = fb('goed', 'Je bent in het bloed!', 'Dat is de gaswisseling: zuurstof gaat van het longblaasje naar het bloed. Je hecht je aan hemoglobine in een rode bloedcel. Het hart pompt je naar een cel die je gebruikt bij de verbranding.');
    $('#s-volgfb').innerHTML = t;
    tekenVolg();
    if (id === 'bloed') $('#s-route').innerHTML = route.map(function (r) { return '<span>' + esc(naamVan(r)) + '</span>'; }).join('→');
  }
  function startVolg() { plek = 'start'; route = []; $('#s-volgfb').innerHTML = ''; tekenVolg(); }
  /* ----- benoemen ----- */
  var DOELEN = ['neusholte', 'mondholte', 'keelholte', 'luchtpijp', 'slokdarm', 'bronchien', 'longen', 'longblaasjes', 'ribben', 'tussenribspieren', 'middenrif', 'ademcentrum', 'halsslagader'];
  var reeks = [], ri = 0, score = 0, wacht = false;
  function startBenoem() { reeks = schud(DOELEN).slice(0, 8); ri = 0; score = 0; wacht = false; $('#s-benoemfb').innerHTML = ''; if (p) toonDoel(); }
  function toonDoel() {
    $$('.ad-deel', p.svg).forEach(function (g) { g.classList.remove('goed', 'fout', 'gekozen'); });
    $('#s-score').textContent = score + ' van ' + ri + ' goed';
    if (ri >= reeks.length) { $('#s-doel').textContent = 'Klaar: ' + score + ' van de ' + reeks.length + ' goed.'; $('#s-benoemfb').innerHTML = fb(score >= 7 ? 'goed' : 'hint', score >= 7 ? 'Goed gedaan!' : 'Nog even oefenen.', 'Klik op Opnieuw voor een nieuwe ronde.'); return; }
    $('#s-doel').textContent = (ri + 1) + '. Klik op: ' + AP.D[reeks[ri]].naam;
  }
  function benoemKlik(id, g) {
    if (wacht || ri >= reeks.length) return;
    var doel = reeks[ri], ok = id === doel;
    if (ok) score++;
    $$('.ad-deel', p.svg).forEach(function (x) { if (x.dataset.id === doel) x.classList.add('goed'); else if (x === g) x.classList.add('fout'); });
    $('#s-benoemfb').innerHTML = ok ? fb('goed', 'Goed!', 'Dat is de ' + AP.D[doel].naam + '.') : fb('fout', 'Niet goed.', 'Jij klikte op: ' + AP.D[id].naam + '. De ' + AP.D[doel].naam + ' is groen omlijnd.');
    ri++; wacht = true;
    setTimeout(function () { wacht = false; if (p) toonDoel(); }, ok ? 900 : 1800);
  }
  function zetModus(m) {
    modus = m; seg('#s-modus', 'm', m);
    ['bekijk', 'volg', 'benoem'].forEach(function (x) { $('#s-' + x).hidden = x !== m; });
    if (m === 'volg') { plek = 'start'; route = []; $('#s-volgfb').innerHTML = ''; }
    if (m === 'benoem') { reeks = schud(DOELEN).slice(0, 8); ri = 0; score = 0; $('#s-benoemfb').innerHTML = ''; }
    if (zicht !== 'tekening' && m !== 'bekijk') zetZicht('tekening'); else teken();
  }
  $$('#s-modus button').forEach(function (b) { b.addEventListener('click', function () { zetModus(b.dataset.m); }); });
  $$('#s-soort button').forEach(function (b) { b.addEventListener('click', function () { soort = b.dataset.a; bewaar('soort', soort); seg('#s-soort', 'a', soort); if (p) p.zetModus(soort); if (d3) d3.modus(soort); }); });
  $$('#s-via button').forEach(function (b) { b.addEventListener('click', function () { via = b.dataset.v; seg('#s-via', 'v', via); if (p) p.zetVia(via); }); });
  $('#s-namen').addEventListener('change', function () { if (p) p.namen(this.checked); if (d3) d3.namen(this.checked); });
  $('#s-lucht').addEventListener('change', function () { if (p) p.zetLucht(this.checked); if (d3) d3.lucht(this.checked); });
  $('#s-ribben').addEventListener('change', function () { if (p && p.ribben) p.ribben(this.checked); });
  $('#s-opnieuw').addEventListener('click', startVolg);
  $('#s-bopnieuw').addEventListener('click', startBenoem);
  seg('#s-soort', 'a', soort);
  /* weergave: tekening, 3D-lichaam of 3D-luchtwegen */
  var zicht = 'tekening', lw = null;
  function zetZicht(z) {
    var oud = zicht; zicht = z; drie = z === 'lichaam' || z === 'luchtwegen';
    $$('#s-weergave button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.z === z ? 'true' : 'false'); });
    $('#s-2dwrap').hidden = z !== 'tekening';
    $('#s-3dwrap').hidden = z !== 'lichaam'; $('#s-lwwrap').hidden = z !== 'luchtwegen';
    var schema = z === 'tekening';
    $('#s-modus').hidden = !schema; $('#s-via').hidden = !schema; $('#s-fase').hidden = !schema; $('#s-bekijk .vraagje').hidden = !schema;
    $('#s-soort').hidden = z === 'luchtwegen';
    $('#s-ribben').parentNode.hidden = z !== 'tekening';
    if (!schema && modus !== 'bekijk') { modus = 'bekijk'; seg('#s-modus', 'm', 'bekijk'); ['bekijk', 'volg', 'benoem'].forEach(function (x) { $('#s-' + x).hidden = x !== 'bekijk'; }); }
    if (!schema && p) { p.stop(); p = null; }
    if (oud === 'lichaam' && d3) d3.pauze();
    if (oud === 'luchtwegen' && lw) lw.pauze();
    $('#s-speel').hidden = schema && modus !== 'bekijk';
    $('#s-info').innerHTML = '<p class="ol-muted" style="margin:0">Klik op een onderdeel. Of gebruik Tab en Enter.</p>';
    if (z === 'tekening') teken();
    else if (z === 'lichaam') { if (!d3) laad3D(); else d3.start(); }
    else { if (!lw) laadLw(); else lw.start(); }
  }
  function zet3D(aan) { zetZicht(aan ? 'lichaam' : 'tekening'); }
  var EXTRA = ANAEXTRA;
  function infoVan(id) { var d = AP.D[id] || EXTRA[id]; return d ? '<h3>' + esc(hoofd(d.naam)) + '</h3><p>' + esc(d.tekst) + '</p>' : ''; }
  function laad3D() {
    function mislukt(e) { $('#stage3d').innerHTML = '<div class="melding">Het 3D-lichaam kan hier niet laden. Gebruik de tekening.</div>'; if (e && window.console) console.warn(e); }
    function verder() {
      import('./ademhaling-3d.js').then(function (m) {
        d3 = m.maak($('#stage3d'), {knop: $('#s-speel'), namen: $('#s-namen').checked, lucht: $('#s-lucht').checked, modus: soort, opKies: function (id) { if (AP.D[id]) $('#s-info').innerHTML = info(id); else if (id === 'lever' || id === 'darm') $('#s-info').innerHTML = '<h3>' + (id === 'lever' ? 'Lever' : 'Maag') + '</h3><p>Hoort niet bij het ademhalingsstelsel. Het ligt in de buikholte, onder het middenrif.</p>'; }});
        if (zicht === 'lichaam') d3.start(); else d3.pauze();
      }).catch(mislukt);
    }
    if (window.BLOEDSOMLOOP_TORSO) return verder();
    var s = document.createElement('script');
    s.src = '../bloedsomloop/bloedsomloop-torso.js';
    s.onload = verder; s.onerror = mislukt;
    document.head.appendChild(s);
  }
  function laadLw() {
    function mislukt(e) { $('#stagelw').innerHTML = '<div class="melding">De 3D-luchtwegen kunnen hier niet laden. Gebruik de tekening.</div>'; if (e && window.console) console.warn(e); }
    function verder() {
      import('./ademhaling-luchtwegen3d.js').then(function (m) {
        lw = m.maak($('#stagelw'), {knop: $('#s-speel'), namen: $('#s-namen').checked, lucht: $('#s-lucht').checked, opKies: function (id) { $('#s-info').innerHTML = infoVan(id); }});
        if (zicht === 'luchtwegen') lw.start(); else lw.pauze();
      }).catch(mislukt);
    }
    if (window.ADEM_LONG3D) return verder();
    var s = document.createElement('script');
    s.src = 'ademhaling-luchtwegen-model.js';
    s.onload = verder; s.onerror = mislukt;
    document.head.appendChild(s);
  }
  $$('#s-weergave button').forEach(function (b) { b.addEventListener('click', function () { zetZicht(b.dataset.z); }); });
  $('#s-namen').addEventListener('change', function () { if (lw) lw.namen(this.checked); });
  $('#s-lucht').addEventListener('change', function () { if (lw) lw.lucht(this.checked); });
  return {
    start: function () { zetZicht(zicht); },
    stop: function () { if (p) { p.stop(); p = null; } if (d3) d3.pauze(); if (lw) lw.pauze(); }
  };
})();

/* ---------- klokmodel ---------- */
lab.klok = (function () {
  var doos = $('#k-fig'), sl = $('#k-vlies');
  function teken() {
    var fig = F.klok({handmatig: true, vergelijk: $('#k-vergelijk').checked});
    doos.innerHTML = TK.uniek(fig.svg); fig.start(doos);
    doos._klok(sl.value / 100); doos._klok(sl.value / 100);
    tekst();
  }
  var vorig = Number(sl.value);
  function tekst(bewegen) {
    var positie = Number(sl.value), v = positie / 100, w = v < .34 ? 'omhoog' : v > .66 ? 'omlaag' : 'half';
    $('#k-vliesw').textContent = w; sl.setAttribute('aria-valuetext', 'vlies ' + w);
    var richting = bewegen ? Math.sign(positie - vorig) : 0;
    vorig = positie;
    var evenwicht = 'Als het vlies stil wordt gehouden en de luchtstroom stopt, is de luchtdruk in de ballonnen weer gelijk aan buiten.';
    $('#k-tekst').innerHTML = richting > 0 ? fb('info', 'Vlies naar beneden.', 'Tijdens het omlaag bewegen: ruimte groter → ballonnen groter → luchtdruk in de ballonnen even lager dan buiten → lucht stroomt naar binnen. ' + evenwicht) :
      richting < 0 ? fb('info', 'Vlies naar boven.', 'Tijdens het omhoog bewegen: ruimte kleiner → ballonnen kleiner → luchtdruk in de ballonnen even hoger dan buiten → lucht stroomt naar buiten. ' + evenwicht) :
      fb('info', 'Vlies op deze stand.', 'Beweeg het vlies omhoog of omlaag. ' + evenwicht);
  }
  sl.addEventListener('input', function () { doos._klok && doos._klok(sl.value / 100); tekst(true); });
  $('#k-vergelijk').addEventListener('change', teken);
  return {start: teken, stop: function () {}};
})();

/* ---------- gaswisseling ---------- */
lab.gas = (function () {
  var plek = 'long', stop = null;
  var INFO = {
    long: '<h3>In een longblaasje</h3><p>Het bloed dat aankomt, is zuurstofarm. In het longblaasje zit lucht met veel zuurstof.</p><ul style="margin:6px 0 0;padding-left:1.2em"><li><b>Zuurstof</b> gaat van het longblaasje naar het bloed.</li><li><b>Koolstofdioxide</b> gaat van het bloed naar het longblaasje.</li></ul><p>Zuurstof hoeft maar door twee dunne lagen cellen. Daarom gaat het razendsnel. In het bloed hecht zuurstof zich aan hemoglobine in de rode bloedcellen.</p>',
    spier: '<h3>In een spier</h3><p>Het bloed dat aankomt, is zuurstofrijk. De spiercellen gebruiken zuurstof bij de verbranding en maken koolstofdioxide.</p><ul style="margin:6px 0 0;padding-left:1.2em"><li><b>Zuurstof</b> gaat van het bloed naar de spiercellen.</li><li><b>Koolstofdioxide</b> gaat van de spiercellen naar het bloed.</li></ul><p>Zie je het verschil met het longblaasje? De gassen gaan precies de andere kant op.</p>'
  };
  function teken() { if (stop) stop(); stop = toonFig($('#g-fig'), 'gaswisseling', {plek: plek}); seg('#g-plek', 'p', plek); $('#g-info').innerHTML = INFO[plek]; }
  $$('#g-plek button').forEach(function (b) { b.addEventListener('click', function () { plek = b.dataset.p; teken(); }); });
  return {start: teken, stop: function () { if (stop) { stop(); stop = null; } }};
})();

/* ---------- lucht in en uit ---------- */
lab.lucht = (function () {
  var toon = 'beide';
  var GAS = {
    stikstof: ['Stikstof', 'In: 78%. Uit: 78%. Je lichaam doet niets met stikstof. Je ademt het in en weer uit.'],
    zuurstof: ['Zuurstof', 'In: 21%. Uit: 16%. Een deel van de zuurstof gaat in de longblaasjes je bloed in. Er blijft nog 16% over: genoeg voor mond-op-mondbeademing.'],
    koolstofdioxide: ['Koolstofdioxide', 'In: 0,04%. Uit: 4%. Koolstofdioxide komt uit je cellen. Het bloed brengt het naar de longblaasjes en je ademt het uit.'],
    waterdamp: ['Waterdamp', 'De hoeveelheid waterdamp in de lucht wisselt: op een regenachtige dag is het meer. Uitgeademde lucht bevat altijd meer waterdamp. Adem maar eens tegen een koude ruit. Uitgeademde lucht is ook warmer.']
  };
  function teken() { toonFig($('#l-fig'), 'lucht', {toon: toon}); seg('#l-toon', 't', toon); }
  $$('#l-toon button').forEach(function (b) { b.addEventListener('click', function () { toon = b.dataset.t; teken(); }); });
  $$('#l-gas button').forEach(function (b) {
    b.addEventListener('click', function () {
      $$('#l-gas button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      var g = GAS[b.dataset.g]; $('#l-info').innerHTML = '<h3 style="margin-top:8px">' + g[0] + '</h3><p style="margin:4px 0 0">' + g[1] + '</p>';
    });
  });
  return {start: teken, stop: function () {}};
})();

/* ---------- inspanning ---------- */
lab.inspanning = (function () {
  var doos = $('#i-fig'), sl = $('#i-niv'), stop = null;
  function tekst() {
    var x = sl.value / 100;
    var t = x < .2 ? ['Je zit rustig.', 'Je spieren verbranden weinig. Er komt weinig koolstofdioxide in je bloed. Je ademt rustig en niet diep.'] :
      x < .65 ? ['Je wandelt.', 'Je spieren verbranden meer glucose. Er komt meer koolstofdioxide in je bloed. De zintuigen in je halsslagaders meten dat. Je ademt wat sneller en dieper.'] :
      ['Je rent hard.', 'Je spieren verbranden veel glucose en hebben veel zuurstof nodig. Er komt veel koolstofdioxide in je bloed. Het ademcentrum laat je ademhalingsspieren hard werken: je ademt snel en diep.'];
    $('#i-tekst').innerHTML = fb('info', t[0], t[1]);
    sl.setAttribute('aria-valuetext', t[0]);
  }
  function start() { if (stop) stop(); stop = toonFig(doos, 'inspanning', {niveau: sl.value / 100}); tekst(); }
  sl.addEventListener('input', function () { if (doos._zet) doos._zet(sl.value / 100); tekst(); });
  $$('#v-inspanning [data-i]').forEach(function (b) { b.addEventListener('click', function () { sl.value = b.dataset.i; if (doos._zet) doos._zet(sl.value / 100); tekst(); }); });
  return {start: start, stop: function () { if (stop) { stop(); stop = null; } }};
})();

/* ---------- gezonde en zieke longen ---------- */
lab.gezond = (function () {
  var keuze = 'gezond', stop = null;
  var LIJST = [['gezond', 'Gezond'], ['fijnstof', 'Fijnstof'], ['roken', 'Roken'], ['astma', 'Astma-aanval'], ['bronchitis', 'Bronchitis'], ['emfyseem', 'Longemfyseem (COPD)']];
  var INFO = {
    gezond: '<h3>Gezonde longen</h3><p>De luchtweg is wijd open. Het slijm vangt stof op en de trilhaartjes bewegen het naar de keelholte. De longblaasjes vormen een trosje met heel veel oppervlak. Om elk longblaasje ligt een netje van haarvaten.</p>',
    fijnstof: '<h3>Fijnstof</h3><p>Grote stofdeeltjes blijven in het slijm hangen. Fijnstof niet: het komt tot in de longblaasjes en blijft daar plakken. Er blijft minder oppervlak over voor de gaswisseling. Fijnstof kan ook ontstekingen veroorzaken.</p><p>Fijnstof komt uit het verkeer, huishoudens, de industrie en de landbouw.</p>',
    roken: '<h3>Roken</h3><p><b>Teer</b> legt een laagje op de longblaasjes (de bruine rand) en maakt de trilhaartjes kapot. Er hoopt zich slijm op: rokers hoesten. <b>Koolmonoxide</b> hecht zich aan hemoglobine, zodat het bloed minder zuurstof vervoert. <b>Nicotine</b> maakt verslaafd.</p><p>Een vape bevat ook nicotine. Wie de rook van een ander inademt, is een meeroker.</p>',
    astma: '<h3>Astma-aanval</h3><p>De spiertjes in de wand van de luchtweg trekken samen (de dikke rode ring) en het slijmvlies zwelt op. Er kan veel minder lucht door. Je wordt benauwd.</p><p>Een aanval kan komen door koud, mistig weer of door stoffen in de lucht, zoals fijnstof. Medicijnen uit een puffer laten de spiertjes ontspannen.</p>',
    bronchitis: '<h3>Bronchitis</h3><p>De bronchiën (de vertakkingen van de luchtpijp) zijn ontstoken: het slijmvlies is rood en dik, en er is extra slijm. Je bent benauwd en hoest.</p><p>Vaak door een virus, een bacterie of rookdeeltjes. Meestal gaat het na een paar weken over. Chronische bronchitis gaat niet meer over; die komt vaak door roken.</p>',
    emfyseem: '<h3>Longemfyseem (COPD)</h3><p>De longblaasjes zijn kapot. Een trosje longblaasjes is één groot, slap blaasje geworden. Het oppervlak is veel kleiner, dus er is veel minder gaswisseling. Je bent snel benauwd.</p><p>Chronische bronchitis en longemfyseem heten samen COPD. COPD gaat niet over. Bij ernstige COPD kan iemand extra zuurstof krijgen via een neusbril.</p>'
  };
  function teken() {
    if (stop) stop();
    $('#z-kies').innerHTML = LIJST.map(function (l) { return '<button data-z="' + l[0] + '" aria-pressed="' + (l[0] === keuze) + '">' + l[1] + '</button>'; }).join('');
    $$('#z-kies button').forEach(function (b) { b.addEventListener('click', function () { keuze = b.dataset.z; teken(); }); });
    stop = toonFig($('#z-fig'), 'longziek', {toestand: keuze});
    $('#z-info').innerHTML = INFO[keuze];
  }
  return {start: teken, stop: function () { if (stop) { stop(); stop = null; } }};
})();

/* ---------- dieren ---------- */
lab.dieren = (function () {
  var keuze = 'vis', stop = null;
  var LIJST = [['vis', 'Vis'], ['insect', 'Insect'], ['vogel', 'Vogel'], ['kikker', 'Kikker'], ['regenworm', 'Regenworm']];
  var INFO = {
    vis: '<h3>Vis: kieuwen</h3><p>De vis hapt water. Het water stroomt langs de kieuwen en gaat bij de kieuwdeksels naar buiten. De kieuwplaatjes zijn dun en hebben veel haarvaten. Daar neemt het bloed zuurstof op uit het water.</p><p>Een vis is koudbloedig en heeft minder zuurstof nodig dan een warmbloedig dier.</p>',
    insect: '<h3>Insect: tracheeën</h3><p>Lucht gaat via openingen aan de zijkant van het lichaam de tracheeën in. De fijnste buisjes komen tot vlak bij de cellen. Het bloed van een insect vervoert geen zuurstof.</p><p>Door het achterlijf op en neer te bewegen, pompt het insect lucht in en uit.</p>',
    vogel: '<h3>Vogel: longen en luchtzakken</h3><p>Een vogel heeft luchtzakken voor en achter de longen. Bij het inademen gaat verse lucht naar de achterste luchtzakken. Bij het uitademen gaat die verse lucht door de longen.</p><p>Zo stroomt er bij inademen én uitademen verse lucht door de longen. Bij de mens gaat de lucht heen en weer.</p>',
    kikker: '<h3>Kikker: kieuwen, longen en huid</h3><p>Een kikkervisje leeft in het water. Het ademt met uitwendige kieuwen en door zijn huid. Als het poten krijgt, verdwijnen de kieuwen en groeien er longen.</p><p>Een volwassen kikker ademt met zijn longen en door zijn huid.</p>',
    regenworm: '<h3>Regenworm: door de huid</h3><p>Een regenworm heeft geen longen, kieuwen of tracheeën. Zuurstof gaat door zijn huid het bloed in. Daarvoor moet de huid dun en altijd vochtig zijn. In de bodem lukt dat goed.</p>'
  };
  function teken() {
    if (stop) stop();
    $('#d-kies').innerHTML = LIJST.map(function (l) { return '<button data-d="' + l[0] + '" aria-pressed="' + (l[0] === keuze) + '">' + l[1] + '</button>'; }).join('');
    $$('#d-kies button').forEach(function (b) { b.addEventListener('click', function () { keuze = b.dataset.d; teken(); }); });
    stop = toonFig($('#d-fig'), 'dier', {soort: keuze});
    $('#d-info').innerHTML = INFO[keuze];
  }
  return {start: teken, stop: function () { if (stop) { stop(); stop = null; } }};
})();

/* ================= OEFENEN ================= */
var oKeuze = lees('o_keuze', 'alles'), ronde = null;
function tekenOefenChips() {
  var OND = [{id: 'alles', kort: 'Alles door elkaar'}].concat(U.map(function (o) { return {id: o.id, kort: o.kort}; }));
  if (!OND.some(function (o) { return o.id === oKeuze; })) oKeuze = 'alles';
  $('#o-kies').innerHTML = OND.map(function (o) { return '<button aria-pressed="' + (o.id === oKeuze) + '" data-o="' + o.id + '">' + esc(o.kort) + '</button>'; }).join('');
  $$('#o-kies button').forEach(function (b) { b.addEventListener('click', function () { oKeuze = b.dataset.o; bewaar('o_keuze', oKeuze); tekenOefenChips(); nieuweRonde(); }); });
  var best = lees('beste', {}), k = best[oKeuze];
  $('#o-beste').textContent = k != null ? 'Jouw beste ronde hier: ' + k + ' van de 10.' : 'Een ronde heeft 10 vragen. Bij 8 goed heb je hem gehaald.';
}
/* aanwijsvragen bij de plaat, gemaakt uit de onderdelen */
function plaatVragen() {
  return ['neusholte', 'mondholte', 'keelholte', 'luchtpijp', 'slokdarm', 'bronchien', 'longen', 'longblaasjes', 'ribben', 'tussenribspieren', 'middenrif', 'halsslagader'].map(function (id) {
    return {o: id === 'longblaasjes' ? 'gaswisseling' : 'ademhalen', type: 'wijs', q: 'Klik in de tekening op: ' + AP.D[id].naam + '.', a: id};
  });
}
function nieuweRonde() {
  var pool = V.filter(function (v) { return oKeuze === 'alles' || v.o === oKeuze; });
  var pv = plaatVragen().filter(function (v) { return oKeuze === 'alles' || v.o === oKeuze; });
  var nPlaat = oKeuze === 'ademhalen' ? 3 : oKeuze === 'alles' ? 2 : oKeuze === 'gaswisseling' ? 1 : 0;
  var gekozen = schud(pv).slice(0, nPlaat);
  var vlg = schud(pool.filter(function (v) { return v.type === 'volgorde'; })).slice(0, 1);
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
  if (ronde.i >= ronde.vragen.length) return eindRonde();
  var v = ronde.vragen[ronde.i], antw = null, nagekeken = false, hintGebruikt = false;
  $('#o-kaart').innerHTML = '<p class="vraag" id="o-vraag" tabindex="-1">' + esc(v.q) + '</p><div id="o-in"></div>' +
    '<div id="o-fb" aria-live="polite"></div><div class="ol-row"><button class="ol-btn" id="o-controle">Controleer</button><button class="ol-btn-ghost" id="o-hint">Hint</button><button class="ol-btn-ghost" id="o-volg" hidden>Volgende →</button></div>';
  var inEl = $('#o-in'), opts, volg, plaat = null;
  if (v.type === 'mc') {
    var ix = v.opts.map(function (o, i) { return i; });
    if (!v.vast) ix = schud(ix);
    var od = document.createElement('div'); od.className = 'opties'; od.setAttribute('role', 'group'); od.setAttribute('aria-labelledby', 'o-vraag');
    od.innerHTML = ix.map(function (i) { return '<button aria-pressed="false" data-i="' + i + '">' + esc(v.opts[i]) + '</button>'; }).join('');
    inEl.appendChild(od); opts = od;
    $$('button', od).forEach(function (b) { b.addEventListener('click', function () { if (nagekeken) return; antw = +b.dataset.i; $$('button', od).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); }); });
  } else if (v.type === 'volgorde') {
    volg = schud(v.items.map(function (x, i) { return i; }));
    if (volg.every(function (x, i) { return x === i; })) volg.reverse();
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
  } else if (v.type === 'wijs') {
    var fd = document.createElement('div'); fd.className = 'figuur vraagfig'; inEl.appendChild(fd);
    plaat = AP.maak(fd, {stil: true, lucht: false, namen: false, verbergNaam: true, klik: function (id, g) {
      if (nagekeken) return; antw = id;
      $$('.ad-deel', fd).forEach(function (x) { x.classList.toggle('gekozen', x === g); });
      $('#o-fb').innerHTML = '<p class="ol-muted" style="margin:0">Gekozen. Klik op Controleer.</p>';
    }});
    vStop = plaat.stop;
  }
  function controleer() {
    if (nagekeken) return;
    var ok, uitleg = v.uitleg || '';
    if (v.type === 'mc') {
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
      $$('.ad-deel', plaat.svg).forEach(function (g) { g.classList.remove('gekozen'); if (g.dataset.id === v.a) g.classList.add('goed'); else if (g.dataset.id === antw) g.classList.add('fout'); });
      plaat.namen(true);
      uitleg = (ok ? '' : 'Jij klikte op: ' + AP.D[antw].naam + '. Het goede antwoord is groen omlijnd: ' + AP.D[v.a].naam + '. ') + AP.D[v.a].tekst.split('. ').slice(0, 2).join('. ') + '.';
    }
    nagekeken = true;
    ronde.uitslag[ronde.i] = ok; if (ok) ronde.goed++; else ronde.fouten.push(v);
    $('#o-fb').innerHTML = fb(ok ? 'goed' : 'fout', ok ? (hintGebruikt ? 'Goed, met een hint.' : 'Goed!') : 'Niet goed.', uitleg);
    $('#o-controle').hidden = true; $('#o-hint').hidden = true; $('#o-volg').hidden = false; $('#o-volg').focus();
    tekenVoortgang();
  }
  function hint() {
    hintGebruikt = true;
    var t = '';
    if (v.type === 'mc') {
      var fout = $$('button', opts).filter(function (b) { return +b.dataset.i !== v.a && !b.disabled; });
      if (fout.length > 1) { var w = fout[Math.floor(Math.random() * fout.length)]; w.disabled = true; w.style.opacity = .4; if (antw === +w.dataset.i) antw = null; t = 'Eén fout antwoord is weggehaald.'; }
      else t = 'Er zijn nog maar twee antwoorden over. Denk goed na!';
    } else if (v.type === 'volgorde') t = 'De eerste is: ' + v.items[0] + '. De laatste is: ' + v.items[v.items.length - 1] + '.';
    else t = 'Het hoofd staat van opzij, de borst van voren. ' + ({neusholte: 'Zoek de holte achter de neus.', mondholte: 'Zoek de holte met de tong.', keelholte: 'Zoek de ruimte achter de neus en de mond.', luchtpijp: 'Zoek de buis met ringen naar de longen.', slokdarm: 'Zoek de buis naast de luchtpijp, naar de maag.', bronchien: 'Zoek de vertakkingen in de longen.', longen: 'Zoek de twee grote roze organen.', longblaasjes: 'Kijk naar de vergroting.', ribben: 'Zoek de botten om de borst.', tussenribspieren: 'Zoek de streepjes tussen de ribben.', middenrif: 'Zoek de koepel onder de longen.', halsslagader: 'Zoek het rode bloedvat in de hals.', ademcentrum: 'Zoek in de hersenen, onderaan.', hart: 'Zoek het orgaan tussen de longen.'}[v.a] || '');
    $('#o-fb').innerHTML = fb('hint', 'Hint.', t);
  }
  $('#o-controle').addEventListener('click', controleer);
  $('#o-hint').addEventListener('click', hint);
  $('#o-volg').addEventListener('click', function () { ronde.i++; toonVraag(); $('#o-vraag') && $('#o-vraag').focus(); });
}
function eindRonde() {
  var g = ronde.goed, gehaald = g >= 8;
  var best = lees('beste', {});
  if (best[oKeuze] == null || g > best[oKeuze]) { best[oKeuze] = g; bewaar('beste', best); }
  var h = '<h2 class="ol-h2" tabindex="-1" id="o-eind">Ronde klaar: ' + g + ' van de 10 goed</h2>' +
    fb(gehaald ? 'goed' : 'hint', gehaald ? 'Gehaald!' : 'Nog niet gehaald.', gehaald ? 'Probeer nog een ronde, of kies een ander onderwerp.' : 'Je hebt 8 goed nodig. Kijk hieronder wat er misging en lees de uitleg nog eens door.');
  var ond = null;
  if (ronde.fouten.length) {
    var tel = {};
    ronde.fouten.forEach(function (v) { tel[v.o] = (tel[v.o] || 0) + 1; });
    h += '<p style="margin:0">Fout gegaan:</p><ul style="margin:0;padding-left:1.2em">' + ronde.fouten.map(function (v) { return '<li>' + esc(v.q) + '</li>'; }).join('') + '</ul>';
    var meest = Object.keys(tel).sort(function (a, b) { return tel[b] - tel[a]; })[0];
    ond = U.filter(function (o) { return o.id === meest; })[0];
    if (ond) h += '<div class="ol-row"><button class="ol-btn-ghost" id="o-naaruitleg">Lees de uitleg van ' + esc(ond.kort) + '</button></div>';
  }
  h += '<div class="ol-row"><button class="ol-btn" id="o-nieuw">Nog een ronde</button></div>';
  $('#o-kaart').innerHTML = h; $('#o-eind').focus();
  $('#o-nieuw').addEventListener('click', nieuweRonde);
  var nu = $('#o-naaruitleg');
  if (nu) nu.addEventListener('click', function () { uOnd = U.indexOf(ond); uStap = 0; bewaar('u_ond', uOnd); tekenUitlegChips(); zetTab('uitleg'); });
  tekenOefenChips();
}
opTab.oefenen = function () { if (!ronde) { tekenOefenChips(); nieuweRonde(); } };

/* ================= start ================= */
/* Expliciete links gaan vóór opgeslagen keuzes. #oefen wordt door leren/ gebruikt. */
var onderwerp = urlKeuze.get('onderwerp');
var ondIndex = U.findIndex(function (o) { return o.id === onderwerp; });
if (ondIndex >= 0) { uOnd = ondIndex; oKeuze = onderwerp; }
var stapKeuze = Number(urlKeuze.get('stap'));
if (Number.isInteger(stapKeuze) && stapKeuze > 0) uStap = Math.min(stapKeuze, U[uOnd].stappen.length) - 1;
var deelKeuze = urlKeuze.get('deel');
if (DELEN.indexOf(deelKeuze) >= 0) vDeel = deelKeuze;
function tabVanHash() { return {'#oefen': 'oefenen', '#oefenen': 'oefenen', '#uitleg': 'uitleg', '#vrij': 'vrij'}[location.hash]; }
window.addEventListener('hashchange', function () { var t = tabVanHash(); if (t) zetTab(t); });
var eerste = tabVanHash() || urlKeuze.get('tab') || lees('tab', null);
if (eerste === 'oefen') eerste = 'oefenen';
tekenUitlegChips();
zetTab(eerste && TABS.indexOf(eerste) >= 0 ? eerste : 'vrij');
var terugNaar = UitlegHulp.hervat();
if (terugNaar) gaNaarStap(terugNaar);
})();
