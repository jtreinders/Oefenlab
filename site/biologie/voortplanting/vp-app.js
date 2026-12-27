/* Voortplanting – de app: tabbladen, uitleg, vrij proberen en oefenen.
   Voortgang en keuzes alleen in localStorage (voorvoegsel voortplanting_). */
(function () {
'use strict';
var VP = window.VP, F = VP.fig, U = window.UITLEG, V = window.VRAGEN;
function $(s, r) { return (r || document).querySelector(s); }
function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
function lees(k, d) { try { var v = localStorage.getItem('voortplanting_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } }
function bewaar(k, v) { try { localStorage.setItem('voortplanting_' + k, JSON.stringify(v)); } catch (e) { /* geblokkeerd: dan maar niet onthouden */ } }
function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;'); }
function hoofd(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function komma(x) { return String(Math.round(x * 10) / 10).replace('.', ','); }
function fb(soort, oordeel, tekst) {
  var ic = {goed: '✓', fout: '✗', hint: '!', info: 'i'}[soort];
  return '<div class="ol-feedback is-' + soort + '" role="status"><span class="ol-fb-icon" aria-hidden="true">' + ic + '</span><p><b>' + oordeel + '</b>' + (tekst ? ' ' + tekst : '') + '</p></div>';
}
function seg(sel, attr, waarde) { $$(sel + ' button').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset[attr] === String(waarde) ? 'true' : 'false'); }); }
function knoppen(sel, attr, cb) { $$(sel + ' button').forEach(function (b) { b.addEventListener('click', function () { cb(b.dataset[attr]); }); }); }
var BRON_UIT = '<p class="bron">Vulva: Cancer Research UK, “Diagram showing the anatomy of the vulva”, Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.nl">CC BY-SA 4.0</a>. Uitsnede zonder Engelse namen, Nederlandse namen: Oefenlab. Penis en balzak: eigen tekening.</p>';
var BRON_ANA = '<p class="bron">Tekening: Tsaitgaist, bewerkt door Sciencia58, Wikimedia Commons, <a href="https://creativecommons.org/licenses/by-sa/4.0/deed.nl">CC BY-SA 4.0</a>. Uitsnede en Nederlandse namen: Oefenlab.</p>';
function delenVan(fig, wie) { return fig === 'anatomie' ? F.anaDelen(wie) : VP.delen[fig]; }
var ALLE_DELEN = {}; ['vrouw', 'man', 'uitwendig'].forEach(function (k) { var d = VP.delen[k]; Object.keys(d).forEach(function (id) { ALLE_DELEN[id] = d[id]; }); });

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

/* een tekening in een doos zetten; geeft een stopfunctie terug */
function toonFig(doos, naam, opt, cap) {
  doos.innerHTML = '';
  opt = opt || {};
  var o = {}; Object.keys(opt).forEach(function (k) { o[k] = opt[k]; });
  if (cap) { cap.textContent = ''; o.bijschrift = cap; }
  if (naam === 'plaat') return toonPlaat(doos, o);
  if (naam === 'gemeenschap' && !o.open) {
    /* staat achter een knop, net als de plaat van geslachtsgemeenschap */
    var stop = null;
    doos.innerHTML = '<div class="vp-verborgen"><p>Deze animatie is een doorsnede van opzij, zoals in een lesboek. Je ziet hoe de penis bij geslachtsgemeenschap in de vagina zit en hoe de zaadcellen na de zaadlozing naar de eileider zwemmen.</p><button class="ol-btn-ghost" type="button">Toon de animatie</button></div>';
    $('button', doos).addEventListener('click', function () { o.open = true; stop = toonFig(doos, naam, o, cap); var sv = $('svg', doos); if (sv) { sv.setAttribute('tabindex', '-1'); sv.focus(); } });
    if (cap) cap.textContent = '';
    return function () { if (stop) stop(); };
  }
  var fig = F[naam](o);
  doos.innerHTML = (fig.html || VP.uniek(fig.svg)) + (naam === 'anatomie' ? BRON_ANA : naam === 'uitwendig' ? BRON_UIT : '');
  return fig.start ? fig.start(doos) : null;
}
/* een plaat van Wikimedia Commons, met legenda en bron; sommige platen staan achter een knop */
function toonPlaat(doos, o) {
  var f = F.plaat(o), P = f.plaat;
  function echt() {
    doos.innerHTML = f.svg + (P.legenda ? '<ol class="vp-legenda">' + P.legenda.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('') + '</ol>' : '') + '<p class="bron">' + P.bron + '</p>';
  }
  if (P.verborgen && !o.open) {
    doos.innerHTML = '<div class="vp-verborgen"><p>Deze tekening is een doorsnede van opzij, zoals in een lesboek. Je ziet hoe de penis bij geslachtsgemeenschap in de vagina zit en waar het sperma terechtkomt.</p><button class="ol-btn-ghost" type="button">Toon de tekening</button></div>';
    $('button', doos).addEventListener('click', function () { echt(); var sv = $('svg', doos); if (sv) { sv.setAttribute('tabindex', '-1'); sv.focus(); } });
  } else echt();
  return null;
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
function tekenHulp(s, laatste) { $('#u-hulp').innerHTML = UitlegHulp.html(s.id, window.HULP_VOORTPLANTING, {titel: s.titel, laatste: laatste}); UitlegHulp.koppel({gaNaar: gaNaarStap}); }
function tekenStap() {
  var o = U[uOnd], st = o.stappen;
  if (uStap >= st.length) uStap = st.length - 1;
  var s = st[uStap];
  $('#u-ld').innerHTML = '<li class="ld-kop">' + esc(o.titel) + ' · aan het eind kun je:</li>' + o.leerdoelen.map(function (l) { return '<li>' + esc(l) + '</li>'; }).join('');
  $('#u-stapnr').innerHTML = 'Stap ' + (uStap + 1) + ' van ' + st.length + (s.th ? '<span class="th">extra · vmbo-t, havo, vwo</span>' : '');
  $('#u-titel').textContent = s.titel;
  $('#u-tekst').innerHTML = s.tekst;
  $('#u-vorige').disabled = uStap === 0 && uOnd === 0;
  var laatste = uStap === st.length - 1 && uOnd === U.length - 1;
  $('#u-volgende').disabled = laatste;
  tekenHulp(s, laatste);
  $('#u-volgende').textContent = uStap === st.length - 1 && !laatste ? 'Volgende onderwerp →' : 'Volgende →';
  $('#u-bol').innerHTML = st.map(function (x, i) { return '<button' + (i === uStap ? ' aria-current="step"' : '') + ' aria-label="Stap ' + (i + 1) + ': ' + esc(x.titel) + '">' + (i + 1) + '</button>'; }).join('');
  $$('#u-bol button').forEach(function (b, i) { b.addEventListener('click', function () { uStap = i; tekenStap(); }); });
  stopFig();
  var cap = $('#u-cap'); cap.textContent = '';
  uStop = toonFig($('#u-fig'), s.fig, s.opt, (s.fig === 'weg' || s.fig === 'bevruchting' || s.fig === 'condoom' || s.fig === 'gemeenschap') ? cap : null);
}
$('#u-vorige').addEventListener('click', function () {
  if (uStap > 0) uStap--;
  else if (uOnd > 0) { uOnd--; uStap = U[uOnd].stappen.length - 1; bewaar('u_ond', uOnd); tekenUitlegChips(); }
  tekenStap(); $('#u-titel').focus();
});
$('#u-volgende').addEventListener('click', function () {
  if (uStap < U[uOnd].stappen.length - 1) uStap++;
  else if (uOnd < U.length - 1) { uOnd++; uStap = 0; bewaar('u_ond', uOnd); tekenUitlegChips(); }
  tekenStap(); $('#u-titel').focus();
});
$('#p-uitleg').addEventListener('keydown', function (e) {
  if (e.target.closest('input,select,textarea,[role=tab]')) return;
  if (e.key === 'ArrowRight' && !$('#u-volgende').disabled) { e.preventDefault(); $('#u-volgende').click(); }
  if (e.key === 'ArrowLeft' && !$('#u-vorige').disabled) { e.preventDefault(); $('#u-vorige').click(); }
});
opTab.uitleg = function () { tekenStap(); };
wegTab.uitleg = stopFig;

/* ================= VRIJ PROBEREN ================= */
var DELEN = [
  ['organen', 'Geslachtsorganen'], ['erectie', 'Erectie'], ['puberteit', 'Puberteit'], ['cyclus', 'Menstruatiecyclus'],
  ['bevruchting', 'Bevruchting'], ['zwanger', 'Zwangerschap'], ['bevalling', 'Bevalling'], ['middel', 'Voorbehoedsmiddelen'], ['verzorging', 'Verzorging'], ['soa', 'Soa’s']
];
var vDeel = lees('v_deel', 'organen'), vStop = null, vToestand = lees('v_toestand', {});
if (!DELEN.some(function (d) { return d[0] === vDeel; })) vDeel = 'organen';
function vt(k, d) { return vToestand[k] == null ? d : vToestand[k]; }
function vzet(k, v) { vToestand[k] = v; bewaar('v_toestand', vToestand); }
function stopVrij() { if (vStop) { try { vStop(); } catch (e) {} vStop = null; } }
function tekenDeelChips() {
  $('#v-delen').innerHTML = DELEN.map(function (d) { return '<button data-d="' + d[0] + '" aria-pressed="' + (d[0] === vDeel) + '">' + esc(d[1]) + '</button>'; }).join('');
  knoppen('#v-delen', 'd', function (d) { vDeel = d; bewaar('v_deel', d); tekenDeelChips(); tekenDeel(); });
}
function tekenDeel() {
  stopVrij();
  $('#v-boven').innerHTML = ''; $('#v-cap').textContent = ''; $('#v-paneel').innerHTML = '';
  ({organen: vOrganen, erectie: vErectie, puberteit: vPuberteit, cyclus: vCyclus, bevruchting: vBevruchting, zwanger: vZwanger, bevalling: vBevalling, middel: vMiddel, verzorging: vVerzorging, soa: vSoa})[vDeel]();
}
opTab.vrij = function () { tekenDeelChips(); tekenDeel(); };
wegTab.vrij = stopVrij;

/* --- geslachtsorganen: bekijken, volg de cel, benoemen --- */
function vOrganen() {
  var wie = vt('wie', 'vrouw'), modus = vt('modus', 'bekijk'), ana = wie !== 'uitwendig' && vt('ana', false);
  if ((wie === 'uitwendig' || ana) && modus === 'volg') modus = 'bekijk';
  var figNaam = ana ? 'anatomie' : wie;
  $('#v-boven').innerHTML = '<div class="ol-seg" role="group" aria-label="Welke organen?" id="o-wie" style="margin-bottom:10px">' +
    '<button data-w="vrouw">Inwendig vrouw</button><button data-w="man">Inwendig man</button><button data-w="uitwendig">Uitwendig</button></div>';
  seg('#o-wie', 'w', wie);
  knoppen('#o-wie', 'w', function (w) { vzet('wie', w); tekenDeel(); });
  if (wie !== 'uitwendig') {
    $('#v-boven').insertAdjacentHTML('beforeend', '<div class="ol-seg" role="group" aria-label="Weergave" id="o-ana" style="margin-bottom:10px"><button data-a="0">Schema</button><button data-a="1">Anatomie (van opzij)</button></div>');
    seg('#o-ana', 'a', ana ? '1' : '0');
    knoppen('#o-ana', 'a', function (a) { vzet('ana', a === '1'); tekenDeel(); });
  }
  var p = $('#v-paneel');
  p.innerHTML = '<div class="ol-seg" role="group" aria-label="Wat wil je doen?" id="o-modus"><button data-m="bekijk">Bekijken</button>' + (wie !== 'uitwendig' && !ana ? '<button data-m="volg">' + (wie === 'man' ? 'Volg de zaadcellen' : 'Volg de eicel') + '</button>' : '') + '<button data-m="benoem">Benoemen</button></div><div id="o-inhoud" style="display:flex;flex-direction:column;gap:10px"></div>';
  seg('#o-modus', 'm', modus);
  knoppen('#o-modus', 'm', function (m) { vzet('modus', m); tekenDeel(); });
  var inh = $('#o-inhoud'), D = delenVan(figNaam, wie);
  if (modus === 'bekijk') {
    inh.innerHTML = '<div class="info" id="o-info" aria-live="polite"><p class="ol-muted" style="margin:0">Klik op een orgaan of op een naam. Of gebruik Tab en Enter.</p></div>' +
      (ana ? '<details class="vraagje"><summary>Waarom ziet dit er anders uit dan het schema?</summary><p>Dit is een tekening van opzij, met de organen op hun echte plek tussen de blaas en de endeldarm. In het schema zijn de organen uit elkaar gelegd, zodat je ze beter ziet.</p></details>' : '') +
      (wie === 'man' && !ana ? '<details class="vraagje"><summary>Waarom zie ik de blaas en het schaambeen?</summary><p>Die horen niet bij de voortplantingsorganen. Ze helpen je om te zien waar alles in het lichaam ligt. De voorkant van het lichaam is links.</p></details>' : '') +
      (wie === 'uitwendig' ? '<details class="vraagje"><summary>Ziet het er bij iedereen zo uit?</summary><p>Nee. Dit is een sterk vereenvoudigde tekening. Geslachtsorganen verschillen in vorm, kleur en grootte. Dat is normaal.</p></details>' : '');
    vStop = toonFig($('#v-fig'), figNaam, {wie: wie, klik: function (id, d) { $('#o-info').innerHTML = '<h3>' + esc(hoofd(d.naam)) + '</h3><p>' + esc(d.tekst) + '</p>'; }});
  } else if (modus === 'volg') {
    inh.innerHTML = '<p style="margin:0">' + (wie === 'man' ? 'Volg de weg van de zaadcellen bij een zaadlozing.' : 'Volg de eicel van de eierstok naar de baarmoeder.') + ' Druk op ▶ om opnieuw af te spelen.</p>' +
      '<details class="vraagje"><summary>Gaat het in het echt ook zo snel?</summary><p>Nee. ' + (wie === 'man' ? 'Een zaadlozing duurt maar een paar seconden. De zaadcellen zijn in het echt veel kleiner en er zijn er miljoenen.' : 'De eicel doet een paar dagen over de weg door de eileider. Hier is dat sterk versneld.') + '</p></details>';
    vStop = toonFig($('#v-fig'), 'weg', {wie: wie}, $('#v-cap'));
  } else {
    var ids = Object.keys(D).filter(function (id) { return ['blaas', 'schaambeen', 'anus', 'endeldarm'].indexOf(id) < 0; });
    var reeks = schud(ids), ri = 0, score = 0, wacht = false;
    inh.innerHTML = '<p style="margin:0">De namen zijn weg. Klik op het onderdeel dat gevraagd wordt.</p><p class="vraag" id="o-doel" aria-live="polite"></p><div id="o-bfb" aria-live="polite"></div><div class="ol-row"><button class="ol-btn-ghost" id="o-bopn">Opnieuw</button><span class="ol-muted" id="o-bscore"></span></div>';
    var doos = $('#v-fig');
    function vraag() {
      if (ri >= reeks.length) { $('#o-doel').textContent = 'Klaar! ' + score + ' van de ' + reeks.length + ' in één keer goed.'; return; }
      $('#o-doel').textContent = 'Klik op: ' + D[reeks[ri]].naam + '.';
      $('#o-bscore').textContent = (ri + 1) + ' van de ' + reeks.length;
    }
    vStop = toonFig(doos, figNaam, {wie: wie, namen: false, klik: function (id) {
      if (wacht || ri >= reeks.length) return;
      var doel = reeks[ri], svg = $('svg', doos);
      $$('.vp-hit', svg).forEach(function (g) { g.classList.remove('goed', 'fout', 'gekozen'); });
      var g = $('.vp-hit[data-id="' + id + '"]', svg);
      if (id === doel || D[id].naam === D[doel].naam) {
        if (g) g.classList.add('goed');
        score += $('#o-bfb').dataset.fout ? 0 : 1; $('#o-bfb').dataset.fout = '';
        $('#o-bfb').innerHTML = fb('goed', 'Goed!', D[doel].tekst.split('. ')[0] + '.');
        wacht = true; setTimeout(function () { wacht = false; ri++; $$('.vp-hit', svg).forEach(function (x) { x.classList.remove('goed', 'fout', 'gekozen'); }); vraag(); }, 1400);
      } else {
        if (g) g.classList.add('fout');
        $('#o-bfb').dataset.fout = '1';
        $('#o-bfb').innerHTML = fb('fout', 'Niet goed.', 'Dat is: ' + D[id].naam + '. Probeer het nog eens.');
      }
    }});
    $('#o-bopn').addEventListener('click', function () { tekenDeel(); });
    vraag();
  }
}

/* --- erectie --- */
function vErectie() {
  var w = vt('erw', 'doorsnede');
  $('#v-boven').innerHTML = '<div class="ol-seg" role="group" aria-label="Wat wil je zien?" id="e-w8" style="margin-bottom:10px"><button data-w="doorsnede">Doorsnede</button><button data-w="opzij">Van opzij</button><button data-w="homologie">Clitoris en penis</button><button data-w="clitoris">De hele clitoris</button></div>';
  seg('#e-w8', 'w', w);
  knoppen('#e-w8', 'w', function (x) { vzet('erw', x); tekenDeel(); });
  if (w !== 'doorsnede') {
    toonFig($('#v-fig'), 'plaat', {id: w === 'opzij' ? 'erectie' : w});
    $('#v-paneel').innerHTML = {
      opzij: '<h2 class="ol-h2">Van opzij</h2><p style="margin:0">Boven zie je een penis in rust en bij een erectie. Onder zie je een doorsnede in de lengte. De zwellichamen lopen over de hele lengte van de penis. De plasbuis loopt door het onderste zwellichaam.</p>',
      homologie: '<h2 class="ol-h2">Clitoris en penis</h2><p style="margin:0">De clitoris en de penis ontstaan bij een ongeboren kind uit hetzelfde weefsel. Daarom zijn ze op dezelfde manier gebouwd: delen met dezelfde kleur horen bij elkaar.</p><p style="margin:0">Bij de penis zit het meeste buiten het lichaam. Bij de clitoris zie je alleen de eikel. De rest ligt binnen in het lichaam.</p>',
      clitoris: '<h2 class="ol-h2">De hele clitoris</h2><p style="margin:0">Van buiten zie je alleen de eikel van de clitoris. Binnen in het lichaam lopen zwellichamen en twee benen om de plasbuisopening en de vaginaopening heen. Bij opwinding lopen ze vol bloed, net als bij de penis.</p>'
    }[w];
    return;
  }
  var b = vt('bloed', 0);
  $('#v-paneel').innerHTML = '<h2 class="ol-h2">Bloed in de zwellichamen</h2><p style="margin:0">Boven zie je een doorsnede van een penis, onder de penis van opzij. Schuif om meer bloed in de zwellichamen te laten stromen.</p>' +
    '<div class="meter"><label for="e-b">Bloed</label><input type="range" id="e-b" min="0" max="100" step="1" value="' + Math.round(b * 100) + '"><span class="getal" id="e-w"></span></div>' +
    '<div id="e-tekst" aria-live="polite"></div>' +
    '<details class="vraagje"><summary>Heeft een clitoris ook zwellichamen?</summary><p>Ja. De clitoris en de penis zijn op dezelfde manier gebouwd. Bij opwinding lopen ook de zwellichamen van de clitoris vol bloed. Je ziet het minder, omdat het grootste deel van de clitoris binnen in het lichaam ligt.</p></details>';
  function teken() {
    b = $('#e-b').value / 100; vzet('bloed', b);
    toonFig($('#v-fig'), 'erectie', {bloed: b});
    $('#v-fig').insertAdjacentHTML('beforeend', VP.uniek(F.man({e: b}).svg));
    $('#e-w').textContent = b < 0.2 ? 'weinig' : b > 0.8 ? 'veel' : 'meer';
    $('#e-tekst').innerHTML = b < 0.2 ? '<p style="margin:0">In rust stroomt er weinig bloed in de zwellichamen. Het bloed kan makkelijk weg via de aders.</p>' :
      b > 0.8 ? '<p style="margin:0"><b>Erectie.</b> De zwellichamen zitten vol bloed. Ze drukken de aders dicht, zodat het bloed er niet uit kan. De penis is groter en stijf.</p>' :
      '<p style="margin:0">Bij opwinding gaan de slagaders wijder open. Er stroomt meer bloed in de zwellichamen dan eruit.</p>';
  }
  $('#e-b').addEventListener('input', teken);
  teken();
}

/* --- puberteit --- */
function vPuberteit() {
  var z = vt('pub', 'beide');
  $('#v-boven').innerHTML = '<div class="ol-seg" role="group" aria-label="Wat wil je zien?" id="p-z" style="margin-bottom:10px"><button data-z="beide">Hormonen</button><button data-z="jongen">Jongens</button><button data-z="meisje">Meisjes</button><button data-z="groei">Groeispurt</button></div>';
  seg('#p-z', 'z', z);
  knoppen('#p-z', 'z', function (x) { vzet('pub', x); tekenDeel(); });
  if (z === 'groei') toonFig($('#v-fig'), 'groei');
  else toonFig($('#v-fig'), 'hormonen', {wie: z});
  $('#v-paneel').innerHTML = z === 'groei' ?
    '<h2 class="ol-h2">De groeispurt</h2><p style="margin:0">In de puberteit groei je een tijd veel sneller. Meisjes hebben de groeispurt meestal eerder dan jongens.</p><details class="vraagje"><summary>Waarom groei je daarna niet meer?</summary><p>Botten groeien vanuit groeischijven aan de uiteinden. Aan het eind van de puberteit verbenen die. Dan stopt de groei.</p></details><p class="ol-muted" style="margin:0;font-size:.95rem">De grafiek is schematisch. Hij laat het patroon zien, geen echte metingen.</p>' :
    '<h2 class="ol-h2">Hormonen in de puberteit</h2><p style="margin:0">De hypofyse geeft een hormoon af aan het bloed. Dat zet de teelballen of de eierstokken aan om geslachtshormonen te maken. Die zorgen voor de secundaire geslachtskenmerken.</p><details class="vraagje"><summary>Hebben jongens alleen testosteron?</summary><p>Nee. Jongens en meisjes maken allebei mannelijke én vrouwelijke geslachtshormonen. Jongens maken vooral testosteron, meisjes vooral oestrogeen.</p></details>';
}

/* --- menstruatiecyclus --- */
function vCyclus() {
  var L = vt('L', 28), dag = Math.min(vt('dag', 1), L), horm = vt('horm', false), bev = vt('bev', false), sp = null;
  $('#v-paneel').innerHTML = '<h2 class="ol-h2">Schuif door de cyclus</h2>' +
    '<div class="meter"><label for="c-dag">Dag</label><input type="range" id="c-dag" min="1" max="' + L + '" step="1" value="' + dag + '"><span class="getal" id="c-dw"></span></div>' +
    '<div class="meter"><label for="c-L">Lengte van de cyclus</label><select id="c-L">' + [24, 26, 28, 30, 32, 35].map(function (x) { return '<option value="' + x + '"' + (x === L ? ' selected' : '') + '>' + x + ' dagen</option>'; }).join('') + '</select></div>' +
    '<div class="ol-row"><button class="ol-btn-ghost" id="c-speel">▶ Speel de cyclus af</button></div>' +
    '<label class="ol-check"><input type="checkbox" id="c-bev"' + (bev ? ' checked' : '') + '> De eicel wordt bevrucht</label>' +
    '<label class="ol-check"><input type="checkbox" id="c-horm"' + (horm ? ' checked' : '') + '> Hormonen tonen (havo/vwo)</label>' +
    '<div id="c-tekst" aria-live="polite"></div>' +
    '<details class="vraagje"><summary>Is elke cyclus precies even lang?</summary><p>Nee. Bij veel vrouwen verschilt de lengte per maand, zeker in de eerste jaren na de eerste menstruatie. Het rekenen met 14 dagen is een gemiddelde.</p></details>';
  var tijd = null;
  function teken() {
    L = +$('#c-L').value; $('#c-dag').max = L; dag = Math.min(+$('#c-dag').value, L);
    horm = $('#c-horm').checked; bev = $('#c-bev').checked;
    vzet('L', L); vzet('dag', dag); vzet('horm', horm); vzet('bev', bev);
    var f = F.cyclus({L: L, dag: dag, hormonen: horm, bevrucht: bev}), m = f.model;
    $('#v-fig').innerHTML = f.svg;
    $('#c-dw').textContent = 'dag ' + dag;
    $('#c-dag').setAttribute('aria-valuetext', 'dag ' + dag + ': ' + m.fase);
    var t = '<p style="margin:0"><b>Dag ' + dag + ': ' + esc(m.fase) + '.</b> ';
    if (m.mens) t += 'Het dikke deel van het slijmvlies laat los. Slijm en bloed verlaten het lichaam.';
    else if (dag < m.ov) t += 'In de eierstok groeit een blaasje met een eicel. Het slijmvlies wordt dikker.' + (m.vruchtbaar ? ' Dit is een vruchtbare dag: zaadcellen kunnen hier een paar dagen wachten.' : '');
    else if (dag === m.ov) t += 'De rijpe eicel springt uit de eierstok en komt in de eileider. Hij leeft 12 tot 24 uur.';
    else if (bev) t += 'De eicel is bevrucht. Het embryo nestelt zich in. Het slijmvlies blijft zitten: er komt geen menstruatie.';
    else t += dag === m.ov + 1 ? 'De eicel is nog in de eileider, maar sterft als er geen zaadcel komt.' : 'De eicel is niet bevrucht en is gestorven. Over ' + (L - dag + 1) + (L - dag + 1 === 1 ? ' dag' : ' dagen') + ' begint de volgende menstruatie.';
    $('#c-tekst').innerHTML = t + '</p>';
  }
  function stopSpeel() { if (tijd) { clearInterval(tijd); tijd = null; } $('#c-speel').textContent = '▶ Speel de cyclus af'; }
  $('#c-dag').addEventListener('input', function () { stopSpeel(); teken(); });
  $('#c-L').addEventListener('change', teken);
  $('#c-horm').addEventListener('change', teken);
  $('#c-bev').addEventListener('change', teken);
  $('#c-speel').addEventListener('click', function () {
    if (tijd) return stopSpeel();
    if (VP.MINDER) { $('#c-dag').value = Math.min(L, +$('#c-dag').value + 7); teken(); return; }
    $('#c-speel').textContent = '❚❚ Pauze';
    if (+$('#c-dag').value >= L) $('#c-dag').value = 1;
    tijd = setInterval(function () {
      if (document.hidden) return;
      var d = +$('#c-dag').value;
      if (d >= L) return stopSpeel();
      $('#c-dag').value = d + 1; teken();
    }, 700);
  });
  vStop = stopSpeel;
  teken();
}

/* --- bevruchting met voorspelling --- */
function vBevruchting() {
  var p = $('#v-paneel'), sp = null, k = vt('bvw', 'bevruchting');
  $('#v-boven').innerHTML = '<div class="chips" id="bv-k" role="group" aria-label="Wat wil je zien?" style="margin-bottom:10px"><button data-b="bevruchting">Eicel en zaadcel</button><button data-b="zaadlozing">Van zaadlozing naar eileider</button></div>';
  seg('#bv-k', 'b', k);
  knoppen('#bv-k', 'b', function (x) { vzet('bvw', x); tekenDeel(); });
  if (k === 'zaadlozing') {
    p.innerHTML = '<h2 class="ol-h2">Van zaadlozing naar eileider</h2><p style="margin:0">Bij de zaadlozing komt het sperma bovenin de vagina, vlak bij de baarmoedermond. Daarna zwemmen de zaadcellen door de baarmoeder naar de eileiders.</p>' +
      '<details class="vraagje"><summary>Hoe lang leven zaadcellen?</summary><p>In de baarmoeder en de eileiders kunnen zaadcellen een paar dagen in leven blijven. Daarom kun je ook zwanger worden als je een paar dagen vóór de eisprong seks hebt.</p></details>';
    vStop = toonFig($('#v-fig'), 'gemeenschap', {}, $('#v-cap'));
    return;
  }
  p.innerHTML = '<h2 class="ol-h2">Voorspel eerst</h2><p style="margin:0">Waar ontmoeten de zaadcel en de eicel elkaar?</p>' +
    '<div class="knoplijst" id="b-keus" role="group" aria-label="Kies je voorspelling"><button class="ol-btn-ghost" data-k="vagina">in de vagina</button><button class="ol-btn-ghost" data-k="baarmoeder">in de baarmoeder</button><button class="ol-btn-ghost" data-k="eileider">in de eileider</button><button class="ol-btn-ghost" data-k="eierstok">in de eierstok</button></div>' +
    '<div id="b-fb" aria-live="polite"></div><div class="ol-row"><button class="ol-btn-ghost" id="b-over">Sla over en speel af</button></div>' +
    '<details class="vraagje"><summary>Waarom zwemmen er zaadcellen naar allebei de eileiders?</summary><p>De zaadcellen weten niet waar de eicel is. Een deel zwemt de ene eileider in, een deel de andere. Er rijpt meestal maar in één eierstok een eicel.</p></details>' +
    '<details class="vraagje"><summary>Waarom komen er zo veel zaadcellen vrij?</summary><p>De meeste zaadcellen halen de eicel niet. Ze zwemmen de verkeerde kant op of gaan onderweg dood. Met miljoenen zaadcellen is de kans groter dat er één bij de eicel komt.</p></details>';
  function speel() {
    if (sp) sp.speel();
  }
  vStop = toonFig($('#v-fig'), 'bevruchting', {wacht: true, metSpeler: function (s) { sp = s; }}, $('#v-cap'));
  $('#v-cap').textContent = 'Kies eerst je voorspelling, of druk op ▶.';
  $$('#b-keus button').forEach(function (b) {
    b.addEventListener('click', function () {
      var goed = b.dataset.k === 'eileider';
      $$('#b-keus button').forEach(function (x) { x.setAttribute('aria-pressed', x === b ? 'true' : 'false'); });
      $('#b-fb').innerHTML = goed ? fb('goed', 'Goed voorspeld!', 'De bevruchting vindt plaats in de eileider. Kijk maar.') : fb('info', 'Kijk goed mee.', 'Let op waar de zaadcel de eicel tegenkomt.');
      speel();
    });
  });
  $('#b-over').addEventListener('click', speel);
}

/* --- zwangerschap --- */
function vZwanger() {
  var w = vt('week', 8), z = vt('zicht', 'baarmoeder'), stof = vt('stof', '');
  $('#v-boven').innerHTML = '<div class="ol-seg" role="group" aria-label="Wat wil je zien?" id="z-zicht" style="margin-bottom:10px"><button data-z="baarmoeder">In de baarmoeder</button><button data-z="placenta">Placenta van dichtbij</button><button data-z="tweeling">Tweelingen</button></div>';
  seg('#z-zicht', 'z', z);
  knoppen('#z-zicht', 'z', function (x) { vzet('zicht', x); tekenDeel(); });
  var p = $('#v-paneel');
  if (z === 'placenta') {
    p.innerHTML = '<h2 class="ol-h2">Uitwisseling in de placenta</h2><p style="margin:0">Het bloed van de moeder en van het kind mengt niet. Stoffen gaan wel van het ene bloed naar het andere.</p>' +
      '<p class="ol-label" style="margin:0">Wat doet de moeder nog meer?</p><div class="chips" id="z-stof" role="group" aria-label="Kies een stof"><button data-s="">niets extra</button><button data-s="alcohol">drinkt alcohol</button><button data-s="nicotine">rookt (nicotine)</button><button data-s="drugs">gebruikt drugs</button></div><div id="z-stoftekst" aria-live="polite"></div>';
    seg('#z-stof', 's', stof);
    knoppen('#z-stof', 's', function (s) { vzet('stof', s); tekenDeel(); });
    $('#z-stoftekst').innerHTML = stof ? fb('hint', 'Let op:', hoofd(stof) + ' gaat via de placenta naar het kind. Het kind kan te klein blijven, te vroeg geboren worden of blijvende schade oplopen.') : '<p style="margin:0">Kies wat de moeder doet en kijk welke stoffen bij het kind komen.</p>';
    vStop = toonFig($('#v-fig'), 'placenta', {stof: stof});
    return;
  }
  if (z === 'tweeling') {
    toonFig($('#v-fig'), 'tweeling');
    p.innerHTML = '<h2 class="ol-h2">Eeneiig of twee-eiig?</h2><ul style="margin:0;padding-left:1.2em;max-width:68ch"><li><b>Twee-eiig:</b> twee eicellen, twee zaadcellen. Ze lijken op elkaar als broers en zussen. Ze kunnen een jongen en een meisje zijn.</li><li><b>Eeneiig:</b> één bevruchte eicel splitst. Ze lijken heel erg op elkaar en hebben hetzelfde erfelijke materiaal.</li></ul>' +
      '<details class="vraagje"><summary>Kan een eeneiige tweeling een jongen en een meisje zijn?</summary><p>Nee, bijna nooit. Ze komen uit dezelfde bevruchte eicel en hebben dus hetzelfde erfelijke materiaal.</p></details>';
    return;
  }
  p.innerHTML = '<h2 class="ol-h2">Schuif door de zwangerschap</h2>' +
    '<div class="meter"><label for="z-w">Weken na de bevruchting</label><input type="range" id="z-w" min="4" max="38" step="1" value="' + w + '"><span class="getal" id="z-ww"></span></div>' +
    '<div id="z-tekst" aria-live="polite"></div>' +
    '<details class="vraagje"><summary>Waarom staat er "na de bevruchting"?</summary><p>Artsen tellen een zwangerschap meestal vanaf de eerste dag van de laatste menstruatie. Die telling is ongeveer twee weken langer: 38 weken na de bevruchting is 40 weken zwangerschap.</p></details>';
  function teken() {
    w = +$('#z-w').value; vzet('week', w);
    var f = F.zwanger({week: w});
    $('#v-fig').innerHTML = f.svg;
    $('#z-ww').textContent = w + ' weken';
    var mijl = w < 6 ? 'Het embryo heeft zich net ingenesteld. Het hartje begint te kloppen.' :
      w < 8 ? 'De organen worden aangelegd. Het is nog een embryo.' :
      w < 12 ? 'Alle organen zijn aangelegd: het is nu een foetus. Op een echo zie je het hartje kloppen.' :
      w < 20 ? 'De foetus groeit snel en begint te bewegen. De moeder voelt dat nog niet altijd.' :
      w < 28 ? 'Rond deze tijd is de 20-wekenecho. De moeder voelt het kind bewegen.' :
      w < 34 ? 'De foetus groeit vooral in lengte en gewicht. De longen zijn nog niet helemaal klaar.' :
      'Het kind ligt meestal met het hoofd naar beneden. Het is bijna klaar om geboren te worden.';
    $('#z-tekst').innerHTML = '<p style="margin:0"><b>Ongeveer ' + komma(f.cm) + ' cm lang</b>, zo lang als een ' + esc(f.vrucht) + '.</p><p style="margin:6px 0 0">' + mijl + '</p>';
    $('#z-w').setAttribute('aria-valuetext', w + ' weken, ongeveer ' + komma(f.cm) + ' centimeter');
  }
  $('#z-w').addEventListener('input', teken);
  teken();
}

/* --- bevalling --- */
function vBevalling() {
  var f = vt('fase', 1);
  $('#v-boven').innerHTML = '<div class="ol-seg" role="group" aria-label="Kies een fase" id="bv-f" style="margin-bottom:10px"><button data-f="1">1. Ontsluiting</button><button data-f="2">2. Uitdrijving</button><button data-f="3">3. Nageboorte</button></div>';
  seg('#bv-f', 'f', f);
  knoppen('#bv-f', 'f', function (x) { vzet('fase', +x); tekenDeel(); });
  vStop = toonFig($('#v-fig'), 'bevalling', {fase: f});
  $('#v-paneel').innerHTML = '<h2 class="ol-h2">De drie fasen</h2><ol style="margin:0;padding-left:1.3em;max-width:68ch"><li' + (f === 1 ? ' style="font-weight:700"' : '') + '>Ontsluiting: weeën openen de baarmoedermond.</li><li' + (f === 2 ? ' style="font-weight:700"' : '') + '>Uitdrijving: persweeën duwen de baby naar buiten.</li><li' + (f === 3 ? ' style="font-weight:700"' : '') + '>Nageboorte: de placenta komt naar buiten.</li></ol>' +
    '<p class="ol-muted" style="margin:0;font-size:.95rem">De pijlen tonen de weeën: de spieren van de baarmoederwand trekken samen. Bij elke wee gaat het een stukje verder. In het echt duurt dit uren.</p>' +
    '<details class="vraagje"><summary>Hoe lang duurt een bevalling?</summary><p>Dat verschilt heel erg. Bij een eerste kind duurt de ontsluiting vaak het langst, soms wel een dag. De uitdrijving en de nageboorte gaan veel sneller.</p></details>';
}

/* --- voorbehoedsmiddelen --- */
function vMiddel() {
  var M = F.MIDDELEN, m = vt('middel', 'condoom');
  if (!M[m]) m = 'condoom';
  $('#v-boven').innerHTML = '<div class="chips" id="m-k" role="group" aria-label="Kies een middel" style="margin-bottom:10px">' + Object.keys(M).map(function (k) { return '<button data-m="' + k + '">' + esc(M[k].naam) + '</button>'; }).join('') + '</div>';
  seg('#m-k', 'm', m);
  knoppen('#m-k', 'm', function (x) { vzet('middel', x); tekenDeel(); });
  var gebruik = (m === 'condoom' || m === 'vrouwencondoom'), w = gebruik ? vt('mweer', 'werking') : 'werking', st = vt('vcstap', 1);
  if (gebruik) {
    $('#v-boven').insertAdjacentHTML('beforeend', '<div class="chips" id="m-w" role="group" aria-label="Wat wil je zien?" style="margin-bottom:10px"><button data-w="werking">Hoe werkt het?</button><button data-w="gebruik">' + (m === 'condoom' ? 'Zo doe je het om' : 'Zo breng je het in') + '</button></div>' +
      (w === 'gebruik' && m === 'vrouwencondoom' ? '<div class="chips" id="m-s" role="group" aria-label="Kies een stap" style="margin-bottom:10px">' + [1, 2, 3].map(function (i) { return '<button data-s="' + i + '">Stap ' + i + '</button>'; }).join('') + '</div>' : ''));
    seg('#m-w', 'w', w);
    knoppen('#m-w', 'w', function (x) { vzet('mweer', x); tekenDeel(); });
    if (w === 'gebruik' && m === 'vrouwencondoom') { seg('#m-s', 's', String(st)); knoppen('#m-s', 's', function (x) { vzet('vcstap', +x); tekenDeel(); }); }
  }
  if (gebruik && w === 'gebruik') {
    if (m === 'condoom') vStop = toonFig($('#v-fig'), 'condoom', {}, $('#v-cap'));
    else toonFig($('#v-fig'), 'vrouwencondoom', {stap: st});
  } else toonFig($('#v-fig'), 'middel', {middel: m});
  var d = M[m];
  $('#v-paneel').innerHTML = '<h2 class="ol-h2">' + esc(hoofd(d.naam)) + '</h2>' +
    '<p style="margin:0">' + esc(d.tekst) + '</p>' +
    '<p style="margin:0"><span class="badge ja">✓ tegen zwangerschap' + (d.nood ? ' (noodmiddel)' : '') + '</span><span class="badge ' + (d.soa ? 'ja">✓' : 'nee">✗') + ' tegen soa’s</span></p>' +
    '<p style="margin:0"><b>Gebruik:</b> ' + esc(d.gebruik) + '</p>' +
    '<details class="vraagje"><summary>Welk middel is het beste?</summary><p>Dat hangt af van wat je wilt. Alleen het condoom beschermt ook tegen soa’s. Een huisarts of de GGD kan je helpen kiezen.</p></details>';
}

/* --- verzorging --- */
var VERZ = [
  ['tampon', 'Tampon inbrengen', 'Een tampon duw je schuin naar achteren, in de richting van je onderrug. Het touwtje blijft buiten.'],
  ['middelen', 'Menstruatiemiddelen', 'Maandverband, inlegkruisje, tampon, menstruatiecup en menstruatieondergoed. Welk middel je kiest, mag je zelf weten.'],
  ['penis', 'Penis wassen', 'Schuif de voorhuid voorzichtig terug en spoel met lauw water. Zeep is niet nodig.'],
  ['vulva', 'Vulva wassen', 'Alleen lauw water, van voren naar achteren. De vagina maakt zichzelf schoon.'],
  ['teelbal', 'Teelballen voelen', 'Na een warme douche: rol elke teelbal tussen duim en vingers. Hard knobbeltje? Naar de huisarts.']
];
function vVerzorging() {
  var k = vt('verz', 'tampon');
  if (!VERZ.some(function (x) { return x[0] === k; })) k = 'tampon';
  $('#v-boven').innerHTML = '<div class="chips" id="vz-k" role="group" aria-label="Kies een onderwerp" style="margin-bottom:10px">' + VERZ.map(function (x) { return '<button data-z="' + x[0] + '">' + esc(x[1]) + '</button>'; }).join('') + '</div>';
  seg('#vz-k', 'z', k);
  knoppen('#vz-k', 'z', function (x) { vzet('verz', x); tekenDeel(); });
  var d = VERZ.filter(function (x) { return x[0] === k; })[0];
  toonFig($('#v-fig'), 'verzorging', {thema: k});
  $('#v-paneel').innerHTML = '<h2 class="ol-h2">' + esc(d[1]) + '</h2><p style="margin:0">' + esc(d[2]) + '</p>' +
    '<details class="vraagje"><summary>Meer weten?</summary><p>Lees het hele verhaal bij Uitleg › Je lichaam verzorgen.</p></details>';
}

/* --- soa's --- */
function vSoa() {
  var S = F.SOAS, s = vt('soa', 'chlamydia');
  if (!S[s]) s = 'chlamydia';
  $('#v-boven').innerHTML = '<div class="chips" id="s-k" role="group" aria-label="Kies een soa" style="margin-bottom:10px">' + Object.keys(S).map(function (k) { return '<button data-s="' + k + '">' + esc(S[k].naam) + '</button>'; }).join('') + '</div>';
  seg('#s-k', 's', s);
  knoppen('#s-k', 's', function (x) { vzet('soa', x); tekenDeel(); });
  toonFig($('#v-fig'), 'soa', {soa: s});
  var d = S[s];
  $('#v-paneel').innerHTML = '<h2 class="ol-h2">' + esc(hoofd(d.naam)) + '</h2><p style="margin:0"><span class="badge">door een ' + d.door + '</span><span class="badge ' + (d.beter ? 'ja">✓ te genezen' : 'nee">✗ niet te genezen') + '</span></p><p style="margin:0">' + esc(d.tekst) + '</p>' +
    '<div class="kader"><p style="margin:0">Een condoom beschermt tegen soa’s. Twijfel je? Laat je testen bij de huisarts of de GGD.</p></div>';
}

/* ================= OEFENEN ================= */
var oKeuze = lees('o_keuze', 'alles'), oExtra = lees('o_extra', false), ronde = null;
function tekenOefenChips() {
  var OND = [{id: 'alles', kort: 'Alles door elkaar'}].concat(U.filter(function (o) { return !o.geenScore; }).map(function (o) { return {id: o.id, kort: o.kort}; }));
  if (!OND.some(function (o) { return o.id === oKeuze; })) oKeuze = 'alles';
  $('#o-kies').innerHTML = OND.map(function (o) { return '<button aria-pressed="' + (o.id === oKeuze) + '" data-o="' + o.id + '">' + esc(o.kort) + '</button>'; }).join('');
  $$('#o-kies button').forEach(function (b) { b.addEventListener('click', function () { oKeuze = b.dataset.o; bewaar('o_keuze', oKeuze); tekenOefenChips(); nieuweRonde(); }); });
  $('#o-extra').checked = oExtra;
  var best = lees('beste', {}), sl = oKeuze + (oExtra ? '+' : ''), k = best[sl], kort = oKeuze === 'geboorte';
  $('#o-beste').textContent = k != null ? 'Jouw beste ronde hier: ' + k + ' van de ' + (best[sl + '#'] || 10) + '.' : kort ? 'Een ronde heeft 6 vragen. Bij 5 goed heb je hem gehaald.' : 'Een ronde heeft 10 vragen. Bij 8 goed heb je hem gehaald.';
}
$('#o-extra').addEventListener('change', function () { oExtra = $('#o-extra').checked; bewaar('o_extra', oExtra); tekenOefenChips(); nieuweRonde(); });
/* aanwijsvragen bij de tekeningen, gemaakt uit de onderdelen */
function plaatVragen() {
  var r = [];
  [['vrouw', ['eierstok', 'eileider', 'baarmoeder', 'slijmvlies', 'baarmoedermond', 'vagina']], ['man', ['teelbal', 'bijbal', 'zaadleider', 'zaadblaasje', 'prostaat', 'plasbuis', 'zwellichaam', 'eikel']], ['uitwendig', ['clitoris', 'vaginaopening', 'binnenschaamlippen', 'voorhuid_u', 'balzak_u']]].forEach(function (x) {
    x[1].forEach(function (id) { r.push({o: 'organen', type: 'wijs', fig: x[0], q: 'Klik in de tekening op: ' + VP.delen[x[0]][id].naam + '.', a: id}); });
  });
  [['vrouw', ['eierstok', 'eileider', 'baarmoeder', 'baarmoederhals', 'vagina']], ['man', ['teelbal', 'bijbal', 'zaadleider', 'zaadblaasje', 'prostaat', 'plasbuis']]].forEach(function (x) {
    var D = F.anaDelen(x[0]);
    x[1].forEach(function (id) { r.push({o: 'organen', type: 'wijs', fig: 'anatomie', wie: x[0], q: 'Deze tekening is van opzij. Klik op: ' + D[id].naam + '.', a: id}); });
  });
  return r;
}
function nieuweRonde() {
  var pool = V.filter(function (v) { return (oKeuze === 'alles' || v.o === oKeuze) && (oExtra || !v.th); });
  var pv = plaatVragen().filter(function (v) { return oKeuze === 'alles' || v.o === oKeuze; });
  var nPlaat = oKeuze === 'organen' ? 4 : oKeuze === 'alles' ? 2 : 0;
  var gekozen = schud(pv).slice(0, nPlaat);
  var vlg = schud(pool.filter(function (v) { return v.type === 'volgorde'; })).slice(0, oKeuze === 'alles' ? 1 : 1);
  var rest = schud(pool.filter(function (v) { return v.type !== 'volgorde'; }));
  gekozen = gekozen.concat(vlg).concat(rest).slice(0, 10);
  if (gekozen.length < 10) gekozen = gekozen.concat(schud(pool.filter(function (v) { return gekozen.indexOf(v) < 0; }))).slice(0, 10);
  if (gekozen.length < 10) gekozen = gekozen.concat(schud(pv.filter(function (v) { return gekozen.indexOf(v) < 0; }))).slice(0, 10);
  var n = gekozen.length >= 10 ? 10 : 6;
  ronde = {vragen: schud(gekozen.slice(0, n)), i: 0, goed: 0, uitslag: [], fouten: [], nodig: n === 10 ? 8 : 5};
  toonVraag();
}
function tekenVoortgang() {
  $('#o-voortgang').innerHTML = ronde.vragen.map(function (v, i) { var u = ronde.uitslag[i]; return '<i class="' + (u === true ? 'g' : u === false ? 'f' : i === ronde.i ? 'n' : '') + '"></i>'; }).join('');
  $('#o-goed').textContent = ronde.goed; $('#o-nr').textContent = Math.min(ronde.i + 1, ronde.vragen.length) + '/' + ronde.vragen.length;
}
function toonVraag() {
  tekenVoortgang();
  if (ronde.i >= ronde.vragen.length) return eindRonde();
  var v = ronde.vragen[ronde.i], antw = null, nagekeken = false, hintGebruikt = false;
  $('#o-kaart').innerHTML = '<p class="vraag" id="o-vraag" tabindex="-1">' + esc(v.q) + '</p><div id="o-in"></div>' +
    '<div id="o-fb" aria-live="polite"></div><div class="ol-row"><button class="ol-btn" id="o-controle">Controleer</button><button class="ol-btn-ghost" id="o-hint">Hint</button><button class="ol-btn-ghost" id="o-volg" hidden>Volgende vraag →</button></div>';
  var inEl = $('#o-in'), opts, volg, fd = null;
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
    fd = document.createElement('div'); fd.className = 'figuur vraagfig'; inEl.appendChild(fd);
    toonFig(fd, v.fig, {wie: v.wie, namen: false, klik: function (id) {
      if (nagekeken) return; antw = id;
      $('#o-fb').innerHTML = '<p class="ol-muted" style="margin:0">Gekozen. Klik op Controleer.</p>';
    }});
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
      var D = delenVan(v.fig, v.wie);
      ok = antw === v.a || D[antw].naam === D[v.a].naam;
      var svg = $('svg', fd);
      $$('.vp-hit', svg).forEach(function (g) { g.classList.remove('gekozen'); if (g.dataset.id === v.a) g.classList.add('goed'); else if (g.dataset.id === antw) g.classList.add('fout'); });
      svg.classList.remove('zonder-namen');
      uitleg = (ok ? '' : 'Jij klikte op: ' + D[antw].naam + '. Het goede antwoord is groen omlijnd. ') + D[v.a].tekst.split('. ').slice(0, 2).join('. ').replace(/\.?$/, '.');
    }
    nagekeken = true;
    ronde.uitslag[ronde.i] = ok; if (ok) ronde.goed++; else ronde.fouten.push(v);
    $('#o-fb').innerHTML = fb(ok ? 'goed' : 'fout', ok ? (hintGebruikt ? 'Goed, met een hint.' : 'Goed!') : 'Niet goed.', uitleg);
    $('#o-controle').hidden = true; $('#o-hint').hidden = true; $('#o-volg').hidden = false;
    if (ronde.i === ronde.vragen.length - 1) $('#o-volg').textContent = 'Bekijk je resultaat';
    $('#o-volg').focus();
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
    else t = delenVan(v.fig, v.wie)[v.a].tekst.split('. ')[0] + '.';
    $('#o-fb').innerHTML = fb('hint', 'Hint.', t);
  }
  $('#o-controle').addEventListener('click', controleer);
  $('#o-hint').addEventListener('click', hint);
  $('#o-volg').addEventListener('click', function () { ronde.i++; toonVraag(); if ($('#o-vraag')) $('#o-vraag').focus(); });
}
function eindRonde() {
  var g = ronde.goed, n = ronde.vragen.length, gehaald = g >= ronde.nodig;
  var sleutel = oKeuze + (oExtra ? '+' : ''), best = lees('beste', {});
  if (best[sleutel] == null || g > best[sleutel]) { best[sleutel] = g; best[sleutel + '#'] = n; bewaar('beste', best); }
  var h = '<h2 class="ol-h2" tabindex="-1" id="o-eind">Ronde klaar: ' + g + ' van de ' + n + ' goed</h2>' +
    fb(gehaald ? 'goed' : 'hint', gehaald ? 'Gehaald!' : 'Nog niet gehaald.', gehaald ? 'Probeer nog een ronde, of kies een ander onderwerp.' : 'Je hebt ' + ronde.nodig + ' goed nodig. Kijk hieronder wat er misging en lees de uitleg nog eens door.');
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
/* Expliciete links gaan vóór opgeslagen keuzes. */
var onderwerp = urlKeuze.get('onderwerp');
var ondIndex = U.findIndex(function (o) { return o.id === onderwerp; });
if (ondIndex >= 0) { uOnd = ondIndex; oKeuze = onderwerp; }
var stapKeuze = Number(urlKeuze.get('stap'));
if (Number.isInteger(stapKeuze) && stapKeuze > 0) uStap = Math.min(stapKeuze, U[uOnd].stappen.length) - 1;
var deelKeuze = urlKeuze.get('deel');
if (DELEN.some(function (d) { return d[0] === deelKeuze; })) vDeel = deelKeuze;
function tabVanHash() { return {'#oefen': 'oefenen', '#oefenen': 'oefenen', '#uitleg': 'uitleg', '#vrij': 'vrij'}[location.hash]; }
window.addEventListener('hashchange', function () { var t = tabVanHash(); if (t) zetTab(t); });
var eerste = tabVanHash() || urlKeuze.get('tab') || lees('tab', null);
if (eerste === 'oefen') eerste = 'oefenen';
tekenUitlegChips();
zetTab(eerste && TABS.indexOf(eerste) >= 0 ? eerste : 'vrij');
var terugNaar = UitlegHulp.hervat();
if (terugNaar) gaNaarStap(terugNaar);
})();
