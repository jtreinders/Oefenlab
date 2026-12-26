/* =====================================================================
   celmembraan.js – gedeeld beeld van een celmembraan met poorten en pompen.
   Akkoord JT 23-12-2026. ES-module, geen eigen toestand, tekent op canvas.

   Alle functies krijgen als eerste het tekengereedschap g uit
   biologie/labschil.js (ctx, bol, lijn, vak, pijl, tekst, K).
     membraan(g, {x, y, w, h})                dubbele laag fosfolipiden; y = bovenkant
     poort(g, {x, y, h, stand, kleur, b})     stand: 'open' | 'dicht' | 'geblokkeerd'
     pomp(g, {x, y, h, fase, tekst})          fase 0–1: draait van binnen naar buiten
     deeltje(g, x, y, soort, r)               'Na' | 'K' | 'Ca' | 'Cl' | 'glucose' | 'water' | 'ureum' | 'eiwit' | 'H'
     receptor(g, {x, y, bezet, kleur})        receptor boven op het membraan
   Kleuren van de deeltjes: DEELTJES[soort].kleur (ook voor de legenda).
   ===================================================================== */
export const DEELTJES = {
  Na: { t: 'Na⁺', kleur: '#2d9a48', wit: true }, K: { t: 'K⁺', kleur: '#f0a030' }, Ca: { t: 'Ca²⁺', kleur: '#4aa8dc' },
  Cl: { t: 'Cl⁻', kleur: '#7a2d8f', wit: true }, H: { t: 'H⁺', kleur: '#ffffff' }, water: { t: '', kleur: '#e8343c' },
  glucose: { t: '', kleur: '#f3d23a', vorm: 'zeshoek' }, ureum: { t: '', kleur: '#c9a37a', vorm: 'ruit' }, eiwit: { t: '', kleur: '#c9b6e4', vorm: 'klont' }
};

export function deeltje(g, x, y, soort, r = 9) {
  const d = DEELTJES[soort], c = g.ctx, n = { zeshoek: 6, ruit: 4 }[d.vorm];
  if (n) {
    c.beginPath(); for (let i = 0; i < n; i++) c.lineTo(x + r * Math.cos(i * 2 * Math.PI / n), y + r * Math.sin(i * 2 * Math.PI / n)); c.closePath();
    c.fillStyle = d.kleur; c.fill(); c.strokeStyle = g.K.ink; c.lineWidth = 1.3; c.stroke();
  } else if (d.vorm === 'klont') [[-.6, 0], [.5, -.5], [.4, .6], [0, 0]].forEach(([a, b]) => g.bol(x + a * r, y + b * r, r * .75, d.kleur));
  else if (soort === 'water') { g.bol(x - r * .5, y + r * .5, r * .4, '#fff'); g.bol(x + r * .5, y + r * .5, r * .4, '#fff'); g.bol(x, y, r * .62, d.kleur); }
  else g.bol(x, y, r, d.kleur);
  if (d.t && r >= 8) { c.font = `700 ${Math.round(r * .95)}px "Atkinson Hyperlegible", system-ui`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = d.wit ? '#fff' : g.K.ink; c.fillText(d.t, x, y + .5); c.textAlign = 'left'; c.textBaseline = 'alphabetic'; }
}

export function membraan(g, { x, y, w, h }) {
  const c = g.ctx, r = Math.max(3, h * .11), stap = r * 2.15, n = Math.floor(w / stap), o = (w - n * stap) / 2 + stap / 2;
  c.fillStyle = '#fdf3dc'; c.fillRect(x, y + r, w, h - 2 * r);
  c.strokeStyle = '#d9b978'; c.lineWidth = 1.2; c.beginPath();
  for (let i = 0; i < n; i++) { const xx = x + o + i * stap; [[y + r, 1], [y + h - r, -1]].forEach(([yy, s]) => [-.4, .4].forEach(d => { c.moveTo(xx + d * r, yy); c.quadraticCurveTo(xx + d * r * 2, yy + s * h * .16, xx + d * r, yy + s * h * .34); })); }
  c.stroke();
  for (let i = 0; i < n; i++) { const xx = x + o + i * stap; g.bol(xx, y + r, r, '#e9c46a', '#a87f2a', 1); g.bol(xx, y + h - r, r, '#e9c46a', '#a87f2a', 1); }
}

export function poort(g, { x, y, h, stand = 'dicht', kleur = '#8cc4ec', b = 15 }) {
  const c = g.ctx, gat = stand === 'dicht' ? 1.5 : 8, top = y - 7, hh = h + 14;
  c.fillStyle = '#fff'; c.fillRect(x - gat, top, gat * 2, hh);
  [-1, 1].forEach(s => g.vak(s < 0 ? x - gat - b : x + gat, top, b, hh, 6, kleur));
  if (stand === 'geblokkeerd') { g.lijn([[x + gat + 4, top + hh + 2], [x + gat + 2, top + hh + 11], [x, top + hh + 5]], g.K.ink, 2); g.bol(x, top + hh + 3, 8, g.K.rood); }
}

export function pomp(g, { x, y, h, fase = 0, tekst = 'ATP' }) {
  const c = g.ctx, top = y - 9, hh = h + 18, om = fase > .5;
  c.beginPath(); c.moveTo(x - 24, top); c.lineTo(x + 24, top); c.lineTo(x + 24, top + hh); c.lineTo(x - 24, top + hh); c.closePath(); c.fillStyle = '#c3b1e1'; c.fill(); c.strokeStyle = g.K.ink; c.lineWidth = 1.4; c.stroke();
  c.beginPath(); if (om) { c.moveTo(x - 13, top); c.lineTo(x, top + hh * .62); c.lineTo(x + 13, top); } else { c.moveTo(x - 13, top + hh); c.lineTo(x, top + hh * .38); c.lineTo(x + 13, top + hh); } c.fillStyle = '#fff'; c.fill(); c.stroke();
  if (tekst) g.tekst(tekst, x, top + hh + 15, { uitlijn: 'center', grootte: 12, kleur: g.K.paars });
}

export function receptor(g, { x, y, bezet = false, kleur = '#a9da8e' }) {
  const c = g.ctx; c.beginPath(); c.moveTo(x - 11, y); c.lineTo(x - 11, y - 13); c.lineTo(x - 5, y - 13); c.lineTo(x, y - 5); c.lineTo(x + 5, y - 13); c.lineTo(x + 11, y - 13); c.lineTo(x + 11, y); c.closePath();
  c.fillStyle = bezet ? '#f3df7a' : kleur; c.fill(); c.strokeStyle = g.K.ink; c.lineWidth = 1.3; c.stroke();
}
