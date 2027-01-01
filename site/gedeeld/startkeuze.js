/* Startkeuze — waarmee begint een lab: zelf proberen, uitleg of oefenen (besluit JT 1-1-2027, zie LABSTIJL.md, bovenaan).

   Op de startpagina tekent dit bestand de knoppen in #startkeuze. Kiezen hoeft niet: zonder keuze gebeurt er in de labs niets
   en openen ze op Vrij proberen. De keuze staat alleen in de browser (localStorage oefenlab_start) en gaat nergens heen.

   In een lab laadt terug.js dit bestand, maar alleen als er een keuze is of als de link een werkvorm noemt. Volgorde:
   1. ?tab=vrij, ?tab=uitleg of ?tab=oefen in de link. Dat werkt zo in elk lab met die tabbladen, ook als het lab zelf ?tab= niet kent.
   2. Een andere link naar een vaste plek (#… of bijvoorbeeld ?stap=): dan blijft de startkeuze erbuiten.
   3. De eerste keer dat je een lab opent na een nieuwe keuze: de keuze.
   4. Daarna: een lab dat zelf onthoudt waar je was, houdt dat. Opent het op Vrij proberen, dan geldt weer de keuze.
   Zodra de leerling zelf klikt of een toets indrukt, doet dit bestand niets meer. */
(function () {
  const SLEUTEL = 'oefenlab_start';
  const NAAM = { vrij: 'vrij proberen', uitleg: 'uitleg', oefen: 'oefenen' };
  const ALIAS = { vrij: 'vrij', verken: 'vrij', uitleg: 'uitleg', oefen: 'oefen', oefenen: 'oefen' };
  /* Deze delen van een link kiezen een onderwerp of niveau, geen werkvorm. */
  const GEWOON = ['niveau', 'onderdeel', 'taal', 'thema', 'route', 'v'];
  function lees() {
    try { const x = JSON.parse(localStorage.getItem(SLEUTEL)); return x && Object.hasOwn(NAAM, x.keuze) ? { keuze: x.keuze, labs: Array.isArray(x.labs) ? x.labs : [] } : null; } catch (e) { return null; }
  }
  function schrijf(x) {
    try { if (x) localStorage.setItem(SLEUTEL, JSON.stringify(x)); else localStorage.removeItem(SLEUTEL); return true; } catch (e) { return false; }
  }

  const vak = document.getElementById('startkeuze');
  if (vak) { startpagina(vak); return; }
  lab();

  function startpagina(vak) {
    const knoppen = [...vak.querySelectorAll('button[data-start]')], stand = vak.querySelector('[role=status]');
    const TEKST = { vrij: 'Labs openen nu met Vrij proberen.', uitleg: 'Labs openen nu met Uitleg.', oefen: 'Labs openen nu met Oefenen.' };
    const toon = () => {
      const nu = lees()?.keuze;
      knoppen.forEach(b => b.setAttribute('aria-pressed', String(b.dataset.start === nu)));
      stand.textContent = nu ? TEKST[nu] + ' Klik nog een keer op de knop om dit uit te zetten.' : 'Kiezen hoeft niet. In elk lab kun je altijd wisselen.';
    };
    knoppen.forEach(b => b.addEventListener('click', () => {
      const ok = schrijf(lees()?.keuze === b.dataset.start ? null : { keuze: b.dataset.start, labs: [] });
      toon();
      if (!ok) stand.textContent = 'Deze browser kan je keuze niet onthouden. Kies in het lab zelf een tabblad.';
    }));
    addEventListener('pageshow', toon);
    addEventListener('storage', toon);
    toon();
    vak.hidden = false;
  }

  function lab() {
    const zoek = new URLSearchParams(location.search);
    const link = ALIAS[zoek.get('tab')];
    const x = lees(), pad = location.pathname.replace(/index\.html$/, '');
    const eerder = !!x && x.labs.includes(pad);
    if (x && !eerder) { x.labs.push(pad); schrijf(x); }
    let doel = link;
    /* Sommige labs zetten bij het openen zelf #vrij in de adresbalk. Kijk daarom naar het adres waarmee de pagina geopend is. */
    const begin = performance.getEntriesByType('navigation')[0]?.name || location.href;
    if (!doel) {
      if (!x || new URL(begin, location.href).hash.length > 1 || [...zoek.keys()].some(k => !GEWOON.includes(k))) return;
      doel = x.keuze;
    }

    let klaar = false;
    const stop = () => { klaar = true; };
    addEventListener('pointerdown', stop, { capture: true, once: true });
    addEventListener('keydown', stop, { capture: true, once: true });

    const tekst = e => e.textContent.replace(/[^a-zA-Z ]/g, '').trim().toLowerCase();
    const aan = e => ['aria-selected', 'aria-pressed', 'aria-current'].some(a => ['true', 'page'].includes(e.getAttribute(a)));
    function tabs() {
      const uit = {};
      for (const e of document.querySelectorAll('[role=tab], nav button, .tabs button, button[aria-pressed], nav a[aria-current]')) {
        const id = Object.keys(NAAM).find(k => NAAM[k] === tekst(e));
        if (id && !uit[id] && e.getClientRects().length) uit[id] = e;
      }
      return uit.vrij && uit[doel] ? uit : null;
    }
    /* Oudere labs klikken na het laden zelf op Vrij proberen (PR #316). Dat script stopt na een toets. */
    const oudScript = [...document.scripts].some(s => s.text.includes('Begin op Vrij proberen (afspraak JT'));
    /* Deze twee openen zelf altijd op Oefenen of Uitleg. Dat is geen onthouden plek. */
    const eigenStart = /\/wiskunde\/(rekenlab\/|rekenmachine\.html)$/.test(pad);
    const einde = Date.now() + 15000;
    let rust = 0;   // sinds wanneer staat het goed? Labs die nog laden, kunnen het tabblad nog terugzetten.
    (function probeer() {
      if (klaar) return;
      const t = document.querySelector('main[aria-busy=true]') ? null : tabs();   // aria-busy: het lab laadt nog
      if (t) {
        const hervat = !link && eerder && !oudScript && !eigenStart && !aan(t.vrij);
        if (aan(t[doel]) || hervat) {
          rust = rust || Date.now();
          if (Date.now() - rust > 800) return;
        } else {
          rust = 0;
          if (oudScript) { removeEventListener('keydown', stop, true); dispatchEvent(new Event('keydown')); addEventListener('keydown', stop, { capture: true, once: true }); }
          t[doel].click();
        }
      }
      if (Date.now() < einde) setTimeout(probeer, 60);
    })();
  }
})();
