/* Oefentoetsen – een gekozen oefentoets als Word-bestand, gemaakt in de browser (zonder server).
   Opbouw: kop met naam en klas, de vragen met schrijfruimte en, als de gebruiker dat kiest,
   op een nieuwe pagina de antwoorden met uitleg.
   Vragen zijn HTML: deze module zet tekst, sub/superscript, tabellen, foto's en svg-tekeningen om.
   Gebruikt docx 9.5.1 uit ../examentrainer/lib/ (lokaal, MIT-licentie); die wordt pas geladen bij een klik. */
(function () {
  'use strict';
  const DOCX = '../examentrainer/lib/docx.iife.js';
  const FONT = 'Arial', BREED = 640, GRIJS = '55647E';
  const LETTERS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  let laden = null, D = null;

  function laadDocx() {
    if (window.docx) return Promise.resolve(window.docx);
    if (!laden) laden = new Promise((ok, fout) => {
      const s = document.createElement('script');
      s.src = DOCX;
      s.onload = () => ok(window.docx);
      s.onerror = () => { laden = null; s.remove(); fout(new Error('docx niet geladen')); };
      document.head.appendChild(s);
    });
    return laden;
  }

  /* ---------- beeld naar PNG ---------- */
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

  async function tekenPng(src, w, h) {
    const beeld = await laadBeeld(src), schaal = Math.min(3, 1800 / Math.max(w, h));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(w * schaal)); c.height = Math.max(1, Math.round(h * schaal));
    const g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    g.drawImage(beeld, 0, 0, c.width, c.height);
    const blob = await new Promise(ok => c.toBlob(ok, 'image/png'));
    return new Uint8Array(await blob.arrayBuffer());
  }
  async function svgPng(svg, w, h) {
    const kopie = svg.cloneNode(true), van = [svg, ...svg.querySelectorAll('*')], naar = [kopie, ...kopie.querySelectorAll('*')];
    van.forEach((el, i) => {
      const cs = getComputedStyle(el);
      naar[i].setAttribute('style', STIJL.map(p => p + ':' + cs.getPropertyValue(p)).join(';'));
    });
    kopie.setAttribute('xmlns', 'http://www.w3.org/2000/svg');
    kopie.setAttribute('width', w); kopie.setAttribute('height', h);
    for (const im of kopie.querySelectorAll('image')) {
      const href = im.getAttribute('href') || im.getAttributeNS('http://www.w3.org/1999/xlink', 'href');
      if (href && !href.startsWith('data:')) im.setAttribute('href', await dataUrl(href));
    }
    return tekenPng('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(new XMLSerializer().serializeToString(kopie)), w, h);
  }
  async function beeldRun(el, maxW) {
    const alt = el.getAttribute('aria-label') || el.getAttribute('alt') || el.querySelector?.('title')?.textContent || 'Afbeelding bij de vraag';
    try {
      if (el.localName === 'img' && !el.complete) await new Promise(ok => { el.onload = el.onerror = ok; });
      const r = el.getBoundingClientRect();
      let w = r.width, h = r.height;
      if (!w || !h) throw new Error('leeg beeld');
      const data = el.localName === 'img' ? await tekenPng(el.currentSrc || el.src, w, h) : await svgPng(el, w, h);
      if (w > maxW) { h *= maxW / w; w = maxW; }
      return new D.ImageRun({ type: 'png', data, transformation: { width: Math.round(w), height: Math.round(h) },
        altText: { name: 'Afbeelding', title: 'Afbeelding', description: alt } });
    } catch (e) {
      console.warn('Oefentoets in Word: afbeelding niet omgezet', e);
      BEELDFOUTEN.n++;
      return tekst('[Afbeelding: ' + alt + ']', { italics: true, color: '8A5A00' });
    }
  }
  const BEELDFOUTEN = { n: 0 };

  /* ---------- HTML naar Word ---------- */
  const tekst = (t, x) => new D.TextRun(Object.assign({ text: t, font: FONT, size: 22 }, x));
  const alinea = (children, x) => new D.Paragraph(Object.assign({ children, spacing: { after: 60 } }, x));
  let gastheer = null;
  function plaats(html) {
    const d = document.createElement('div');
    d.style.width = BREED + 'px';
    d.innerHTML = html;
    gastheer.appendChild(d);
    return d;
  }
  const isBlok = el => /^(p|div|li|ul|ol|figure|figcaption|h[1-6]|blockquote|section|dl|dt|dd)$/.test(el.localName) || el.classList.contains('alg-eq');

  /* Geeft een lijst van alinea's en tabellen. voor: runs aan het begin (bijvoorbeeld "A.  "). */
  async function blokken(html, { opmaak = {}, inspring = 0, voor = [], maxW = BREED, alineaOpties = {} } = {}) {
    if (html == null || html === '') return voor.length ? [alinea(voor, { indent: { left: inspring } })] : [];
    const uit = [];
    let runs = voor.slice(), laatsteSpatie = true;
    const klaar = () => {
      /* alleen de eerste alinea heeft een nummer of letter en dus een uitspringende regel */
      const opties = uit.length && alineaOpties.indent ? Object.assign({}, alineaOpties, { indent: { left: alineaOpties.indent.left }, spacing: { after: 60 } }) : alineaOpties;
      if (runs.length) uit.push(alinea(runs, Object.assign({ indent: { left: inspring } }, opties)));
      runs = []; laatsteSpatie = true;
    };
    const loop = async (node, o) => {
      for (const n of [...node.childNodes]) {
        if (n.nodeType === 3) {
          let t = n.nodeValue.replace(/[ \t\r\n]+/g, ' ');
          if (laatsteSpatie) t = t.replace(/^ /, '');
          if (!t) continue;
          laatsteSpatie = t.endsWith(' ');
          runs.push(tekst(t, o));
          continue;
        }
        if (n.nodeType !== 1) continue;
        const tag = n.localName;
        if (tag === 'svg' || tag === 'img') { runs.push(await beeldRun(n, maxW)); laatsteSpatie = false; continue; }
        if (tag === 'br') { runs.push(new D.TextRun({ break: 1 })); laatsteSpatie = true; continue; }
        if (tag === 'table') { klaar(); uit.push(...await tabelVan(n, inspring, maxW)); continue; }
        if (tag === 'style' || tag === 'script') continue;
        const p = Object.assign({}, o);
        if (tag === 'b' || tag === 'strong' || /^h[1-6]$/.test(tag)) p.bold = true;
        if (tag === 'i' || tag === 'em') p.italics = true;
        if (tag === 'u') p.underline = {};
        if (tag === 'sub') { p.subScript = true; delete p.superScript; }
        if (tag === 'sup') { p.superScript = true; delete p.subScript; }
        if (isBlok(n)) {
          /* de letter of het nummer ervoor blijft bij de eerste regel */
          if (runs.length > voor.length || uit.length) klaar();
          if (tag === 'li') runs.push(tekst('•  ', o));
          await loop(n, p); klaar();
        } else await loop(n, p);
      }
    };
    await loop(plaats(html), opmaak);
    klaar();
    return uit;
  }
  async function tabelVan(t, inspring, maxW) {
    const uit = [];
    if (t.caption) uit.push(...await blokken(t.caption.innerHTML, { inspring, opmaak: { bold: true } }));
    const rijen = [...t.rows].map(r => [...r.cells]);
    if (!rijen.length) return uit;
    uit.push(await maakTabel(rijen.map(r => r.map(c => ({ html: c.innerHTML, kop: c.localName === 'th', span: c.colSpan, rijspan: c.rowSpan }))), { inspring, maxW }));
    uit.push(alinea([], { spacing: { after: 0 } }));
    return uit;
  }
  async function maakTabel(rijen, { inspring = 0, maxW = BREED, breedtes } = {}) {
    const kolommen = Math.max(...rijen.map(r => r.reduce((s, c) => s + (c.span || 1), 0)));
    const totaal = Math.round(maxW * 15) - inspring;
    const deel = breedtes || Array(kolommen).fill(1), som = deel.reduce((a, b) => a + b, 0);
    const b = deel.map(x => Math.floor(totaal * x / som));
    const rows = [];
    for (const rij of rijen) {
      const cellen = []; let k = 0;
      for (const c of rij) {
        const w = b.slice(k, k + (c.span || 1)).reduce((x, y) => x + y, 0) || b[0]; k += c.span || 1;
        const kinderen = await blokken(c.html, { opmaak: c.kop ? { bold: true } : {}, maxW: w / 15 - 14 });
        cellen.push(new D.TableCell({ children: kinderen.length ? kinderen : [alinea([])], columnSpan: c.span || 1, rowSpan: c.rijspan || 1,
          width: { size: w, type: D.WidthType.DXA }, margins: { top: 40, bottom: 20, left: 90, right: 90 },
          verticalAlign: D.VerticalAlign.CENTER, shading: c.kop ? { type: D.ShadingType.CLEAR, fill: 'F1F4F9' } : undefined }));
      }
      rows.push(new D.TableRow({ children: cellen, cantSplit: true }));
    }
    return new D.Table({ rows, columnWidths: b, width: { size: totaal, type: D.WidthType.DXA }, indent: { size: inspring, type: D.WidthType.DXA } });
  }

  /* ---------- schrijfruimte per vraagsoort ---------- */
  const IN = 420;   // inspringing van alles onder het vraagnummer, in twips
  const esc = s => String(s ?? '').replace(/[&<>]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]));
  /* schrijflijn: een tab met onderstreping tot de rechtermarge; werkt in Word en LibreOffice hetzelfde */
  const lijnen = n => Array.from({ length: n }, () => new D.Paragraph({ children: [tekst('\t', { color: '8A97AB' })], indent: { left: IN }, spacing: { before: 200, after: 0 },
    tabStops: [{ type: D.TabStopType.RIGHT, position: 9600, leader: D.LeaderType.UNDERSCORE }] }));
  const invulregel = (voor, na) => alinea([tekst(voor + ' '), tekst('…………………………………………'), ...(na ? [tekst(' ' + na)] : [])], { indent: { left: IN }, spacing: { before: 120, after: 80 } });
  const klein = t => alinea([tekst(t, { size: 19, color: GRIJS })], { indent: { left: IN }, keepNext: true });
  const kaal = html => { const d = document.createElement('div'); d.innerHTML = html ?? ''; return d.textContent; };

  async function letterlijst(items) {
    const uit = [];
    for (const [i, h] of items.entries()) uit.push(...await blokken(h, { inspring: IN + 380, voor: [tekst(LETTERS[i] + '   ', { bold: true })],
      alineaOpties: { indent: { left: IN + 380, hanging: 380 }, keepNext: i < items.length - 1 } }));
    return uit;
  }
  async function schrijfruimte(q, M) {
    const m = M.maxP(q);
    switch (q.type) {
      case 'mc': return letterlijst(q._ord.map(i => q.opts[i]));
      case 'mm': return [klein('Kies ' + q.a.length + ' antwoorden.'), ...await letterlijst(q._ord.map(i => q.opts[i]))];
      case 'jo': return [await maakTabel([[{ html: 'Bewering', kop: 1 }, { html: 'juist', kop: 1 }, { html: 'onjuist', kop: 1 }],
        ...q.rij.map(r => [{ html: r[0] }, { html: '☐' }, { html: '☐' }])], { inspring: IN, breedtes: [8, 1.2, 1.4] })];
      case 'koppel': return [klein('Zet de juiste letter achter elke regel.' + (q._right.length > q.paren.length ? ' Je houdt letters over.' : q._right.length < q.paren.length ? ' Een letter mag vaker voorkomen.' : '')),
        await maakTabel(q.paren.map(p => [{ html: p[0] }, { html: '……' }]), { inspring: IN, breedtes: [8, 1.2] }), alinea([], { spacing: { after: 40 } }),
        ...await letterlijst(q._right.map(esc))];
      case 'volgorde': return [...await letterlijst(q._ord.map(i => q.items[i])), invulregel('Goede volgorde (letters):')];
      case 'getal': case 'fysica-getal': return [...lijnen(m > 1 || M.isReken(q) ? 2 : 1), invulregel('Antwoord:', kaal(q.eenheid))];
      case 'getal-exact': return [...lijnen(2), invulregel(q.variabele + ' =', kaal(q.eenheid))];
      case 'woord': return [invulregel('Antwoord:')];
      case 'bereken': return [invulregel('Formule:'), invulregel('Invullen:'), invulregel(q.doel + ' =')];
      case 'fysica-velden': return q.velden.map(f => invulregel(f.label + ':', f.eenheid));
      case 'kracht-vector': return [invulregel('Horizontaal (rechts is positief):', 'N'), invulregel('Verticaal (omhoog is positief):', 'N')];
      case 'puntpaar': return [...lijnen(2), invulregel(q.variabele + ' =', q.eenheid ? 'maanden' : ''), invulregel(q.eenheid ? 'kosten =' : 'y =', q.eenheid ? 'euro' : '')];
      case 'vergelijking-stappen': return [...lijnen(4), invulregel(q.variabele + ' =', kaal(q.eenheid))];
      case 'inklemmen': return [...lijnen(4), invulregel('Ondergrens:'), invulregel('Bovengrens:')];
      case 'tabel': return [await maakTabel([[{ html: esc(q.variabele), kop: 1 }, ...q.xs.map(v => ({ html: esc(M.breuk(v)), kop: 1 }))],
        [{ html: esc(q.labelY || 'y'), kop: 1 }, ...q.xs.map(() => ({ html: '' }))]], { inspring: IN })];
      case 'grafiek': case 'kracht-punt': case 'kracht-pijl': return [klein('Teken je antwoord in de figuur.'), ...await blokken(M.leegWerkvlak(q), { inspring: IN, maxW: BREED - 40 })];
      default: return lijnen(Math.min(8, 2 + m));
    }
  }

  /* ---------- antwoorden ---------- */
  async function antwoord(q, M) {
    const o = { inspring: IN };
    switch (q.type) {
      case 'mc': { const k = q._ord.indexOf(q.a); return blokken(q.opts[q.a], Object.assign({ voor: [tekst(LETTERS[k] + '   ', { bold: true })] }, o)); }
      case 'mm': { const uit = []; for (const [k, i] of q._ord.entries()) if (q.a.includes(i)) uit.push(...await blokken(q.opts[i], Object.assign({ voor: [tekst(LETTERS[k] + '   ', { bold: true })] }, o))); return uit; }
      case 'jo': { const uit = []; for (const r of q.rij) uit.push(...await blokken(r[0], Object.assign({ voor: [tekst((r[1] ? 'juist' : 'onjuist') + ':  ', { bold: true })] }, o))); return uit; }
      case 'koppel': { const uit = []; for (const p of q.paren) uit.push(...await blokken(p[0] + ' → <b>' + LETTERS[q._right.indexOf(p[1])] + '</b> (' + esc(p[1]) + ')', o)); return uit; }
      case 'volgorde': return blokken('<b>' + q.items.map((_, i) => LETTERS[q._ord.indexOf(i)]).join(' – ') + '</b>', o);
      case 'woord': return blokken('<b>' + esc(q.a[0]) + '</b>' + (q.a.length > 1 ? ' (ook goed: ' + q.a.slice(1, 6).map(esc).join('; ') + ')' : ''), o);
      case 'open': { const uit = await blokken(q.model, o); for (const p of q.punten || []) uit.push(...await blokken(p[0], Object.assign({ voor: [tekst(p[1] + 'p   ', { bold: true })] }, o))); return uit; }
      default: return blokken(M.goodAnswer(q), o);
    }
  }

  /* "Typ …" hoort bij een scherm; op papier schrijf je het op */
  const papier = h => String(h ?? '').replace(/(^|[.?!:]\s+|>)Typ (?!dan )(?=[a-zé])/g, '$1Noteer ').replace(/ en typ het hele woord/g, ' en schrijf het hele woord op').replace('Klik “juist”', 'Kies “juist”')
    .replace('mag je als 7/3 typen', 'mag je als 7/3 schrijven').replace(' proefwaarden met de knop', ' proefwaarden')
    .replace(' Je mag ook coördinaten invullen.', '');

  /* soort (mag weg): woord in de titel, standaard Oefentoets. koppen (mag weg): zet boven elke groep vragen het leerdoel.
     M: { bank, vak, niveau, vragen, antwoorden, maxP, isReken, figHTML, goodAnswer, breuk, leegWerkvlak } */
  async function maak(M) {
    D = await laadDocx();
    if (document.fonts?.ready) await document.fonts.ready;
    BEELDFOUTEN.n = 0;
    gastheer = document.createElement('div');
    gastheer.setAttribute('aria-hidden', 'true');
    gastheer.style.cssText = 'position:absolute;left:-10000px;top:0;width:' + BREED + 'px';
    document.body.appendChild(gastheer);
    try {
      const { bank, vragen } = M, naam = (M.soort || 'Oefentoets') + ' ' + bank.titel, totaal = vragen.reduce((s, q) => s + M.maxP(q), 0);
      const kop = (t, x) => new D.Paragraph(Object.assign({ heading: D.HeadingLevel.HEADING_1, children: [tekst(t, { bold: true, size: 32, color: '16233B' })], spacing: { after: 100 } }, x));
      const deel1 = [kop(naam),
        alinea([tekst([M.vak, M.niveau, ''].filter((t, i) => t || i === 2).join(' · ') + vragen.length + (vragen.length === 1 ? ' vraag' : ' vragen') + ' · ' + totaal + (totaal === 1 ? ' punt' : ' punten'), { color: GRIJS })]),
        alinea([tekst('Naam: ……………………………………………     Klas: ……………     Datum: ………………')], { spacing: { before: 160, after: 200 } })];
      const deel2 = [kop('Antwoorden: ' + bank.titel)];
      const eerder = new Map();   // lange bron of figuur → nummer van de vraag waar die al staat
      for (const [i, q] of vragen.entries()) {
        const al = (soort, bron) => {
          const k = soort + bron, nr = eerder.get(k);
          if (nr == null) eerder.set(k, i + 1);
          return nr != null && (soort === 'fig' || bron.length > 200) ? nr : 0;
        };
        const ctxNr = q.ctx ? al('ctx', q.ctx) : 0, figNr = q.fig ? al('fig', String(q.fig)) : 0;
        if (M.koppen && q.ld !== vragen[i - 1]?.ld) {
          const doel = bank.leerdoelen.find(l => l.id === q.ld);
          if (doel) deel1.push(...await blokken(doel.t, { opmaak: { bold: true, size: 24, color: '16233B' }, alineaOpties: { heading: D.HeadingLevel.HEADING_2, keepNext: true, spacing: { before: 360, after: 60 } } }));
        }
        if (q.ctx) deel1.push(...await blokken(ctxNr ? 'Gebruik weer de gegevens boven vraag ' + ctxNr + '.' : papier(q.ctx), { alineaOpties: { keepNext: true, spacing: { before: 240, after: 60 } } }));
        const p = M.maxP(q);
        deel1.push(...await blokken(papier(q.q), { inspring: IN, voor: [tekst((i + 1) + '\t', { bold: true }), tekst('(' + p + 'p' + (M.denk?.(q) ? ' · ' + M.denk(q) : '') + ')  ', { size: 18, color: GRIJS })],
          alineaOpties: { indent: { left: IN, hanging: IN }, tabStops: [{ type: D.TabStopType.LEFT, position: IN }], keepNext: true, spacing: { before: 240, after: 80 } } }));
        if (q.fig) deel1.push(...figNr ? [klein('Gebruik de afbeelding bij vraag ' + figNr + '.')] : await blokken(M.figHTML(q.fig), { inspring: IN, maxW: BREED - 40, alineaOpties: { keepNext: true } }));
        deel1.push(...await schrijfruimte(q, M));
        if (M.antwoorden) {
          deel2.push(alinea([tekst('Vraag ' + (i + 1), { bold: true }), tekst('   ' + p + (p === 1 ? ' punt' : ' punten'), { size: 18, color: GRIJS })], { keepNext: true, spacing: { before: 180, after: 40 } }));
          deel2.push(...await antwoord(q, M));
          if (q.uitleg) deel2.push(...await blokken(papier(q.uitleg), { inspring: IN, opmaak: { color: GRIJS, size: 20 } }));
        }
      }
      const voet = new D.Footer({ children: [new D.Paragraph({ alignment: D.AlignmentType.CENTER, children: [
        new D.TextRun({ children: ['Oefenlab · jtreinders.nl · bladzijde ', D.PageNumber.CURRENT], font: FONT, size: 16, color: GRIJS })] })] });
      const deel = children => ({ properties: { page: { size: { width: 11906, height: 16838 }, margin: { top: 1000, bottom: 1000, left: 1130, right: 1130 } } }, footers: { default: voet }, children });
      const doc = new D.Document({ creator: 'Oefenlab – jtreinders.nl', title: naam,
        styles: { default: { document: { run: { font: FONT, size: 22, language: { value: 'nl-NL' } } } } },
        sections: M.antwoorden ? [deel(deel1), deel(deel2)] : [deel(deel1)] });
      return { blob: await D.Packer.toBlob(doc), naam: (naam + ' ' + M.niveau).replace(/[^\p{L}\p{N} ._-]+/gu, ' ').replace(/ +/g, ' ').trim() + '.docx', beeldfouten: BEELDFOUTEN.n };
    } finally { gastheer.remove(); gastheer = null; }
  }
  function download({ blob, naam }) {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob); a.download = naam;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 10000);
  }
  window.ToetslabWord = { maak, download };
})();
