/* Presentaties – de gekozen dia's als PowerPoint-bestand, gemaakt in de browser (zonder server).
   Werkwijze: elke dia wordt onzichtbaar opgemaakt op 1280 × 720 px (= een PowerPoint-dia van 16:9)
   in Arial. De plek en grootte van elk blok worden gemeten en als los, bewerkbaar tekstvak, tabel
   of plaatje in de dia gezet. Past een dia niet, dan wordt de letter kleiner.
   - titels, tekst, opsommingen, sommen en tabellen blijven tekst (met sub- en superscript);
   - grafieken en tekeningen worden een scherp plaatje met alternatieve tekst;
   - een bewegend beeld uit een lab wordt een plaatje met een link; een heel live lab wordt een link;
   - stap voor stap tonen bestaat in PowerPoint niet: alles staat meteen op de dia. Het antwoord
     op een vraag komt op een eigen, volgende dia en in de notities, alleen als de gebruiker
     "Antwoorden opnemen" kiest.
   Gebruikt PptxGenJS 4.0.1 uit lib/ (lokaal, MIT-licentie); die wordt pas geladen bij een klik.
   Het omzetten van svg naar PNG volgt dezelfde aanpak als ../toetslab/word.js. */
(function () {
  'use strict';
  const LIB = 'lib/pptxgen.bundle.js';
  const W = 1280, H = 720, PX = 96;           // 1280 px = 13,333 inch
  const ONDER = 52;                            // ruimte voor de voetregel
  const FONT = 'Arial', SITE = 'https://jtreinders.nl/presentatielab/';
  const LETTERS = [28, 26, 24, 22, 20, 18, 16, 15, 14, 13, 12];   // lettergrootte van de dia in px, van groot naar klein
  const TITELNAAM = 'Titel van de dia';
  let laden = null;

  function laadLib() {
    if (window.PptxGenJS) return Promise.resolve(window.PptxGenJS);
    if (!laden) laden = new Promise((ok, fout) => {
      const s = document.createElement('script');
      s.src = LIB;
      s.onload = () => ok(window.PptxGenJS);
      s.onerror = () => { laden = null; s.remove(); fout(new Error('PptxGenJS niet geladen')); };
      document.head.appendChild(s);
    });
    return laden;
  }

  /* ---------- opmaak van de onzichtbare dia ---------- */
  const CSS = `
.pptx-host{position:absolute;left:-20000px;top:0;width:${W}px;height:${H}px;overflow:hidden;background:#fff;color:#16233b;text-align:left}
.pptx-host .dia{box-sizing:border-box;width:${W}px;height:${H}px;max-width:none;margin:0;padding:40px 60px ${ONDER}px;
  font-family:Arial,"Liberation Sans",Helvetica,sans-serif;font-size:var(--pf);line-height:1.38;overflow:visible}
.pptx-host .dia h2{text-wrap:wrap;line-height:1.15;max-width:none;margin-bottom:.5em}
.pptx-host .dia-sectie .groot{text-wrap:wrap}
.pptx-host .dia-sectie{min-height:100%}
.pptx-host .dia-body.twee{grid-template-columns:minmax(0,1fr) minmax(0,1.15fr);gap:1.5em;align-items:start}
.pptx-host .dia-body.twee.met-lab{grid-template-columns:minmax(0,.9fr) minmax(0,1.3fr)}
.pptx-host .grafiek{max-height:calc(var(--pf) * 19)}
.pptx-host .figuur{max-height:calc(var(--pf) * 18)}
.pptx-host .figuur.breed{max-height:calc(var(--pf) * 10)}
.pptx-host svg text{font-family:Arial,"Liberation Sans",Helvetica,sans-serif}
.pptx-host .tabelwrap{overflow:visible}
.pptx-host .dtabel th,.pptx-host .dtabel td{line-height:1.25;padding:.25em .7em}
.pptx-host table.pptx-som{border-collapse:collapse}
.pptx-host table.pptx-som td{padding:.12em 1.1em .12em 0;vertical-align:baseline;line-height:1.25;border:0}
.pptx-host table.pptx-som .som-eq{font-weight:700;font-size:1.12em;white-space:nowrap}
.pptx-host table.pptx-som .som-bew{font-weight:700;color:var(--vak);white-space:nowrap;min-width:0}
.pptx-host table.pptx-som .som-uit{color:var(--ol-soft);font-size:.78em}
.pptx-host table.pptx-som td[colspan].som-uit{padding-bottom:.5em}
.pptx-host .vraagbox .ol-feedback{font-size:.9em}
.pptx-host .ol-feedback .ol-fb-icon{font-size:1em;line-height:1.38}
.pptx-host .dia-lab,.pptx-host .pptx-live{font-size:.75em;margin:.8em 0 0}
.pptx-host .dia-lab a,.pptx-host .live a{font-size:1em}
.pptx-host .klasopties{margin:0;gap:.25em}
.pptx-host .klasopties li{padding:.2em .6em}
.pptx-host .klasopties li>span{flex:1}
.pptx-host .dia ol.doelen{max-width:none;padding-left:2em}
.pptx-host .pptx-tweekolom{display:grid;grid-template-columns:1fr 1fr;gap:0 2.5em;align-items:start}
.pptx-host .klasgoed{border-color:var(--ol-good,#17703f);border-width:2px}
`;

  /* ---------- hulpjes ---------- */
  const inch = px => Math.round(px / PX * 1000) / 1000;
  const pt = px => Math.round(px * 0.75 * 10) / 10;
  const getal = v => parseFloat(v) || 0;
  function hex(kleur) {
    const m = String(kleur).match(/rgba?\(\s*([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)(?:[,/ ]+([\d.]+%?))?/);
    if (!m) return null;
    const a = m[4] == null ? 1 : m[4].endsWith('%') ? parseFloat(m[4]) / 100 : parseFloat(m[4]);
    if (a === 0) return null;
    /* een doorschijnende kleur ligt op wit */
    return [m[1], m[2], m[3]].map(v => Math.round(255 - (255 - v) * a).toString(16).padStart(2, '0')).join('').toUpperCase();
  }
  const zichtbaar = (el, cs) => cs.display !== 'none' && cs.visibility !== 'hidden';
  const isBlokweergave = d => /^(block|grid|flex|list-item|table|flow-root)/.test(d);
  function alleenTekst(el) {
    for (const k of el.children) {
      if (k.localName === 'svg' || k.localName === 'table' || k.localName === 'ul' || k.localName === 'ol') return false;
      if (isBlokweergave(getComputedStyle(k).display)) return false;
    }
    return true;
  }

  /* ---------- beeld naar PNG (zoals in ../toetslab/word.js) ---------- */
  const STIJL = ['fill', 'fill-opacity', 'fill-rule', 'stroke', 'stroke-width', 'stroke-opacity', 'stroke-dasharray', 'stroke-linecap',
    'stroke-linejoin', 'opacity', 'display', 'visibility', 'font-family', 'font-size', 'font-weight', 'font-style', 'text-anchor',
    'dominant-baseline', 'letter-spacing', 'paint-order', 'vector-effect', 'marker-start', 'marker-mid', 'marker-end'];
  const dataUrl = async url => {
    const r = await fetch(url);
    if (!r.ok) throw new Error('beeld ' + url);
    const b = await r.blob();
    return new Promise((ok, fout) => { const f = new FileReader(); f.onload = () => ok(f.result); f.onerror = fout; f.readAsDataURL(b); });
  };
  const laadBeeld = src => new Promise((ok, fout) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => fout(new Error('beeld')); i.src = src; });
  async function svgPng(svg, w, h, letter) {   /* letter: lettertype in het plaatje (een eigen lettertype laadt daar niet) */
    const kopie = svg.cloneNode(true), van = [svg, ...svg.querySelectorAll('*')], naar = [kopie, ...kopie.querySelectorAll('*')];
    van.forEach((el, i) => {
      const cs = getComputedStyle(el);
      naar[i].setAttribute('style', STIJL.map(p => p + ':' + (letter && p === 'font-family' ? letter : cs.getPropertyValue(p))).join(';'));
    });
    kopie.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    kopie.setAttribute('width', w); kopie.setAttribute('height', h);
    kopie.removeAttribute('class');
    for (const im of kopie.querySelectorAll('image')) {
      const href = im.getAttribute('href') || im.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
      if (href && !href.startsWith('data:')) im.setAttribute('href', await dataUrl(href));
    }
    const beeld = await laadBeeld('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(kopie)));
    const schaal = Math.min(3, 2000 / Math.max(w, h));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * schaal)); c.height = Math.max(1, Math.round(h * schaal));
    const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(beeld, 0, 0, c.width, c.height);
    const png = c.toDataURL('image/png');   /* een foto wordt als jpeg veel kleiner */
    return png.length > 600000 ? c.toDataURL('image/jpeg', .9) : png;
  }

  /* ---------- tekst met opmaak: van HTML naar stukjes voor PowerPoint ---------- */
  function stukjes(el, basisPx) {
    const uit = [];
    let spatie = true, breuk = false;
    const loop = (node, o) => {
      for (const n of node.childNodes) {
        if (n.nodeType === 3) {
          let t = n.nodeValue.replace(/[ \t\r\n]+/g, ' ');
          if (spatie) t = t.replace(/^ /, '');
          if (!t) continue;
          spatie = t.endsWith(' ');
          const opt = Object.assign({}, o);
          if (breuk) { opt.softBreakBefore = true; breuk = false; }
          uit.push({ text: t, options: opt });
          continue;
        }
        if (n.nodeType !== 1) continue;
        const tag = n.localName;
        if (tag === 'br') { breuk = true; spatie = true; continue; }
        if (tag === 'style' || tag === 'script' || tag === 'button') continue;
        const cs = getComputedStyle(n);
        if (!zichtbaar(n, cs)) continue;
        const p = Object.assign({}, o);
        p.bold = parseInt(cs.fontWeight, 10) >= 600;
        p.italic = cs.fontStyle === 'italic';
        const kleur = hex(cs.color); if (kleur) p.color = kleur;
        if (tag === 'sub') { p.subscript = true; delete p.superscript; }
        else if (tag === 'sup') { p.superscript = true; delete p.subscript; }
        else p.fontSize = pt(getal(cs.fontSize));
        if (tag === 'u') p.underline = { style: 'sng' };
        if (tag === 'a' && n.getAttribute('href')) {
          try {
            const url = new URL(n.getAttribute('href'), SITE);
            if (url.protocol === 'https:') { p.hyperlink = { url: url.href }; p.underline = { style: 'sng' }; }
          } catch (e) { /* geen geldige link: dan gewone tekst */ }
        }
        loop(n, p);
      }
    };
    const cs = getComputedStyle(el);
    loop(el, { bold: parseInt(cs.fontWeight, 10) >= 600, italic: cs.fontStyle === 'italic', color: hex(cs.color) || '16233B', fontSize: pt(basisPx || getal(cs.fontSize)) });
    if (uit.length) uit[uit.length - 1].text = uit[uit.length - 1].text.replace(/ $/, '');
    return uit.filter(s => s.text !== '');
  }

  /* ---------- één dia: meten en in PowerPoint zetten ---------- */
  function maakPasser(host) {
    const o = host.getBoundingClientRect();
    return el => { const r = el.getBoundingClientRect(); return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height }; };
  }
  function vakOpties(r) { return { x: inch(r.x), y: inch(r.y), w: inch(r.w), h: inch(r.h) }; }
  const regelafstand = cs => {
    const lh = getal(cs.lineHeight), fs = getal(cs.fontSize);
    return lh && fs ? Math.max(0.85, Math.round(lh / fs / 1.149 * 100) / 100) : 1.2;
  };

  async function zetDia(pptx, slide, dia, plek, rapport) {
    const kleurVak = hex(getComputedStyle(dia).getPropertyValue('--vak').trim() ? getComputedStyle(document.body).getPropertyValue('--vak') : '') || rapport.kleur;

    function decor(el, cs, r) {
      const vul = hex(cs.backgroundColor);
      const bt = getal(cs.borderTopWidth), bl = getal(cs.borderLeftWidth);
      const rond = getal(cs.borderTopLeftRadius) > 0;
      if (!vul && !bt && !bl) return;
      const o = Object.assign(vakOpties(r), { fill: vul ? { color: vul } : { type: 'none' }, line: bt ? { color: hex(cs.borderTopColor) || 'C6CFDC', width: pt(bt) } : { type: 'none' } });
      if (rond) o.rectRadius = 0.06;
      slide.addShape(rond ? pptx.ShapeType.roundRect : pptx.ShapeType.rect, o);
      if (!bt && bl) slide.addShape(pptx.ShapeType.rect, { x: inch(r.x), y: inch(r.y), w: inch(bl), h: inch(r.h), fill: { color: hex(cs.borderLeftColor) || kleurVak }, line: { type: 'none' } });
    }
    function binnen(cs, r) {
      const l = getal(cs.paddingLeft) + getal(cs.borderLeftWidth), t = getal(cs.paddingTop) + getal(cs.borderTopWidth);
      const re = getal(cs.paddingRight) + getal(cs.borderRightWidth), b = getal(cs.paddingBottom) + getal(cs.borderBottomWidth);
      return { x: r.x + l, y: r.y + t, w: Math.max(8, r.w - l - re), h: Math.max(4, r.h - t - b) };
    }
    function tekstvak(el, cs, r, extra) {
      const runs = stukjes(el);
      if (!runs.length) return;
      const b = binnen(cs, r);
      /* iets ruimer dan gemeten: PowerPoint breekt regels net anders af dan de browser */
      const ruim = el.closest('.vraagbox, .regel, .klasopties') ? 0 : Math.min(b.w * 0.03, Math.max(0, W - 40 - (b.x + b.w)));
      const o = Object.assign({ x: inch(b.x), y: inch(b.y), w: inch(b.w + ruim), h: inch(b.h), margin: 0, valign: 'top', fontFace: FONT, lang: 'nl-NL',
        lineSpacingMultiple: regelafstand(cs), align: /center/.test(cs.textAlign) ? 'center' : 'left', fit: 'none', wrap: true }, extra);
      slide.addText(runs, o);
      rapport.tekst++;
    }
    function lijst(el, cs, r) {
      const genummerd = el.localName === 'ol';
      const items = [...el.children].filter(li => li.localName === 'li' && zichtbaar(li, getComputedStyle(li)));
      const runs = [];
      const tussen = items.length > 1 ? Math.max(0, plek(items[1]).y - (plek(items[0]).y + plek(items[0]).h)) : 0;
      const inspring = getal(cs.paddingLeft);
      items.forEach((li, i) => {
        const deel = stukjes(li);
        if (!deel.length) return;
        deel[0].options = Object.assign({}, deel[0].options, { bullet: genummerd ? { type: 'number', indent: pt(inspring), numberStartAt: el.start || 1 } : { indent: pt(inspring) }, paraSpaceAfter: i < items.length - 1 ? pt(tussen) : 0 });
        deel[deel.length - 1].options = Object.assign({}, deel[deel.length - 1].options, { breakLine: i < items.length - 1 });
        runs.push(...deel);
      });
      if (!runs.length) return;
      const ruim = Math.min(r.w * 0.03, Math.max(0, W - 40 - (r.x + r.w)));
      slide.addText(runs, { x: inch(r.x), y: inch(r.y), w: inch(r.w + ruim), h: inch(r.h), margin: 0, valign: 'top', fontFace: FONT, lang: 'nl-NL',
        lineSpacingMultiple: regelafstand(getComputedStyle(items[0])), fit: 'none', wrap: true });
      rapport.tekst++;
    }
    function tabel(el, r) {
      const rijen = [...el.rows];
      if (!rijen.length) return;
      const eerste = [...rijen.reduce((a, b) => b.cells.length > a.cells.length ? b : a).cells];
      const colW = eerste.map(c => inch(plek(c).w));
      const rowH = rijen.map(tr => inch(plek(tr).h));
      const data = rijen.map(tr => [...tr.cells].map(c => {
        const cs = getComputedStyle(c), rand = getal(cs.borderTopWidth);
        const lijn = rand ? { type: 'solid', pt: pt(rand), color: hex(cs.borderTopColor) || 'C6CFDC' } : { type: 'none' };
        const runs = stukjes(c);
        const o = { fontFace: FONT, lang: 'nl-NL', valign: cs.verticalAlign === 'baseline' ? 'top' : 'middle', align: /center/.test(cs.textAlign) ? 'center' : 'left',
          border: [lijn, lijn, lijn, lijn], margin: [pt(getal(cs.paddingTop)), Math.max(1, pt(getal(cs.paddingRight) * 0.6)), pt(getal(cs.paddingBottom)), Math.max(1, pt(getal(cs.paddingLeft) * 0.6))],
          fontSize: pt(getal(cs.fontSize)), color: hex(cs.color) || '16233B', bold: parseInt(cs.fontWeight, 10) >= 600 };
        const vul = hex(cs.backgroundColor); if (vul) o.fill = { color: vul };
        if (c.colSpan > 1) o.colspan = c.colSpan;
        if (c.rowSpan > 1) o.rowspan = c.rowSpan;
        return { text: runs.length ? runs : '', options: o };
      }));
      slide.addTable(data, { x: inch(r.x), y: inch(r.y), w: inch(r.w), colW, rowH, autoPage: false });
      rapport.tabel++;
    }
    async function beeld(el, r) {
      const alt = el.getAttribute('aria-label') || el.querySelector('title')?.textContent || 'Afbeelding bij de dia';
      try {
        if (!r.w || !r.h) throw new Error('leeg beeld');
        const data = await svgPng(el, r.w, r.h);
        slide.addImage(Object.assign(vakOpties(r), { data, altText: alt }));
        rapport.beeld++;
      } catch (e) {
        console.warn('Presentatie naar PowerPoint: beeld niet omgezet', e);
        rapport.beeldfouten++;
        slide.addText('[Afbeelding: ' + alt + ']', Object.assign(vakOpties(r), { fontFace: FONT, fontSize: 14, italic: true, color: '8A5A00', valign: 'top', margin: 0 }));
      }
    }
    async function loop(el) {
      const cs = getComputedStyle(el);
      if (!zichtbaar(el, cs)) return;
      const r = plek(el), tag = el.localName;
      if (!r.w || !r.h) return;
      if (tag === 'svg') return beeld(el, r);
      if (tag === 'table') return tabel(el, r);
      if ((tag === 'ul' || tag === 'ol') && cs.listStyleType !== 'none') return lijst(el, cs, r);
      if (alleenTekst(el)) {
        decor(el, cs, r);
        if ((tag === 'h2' || el.classList.contains('groot')) && !rapport.titelGezet) { rapport.titelGezet = true; return tekstvak(el, cs, r, { objectName: TITELNAAM }); }
        return tekstvak(el, cs, r);
      }
      decor(el, cs, r);
      if ([...el.childNodes].some(n => n.nodeType === 3 && n.nodeValue.trim())) rapport.losseTekst++;
      for (const k of [...el.children]) await loop(k);
    }
    for (const k of [...dia.children]) await loop(k);
  }

  /* De dia zo groot mogelijk opmaken dat hij nog past. Geeft de gebruikte lettergrootte terug. */
  function pasAan(dia) {
    const o = dia.getBoundingClientRect();
    for (const px of LETTERS) {
      dia.style.setProperty('--pf', px + 'px');
      let onder = 0, rechts = 0;
      for (const el of dia.querySelectorAll('*')) {
        if (el.closest('svg') && el.localName !== 'svg') continue;
        const r = el.getBoundingClientRect();
        if (!r.width || !r.height) continue;
        onder = Math.max(onder, r.bottom - o.top); rechts = Math.max(rechts, r.right - o.left);
      }
      if (onder <= H - ONDER + 1 && rechts <= W - 30) return px;
    }
    return 0;
  }
  function zetOm(dia) {
    dia.querySelectorAll('button, iframe').forEach(el => el.remove());
    dia.querySelectorAll('.live').forEach(el => { if (!el.textContent.trim()) el.remove(); });
    dia.querySelectorAll('.verborgen').forEach(el => el.classList.remove('verborgen'));
    /* een lange lijst leerdoelen op de begindia komt in twee kolommen */
    dia.querySelectorAll('ol.doelen').forEach(ol => {
      const items = [...ol.children];
      if (items.length <= 8) return;
      const helft = Math.ceil(items.length / 2), tweede = ol.cloneNode(false), wrap = document.createElement('div');
      wrap.className = 'pptx-tweekolom';
      tweede.start = helft + 1;
      items.slice(helft).forEach(li => tweede.appendChild(li));
      ol.replaceWith(wrap);
      wrap.append(ol, tweede);
    });
    /* een som wordt een tabel zonder lijnen: zo staan de kolommen recht onder elkaar en blijft alles tekst */
    dia.querySelectorAll('.som').forEach(som => {
      const t = document.createElement('table');
      t.className = 'pptx-som';
      som.querySelectorAll('.som-rij').forEach(rij => {
        const tr = t.insertRow();
        rij.querySelectorAll(':scope > span').forEach(sp => { const td = tr.insertCell(); td.className = sp.className; td.innerHTML = sp.innerHTML; });
      });
      const heeft = k => [...t.rows].some(tr => tr.cells[k] && tr.cells[k].textContent.trim());
      for (const k of [2, 1]) if (!heeft(k)) [...t.rows].forEach(tr => tr.cells[k] && tr.deleteCell(k));
      /* naast een tekening is er te weinig breedte voor drie kolommen: de uitleg komt dan onder de regel */
      if (som.closest('.dia-body.twee')) [...t.rows].forEach(tr => {
        const uit = tr.cells[tr.cells.length - 1];
        if (!uit || !uit.classList.contains('som-uit') || tr.cells.length < 2) return;
        const tekst = uit.innerHTML, breed = tr.cells.length - 1;
        tr.deleteCell(breed);
        if (!tekst.trim()) return;
        const extra = t.insertRow(tr.rowIndex + 1), td = extra.insertCell();
        td.colSpan = breed; td.className = 'som-uit'; td.innerHTML = tekst;
      });
      som.replaceWith(t);
    });
  }

  /* M: { titel, vak, vakNaam, nivNaam, antwoorden, dias:[{ html, titel, live, vraag }] }
     html is de dia zoals index.html hem maakt (maakDia), zonder live lab. */
  async function maak(M) {
    const Pptx = await laadLib();
    if (document.fonts?.ready) await document.fonts.ready;
    const stijl = document.createElement('style');
    stijl.textContent = CSS;
    document.head.appendChild(stijl);
    const host = document.createElement('div');
    host.className = 'pptx-host';
    host.setAttribute('aria-hidden', 'true');
    document.body.appendChild(host);
    const kleur = hex(getComputedStyle(document.body).getPropertyValue('--vak')) || hexUitNaam(getComputedStyle(document.body).getPropertyValue('--vak')) || '1D4FD8';
    const rapport = { dias: 0, tekst: 0, tabel: 0, beeld: 0, beeldfouten: 0, losseTekst: 0, pastNiet: [], klein: [], zonderTitel: [], kleur };
    try {
      const pptx = new Pptx();
      pptx.layout = 'LAYOUT_WIDE';
      pptx.title = M.titel; pptx.author = 'Oefenlab – jtreinders.nl'; pptx.company = 'Oefenlab'; pptx.subject = M.vakNaam;
      pptx.theme = { headFontFace: FONT, bodyFontFace: FONT };
      const voet = 'Oefenlab · jtreinders.nl · ' + M.titel + (M.nivNaam ? ' · ' + M.nivNaam : '');
      pptx.defineSlideMaster({ title: 'OEFENLAB', background: { color: 'FFFFFF' },
        objects: [{ rect: { x: 0, y: 0, w: '100%', h: 0.08, fill: { color: kleur }, line: { type: 'none' } } },
          { text: { text: voet, options: { x: 0.62, y: 7.1, w: 10.5, h: 0.3, fontFace: FONT, fontSize: 10, color: '55647E', margin: 0, valign: 'middle' } } },
          { placeholder: { options: { name: 'title', type: 'title', x: 0.62, y: 0.6, w: 12, h: 0.9, fontFace: FONT, fontSize: 28, bold: true, color: '16233B', margin: 0, valign: 'top' }, text: '' } }],
        slideNumber: { x: 12.2, y: 7.1, w: 0.6, h: 0.3, fontFace: FONT, fontSize: 10, color: '55647E', align: 'right' } });

      const eenDia = async (html, titel, notitie, metAntwoord, live) => {
        host.innerHTML = '';
        const dia = document.createElement('article');
        dia.className = 'dia';
        dia.innerHTML = html;
        if (!metAntwoord) dia.querySelectorAll('.antwoord').forEach(el => el.remove());
        else dia.querySelectorAll('.klasopties').forEach(ol => { const li = ol.children[+ol.dataset.juist]; if (li) li.classList.add('klasgoed'); });
        zetOm(dia);
        if (live) {
          const p = document.createElement('p');
          p.className = 'pptx-live';
          p.append('Live lab: ');
          const a = document.createElement('a');
          a.href = live.url; a.textContent = live.titel;
          p.append(a, '. Open de link om het lab te gebruiken.');
          (dia.querySelector('.dia-body > div') || dia).appendChild(p);
        }
        host.appendChild(dia);
        const px = pasAan(dia);
        rapport.dias++;
        if (!px) rapport.pastNiet.push(rapport.dias + ': ' + titel);
        else if (px < 18) rapport.klein.push(rapport.dias + ': ' + titel + ' (' + pt(px) + ' pt)');
        const slide = pptx.addSlide({ masterName: 'OEFENLAB' });
        rapport.titelGezet = false;
        await zetDia(pptx, slide, dia, maakPasser(host), rapport);
        if (!rapport.titelGezet) rapport.zonderTitel.push(rapport.dias + ': ' + titel);
        if (notitie) slide.addNotes(notitie);
      };
      const kaal = h => { const d = document.createElement('div'); d.innerHTML = h; return d.textContent.replace(/\s+/g, ' ').trim(); };
      for (const d of M.dias) {
        const live = d.live ? { url: new URL(d.live.open || d.live.src, SITE).href, titel: d.live.titel || 'Open het lab' } : null;
        const antw = d.antwoord ? 'Antwoord: ' + kaal(d.antwoord) : '';
        await eenDia(d.html, d.titel, M.antwoorden ? antw : '', false, live);
        if (M.antwoorden && d.antwoord) await eenDia(d.html, d.titel + ' – antwoord', '', true, null);
      }
      const blob = await metTitels(await pptx.write({ outputType: 'arraybuffer', compression: true }));
      const naam = ('Presentatie ' + M.titel + (M.nivNaam ? ' ' + M.nivNaam : '')).replace(/[^\p{L}\p{N} ._-]+/gu, ' ').replace(/ +/g, ' ').trim() + '.pptx';
      return { blob, naam, rapport };
    } finally { host.remove(); stijl.remove(); }
  }
  /* De kop van elke dia wordt een echte titel (voor het overzicht en voor schermlezers in PowerPoint).
     PptxGenJS zet een titel altijd op de vaste plek van het sjabloon; daarom staat de kop eerst als
     gewoon tekstvak op de gemeten plek en krijgt dat vak hier achteraf de rol van titel. */
  async function metTitels(buffer) {
    const TYPE = 'application/vnd.openxmlformats-officedocument.presentationml.presentation';
    if (!window.JSZip) return new Blob([buffer], { type: TYPE });
    const zip = await window.JSZip.loadAsync(buffer);
    const zoek = new RegExp('(name="' + TITELNAAM + '"[^>]*>\\s*(?:</p:cNvPr>)?\\s*<p:cNvSpPr\\s*/>\\s*)<p:nvPr>\\s*</p:nvPr>');
    for (const naam of Object.keys(zip.files)) {
      if (!/^ppt\/slides\/slide\d+\.xml$/.test(naam)) continue;
      const xml = await zip.file(naam).async('string');
      /* PptxGenJS zet bij elk stukje tekst opnieuw alinea-eigenschappen. Die horen alleen aan het begin
         van een alinea: anders verliest een opsomming met vet of cursief erin zijn opsommingsteken. */
      const schoon = xml.replace(/(<\/a:r>|<a:br\/>)<a:pPr\b(?:[^>]*\/>|[^>]*>.*?<\/a:pPr>)/g, '$1');
      zip.file(naam, schoon.replace(zoek, '$1<p:nvPr><p:ph type="title"/></p:nvPr>'));
    }
    return zip.generateAsync({ type: 'blob', mimeType: TYPE, compression: 'DEFLATE' });
  }
  /* --vak kan als #rrggbb in de stijl staan in plaats van als rgb() */
  function hexUitNaam(v) {
    const m = String(v).trim().match(/^#([0-9a-f]{6})$/i) || null;
    if (m) return m[1].toUpperCase();
    const k = String(v).trim().match(/^#([0-9a-f])([0-9a-f])([0-9a-f])$/i);
    return k ? (k[1] + k[1] + k[2] + k[2] + k[3] + k[3]).toUpperCase() : null;
  }
  function download({ blob, naam }) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = naam;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  window.PresentatiePptx = { maak, download, svgPng, dataUrl };
})();
