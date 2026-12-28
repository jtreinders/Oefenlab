/* Verbanden: een klein bewegend beeld van de proef naast de grafiek. De meetpunten komen een voor een langs.
   stand() is een zuivere functie van tijd en meetwaarden; tekenProef() tekent die stand. */
export const PER_PUNT = 4;   // seconden per meetpunt
export const TRAAG = { slinger: 1, koord: 40, licht: 1, water: 1, val: 4 };
/** Welk meetpunt is aan de beurt en hoe staat de proef? x en y in de eenheden van de meting. */
export function stand(id, punten, t) {
  const i = Math.floor(t / PER_PUNT) % punten.length, u = t % PER_PUNT, [x, y] = punten[i], s = { i, u, x, y };
  if (id === 'slinger') s.hoek = 0.25 * Math.cos(2 * Math.PI * u / y);                               // op ware snelheid: periode y
  if (id === 'koord') { s.lengte = 1.5 * y; s.uitwijking = k => Math.sin(2 * Math.PI * k / y) * Math.cos(2 * Math.PI * u * 87 / TRAAG.koord); }   // staande golf, drie buiken
  if (id === 'licht') s.sterkte = y;
  if (id === 'water') s.over = d => 0.5 ** (d / 0.56);
  if (id === 'val') { const tv = Math.min(x, u / TRAAG.val); s.tv = tv; s.hoogte = y * (tv / x) ** 2; }
  return s;
}
export function tekenProef(ctx, id, s, w, h, { ink, soft, vak, tekst }) {
  const lijn = (p, k, d = 2) => { ctx.beginPath(); p.forEach((q, i) => i ? ctx.lineTo(...q) : ctx.moveTo(...q)); ctx.strokeStyle = k; ctx.lineWidth = d; ctx.lineCap = 'round'; ctx.stroke(); };
  const rond = (x, y, r, k, rand = ink) => { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fillStyle = k; ctx.fill(); ctx.strokeStyle = rand; ctx.lineWidth = 1.4; ctx.stroke(); };
  const maat = (x1, y1, x2, y2, naam, tx, ty) => { lijn([[x1, y1], [x2, y2]], vak, 1.6); const a = Math.abs(x2 - x1) > Math.abs(y2 - y1); for (const [x, y] of [[x1, y1], [x2, y2]]) lijn(a ? [[x, y - 4], [x, y + 4]] : [[x - 4, y], [x + 4, y]], vak, 1.6); tekst(naam, tx, ty, { kleur: vak, grootte: 14, achter: true }); };
  ctx.fillStyle = '#f5f7fb'; ctx.fillRect(0, 0, w, h);
  const y0 = 30;
  if (id === 'slinger') {
    const px = (h - y0 - 22) / 1.0, X = w * .5, L = s.x * px, bx = X + Math.sin(s.hoek) * L, by = y0 + Math.cos(s.hoek) * L;
    lijn([[X - 34, y0], [X + 34, y0]], ink, 4); lijn([[X, y0], [bx, by]], ink, 1.8); rond(bx, by, 8, '#c98a4b');
    maat(X - 60, y0, X - 60, y0 + L, 'l', X - 78, y0 + L / 2 + 5);
  } else if (id === 'koord') {
    const px = (w - 110) / 1.12, y = y0 + (h - y0) * .38, x0 = 34, xe = x0 + s.lengte * px, p = [];
    for (let k = 0; k <= 90; k++) { const m = s.lengte * k / 90; p.push([x0 + m * px, y - 15 * s.uitwijking(m)]); }
    ctx.fillStyle = '#8b95a7'; ctx.fillRect(x0 - 16, y - 14, 14, 28); lijn(p, '#1d4fd8', 2.4);
    lijn([[xe, y], [w - 44, y]], '#1d4fd8', 1.6); rond(w - 44, y + 8, 8, '#cbd5e1'); lijn([[w - 36, y + 8], [w - 36, y + 26]], '#1d4fd8', 1.6);
    const g = 9 + 11 * Math.cbrt(s.x / 4.91); ctx.fillStyle = '#6b7280'; ctx.fillRect(w - 36 - g / 2, y + 26, g, g);   // gewicht levert de spankracht F
    ctx.fillStyle = ink; ctx.beginPath(); ctx.moveTo(xe, y); ctx.lineTo(xe - 7, y + 13); ctx.lineTo(xe + 7, y + 13); ctx.fill();
    maat(x0, y + 30, x0 + s.y * px, y + 30, 'λ', x0 + s.y * px / 2 - 4, y + 47); tekst('F', w - 20, y + 40, { kleur: vak, grootte: 14 });
  } else if (id === 'licht') {
    const x0 = 40, px = (w - 96) / 2.5, y = y0 + (h - y0) * .45, xs = x0 + s.x * px;
    ctx.save(); ctx.beginPath(); ctx.rect(0, y0 - 6, w, h - y0 + 6); ctx.clip();
    for (let k = 0; k < 9; k++) { const r = ((k + s.u * .8) % 9) / 9 * w, m = Math.max(.12, r / px); ctx.beginPath(); ctx.arc(x0, y, r, -.9, .9); ctx.strokeStyle = `rgba(217,119,6,${Math.min(.9, .28 / (m * m)).toFixed(3)})`; ctx.lineWidth = 3; ctx.stroke(); } ctx.restore();
    rond(x0, y, 11, '#fde047'); ctx.fillStyle = ink; ctx.fillRect(xs, y - 17, 13, 34); ctx.fillStyle = `rgba(253,224,71,${Math.min(1, s.sterkte / 12.8).toFixed(2)})`; ctx.fillRect(xs - 4, y - 13, 5, 26); ctx.strokeStyle = ink; ctx.lineWidth = 1; ctx.strokeRect(xs - 4, y - 13, 5, 26);
    maat(x0, y + 28, xs - 2, y + 28, 'r', (x0 + xs) / 2, y + 45);
  } else if (id === 'water') {
    const x0 = 62, px = (w - 100) / 2.5, y = y0 + (h - y0) * .42, xs = x0 + s.x * px;
    ctx.fillStyle = '#d5ebf7'; ctx.fillRect(x0, y0 - 2, w - x0 - 8, h - y0 - 24); ctx.fillStyle = ink; ctx.fillRect(12, y - 9, 30, 18);
    for (let x = 42; x < xs; x += 3) { ctx.fillStyle = `rgba(214,38,38,${(.9 * (x < x0 ? 1 : s.over((x - x0) / px))).toFixed(3)})`; ctx.fillRect(x, y - 7, 3.4, 14); }
    for (let k = 0; k < 7; k++) { const x = 42 + ((k / 7 + s.u * .25) % 1) * (xs - 42), o = x < x0 ? 1 : s.over((x - x0) / px); ctx.fillStyle = `rgba(255,255,255,${(.9 * o).toFixed(2)})`; ctx.fillRect(x, y - 2, 7, 4); }
    ctx.fillStyle = '#334155'; ctx.fillRect(xs, y - 16, 11, 32); maat(x0, y + 26, xs, y + 26, 'd', (x0 + xs) / 2 - 4, y + 43);
  } else if (id === 'val') {
    const px = (h - y0 - 20) / 2.45, X = w * .5, yb = y0 + s.hoogte * px;
    for (let k = 1; k <= 7; k++) { const tk = k / 10; if (tk <= s.tv + 1e-9) { ctx.globalAlpha = .35; rond(X, y0 + s.y * (tk / s.x) ** 2 * px, 5, '#93c5fd'); ctx.globalAlpha = 1; } }
    lijn([[X - 26, y0 - 6], [X + 26, y0 - 6]], ink, 3); rond(X, yb, 6, '#1d4fd8'); lijn([[X - 26, y0 + s.y * px + 7], [X + 26, y0 + s.y * px + 7]], '#8a5a2b', 4);
    maat(X - 48, y0, X - 48, y0 + s.y * px, 'h', X - 66, y0 + s.y * px / 2 + 5);
  }
  if (TRAAG[id] > 1) tekst(`${TRAAG[id]}× vertraagd`, w - (id === 'koord' ? 62 : 8), h - 8, { uitlijn: 'right', grootte: 13, kleur: soft, vet: false });
}
