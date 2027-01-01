/* =====================================================================
   Zo leer je dit – leerstrategieën bij een lab.
   Leest leerdoelen en vragen uit de vragenbanken van het Toetslab.
   Voortgang alleen in localStorage (prefix leren_), altijd in try/catch.
   ===================================================================== */
(function () {
  'use strict';
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || document).querySelectorAll(s)); };
  var VAKNAAM = { wiskunde: 'wiskunde', natuurkunde: 'natuurkunde', scheikunde: 'scheikunde', biologie: 'biologie', aardrijkskunde: 'aardrijkskunde', nederlands: 'Nederlands', engels: 'Engels', frans: 'Frans', duits: 'Duits', techniek: 'techniek', maatschappijleer: 'maatschappijleer', geschiedenis: 'geschiedenis', 'hoger-onderwijs': 'hoger onderwijs', 'lichamelijke-opvoeding': 'lichamelijke opvoeding', koken: 'koken', overig: 'overig' };

  /* ---------- opslag (werkt ook als localStorage geblokkeerd is) ---------- */
  var geheugen = {};
  function laad(sleutel, standaard) {
    try { var s = localStorage.getItem(sleutel); if (s) return JSON.parse(s); } catch (e) {}
    return geheugen[sleutel] !== undefined ? JSON.parse(geheugen[sleutel]) : standaard;
  }
  function bewaar(sleutel, waarde) {
    var s = JSON.stringify(waarde); geheugen[sleutel] = s;
    try { localStorage.setItem(sleutel, s); } catch (e) {}
  }

  /* ---------- hulpjes ---------- */
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function kaal(s) { return String(s || '').replace(/<[^>]*>/g, ''); }
  function schud(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)); var t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function vandaag() { var d = new Date(); d.setHours(0, 0, 0, 0); return d; }
  function dagNr(d) { return Math.floor((d.getTime() - d.getTimezoneOffset() * 60000) / 86400000); }
  function isoDatum(d) { var m = d.getMonth() + 1, g = d.getDate(); return d.getFullYear() + '-' + (m < 10 ? '0' : '') + m + '-' + (g < 10 ? '0' : '') + g; }
  var DAGEN = ['zondag', 'maandag', 'dinsdag', 'woensdag', 'donderdag', 'vrijdag', 'zaterdag'];
  var MAANDEN = ['januari', 'februari', 'maart', 'april', 'mei', 'juni', 'juli', 'augustus', 'september', 'oktober', 'november', 'december'];
  function mooiDatum(d) { return DAGEN[d.getDay()] + ' ' + d.getDate() + ' ' + MAANDEN[d.getMonth()]; }
  function feedback(soort, oordeel, tekst) {
    var icoon = { goed: '✓', fout: '✗', hint: '!', info: 'i' }[soort];
    return '<div class="ol-feedback is-' + soort + '" role="status"><span class="ol-fb-icon" aria-hidden="true">' + icoon + '</span><div><p><b>' + oordeel + '</b></p>' + (tekst ? '<p>' + tekst + '</p>' : '') + '</div></div>';
  }

  /* Nakijken, zelfde regels als het Toetslab */
  var SUBN = function (s) { return String(s || '').replace(/[₀-₉]/g, function (c) { return String(c.charCodeAt(0) - 8320); }).replace(/[⁰¹²³⁴-⁹]/g, function (c) { return '⁰¹²³⁴⁵⁶⁷⁸⁹'.indexOf(c); }).replace(/[⁺]/g, '+').replace(/[⁻]/g, '-'); };
  var norm = function (s) { return SUBN(kaal(s)).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9 ]/g, ' ').replace(/\s+/g, ' ').trim(); };
  function lev(a, b) { var m = a.length, n = b.length; if (!m) return n; if (!n) return m; var p = []; for (var k = 0; k <= n; k++) p.push(k); for (var i = 1; i <= m; i++) { var c = [i]; for (var j = 1; j <= n; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[n]; }
  // exact:'taal' = zoals in het Toetslab: spelling en accenten tellen, hoofdletters alleen bij hoofdletters:true
  function taalKey(s, hoofdletters) { var t = String(s == null ? '' : s).normalize('NFC').replace(/[’‘]/g, "'").trim().replace(/\s+/g, ' '); return hoofdletters ? t : t.toLocaleLowerCase(); }
  function exactKey(s, m) { s = SUBN(kaal(s)).replace(/[\s\-–]/g, ''); return m === 'formule' ? s : s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function getal(s) { if (s == null) return NaN; var t = String(s).trim().replace(/\s+/g, '').replace(/[−–]/g, '-'); if (!t) return NaN; var br = /^(-?\d+)\/(\d+)$/.exec(t); if (br) return +br[2] ? (+br[1]) / (+br[2]) : NaN; if (/^-?[\d.]+,\d+$/.test(t)) t = t.replace(/\./g, '').replace(',', '.'); else t = t.replace(',', '.'); return /^-?\d*\.?\d+(e-?\d+)?$/i.test(t) ? parseFloat(t) : NaN; }

  /* ---------- lab bepalen ---------- */
  var param = new URLSearchParams(location.search).get('lab');
  var LAB = (window.LEREN_LABS || []).filter(function (l) { return l.id === param; })[0];

  if (!LAB) { toonLabkeuze(); return; }

  document.body.setAttribute('data-vak', LAB.vak);
  document.title = 'Zo leer je dit – ' + LAB.titel + ' | Oefenlab';
  $('#z-title').textContent = 'Zo leer je dit';
  $('#z-studieplanner').href = 'planner/?lab=' + encodeURIComponent(LAB.id);
  $('#z-lead').textContent = LAB.titel + ' · ' + VAKNAAM[LAB.vak] + '. Kies een leerdoel en een leerstrategie, of maak een planning.';
  $('#z-back').href = LAB.bestand;
  $('#z-back').textContent = '← Terug naar ' + LAB.titel;
  $('#z-backline').hidden = false;

  var SLEUTEL = 'leren_' + LAB.id;
  var STAAT = laad(SLEUTEL, {});
  STAAT.kaarten = STAAT.kaarten || {};
  STAAT.ld = STAAT.ld || {};
  function opslaan() { bewaar(SLEUTEL, STAAT); }

  /* ---------- vragenbanken laden ---------- */
  var BANKEN = {};
  window.TOETSLAB = { add: function (b) { BANKEN[b.id] = b; }, registreerBeelden: function () {}, beelden: {} };
  // De parametrische banken gebruiken rekenhulp uit de Toetslab-motor. Die is hier niet nodig:
  // deze pagina leest uit die banken alleen de leerdoelen.
  var leeg = new Proxy(function () {}, { get: function (t, k) { return k === Symbol.toPrimitive ? function () { return ''; } : leeg; }, apply: function () { return leeg; } });
  ['ToetslabKrachten', 'ToetslabAlgebra', 'ToetslabMeetkunde'].forEach(function (n) { if (!window[n]) window[n] = leeg; });

  var nodig = LAB.banken.map(function (b) { return b.bank; }).filter(function (b, i, a) { return a.indexOf(b) === i; });
  var nogTeLaden = nodig.length;
  nodig.forEach(function (id) {
    var s = document.createElement('script');
    s.src = '../toetslab/banken/' + id + '.vragen.js';
    s.onload = s.onerror = function () { if (--nogTeLaden === 0) start(); };
    document.body.appendChild(s);
  });

  /* ---------- leerdoelen, kaarten en vragen per leerdoel ---------- */
  var LD = [];          // {key, id, bank, t, uitleg, generatief, kaarten:[], vragen:[]}
  var LDKEY = {};
  var TYPES = { mc: 1, mm: 1, jo: 1, woord: 1, getal: 1, koppel: 1 };

  function bruikbareVraag(q) {
    if (!TYPES[q.type] || q.groep) return false;
    if (q.fig && !/^(img|svg):/.test(q.fig)) return false;
    return true;
  }

  function maakKaarten(bank, ldId) {
    var uit = [];
    (bank.vragen || []).forEach(function (q) {
      if (q.ld !== ldId || q.fig || q.ctx) return;
      if (q.type === 'koppel') {
        q.paren.forEach(function (p, k) {
          if (/^\s*\d+\s*$/.test(kaal(p[0]))) return;                   // nummers bij een tekening: zonder tekening geen kaart
          uit.push({ id: bank.id + ':' + q.id + ':' + k, voor: p[0], achter: p[1], vraag: kaal(q.q) });
        });
      } else if (q.type === 'woord') {
        uit.push({ id: bank.id + ':' + q.id, voor: q.q, achter: q.a[0], vraag: '' });
      }
    });
    // dubbele kaarten (zelfde voorkant en achterkant) maar één keer
    var gezien = {};
    return uit.filter(function (k) { var s = norm(k.voor) + '|' + norm(k.achter); if (gezien[s]) return false; gezien[s] = 1; return true; });
  }

  function uitlegLink(l, bankLd) {
    if (LAB.onderdelen && LAB.onderdelen[l.id]) return LAB.bestand + '#' + LAB.onderdelen[l.id] + '/uitleg';
    if (LAB.uitleg && LAB.uitleg[l.id]) return LAB.uitleg[l.id];
    if (bankLd && bankLd.lab && bankLd.lab[0]) return bankLd.lab[0];   // vanuit toetslab/, dus ook vanuit leren/ geldig
    return LAB.bestand;
  }
  function oefenLink(url) {
    if (LAB.onderdelen) return url.replace(/\/uitleg$/, '/' + LAB.oefen);
    if (LAB.oefen === 'tab') return /tab=uitleg/.test(url) ? url.replace('tab=uitleg', 'tab=oefen') : url + (url.indexOf('?') < 0 ? '?' : '&') + 'tab=oefen';
    if (LAB.oefen === 'hash') return url.split('#')[0] + '#oefen';
    return url;
  }

  function kiesNiveau() {
    var banken = Object.values(BANKEN);
    if (!LAB.niveaus && !banken.some(function (b) { return (b.niveaus || []).includes('hbo'); })) return;
    var lijst = [
      {id:'vmbo-bk', naam:'vmbo basis', ook:['vmbo','basis']},
      {id:'vmbo-kgt', naam:'vmbo kader', ook:['kader']},
      {id:'vmbo-gt', naam:'vmbo gl/tl', ook:['gt']},
      {id:'havo', naam:'havo/vwo', ook:['hv','vwo']},
      {id:'mbo-23', naam:'mbo 2/3', ook:['mbo']},
      {id:'mbo-4', naam:'mbo 4'},
      {id:'hbo', naam:'hbo/wo', ook:['hbo/wo']}
    ];
    var sleutel = 'leren-niveau-' + LAB.id, eigen;
    try { eigen = localStorage.getItem(sleutel); } catch (e) {}
    var niveau;
    if (LAB.niveaus) {
      // Alleen expliciet aangeboden codes. Geen automatische keuze van een naburig niveau.
      lijst = lijst.filter(function (n) { return LAB.niveaus.includes(n.id); });
      var link = new URLSearchParams(location.search).get('niveau');
      var voorkeur = Niveau.gekozen();
      var passend = lijst.filter(function (n) { return Niveau.soorten(n).some(function (s) { return voorkeur.includes(s); }); });
      niveau = eigen;
      if (voorkeur.length) niveau = passend.length === 1 && voorkeur.length === 1 ? passend[0].id : '';
      if (link !== null) niveau = link;
      if (!LAB.niveaus.includes(niveau)) niveau = '';
    } else {
      niveau = Niveau.start(lijst, eigen);
    }
    var label = document.createElement('label'), menu = document.createElement('select');
    label.textContent = 'Niveau ';
    if (LAB.niveaus && !niveau) menu.add(new Option('Kies je niveau', ''));
    lijst.forEach(function (n) { menu.add(new Option(n.naam, n.id)); });
    menu.value = niveau;
    menu.onchange = function () {
      Niveau.bewaar(lijst, menu.value);
      try { localStorage.setItem(sleutel, menu.value); } catch (e) {}
      var url = new URL(location.href);
      url.searchParams.set('niveau', menu.value);
      location.assign(url.href);
    };
    label.appendChild(menu);
    $('#z-tabs').before(label);
    if (LAB.niveaus && !niveau) {
      $('#z-lead').textContent = LAB.titel;
      $('#z-studieplanner').hidden = true;
      $('#p-kies').hidden = false;
      $('#p-kies').textContent = 'Voor deze leerdoelen zijn er alleen kaarten en vragen voor vmbo basis en vmbo kader. Kies je niveau of ga terug naar het lab.';
      return '';
    }
    // Filter vóór het maken van kaarten, oefenreeksen en toetsen.
    banken.forEach(function (b) {
      if (b.vragen) b.vragen = b.vragen.filter(function (q) {
        var codes = q.niv || b.niveaus;
        if (LAB.niveaus) return b.niveaus.includes(niveau) && codes.includes(niveau);
        return !codes || codes.includes(niveau) ||
          (niveau === 'vmbo-gt' && codes.includes('vmbo-kgt')) ||
          (niveau === 'vmbo-kgt' && codes.includes('vmbo-bk'));
      });
    });
    return niveau;
  }

  function start() {
    var niveau = kiesNiveau();
    if (niveau === '') return;
    if (niveau) {
      SLEUTEL += "_" + niveau;
      STAAT = laad(SLEUTEL, STAAT);
      STAAT.kaarten = STAAT.kaarten || {};
      STAAT.ld = STAAT.ld || {};
    }
    LAB.banken.forEach(function (bk) {
      var bank = BANKEN[bk.bank];
      if (!bank) return;
      bk.ld.forEach(function (ldId) {
        var bl = (bank.leerdoelen || []).filter(function (x) { return x.id === ldId; })[0];
        if (!bl) return;
        var key = bank.id + ':' + ldId;
        var uitleg = uitlegLink(bl, bl);
        var item = {
          key: key, id: ldId, bank: bank.id, t: bl.t, uitleg: uitleg, oefen: oefenLink(uitleg),
          generatief: !!bank.generatief,
          // vaardigheid = vooral rekenvragen (of een parametrische bank, die is altijd rekenen of tekenen)
          vaardigheid: !!bank.generatief || (function () { var a = (bank.vragen || []).filter(function (q) { return q.ld === ldId; }); var r = a.filter(function (q) { return q.type === 'bereken' || q.type === 'getal'; }).length; return a.length > 0 && r / a.length >= 0.4; })(),
          kaarten: bank.generatief ? [] : maakKaarten(bank, ldId),
          vragen: bank.generatief ? [] : (bank.vragen || []).filter(function (q) { return q.ld === ldId && bruikbareVraag(q); })
        };
        if (niveau && !item.generatief && !item.kaarten.length && !item.vragen.length) return;
        LD.push(item); LDKEY[key] = item;
      });
    });
    if (!LD.length) {
      $('#p-kies').hidden = false;
      if (niveau) {
        $('#p-kies').textContent = 'Voor dit niveau zijn er nog geen kaarten of vragen. Kies bovenaan een ander niveau of ga terug naar het lab.';
        return;
      }
      $('#z-labs').innerHTML = feedback('fout', 'De leerdoelen konden niet geladen worden.', 'Ververs de pagina. Lukt het dan nog niet? Ga terug naar het lab.');
      return;
    }
    $('#z-tabs').hidden = false;
    tekenLeerdoelen();
    tekenStrategieen();
    planningKlaarzetten();
    tabs();
    toonTab(location.hash === '#planning' ? 'planning' : location.hash === '#uitleg' ? 'uitleg' : 'oefenen');
  }

  /* ---------- tabbladen ---------- */
  var TABS = ['oefenen', 'planning', 'uitleg'];
  function toonTab(t) {
    TABS.forEach(function (x) {
      var b = $('#tab-' + x), p = $('#p-' + x);
      b.setAttribute('aria-selected', x === t ? 'true' : 'false');
      b.tabIndex = x === t ? 0 : -1;
      p.hidden = x !== t;
    });
  }
  function tabs() {
    TABS.forEach(function (t) { $('#tab-' + t).addEventListener('click', function () { toonTab(t); }); });
    $('#z-tabs').addEventListener('keydown', function (e) {
      var i = TABS.findIndex(function (t) { return $('#tab-' + t).getAttribute('aria-selected') === 'true'; });
      var n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? TABS.length - 1 : null;
      if (n === null) return;
      e.preventDefault(); n = (n + TABS.length) % TABS.length; toonTab(TABS[n]); $('#tab-' + TABS[n]).focus();
    });
  }

  /* ---------- leerdoelen ---------- */
  var STATUSTEKST = { goed: 'Ik kan het', half: 'Bijna', niet: 'Nog niet' };
  function statusVan(l) {
    var s = STAAT.ld[l.key];
    if (!s) return 'Nog niet geoefend';
    return '<b>' + STATUSTEKST[s.oordeel] + '</b> · ' + s.wat + ', ' + s.datum;
  }
  function zetStatus(key, oordeel, wat) {
    var d = new Date();
    STAAT.ld[key] = { oordeel: oordeel, wat: wat, datum: d.getDate() + ' ' + MAANDEN[d.getMonth()] };
    opslaan(); tekenLeerdoelen(true);
  }
  function gekozen() { return $$('#z-ldlist input:checked').map(function (i) { return LDKEY[i.value]; }); }
  function tekenLeerdoelen(behoud) {
    var aan = behoud ? gekozen().map(function (l) { return l.key; }) : (STAAT.gekozen || []);
    $('#z-ldlist').innerHTML = LD.map(function (l, i) {
      return '<li><label class="ol-check"><input type="checkbox" value="' + l.key + '"' + (aan.indexOf(l.key) >= 0 ? ' checked' : '') + '> <span>' + esc(l.t) + '</span></label>' +
        '<span class="z-status" id="z-st-' + i + '">' + statusVan(l) + '</span></li>';
    }).join('');
    $$('#z-ldlist input').forEach(function (i) { i.addEventListener('change', function () { STAAT.gekozen = gekozen().map(function (l) { return l.key; }); opslaan(); tekenStrategieen(); }); });
  }
  $('#z-all').addEventListener('click', function () { $$('#z-ldlist input').forEach(function (i) { i.checked = true; }); STAAT.gekozen = LD.map(function (l) { return l.key; }); opslaan(); tekenStrategieen(); });
  $('#z-none').addEventListener('click', function () { $$('#z-ldlist input').forEach(function (i) { i.checked = false; }); STAAT.gekozen = []; opslaan(); tekenStrategieen(); });

  /* ---------- strategieën ---------- */
  var STRAT = [
    { id: 'braindump', naam: 'Braindump', kort: 'Schrijf op wat je al weet. Zie wat je mist.' },
    { id: 'flashcards', naam: 'Flashcards', kort: 'Overhoor jezelf met kaartjes.' },
    { id: 'toets', naam: 'Oefentoets', kort: 'Vragen zoals in de toets. Hoe zeker ben je?' },
    { id: 'inoefenen', naam: 'Begeleid inoefenen', kort: 'Voorbeeld, oefenen met hulp, dan zonder hulp.' }
  ];
  /* Pilot Zelf uitleggen (#545): alleen bij labs met waarom-vragen in labs.js. */
  function uitlegVragen(l) { return (LAB.uitleggen && LAB.uitleggen[l.id]) || []; }
  if (LAB.uitleggen) STRAT.push({ id: 'uitleggen', naam: 'Zelf uitleggen', kort: 'Leg in je eigen woorden uit waarom. Vergelijk daarna.' });
  var huidige = null;
  function beschikbaar(id, lds) {
    if (!lds.length) return 'Vink eerst een leerdoel aan.';
    if (id === 'flashcards' && !lds.some(function (l) { return l.kaarten.length; })) return 'Bij deze leerdoelen zijn nog geen kaartjes.';
    if (id === 'inoefenen' && lds.length !== 1) return 'Kies één leerdoel.';
    if (id === 'uitleggen' && !lds.some(function (l) { return uitlegVragen(l).length; })) return 'Bij deze leerdoelen zijn nog geen waarom-vragen.';
    return '';
  }
  function tekenStrategieen() {
    var lds = gekozen();
    $('#z-strat').innerHTML = STRAT.map(function (s) {
      var reden = beschikbaar(s.id, lds);
      return '<button type="button" data-s="' + s.id + '" aria-pressed="' + (huidige === s.id) + '"' + (reden ? ' disabled aria-describedby="z-r-' + s.id + '"' : '') + '><b>' + s.naam + '</b><span>' + s.kort + '</span>' +
        (reden ? '<span id="z-r-' + s.id + '">' + reden + '</span>' : '') + '</button>';
    }).join('');
    $$('#z-strat button').forEach(function (b) { b.addEventListener('click', function () { kiesStrategie(b.dataset.s); }); });
  }
  function kiesStrategie(id, lds) {
    huidige = id;
    tekenStrategieen();
    lds = lds || gekozen();
    var w = $('#z-work');
    if (id === 'braindump') braindump(w, lds);
    else if (id === 'flashcards') flashcards(w, lds);
    else if (id === 'toets') toets(w, lds);
    else if (id === 'inoefenen') inoefenen(w, lds[0]);
    else if (id === 'uitleggen') uitleggen(w, lds);
    var h = w.querySelector('h3'); if (h) { h.tabIndex = -1; h.focus(); }
  }

  /* ---------- BRAINDUMP ---------- */
  var klok = null;
  function stopKlok() { if (klok) { clearInterval(klok); klok = null; } }
  function braindump(w, lds) {
    stopKlok();
    var rest = 300, loopt = false;
    w.innerHTML = '<h3 class="ol-h2">Braindump</h3>' +
      '<ol class="ol-steps"><li>Schrijf alles op wat je weet over: <b>' + lds.map(function (l) { return esc(l.t.replace(/^Je kunt /, '')); }).join('</b>; <b>') + '</b></li>' +
      '<li>Kijk niet in je boek of in het lab.</li><li>Neem ongeveer vijf minuten. Op papier mag ook.</li></ol>' +
      '<div class="ol-row"><span class="z-timer" id="z-klok" aria-live="off">5:00</span><button type="button" class="ol-btn-ghost" id="z-klokknop">Start de klok</button></div>' +
      '<label class="ol-label" for="z-dump">Jouw braindump (wordt niet bewaard)</label><textarea class="z-text" id="z-dump" placeholder="Schrijf hier alles op wat je weet …"></textarea>' +
      '<div class="ol-row"><button type="button" class="ol-btn" id="z-dumpklaar">Ik ben klaar, vergelijk</button></div><div id="z-dumpcheck"></div>';
    function toon() { var m = Math.floor(rest / 60), s = rest % 60; $('#z-klok').textContent = m + ':' + (s < 10 ? '0' : '') + s; }
    $('#z-klokknop').addEventListener('click', function () {
      if (loopt) { stopKlok(); loopt = false; this.textContent = 'Ga verder'; return; }
      loopt = true; this.textContent = 'Pauze';
      var knop = this;
      klok = setInterval(function () { rest--; toon(); if (rest <= 0) { stopKlok(); loopt = false; knop.textContent = 'Tijd is om'; knop.disabled = true; $('#z-klok').setAttribute('aria-live', 'polite'); $('#z-klok').textContent = 'Tijd is om'; } }, 1000);
    });
    $('#z-dumpklaar').addEventListener('click', function () { stopKlok(); vergelijk(lds); });
  }
  function vergelijk(lds) {
    var html = '<h3 class="ol-h2" style="margin-top:8px">Vergelijk</h3><p class="ol-text" style="margin:0">Vink aan wat in je braindump stond. Wees eerlijk: wat je niet aanvinkt, zet de site klaar bij de flashcards.</p>';
    lds.forEach(function (l) {
      html += '<fieldset class="ol-card" style="padding:12px"><legend class="ol-label">' + esc(l.t) + '</legend>';
      if (l.kaarten.length) {
        html += '<div class="z-opts">' + l.kaarten.map(function (k) {
          return '<label class="ol-check"><input type="checkbox" data-k="' + esc(k.id) + '"> <span>' + k.voor + ' → ' + k.achter + '</span></label>';
        }).join('') + '</div>';
      } else {
        html += '<p style="margin:0">Bij dit leerdoel horen vooral vaardigheden. Kon je uitleggen hoe je zo\'n opgave aanpakt, met een voorbeeld?</p>';
      }
      html += '<p style="margin:0">Vergelijk ook met de uitleg: <a href="' + esc(l.uitleg) + '" data-venster="Uitleg" data-taak="Vergelijk met je braindump. Wat wist je niet?">bekijk de uitleg in het lab</a>.</p>' +
        '<div class="ol-row" role="group" aria-label="Hoe goed wist je dit?"><span class="ol-label">Hoe ging het?</span><div class="ol-seg" data-ld="' + l.key + '">' +
        '<button type="button" data-o="goed" aria-pressed="false">Ik wist bijna alles</button><button type="button" data-o="half" aria-pressed="false">Ongeveer de helft</button><button type="button" data-o="niet" aria-pressed="false">Bijna niets</button></div></div></fieldset>';
    });
    html += '<div class="ol-row"><button type="button" class="ol-btn" id="z-dumpopslaan">Klaar</button></div><div id="z-dumpfb"></div>';
    var c = $('#z-dumpcheck'); c.innerHTML = html;
    $$('.ol-seg[data-ld] button', c).forEach(function (b) { b.addEventListener('click', function () { $$('button', b.parentNode).forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }); });
    $('#z-dumpopslaan').addEventListener('click', function () {
      var gemist = 0;
      $$('input[data-k]', c).forEach(function (i) {
        if (!i.checked) { STAAT.kaarten[i.dataset.k] = { bak: 0, op: dagNr(vandaag()) }; gemist++; }
      });
      var zonder = 0;
      $$('.ol-seg[data-ld]', c).forEach(function (s) {
        var b = $('button[aria-pressed="true"]', s);
        if (b) zetStatus(s.dataset.ld, b.dataset.o, 'braindump'); else zonder++;
      });
      opslaan();
      var heeftKaarten = lds.some(function (l) { return l.kaarten.length; });
      $('#z-dumpfb').innerHTML = feedback(zonder ? 'hint' : 'goed', zonder ? 'Bijna klaar.' : 'Goed gedaan.',
        (zonder ? 'Geef bij elk leerdoel aan hoe het ging. ' : '') +
        (gemist ? gemist + ' kaartje(s) staan klaar bij de flashcards. ' : '') +
        (heeftKaarten ? 'Volgende stap: oefen nu met de flashcards.' : 'Volgende stap: oefen met begeleid inoefenen of een oefentoets.')) +
        (heeftKaarten && !zonder ? '<div class="ol-row" style="margin-top:8px"><button type="button" class="ol-btn" id="z-naarkaart">Naar de flashcards</button></div>' : '');
      var n = $('#z-naarkaart'); if (n) n.addEventListener('click', function () { kiesStrategie('flashcards', lds); });
    });
  }

  /* ---------- ZELF UITLEGGEN (pilot #545) ----------
     De leerling schrijft eerst zelf een uitleg, ziet daarna de kernpunten en een voorbeeldantwoord
     en vinkt eerlijk aan welke kernpunten in de uitleg stonden. Niets wordt automatisch nagekeken
     en de tekst wordt niet bewaard; alleen het oordeel per leerdoel (zoals bij de braindump). */
  function uitleggen(w, lds) {
    stopKlok();
    var rij = [];
    lds.forEach(function (l) { uitlegVragen(l).forEach(function (q) { rij.push({ l: l, q: q }); }); });
    var i = 0, scores = [];
    function focusKop() { var h = w.querySelector('h3'); if (h) { h.tabIndex = -1; h.focus(); } }
    function toon() {
      var r = rij[i];
      w.innerHTML = '<h3 class="ol-h2">Zelf uitleggen</h3>' +
        '<p class="ol-text" style="margin:0">Vraag ' + (i + 1) + ' van ' + rij.length + '. Schrijf je uitleg alsof je het aan een klasgenoot vertelt. Kijk niet in je boek.</p>' +
        '<p class="ol-text z-uvraag"><b>' + esc(r.q.v) + '</b></p>' +
        '<label class="ol-label" for="z-uit">Jouw uitleg (wordt niet bewaard)</label><textarea class="z-text" id="z-uit" placeholder="Het komt doordat …"></textarea>' +
        '<div class="ol-row"><button type="button" class="ol-btn" id="z-uitvgl">Vergelijk met de kernpunten</button></div><div id="z-uitcheck"></div>';
      $('#z-uitvgl').addEventListener('click', vergelijkUitleg);
    }
    function vergelijkUitleg() {
      var r = rij[i], tekst = $('#z-uit').value.trim();
      if (tekst.length < 15) {
        $('#z-uitcheck').innerHTML = feedback('hint', 'Schrijf eerst je eigen uitleg.', 'Eén of twee zinnen is genoeg. Juist het zelf onder woorden brengen helpt je onthouden.');
        $('#z-uit').focus(); return;
      }
      $('#z-uit').readOnly = true; $('#z-uitvgl').disabled = true;
      $('#z-uitcheck').innerHTML = '<fieldset class="ol-card" style="padding:12px"><legend class="ol-label">Welke kernpunten stonden in jouw uitleg? Wees eerlijk.</legend>' +
        '<div class="z-opts">' + r.q.kern.map(function (k, j) { return '<label class="ol-check"><input type="checkbox" data-kern="' + j + '"> <span>' + esc(k) + '</span></label>'; }).join('') + '</div>' +
        '<details><summary>Bekijk een voorbeeldantwoord</summary><p class="ol-text">' + esc(r.q.model) + '</p></details></fieldset>' +
        '<div class="ol-row"><button type="button" class="ol-btn" id="z-uitvolg">' + (i < rij.length - 1 ? 'Volgende vraag' : 'Klaar') + '</button></div>';
      $('#z-uitcheck input').focus();
      $('#z-uitvolg').addEventListener('click', function () {
        scores.push({ l: r.l, deel: $$('#z-uitcheck input:checked').length / r.q.kern.length });
        if (i < rij.length - 1) { i++; toon(); focusKop(); } else klaar();
      });
    }
    function klaar() {
      var perLd = {}, zwak = 0;
      scores.forEach(function (s) { (perLd[s.l.key] = perLd[s.l.key] || []).push(s.deel); });
      Object.keys(perLd).forEach(function (k) {
        var g = perLd[k].reduce(function (a, b) { return a + b; }, 0) / perLd[k].length;
        var o = g >= 0.8 ? 'goed' : g >= 0.4 ? 'half' : 'niet';
        if (o !== 'goed') zwak++;
        zetStatus(k, o, 'zelf uitleggen');
      });
      w.innerHTML = '<h3 class="ol-h2">Zelf uitleggen</h3>' +
        feedback(zwak ? 'hint' : 'goed', zwak ? 'Je weet al veel, maar nog niet alles.' : 'Goed gedaan.',
          (zwak ? 'Lees de uitleg in het lab nog eens. Probeer het over een paar dagen opnieuw. ' : 'Je kon de kernpunten zelf uitleggen. ') +
          'Maak daarna een oefentoets: kun je het ook toepassen?') +
        '<p class="ol-muted" style="margin:8px 0 0">Dit is een proef. Werkt deze manier voor jou? Vertel het je docent.</p>' +
        '<div class="ol-row"><button type="button" class="ol-btn" id="z-uitnaartoets">Naar de oefentoets</button><button type="button" class="ol-btn-ghost" id="z-uitnogmaals">Nog een keer</button></div>';
      $('#z-uitnogmaals').addEventListener('click', function () { uitleggen(w, lds); focusKop(); });
      $('#z-uitnaartoets').addEventListener('click', function () { kiesStrategie('toets', lds); });
      focusKop();
    }
    toon();
  }

  /* ---------- FLASHCARDS (Leitner: bak 0 t/m 5) ---------- */
  var WACHT = [0, 1, 2, 4, 7, 14];   // dagen tot een kaart terugkomt
  function flashcards(w, lds) {
    stopKlok();
    var alle = []; lds.forEach(function (l) { alle = alle.concat(l.kaarten); });
    var nu = dagNr(vandaag());
    var aanDeBeurt = alle.filter(function (k) { var s = STAAT.kaarten[k.id]; return !s || s.op <= nu; });
    var richting = STAAT.richting || 'voor';
    w.innerHTML = '<h3 class="ol-h2">Flashcards</h3>' +
      '<p class="ol-text" style="margin:0">Bedenk eerst zelf het antwoord. Zeg het hardop of schrijf het op. Draai dan de kaart om.</p>' +
      '<div class="ol-row" role="group" aria-label="Wat zie je eerst?"><span class="ol-label">Eerst zien</span><div class="ol-seg" id="z-richting">' +
      '<button type="button" data-r="voor" aria-pressed="' + (richting === 'voor') + '">Begrip</button><button type="button" data-r="achter" aria-pressed="' + (richting === 'achter') + '">Uitleg</button></div></div>' +
      '<div id="z-kaartvak"></div>';
    $$('#z-richting button').forEach(function (b) { b.addEventListener('click', function () { STAAT.richting = b.dataset.r; opslaan(); flashcards(w, lds); }); });
    var vak = $('#z-kaartvak');
    if (!aanDeBeurt.length) {
      var eerst = alle.map(function (k) { return STAAT.kaarten[k.id] ? STAAT.kaarten[k.id].op : nu; }).sort(function (a, b) { return a - b; })[0];
      var dagen = eerst - nu;
      vak.innerHTML = feedback('goed', 'Je bent klaar voor vandaag.', 'Alle kaartjes van deze leerdoelen komen pas over ' + dagen + ' dag' + (dagen === 1 ? '' : 'en') + ' terug. Juist die pauze helpt je onthouden.') +
        '<div class="ol-row" style="margin-top:8px"><button type="button" class="ol-btn-ghost" id="z-toch">Toch alles oefenen</button></div>';
      $('#z-toch').addEventListener('click', function () { sessie(vak, schud(alle), lds, richting); });
      return;
    }
    sessie(vak, schud(aanDeBeurt).slice(0, 20), lds, richting);
  }
  function sessie(vak, rij, lds, richting) {
    var goed = 0, half = 0, niet = 0, totaal = rij.length, terug = {};
    function volgende() {
      if (!rij.length) {
        vak.innerHTML = feedback('goed', 'Sessie klaar.', 'Wist ik: ' + goed + ' · Half: ' + half + ' · Wist ik niet: ' + niet + '. De kaartjes die je niet wist, komen morgen terug. Volgende stap: doe morgen weer een korte sessie, of maak nu een oefentoets.') +
          '<div class="ol-row" style="margin-top:8px"><button type="button" class="ol-btn-ghost" id="z-naartoets">Naar de oefentoets</button></div>';
        $('#z-naartoets').addEventListener('click', function () { kiesStrategie('toets', lds); });
        var gem = (goed + half * 0.5) / Math.max(1, goed + half + niet);
        lds.forEach(function (l) { if (l.kaarten.length) zetStatus(l.key, gem >= 0.8 ? 'goed' : gem >= 0.5 ? 'half' : 'niet', 'flashcards'); });
        return;
      }
      var k = rij[0];
      var voor = richting === 'voor' ? k.voor : k.achter, achter = richting === 'voor' ? k.achter : k.voor;
      vak.innerHTML = '<p class="z-progress">Kaart ' + (totaal - rij.length + 1) + ' van ' + totaal + '</p>' +
        '<div class="z-card">' + (k.vraag ? '<span class="z-side">' + esc(k.vraag) + '</span>' : '') + '<div class="z-front">' + voor + '</div><div class="z-backside" id="z-achter" hidden>' + achter + '</div></div>' +
        '<div class="ol-row" id="z-kaartknoppen"><button type="button" class="ol-btn" id="z-draai">Draai om</button></div>';
      $('#z-draai').focus();
      $('#z-draai').addEventListener('click', function () {
        $('#z-achter').hidden = false;
        $('#z-kaartknoppen').innerHTML = '<span class="ol-label">Wist je het?</span><button type="button" class="ol-btn-ghost" data-o="goed">✓ Wist ik</button><button type="button" class="ol-btn-ghost" data-o="half">~ Half</button><button type="button" class="ol-btn-ghost" data-o="niet">✗ Wist ik niet</button>';
        $('#z-kaartknoppen button').focus();
        $$('#z-kaartknoppen button').forEach(function (b) { b.addEventListener('click', function () { beoordeel(b.dataset.o); }); });
      });
    }
    function beoordeel(o) {
      var k = rij.shift(), s = STAAT.kaarten[k.id] || { bak: 0, op: 0 };
      var nu = dagNr(vandaag());
      if (o === 'goed') { s.bak = Math.min(5, s.bak + 1); if (!terug[k.id]) goed++; }
      else if (o === 'half') { if (!terug[k.id]) half++; }
      else { s.bak = 0; if (!terug[k.id]) niet++; if (!terug[k.id]) { terug[k.id] = 1; rij.push(k); } }   // één keer opnieuw aan het eind
      s.op = nu + (o === 'niet' ? 1 : WACHT[s.bak] || 1);
      if (o === 'half') s.op = nu + 1;
      STAAT.kaarten[k.id] = s; opslaan();
      volgende();
    }
    volgende();
  }

  /* ---------- OEFENTOETS met zekerheid ---------- */
  function toets(w, lds) {
    stopKlok();
    var gen = lds.filter(function (l) { return l.generatief; });
    var gewoon = lds.filter(function (l) { return !l.generatief && l.vragen.length; });
    var html = '<h3 class="ol-h2">Oefentoets</h3>';
    if (gen.length) {
      var banken = gen.map(function (l) { return l.bank; }).filter(function (b, i, a) { return a.indexOf(b) === i; });
      html += feedback('info', 'De oefentoets voor ' + (gewoon.length ? 'een deel van ' : '') + 'deze leerdoelen staat bij Oefentoetsen.',
        'Daar krijg je steeds nieuwe opgaven. ' + banken.map(function (b) { return '<a href="../toetslab/toetslab.html?toets=' + encodeURIComponent(b) + '" data-venster="Oefentoets" data-taak="Maak de toets. Geef bij elke vraag eerlijk antwoord.">Open de oefentoets</a>'; }).join(' · '));
    }
    if (!gewoon.length) { w.innerHTML = html; return; }
    var rij = [];
    var per = Math.max(2, Math.ceil(8 / gewoon.length));
    gewoon.forEach(function (l) { rij = rij.concat(schud(l.vragen).slice(0, per).map(function (q) { return { q: q, ld: l }; })); });
    rij = schud(rij).slice(0, 8);
    html += '<p class="ol-text" style="margin:0">Maak de vragen zonder te spieken. Geef voor het nakijken aan hoe zeker je bent.</p><div id="z-toets"></div>';
    w.innerHTML = html;
    var vak = $('#z-toets'), i = 0, uitslag = [];
    function toon() {
      if (i >= rij.length) return einde();
      var it = rij[i], q = it.q;
      vak.innerHTML = '<p class="z-progress">Vraag ' + (i + 1) + ' van ' + rij.length + '</p><div class="ol-card" style="padding:14px">' +
        (q.ctx ? '<div class="z-q">' + q.ctx + '</div>' : '') +
        (q.fig ? '<div>' + (/^svg:/.test(q.fig) ? q.fig.slice(4) : '<img alt="" src="' + esc(q.fig.slice(4)) + '">') + '</div>' : '') +
        '<div class="z-q" id="z-qtekst"><p>' + q.q + '</p></div><div id="z-invoer">' + invoer(q) + '</div>' +
        '<div class="ol-row" role="group" aria-labelledby="z-zklbl"><span class="ol-label" id="z-zklbl">Hoe zeker ben je?</span><div class="ol-seg" id="z-zeker">' +
        '<button type="button" data-z="zeker" aria-pressed="false">Zeker</button><button type="button" data-z="twijfel" aria-pressed="false">Ik twijfel</button><button type="button" data-z="gok" aria-pressed="false">Gok</button></div></div>' +
        '<div class="ol-row"><button type="button" class="ol-btn" id="z-check">Controleer</button></div><div id="z-qfb"></div></div>';
      $$('#z-zeker button').forEach(function (b) { b.addEventListener('click', function () { $$('#z-zeker button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); }); });
      $('#z-check').addEventListener('click', controleer);
      $$('#z-invoer [data-teken]').forEach(function (b) {
        b.addEventListener('click', function () {
          var inp = $('#z-woord'), a = inp.selectionStart == null ? inp.value.length : inp.selectionStart, e = inp.selectionEnd == null ? a : inp.selectionEnd;
          inp.value = inp.value.slice(0, a) + b.dataset.teken + inp.value.slice(e); inp.focus(); inp.setSelectionRange(a + b.dataset.teken.length, a + b.dataset.teken.length);
        });
      });
      var eerste = $('#z-invoer input, #z-invoer select'); if (eerste) eerste.focus();
    }
    function controleer() {
      var it = rij[i], q = it.q;
      var z = $('#z-zeker button[aria-pressed="true"]');
      if (!z) { $('#z-qfb').innerHTML = feedback('hint', 'Kies eerst hoe zeker je bent.', 'Dat hoort bij deze oefening: zo zie je straks of je inschatting klopt.'); $('#z-zeker button').focus(); return; }
      var r = nakijken(q);
      if (r.leeg) { $('#z-qfb').innerHTML = feedback('hint', 'Je hebt nog niets ingevuld.', 'Vul eerst een antwoord in. Weet je het niet? Gok dan en kies "Gok".'); return; }
      $$('#z-invoer input, #z-invoer select, #z-invoer button, #z-zeker button').forEach(function (x) { x.disabled = true; });
      uitslag.push({ ld: it.ld.key, goed: r.goed, zeker: z.dataset.z });
      var soort = r.goed ? 'goed' : r.deels ? 'hint' : 'fout';
      var oordeel = r.goed ? 'Goed.' : r.deels ? 'Deels goed.' : 'Niet goed.';
      var tekst = (r.melding ? esc(r.melding) + ' ' : '') + (!r.goed ? 'Het goede antwoord: ' + r.antwoord + (/[.!?]$/.test(kaal(r.antwoord)) ? ' ' : '. ') : '') + (q.uitleg ? q.uitleg : '');
      $('#z-check').outerHTML = '<button type="button" class="ol-btn" id="z-verder">' + (i + 1 < rij.length ? 'Volgende vraag' : 'Bekijk de uitslag') + '</button>';
      $('#z-qfb').innerHTML = feedback(soort, oordeel, tekst);
      $('#z-verder').addEventListener('click', function () { i++; toon(); });
      $('#z-verder').focus();
    }
    function einde() {
      var goed = uitslag.filter(function (u) { return u.goed; }).length;
      var rijen = ['zeker', 'twijfel', 'gok'].map(function (z) {
        var u = uitslag.filter(function (x) { return x.zeker === z; });
        return { z: z, n: u.length, g: u.filter(function (x) { return x.goed; }).length };
      });
      var blind = rijen[0].n - rijen[0].g;
      var naam = { zeker: 'Zeker', twijfel: 'Ik twijfel', gok: 'Gok' };
      vak.innerHTML = feedback(goed / uitslag.length >= 0.8 ? 'goed' : 'hint', goed + ' van de ' + uitslag.length + ' vragen goed.',
        blind ? 'Je was ' + blind + ' keer zeker, maar het antwoord was fout. Daar zit een blinde vlek: je denkt dat je het kunt, maar dat is nog niet zo. Oefen die leerdoelen eerst.' :
          rijen[0].n ? 'Als je zeker was, had je het ook goed. Je inschatting klopt.' : 'Je was bij geen enkele vraag zeker. Oefen nog wat meer, dan groeit je zekerheid.') +
        '<table class="z-kal" style="margin-top:10px"><caption class="ol-label" style="text-align:left">Hoe zeker was je, en klopte het?</caption><thead><tr><th scope="col">Hoe zeker</th><th scope="col">Vragen</th><th scope="col">Goed</th></tr></thead><tbody>' +
        rijen.map(function (r) { return '<tr><th scope="row">' + naam[r.z] + '</th><td>' + r.n + '</td><td>' + r.g + '</td></tr>'; }).join('') + '</tbody></table>' +
        '<div class="ol-row" style="margin-top:10px"><button type="button" class="ol-btn-ghost" id="z-opnieuw">Opnieuw, met andere vragen</button></div>';
      $('#z-opnieuw').addEventListener('click', function () { toets(w, lds); });
      gewoon.forEach(function (l) {
        var u = uitslag.filter(function (x) { return x.ld === l.key; });
        if (!u.length) return;
        var p = u.filter(function (x) { return x.goed; }).length / u.length;
        zetStatus(l.key, p >= 0.8 ? 'goed' : p >= 0.5 ? 'half' : 'niet', 'oefentoets');
      });
    }
    toon();
  }
  function invoer(q) {
    var naam = 'z-a';
    if (q.type === 'mc') {
      q._opts = q.vast ? q.opts.map(function (o, k) { return k; }) : schud(q.opts.map(function (o, k) { return k; }));
      return '<div class="z-opts" role="radiogroup" aria-labelledby="z-qtekst">' + q._opts.map(function (k) { return '<label class="ol-check"><input type="radio" name="' + naam + '" value="' + k + '"> <span>' + q.opts[k] + '</span></label>'; }).join('') + '</div>';
    }
    if (q.type === 'mm') {
      q._opts = schud(q.opts.map(function (o, k) { return k; }));
      return '<p class="ol-muted" style="margin:0 0 6px">Meer antwoorden kunnen goed zijn.</p><div class="z-opts" role="group" aria-labelledby="z-qtekst">' + q._opts.map(function (k) { return '<label class="ol-check"><input type="checkbox" value="' + k + '"> <span>' + q.opts[k] + '</span></label>'; }).join('') + '</div>';
    }
    if (q.type === 'jo') {
      return q.rij.map(function (r, k) {
        return '<div class="z-jo" role="radiogroup" aria-label="' + esc(kaal(r[0])) + '"><span>' + r[0] + '</span><label class="ol-check"><input type="radio" name="jo' + k + '" value="1"> Juist</label><label class="ol-check"><input type="radio" name="jo' + k + '" value="0"> Onjuist</label></div>';
      }).join('');
    }
    if (q.type === 'woord') return '<label class="ol-sr" for="z-woord">Jouw antwoord</label><input class="ol-input" id="z-woord" autocomplete="off" spellcheck="false" style="width:100%;max-width:22em"' + (q.taal ? ' lang="' + esc(q.taal) + '"' : '') + '>' +
      (q.tekens && q.tekens.length ? '<div class="ol-row" role="group" aria-label="Letters met accent invoegen" style="margin-top:6px">' + q.tekens.map(function (t) { return '<button type="button" class="ol-btn-ghost" data-teken="' + esc(t) + '">' + esc(t) + '</button>'; }).join('') + '</div>' : '');
    if (q.type === 'getal') return '<div class="ol-row"><label class="ol-sr" for="z-getal">Jouw antwoord</label><input class="ol-input" id="z-getal" inputmode="decimal" autocomplete="off" style="width:8em">' + (q.eenheid ? '<span>' + esc(q.eenheid) + '</span>' : '') + '</div>';
    if (q.type === 'koppel') {
      var rechts = schud(q.paren.map(function (p) { return p[1]; }).concat(q.extra || []).filter(function (r, i, a) { return a.indexOf(r) === i; }));
      return q.paren.map(function (p, k) {
        return '<div class="z-pair"><label for="z-k' + k + '">' + p[0] + '</label><select class="z-sel" id="z-k' + k + '" data-k="' + k + '"><option value="">kies …</option>' + rechts.map(function (r) { return '<option>' + esc(kaal(r)) + '</option>'; }).join('') + '</select></div>';
      }).join('');
    }
    return '';
  }
  function nakijken(q) {
    if (q.type === 'mc') {
      var c = $('#z-invoer input:checked'); if (!c) return { leeg: true };
      return { goed: +c.value === q.a, antwoord: q.opts[q.a] };
    }
    if (q.type === 'mm') {
      var aan = $$('#z-invoer input:checked').map(function (x) { return +x.value; }); if (!aan.length) return { leeg: true };
      var ok = aan.length === q.a.length && aan.every(function (x) { return q.a.indexOf(x) >= 0; });
      var raak = aan.filter(function (x) { return q.a.indexOf(x) >= 0; }).length;
      return { goed: ok, deels: !ok && raak > 0, antwoord: q.a.map(function (k) { return q.opts[k]; }).join('; ') };
    }
    if (q.type === 'jo') {
      var n = 0, leeg = false;
      q.rij.forEach(function (r, k) { var c = $('#z-invoer input[name="jo' + k + '"]:checked'); if (!c) leeg = true; else if ((c.value === '1') === r[1]) n++; });
      if (leeg) return { leeg: true };
      return { goed: n === q.rij.length, deels: n > 0 && n < q.rij.length, antwoord: q.rij.map(function (r) { return kaal(r[0]) + ': ' + (r[1] ? 'juist' : 'onjuist'); }).join('; ') };
    }
    if (q.type === 'woord') {
      var v = $('#z-woord').value; if (!v.trim()) return { leeg: true };
      var goed = q.exact === 'taal' ? q.a.some(function (a) { return taalKey(a, q.hoofdletters) === taalKey(v, q.hoofdletters); })
        : q.exact ? q.a.some(function (a) { return exactKey(a, q.exact) === exactKey(v, q.exact); })
        : q.a.some(function (a) { var x = norm(v), y = norm(a); return x === y || (y.length >= 6 && lev(x, y) <= 1) || (y.length >= 10 && lev(x, y) <= 2); });
      return { goed: goed, antwoord: q.a[0] };
    }
    if (q.type === 'getal') {
      var t = $('#z-getal').value; if (!t.trim()) return { leeg: true };
      var x = getal(t), tol = q.tol != null ? q.tol : Math.abs(q.a) * (q.rel || 0.02) + 1e-9;
      var ok2 = isFinite(x) && Math.abs(x - q.a) <= tol, melding = '';
      if (!isFinite(x)) melding = 'Dat is geen getal.';
      else if (!ok2 && q.fouten) q.fouten.some(function (f) { if (Math.abs(x - f[0]) <= Math.max(tol, Math.abs(f[0]) * 0.02)) { melding = f[1]; return true; } return false; });
      return { goed: ok2, melding: melding, antwoord: String(q.a).replace('.', ',') + (q.eenheid ? ' ' + q.eenheid : '') };
    }
    if (q.type === 'koppel') {
      var sel = $$('#z-invoer select'); if (sel.every(function (s) { return !s.value; })) return { leeg: true };
      var m = sel.filter(function (s) { return s.value === kaal(q.paren[+s.dataset.k][1]); }).length;
      return { goed: m === sel.length, deels: m > 0 && m < sel.length, antwoord: q.paren.map(function (p) { return p[0] + ' – ' + p[1]; }).join('; ') };
    }
    return { leeg: true };
  }

  /* ---------- BEGELEID INOEFENEN ---------- */
  function inoefenen(w, l) {
    stopKlok();
    var stap = (STAAT.inoefen && STAAT.inoefen[l.key]) || 0;
    var stappen = [
      { t: 'Bekijk het voorbeeld', d: 'Open de uitleg in het lab. Lees het voorbeeld. Volg elke stap en vraag je af waarom die stap er staat.', link: l.uitleg, linktekst: 'Open de uitleg' },
      { t: 'Oefen met hulp', d: 'Maak drie opgaven in het lab. Zit je vast? Gebruik de hint of het stappenplan. Dat mag nu.', link: l.oefen, linktekst: 'Open het oefenen' },
      { t: 'Oefen zonder hulp', d: 'Maak opgaven zonder hint en zonder stappenplan. Ga door tot je er drie achter elkaar goed hebt. Fout? Kijk wat er mis ging en begin opnieuw met tellen.', link: l.oefen, linktekst: 'Open het oefenen' },
      { t: 'Kijk terug', d: 'Hoe ging het zonder hulp?' }
    ];
    var html = '<h3 class="ol-h2">Begeleid inoefenen</h3><p class="ol-text" style="margin:0"><b>' + esc(l.t) + '</b></p><ol class="ol-steps">' +
      stappen.map(function (s, k) { return '<li' + (k === stap ? ' aria-current="step"' : '') + '><b>' + s.t + '</b>' + (k < stap ? ' ✓ <span class="ol-sr">klaar</span>' : '') + '</li>'; }).join('') + '</ol>';
    var s = stappen[stap];
    html += '<div class="ol-card" style="padding:14px"><p class="ol-label" style="margin:0">Stap ' + (stap + 1) + ': ' + s.t + '</p><p style="margin:0">' + s.d + '</p>';
    if (s.link) html += '<p style="margin:0"><a href="' + esc(s.link) + '" data-venster="Stap ' + (stap + 1) + ': ' + s.t + '" data-taak="' + esc(s.d) + '" data-klaar="Klaar, naar stap ' + (stap + 2) + '">' + s.linktekst + '</a></p><div class="ol-row"><button type="button" class="ol-btn" id="z-stapklaar">Klaar, volgende stap</button>' + (stap ? '<button type="button" class="ol-btn-ghost" id="z-stapterug">Vorige stap</button>' : '') + '</div>';
    else html += '<div class="ol-seg" role="group" aria-label="Hoe ging het?"><button type="button" data-o="goed" aria-pressed="false">Drie keer goed, zonder hulp</button><button type="button" data-o="half" aria-pressed="false">Het lukte soms</button><button type="button" data-o="niet" aria-pressed="false">Het lukte nog niet</button></div><div id="z-oeffb"></div>';
    html += '</div>';
    w.innerHTML = html;
    function zet(n) { STAAT.inoefen = STAAT.inoefen || {}; STAAT.inoefen[l.key] = n; opslaan(); inoefenen(w, l); var b = $('#z-stapklaar') || $('#z-work .ol-seg button'); if (b) b.focus(); }
    if ($('#z-stapklaar')) $('#z-stapklaar').addEventListener('click', function () { zet(stap + 1); });
    var vl = $('#z-work a[data-venster]'); if (vl) vl._klaar = function () { zet(stap + 1); };
    if ($('#z-stapterug')) $('#z-stapterug').addEventListener('click', function () { zet(stap - 1); });
    $$('#z-work .ol-seg button').forEach(function (b) {
      b.addEventListener('click', function () {
        var o = b.dataset.o;
        zetStatus(l.key, o, 'inoefenen');
        STAAT.inoefen[l.key] = 0; opslaan();
        var tekst = o === 'goed' ? 'Volgende stap: test jezelf over een paar dagen met de oefentoets. Zo zie je of het blijft hangen.'
          : o === 'half' ? 'Volgende stap: oefen morgen nog een keer zonder hulp. Begin met het voorbeeld als je vastloopt.'
            : 'Volgende stap: begin opnieuw bij het voorbeeld. Vraag je docent om hulp als het weer niet lukt.';
        $('#z-oeffb').innerHTML = feedback(o === 'goed' ? 'goed' : 'hint', o === 'goed' ? 'Sterk.' : 'Goed dat je eerlijk bent.', tekst) +
          '<div class="ol-row" style="margin-top:8px"><button type="button" class="ol-btn-ghost" id="z-oefopnieuw">Opnieuw beginnen</button></div>';
        $$('#z-work .ol-seg button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
        $('#z-oefopnieuw').addEventListener('click', function () { zet(0); });
      });
    });
  }

  /* ---------- PLANNING ---------- */
  var KORTDAG = ['zo', 'ma', 'di', 'wo', 'do', 'vr', 'za'];
  function planningKlaarzetten() {
    var p = STAAT.plan || {};
    var dagen = p.dagen || [1, 2, 3, 4, 5];
    $('#z-days').innerHTML = [1, 2, 3, 4, 5, 6, 0].map(function (d) { return '<button type="button" data-d="' + d + '" aria-pressed="' + (dagen.indexOf(d) >= 0) + '"><span aria-hidden="true">' + KORTDAG[d] + '</span><span class="ol-sr">' + DAGEN[d] + '</span></button>'; }).join('');
    $$('#z-days button').forEach(function (b) { b.addEventListener('click', function () { b.setAttribute('aria-pressed', b.getAttribute('aria-pressed') !== 'true'); }); });
    $$('#z-min button').forEach(function (b) {
      if (p.min) b.setAttribute('aria-pressed', +b.dataset.v === p.min);
      b.addEventListener('click', function () { $$('#z-min button').forEach(function (x) { x.setAttribute('aria-pressed', x === b); }); });
    });
    var morgen = vandaag(); morgen.setDate(morgen.getDate() + 1);
    $('#z-date').min = isoDatum(morgen);
    if (p.datum) $('#z-date').value = p.datum;
    if (p.tijd) $('#z-time').value = p.tijd;
    $('#z-make').addEventListener('click', maakPlan);
    if (p.sessies) tekenPlan();
  }
  function maakPlan() {
    var waarde = $('#z-date').value;
    var dagen = $$('#z-days button[aria-pressed="true"]').map(function (b) { return +b.dataset.d; });
    var min = +($('#z-min button[aria-pressed="true"]') || { dataset: { v: 20 } }).dataset.v;
    var fb = $('#z-planfb');
    if (!waarde) { fb.innerHTML = feedback('hint', 'Vul eerst de datum van je toets in.', ''); $('#z-date').focus(); return; }
    if (!dagen.length) { fb.innerHTML = feedback('hint', 'Kies minstens één dag waarop je kunt leren.', ''); return; }
    var p = waarde.split('-'), toetsdag = new Date(+p[0], +p[1] - 1, +p[2]);
    var vrij = [], d = vandaag();
    while (d < toetsdag) { if (dagen.indexOf(d.getDay()) >= 0) vrij.push(new Date(d)); d.setDate(d.getDate() + 1); }
    if (!vrij.length) { fb.innerHTML = feedback('fout', 'Er zijn geen leerdagen meer voor je toets.', 'Kies meer dagen, of een latere datum.'); return; }
    // hoogstens 8 sessies, gelijk verdeeld; de laatste valt zo dicht mogelijk voor de toets
    var max = Math.min(8, vrij.length), gekozenDagen = [];
    for (var k = 0; k < max; k++) gekozenDagen.push(vrij[Math.round((vrij.length - 1) - (max - 1 - k) * (vrij.length - 1) / Math.max(1, max - 1))]);
    gekozenDagen = gekozenDagen.filter(function (x, i, a) { return !i || x.getTime() !== a[i - 1].getTime(); });
    var sessies = verdeel(gekozenDagen.length).map(function (s, i) { s.datum = isoDatum(gekozenDagen[i]); s.klaar = false; return s; });
    STAAT.plan = { datum: waarde, tijd: $('#z-time').value || '16:00', min: min, dagen: dagen, sessies: sessies };
    opslaan();
    fb.innerHTML = gekozenDagen.length < 3 ? feedback('hint', 'Je hebt weinig tijd.', 'Dit is een planning met ' + gekozenDagen.length + ' sessie(s). Begin volgende keer eerder: vier korte sessies werken beter dan één lange.') : '';
    tekenPlan();
  }
  function verdeel(n) {
    var begrip = LD.filter(function (l) { return !l.vaardigheid; });
    var vaard = LD.filter(function (l) { return l.vaardigheid; });
    var alle = LD.map(function (l) { return l.key; });
    var uit = [];
    if (n === 1) return [{ s: 'toets', ld: alle, titel: 'Braindump en oefentoets', wat: ['Braindump over alle leerdoelen (5 minuten).', 'Oefentoets over alle leerdoelen.'] }];
    uit.push({ s: 'braindump', ld: alle, titel: 'Braindump: wat weet je al?', wat: ['Schrijf op wat je al weet over alle leerdoelen.', 'Vergelijk. Wat je mist, komt bij de flashcards.'] });
    var midden = Math.max(0, n - 2);
    var reeks = [];
    begrip.forEach(function (l) { reeks.push({ s: l.kaarten.length ? 'flashcards' : 'toets', l: l }); });
    vaard.forEach(function (l) { reeks.push({ s: 'inoefenen', l: l }); });
    if (midden) {
      var groepen = [];
      for (var i = 0; i < midden; i++) groepen.push([]);
      reeks.forEach(function (r, i) { groepen[i % midden].push(r); });
      // meer sessies dan leerdoelen: de rest wordt herhalen met een oefentoets
      groepen.forEach(function (g, i) {
        if (!g.length) { uit.push({ s: 'toets', ld: alle, titel: 'Herhalen met een oefentoets', wat: ['Korte oefentoets. Let op: hoe zeker ben je?', 'Daarna flashcards die vandaag aan de beurt zijn.'] }); return; }
        var fc = g.filter(function (r) { return r.s === 'flashcards'; }), io = g.filter(function (r) { return r.s === 'inoefenen'; }), ot = g.filter(function (r) { return r.s === 'toets'; });
        var wat = [];
        if (i > 0 && LD.some(function (l) { return l.kaarten.length; })) wat.push('Begin met de kaartjes die vandaag aan de beurt zijn (5 minuten).');
        if (fc.length) wat.push('Flashcards: ' + fc.map(function (r) { return kortDoel(r.l); }).join('; ') + '.');
        if (ot.length) wat.push('Oefentoets: ' + ot.map(function (r) { return kortDoel(r.l); }).join('; ') + '.');
        if (io.length) wat.push('Begeleid inoefenen: ' + io.map(function (r) { return kortDoel(r.l); }).join('; ') + '.');
        var eerst = fc.length ? fc : ot.length ? ot : io;           // waar "Start deze sessie" mee begint
        var namen = [fc.length && 'Flashcards', ot.length && 'oefentoets', io.length && 'inoefenen'].filter(Boolean).join(' en ');
        uit.push({ s: eerst[0].s, ld: eerst.map(function (r) { return r.l.key; }), titel: namen.charAt(0).toUpperCase() + namen.slice(1), wat: wat });
      });
    } else {
      uit[0].wat.push('Daarna: flashcards met wat je miste.');
    }
    uit.push({ s: 'toets', ld: alle, titel: 'Oefentoets over alles', wat: ['Oefentoets over alle leerdoelen. Kies steeds hoe zeker je bent.', 'Was je zeker maar fout? Herhaal dat leerdoel nog één keer met flashcards of inoefenen.'] });
    return uit;
  }
  function kortDoel(l) { var t = l.t.replace(/^Je kunt /, '').replace(/\.$/, ''); return t.length > 70 ? t.slice(0, 67) + '…' : t; }
  function tekenPlan() {
    var p = STAAT.plan, out = $('#z-planout');
    if (!p || !p.sessies) { out.innerHTML = ''; return; }
    var d = p.datum.split('-'), toetsdag = new Date(+d[0], +d[1] - 1, +d[2]);
    out.innerHTML = '<h3 class="ol-h2" style="margin-top:8px">Jouw planning · toets op ' + mooiDatum(toetsdag) + '</h3>' +
      '<p class="ol-muted" style="margin:0">' + p.sessies.length + ' sessies van ' + p.min + ' minuten, om ' + esc(p.tijd) + '.</p>' +
      '<ol class="z-plan">' + p.sessies.map(function (s, i) {
        var dd = s.datum.split('-'), dag = new Date(+dd[0], +dd[1] - 1, +dd[2]);
        return '<li class="' + (s.klaar ? 'is-klaar' : '') + '"><span class="z-date">' + mooiDatum(dag) + ' – ' + esc(s.titel) + '</span><ul>' + s.wat.map(function (x) { return '<li>' + esc(x.replace(/…\./g, '…')) + '</li>'; }).join('') + '</ul>' +
          '<div class="ol-row z-noprint"><button type="button" class="ol-btn-ghost" data-start="' + i + '">Start deze sessie</button>' +
          '<label class="ol-check"><input type="checkbox" data-klaar="' + i + '"' + (s.klaar ? ' checked' : '') + '> Gedaan</label></div></li>';
      }).join('') + '</ol>' +
      '<div class="ol-row z-noprint"><button type="button" class="ol-btn-ghost" id="z-print">Print de planning</button><button type="button" class="ol-btn-ghost" id="z-ics">Zet in je agenda (bestand)</button></div>' +
      '<p class="ol-muted z-noprint" style="margin:0;font-size:.92rem">De planning staat alleen op dit apparaat. Print hem of zet hem in je agenda, dan ben je hem niet kwijt.</p>';
    $$('[data-klaar]', out).forEach(function (c) { c.addEventListener('change', function () { p.sessies[+c.dataset.klaar].klaar = c.checked; opslaan(); c.closest('li').classList.toggle('is-klaar', c.checked); }); });
    $$('[data-start]', out).forEach(function (b) {
      b.addEventListener('click', function () {
        var s = p.sessies[+b.dataset.start];
        STAAT.gekozen = s.ld.slice(); opslaan(); tekenLeerdoelen();
        var lds = s.ld.map(function (k) { return LDKEY[k]; }).filter(Boolean);
        toonTab('oefenen');
        var strat = s.s;
        if (strat === 'inoefenen' && lds.length > 1) strat = 'flashcards';
        if (beschikbaar(strat, lds)) strat = lds.length === 1 && !lds[0].kaarten.length ? 'inoefenen' : 'toets';
        if (strat === 'inoefenen' && lds.length > 1) { STAAT.gekozen = [lds[0].key]; tekenLeerdoelen(); lds = [lds[0]]; }
        kiesStrategie(strat, lds);
      });
    });
    $('#z-print').addEventListener('click', function () { window.print(); });
    $('#z-ics').addEventListener('click', agenda);
  }
  function agenda() {
    var p = STAAT.plan, t = (p.tijd || '16:00').split(':');
    function stamp(datum, extraMin) {
      var d = datum.split('-'), x = new Date(+d[0], +d[1] - 1, +d[2], +t[0], +t[1] + extraMin);
      function z(n) { return (n < 10 ? '0' : '') + n; }
      return x.getFullYear() + z(x.getMonth() + 1) + z(x.getDate()) + 'T' + z(x.getHours()) + z(x.getMinutes()) + '00';
    }
    function tekst(s) { return String(s).replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n'); }
    var nu = new Date().toISOString().replace(/[-:]/g, '').replace(/\.\d+/, '');
    var r = ['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Oefenlab//Zo leer je dit//NL', 'CALSCALE:GREGORIAN'];
    p.sessies.forEach(function (s, i) {
      r.push('BEGIN:VEVENT', 'UID:leren-' + LAB.id + '-' + s.datum + '-' + i + '@oefenlab', 'DTSTAMP:' + nu,
        'DTSTART:' + stamp(s.datum, 0), 'DTEND:' + stamp(s.datum, p.min),
        'SUMMARY:' + tekst('Leren ' + LAB.titel + ': ' + s.titel), 'DESCRIPTION:' + tekst(s.wat.join('\n')), 'END:VEVENT');
    });
    r.push('END:VCALENDAR');
    var blob = new Blob([r.join('\r\n') + '\r\n'], { type: 'text/calendar' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = 'planning-' + LAB.id + '.ics';
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
  }

  /* ---------- LABVENSTER: lab of Toetslab openen over de leerpagina ---------- */
  var venster = $('#z-venster'), vframe = $('#z-vframe'), vterugFocus = null, vklaarFn = null;
  function openVenster(a) {
    var url = a.getAttribute('href');
    vterugFocus = a; vklaarFn = a._klaar || null;
    $('#z-vtitel').textContent = (LAB ? LAB.titel + ' · ' : '') + (a.dataset.venster || 'Lab');
    $('#z-vtaak').textContent = a.dataset.taak || '';
    $('#z-vklaar').textContent = vklaarFn ? '✓ ' + (a.dataset.klaar || 'Klaar') : 'Terug naar je leersessie';
    $('#z-vterug').hidden = !vklaarFn;
    $('#z-vnieuw').href = url;
    vframe.title = $('#z-vtitel').textContent;
    vframe.src = url;
    venster.hidden = false;
    document.body.classList.add('z-open');
    $('#app').inert = true; $('#app').setAttribute('aria-hidden', 'true');
    $('#z-vklaar').focus();
  }
  function sluitVenster(klaar) {
    if (venster.hidden) return;
    venster.hidden = true;
    vframe.src = 'about:blank';
    document.body.classList.remove('z-open');
    $('#app').inert = false; $('#app').removeAttribute('aria-hidden');
    var fn = vklaarFn; vklaarFn = null;
    if (klaar && fn) fn();                                   // zet zelf de focus op de volgende stap
    else if (vterugFocus && document.contains(vterugFocus)) vterugFocus.focus();
  }
  $('#z-vklaar').addEventListener('click', function () { sluitVenster(true); });
  $('#z-vterug').addEventListener('click', function () { sluitVenster(false); });
  $('#z-vnieuw').addEventListener('click', function () { sluitVenster(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !venster.hidden) { e.preventDefault(); sluitVenster(false); } });
  vframe.addEventListener('load', function () {           // Escape werkt ook als je in het lab klikt
    try {
      var d = vframe.contentWindow.document;
      d.addEventListener('keydown', function (e) { if (e.key === 'Escape') sluitVenster(false); });
      // de knop "Zo leer je dit" in het lab zou de leerpagina in het venster openen: verbergen
      Array.prototype.forEach.call(d.querySelectorAll('a.leren-link'), function (a) { a.hidden = true; });
    } catch (e) {}
  });
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[data-venster]');
    if (!a || e.ctrlKey || e.metaKey || e.shiftKey || e.button) return;   // ctrl-klik: gewoon een nieuw tabblad
    e.preventDefault(); openVenster(a);
  });

  /* ---------- labkeuze ---------- */
  function toonLabkeuze() {
    $('#p-kies').hidden = false;
    var groepen = {};
    (window.LEREN_LABS || []).forEach(function (l) { (groepen[l.vak] = groepen[l.vak] || []).push(l); });
    $('#z-labs').innerHTML = Object.keys(groepen).map(function (v) {
      return '<h3 class="ol-h2" style="margin:12px 0 8px;text-transform:capitalize">' + esc(VAKNAAM[v] || v) + '</h3><div class="z-labs" data-vak="' + v + '">' +
        groepen[v].map(function (l) { return '<a href="?lab=' + encodeURIComponent(l.id) + '" style="--vak:var(--vak)">' + esc(l.titel) + '<span>Leerdoelen, leerstrategieën en een planning</span></a>'; }).join('') + '</div>';
    }).join('');
  }
})();
