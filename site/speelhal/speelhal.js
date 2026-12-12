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
    if (document.getElementById('draai')) return;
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
  /* Op een aanraakscherm: volledig scherm en liggend vastzetten (werkt op Android; iPhone negeert dit). */
  function groot() {
    try {
      if (!(window.matchMedia && matchMedia('(pointer: coarse)').matches)) return;
      const el = document.documentElement;
      if (!document.fullscreenElement && el.requestFullscreen) {
        el.requestFullscreen().then(() => screen.orientation && screen.orientation.lock && screen.orientation.lock('landscape').catch(() => {})).catch(() => {});
      }
    } catch (e) {}
  }

  /* Grootte van het speelveld. Liggend op een telefoon (lage hoogte): veld links zo groot mogelijk,
     uitleg in een kolom rechts (breedte --zij), knoppen over de onderkant van het veld. */
  function pasAan(c, W, H, info, bed) {
    const de = document.documentElement, vw = de.clientWidth || innerWidth, vh = de.clientHeight || innerHeight;
    let cw, ch;
    if (window.matchMedia && matchMedia('(max-height: 500px)').matches) {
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

  window.Speelhal = { lees, bewaar, instellingen, zet, ranglijst, isRecord, voegToe, minderBeweging, draaiScherm, draaiActief, groot, pasAan };
})();
