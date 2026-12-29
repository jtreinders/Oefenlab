/* uitlegbalk.js – in elk lab dezelfde bediening boven de uitleg (besluiten JT, 28 december 2026).

   1. Alle uitleg afspelen. Heeft de uitleg meer stappen, dan staat deze knop boven, naast "Stap 1 van 7".
      Hij loopt vanzelf door alle stappen van het gekozen onderdeel. Pauzeren en verder afspelen kan altijd;
      na de laatste stap wordt hij ↻ Opnieuw afspelen. Bladert de leerling zelf of opent hij hulp, dan wacht de uitleg.
      Een lab hoeft daar niets voor te doen: een teller "Stap 1 van 7" (.wprog) en een knop "Volgende →" (#wvol) zijn genoeg.
      Een oude eigen knop (#wspeel, "Speel alles af") verdwijnt uit beeld. In een nieuw lab zet je er geen meer.
      Duurt een stap langer dan het lezen van de tekst, zet dan data-duur="12" (seconden) op het blok van de stap.
      Heeft een lab geen knop Vorige, zet dan data-naar-begin op de knop die naar stap 1 gaat.
      Hoort een teller niet bij de uitleg, zet dan data-geen-uitlegbalk op het blok eromheen.

   2. Onderdeel kiezen. Heeft de uitleg meer onderdelen, dan kies je die overal met een menu met pijlen:
        <select data-onderdeel aria-label="Kies een onderdeel">…</select>     met gewoon een onchange
      De kop met het aantal onderdelen, het vak eromheen en de pijlen komen vanzelf.
      Oudere labs worden vanzelf herkend: een keuzelijst met een id uit MENU, of een rij knoppen uit KNOPPEN
      (die wordt een menu dat op de verborgen knoppen klikt). Geen menu gewenst? Zet er data-geen-uitlegbalk op.

   Wordt op elke pagina geladen door terug.js, samen met afspeelknop.js (die zet de tekens op de knoppen). */
(function () {
  'use strict';
  if (window.OefenlabUitlegbalk) return;
  const stijl = document.createElement('style');
  stijl.textContent = `.ol-uitlegrij{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px 14px;margin:6px 0}
.ol-uitlegrij>*{margin:0!important}
.ol-uitlegrij>.wprog{flex:0 1 auto;min-width:0}
.ol-uitlegrij .ol-alles{margin-left:auto!important;min-height:44px;display:inline-flex;align-items:center;justify-content:center;border:2px solid var(--vak,#1d4fd8);border-radius:10px;color:var(--vak,#1d4fd8);background:#fff;padding:.3em .9em;font:inherit;font-size:1rem;font-weight:700;line-height:1.25;letter-spacing:normal;text-transform:none;cursor:pointer;white-space:nowrap;width:auto}
.ol-uitlegrij .ol-alles:hover{background:var(--vak-soft,#eef2fb)}
.ol-uitlegrij .ol-alles:focus-visible{outline:3px solid var(--ol-ink,#16233b);outline-offset:2px}
.ol-oud-afspelen{display:none!important}
.ol-onderdeel{display:grid;gap:6px;padding:12px;margin:0 0 4px;border-radius:12px;background:var(--vak-soft,var(--wash,#eef2fb));border:2px solid var(--vak,#1d4fd8);color:var(--ol-ink,#16233b);min-width:0;width:100%;box-sizing:border-box}
.ol-onderdeel b{font-size:1.1rem}
.ol-onderdeel b span{font-weight:400;font-size:.95rem;color:var(--ol-soft,#4a5875)}
.ol-onderdeelrij{display:grid;grid-template-columns:48px minmax(0,1fr) 48px;gap:6px}
.ol-onderdeelrij select{width:100%;max-width:none;min-width:0;margin:0;min-height:48px;padding:.3em .7em;font:inherit;font-weight:700;color:inherit;background-color:#fff;border:2px solid var(--vak,#1d4fd8);border-radius:10px}
.ol-onderdeelrij button{min-height:48px;margin:0;padding:0;font:inherit;font-size:1.2rem;font-weight:700;color:var(--ol-ink,#16233b);background:#fff;border:2px solid var(--ol-line,#c9d3e0);border-radius:10px;cursor:pointer}
.ol-onderdeelrij button:hover:not(:disabled){border-color:var(--vak,#1d4fd8)}
.ol-onderdeelrij button:disabled{opacity:.45;cursor:default}
.ol-onderdeelrij :focus-visible{outline:3px solid var(--ol-ink,#16233b);outline-offset:2px}
@media (max-width:520px){.ol-uitlegrij .ol-alles{margin-left:0!important}.ol-onderdeelrij{grid-template-columns:1fr 1fr}.ol-onderdeelrij select{grid-column:1/-1;grid-row:1}.ol-pijlenrij{display:grid!important;grid-template-columns:1fr 1fr;gap:6px}.ol-pijlenrij>select{grid-column:1/-1;grid-row:1;width:100%}}`;
  document.head.append(stijl);
  const zichtbaar = e => !!e && e.getClientRects().length > 0;

  /* ================= 1. Alle uitleg afspelen ================= */
  const TEKST = { begin: 'Alle uitleg afspelen', loopt: 'Pauzeren', wacht: 'Verder afspelen', klaar: 'Opnieuw afspelen' };
  const TEKEN = { begin: 'speel', loopt: 'pauze', wacht: 'speel', klaar: 'opnieuw' };
  const TEL = /^\s*(?:stap|voorbeeld|les)\s+(\d+)\s*(?:van|\/)\s*(\d+)/i;
  const VOLG = /^volgende?( stap| voorbeeld)?\s*[→▶]?$/i, VORIG = /^[←◀]?\s*vorige?( stap| voorbeeld)?$/i;
  const OUD = /^\W*(speel (alles|alle stappen|stappen|de stappen|(de )?uitleg|de hele uitleg|de(ze| hele) reeks) af|speel (de )?uitleg|speel alles opnieuw af)$/i;
  const spelers = new Map();       // volgnummer op de pagina -> {stand, over, klok, knop, volg, blok}
  const kaalTekst = b => (b.textContent || '').replace(/\s+/g, ' ').trim();

  /* De teller: "Stap 1 van 7", of anders de stipjes. */
  function teller(blok) {
    for (const e of blok.querySelectorAll('.wprog,p,span,div,h2,h3,small,strong')) {
      if (e.closest('.uhulp') || !zichtbaar(e)) continue;
      const m = e.textContent.length < 400 && e.textContent.match(TEL); if (!m) continue;
      if ([...e.children].some(c => TEL.test(c.textContent))) continue;
      return { el: e.closest('.wprog') || e, n: +m[1], van: +m[2] };
    }
    const d = [...blok.querySelectorAll('.wdots button')];
    if (d.length > 1 && zichtbaar(d[0])) { const i = d.findIndex(b => b.matches('.on,[aria-current]:not([aria-current=false])')); return { el: d[0].closest('.wprog') || d[0].closest('.wdots'), n: i + 1, van: d.length }; }
    /* Of een rij knoppen 1 2 3 4. */
    for (const g of blok.querySelectorAll('div,nav,ol,span,p')) {
      const k = [...g.children].map(c => c.tagName === 'BUTTON' ? c : c.tagName === 'LI' && c.children.length === 1 ? c.querySelector('button') : null);
      if (k.length < 2 || k.some((b, i) => !b || !new RegExp('^(stap )?' + (i + 1) + '\\b', 'i').test(kaalTekst(b) || b.getAttribute('aria-label') || '')) || !zichtbaar(k[0])) continue;
      const i = k.findIndex(b => b.matches('.on,.active,.actief,[aria-pressed=true],[aria-selected=true],[aria-current]:not([aria-current=false])')); if (i >= 0) return { el: g, n: i + 1, van: k.length };
    }
    return null;
  }
  const inUitleg = e => !!e.closest('.walk') || [...document.querySelectorAll('[role=tab],nav button,.tabs button')].some(t => /^uitleg$/i.test(kaalTekst(t)) && (t.getAttribute('aria-selected') === 'true' || t.getAttribute('aria-pressed') === 'true' || t.hasAttribute('aria-current') || t.classList.contains('actief') || t.classList.contains('active') || t.classList.contains('on')));

  function zoekSpelers() {
    const gevonden = [], mag = v => !v.closest('[data-geen-uitlegbalk],.uhulp,.ol-onderdeelrij,.bar,.dbar,.ff-content,dialog') && zichtbaar(v);
    const proef = (v, volg) => {
      let blok = v.parentElement, t = null;
      for (let k = 0; k < 6 && blok && blok !== document.body; k++, blok = blok.parentElement) { t = teller(blok); if (t) break; if (blok.matches('.card,.ol-card,section,article')) break; }
      if (!t || t.van < 2 || gevonden.some(g => g.t.el === t.el) || !inUitleg(v)) return;
      const kaart = v.closest('.walk') || v.closest('.card,.ol-card,section,article') || blok;
      gevonden.push({ anker: v, volg, blok: kaart.contains(t.el) ? kaart : blok, klein: blok, t });
    };
    const alle = [...document.querySelectorAll('button')];
    alle.forEach(v => { if ((v.id === 'wvol' || VOLG.test(kaalTekst(v))) && mag(v)) proef(v, v); });
    /* Op de laatste stap heet Volgende soms anders of is hij weg. Dan wijst Vorige de weg. */
    alle.forEach(v => { if ((v.id === 'wvor' || VORIG.test(kaalTekst(v))) && mag(v)) proef(v, null); });
    /* Meer uitlegblokken in één kaart: elk blok houdt zijn eigen knop. */
    gevonden.forEach(g => { if (gevonden.some(h => h !== g && g.blok.contains(h.anker))) g.apart = true; });
    gevonden.forEach(g => { if (g.apart) g.blok = g.klein; });
    return gevonden;
  }

  function zet(s, stand) { s.stand = stand; if (stand !== 'loopt') { clearInterval(s.klok); s.klok = null; } teken(s); }
  function teken(s) {
    const b = s.knop; if (!b) return;
    if (b.dataset.afspeel !== 'uit') b.dataset.afspeel = 'uit';               // afspeelknop.js blijft hier vanaf
    if (b.dataset.afspeelTeken !== TEKEN[s.stand]) b.dataset.afspeelTeken = TEKEN[s.stand];
    if (b.textContent !== TEKST[s.stand]) b.textContent = TEKST[s.stand];
  }

  /* Zo lang blijft een stap staan: genoeg om de tekst te lezen en het beeld te bekijken. */
  function duur(s) {
    const eigen = s.blok.querySelector('[data-duur]'); const min = eigen && +eigen.dataset.duur * 1000 || 6000;
    let n = 0; const vak = s.blok.querySelector('.wstep') || s.blok;
    for (const e of vak.querySelectorAll('p,h3,li')) if (!e.closest('.uhulp,[hidden],.ol-onderdeel,details:not([open])')) n += e.textContent.length;
    return Math.max(min, Math.min(25000, 5000 + 45 * n));
  }
  const klokStil = () => document.hidden || !!window.OefenlabAnimatie?.paused;
  function loop(s) {
    clearInterval(s.klok); let vorig = performance.now();
    s.klok = setInterval(() => {
      const nu = performance.now(), dt = nu - vorig; vorig = nu;
      if (!zichtbaar(s.knop) || s.volg && !zichtbaar(s.volg)) { bij(); if (!zichtbaar(s.knop)) return zet(s, 'begin'); }
      if (klokStil()) return;
      s.over -= dt; if (s.over > 0) return;
      const t = teller(s.blok); if (!t) return zet(s, 'begin');
      if (t.n >= t.van) return zet(s, 'klaar');
      if (!s.volg || s.volg.disabled) return zet(s, 'wacht');       // eerst moet de leerling zelf iets doen
      zelf(s, () => s.volg.click()); s.over = duur(s);
    }, 100);
  }
  /* Een stap verder zetten zonder dat de pagina of de focus verspringt. */
  function zelf(s, doe) {
    const f = document.activeElement, opKnop = f === s.knop, x = scrollX, y = scrollY;
    doe(); bij();
    if (opKnop || (document.activeElement !== f && document.activeElement !== document.body)) s.knop?.focus({ preventScroll: true });
    if (scrollY !== y || scrollX !== x) scrollTo({ left: x, top: y, behavior: 'instant' });
  }
  function naarBegin(s) {
    const begin = s.blok.querySelector('[data-naar-begin]'); if (begin) { begin.click(); bij(); return; }
    const stip = s.blok.querySelector('.wdots button');
    for (let k = 0; k < 60; k++) {
      const t = teller(s.blok); if (!t || t.n <= 1) return;
      if (k === 0 && stip) { stip.click(); bij(); continue; }
      const terug = [...s.blok.querySelectorAll('button')].find(b => VORIG.test(kaalTekst(b)) && !b.disabled && !b.closest('.ol-onderdeelrij')); if (!terug) return;
      terug.click(); bij();
    }
  }
  function druk(s) {
    if (s.stand === 'loopt') { window.OefenlabAnimatie?.pause?.(true); return zet(s, 'wacht'); }
    window.OefenlabAnimatie?.pause?.(false);
    if (s.stand !== 'wacht') zelf(s, () => naarBegin(s));
    zet(s, 'loopt'); s.over = duur(s); loop(s);
  }

  let bezig = false;
  function bij() {
    if (bezig) return; bezig = true;
    try {
      const lijst = zoekSpelers();
      lijst.forEach((g, i) => {
        const sl = i; let s = spelers.get(sl);
        if (!s) spelers.set(sl, s = { stand: 'begin', over: 0, klok: null });
        s.volg = g.volg; s.blok = g.blok;
        /* Een oude eigen knop van het lab blijft bestaan (het lab zet er soms nog tekst op), maar is niet meer te zien. */
        const oud = [...g.blok.querySelectorAll('button')].filter(b => !b.closest('.uhulp') && !b.classList.contains('ol-alles') && (OUD.test(kaalTekst(b)) || b.id === 'wspeel' || b.id === 'wplay'));
        if (oud.some(b => b.hidden)) return;       // het lab verbergt hem bewust
        oud.forEach(x => x.classList.add('ol-oud-afspelen'));
        let rij = g.t.el.parentElement;
        if (!rij.classList.contains('ol-uitlegrij')) { rij = document.createElement('div'); rij.className = 'ol-uitlegrij'; g.t.el.before(rij); rij.append(g.t.el); }
        let b = rij.querySelector(':scope > .ol-alles');
        if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'ol-alles'; rij.append(b); }
        s.knop = b; b._uitlegspeler = s;
        if (s.stand === 'klaar' && g.t.n < g.t.van) s.stand = 'begin';
        teken(s);
      });
      document.querySelectorAll(KNOPPEN).forEach(vanKnoppen);
      document.querySelectorAll(MENU).forEach(maakMenu);
    } finally { bezig = false; }
  }

  addEventListener('click', e => {
    const knop = e.target.closest?.('.ol-alles');
    if (knop?._uitlegspeler) { e.stopImmediatePropagation(); druk(knop._uitlegspeler); return; }
    if (e.isTrusted) hand(e);
  }, true);
  addEventListener('change', e => { if (e.isTrusted) hand(e); }, true);
  addEventListener('keydown', e => { if (e.isTrusted && /^Arrow(Left|Right)$/.test(e.key) && !e.target.closest?.('input,select,textarea,nav,[role=tab]')) for (const s of spelers.values()) if (s.stand === 'loopt') zet(s, 'wacht'); }, true);
  /* De leerling doet zelf iets: bladeren, hulp openen of het beeld stilzetten laat de uitleg wachten. */
  function hand(e) {
    const t = e.target.closest?.('button,select,input,a,summary,[role=tab]'); if (!t) return;
    for (const s of spelers.values()) {
      if (s.stand === 'begin') continue;
      if (t.closest('[role=tab],nav') || t.matches('.ol-onderdeelrij select,.ol-onderdeelrij button,.ol-pijlenrij>*,.wex button')) { zet(s, 'begin'); continue; }
      if (s.stand === 'loopt' && (s.blok.contains(t) || t.dataset.afspeelTeken === 'pauze')) zet(s, 'wacht');
    }
  }

  /* ================= 2. Onderdeel kiezen ================= */
  const MENU = ['module', 'onderdeel', 'ondkies', 'partsel', 'uonderw', 'ukies', 'uitlegSec', 'uitleg-les', 'u-ond', 'topic-select', 'proef', 'route'].map(i => 'select#' + i).concat('select[data-onderdeel]').join();
  const KNOPPEN = '.wex[aria-label^="Onderwerp"],.wex[aria-label="Kies een onderwerp"],.chips[aria-label="Kies een onderwerp"],.topics[aria-label="Onderwerp"],.onderwerpen[aria-label="Onderwerpen"],[data-onderdelen]';
  /* Een rij knoppen wordt een menu; de knoppen zelf blijven (verborgen) het werk doen. */
  function vanKnoppen(g) {
    const kn = [...g.querySelectorAll('button')]; if (kn.length < 2) return;
    const aan = () => Math.max(0, kn.findIndex(b => b.getAttribute('aria-pressed') === 'true' || b.getAttribute('aria-selected') === 'true' || (b.hasAttribute('aria-current') && b.getAttribute('aria-current') !== 'false') || b.classList.contains('on') || b.classList.contains('actief')));
    let sel = g._menu;
    if (!sel || g._knoppen?.length !== kn.length || g._knoppen.some((b, i) => b !== kn[i])) {
      sel?.closest('.ol-onderdeel')?.remove();
      sel = document.createElement('select'); sel.dataset.onderdeel = '';
      kn.forEach((b, i) => { const c = b.cloneNode(true); c.querySelectorAll('[aria-hidden=true]').forEach(x => { if (!x.textContent.trim().match(/^\d+$/)) x.remove(); }); const t = c.textContent.replace(/\s+/g, ' ').trim(), m = t.match(/^(\d+)[.)]?\s*(\D.*)$/); sel.add(new Option(m ? `${m[1]}. ${m[2]}` : t, String(i))); });
      g.before(sel); g.classList.add('ol-oud-afspelen'); g._menu = sel; g._knoppen = kn;
      sel.selectedIndex = aan();
      sel.addEventListener('change', () => { const doel = g._knoppen[sel.selectedIndex]; doel?.click(); });
    }
    const i = aan(); if (sel.selectedIndex !== i) sel.selectedIndex = i;
  }
  let pijl = null;      // na een klik op een pijl blijft de focus daar, ook als het lab alles opnieuw tekent
  function maakMenu(sel) {
    if (sel.closest('.ol-onderdeelrij')) { stel(sel); return; }
    if (sel.closest('[data-geen-uitlegbalk],#setup')) return;
    const oudvak = sel.closest('.pick');
    if (oudvak && oudvak.querySelectorAll('button').length > 1) { sel.parentElement.classList.add('ol-pijlenrij'); return; }   // heeft al een menu met pijlen
    const naam = sel.dataset.onderdeel || 'onderdeel';
    const vak = document.createElement('div'); vak.className = 'ol-onderdeel';
    vak.innerHTML = `<b>Kies een ${naam} <span></span></b><div class="ol-onderdeelrij"><button type="button" data-pijl="-1" aria-label="Vorig ${naam}">←</button><button type="button" data-pijl="1" aria-label="Volgend ${naam}">→</button></div>`;
    let label = sel.closest('label'); const los = !label && sel.id ? document.querySelector(`label[for="${sel.id}"]`) : null; const plek = label || sel; plek.before(vak);
    vak.querySelector('.ol-onderdeelrij button').after(sel); if (label) label.remove(); if (los) los.classList.add('ol-oud-afspelen');
    sel.setAttribute('aria-label', 'Kies een ' + naam);
    vak.querySelectorAll('[data-pijl]').forEach(b => { b.onclick = () => {
      const d = +b.dataset.pijl; let i = sel.selectedIndex + d; while (sel.options[i]?.disabled) i += d;
      if (!sel.options[i]) return;
      for (const s of spelers.values()) zet(s, 'begin');
      pijl = { d, id: sel.id }; sel.selectedIndex = i; sel.dispatchEvent(new Event('input', { bubbles: true })); sel.dispatchEvent(new Event('change', { bubbles: true })); bij();
      const nieuw = [...document.querySelectorAll('.ol-onderdeelrij select')].find(x => x.id === pijl.id && zichtbaar(x)); pijl = null;
      if (nieuw) { stel(nieuw); const r = nieuw.parentElement, k = r.querySelector(`[data-pijl="${d}"]`); (k.disabled ? r.querySelector(`[data-pijl="${-d}"]`) : k).focus({ preventScroll: true }); }
    }; });
    sel.addEventListener('change', () => stel(sel)); stel(sel);
  }
  function stel(sel) {
    if (!sel.querySelector('optgroup') && ![...sel.options].some(o => /^[A-Z]?\d/.test(o.text))) [...sel.options].forEach((o, i) => { o.text = `${i + 1}. ${o.text}`; });   // ook als een lab zijn lijst later vult; een eigen code zoals F1 blijft staan
    const r = sel.parentElement, kan = d => { let i = sel.selectedIndex + d; while (sel.options[i]?.disabled) i += d; return !!sel.options[i]; };
    for (const d of [-1, 1]) { const b = r.querySelector(`[data-pijl="${d}"]`), uit = !kan(d); if (b.disabled !== uit) b.disabled = uit; }
    const tel = r.previousElementSibling?.querySelector('span'), n = sel.options.length;   // een lab kan zijn lijst later vullen
    if (tel) { const naam = sel.dataset.onderdeel || 'onderdeel', tekst = `(${n} ${n === 1 ? naam : sel.dataset.meervoud || (naam === 'onderdeel' ? 'onderdelen' : naam + 'en')})`; if (tel.textContent !== tekst) tel.textContent = tekst; }
  }

  /* Alleen kijken als er iets verandert dat ertoe doet: knoppen of keuzelijsten, een andere stap of een ander zichtbaar deel. */
  const SVG = 'http://www.w3.org/2000/svg', KIJK = 'button,select,.wprog,.wdots';
  new MutationObserver(lijst => {
    if (bezig) return;
    for (const m of lijst) {
      const t = m.target.nodeType === 1 ? m.target : m.target.parentElement; if (!t || t.namespaceURI === SVG) continue;
      if (m.type === 'attributes') { if (t.matches('[role=tab],section,article,div,main,nav button,.tabs button,.ol-oud-afspelen button')) { bij(); return; } continue; }
      if (t.closest('.ol-uitlegrij,button')) { bij(); return; }
      for (const n of m.addedNodes) if (n.nodeType === 1 && n.namespaceURI !== SVG && (n.matches(KIJK) || n.querySelector(KIJK))) { bij(); return; }
    }
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden', 'aria-selected', 'aria-pressed'] });
  bij();
  window.OefenlabUitlegbalk = { bij };
})();
