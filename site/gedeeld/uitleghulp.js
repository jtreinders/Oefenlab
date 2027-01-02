/* Uitleghulp — twee vrijwillige hulpknoppen onder een stap in Uitleg (proef, issue #2233).

   "Ik snap het nog niet"  dezelfde stof anders uitgelegd: kleinere stappen, een voorbeeld, een beeld.
   "Leg me meer uit"       echte verdieping: het mechanisme, een verband, een uitzondering of een toepassing.

   De teksten zijn vooraf geschreven en staan per lab in een eigen bestand, gekoppeld aan een vaste stap-ID.
   Er klapt nooit iets vanzelf open. Een stap zonder hulptekst krijgt geen knop.

   Gebruik (werkt als gewoon script en als `import '../gedeeld/uitleghulp.js'`):

     const HULP = {
       'stap-id': {
         snap: '<p>…</p>',                       // Ik snap het nog niet
         meer: '<p>…</p>',                       // Leg me meer uit
         voorkennis: [{ naar: '../x/y.html', tekst: 'Naam van het lab', waarom: 'Eén zin waarom dit helpt.' },
                      { stap: 'andere-stap-id', tekst: 'Titel van de stap', waarom: '…' }],
         geen: 'reden waarom deze stap geen knop heeft'   // alleen voor het verslag en de test
       },
       vervolg: [{ naar: '…', tekst: '…', waarom: '…' }]   // getoond bij de laatste stap
     };
     … in de tekenfunctie van Uitleg:
     html += UitlegHulp.html(stap.id, HULP, { titel: stap.t, laatste: true/false, groep: 'stap' });
     // groep: alleen nodig als er meer hulpblokken tegelijk op de pagina staan (zoals in de taallabs)
     UitlegHulp.koppel({ gaNaar: id => … });   // na het tekenen; start animaties in een open vak

   Een animatie in een hulptekst: zet `<div data-uh-anim="naam"></div>` in de tekst en registreer
     UitlegHulp.animaties.naam = { duur: 9000, fasen: 4, naam: 'Wat je ziet', teken: t => ({ svg: '<svg …>', tekst: 'toestand in woorden' }) };
   t loopt van 0 tot 1. De animatie speelt één keer en kan op pauze. Na afloop wordt de afspeelknop *Opnieuw afspelen*. Ze begint pas als ze voor de helft in beeld is
   (besluit JT 27-12-2026, #2473); tot dan staat het eerste beeld er al. Bij "minder beweging" staat ze stil
   en bladert de leerling zelf door de fasen.

   Terugkomen zonder verlies: een link naar een ander lab onthoudt (alleen in sessionStorage van deze browser) bij welke
   stap de leerling was. `UitlegHulp.hervat()` geeft die stap-ID terug als de leerling terugkomt. */
(function () {
  if (window.UitlegHulp) return;
  const SLEUTEL = 'oefenlab_uitleghulp_terug';
  const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const minder = () => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

  const css = `
.uhulp{display:grid;gap:8px;margin-top:10px}
.uhulp .uh-knoppen{display:flex;flex-wrap:wrap;gap:8px}
.uhulp .uh-knop{min-height:44px;border:2px solid var(--line,var(--ol-line,#c9d3e0));background:var(--card,#fff);color:var(--ink,var(--ol-ink,#16233b));border-radius:999px;padding:.3em 1em;font:inherit;font-weight:700;cursor:pointer;display:inline-flex;align-items:center;gap:.45em}
.uhulp .uh-knop:hover{border-color:var(--vak,#1d4fd8)}
.uhulp .uh-knop::before{content:"+";display:inline-grid;place-items:center;width:1.3em;height:1.3em;border-radius:50%;border:2px solid var(--vak,#1d4fd8);color:var(--vak,#1d4fd8);font-weight:700;line-height:1}
.uhulp .uh-knop[aria-expanded="true"]{border-color:var(--vak,#1d4fd8);background:var(--vak-soft,var(--wash,#eef2fb))}
.uhulp .uh-knop[aria-expanded="true"]::before{content:"\\2212";background:var(--vak,#1d4fd8);color:#fff}
.uhulp .uh-vak{border:1px solid var(--line,var(--ol-line,#c9d3e0));border-left:5px solid var(--vak,#1d4fd8);border-radius:10px;background:var(--card,#fff);padding:10px 14px;max-width:68ch;display:grid;gap:8px}
.uhulp .uh-vak[hidden]{display:none}
.uhulp .uh-vak h4{margin:0;font-size:1rem}
.uhulp .uh-vak p,.uhulp .uh-vak ol,.uhulp .uh-vak ul{margin:0}
.uhulp .uh-vak ol,.uhulp .uh-vak ul{padding-left:1.3em}
.uhulp .uh-vak table{border-collapse:collapse;font-variant-numeric:tabular-nums}
.uhulp .uh-vak th,.uhulp .uh-vak td{padding:3px 12px 3px 0;text-align:left;border-bottom:1px solid var(--line,#c9d3e0)}
/* Tabel in een hulptekst: zet hem in <div class="tabelvak">. Hij past dan op een telefoon; lange woorden breken af op een lettergreep. */
.uhulp .tabelvak{overflow-x:auto}
.uhulp .tabelvak th,.uhulp .tabelvak td{overflow-wrap:break-word;hyphens:auto;vertical-align:top}
.uhulp .tabelvak th:first-child,.uhulp .tabelvak td:first-child{hyphens:manual}
.uhulp .uh-som{font-variant-numeric:tabular-nums;background:var(--vak-soft,var(--wash,#eef2fb));border-radius:8px;padding:6px 10px}
.uhulp .uh-link{border-top:2px dashed var(--line,#c9d3e0);padding-top:8px}
.uhulp .uh-link ul{list-style:none;padding:0;display:grid;gap:6px}
.uhulp .uh-link a,.uhulp .uh-stapknop{color:var(--vak,#1d4fd8);font-weight:700;text-decoration:underline;min-height:44px;display:inline-flex;align-items:center;background:none;border:0;padding:0;font:inherit;font-weight:700;cursor:pointer;text-align:left}
.uhulp .uh-vervolg{border:1px solid var(--line,#c9d3e0);border-radius:10px;padding:10px 14px;max-width:68ch;display:grid;gap:6px;background:var(--card,#fff)}
.uhulp .uh-vervolg h4{margin:0;font-size:1rem}
.uhulp .uh-vervolg ul{list-style:none;margin:0;padding:0;display:grid;gap:6px}
.uh-anim{margin:0;display:grid;gap:6px}
.uh-anim .uh-doek{border:1px solid var(--line,#c9d3e0);border-radius:10px;background:#fff;overflow:hidden;max-width:440px}
.uh-anim .uh-doek svg{display:block;width:100%;height:auto}
.uh-anim .uh-bediening{display:flex;flex-wrap:wrap;gap:8px}
.uh-anim .uh-bediening button{min-height:44px;border:2px solid var(--line,#c9d3e0);background:var(--card,#fff);color:var(--ink,#16233b);border-radius:10px;padding:.2em .9em;font:inherit;font-weight:700;cursor:pointer}
.uh-anim .uh-bediening button:hover{border-color:var(--vak,#1d4fd8)}
.uh-anim .uh-bediening [hidden]{display:none}
.uh-anim .uh-bediening button[disabled]{opacity:.5;cursor:default}
.uh-anim figcaption{font-size:.95rem}
.uhulp :focus-visible{outline:3px solid var(--ink,var(--ol-ink,#16233b));outline-offset:2px}`;
  function stijl() {
    if (document.getElementById('uitleghulp-stijl')) return;
    const s = document.createElement('style'); s.id = 'uitleghulp-stijl'; s.textContent = css; document.head.appendChild(s);
  }

  /* ---------- toestand: alleen in het geheugen van deze pagina ---------- */
  const huidig = {};          // groep -> stap-ID die nu getekend is (een pagina mag meer hulpblokken tegelijk tonen)
  let open = {};              // 'stap-id:snap' -> true, zolang die stap in beeld is
  let terug = null;           // { id, titel, doel } als de leerling via een stapknop is weggegaan
  let titels = {};            // stap-ID -> titel, voor de terugknop
  let opties = {};
  const lopend = new Map();   // doek-element -> { stop }

  const linkLi = v => v.stap
    ? `<li><button type="button" class="uh-stapknop" data-uh-stap="${esc(v.stap)}">${esc(v.tekst)}</button><br>${v.waarom}</li>`
    : `<li><a href="${esc(v.naar)}" data-uh-weg>${esc(v.tekst)}</a><br>${v.waarom}</li>`;

  function html(id, hulp, o = {}) {
    stijl();
    const h = (hulp && hulp[id]) || {};
    const groep = o.groep || 'stap';
    if (huidig[groep] !== id) { const oud = huidig[groep]; huidig[groep] = id; if (oud) { delete open[oud + ':snap']; delete open[oud + ':meer']; } }
    if (o.titel) titels[id] = o.titel;
    if (terug && terug.id === id) terug = null;
    const toonTerug = terug && terug.doel === id;
    const nr = String(id).replace(/[^a-z0-9-]/gi, '-');
    const delen = [['snap', 'Ik snap het nog niet'], ['meer', 'Leg me meer uit']].filter(([k]) => h[k]);
    const vervolg = o.laatste && hulp && hulp.vervolg && hulp.vervolg.length ? hulp.vervolg : null;
    if (!delen.length && !vervolg && !toonTerug) return '';
    const knoppen = delen.map(([k, naam]) => `<button type="button" class="uh-knop" data-uh-knop="${k}" aria-expanded="${open[id + ':' + k] ? 'true' : 'false'}" aria-controls="uh-vak-${k}-${nr}">${naam}</button>`).join('');
    const vakken = delen.map(([k, naam]) => `<div class="uh-vak" id="uh-vak-${k}-${nr}" role="region" aria-label="${naam}" ${open[id + ':' + k] ? '' : 'hidden'}>${h[k]}${k === 'snap' && h.voorkennis && h.voorkennis.length ? `<div class="uh-link"><h4>Eerst iets herhalen?</h4><ul>${h.voorkennis.map(linkLi).join('')}</ul></div>` : ''}</div>`).join('');
    return `<div class="uhulp" data-uh="${esc(id)}">${toonTerug ? `<p><button type="button" class="uh-stapknop" data-uh-stap="${esc(terug.id)}" data-uh-terug>← Terug naar: ${esc(terug.titel)}</button></p>` : ''}${knoppen ? `<div class="uh-knoppen">${knoppen}</div>` : ''}${vakken}${vervolg ? `<div class="uh-vervolg"><h4>Waar kun je hierna verder mee?</h4><ul>${vervolg.map(linkLi).join('')}</ul></div>` : ''}</div>`;
  }

  /* ---------- animaties ---------- */
  const animaties = {};
  function stopAlle() { lopend.forEach(a => a.stop()); lopend.clear(); }
  function startIn(vak) {
    vak.querySelectorAll('[data-uh-anim]').forEach(el => {
      if (lopend.has(el)) return;
      const def = animaties[el.dataset.uhAnim]; if (!def) return;
      const stil = minder(), fasen = def.fasen || 4;
      el.innerHTML = `<figure class="uh-anim"><div class="uh-doek" role="img" aria-label="${esc(def.naam || 'Animatie')}"></div>
        <div class="uh-bediening">${stil
          ? '<button type="button" data-a="vorige">← Vorig beeld</button><button type="button" data-a="volgende">Volgend beeld →</button>'
          : '<button type="button" data-a="pauze">Pauzeren</button><button type="button" data-a="opnieuw">Opnieuw</button>'}</div>
        <figcaption aria-live="polite"></figcaption></figure>`;
      const doek = el.querySelector('.uh-doek'), bij = el.querySelector('figcaption');
      let t = 0, pauze = false, raf = 0, vorige = 0, laatsteTekst = '', fase = 0;
      const teken = () => { const r = def.teken(t); doek.innerHTML = r.svg; if (r.tekst !== laatsteTekst) { laatsteTekst = r.tekst; bij.innerHTML = r.tekst; } };
      const knop = a => el.querySelector(`[data-a="${a}"]`);
      const stap = nu => {
        if (!el.isConnected) { stop(); return; }
        if (!pauze && !document.hidden) t = Math.min(1, t + (nu - vorige) / def.duur);
        vorige = nu; teken();
        if (t >= 1) { raf = 0; if (knop('pauze')) { knop('pauze').textContent = 'Opnieuw afspelen'; if (document.activeElement === knop('opnieuw')) knop('pauze').focus(); knop('opnieuw').hidden = true; } return; }
        raf = requestAnimationFrame(stap);
      };
      let kijker = null;   // wacht tot de animatie in beeld komt
      const nietWachten = () => { if (kijker) { kijker.disconnect(); kijker = null; } };
      const begin = () => { nietWachten(); if (!raf) { vorige = performance.now(); raf = requestAnimationFrame(stap); } };
      const stop = () => { nietWachten(); if (raf) cancelAnimationFrame(raf); raf = 0; lopend.delete(el); };
      if (stil) {
        const zet = () => { t = fase / (fasen - 1); teken(); knop('vorige').disabled = fase === 0; knop('volgende').disabled = fase === fasen - 1; };
        knop('vorige').onclick = () => { fase = Math.max(0, fase - 1); zet(); };
        knop('volgende').onclick = () => { fase = Math.min(fasen - 1, fase + 1); zet(); };
        zet();
      } else {
        const opnieuw = () => { t = 0; pauze = false; knop('pauze').textContent = 'Pauzeren'; knop('opnieuw').hidden = false; begin(); };
        knop('pauze').onclick = e => { if (t >= 1) { opnieuw(); return; } pauze = !pauze; e.currentTarget.textContent = pauze ? 'Afspelen' : 'Pauzeren'; };
        knop('opnieuw').onclick = opnieuw;
        teken();
        if ('IntersectionObserver' in window) { kijker = new IntersectionObserver(l => { if (l.some(x => x.intersectionRatio >= .5)) begin(); }, { threshold: .5 }); kijker.observe(doek); }
        else begin();
      }
      lopend.set(el, { stop });
    });
  }
  function stopIn(vak) { vak.querySelectorAll('[data-uh-anim]').forEach(el => { const a = lopend.get(el); if (a) a.stop(); el.innerHTML = ''; }); }

  /* ---------- koppelen: één keer luisteren op de hele pagina ---------- */
  let geluisterd = false;
  /* ?stap=<id> opent die uitlegstap (Presentaties gebruikt dit). Een nummer regelt het lab zelf. */
  let linkStap = null;
  try { linkStap = new URLSearchParams(location.search).get('stap'); if (/^\d*$/.test(linkStap || '')) linkStap = null; } catch (e) { /* geen link */ }
  function koppel(o) {
    if (o) opties = o;
    if (linkStap && opties.gaNaar) { const id = linkStap; linkStap = null; setTimeout(() => opties.gaNaar(id), 0); }
    if (!geluisterd) {
      geluisterd = true;
      document.addEventListener('click', e => {
        const knop = e.target.closest('.uh-knop');
        if (knop) {
          const k = knop.dataset.uhKnop, blok = knop.closest('.uhulp'), vak = document.getElementById(knop.getAttribute('aria-controls'));
          const aan = knop.getAttribute('aria-expanded') !== 'true';
          knop.setAttribute('aria-expanded', String(aan)); vak.hidden = !aan; open[blok.dataset.uh + ':' + k] = aan;
          if (aan) startIn(vak); else stopIn(vak);
          return;
        }
        const stap = e.target.closest('[data-uh-stap]');
        if (stap && opties.gaNaar) {
          const van = stap.closest('.uhulp')?.dataset.uh;
          const isTerug = stap.hasAttribute('data-uh-terug');
          terug = isTerug || !van ? null : { id: van, titel: titels[van] || 'de vorige stap', doel: stap.dataset.uhStap };
          stopAlle(); opties.gaNaar(stap.dataset.uhStap);
          return;
        }
        const weg = e.target.closest('a[data-uh-weg]');
        if (weg) { try { sessionStorage.setItem(SLEUTEL, JSON.stringify({ pad: location.pathname, id: weg.closest('.uhulp')?.dataset.uh, tijd: Date.now() })); } catch (err) { /* zonder opslag werkt de link gewoon */ } }
      });
      /* Komt de leerling terug met de terugknop en staat de pagina er nog, dan is hervatten niet nodig. */
      addEventListener('pageshow', e => { if (e.persisted) { try { sessionStorage.removeItem(SLEUTEL); } catch (err) { /* niets */ } } });
    }
    /* Na opnieuw tekenen: animaties in een vak dat open stond, lopen weer. */
    lopend.forEach((a, el) => { if (!el.isConnected) { a.stop(); } });
    document.querySelectorAll('.uhulp .uh-vak:not([hidden])').forEach(startIn);
  }

  /* Geeft de stap-ID terug waar de leerling was toen hij via een hulplink naar een ander lab ging (hoogstens een uur geleden). */
  /* Anders de stap uit de link: ?tab=uitleg&stap=<stap-ID>. De presentaties openen zo een lab bij de goede stap. */
  function hervat() {
    const q = new URLSearchParams(location.search).get('stap'), uitLink = q && /^[a-z][\w-]*$/i.test(q) ? q : null;
    try {
      const r = JSON.parse(sessionStorage.getItem(SLEUTEL) || 'null');
      if (!r || r.pad !== location.pathname) return uitLink;
      sessionStorage.removeItem(SLEUTEL);
      return r.id && Date.now() - r.tijd < 36e5 ? r.id : uitLink;
    } catch (e) { return uitLink; }
  }

  /* Alles weer dicht: voor een pagina die een ander onderdeel laadt met dezelfde stap-ID's (Grammatica: alles). */
  function sluit() { stopAlle(); open = {}; terug = null; }

  window.UitlegHulp = { html, koppel, hervat, sluit, animaties, start: vak => { stijl(); startIn(vak); } };
})();
