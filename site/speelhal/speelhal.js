/* Speelhal — gedeelde hulp voor de verborgen spellen (alleen localStorage, prefix speelhal_).
   Gebruik in een spel:  <script src="../speelhal/speelhal.js"></script>  en dan window.Speelhal.
   Niets wordt naar een server gestuurd. */
(function () {
  'use strict';
  const PREFIX = 'speelhal_';

  function lees(sleutel, standaard) {
    try { const s = localStorage.getItem(sleutel); return s === null ? standaard : JSON.parse(s); } catch (e) { return standaard; }
  }
  function bewaar(sleutel, waarde) {
    try { localStorage.setItem(sleutel, JSON.stringify(waarde)); return true; } catch (e) { return false; }
  }

  /* Instellingen die voor de hele speelhal gelden. */
  const instellingen = Object.assign({ scanlines: true, geluid: false, demo: true }, lees(PREFIX + 'instellingen', {}));
  function zet(naam, waarde) { instellingen[naam] = waarde; bewaar(PREFIX + 'instellingen', instellingen); }

  /* Ranglijst per spel: 10 plekken met drie letters (alleen op dit apparaat). */
  function ranglijst(spel) { return lees(PREFIX + 'records_' + spel, []); }
  function isRecord(spel, score) {
    const r = ranglijst(spel); return score > 0 && (r.length < 10 || score > r[r.length - 1].score);
  }
  function voegToe(spel, letters, score) {
    const naam = String(letters || 'AAA').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 3).padEnd(3, 'A');
    const r = ranglijst(spel); r.push({ naam, score: Math.round(score), datum: new Date().toISOString().slice(0, 10) });
    r.sort((a, b) => b.score - a.score); r.length = Math.min(r.length, 10);
    bewaar(PREFIX + 'records_' + spel, r); return r;
  }

  /* Telefoon rechtop? Vraag om te kantelen (liggend is het speelveld veel groter).
     Zichtbaar zolang <body> de klasse 'speelt' heeft, het scherm smal en staand is en niet voor 'rechtop' is gekozen. */
  function draaiScherm() {
    if (document.getElementById('draai') || window.Speelhal.staand) return;   // staande spellen vragen niet om te draaien
    const st = document.createElement('style');
    st.textContent = '#draai{display:none;position:fixed;inset:0;z-index:20;background:rgba(7,6,15,.95);color:#ecf3ff;' +
      'align-items:center;justify-content:center;text-align:center;padding:24px;font:18px/1.5 "Share Tech Mono",monospace}' +
      '#draai p{margin:10px 0}#draai .t{font:400 16px/1.5 "Press Start 2P",monospace;color:#ffe14d}' +
      '#draai svg{width:120px;height:120px}#draai button{margin-top:14px}' +
      '@media (orientation:portrait) and (max-width:700px){body.speelt:not(.rechtop) #draai{display:flex}}' +
      '@media (prefers-reduced-motion:no-preference){#draai .tel{animation:draai 2.4s ease-in-out infinite;transform-origin:60px 60px}}' +
      '@keyframes draai{0%,25%{transform:rotate(0)}55%,100%{transform:rotate(-90deg)}}';
    document.head.appendChild(st);
    const d = document.createElement('div');
    d.id = 'draai'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-labelledby', 'draaiTitel');
    d.innerHTML = '<div><svg viewBox="0 0 120 120" aria-hidden="true"><g class="tel"><rect x="38" y="14" width="44" height="92" rx="8" fill="none" stroke="#3ee8ff" stroke-width="5"/>' +
      '<circle cx="60" cy="96" r="4" fill="#3ee8ff"/></g></svg><p class="t" id="draaiTitel">DRAAI JE TELEFOON</p>' +
      '<p>Liggend is het speelveld veel groter.</p><button type="button" id="draaiToch">Toch rechtop spelen</button></div>';
    document.body.appendChild(d);
    d.querySelector('#draaiToch').onclick = () => document.body.classList.add('rechtop');
  }
  const draaiActief = () => { const d = document.getElementById('draai'); return !!d && getComputedStyle(d).display !== 'none'; };
  /* Volledig scherm: de gewone Fullscreen-API, en de oudere webkit-schrijfwijze voor iPad.
     iPhone kent geen volledig scherm voor webpagina's; daar helpt alleen 'Zet op beginscherm' (zie beginschermTip). */
  const VS = {
    element: () => document.fullscreenElement || document.webkitFullscreenElement || null,
    kan: () => { const el = document.documentElement; return !!(el.requestFullscreen || el.webkitRequestFullscreen); },
    aan: () => { const el = document.documentElement; try { const r = el.requestFullscreen ? el.requestFullscreen() : el.webkitRequestFullscreen ? el.webkitRequestFullscreen() : null; return r && r.then ? r : Promise.resolve(); } catch (e) { return Promise.reject(e); } },
    uit: () => { try { const r = document.exitFullscreen ? document.exitFullscreen() : document.webkitExitFullscreen ? document.webkitExitFullscreen() : null; return r && r.then ? r : Promise.resolve(); } catch (e) { return Promise.reject(e); } }
  };
  const alsApp = () => !!(navigator.standalone || (window.matchMedia && matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches));
  const isIPhone = () => /iPhone|iPod/.test(navigator.userAgent || '');
  /* iPhone in Safari: eenmalig per bezoek uitleggen hoe je de Speelhal zonder adresbalk speelt. */
  function beginschermTip() {
    if (!isIPhone() || alsApp() || VS.kan()) return;
    try { if (sessionStorage.getItem('speelhal_tipBeginscherm')) return; sessionStorage.setItem('speelhal_tipBeginscherm', '1'); } catch (e) {}
    const d = document.createElement('div');
    d.id = 'tipBeginscherm'; d.setAttribute('role', 'dialog'); d.setAttribute('aria-modal', 'true'); d.setAttribute('aria-labelledby', 'tipKop');
    d.style.cssText = 'position:fixed;inset:0;z-index:20;display:flex;align-items:center;justify-content:center;background:rgba(7,6,15,.88);padding:16px';
    d.innerHTML = '<div style="max-width:420px;background:#14112a;border:2px solid #3ee8ff;border-radius:12px;padding:16px 18px;color:#ecf3ff;font:17px/1.45 \'Atkinson Hyperlegible\',sans-serif">' +
      '<p id="tipKop" style="margin:0 0 8px;font-weight:700;color:#ffe14d">Volledig scherm op een iPhone</p>' +
      '<p style="margin:0 0 8px">Safari laat een webpagina niet het hele scherm vullen. Zo kan het wel:</p>' +
      '<ol style="margin:0 0 8px;padding-left:22px"><li>Tik op <b>Delen</b>: het vierkantje met de pijl omhoog. Zie je dat niet, tik dan eerst op <b>···</b>.</li><li>Kies <b>Zet op beginscherm</b>.</li><li>Open de Speelhal vanaf je beginscherm.</li></ol>' +
      '<p style="margin:0 0 12px;color:#b9c3dd;font-size:15px">Let op: in die app begin je met lege records. Je scores in Safari blijven in Safari.</p>' +
      '<button type="button" style="min-height:44px;padding:6px 18px;border-radius:8px;border:2px solid #ffe14d;background:#ffe14d;color:#07060f;font:700 16px \'Atkinson Hyperlegible\',sans-serif;cursor:pointer">Oké, nu even zo</button></div>';
    const knop = d.querySelector('button'), terug = document.activeElement;
    const sluit = () => { d.remove(); if (terug && terug.focus) terug.focus(); };
    knop.onclick = sluit; d.addEventListener('keydown', e => { if (e.key === 'Escape') sluit(); });
    document.body.appendChild(d); knop.focus();
  }
  /* Op een aanraakscherm: volledig scherm en liggend vastzetten (Android en iPad; iPhone negeert dit). */
  function groot() {
    try {
      if (!(window.matchMedia && matchMedia('(pointer: coarse)').matches)) return;
      if (!VS.element() && VS.kan()) {
        VS.aan().then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock(window.Speelhal.staand ? 'portrait' : 'landscape').catch(() => {})).catch(() => {});
      }
    } catch (e) {}
  }

  /* Volledig scherm: verbergt de uitleg (#info), het speelveld wordt zo groot mogelijk en de knoppen liggen over de onderkant.
     Gebruikt ook de Fullscreen-API waar die bestaat (niet op iPhone; daar werkt alleen het verbergen). Keuze wordt onthouden. */
  let laatste = null;
  function volKnop(bed) {
    if (document.getElementById('volKnop')) return;
    const st = document.createElement('style');
    st.textContent = '#volKnop{position:fixed;top:8px;right:8px;z-index:6;min-width:44px;' + '}.bediening #volKnop{position:static;' + '}#volKnop{min-height:44px;padding:4px 10px;border-radius:8px;' +
      'border:2px solid #3ee8ff;background:rgba(7,6,15,.7);color:#ecf3ff;font:700 14px/1 "Atkinson Hyperlegible",sans-serif;cursor:pointer;display:none}' +
      'body.speelt #volKnop,body.vol #volKnop{display:block}#volKnop:focus-visible{outline:3px solid #ffe14d;outline-offset:2px}' +
      'body.vol #info{display:none!important}' +
      'body.vol #veld{position:fixed!important;left:50%!important;top:50%!important;right:auto!important;transform:translate(-50%,-50%)!important;margin:0!important}' +
      'body.vol .bediening{position:fixed!important;left:0!important;right:0!important;bottom:0!important;z-index:5;padding:4px!important;pointer-events:none;background:none!important}' +
      'body.vol .bediening button,body.vol .bediening input,body.vol .bediening label{pointer-events:auto}' +
      'body.vol .bediening button{background:rgba(7,6,15,.6)}' +
      /* liggend, volledig scherm: knoppen in de zwarte stroken links en rechts van het veld, niet erover */
      'body.vol.zijknop .bediening{top:0!important;display:grid!important;grid-template-columns:var(--zijB) 1fr var(--zijB);grid-auto-flow:row dense;' +
      'align-content:center;gap:8px 0;padding:6px 4px!important}' +
      'body.vol.zijknop .bediening>*{width:calc(var(--zijB) - 10px);min-width:0!important;margin:0 auto!important;white-space:normal;line-height:1.1}' +
      'body.vol.zijknop .bediening>.kant-l{grid-column:1}body.vol.zijknop .bediening>.kant-r{grid-column:3}' +
      'body.vol.zijknop .bediening button{font-size:min(10px,3vh)!important;letter-spacing:0;padding-left:2px;padding-right:2px}';
    document.head.appendChild(st);
    const k = document.createElement('button');
    k.id = 'volKnop'; k.type = 'button';
    const tekst = () => { const v = document.body.classList.contains('vol'); k.textContent = v ? '✕ Klein' : '⛶ Groot'; k.setAttribute('aria-pressed', String(v)); k.setAttribute('aria-label', v ? 'Volledig scherm uit: uitleg weer tonen' : 'Volledig scherm: alleen het spel, zonder uitleg'); };
    const zetVol = (v) => {
      document.body.classList.toggle('vol', v); zet('vol', v); tekst();
      try {
        const el = document.documentElement;
        if (v && !VS.element() && VS.kan()) VS.aan().catch(() => {});
        if (!v && VS.element()) VS.uit().catch(() => {});
        if (v) beginschermTip();
      } catch (e) {}
      if (laatste) pasAan(...laatste);
      setTimeout(() => { if (laatste) pasAan(...laatste); dispatchEvent(new Event('resize')); }, 250);
    };
    k.onclick = () => zetVol(!document.body.classList.contains('vol'));
    const naWissel = () => { if (!VS.element() && document.body.classList.contains('vol') && laatste) setTimeout(() => pasAan(...laatste), 100); };
    document.addEventListener('fullscreenchange', naWissel); document.addEventListener('webkitfullscreenchange', naWissel);
    (bed || document.body).appendChild(k);   // in de knoppenbalk van het spel, anders rechtsboven
    if (instellingen.vol) document.body.classList.add('vol');
    tekst();
  }

  /* Verdeelt de knoppen over twee stroken: pijltjes (en data-kant="links") links, de rest rechts.
     Past het niet in de hoogte, dan blijven de knoppen gewoon onderin liggen. */
  const PIJL = /^[\s◀▶▲▼⟲⟳←→↑↓]+$/;
  function zijKnoppen(bed, vh) {
    let l = 0, r = 0;
    [...bed.children].forEach(el => {
      const links = el.dataset.kant ? el.dataset.kant === 'links' : (el.tagName === 'BUTTON' && el.id !== 'volKnop' && PIJL.test(el.textContent));
      el.classList.toggle('kant-l', links); el.classList.toggle('kant-r', !links);
      if (!el.hidden) { if (links) l++; else r++; }
    });
    return Math.max(l, r) * 52 + 12 <= vh;
  }

  /* Grootte van het speelveld. Liggend op een telefoon (lage hoogte): veld links zo groot mogelijk,
     uitleg in een kolom rechts (breedte --zij), knoppen over de onderkant van het veld. */
  /* Liggend op een telefoon: de knoppen onderin de kolom rechts, onder de uitleg, in plaats van over het speelveld.
     Zo blijft het hele veld zichtbaar en zit de duim rechts op de knoppen. (Was eerst alleen zo bij Breukenbouwer.) */
  const KNOP_STIJL = { left: 'auto', right: '0', width: 'var(--zij, 170px)', gap: '4px', padding: '6px', background: '#07060f', borderLeft: '1px solid #3a3160' };
  function knoppenRechts(bed, info, aan) {
    if (!bed) return;
    for (const k in KNOP_STIJL) bed.style[k] = aan ? KNOP_STIJL[k] : '';
    // twee knoppen naast elkaar (smal), zodat er boven de knoppen ruimte blijft voor de uitleg
    [...bed.children].forEach(el => { if (el.tagName !== 'BUTTON') return; el.style.flex = aan ? '1 1 calc(50% - 2px)' : ''; el.style.minWidth = aan ? '0' : ''; el.style.paddingLeft = el.style.paddingRight = aan ? '4px' : ''; el.style.fontSize = '';
      if (aan && el.textContent.trim().length > 5) el.style.fontSize = /Press Start/.test(getComputedStyle(el).fontFamily) ? '9px' : '13px'; });
    if (info && info.style) info.style.paddingBottom = aan ? (bed.offsetHeight + 8) + 'px' : '';
  }
  function pasAan(c, W, H, info, bed) {
    laatste = [c, W, H, info, bed]; volKnop(bed);
    const de = document.documentElement, vw = de.clientWidth || innerWidth, vh = de.clientHeight || innerHeight;
    let cw, ch;
    document.body.classList.remove('zijknop');
    const liggend = !document.body.classList.contains('vol') && !window.Speelhal.staand && window.matchMedia && matchMedia('(max-height: 500px)').matches;
    knoppenRechts(bed, info, liggend);
    if (document.body.classList.contains('vol')) {
      de.style.setProperty('--zij', '0px'); de.style.setProperty('--veldtop', '0px');
      const s = Math.min(vw / W, vh / H); cw = W * s; ch = H * s;
      if (bed && vw > vh && zijKnoppen(bed, vh)) {
        // houd links en rechts minstens 76 px vrij voor de knoppen; het veld wordt zo nodig iets kleiner
        const vrij = Math.max(76, (vw - cw) / 2);
        if ((vw - cw) / 2 < 76) { cw = vw - 152; ch = cw * H / W; }
        de.style.setProperty('--zijB', Math.floor(vrij) + 'px'); document.body.classList.add('zijknop');
      }
    } else if (window.matchMedia && matchMedia('(max-height: 500px)').matches) {
      ch = vh; cw = ch * W / H; let zij = vw - cw;
      if (zij < 170) { zij = 170; cw = vw - zij; ch = cw * H / W; }
      de.style.setProperty('--zij', Math.floor(zij) + 'px');
      de.style.setProperty('--veldtop', Math.max(0, Math.floor((vh - ch) / 2)) + 'px');
    } else {
      de.style.removeProperty('--zij'); de.style.removeProperty('--veldtop');
      const bh = ((bed && bed.offsetHeight) || 60) + ((info && info.offsetHeight) || 70);
      const s = Math.min(vw / W, (vh - bh - 8) / H); cw = W * s; ch = H * s;
    }
    c.style.width = Math.floor(cw) + 'px'; c.style.height = Math.floor(ch) + 'px';
  }

  const minderBeweging = () => !!(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

  /* Korte arcadeklanken, in code gemaakt (niets van buiten). Alleen als geluid aan staat; standaard uit.
     soort: tik (invoer), raak (treffer; n = toonhoogte in halve tonen, bv. de combo), goed, bijna, fout, start, record. */
  let ac = null, meester = null;
  function klank(soort, n) {
    if (!instellingen.geluid) return;
    try {
      if (!ac) { ac = new (window.AudioContext || window.webkitAudioContext)(); meester = ac.createGain(); meester.gain.value = 0.16; meester.connect(ac.destination); }
      if (ac.state === 'suspended') ac.resume();
    } catch (e) { return; }
    const t0 = ac.currentTime;
    const toon = (f, d, type, vol, f2, na) => {
      const o = ac.createOscillator(), gn = ac.createGain(), t = t0 + (na || 0);
      o.type = type || 'square'; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + d);
      gn.gain.setValueAtTime(vol || 0.5, t); gn.gain.exponentialRampToValueAtTime(0.001, t + d);
      o.connect(gn); gn.connect(meester); o.start(t); o.stop(t + d + 0.02);
    };
    const k = Math.max(0, Math.min(24, n || 0));
    if (soort === 'tik') toon(880, 0.04, 'square', 0.25);
    else if (soort === 'raak') toon(392 * Math.pow(2, k / 12), 0.09, 'square', 0.4);
    else if (soort === 'goed') { toon(523, 0.08, 'square', 0.4); toon(784, 0.14, 'square', 0.4, null, 0.08); }
    else if (soort === 'bijna') toon(330, 0.16, 'triangle', 0.5, 280);
    else if (soort === 'fout') toon(196, 0.3, 'sawtooth', 0.35, 98);
    else if (soort === 'start') { [392, 523, 659].forEach((f, i) => toon(f, 0.08, 'square', 0.35, null, i * 0.07)); }
    else if (soort === 'record') { [523, 659, 784, 1047].forEach((f, i) => toon(f, 0.1, 'square', 0.35, null, i * 0.09)); }
  }
  /* Knop "Geluid: uit/aan" (geldt voor de hele speelhal). */
  function geluidKnop(knop) {
    if (!knop) return;
    const zetTekst = () => { knop.setAttribute('aria-pressed', String(!!instellingen.geluid)); knop.textContent = instellingen.geluid ? 'Geluid: aan' : 'Geluid: uit'; };
    knop.addEventListener('click', () => { zet('geluid', !instellingen.geluid); zetTekst(); klank('tik'); });
    zetTekst();
  }

  window.Speelhal = { staand: false, lees, bewaar, instellingen, zet, ranglijst, isRecord, voegToe, minderBeweging, draaiScherm, draaiActief, groot, pasAan, klank, geluidKnop };
})();
