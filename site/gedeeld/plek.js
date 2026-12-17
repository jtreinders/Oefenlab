/* Onthoudt waar je was op een pagina met tegels (startpagina, tussenpagina's).
   Ga je terug, dan staat dezelfde tegel weer op dezelfde plek in beeld.

   Gebruik op een pagina met tegels: <script src="../gedeeld/plek.js" defer></script> (vóór het script dat de tegels maakt).
   Na het tekenen van tegels met JavaScript: OefenlabPlek.toon().
   terug.js gebruikt "via" om naar de pagina te gaan waar je vandaan kwam.

   Alles staat in sessionStorage: alleen in dit tabblad, weg na het sluiten, en er wordt niets verstuurd.
   Zonder sessionStorage werkt de site gewoon; je begint dan bovenaan. */
(() => {
  const root = new URL('..', document.currentScript.src).href;
  const lees = () => { try { return JSON.parse(sessionStorage.getItem('oefenlab_plek')) || {}; } catch { return {}; } };
  /* adres binnen de site, zonder index.html; null bij een andere site */
  const sleutel = (adres, metHash) => {
    const u = new URL(adres, location.href);
    if (!metHash) u.hash = '';
    return u.href.startsWith(root) ? u.href.slice(root.length).replace(/(^|\/)index\.html(?=$|[?#])/, '$1') : null;
  };
  const links = () => [...document.querySelectorAll('main a[href]')];
  const plek = window.OefenlabPlek = { extra: null, naam: null, herstel: null, toon };

  document.addEventListener('click', e => {
    const a = !e.defaultPrevented && e.target.closest?.('main a[href]');
    if (!a) return;
    const doel = sleutel(a.href), hier = sleutel(location.href, true);
    if (doel === null || hier === null || doel === sleutel(location.href)) return;
    const d = lees();
    (d.lijst ??= {})[hier] = {
      href: a.href, nr: links().filter(x => x.href === a.href).indexOf(a), top: a.getBoundingClientRect().top,
      y: scrollY, toets: e.detail === 0, extra: plek.extra?.() ?? null
    };
    (d.via ??= {})[doel] = { url: hier, naam: plek.naam?.() || document.querySelector('h1')?.dataset.naam || document.title };
    try { sessionStorage.setItem('oefenlab_plek', JSON.stringify(d)); } catch { /* geen opslag: begin bovenaan */ }
  });

  /* Terug via de link in een onderdeel (terug.js zet een vlag) of met de terugknop van de browser. */
  let vlag = null;
  try { vlag = JSON.parse(sessionStorage.getItem('oefenlab_terug')); sessionStorage.removeItem('oefenlab_terug'); } catch { /* geen opslag */ }
  const hier = sleutel(location.href, true);
  const viaLink = vlag?.url === hier && Date.now() - vlag.tijd < 30000;
  if (viaLink || performance.getEntriesByType('navigation')[0]?.type === 'back_forward') plek.herstel = lees().lijst?.[hier] || null;

  let bezig = !!plek.herstel;
  function toon() {
    if (!bezig) return;
    const h = plek.herstel, a = links().filter(x => x.href === h.href)[Math.max(0, h.nr)];
    if (!a) return;
    scrollTo({ top: scrollY + a.getBoundingClientRect().top - h.top, behavior: 'instant' });
    if (h.toets && document.activeElement !== a) a.focus({ preventScroll: true });
  }
  if (bezig) {
    history.scrollRestoration = 'manual';
    const klaar = () => { if (!bezig) return; bezig = false; history.scrollRestoration = 'auto'; };
    /* Lettertypen en plaatjes kunnen de pagina nog verschuiven; stop zodra de bezoeker zelf iets doet. */
    for (const soort of ['wheel', 'touchstart', 'pointerdown', 'keydown']) addEventListener(soort, klaar, { once: true, passive: true });
    document.addEventListener('DOMContentLoaded', toon);
    document.fonts?.ready.then(toon);
    addEventListener('load', () => { toon(); setTimeout(() => { toon(); klaar(); }, 600); });
  }
})();
