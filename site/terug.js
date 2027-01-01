/* Zet in elk onderdeel een link terug naar de startpagina.
   Wordt geladen door deze regel vlak boven </body> in een onderdeel:
       <script src="../terug.js" defer></script>
   Vanuit een submap (zoals wiskunde/vergelijkingen/) is het ../../terug.js

   Bij een schermvullend onderdeel komt er een klein knopje in een hoek.
   Staat het in de weg? Kies een andere hoek met data-plek:
       <script src="../terug.js" data-plek="rechtsonder" defer></script>
   Mogelijk: linksboven (standaard), rechtsboven, linksonder, rechtsonder.

   Wil je nergens een link? Maak dit bestand leeg; de onderdelen blijven werken. */
(function () {
  var script = document.currentScript;
  if (!script) return;
  var start = new URL('.', script.src).href;         // de hoofdmap van de site
  // Vangnet voor schermlezers (namen bij beelden, enz.); zie gedeeld/voorlezen.js
  var vl = document.createElement('script');
  vl.src = start + 'gedeeld/voorlezen.js'; vl.defer = true;
  document.head.appendChild(vl);
  // Overal dezelfde afspeelknop, "Alle uitleg afspelen" en het menu met onderdelen;
  // zie gedeeld/afspeelknop.js en gedeeld/uitlegbalk.js
  ['afspeelknop', 'uitlegbalk'].forEach(function (naam) {
    var s = document.createElement('script');
    s.src = start + 'gedeeld/' + naam + '.js'; s.async = false;
    document.head.appendChild(s);
  });
  if (window.top !== window.self) return;            // niet als de pagina in een andere pagina is ingebed
  // Startkeuze van de startpagina, en ?tab=uitleg in een link; zie gedeeld/startkeuze.js
  var startkeuze = /[?&]tab=/.test(location.search);
  try { startkeuze = startkeuze || !!localStorage.getItem('oefenlab_start'); } catch (e) { /* geen opslag */ }
  if (startkeuze) {
    var sk = document.createElement('script');
    sk.src = start + 'gedeeld/startkeuze.js'; sk.async = false;
    document.head.appendChild(sk);
  }
  var rest = location.href.indexOf(start) === 0 ? location.href.slice(start.length) : '';
  var map = rest.indexOf('/') > 0 ? rest.split('/')[0] : '';
  // Rekenen staat als zelfstandig vak in de catalogus; bestaande app-URL’s blijven onder wiskunde/.
  if (rest.split(/[?#]/)[0] === 'wiskunde/rekenmachine.html' ||
      /^wiskunde\/(?:rekenhuis|rekenlab)(?:\/|$)/.test(rest.split(/[?#]/)[0])) map = 'rekenen';
  // De sportlabs behouden hun bestaande adressen onder Natuurkunde en Biologie.
  if (document.body.dataset.vak === 'lichamelijke-opvoeding') map = 'lichamelijke-opvoeding';
  // Leerstrategieën, studieplanner en toetsmatrijs (data-vak="toetslab") horen bij Oefentoetsen.
  if (document.body.dataset.vak === 'toetslab') map = 'toetslab';
  // Een pagina kan zelf aangeven bij welk vak ze hoort (data-terug op <body>).
  if (document.body.dataset.terug) map = document.body.dataset.terug;
  var a = document.createElement('a');
  a.href = start + 'index.html' + (map ? '#vak-' + encodeURIComponent(map) : '');
  var vaknaam = { overig: 'Overig', koken: 'Koken', nederlands: 'Nederlands', rekenen: 'Rekenen', wiskunde: 'Wiskunde', natuurkunde: 'Natuurkunde', scheikunde: 'Scheikunde', biologie: 'Biologie', aardrijkskunde: 'Aardrijkskunde', geschiedenis: 'Geschiedenis', 'lichamelijke-opvoeding': 'Lichamelijke opvoeding', engels: 'Engels', frans: 'Frans', duits: 'Duits', toetslab: 'Oefentoetsen', presentatielab: 'Presentaties', 'hoger-onderwijs': 'Hoger onderwijs', techniek: 'Techniek', proefjes: 'Proefjes', maatschappijleer: 'Maatschappijleer' }[map];
  var terugtekst = vaknaam ? 'Terug naar ' + vaknaam : 'Terug naar alle vakken';

  // Kwam je van een pagina met tegels (startpagina, tussenpagina)? Dan ga je daarheen terug,
  // en gedeeld/plek.js zet je op dezelfde plek. Alleen in dit tabblad; er wordt niets verstuurd.
  try {
    var pad = location.href.split('#')[0].slice(start.length).replace(/(^|\/)index\.html(?=$|\?)/, '$1');
    var via = rest && ((JSON.parse(sessionStorage.getItem('oefenlab_plek')) || {}).via || {})[pad];
    var doel = via && new URL(start + via.url).href;
    if (doel && doel.indexOf(start) === 0) {
      a.href = doel.replace(start, via.url.charAt(0) === '#' || !via.url ? start + 'index.html' : start);
      terugtekst = 'Terug naar ' + via.naam;
      a.addEventListener('click', function () {
        try { sessionStorage.setItem('oefenlab_terug', JSON.stringify({ url: via.url, tijd: Date.now() })); } catch (e) { /* geen opslag */ }
      });
    }
  } catch (e) { /* geen opslag: gewone link naar het vak */ }

  var balk = document.querySelector('#bar .name');   // Schakelingenlab: knop in de onderbalk
  var wrap = document.querySelector('.wrap');        // gewone pagina's: regel boven de titel
  var plek = script.getAttribute('data-plek');
  if (balk && !plek) {
    a.textContent = '← ' + terugtekst;
    a.style.cssText = 'color:#fff;text-decoration:none;font-size:14px;font-weight:600;white-space:nowrap;' +
      'border:1px solid rgba(255,255,255,.3);border-radius:8px;padding:6px 10px;margin-right:4px';
    balk.parentNode.insertBefore(a, balk);
  } else if (wrap && !plek) {
    a.textContent = '← ' + terugtekst;
    a.style.cssText = 'display:inline-block;align-self:flex-start;color:inherit;opacity:.75;font-size:14px;' +
      'text-decoration:none;border-bottom:1px solid currentColor;margin-bottom:8px';
    wrap.insertBefore(a, wrap.firstChild);
  } else {                                           // schermvullend: klein knopje in een hoek
    plek = plek || 'linksboven';
    a.textContent = '←';
    a.title = terugtekst;
    a.setAttribute('aria-label', terugtekst);
    a.style.cssText = 'position:fixed;z-index:9999;width:30px;height:30px;text-align:center;' +
      'font:600 18px/28px system-ui,sans-serif;color:#fff;background:rgba(0,0,0,.55);' +
      'border:1px solid rgba(255,255,255,.45);border-radius:8px;text-decoration:none;' +
      (plek.indexOf('rechts') >= 0 ? 'right:6px;' : 'left:6px;') +
      (plek.indexOf('onder') >= 0 ? 'bottom:6px;' : 'top:6px;');
    document.body.appendChild(a);
  }
})();
