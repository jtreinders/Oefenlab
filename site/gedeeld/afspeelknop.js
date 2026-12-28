/* afspeelknop.js – overal dezelfde afspeelknop (besluit JT, 28 december 2026).

   ▶ Afspelen      de animatie staat stil en kan beginnen of verder gaan
   ‖ Pauzeren      de animatie loopt
   ↻ Opnieuw afspelen   de animatie is afgelopen; nog een klik speelt haar opnieuw af

   Wordt op elke pagina geladen door terug.js. Een lab hoeft alleen de gewone tekst op zijn eigen knop te zetten:
   'Afspelen' (of '▶ Speel de reactie af') als het beeld stilstaat en 'Pauzeren' als het loopt. Dit bestand zet er het
   juiste teken voor, maakt van 'Pauze', 'Pauzeer' en 'Verder' één woord en ziet zelf wanneer een animatie is afgelopen:
   de knop springt dan van 'Pauzeren' terug zonder dat de leerling iets deed.

   Weet het lab het beter, dan kan het de stand zelf doorgeven:
     knop.dataset.afspeel = 'speel' | 'pauze' | 'opnieuw';   // een vaste stand; dit bestand laat de knop dan met rust
     knop.dataset.afspeel = 'uit';                           // dit is geen afspeelknop
     window.OefenlabAfspeel?.klaar('#start');                // de animatie bij deze knop is afgelopen: ↻

   Bij 'minder beweging' en in spellen (zonder terug.js) verandert er niets. */
(function () {
  'use strict';
  if (window.OefenlabAfspeel) return;
  const svg = p => 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 16 16">' + p + '</svg>') + '")';
  const stijl = document.createElement('style');
  stijl.textContent = `[data-afspeel-teken]::before{content:"";display:inline-block;flex:none;width:.95em;height:.95em;margin-right:.45em;vertical-align:-.1em;background:currentColor;-webkit-mask:var(--afspeel-teken) center/contain no-repeat;mask:var(--afspeel-teken) center/contain no-repeat}
[data-afspeel-weg]{display:none!important}
[data-afspeel-teken][data-afspeel-kaal]::before{margin-right:0}
[data-afspeel-teken="speel"]{--afspeel-teken:${svg('<path d="M3 1.5v13l11-6.5z"/>')}}
[data-afspeel-teken="pauze"]{--afspeel-teken:${svg('<path d="M3 2h3.6v12H3zM9.4 2H13v12H9.4z"/>')}}
[data-afspeel-teken="opnieuw"]{--afspeel-teken:${svg('<path d="M8 3.2V.4l5 3.9-5 3.9V5.4a3.9 3.9 0 1 0 3.9 3.9h2.2A6.1 6.1 0 1 1 8 3.2z"/>')}}
@media (forced-colors:active){[data-afspeel-teken]::before{forced-color-adjust:none;background:ButtonText}}`;
  document.head.append(stijl);

  const TEKEN = /^\s*(▶|►|⏸|❚❚|Ⅱ|■|↺|↻|⟳|⟲)\ufe0e?\ufe0f?\s*/;
  const PAUZE = /^(pauze|pauzeer|pauzeren)$/i, VERDER = /^(verder|verder spelen|verder afspelen|hervatten|doorgaan|ga verder|speel verder)$/i;
  const OPNIEUW = /^(opnieuw afspelen|speel opnieuw( af)?|speel nog een keer af|speel de uitleg opnieuw af)$/i;
  const SPEEL = /^(afspelen|speel af|speel .+ af|alle uitleg afspelen)$/i;
  const NIEUW = 'Opnieuw afspelen';
  const ALGEMEEN = /^(opnieuw afspelen$|afspelen$|speel |bekijk |alle uitleg )/i;       // 'Verwarm' of 'Start rit' houdt na afloop zijn eigen woord: ↻ Verwarm
  const standen = new Map();          // sleutel van de knop -> {stand, tijd}
  let gedaan = -1e9;                  // laatste moment waarop de leerling zelf iets deed
  const nu = () => Date.now();
  const sleutel = b => b.id || (Object.keys(b.dataset).filter(k => !/^afspeel/.test(k)).map(k => k + '=' + b.dataset[k]).join() || b.className);

  /* Wat zegt de tekst van het lab? Geeft {stand, tekst} of null als dit geen afspeelknop is. */
  function lees(b, tekst) {
    const m = tekst.match(TEKEN), teken = m && m[1], woord = tekst.replace(TEKEN, '').replace(/\s+/g, ' ').trim();
    const vorige = standen.get(sleutel(b));
    if (!woord) return !teken || /[⟳⟲]/.test(teken) ? null : { stand: /[▶►]/.test(teken) ? 'speel' : /[↺↻]/.test(teken) ? 'opnieuw' : 'pauze', tekst: '' };
    if (OPNIEUW.test(woord)) return { stand: 'opnieuw', tekst: NIEUW };
    if (/^opnieuw$/i.test(woord)) return /[▶►]/.test(teken || '') ? { stand: 'opnieuw', tekst: NIEUW } : teken || naast(b) ? { stand: 'herstart', tekst: 'Opnieuw' } : null;
    if (PAUZE.test(woord)) return { stand: 'pauze', tekst: 'Pauzeren' };
    if (/^(stop|loopt)$/i.test(woord)) return teken ? { stand: 'pauze', tekst: woord } : null;
    if (VERDER.test(woord)) return teken || vorige ? { stand: 'speel', tekst: 'Afspelen', verder: true } : null;
    if (/^(speel af|afspelen)$/i.test(woord)) return { stand: 'speel', tekst: 'Afspelen' };
    if (SPEEL.test(woord) || /[▶►]/.test(teken || '')) return { stand: 'speel', tekst: woord };
    if (/[⏸❚Ⅱ■]/.test(teken || '')) return { stand: 'pauze', tekst: woord };
    if (/[↺↻]/.test(teken || '')) return { stand: 'herstart', tekst: woord };
    return null;
  }
  /* 'Opnieuw' krijgt alleen het teken als er een afspeelknop naast staat; bij een opgave is het een gewone knop. */
  const naast = b => [...(b.parentElement?.children || [])].some(x => x !== b && x.tagName === 'BUTTON' && (x.dataset.afspeelTeken || PAUZE.test(x.textContent.replace(TEKEN, '').trim())));

  function toon(b, stand, tekst) {
    const teken = stand === 'herstart' ? 'opnieuw' : stand;
    if (b.dataset.afspeelTeken !== teken) b.dataset.afspeelTeken = teken;
    b.toggleAttribute('data-afspeel-kaal', !tekst);
    if (b.textContent !== tekst) b.textContent = tekst;
    b._afspeelTekst = tekst;
  }
  function wis(b) { if (b.dataset.afspeelTeken) { delete b.dataset.afspeelTeken; b.removeAttribute('data-afspeel-kaal'); } b._afspeelTekst = b._afspeelBron = null; }

  function werk(b) {
    if (!b.isConnected || b.dataset.afspeel === 'uit') return;
    if (b.firstElementChild) { if (b.dataset.afspeelTeken) wis(b); return; }     // een knop met eigen opmaak blijft zoals hij is
    const tekst = b.textContent;
    if (b._afspeelTekst != null && tekst === b._afspeelTekst && b._afspeelBron != null) { if (!b.dataset.afspeel) return; }
    if (b.dataset.afspeel) { toon(b, b.dataset.afspeel, tekst.replace(TEKEN, '').trim()); return; }
    const g = lees(b, tekst);
    if (!g) { wis(b); return; }
    const k = sleutel(b), vorige = standen.get(k);
    if (g.stand === 'herstart') { b._afspeelBron = tekst; toon(b, g.stand, g.tekst); return; }
    let stand = g.stand;
    if (stand === 'speel' && !g.verder && vorige && !document.hidden) {
      if (vorige.stand === 'pauze' && nu() - gedaan > 400) stand = 'opnieuw';           // vanzelf gestopt: afgelopen
      else if (vorige.stand === 'opnieuw' && gedaan <= vorige.tijd) stand = 'opnieuw';  // sindsdien niets gebeurd
    }
    if (!vorige || vorige.stand !== stand) standen.set(k, { stand, tijd: nu() });
    b._afspeelBron = tekst; b._afspeelGewoon = g.tekst;
    toon(b, stand, stand === 'opnieuw' && g.tekst && ALGEMEEN.test(g.tekst) ? NIEUW : g.tekst);
    if (!g.tekst) b.setAttribute('aria-label', stand === 'opnieuw' ? NIEUW : stand === 'pauze' ? 'Pauzeren' : (/pauze|opnieuw/i.test(b.getAttribute('aria-label') || '') || !b.getAttribute('aria-label')) ? 'Afspelen' : b.getAttribute('aria-label'));
  }

  /* Het lab meldt zelf dat een animatie is afgelopen, voor een startknop die onderweg niet op 'Pauzeren' springt. */
  function klaar(kiezer) {
    (typeof kiezer === 'string' ? document.querySelectorAll(kiezer) : [kiezer]).forEach(b => {
      if (b.tagName !== 'BUTTON' || b.firstElementChild || b.dataset.afspeel) return;
      if (b._afspeelGewoon == null || b.dataset.afspeelTeken !== 'opnieuw') b._afspeelGewoon = b.textContent.replace(TEKEN, '').trim();
      b._afspeelBron = b.textContent; b._afspeelKlaar = true;
      standen.set(sleutel(b), { stand: 'opnieuw', tijd: nu() });
      toon(b, 'opnieuw', PAUZE.test(b._afspeelGewoon) || ALGEMEEN.test(b._afspeelGewoon) ? NIEUW : b._afspeelGewoon);
    });
  }
  function nietMeerKlaar(b) {
    b._afspeelKlaar = false; const pauze = PAUZE.test(b._afspeelGewoon);
    standen.set(sleutel(b), { stand: pauze ? 'pauze' : 'speel', tijd: nu() }); toon(b, pauze ? 'pauze' : 'speel', b._afspeelGewoon);
  }

  /* Pauzeren en Opnieuw naast elkaar: beweegt het beeld 3 seconden niet meer, dan is de animatie afgelopen.
     De twee knoppen worden dan één knop, ↻ Opnieuw afspelen, die doet wat Opnieuw deed. */
  const doek = document.createElement('canvas'); doek.width = 160; doek.height = 90;
  const stift = doek.getContext('2d', { willReadFrequently: true });
  let beeld = null, bewoog = false, stil = 0;
  function foto(b) {
    let vak = b.parentElement; while (vak && !vak.querySelector('svg,canvas')) vak = vak.parentElement;
    if (!vak || vak.querySelector('animate,animateTransform,animateMotion,video') || (vak.getAnimations?.({ subtree: true }) || []).some(a => a.playState === 'running')) return Math.random();
    let t = '';
    vak.querySelectorAll('svg').forEach(e => { t += e.outerHTML; });
    try { vak.querySelectorAll('canvas').forEach(c => { if (!c.width || !c.height) return; stift.clearRect(0, 0, 160, 90); stift.drawImage(c, 0, 0, 160, 90); t += stift.getImageData(0, 0, 160, 90).data.join(); }); } catch (e) { return Math.random(); }
    return t;
  }
  function weerSpelen(b) { b._afspeelHerstart?.removeAttribute('data-afspeel-weg'); b._afspeelHerstart = null; bewoog = false; stil = 0; nietMeerKlaar(b); }
  setInterval(() => {
    if (document.hidden) return;
    const b = [...document.querySelectorAll('button[data-afspeel-teken]')].find(x => !x.disabled && !x.dataset.afspeel && x.getClientRects().length && (x._afspeelHerstart || x.dataset.afspeelTeken === 'pauze' && PAUZE.test(x.textContent.trim()) && broer(x)));
    if (!b) { beeld = null; bewoog = false; stil = 0; return; }
    const nieuw = foto(b);
    if (beeld !== null && nieuw !== beeld) { bewoog = true; stil = 0; if (b._afspeelHerstart) weerSpelen(b); } else stil++;
    beeld = nieuw;
    if (bewoog && stil >= 5 && !b._afspeelHerstart) { const o = broer(b); klaar(b); b._afspeelHerstart = o; o.setAttribute('data-afspeel-weg', ''); }
  }, 600);
  const broer = b => [...b.parentElement.children].find(x => x.tagName === 'BUTTON' && x !== b && !x.disabled && x.dataset.afspeelTeken === 'opnieuw' && !x._afspeelKlaar);

  /* De leerling doet iets. Verandert hij een instelling of kiest hij iets anders, dan is 'opnieuw' niet meer waar. */
  function terugNaarSpeel(behalve) {
    document.querySelectorAll('button[data-afspeel-teken="opnieuw"]').forEach(b => {
      if (b._afspeelHerstart) { weerSpelen(b); return; }
      if (b._afspeelKlaar) { nietMeerKlaar(b); return; }
      if (b === behalve || b._afspeelGewoon == null || b.dataset.afspeel || OPNIEUW.test(b._afspeelBron.replace(TEKEN, '').trim())) return;
      standen.set(sleutel(b), { stand: 'speel', tijd: nu() });
      toon(b, 'speel', b._afspeelGewoon);
      if (!b._afspeelGewoon) b.setAttribute('aria-label', 'Afspelen');
    });
  }
  for (const s of ['pointerdown', 'keydown', 'click', 'input', 'change']) addEventListener(s, e => {
    gedaan = nu();
    const zelf = s === 'click' && e.target.closest?.('button'); if (zelf?._afspeelKlaar && !zelf._afspeelHerstart) document.querySelectorAll('button[data-afspeel-teken="opnieuw"]').forEach(b => b._afspeelKlaar && nietMeerKlaar(b));
    if (zelf?._afspeelHerstart) { const o = zelf._afspeelHerstart; e.stopImmediatePropagation(); weerSpelen(zelf); o.click(); return; }
    if (s === 'input' || s === 'change') terugNaarSpeel();
    else if (s === 'click') { const b = e.target.closest?.('button,[role=tab]'); if (b && !b.closest('.uhulp') && !b.dataset.afspeelTeken) terugNaarSpeel(b); }
  }, { capture: true, passive: true });

  const SVG = 'http://www.w3.org/2000/svg';
  const zoek = n => { if (n.nodeType !== 1 || n.namespaceURI === SVG) return; if (n.tagName === 'BUTTON') werk(n); else n.querySelectorAll('button').forEach(werk); };
  new MutationObserver(lijst => {
    for (const m of lijst) {
      const t = m.target.nodeType === 1 ? m.target : m.target.parentElement;
      if (!t || t.namespaceURI === SVG) continue;
      const b = t.closest('button');
      if (b) werk(b); else if (m.type === 'childList') m.addedNodes.forEach(zoek);
    }
  }).observe(document.body, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['data-afspeel'] });
  document.querySelectorAll('button').forEach(werk);
  // Tweede ronde: 'Opnieuw' staat soms vóór de pauzeknop in de pagina.
  document.querySelectorAll('button').forEach(werk);
  window.OefenlabAfspeel = { werk, klaar };
})();
