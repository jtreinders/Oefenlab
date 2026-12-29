/* Cellenlab – de app: tabbladen, uitleg, vrij proberen en oefenen.
   Opbouw zoals het Ademhalingslab. Voortgang en keuzes alleen in localStorage (voorvoegsel cellen_). */
(function () {
'use strict';
var CT = window.CT, U = window.UITLEG, V = window.VRAGEN, D = CT.D, M = CT.MDELEN;
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function lees(k, d) { try { var v = localStorage.getItem('cellen_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
function bewaar(k, v) { try { localStorage.setItem('cellen_' + k, JSON.stringify(v)); } catch (e) { /* geblokkeerd: dan maar niet onthouden */ } }
function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;'); }
function hoofd(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function fb(soort, oordeel, tekst) {
  var ic = {goed: '✓', fout: '✗', hint: '!', info: 'i'}[soort];
  return '<div class="ol-feedback is-' + soort + '" role="status"><span class="ol-fb-icon" aria-hidden="true">' + ic + '</span><p><b>' + oordeel + '</b>' + (tekst ? ' ' + tekst : '') + '</p></div>';
}
function seg(sel, attr, waarde) { $$(sel + ' button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset[attr] === waarde ? 'true' : 'false'); }); }
var stil = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
function deelInfo(id) { var d = D[id] || M[id]; return d ? '<h3>' + esc(hoofd(d.naam)) + (d.th ? ' <span class="th">extra</span>' : '') + '</h3><p>' + esc(d.tekst) + '</p>' + CT.detail(id) : ''; }
var FOTO = {
  'hooke-kurk': 'Robert Hooke, Micrographia (1665), publiek domein',
  'pantoffeldiertje': 'MTadey, CC BY 4.0', 'rode-ui': 'Adrian J. Hunter, CC BY-SA 3.0', 'wangslijmvlies': 'Kyreb, CC0',
  'bacterie-ecoli': 'Eric Erbe en Christopher Pooley (USDA), publiek domein', 'schimmel-penicillium': 'Ajay Kumar Chaurasiya, CC BY-SA 4.0',
  'virus-corona': 'NIAID, CC BY 2.0', 'chromosomen': 'NHGRI, publiek domein', 'celdeling-ui': 'Norbert Nagel, CC BY-SA 4.0',
  'waterpest': 'M. Aderholt, CC BY 4.0', 'veld-waterpest': 'M. Aderholt, CC BY 4.0 (uitsnede)', 'huidmondjes': 'Trương Minh Khải, CC BY 4.0'
};
function foto(src, alt, bij) {
  return '<figure class="foto"><img src="beelden/' + src + '.webp" alt="' + esc(alt) + '" loading="lazy">' +
    '<figcaption>' + esc(bij || '') + ' <span class="bron">' + (src === 'chromosomen' ? 'Afbeelding: ' : 'Foto: ') + esc(FOTO[src] || '') + '</span></figcaption></figure>';
}

// Uitsnede van hetzelfde bronbeeld, geen nieuwe microscoopfoto of meting.
function fotoDetail(src) {
  var d = src === 'chromosomen' ? {
    view:'195 215 145 242',w:1600,h:901,cls:'chromosomen-detail',
    titel:'Bekijk twee chromosomenparen van dichtbij',
    alt:'De paren 1 en 2 uit het schema. Ieder paar bestaat uit twee chromosomen.',
    bij:'Dit zijn slechts twee van de 23 paren uit het schema. Tel per paar twee chromosomen.',
    bron:'Human_karyotype_diagram_showing_autosomes_and_sex_chromosomes_-_NHGRI.jpg',licentie:'https://creativecommons.org/publicdomain/mark/1.0/',recht:'publiek domein',mark:''
  } : src === 'schimmel-penicillium' ? {
    view:'650 140 550 560',w:1600,h:900,cls:'',
    titel:'Bekijk de schimmeldraad en sporen van dichtbij',
    alt:'Vergroot deel van dezelfde foto: een lange schimmeldraad met vertakte uiteinden en ronde sporen.',
    bij:'1. Schimmeldraad. 2. Sporen aan de vertakte uiteinden. Het blauw komt door een kleurstof.',
    bron:'Penicillium_in_LPCB_Tease_Mount_Microscopy.jpg',licentie:'https://creativecommons.org/licenses/by-sa/4.0/',recht:'CC BY-SA 4.0',
    mark:'<g stroke="#fff" stroke-width="6" fill="none"><path d="M715 520 L790 550 M1150 218 L1050 260"/></g><g stroke="#183c48" stroke-width="3" fill="none"><path d="M715 520 L790 550 M1150 218 L1050 260"/></g><g font-size="29" text-anchor="middle" fill="#fff" font-weight="700"><circle cx="715" cy="520" r="22" fill="#183c48" stroke="#fff" stroke-width="3"/><text x="715" y="530">1</text><circle cx="1150" cy="218" r="22" fill="#183c48" stroke="#fff" stroke-width="3"/><text x="1150" y="228">2</text></g>'
  } : null;
  if (!d) return '';
  return '<figure class="foto-detail '+d.cls+'"><p class="ol-label">'+d.titel+'</p><svg viewBox="'+d.view+'" role="img" aria-label="'+esc(d.alt)+'"><image href="beelden/'+src+'.webp" width="'+d.w+'" height="'+d.h+'"/>'+d.mark+'</svg><figcaption>'+d.bij+' Zelfde bronbeeld, uitgesneden in de weergave. <a href="beelden/'+src+'.webp" target="_blank" rel="noopener">Volledig beeld vergroten</a>. <a href="https://commons.wikimedia.org/wiki/File:'+d.bron+'" target="_blank" rel="noopener">Bron</a> · '+esc(FOTO[src])+' · <a href="'+d.licentie+'">'+d.recht+'</a>.</figcaption></figure>';
}

function schaal(kies) { return '<div class="schaal" tabindex="0" role="group" aria-label="Schaal van groottes; schuif opzij om alles te zien">' + CT.grootte(kies) + '</div><p class="schuifhint">Schuif de schaal opzij om alles te zien.</p>'; }

/* ================= tabbladen ================= */
var urlKeuze = new URLSearchParams(location.search);
var TABS = ['vrij', 'uitleg', 'oefenen'], opTab = {}, wegTab = {}, huidigeTab = null;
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

/* ================= tekeningen in een doos ================= */
/* geeft een stopfunctie terug (voor animaties) */
function toonFig(doos, naam, opt, opKlik) {
  opt = opt || {};
  var uit = null;
  function info(id) { if (uit) uit.innerHTML = deelInfo(id); }
  function klikker(id, g) { $$('.cd-deel', doos).forEach(function (x) { x.classList.toggle('gekozen', x === g); }); (opKlik || info)(id, g); }
  if (naam === 'foto') { doos.innerHTML = foto(opt.src, opt.alt, opt.bij) + (opt.detail ? fotoDetail(opt.src) : ''); return null; }
  if (naam === 'fotopaar') {
    doos.innerHTML = '<div class="naast">' + opt.fotos.map(function (f) {
      return '<div><p class="ol-label">' + esc(f.titel) + '</p>' + foto(f.src, f.alt, f.bij) + '</div>';
    }).join('') + '</div>';
    return null;
  }
  if (naam === 'grootte') { doos.innerHTML = schaal(opt.kies); return null; }
  if (naam === 'inzoom') { doos.innerHTML = CT.inzoom(opt.soort, opt.n, {extra: opt.extra}); return null; }
  if (naam === 'deling') {
    /* u loopt van 0 naar 4: elke hele waarde is een fase. Afspelen beweegt van fase naar fase en wacht daar even. */
    var u = opt.f || 0, f = -1, raf = 0, vorig = null, rust = 1.2, doel = null;
    doos.innerHTML = '<div class="ol-row" style="justify-content:space-between"><p class="ol-label dl-titel" style="margin:0" aria-live="polite"></p><button type="button" class="speel" aria-label="Pauze">❚❚</button></div><div class="dl-fig"></div>' +
      '<div class="ol-seg dl-fasen" role="group" aria-label="Kies een fase" style="margin-top:8px">' + [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-n="' + (n - 1) + '" aria-label="Fase ' + n + ': ' + CT.FASEN[n - 1].titel + '">' + n + '</button>'; }).join('') + '</div>';
    var knop = $('.speel', doos), speelt = !stil;
    var teken = function () {
      $('.dl-fig', doos).innerHTML = CT.delingBeweeg(u);
      var g = Math.min(4, Math.floor(u + .55));
      if (g !== f) { f = g; $('.dl-titel', doos).textContent = (f + 1) + '. ' + CT.FASEN[f].titel; $$('.dl-fasen button', doos).forEach(function (b, i) { b.setAttribute('aria-pressed', String(i === f)); }); }
    };
    var beeld = function (nu) {
      raf = 0;
      var dt = vorig == null ? 0 : Math.min(.05, (nu - vorig) / 1000); vorig = nu;
      if (rust > 0) { rust -= dt; if (rust <= 0 && u >= 4) { u = 0; rust = 1.2; teken(); } }
      else { var stop = Math.floor(u + 1e-6) + 1; u = Math.min(stop, u + dt * .45); if (u >= stop) { u = stop; rust = u >= 4 ? 2.4 : 1.2; if (doel === u) { doel = null; speelt = false; zetKnop(); } } teken(); }
      if (speelt) raf = requestAnimationFrame(beeld);
    };
    var zetKnop = function () { knop.textContent = speelt ? '❚❚' : '▶'; knop.setAttribute('aria-label', speelt ? 'Pauze' : 'Afspelen'); };
    var start = function () { cancelAnimationFrame(raf); vorig = null; if (speelt) raf = requestAnimationFrame(beeld); };
    knop.addEventListener('click', function () { speelt = !speelt; doel = null; zetKnop(); start(); });
    $$('.dl-fasen button', doos).forEach(function (b) { b.addEventListener('click', function () {
      var n = +b.dataset.n;
      /* de volgende fase kiezen speelt de beweging ernaartoe af; anders springt het beeld */
      if (!stil && n === Math.floor(u) + 1) { doel = n; rust = 0; speelt = true; } else { u = n; doel = null; speelt = false; teken(); }
      zetKnop(); start();
    }); });
    teken(); zetKnop(); start();
    return function () { speelt = false; cancelAnimationFrame(raf); };
  }
  var svg = naam === 'plantcel' ? CT.plantcel(opt) : naam === 'diercel' ? CT.diercel(opt) : naam === 'bacterie' ? CT.bacterie(opt) : naam === 'korrels' ? CT.korrels(opt) : naam === 'microscoop' ? CT.microscoop(opt) : null;
  if (naam === 'vergelijk') {
    doos.innerHTML = '<div class="naast"><div><p class="ol-label">Dierlijke cel</p>' + CT.diercel(opt) + '</div><div><p class="ol-label">Plantencel</p>' + CT.plantcel(opt) + '</div></div>';
  } else if (svg) {
    doos.innerHTML = svg;
  }
  if (!opKlik) { uit = document.createElement('div'); uit.className = 'figinfo'; uit.setAttribute('aria-live', 'polite'); doos.appendChild(uit); }
  if (naam === 'microscoop') doos.insertAdjacentHTML('beforeend', mLegenda());
  CT.klikbaar(doos, klikker);
  return null;
}
function mLegenda() {
  return '<ol class="mlegenda" aria-label="Nummers in de tekening">' + Object.keys(M).sort(function (a, b) { return M[a].nr - M[b].nr; }).map(function (id) {
    return '<li><button type="button" data-m="' + id + '"><b>' + M[id].nr + '</b> ' + esc(M[id].naam) + '</button></li>';
  }).join('') + '</ol>';
}
function legendaKlik(doos, opKlik) {
  $$('.mlegenda button', doos).forEach(function (b) {
    b.addEventListener('click', function () {
      var g = $('.cd-deel[data-id="' + b.dataset.m + '"]', doos);
      $$('.cd-deel', doos).forEach(function (x) { x.classList.toggle('gekozen', x === g); });
      $$('.mlegenda button', doos).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      opKlik(b.dataset.m);
    });
  });
}

/* ================= UITLEG ================= */
var uOnd = lees('u_ond', 0), uStap = 0, uStop = null;
if (!U[uOnd]) uOnd = 0;
function tekenUitlegChips() {
  $('#u-onderwerpen').innerHTML = U.map(function (o, i) { return '<button aria-pressed="' + (i === uOnd) + '" data-i="' + i + '">' + esc(o.kort) + (o.th ? ' <span class="th">extra</span>' : '') + '</button>'; }).join('');
  $$('#u-onderwerpen button').forEach(function (b) { b.addEventListener('click', function () { uOnd = +b.dataset.i; uStap = 0; bewaar('u_ond', uOnd); tekenUitlegChips(); tekenStap(); }); });
}
function stopFig() { if (uStop) { try { uStop(); } catch (e) {} uStop = null; } }
/* Hulpknoppen (gedeeld/uitleghulp.js): zoek een stap op zijn vaste id. */
function zoekStap(id) { for (var o = 0; o < U.length; o++) { var i = U[o].stappen.findIndex(function (x) { return x.id === id; }); if (i >= 0) return {o: o, i: i}; } return null; }
function naarStap(id) { var z = zoekStap(id); if (z) { uOnd = z.o; uStap = z.i; bewaar('u_ond', uOnd); tekenUitlegChips(); tekenStap(); } }
function tekenStap() {
  var o = U[uOnd], st = o.stappen;
  if (uStap >= st.length) uStap = st.length - 1;
  var s = st[uStap];
  $('#u-ld').innerHTML = '<li class="ld-kop">' + esc(o.titel) + ' · aan het eind kun je:</li>' + o.leerdoelen.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('');
  $('#u-stapnr').innerHTML = 'Stap ' + (uStap + 1) + ' van ' + st.length + (s.th ? '<span class="th">extra · vmbo-t, havo, vwo</span>' : '');
  $('#u-titel').textContent = s.titel;
  $('#u-tekst').innerHTML = s.tekst;
  $('#u-hulp').innerHTML = UitlegHulp.html(s.id, window.HULP_CELLEN, {titel: s.titel, laatste: uStap === st.length - 1 && uOnd === U.length - 1});
  UitlegHulp.koppel({gaNaar: naarStap});
  $('#u-vorige').disabled = uStap === 0;
  var laatste = uStap === st.length - 1 && uOnd === U.length - 1;
  $('#u-volgende').disabled = laatste;
  $('#u-volgende').textContent = uStap === st.length - 1 && !laatste ? 'Volgende onderwerp →' : 'Volgende →';
  $('#u-bol').innerHTML = st.map(function (x, i) { return '<button' + (i === uStap ? ' aria-current="step"' : '') + ' aria-label="Stap ' + (i + 1) + ': ' + esc(x.titel) + '">' + (i + 1) + '</button>'; }).join('');
  $$('#u-bol button').forEach(function (b, i) { b.addEventListener('click', function () { uStap = i; tekenStap(); }); });
  stopFig();
  var doos = $('#u-fig');
  uStop = toonFig(doos, s.fig, s.opt);
  if (s.fig === 'microscoop') legendaKlik(doos, function (id) { $('.figinfo', doos).innerHTML = deelInfo(id); });
}
$('#u-vorige').addEventListener('click', function () { if (uStap > 0) { uStap--; tekenStap(); $('#u-titel').focus(); } });
$('#u-volgende').addEventListener('click', function () {
  if (uStap < U[uOnd].stappen.length - 1) uStap++;
  else if (uOnd < U.length - 1) { uOnd++; uStap = 0; bewaar('u_ond', uOnd); tekenUitlegChips(); }
  tekenStap(); $('#u-titel').focus();
});
document.addEventListener('keydown', function (e) {
  if (huidigeTab !== 'uitleg' || e.target.closest('input,select,textarea,button,[role=button]')) return;
  if (e.key === 'ArrowRight' && !$('#u-volgende').disabled) $('#u-volgende').click();
  if (e.key === 'ArrowLeft' && !$('#u-vorige').disabled) $('#u-vorige').click();
});
opTab.uitleg = function () { tekenStap(); };
wegTab.uitleg = stopFig;

/* ================= VRIJ PROBEREN ================= */
var DELEN = ['inzoom', 'cel', 'microscoop', 'kijken', 'klein', 'deling'];
var vDeel = lees('v_deel', 'cel');
if (DELEN.indexOf(vDeel) < 0) vDeel = 'cel';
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

/* ---------- inzoomen ---------- */
lab.inzoom = (function () {
  var soort = 'mens', n = 0;
  function teken() {
    var lijst = CT.NIVEAUS[soort], niv = lijst[n];
    seg('#z-soort', 's', soort);
    $('#z-stappen').innerHTML = lijst.map(function (x, i) { return '<button aria-pressed="' + (i === n) + '" data-n="' + i + '"><span class="nr">' + (i + 1) + '</span> ' + x.naam + '</button>'; }).join('<span aria-hidden="true" class="pijltje">›</span>');
    $$('#z-stappen button').forEach(function (b) { b.addEventListener('click', function () { n = +b.dataset.n; teken(); }); });
    var doos = $('#z-fig');
    doos.classList.remove('zoem'); void doos.offsetWidth; if (!stil) doos.classList.add('zoem');
    toonFig(doos, 'inzoom', {soort: soort, n: n});
    if (niv.id === 'cel') CT.klikbaar(doos, function (id, g) { $$('.cd-deel', doos).forEach(function (x) { x.classList.toggle('gekozen', x === g); }); $('#z-deel').innerHTML = deelInfo(id); });
    $('#z-info').innerHTML = '<h3>' + niv.naam + '</h3><p>' + niv.tekst + '</p>' + (niv.id === 'cel' ? '<p class="ol-muted">Klik op een deel van de cel.</p>' : '');
    $('#z-deel').innerHTML = '';
    $('#z-in').disabled = n === lijst.length - 1; $('#z-uit').disabled = n === 0;
  }
  $$('#z-soort button').forEach(function (b) { b.addEventListener('click', function () { var oud = CT.NIVEAUS[soort][n].id; soort = b.dataset.s; var l = CT.NIVEAUS[soort]; n = Math.max(0, l.findIndex(function (x) { return x.id === oud; })); teken(); }); });
  $('#z-in').addEventListener('click', function () { n++; teken(); });
  $('#z-uit').addEventListener('click', function () { n--; teken(); });
  return {start: teken, stop: function () {}};
})();

/* ---------- cellen bekijken en benoemen ---------- */
lab.cel = (function () {
  var soort = lees('celsoort', 'plantcel'), modus = 'bekijk';
  var VOORBEELDEN = {
    plantcel: ['veld-waterpest', 'Echte bladcellen van waterpest met gele en groene korrels', 'Waterpest. De donkergroene lijnen scheiden de cellen. De vele groene korrels zijn bladgroenkorrels.'],
    diercel: ['wangslijmvlies', 'Een wangcel met een rafelige omtrek en donkere celkern', 'Wangslijmvlies. Midden in deze gekleurde cel kun je de celkern zien.'],
    bacterie: ['bacterie-ecoli', 'Staafvormige bacteriën op een opname met een elektronenmicroscoop', 'E. coli. Met een elektronenmicroscoop zie je de staafvorm. Deze opname is ingekleurd; het DNA is hier niet zichtbaar.']
  };
  var DOELEN = {plantcel: ['celwand', 'celmembraan', 'cytoplasma', 'celkern', 'vacuole', 'bladgroenkorrel'], diercel: ['celmembraan', 'cytoplasma', 'celkern'], bacterie: ['bcelwand', 'celmembraan', 'cytoplasma', 'dna', 'zweepdraad']};
  var reeks = [], ri = 0, score = 0, wacht = false;
  function extra() { return $('#c-extra').checked; }
  function doelen() { var d = DOELEN[soort].slice(); if (extra() && soort !== 'bacterie') d.push('mitochondrium'); return d; }
  function teken() {
    seg('#c-soort', 's', soort); seg('#c-modus', 'm', modus);
    var opt = {namen: modus === 'bekijk' && $('#c-namen').checked, extra: extra()};
    $('#c-fig').innerHTML = soort === 'plantcel' ? CT.plantcel(opt) : soort === 'diercel' ? CT.diercel(opt) : CT.bacterie(opt);
    CT.klikbaar($('#c-fig'), klik);
    $('#c-echt').hidden = modus !== 'bekijk';
    if (modus === 'bekijk') $('#c-foto').innerHTML = foto.apply(null, VOORBEELDEN[soort]);
    $('#c-bekijk').hidden = modus !== 'bekijk'; $('#c-benoem').hidden = modus !== 'benoem';
    $('#c-namen').parentNode.hidden = modus !== 'bekijk';
    $('#c-extra').parentNode.hidden = soort === 'bacterie';
    if (modus === 'benoem') toonDoel();
    else $('#c-info').innerHTML = '<p class="ol-muted" style="margin:0">Klik op een deel van de cel. Of gebruik Tab en Enter.</p>';
  }
  function klik(id, g) {
    if (modus === 'bekijk') { $$('.cd-deel', $('#c-fig')).forEach(function (x) { x.classList.toggle('gekozen', x === g); }); $('#c-info').innerHTML = deelInfo(id); }
    else benoemKlik(id, g);
  }
  function startBenoem() { reeks = schud(doelen()); ri = 0; score = 0; wacht = false; $('#c-benoemfb').innerHTML = ''; toonDoel(); }
  function toonDoel() {
    $$('.cd-deel', $('#c-fig')).forEach(function (g) { g.classList.remove('goed', 'fout', 'gekozen'); });
    $('#c-score').textContent = score + ' van ' + ri + ' goed';
    if (ri >= reeks.length) { $('#c-doel').textContent = 'Klaar: ' + score + ' van de ' + reeks.length + ' goed.'; $('#c-benoemfb').innerHTML = fb(score === reeks.length ? 'goed' : 'hint', score === reeks.length ? 'Alles goed!' : 'Nog even oefenen.', 'Klik op Opnieuw, of kies een andere cel.'); return; }
    $('#c-doel').textContent = (ri + 1) + '. Klik op: ' + D[reeks[ri]].naam;
  }
  function benoemKlik(id, g) {
    if (wacht || ri >= reeks.length) return;
    var doel = reeks[ri], ok = id === doel || (D[id].naam === D[doel].naam);
    if (ok) score++;
    $$('.cd-deel', $('#c-fig')).forEach(function (x) { if (x.dataset.id === doel) x.classList.add('goed'); else if (x === g) x.classList.add('fout'); });
    $('#c-benoemfb').innerHTML = ok ? fb('goed', 'Goed!', 'Dat is ' + CT.metLw(doel) + '.') : fb('fout', 'Niet goed.', 'Jij klikte op: ' + CT.metLw(id) + '. ' + hoofd(CT.metLw(doel)) + ' is groen omlijnd.');
    ri++; wacht = true;
    setTimeout(function () { wacht = false; if (modus === 'benoem') toonDoel(); }, ok ? 900 : 1900);
  }
  $$('#c-soort button').forEach(function (b) { b.addEventListener('click', function () { soort = b.dataset.s; bewaar('celsoort', soort); if (modus === 'benoem') { reeks = schud(doelen()); ri = 0; score = 0; $('#c-benoemfb').innerHTML = ''; } teken(); }); });
  $$('#c-modus button').forEach(function (b) { b.addEventListener('click', function () { modus = b.dataset.m; if (modus === 'benoem') { reeks = schud(doelen()); ri = 0; score = 0; $('#c-benoemfb').innerHTML = ''; } teken(); }); });
  $('#c-namen').addEventListener('change', teken);
  $('#c-extra').addEventListener('change', function () { bewaar('extra', $('#c-extra').checked); if (modus === 'benoem') { reeks = schud(doelen()); ri = 0; score = 0; } teken(); });
  $('#c-opnieuw').addEventListener('click', startBenoem);
  $('#c-extra').checked = lees('extra', false);
  return {start: teken, stop: function () {}};
})();

/* ---------- de microscoop ---------- */
lab.microscoop = (function () {
  var modus = 'bekijk', reeks = [], ri = 0, score = 0, wacht = false;
  function teken() {
    seg('#m-modus', 'm', modus);
    var doos = $('#m-fig');
    doos.innerHTML = CT.microscoop();
    CT.klikbaar(doos, klik);
    $('#m-lijst').innerHTML = mLegenda();
    legendaKlik($('#m-lijst'), function (id) {
      $$('.cd-deel', doos).forEach(function (x) { x.classList.toggle('gekozen', x.dataset.id === id); });
      $('#m-info').innerHTML = deelInfo(id);
    });
    $('#m-bekijk').hidden = modus !== 'bekijk'; $('#m-benoem').hidden = modus !== 'benoem'; $('#m-lijst').hidden = modus !== 'bekijk';
    if (modus === 'benoem') toonDoel(); else $('#m-info').innerHTML = '<p class="ol-muted" style="margin:0">Klik op een onderdeel op de foto of in de lijst.</p>';
  }
  function klik(id, g) {
    if (modus === 'bekijk') {
      $$('.cd-deel', $('#m-fig')).forEach(function (x) { x.classList.toggle('gekozen', x === g); });
      $$('#m-lijst button').forEach(function (x) { x.setAttribute('aria-pressed', x.dataset.m === id ? 'true' : 'false'); });
      $('#m-info').innerHTML = deelInfo(id);
      return;
    }
    if (wacht || ri >= reeks.length) return;
    var doel = reeks[ri], ok = id === doel;
    if (ok) score++;
    $$('.cd-deel', $('#m-fig')).forEach(function (x) { if (x.dataset.id === doel) x.classList.add('goed'); else if (x === g) x.classList.add('fout'); });
    $('#m-benoemfb').innerHTML = ok ? fb('goed', 'Goed!', 'Nummer ' + M[doel].nr + ' is ' + CT.metLw(doel) + '.') : fb('fout', 'Niet goed.', 'Jij klikte op nummer ' + M[id].nr + ': ' + CT.metLw(id) + '. ' + hoofd(CT.metLw(doel)) + ' is nummer ' + M[doel].nr + ' (groen omcirkeld).');
    ri++; wacht = true;
    setTimeout(function () { wacht = false; if (modus === 'benoem') toonDoel(); }, ok ? 900 : 2000);
  }
  function toonDoel() {
    $$('.cd-deel', $('#m-fig')).forEach(function (g) { g.classList.remove('goed', 'fout', 'gekozen'); });
    $('#m-score').textContent = score + ' van ' + ri + ' goed';
    if (ri >= reeks.length) { $('#m-doel').textContent = 'Klaar: ' + score + ' van de ' + reeks.length + ' goed.'; $('#m-benoemfb').innerHTML = fb(score >= reeks.length - 1 ? 'goed' : 'hint', score >= reeks.length - 1 ? 'Goed gedaan!' : 'Nog even oefenen.', 'Klik op Opnieuw voor een nieuwe ronde.'); return; }
    $('#m-doel').textContent = (ri + 1) + '. Klik op: ' + M[reeks[ri]].naam;
  }
  function startBenoem() { reeks = schud(Object.keys(M)).slice(0, 8); ri = 0; score = 0; wacht = false; $('#m-benoemfb').innerHTML = ''; toonDoel(); }
  $$('#m-modus button').forEach(function (b) { b.addEventListener('click', function () { modus = b.dataset.m; teken(); if (modus === 'benoem') startBenoem(); }); });
  $('#m-opnieuw').addEventListener('click', startBenoem);
  return {start: teken, stop: function () {}};
})();

/* ---------- door de microscoop kijken ---------- */
lab.kijken = (function () {
  var PREP = [
    {id: 'rode-ui', naam: 'Rode ui (rok)', soort: 'plantencellen', scherp: 58, tekst: 'Plantencellen van de rok van een rode ui. Je ziet de celwanden als lijnen. De rode kleur zit in de vacuole. Er zijn geen bladgroenkorrels: een ui groeit onder de grond.', herhaal: true, echt: 200, achter: '#ff979e'},
    {id: 'wangslijmvlies', naam: 'Wangslijmvlies', soort: 'dierlijke cellen', scherp: 42, tekst: 'Een dierlijke cel uit je wang, gekleurd met een blauwe kleurstof. De donkere vlek is de celkern. Er is geen celwand: de cel heeft geen vaste vorm.', herhaal: false, echt: 400, achter: '#e3c99c'},
    {id: 'waterpest', naam: 'Blad van waterpest', soort: 'plantencellen', scherp: 66, tekst: 'Plantencellen uit een blaadje van waterpest, een waterplant. De groene korreltjes zijn bladgroenkorrels.', herhaal: true, echt: 400, achter: '#c8bf71'},
    {id: 'huidmondjes', naam: 'Onderkant van een blad', soort: 'plantencellen', scherp: 50, tekst: 'De opperhuid aan de onderkant van een blad. Je ziet grillige cellen en twee huidmondjes. Door huidmondjes gaan gassen het blad in en uit.', herhaal: true, echt: 400, achter: '#a8a1a0'},
    {id: 'pantoffeldiertje', naam: 'Slootwater', soort: 'eencellige organismen', scherp: 36, tekst: 'Pantoffeldiertjes: eencellige diertjes uit slootwater. Elk diertje is één cel.', herhaal: false, echt: 100, achter: '#fec81f'},
    {id: 'celdeling-ui', naam: 'Worteltop van een ui', soort: 'plantencellen', scherp: 54, tekst: 'Cellen uit de worteltop van een ui, gekleurd. De kernen zijn donkerblauw. In een paar cellen zie je chromosomen: die cellen zijn aan het delen.', herhaal: true, echt: 400, th: true, achter: '#d8d0cb'}
  ];
  var p = 0, obj = 4, macro = 0, micro = 0, licht = 70, macro40 = false;
  function prep() { return PREP[p]; }
  function focus() { return macro + micro; }
  function teken() {
    var x = prep(), veld = $('#k-veld'), groot = obj / (x.echt / 10);
    var schaal = Math.min(2, Math.max(groot, 0.04)), afw = Math.abs(focus() - x.scherp), gevoel = obj === 4 ? 0.35 : obj === 10 ? 0.6 : 1.1;
    var blur = Math.min(14, afw * gevoel);
    var px = Math.round(900 * schaal);
    veld.style.backgroundImage = 'url("beelden/veld-' + x.id + '.webp")';
    veld.style.backgroundSize = px + 'px ' + px + 'px';
    veld.style.backgroundRepeat = x.herhaal ? 'repeat' : 'no-repeat';
    veld.style.backgroundColor = x.achter || '#e9e4d4';
    veld.style.filter = 'blur(' + blur.toFixed(1) + 'px) brightness(' + (0.45 + licht / 100 * 0.75).toFixed(2) + ')';
    var scherp = blur < 1.2;
    $('#k-vergroting').innerHTML = 'Oculair 10× · objectief ' + obj + '× · <b>totale vergroting ' + (10 * obj) + '×</b>';
    veld.setAttribute('aria-label', 'Beeld door de microscoop: ' + x.naam + ', ' + (10 * obj) + ' keer vergroot, ' + (scherp ? 'scherp' : 'onscherp') + '.');
    var t;
    // bij 40× alleen de microschroef: met de macroschroef kan het objectief het preparaat raken
    if (macro40) t = fb('hint', 'Pas op!', 'Bij het objectief van 40× draai je niet aan de macroschroef. Het objectief kan dan tegen het glaasje komen en het preparaat breken. Gebruik alleen de microschroef.');
    else if (afw > 25) t = fb('hint', 'Je ziet nog niets.', 'Draai aan de macroschroef tot je iets ziet verschijnen.');
    else if (!scherp) t = fb('hint', 'Bijna.', blur > 4 && obj < 40 ? 'Draai nog wat aan de macroschroef.' : 'Stel precies scherp met de microschroef.');
    else t = fb('goed', 'Scherp!', x.tekst + (obj < 40 ? ' Draai de revolver naar een groter objectief om meer te zien.' : ''));
    $('#k-fb').innerHTML = t;
    seg('#k-obj', 'o', String(obj));
    $('#k-licht-w').textContent = licht < 30 ? 'weinig licht' : licht > 85 ? 'veel licht' : 'middel';
  }
  $('#k-prep').innerHTML = PREP.map(function (x, i) { return '<option value="' + i + '">' + esc(x.naam) + ' (' + x.soort + ')' + (x.th ? ' – extra' : '') + '</option>'; }).join('');
  function nieuwPrep(i) { p = i; $('#k-prep').value = String(i); obj = 4; macro40 = false; macro = 0; micro = 0; $('#k-macro').value = 0; $('#k-micro').value = 0; teken(); }
  $('#k-prep').addEventListener('change', function () { nieuwPrep(+this.value); });
  $('#k-vor').addEventListener('click', function () { nieuwPrep((p + PREP.length - 1) % PREP.length); });
  $('#k-vol').addEventListener('click', function () { nieuwPrep((p + 1) % PREP.length); });
  $$('#k-obj button').forEach(function (b) {
    b.addEventListener('click', function () {
      var nieuw = +b.dataset.o;
      if (nieuw > obj && Math.abs(focus() - prep().scherp) > 3) $('#k-fb').innerHTML = fb('hint', 'Let op.', 'Stel eerst scherp bij de kleine vergroting. Dan vind je het beeld makkelijker terug.');
      obj = nieuw; macro40 = false;
      micro = Math.max(-5, Math.min(5, micro + (nieuw === 40 ? 1.5 : nieuw === 10 ? -1 : 0)));
      $('#k-micro').value = micro;
      teken();
    });
  });
  $('#k-macro').addEventListener('input', function () { macro = +this.value; macro40 = obj === 40; teken(); });
  $('#k-micro').addEventListener('input', function () { micro = +this.value; macro40 = false; teken(); });
  $('#k-licht').addEventListener('input', function () { licht = +this.value; teken(); });
  return {start: teken, stop: function () {}};
})();

/* ---------- de kleinste organismen ---------- */
lab.klein = (function () {
  var keuze = 'bacterie';
  var LIJST = [
    {id: 'bacterie', naam: 'Bacterie', foto: 'bacterie-ecoli', alt: 'Staafvormige bacteriën onder een elektronenmicroscoop.', groot: 'bacterie', tekst: '<h3>Bacterie</h3><p>Eén cel, zonder celkern. Ongeveer 2 µm lang. Deze foto is gemaakt met een elektronenmicroscoop en daarna gekleurd.</p><p>Bacteriën leven overal. De meeste zijn nuttig, sommige maken je ziek.</p>', tek: true},
    {id: 'schimmel', naam: 'Schimmel', foto: 'schimmel-penicillium', alt: 'Penicilliumschimmel: draden met trosjes sporen, blauw gekleurd.', groot: null, tekst: '<h3>Schimmel</h3><p>De schimmel Penicillium bestaat uit schimmeldraden. Aan het eind zitten trosjes sporen. Met sporen verspreidt de schimmel zich.</p><p>Gist is een eencellige schimmel.</p>'},
    {id: 'pantoffel', naam: 'Pantoffeldiertje', foto: 'pantoffeldiertje', alt: 'Pantoffeldiertjes onder de microscoop.', groot: 'pantoffel', tekst: '<h3>Pantoffeldiertje</h3><p>Een eencellig diertje uit slootwater, ongeveer 0,25 mm lang. Het zwemt met korte haartjes en eet bacteriën.</p>'},
    {id: 'virus', naam: 'Virus', foto: 'virus-corona', alt: 'Coronavirussen bij een cel, gezien met een elektronenmicroscoop en achteraf gekleurd.', groot: 'virus', tekst: '<h3>Virus</h3><p>Geen cel: een pakketje DNA of RNA met eiwit eromheen. Ongeveer 0,1 µm. Je ziet het alleen met een elektronenmicroscoop.</p><p>Een virus vermeerdert zich alleen in een levende cel.</p>'}
  ];
  function teken() {
    var x = LIJST.filter(function (l) { return l.id === keuze; })[0];
    $('#l-kies').innerHTML = LIJST.map(function (l) { return '<button data-k="' + l.id + '" aria-pressed="' + (l.id === keuze) + '">' + l.naam + '</button>'; }).join('');
    $$('#l-kies button').forEach(function (b) { b.addEventListener('click', function () { keuze = b.dataset.k; teken(); }); });
    $('#l-fig').innerHTML = foto(x.foto, x.alt, '');
    $('#l-info').innerHTML = x.tekst + (x.tek ? '<div class="figuur klein-bact">' + CT.bacterie({}) + '</div>' : '');
    if (x.tek) CT.klikbaar($('#l-info'), function (id, g) { $$('.cd-deel', $('#l-info')).forEach(function (y) { y.classList.toggle('gekozen', y === g); }); $('#l-deel').innerHTML = deelInfo(id); });
    $('#l-deel').innerHTML = '';
    $('#l-groot').innerHTML = schaal(x.groot || 'wangcel');
  }
  return {start: teken, stop: function () {}};
})();

/* ---------- celdeling ---------- */
lab.deling = (function () {
  var stop = null;
  function teken() { if (stop) stop(); stop = toonFig($('#d-fig'), 'deling', {f: 0}); }
  var obs = null;
  return {start: function () {
    teken();
    var titel = $('#d-fig .dl-titel');
    if (obs) obs.disconnect();
    obs = new MutationObserver(function () { var f = CT.FASEN.findIndex(function (x, i) { return titel.textContent.indexOf((i + 1) + '. ') === 0; }); if (f >= 0) $('#d-info').innerHTML = '<h3>' + CT.FASEN[f].titel + '</h3><p>' + CT.FASEN[f].tekst + '</p>'; });
    obs.observe(titel, {childList: true, characterData: true, subtree: true});
    $('#d-info').innerHTML = '<h3>' + CT.FASEN[0].titel + '</h3><p>' + CT.FASEN[0].tekst + '</p>';
  }, stop: function () { if (stop) { stop(); stop = null; } if (obs) obs.disconnect(); }};
})();

/* ================= OEFENEN ================= */
var oKeuze = lees('o_keuze', 'alles'), oExtra = lees('o_extra', false), ronde = null;
function tekenOefenChips() {
  var OND = [{id: 'alles', kort: 'Alles door elkaar'}].concat(U.filter(function (o) { return oExtra || !o.th; }).map(function (o) { return {id: o.id, kort: o.kort}; }));
  if (!OND.some(function (o) { return o.id === oKeuze; })) oKeuze = 'alles';
  $('#o-kies').innerHTML = OND.map(function (o) { return '<button aria-pressed="' + (o.id === oKeuze) + '" data-o="' + o.id + '">' + esc(o.kort) + '</button>'; }).join('');
  $$('#o-kies button').forEach(function (b) { b.addEventListener('click', function () { oKeuze = b.dataset.o; bewaar('o_keuze', oKeuze); tekenOefenChips(); nieuweRonde(); }); });
  $('#o-extra').checked = oExtra;
  var best = lees('beste', {}), k = best[oKeuze + (oExtra ? '+' : '')];
  $('#o-beste').textContent = k != null ? 'Jouw beste ronde hier: ' + k + ' van de 10.' : 'Een ronde heeft 10 vragen. Bij 8 goed heb je hem gehaald.';
}
$('#o-extra').addEventListener('change', function () { oExtra = $('#o-extra').checked; bewaar('o_extra', oExtra); tekenOefenChips(); nieuweRonde(); });
/* aanwijsvragen bij de tekeningen en de foto */
function wijsVragen() {
  var v = [];
  ['celwand', 'celmembraan', 'cytoplasma', 'celkern', 'vacuole', 'bladgroenkorrel'].forEach(function (id) { v.push({o: 'cel', type: 'wijs', fig: 'plantcel', q: 'Klik in de plantencel op: ' + D[id].naam + '.', a: id}); });
  ['celmembraan', 'celkern', 'cytoplasma'].forEach(function (id) { v.push({o: 'cel', type: 'wijs', fig: 'diercel', q: 'Klik in de dierlijke cel op: ' + D[id].naam + '.', a: id}); });
  v.push({o: 'cel', type: 'wijs', fig: 'plantcel', th: true, q: 'Klik in de plantencel op een mitochondrium.', a: 'mitochondrium'});
  ['dna', 'zweepdraad', 'bcelwand'].forEach(function (id) { v.push({o: 'klein', type: 'wijs', fig: 'bacterie', q: 'Klik in de bacterie op: ' + D[id].naam + '.', a: id}); });
  ['oculair', 'tubus', 'objectief', 'revolver', 'macroschroef', 'microschroef', 'tafel', 'diafragma', 'lamp', 'klem'].forEach(function (id) { v.push({o: 'microscoop', type: 'wijs', fig: 'microscoop', q: 'Klik op de foto op: ' + M[id].naam + '.', a: id}); });
  return v;
}
function nieuweRonde() {
  var mag = function (v) { return (oKeuze === 'alles' || v.o === oKeuze) && (oExtra || !v.th); };
  var pool = V.filter(mag), pv = wijsVragen().filter(mag);
  var nWijs = oKeuze === 'cel' || oKeuze === 'microscoop' ? 3 : oKeuze === 'alles' ? 2 : oKeuze === 'klein' ? 1 : 0;
  var gekozen = schud(pv).slice(0, nWijs);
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
function naamVan(id) { return (D[id] || M[id]).naam; }
function toonVraag() {
  tekenVoortgang();
  if (ronde.i >= ronde.vragen.length) return eindRonde();
  var v = ronde.vragen[ronde.i], antw = null, nagekeken = false, hintGebruikt = false;
  $('#o-kaart').innerHTML = '<p class="vraag" id="o-vraag" tabindex="-1">' + esc(v.q) + (v.th ? ' <span class="th">extra</span>' : '') + '</p><div id="o-in"></div>' +
    '<div id="o-fb" aria-live="polite"></div><div class="ol-row"><button class="ol-btn" id="o-controle">Controleer</button><button class="ol-btn-ghost" id="o-hint">Hint</button><button class="ol-btn-ghost" id="o-volg" hidden>Volgende →</button></div>';
  var inEl = $('#o-in'), opts, volg, fd = null;
  if (v.type === 'mc') {
    var ix = v.opts.map(function (o, i) { return i; });
    if (!v.vast) ix = schud(ix);
    var od = document.createElement('div'); od.className = 'opties'; od.setAttribute('role', 'group'); od.setAttribute('aria-labelledby', 'o-vraag');
    od.innerHTML = ix.map(function (i) { return '<button aria-pressed="false" data-i="' + i + '">' + esc(v.opts[i]) + '</button>'; }).join('');
    inEl.appendChild(od); opts = od;
    $$('button', od).forEach(function (b) { b.addEventListener('click', function () { if (nagekeken) return; antw = +b.dataset.i; $$('button', od).forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); }); }); });
  } else if (v.type === 'getal') {
    inEl.innerHTML = '<form class="getalrij" id="o-form"><label for="o-getal" class="ol-sr">Jouw antwoord</label><input id="o-getal" class="ol-input" inputmode="numeric" autocomplete="off"><span>' + esc(v.eenheid || '') + '</span></form>';
    $('#o-form').addEventListener('submit', function (e) { e.preventDefault(); controleer(); });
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
    fd = document.createElement('div'); fd.className = 'figuur vraagfig' + (v.fig === 'microscoop' ? ' smal' : ''); inEl.appendChild(fd);
    var opt = {namen: false, extra: !!v.th};
    fd.innerHTML = v.fig === 'plantcel' ? CT.plantcel(opt) : v.fig === 'diercel' ? CT.diercel(opt) : v.fig === 'bacterie' ? CT.bacterie(opt) : CT.microscoop(opt);
    CT.klikbaar(fd, function (id, g) {
      if (nagekeken) return; antw = id;
      $$('.cd-deel', fd).forEach(function (x) { x.classList.toggle('gekozen', x === g); });
      $('#o-fb').innerHTML = '<p class="ol-muted" style="margin:0">Gekozen' + (M[id] ? ': nummer ' + M[id].nr : '') + '. Klik op Controleer.</p>';
    });
  }
  function controleer() {
    if (nagekeken) return;
    var ok, uitleg = v.uitleg || '';
    if (v.type === 'mc') {
      if (antw == null) { $('#o-fb').innerHTML = fb('hint', 'Kies eerst een antwoord.'); return; }
      ok = antw === v.a;
      $$('button', opts).forEach(function (b) { var i = +b.dataset.i; b.disabled = true; if (i === v.a) b.classList.add('goed'); else if (i === antw) b.classList.add('fout'); });
      if (!ok) uitleg = 'Het goede antwoord is: ' + v.opts[v.a] + '. ' + uitleg;
    } else if (v.type === 'getal') {
      var ruw = $('#o-getal').value.trim().replace(/\s/g, '').replace(/[x×]$/i, '').replace(',', '.');
      if (ruw === '' || !isFinite(+ruw)) { $('#o-fb').innerHTML = fb('hint', 'Vul een getal in.'); return; }
      ok = +ruw === v.a;
      $('#o-getal').disabled = true;
      if (!ok) uitleg = 'Het goede antwoord is ' + v.a + (v.eenheid ? ' ' + v.eenheid : '') + '. ' + uitleg;
    } else if (v.type === 'volgorde') {
      var aantalGoed = 0;
      $$('.volg li', inEl).forEach(function (li, i) { var g = +li.dataset.x === i; if (g) aantalGoed++; li.classList.add(g ? 'goed' : 'fout'); li.insertAdjacentHTML('beforeend', '<span class="ol-sr">' + (g ? 'goed' : 'fout') + '</span>'); $$('button', li).forEach(function (b) { b.disabled = true; }); });
      ok = aantalGoed === v.items.length;
      uitleg = ok ? 'Alles staat op de goede plek.' : aantalGoed + ' van de ' + v.items.length + ' staan goed. De goede volgorde is: ' + v.items.join(' → ') + '.';
    } else {
      if (antw == null) { $('#o-fb').innerHTML = fb('hint', v.fig === 'microscoop' ? 'Klik eerst op een onderdeel op de foto.' : 'Klik eerst op een deel in de tekening.'); return; }
      ok = antw === v.a || (D[antw] && D[v.a] && D[antw].naam === D[v.a].naam);
      $$('.cd-deel', fd).forEach(function (g) { g.classList.remove('gekozen'); if (g.dataset.id === v.a) g.classList.add('goed'); else if (g.dataset.id === antw) g.classList.add('fout'); });
      var svg = $('svg', fd); if (svg) { svg.classList.remove('zonder-namen'); CT.legenda(fd, null); }
      var d = D[v.a] || M[v.a];
      uitleg = (ok ? '' : 'Jij klikte op: ' + CT.metLw(antw) + '. Het goede antwoord is groen omlijnd: ' + CT.metLw(v.a) + (M[v.a] ? ' (nummer ' + M[v.a].nr + ')' : '') + '. ') + d.tekst.split('. ')[0] + '.';
    }
    nagekeken = true;
    ronde.uitslag[ronde.i] = ok; if (ok) ronde.goed++; else ronde.fouten.push(v);
    $('#o-fb').innerHTML = fb(ok ? 'goed' : 'fout', ok ? (hintGebruikt ? 'Goed, met een hint.' : 'Goed!') : 'Niet goed.', uitleg);
    $('#o-controle').hidden = true; $('#o-hint').hidden = true; $('#o-volg').hidden = false; $('#o-volg').focus();
    tekenVoortgang();
  }
  var HINTWIJS = {celwand: 'Zoek de dikke laag helemaal aan de buitenkant.', bcelwand: 'Zoek de dikke laag helemaal aan de buitenkant.', celmembraan: 'Zoek het dunne lijntje vlak om de inhoud van de cel.', cytoplasma: 'Zoek het vocht tussen de andere delen.', celkern: 'Zoek het ronde, paarse deel.', vacuole: 'Zoek het grote, lichtblauwe blaasje.', bladgroenkorrel: 'Zoek de groene korreltjes.', mitochondrium: 'Zoek de oranje boontjes met een zigzaglijn.', dna: 'Zoek de kronkelige draad in het midden.', zweepdraad: 'Zoek de lange draad aan de buitenkant.',
    oculair: 'Zoek waar je doorheen kijkt.', tubus: 'Zoek de buis tussen het oculair en de objectieven.', objectief: 'Zoek de lenzen vlak boven de tafel.', revolver: 'Zoek het draaibare deel waar de lenzen aan vastzitten.', macroschroef: 'Zoek de grote draaiknop aan het statief.', microschroef: 'Zoek de kleine draaiknop aan het statief.', tafel: 'Zoek het platte deel waar het preparaat op ligt.', klem: 'Zoek wat het preparaat vasthoudt.', diafragma: 'Zoek de schijf vlak onder de tafel.', lamp: 'Zoek waar het licht vandaan komt.'};
  function hint() {
    hintGebruikt = true;
    var t = '';
    if (v.type === 'mc') {
      var fout = $$('button', opts).filter(function (b) { return +b.dataset.i !== v.a && !b.disabled; });
      if (fout.length > 1) { var w = fout[Math.floor(Math.random() * fout.length)]; w.disabled = true; w.style.opacity = .4; if (antw === +w.dataset.i) antw = null; t = 'Eén fout antwoord is weggehaald.'; }
      else t = 'Er zijn nog maar twee antwoorden over. Denk goed na!';
    } else if (v.type === 'getal') t = v.hint || 'Totale vergroting = vergroting oculair × vergroting objectief.';
    else if (v.type === 'volgorde') t = 'De eerste is: ' + v.items[0] + ' De laatste is: ' + v.items[v.items.length - 1];
    else t = HINTWIJS[v.a] || '';
    $('#o-fb').innerHTML = fb('hint', 'Hint.', t);
  }
  $('#o-controle').addEventListener('click', controleer);
  $('#o-hint').addEventListener('click', hint);
  $('#o-volg').addEventListener('click', function () { ronde.i++; toonVraag(); $('#o-vraag') && $('#o-vraag').focus(); });
}
function eindRonde() {
  var g = ronde.goed, gehaald = g >= 8, sleutel = oKeuze + (oExtra ? '+' : '');
  var best = lees('beste', {});
  if (best[sleutel] == null || g > best[sleutel]) { best[sleutel] = g; bewaar('beste', best); }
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
})();
