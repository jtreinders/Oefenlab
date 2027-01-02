/* Een deel van het beeld van een lab op een dia: een tabel, een reeks staven of een schema van gewone html.
   index.html toont standaard één tekening (svg of canvas). Staat bij het beeld deel:'.vgl,.vt', dan komen precies die
   onderdelen uit de viewer-card op de dia, samen zo groot als past. Zie dias/LEESMIJ.txt. */
(function () {
  'use strict';
  const BREED = 560;   /* de breedte die zo'n vak in het lab ook heeft */

  /* Laat alleen de gekozen onderdelen staan en schaal ze naar de dia. hoogte() geeft de ruimte op de dia, of 0 als die vrij is. */
  function toon(f, deel, hoogte) {
    const d = f.contentDocument, eerste = d.querySelector(deel);
    if (!eerste) return null;
    /* oudere labs, zoals Cellen, hebben geen viewer-card: neem dan het vak om het beeld */
    const kaart = d.querySelector('.viewer-card') || eerste.parentElement, els = [...kaart.querySelectorAll(deel)];
    if (!els.length) return null;
    for (let e = kaart; e !== d.body; e = e.parentElement) {
      [...e.parentElement.children].forEach(x => { if (x !== e) x.style.setProperty('display', 'none', 'important'); });
    }
    const plat = (e, extra) => Object.entries(Object.assign({ height: 'auto', 'min-height': '0', 'max-height': 'none', overflow: 'visible', position: 'relative', inset: 'auto' }, extra)).forEach(([k, w]) => e.style.setProperty(k, w, 'important'));
    (function snoei(e) {
      [...e.children].forEach(x => {
        if (els.includes(x)) plat(x, {});
        else if (els.some(k => x.contains(k))) snoei(x);
        /* een bewegend vat uit beeld zetten, niet weghalen: anders staat de grafiek die erbij hoort stil */
        else if (x.matches('canvas') || x.querySelector('canvas')) [['position', 'absolute'], ['left', '-9999px'], ['visibility', 'hidden']].forEach(([k, w]) => x.style.setProperty(k, w, 'important'));
        else x.style.setProperty('display', 'none', 'important');
      });
    })(kaart);
    /* Een tekening die in het lab een vast vak vult, krijgt hier de hoogte die bij de tekening past. */
    els.forEach((e, i) => {
      if (e.matches('svg')) e.style.setProperty('min-width', '0', 'important');
      if (i) e.style.setProperty('margin-top', '10px', 'important');
      const t = [...e.querySelectorAll('svg[viewBox]')].filter(x => !x.parentElement.closest('svg')), v = t.length === 1 && t[0].viewBox.baseVal;
      if (v && !e.textContent.replace(t[0].textContent, '').trim()) e.style.setProperty('height', Math.min(230, Math.round(BREED * v.height / v.width)) + 'px', 'important');
    });
    const voor = new Set();
    els.forEach(k => { for (let e = k.parentElement; e !== d.body; e = e.parentElement) voor.add(e); });
    voor.forEach(e => plat(e, { display: 'block', margin: '0', padding: '0', border: '0', 'box-shadow': 'none', width: 'auto', 'max-width': 'none', 'aspect-ratio': 'auto' }));
    const st = d.createElement('style');
    st.textContent = `html,body{background:none!important;min-height:0!important;overflow:hidden!important}body{margin:0!important;height:auto!important;padding:8px!important;display:block!important;box-sizing:border-box!important;width:${BREED}px!important}`;
    d.head.appendChild(st);
    const maat = () => {
      f.contentWindow.scrollTo(0, 0);   /* het lab kan op een smal scherm naar de uitleg gescrold zijn */
      const h = d.body.offsetHeight, vrij = hoogte ? hoogte() : 0;
      let k = f.clientWidth / BREED;
      if (vrij > 120) k = Math.min(k, vrij / h);
      d.body.style.transformOrigin = '0 0';
      d.body.style.transform = `translateX(${Math.max(0, (f.clientWidth - BREED * k) / 2)}px) scale(${k})`;
      f.style.height = Math.ceil(h * k) + 'px';
    };
    maat();
    new ResizeObserver(maat).observe(d.body);
    d.addEventListener('scroll', () => f.contentWindow.scrollTo(0, 0));
    return { kaart, vak: d.body, maat };
  }

  /* Hetzelfde deel als stilstaand plaatje, voor PowerPoint: vlakken, randen, tekst en tekeningen op hun plek. */
  async function plaat(f, M, esc) {
    const w = f.contentWindow, d = f.contentDocument, uit = [];
    d.body.style.transform = 'none';
    const r = d.body.getBoundingClientRect(), leeg = 'rgba(0, 0, 0, 0)';
    const beeld = (png, q) => uit.push(`<image href="${png}" x="${q.left - r.left}" y="${q.top - r.top}" width="${q.width}" height="${q.height}"/>`);
    async function teken(e) {
      const s = w.getComputedStyle(e), q = e.getBoundingClientRect();
      if (s.display === 'none' || s.visibility === 'hidden' || +s.opacity < 0.1) return;
      if (e.tagName.toLowerCase() === 'svg') {
        /* een foto in de tekening staat naast het lab, niet naast de presentatie */
        e.querySelectorAll('image').forEach(i => { const h = i.getAttribute('href') || i.getAttribute('xlink:href'); if (h) i.setAttribute('href', new URL(h, d.baseURI).href); });
        if (q.width) beeld(await M.svgPng(e, q.width, q.height, 'Arial,sans-serif'), q);
        return;
      }
      if (e.tagName === 'CANVAS') { if (q.width) beeld(e.toDataURL('image/png'), q); return; }
      if (e.tagName === 'IMG') {
        const c = document.createElement('canvas'); c.width = e.naturalWidth; c.height = e.naturalHeight;
        c.getContext('2d').drawImage(e, 0, 0); beeld(c.toDataURL('image/png'), q); return;
      }
      if (q.width && q.height && e !== d.body) {
        const x = q.left - r.left, y = q.top - r.top;
        const randen = ['Top', 'Right', 'Bottom', 'Left'].map(k => s['border' + k + 'Style'] === 'none' ? 0 : parseFloat(s['border' + k + 'Width']));
        const rond = randen.every(b => b > 0);
        if (s.backgroundColor !== leeg || rond) uit.push(`<rect x="${x}" y="${y}" width="${q.width}" height="${q.height}" rx="${parseFloat(s.borderTopLeftRadius) || 0}" fill="${s.backgroundColor === leeg ? 'none' : s.backgroundColor}"${rond ? ` stroke="${s.borderTopColor}" stroke-width="${randen[0]}"` : ''}/>`);
        if (!rond) [[x, y, q.width, randen[0], s.borderTopColor], [x + q.width - randen[1], y, randen[1], q.height, s.borderRightColor], [x, y + q.height - randen[2], q.width, randen[2], s.borderBottomColor], [x, y, randen[3], q.height, s.borderLeftColor]]
          .forEach(([a, b, c, h, kleur]) => { if (c && h && kleur !== leeg) uit.push(`<rect x="${a}" y="${b}" width="${c}" height="${h}" fill="${kleur}"/>`); });
      }
      for (const n of e.childNodes) {
        if (n.nodeType === 1) await teken(n);
        else if (n.nodeType === 3 && n.data.trim()) {
          /* per regel, zoals de browser de tekst afbreekt */
          const regels = [];
          for (const m of n.data.matchAll(/\S+/g)) {
            const g = d.createRange(); g.setStart(n, m.index); g.setEnd(n, m.index + m[0].length);
            const b = g.getBoundingClientRect(), v = regels[regels.length - 1];
            if (v && Math.abs(v.top - b.top) < 3) { v.t += ' ' + m[0]; v.right = b.right; } else regels.push({ t: m[0], left: b.left, right: b.right, top: b.top, bottom: b.bottom });
          }
          regels.forEach(l => uit.push(`<text x="${(l.left + l.right) / 2 - r.left}" y="${(l.top + l.bottom) / 2 - r.top}" textLength="${l.right - l.left}" lengthAdjust="spacingAndGlyphs" style="text-anchor:middle;dominant-baseline:central;font-family:Arial,sans-serif;font-size:${parseFloat(s.fontSize)}px;font-weight:${s.fontWeight};fill:${s.color}">${esc(s.textTransform === 'uppercase' ? l.t.toUpperCase() : l.t)}</text>`));
        }
      }
    }
    await teken(d.body);
    return { viewBox: `0 0 ${Math.round(r.width)} ${Math.round(r.height)}`, svg: uit.join('') };
  }
  window.LabDeel = { toon, plaat };
})();
