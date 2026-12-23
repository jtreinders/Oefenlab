/* =====================================================================
   tekenhulp.js – kleine tekenfuncties voor de processen van dichtbij
   (biologie/processen.js en de processen per lab). Geen DOM, geen toestand.
     F(t, a, b)   vloeiend van 0 naar 1 tussen tijd a en b
     pad(P, f)    punt op deel f van een gebroken lijn
     rond(P)      vloeiende lijn; maat(P)(f) = punt op deel f, overal even snel
   ===================================================================== */
export const klem = x => Math.max(0, Math.min(1, x));
export const F = (t, a, b) => { const x = klem((t - a) / (b - a)); return x * x * (3 - 2 * x); };
/** Vaste, grillige verdeling tussen 0 en 1 (elk beeld hetzelfde). */
export const ran = (k, s = 0) => { const v = Math.sin((k + 1) * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
export const meng = (a, b, f) => a + (b - a) * f;
export const INK = '#16233b', TAU = Math.PI * 2;
export const ovaal = (g, x, y, a, b, vul, rand = INK, dik = 1.4, hoek = 0) => { const c = g.ctx; c.beginPath(); c.ellipse(x, y, Math.max(.5, a), Math.max(.5, b), hoek, 0, TAU); if (vul) { c.fillStyle = vul; c.fill(); } if (rand) { c.strokeStyle = rand; c.lineWidth = dik; c.stroke(); } };
export const vlak = (g, kl, x = 0, y = 0, w = 460, h = 330) => { g.ctx.fillStyle = kl; g.ctx.fillRect(x, y, w, h); };
export const label = (g, tx, x, y, x2, y2, o = {}) => { if (x2 !== undefined) g.lijn([[x, y - 4], [x2, y2]], INK, 1.3); g.tekst(tx, x, y, { uitlijn: 'center', grootte: 14, achter: true, ...o }); };
export const zweef = (t, i, a = 4) => [Math.sin(t * .9 + i * 2.1) * a, Math.cos(t * .8 + i * 1.7) * a];
export const doorzicht = (g, a, fn) => { const c = g.ctx, o = c.globalAlpha; c.globalAlpha = o * klem(a); if (a > .01) fn(); c.globalAlpha = o; };

/** Punt op deel f (0 tot 1) van de lijn door de punten P. */
export const pad = (P, f) => { const n = P.length - 1, q = klem(f) * n, i = Math.min(n - 1, Math.floor(q)), u = q - i; return [meng(P[i][0], P[i + 1][0], u), meng(P[i][1], P[i + 1][1], u)]; };
/** Vloeiende lijn door de punten p. */
export const rond = p => { const u = []; for (let i = 0; i < p.length - 1; i++) { const a = p[Math.max(0, i - 1)], b = p[i], c = p[i + 1], d = p[Math.min(p.length - 1, i + 2)], h = (q, w, e, r, t) => .5 * (2 * w + (e - q) * t + (2 * q - 5 * w + 4 * e - r) * t * t + (3 * w - q - 3 * e + r) * t ** 3); for (let k = 0; k < 8; k++) u.push([h(a[0], b[0], c[0], d[0], k / 8), h(a[1], b[1], c[1], d[1], k / 8)]); } u.push(p.at(-1)); return u; };
/** Punt op deel f van een lijn, met overal dezelfde snelheid. */
export const maat = p => { const L = [0]; for (let i = 1; i < p.length; i++) L.push(L[i - 1] + Math.hypot(p[i][0] - p[i - 1][0], p[i][1] - p[i - 1][1])); return f => { const q = klem(f) * L.at(-1); let i = 1; while (i < p.length - 1 && L[i] < q) i++; const u = (q - L[i - 1]) / (L[i] - L[i - 1] || 1); return [meng(p[i - 1][0], p[i][0], u), meng(p[i - 1][1], p[i][1], u)]; }; };
