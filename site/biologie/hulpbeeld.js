/* Hulpbeeld — bouwstenen voor de kleine animaties onder de hulpknoppen in zes biologielabs voor onderbouw en vmbo
   (Fotosynthese, Spijsvertering, Hart en bloedsomloop, Ademhaling, Voortplanting, Ecosystemen; #2276 ronde 6).
   Ook gebruikt door Osmose, Temperatuurregeling en drie aardrijkskundelabs (waterbouwlab, bevolkingslab, verdieping; ronde 13).
   Gewoon script, geen DOM. Laad eerst gedeeld/uitleghulp.js. De animaties staan per lab in hulpbeelden.js.
     HulpBeeld.maak('naam', { naam: 'wat je ziet', h: 200, teksten: ['zin 1', 'zin 2'], teken: p => '<rect …>' });
   Eén zin per beeld. p loopt van 0 naar (aantal zinnen − 1): bij p = 1 is beeld 2 af. Tussen twee beelden staat het beeld even stil. */
(function () {
  const INKT = '#16233b', VAK = '#15803d', ZACHT = '#bfe3cb', ORANJE = '#f4b03c', ROZE = '#e39bc4', GRIJS = '#d8e0ea', WATER = '#a9d3e8';
  const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
  const glad = x => { x = klem(x); return x * x * (3 - 2 * x); };
  const meng = (a, b, k) => a + (b - a) * klem(k);
  const n1 = v => +v.toFixed(1);
  /** Tijd t (0–1) wordt een plek p in de rij beelden, en het nummer van de zin die erbij hoort. */
  function stand(t, n) {
    const u = klem(t) * (n - 1), i = Math.min(n - 2, Math.floor(u + 1e-9)), rest = u - i;
    return { p: i + glad((rest - .2) / .6), zin: rest >= .2 ? i + 1 : i };
  }
  const tekst = (x, y, s, o = {}) => `<text x="${n1(x)}" y="${n1(y)}" text-anchor="${o.anker || 'middle'}" font-size="${o.px || 17}" fill="${o.kleur || INKT}"${o.v !== undefined ? ` opacity="${n1(o.v)}"` : ''}>${s}</text>`;
  const vak = (x, y, b, h, k = '#fff', o = {}) => `<rect x="${n1(x)}" y="${n1(y)}" width="${n1(Math.max(0, b))}" height="${n1(Math.max(0, h))}" rx="${o.r ?? 4}" fill="${k}" stroke="${o.rand || INKT}" stroke-width="${o.dik ?? 1.8}"${o.stippel ? ' stroke-dasharray="5 4"' : ''}${o.v !== undefined ? ` opacity="${n1(o.v)}"` : ''}/>`;
  const bol = (x, y, r, k = VAK, o = {}) => `<circle cx="${n1(x)}" cy="${n1(y)}" r="${n1(Math.max(0, r))}" fill="${k}" stroke="${o.rand || INKT}" stroke-width="${o.dik ?? 1.5}"${o.stippel ? ' stroke-dasharray="4 3"' : ''}${o.v !== undefined ? ` opacity="${n1(o.v)}"` : ''}/>`;
  const lijn = (d, k = INKT, dik = 3, o = {}) => `<path d="${d}" fill="${o.vul || 'none'}" stroke="${k}" stroke-width="${dik}" stroke-linecap="round" stroke-linejoin="round"${o.stippel ? ' stroke-dasharray="7 6"' : ''}${o.v !== undefined ? ` opacity="${n1(o.v)}"` : ''}/>`;
  function pijl(x1, y1, x2, y2, k = INKT, dik = 3, v = 1) {
    const l = Math.hypot(x2 - x1, y2 - y1); if (l < 4 || v < .05) return '';
    const u = (x2 - x1) / l, w = (y2 - y1) / l;
    return lijn(`M${n1(x1)} ${n1(y1)}L${n1(x2)} ${n1(y2)}M${n1(x2 - 9 * u + 7 * w)} ${n1(y2 - 9 * w - 7 * u)}L${n1(x2)} ${n1(y2)}L${n1(x2 - 9 * u - 7 * w)} ${n1(y2 - 9 * w + 7 * u)}`, k, dik, { v });
  }
  const mens = (x, y, s = 1, k = ZACHT) => `<g transform="translate(${n1(x)} ${n1(y)}) scale(${s})"><path d="M-7 0V-26M7 0V-26" stroke="${INKT}" stroke-width="6" stroke-linecap="round"/><path d="M-15 -26V-50Q-15 -62 0 -62T15 -50V-26Z" fill="${k}" stroke="${INKT}" stroke-width="2"/><circle cy="-75" r="12" fill="#f3d3b8" stroke="${INKT}" stroke-width="2"/></g>`;
  function maak(naam, def) {
    const n = def.teksten.length, h = def.h || 200;
    const teken = t => {
      const s = stand(t, n);
      return { svg: `<svg viewBox="0 0 360 ${h}" xmlns="http://www.w3.org/2000/svg" font-family="Atkinson Hyperlegible, sans-serif" font-weight="700">${def.teken(s.p, klem(t))}</svg>`, tekst: def.teksten[s.zin] };
    };
    window.UitlegHulp.animaties[naam] = { duur: def.duur || 3200 * (n - 1) + 800, fasen: n, naam: def.naam, teken, teksten: def.teksten, model: def.model };
  }
  window.HulpBeeld = { INKT, VAK, ZACHT, ORANJE, ROZE, GRIJS, WATER, klem, glad, meng, stand, tekst, vak, bol, lijn, pijl, mens, maak };
})();
