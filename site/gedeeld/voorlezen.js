/* Voorlezen: vangnet voor schermlezers op de hele site.
   Wordt geladen door terug.js; een onderdeel hoeft hier zelf niets voor te doen.

   Wat het doet (alleen als het onderdeel het zelf nog niet goed heeft geregeld):
   1. Een afbeelding (role="img") met knoppen erin wordt een groep. Anders slaat een schermlezer de knoppen over.
   2. Een groot canvas of grote svg zonder naam krijgt een naam ("Beeld bij <titel>").
      Staat er een onderschrift bij (.caption, figcaption), dan wordt dat de beschrijving van het beeld.
   3. Een scrollvak rond een tabel zonder iets om op te focussen, kan met het toetsenbord gescrold worden.
   4. Een knop met aria-selected maar zonder rol wordt een tabblad (aria-selected werkt alleen bij een tab).

   Beter is het om het in het onderdeel zelf goed te doen: zie LABSTIJL.md, "Voorlezen". */
(function () {
  if (window.__oefenlabVoorlezen) return;
  window.__oefenlabVoorlezen = true;
  var FOCUS = 'a[href],button,input,select,textarea,[tabindex]:not([tabindex="-1"])';
  var nr = 0;

  function titel() {
    var h = document.querySelector('h1');
    var t = (h && h.textContent.replace(/\s+/g, ' ').trim()) || document.title || 'deze pagina';
    return t.length > 80 ? t.slice(0, 80) + '…' : t;
  }
  function heeftNaam(e) {
    return e.hasAttribute('aria-label') || e.hasAttribute('aria-labelledby') ||
      (e.tagName.toLowerCase() === 'svg' && !!e.querySelector(':scope > title'));
  }
  function verborgen(e) { return !!e.closest('[aria-hidden="true"],[hidden]'); }

  function afbeeldingMetKnoppen() {
    var lijst = document.querySelectorAll('[role="img"]');
    for (var i = 0; i < lijst.length; i++) {
      if (lijst[i].querySelector(FOCUS)) lijst[i].setAttribute('role', 'group');
    }
  }

  function beeldenZonderNaam() {
    var lijst = document.querySelectorAll('canvas:not([data-vl]), svg:not([data-vl])');
    for (var i = 0; i < lijst.length; i++) {
      var g = lijst[i];
      if (g.parentElement && g.parentElement.closest('svg')) { g.setAttribute('data-vl', ''); continue; }
      var r = g.getBoundingClientRect();
      if (r.width < 200 || r.height < 120) continue;          // klein of (nog) onzichtbaar: later opnieuw bekijken
      g.setAttribute('data-vl', '');
      if (heeftNaam(g) || verborgen(g)) continue;
      var host = g.parentElement && g.parentElement.closest('[role="img"],[role="group"],[role="application"],[role="region"],[role="figure"],figure,button,a');
      if (host && (heeftNaam(host) || host.querySelector('figcaption'))) continue;
      var svg = g.tagName.toLowerCase() === 'svg';
      if (!g.getAttribute('role')) {
        // Een svg met tekst of knoppen blijft leesbaar als groep; een canvas is altijd een afbeelding.
        g.setAttribute('role', svg && g.querySelector('text,' + FOCUS) ? 'group' : 'img');
      }
      g.setAttribute('aria-label', 'Beeld bij ' + titel());
      var kaart = g.closest('.card,.panel,section,article,main');
      var cap = kaart && kaart.querySelector('.caption,figcaption');
      if (cap) {
        if (!cap.id) cap.id = 'voorlezen-onderschrift-' + (++nr);
        g.setAttribute('aria-describedby', cap.id);
      }
    }
  }

  function scrollvakken() {
    var tabellen = document.querySelectorAll('table');
    for (var i = 0; i < tabellen.length; i++) {
      var vak = tabellen[i].parentElement;
      if (!vak || vak.hasAttribute('data-vl') || vak.tagName.toLowerCase() === 'body') continue;
      var s = getComputedStyle(vak);
      if (!/(auto|scroll)/.test(s.overflowX + s.overflowY)) continue;
      vak.setAttribute('data-vl', '');
      if (vak.hasAttribute('tabindex') || vak.querySelector(FOCUS)) continue;
      vak.tabIndex = 0;
      if (!vak.getAttribute('role')) vak.setAttribute('role', 'region');
      if (!heeftNaam(vak)) {
        var cap = tabellen[i].querySelector('caption');
        vak.setAttribute('aria-label', cap ? cap.textContent.trim() : 'Tabel (scrollbaar)');
      }
    }
  }

  function tabbladen() {
    var lijst = document.querySelectorAll('button[aria-selected]:not([role])');
    for (var i = 0; i < lijst.length; i++) {
      lijst[i].setAttribute('role', 'tab');
      var ouder = lijst[i].parentElement;
      if (ouder && !ouder.getAttribute('role')) ouder.setAttribute('role', 'tablist');
    }
  }

  function herstel() {
    try { afbeeldingMetKnoppen(); beeldenZonderNaam(); scrollvakken(); tabbladen(); } catch (e) { /* nooit het onderdeel breken */ }
  }

  var gepland = false;
  function plan() {
    if (gepland) return;
    gepland = true;
    setTimeout(function () { gepland = false; herstel(); }, 400);
  }

  function start() {
    herstel();
    if (window.MutationObserver) new MutationObserver(plan).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ['hidden', 'class'] });
    window.addEventListener('resize', plan);
    window.addEventListener('load', function () { herstel(); setTimeout(herstel, 300); });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
