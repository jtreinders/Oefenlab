/* Regeling van enzymen: allosterische plek en eindproductremming (rekenen en tekenen, geen DOM).
   Schematisch: vormen zijn symbolen, geen moleculen. */
const klem = x => Math.max(0, Math.min(1, x)), F = (t, a, b) => { const x = klem((t - a) / (b - a)); return x * x * (3 - 2 * x); };
const meng = (a, b, f) => a + (b - a) * f, INK = '#1d211c', KS = '#f3d27a', KI = '#9b6fd1', KA = '#3aa57a', KE = '#7aa3d8', KP = '#e58a5a';

/* ---------- één enzym van dichtbij ---------- */
export const MODI = {
  competitief: { naam: 'competitieve remmer', fasen: [
    ['Een remmer nadert', 'De remmer lijkt op het substraat. Hij past in het actieve centrum.'],
    ['Het actieve centrum is bezet', 'Het substraat stuit af. De remmer reageert niet.'],
    ['De remmer laat weer los', 'De binding is tijdelijk. Daarna is de plek weer vrij.'],
    ['Nu wint het substraat', 'Het substraat bindt en wordt omgezet. Met veel substraat gebeurt dit vaker.']] },
  remmer: { naam: 'allosterische remmer', fasen: [
    ['Het enzym werkt', 'Het substraat past in het actieve centrum en wordt omgezet.'],
    ['Een remmer bindt ergens anders', 'Deze plek heet de allosterische plek. Hij ligt buiten het actieve centrum.'],
    ['Het enzym verandert van vorm', 'Het actieve centrum wordt smaller. Het substraat past niet meer, ook niet als er veel van is.'],
    ['De remmer laat los', 'Het enzym krijgt zijn oude vorm terug en werkt weer.']] },
  activator: { naam: 'allosterische activator', fasen: [
    ['Het enzym staat uit', 'Zonder activator is het actieve centrum te smal. Het substraat stuit af.'],
    ['Een activator bindt', 'De activator past op de allosterische plek.'],
    ['Het enzym verandert van vorm', 'Het actieve centrum wordt wijder.'],
    ['Het enzym werkt', 'Nu past het substraat en wordt het omgezet.']] },
  cofactor: { naam: 'cofactor', fasen: [
    ['Er ontbreekt een stuk', 'Het substraat wordt niet goed vastgehouden. Het laat los zonder te reageren.'],
    ['De cofactor bindt', 'Hier is dat een metaalion, bijvoorbeeld Mg²⁺ of Zn²⁺. Het gaat in het actieve centrum zitten.'],
    ['Het actieve centrum is compleet', 'Nu wordt het substraat wel vastgehouden.'],
    ['Het enzym werkt', 'Het substraat wordt omgezet. De cofactor blijft zitten voor de volgende keer.']] },
  penicilline: { naam: 'penicilline', fasen: [
    ['Een bacterie bouwt haar celwand', 'Dit enzym koppelt bouwstenen van de celwand aan elkaar.'],
    ['Penicilline nadert', 'Penicilline lijkt op de bouwsteen en past in het actieve centrum.'],
    ['Het actieve centrum is bezet', 'Penicilline reageert met het enzym en laat bijna niet meer los. De bouwsteen stuit af.'],
    ['De celwand krijgt gaten', 'Zonder stevige wand neemt de bacterie te veel water op en barst.']] }
};
const PC = [200, 162];
const VER = [-70, 34], VAST = [200, 104], LOS = [368, 258], PLEK = [272, 220];
/** Toestand op tijd t (0 tot 4, elke fase duurt 1): open 0..1, plaats van substraat en regelaar, product 0..1. */
export function toestand(modus, t) {
  const f = Math.floor(t) % 4, u = t % 4 - f, van = (a, b, x) => [meng(a[0], b[0], x), meng(a[1], b[1], x)];
  const stuit = v => v < .5 ? van(VER, [178, 62], F(v, 0, .5)) : van([178, 62], [30, -60], F(v, .5, 1)), omzet = v => ({ s: van(VER, VAST, F(v, 0, .4)), p: F(v, .5, .6), weg: F(v, .7, 1) });
  let o = { open: 1, s: VER, p: 0, weg: 0, r: LOS, fase: f };
  if (modus === 'cofactor') { const ver = [366, 40], glip = v => v < .45 ? van(VER, VAST, F(v, 0, .45)) : van(VAST, [70, -64], F(v, .58, 1)); o.r = f === 0 ? ver : f === 1 ? van(ver, PC, F(u, .1, .8)) : PC; if (f === 0) o.s = glip(u); if (f === 2) o.s = van(VER, VAST, F(u, .1, .7)); if (f === 3) { const q = omzet(.4 + u * .6); Object.assign(o, q); o.s = VAST; } return o; }
  if (modus === 'penicilline') { const boven = [470, 20]; o.r = f === 0 ? boven : f === 1 ? van(boven, VAST, F(u, .1, .8)) : VAST; if (f === 0) Object.assign(o, omzet(u)); if (f === 2) o.s = stuit(u); o.gat = f === 3 ? u : 0; return o; }
  if (modus === 'competitief') { const boven = [470, 20];
    o.r = f === 0 ? van(boven, VAST, F(u, .1, .8)) : f === 1 ? VAST : f === 2 ? van(VAST, boven, F(u, .2, .9)) : boven; if (f === 1) o.s = stuit(u); if (f === 3) Object.assign(o, omzet(u)); }
  else if (modus === 'remmer') { if (f === 0) Object.assign(o, omzet(u)); if (f === 1) o.r = van(LOS, PLEK, F(u, .1, .8)); if (f === 2) { o.r = PLEK; o.open = 1 - F(u, 0, .3); o.s = stuit(klem((u - .35) / .65)); } if (f === 3) { o.r = van(PLEK, LOS, F(u, .1, .6)); o.open = F(u, .4, .8); } }
  else { if (f === 0) { o.open = 0; o.s = stuit(u); } if (f === 1) { o.open = 0; o.r = van(LOS, PLEK, F(u, .1, .8)); } if (f === 2) { o.open = F(u, .15, .7); o.r = PLEK; } if (f === 3) { o.r = PLEK; Object.assign(o, omzet(u)); } }
  return o;
}
const n1 = x => x.toFixed(1);
/** Enzym met een actief centrum (boven) en een allosterische plek (rechtsonder); s = schaal rond (0, 0). */
export function enzymPad(open, r = 88, plek = true) {
  const w = meng(9, 22, open) * r / 88, y = -Math.sqrt(r * r - w * w), P = h => [Math.cos(h) * r, Math.sin(h) * r], a = P(.12), b = P(.62), m = [Math.cos(.37) * r * .56, Math.sin(.37) * r * .56], d = -40 * r / 88;
  return `M${n1(-w)} ${n1(y)}L${n1(-w)} ${n1(d)}L${n1(w)} ${n1(d)}L${n1(w)} ${n1(y)}A${r} ${r} 0 0 1 ${n1(a[0])} ${n1(a[1])}${plek ? `L${n1(m[0])} ${n1(m[1])}` : `A${r} ${r} 0 0 1 ${n1(b[0])} ${n1(b[1])}`}L${n1(b[0])} ${n1(b[1])}A${r} ${r} 0 1 1 ${n1(-w)} ${n1(y)}Z`;
}
const lijn = (x1, y1, x2, y2) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="#64748b"/>`;
const tekst = (t, x, y, k = 't', a = 'start', g = 13) => `<text x="${x}" y="${y}" font-size="${g}" text-anchor="${a}" class="${k}">${t}</text>`;
/** Punt van de regelaar in de inkeping: hoek .37 rad, zie enzymPad. */
const wig = k => `<path d="M-23 -9L31 -9L31 29L6 38Z" fill="none" stroke="none"/><path d="M-19 -7L20 -16L34 8L14 32Z" fill="${k}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>`;
/** Kleine bacterie; g van 0 (hele celwand) tot 1 (gebarsten). */
function bacterie(g) {
  const zw = 1 + .16 * F(g, .1, .6), L = Array.from({ length: 22 }, (_, i) => { const h = i / 22 * Math.PI * 2, weg = [3, 4, 5, 13, 14].includes(i) ? F(g, .05, .5) : 0; return `<circle cx="${n1(352 + Math.cos(h) * 46 * zw)}" cy="${n1(222 + Math.sin(h) * 28 * zw)}" r="5" fill="${KS}" stroke="${INK}" opacity="${n1(1 - weg)}"/>`; }).join(''), uit = F(g, .6, 1);
  return `<ellipse cx="352" cy="222" rx="${n1(41 * zw)}" ry="${n1(23 * zw)}" fill="#cfe6c4" stroke="${INK}" stroke-width="1.6"/><path d="M328 222q8 -12 16 0t16 0t16 0" fill="none" stroke="#2b5fa8" stroke-width="3"/>${L}${uit ? [0, 1, 2, 3].map(i => `<circle cx="${n1(372 + i * 5 + uit * 22)}" cy="${n1(236 + i * 4 + uit * (14 + i * 5))}" r="4" fill="#9fcf8f" stroke="${INK}" opacity="${n1(uit)}"/>`).join('') : ''}` + tekst('bacterie met celwand', 408, 184, 't', 'end', 12);
}
export function schakelSVG(modus, t, { stil = false } = {}) {
  const q = toestand(modus, t), [sx, sy] = q.s, [rx, ry] = q.r;
  const stuk = (x, y, k, kop) => `<g transform="translate(${n1(x)} ${n1(y)})"><path d="M-19 0H19V44H-19Z" fill="${k}" stroke="${INK}" stroke-width="2"/>${kop}</g>`;
  let s = `<rect width="420" height="300" fill="#fff"/><path transform="translate(200 190)" d="${enzymPad(q.open, 88, !['cofactor', 'penicilline'].includes(modus))}" fill="${KE}" stroke="${INK}" stroke-width="2" stroke-linejoin="round"/>` + tekst('enzym', 176, 232, 't', 'middle', 16);
  if (modus === 'penicilline') { const d = q.weg, bw = (x, y, o = 1) => `<g opacity="${n1(o)}">${stuk(x, y, KS, `<circle cy="-14" r="20" fill="${KS}" stroke="${INK}" stroke-width="2"/>`)}</g>`, o = 1 - F(d, .7, 1), [x, y] = [sx + 134 * d, sy + 66 * d - 80 * Math.sin(d * Math.PI)]; if (q.p > 0) s += `<line x1="${n1(x)}" y1="${n1(y - 14)}" x2="${n1(x + 41)}" y2="${n1(y - 14)}" stroke="${INK}" stroke-width="5" opacity="${n1(q.p === 1 ? o : 0)}"/>` + bw(meng(330, x + 41, q.p), meng(-40, y, q.p), o); if (d < 1) s += bw(x, y, o); }
  else if (q.weg < 1) { const g = q.p * 5, op = 1 - F(q.weg, .7, 1); s += `<g opacity="${n1(op)}">` + (q.p < .5 ? stuk(sx, sy, KS, `<circle cy="-14" r="20" fill="${KS}" stroke="${INK}" stroke-width="2"/>`) : `<path transform="translate(${n1(sx + 90 * q.weg)} ${n1(sy - 120 * q.weg)})" d="M-19 0H19V44H-19Z" fill="#9fd6a6" stroke="${INK}" stroke-width="2"/><circle cx="${n1(sx - 90 * q.weg)}" cy="${n1(sy - 14 - g - 80 * q.weg)}" r="20" fill="#f4a261" stroke="${INK}" stroke-width="2"/>`) + '</g>'; }
  if (modus === 'cofactor') { const m = `<circle cx="${PC[0]}" cy="${PC[1]}" r="17" fill="#fff" stroke="${INK}" stroke-width="1.6" stroke-dasharray="4 3"/><circle cx="${n1(rx)}" cy="${n1(ry)}" r="17" fill="#f0a030" stroke="${INK}" stroke-width="2"/><text x="${n1(rx)}" y="${n1(ry + 5)}" font-size="12" text-anchor="middle" class="t">Mg²⁺</text>`; s += m; }
  else if (modus === 'penicilline') { s += stuk(rx, ry, KI, `<path d="M-20 -34H20V0H-20Z" fill="${KI}" stroke="${INK}" stroke-width="2"/>`) + bacterie(q.gat || 0); }
  else if (modus === 'competitief') s += stuk(rx, ry, KI, `<path d="M0 -36L22 -14L0 4L-22 -14Z" fill="${KI}" stroke="${INK}" stroke-width="2"/>`); else s += `<g transform="translate(${n1(rx)} ${n1(ry)})">${wig(modus === 'remmer' ? KI : KA)}</g>`;
  s += tekst('actief centrum', 12, 128) + lijn(104, 128, 176, 134); if (!['cofactor', 'penicilline'].includes(modus)) s += tekst('allosterische plek', 408, 172, 't', 'end') + (modus === 'competitief' ? lijn(330, 178, 280, 206) : lijn(330, 178, 284, 200));
  if (!stil) s += `<g>${[0, 1, 2, 3].map(i => `<circle cx="${18 + i * 16}" cy="284" r="5" fill="${i === q.fase ? '#6d28d9' : '#cbd5e1'}"/>`).join('')}</g>`;
  return { s, fase: q.fase };
}

/* ---------- keten met eindproductremming ---------- */
export const KETEN = { v1: 4, v: 6, Km: 3, K: 8, n: 6 };
export const nieuweKeten = () => ({ t: 0, A: 0, B: 0, P: 0, hist: [[0, 0]] });
/** Deel van de E1-moleculen dat nog werkt. */
export const vrijDeel = (P, rem = true) => rem ? 1 / (1 + (P / KETEN.K) ** 2) : 1;
export const snelheden = (k, o) => { const { v1, v, Km } = KETEN; return { v1: o.e1 === false ? 0 : v1 * vrijDeel(k.P, o.rem), v2: o.e2 === false ? 0 : v * k.A / (k.A + Km), v3: o.e3 === false ? 0 : v * k.B / (k.B + Km), uit: Math.min(o.verbruik, k.P * 4) }; };
/** Eén tijdstap; o = {rem, verbruik (moleculen per s), e1, e2, e3}. */
export function ketenStap(k, dt, o) {
  const q = snelheden(k, o); k.t += dt; k.A = Math.max(0, k.A + (q.v1 - q.v2) * dt); k.B = Math.max(0, k.B + (q.v2 - q.v3) * dt); k.P = Math.max(0, k.P + (q.v3 - q.uit) * dt);
  if (k.t - k.hist.at(-1)[0] >= .5) { k.hist.push([k.t, k.P]); if (k.hist.length > 160) k.hist.shift(); } return q;
}
export function ketenLoop(o, duur, k = nieuweKeten()) { for (let i = 0; i < duur * 20; i++) ketenStap(k, .05, o); return k; }
const vak = (n, x, y, kol, max, k) => { let s = ''; const m = Math.min(max, Math.round(n)); for (let i = 0; i < m; i++) s += `<circle cx="${x + i % kol * 11}" cy="${y + Math.floor(i / kol) * 11}" r="4.6" fill="${k}" stroke="${INK}"/>`; return s; };
export function ketenSVG(k, o, { tok = [], stil = false } = {}) {
  const bezet = Math.round(KETEN.n * (1 - vrijDeel(k.P, o.rem))); let s = '<rect width="420" height="300" fill="#fff"/>';
  s += tekst('E1', 68, 18, 't', 'middle', 14) + tekst('E2', 196, 40, 't', 'middle', 14) + tekst('E3', 290, 40, 't', 'middle', 14) + tekst('S', 10, 76, 't', 'start', 14) + tekst('A', 146, 40, 'm', 'middle') + tekst('B', 243, 40, 'm', 'middle') + tekst('eindproduct P', 372, 18, 't', 'middle');
  const mini = (x, y, r, aan, op, extra = '') => `<g><path transform="translate(${x} ${y})" d="${enzymPad(op ? 1 : 0, r, r < 20)}" fill="${aan ? KE : '#c9ced6'}" stroke="${INK}" stroke-width="1.4" stroke-linejoin="round"/>${extra}${aan ? '' : `<path d="M${x - r * .6} ${y - r * .6}L${x + r * .6} ${y + r * .6}M${x + r * .6} ${y - r * .6}L${x - r * .6} ${y + r * .6}" stroke="#b3261e" stroke-width="3"/>`}</g>`;
  for (let i = 0; i < KETEN.n; i++) { const x = 46 + i % 2 * 42, y = 42 + Math.floor(i / 2) * 38, b = i < bezet; s += mini(x, y, 15, o.e1 !== false, !b, b ? `<circle cx="${x + 14}" cy="${y + 6}" r="5" fill="${KP}" stroke="${INK}"/>` : ''); }
  s += mini(196, 76, 24, o.e2 !== false, true) + mini(290, 76, 24, o.e3 !== false, true);
  s += vak(k.A, 130, 58, 4, 20, '#f6e7a8') + vak(k.B, 227, 58, 4, 20, '#cfe3a1') + `<rect x="328" y="26" width="86" height="104" rx="8" fill="#fdf3ee" stroke="#cbd5e1"/>` + vak(k.P, 340, 40, 7, 49, KP);
  if (k.A > 20) s += tekst(String(Math.round(k.A)), 146, 128, 'm', 'middle', 12); if (k.B > 20) s += tekst(String(Math.round(k.B)), 243, 128, 'm', 'middle', 12); s += tekst(`${Math.round(k.P)} deeltjes`, 371, 144, 't', 'middle', 12);
  for (const q of tok) s += `<circle cx="${n1(q.x)}" cy="${n1(q.y)}" r="4.6" fill="${q.k}" stroke="${INK}"/>`;
  if (o.rem) s += `<path d="M330 134V160H68V136" fill="none" stroke="#b3261e" stroke-width="2" stroke-dasharray="5 4"/><path d="M60 136H76" stroke="#b3261e" stroke-width="4"/>` + `<text x="200" y="155" text-anchor="middle" font-size="13" fill="#b3261e">P remt E1</text>`; else s += tekst('P bindt niet aan E1', 200, 155, 'm', 'middle');
  const t1 = Math.max(60, k.t), t0 = t1 - 60, X = t => 40 + (t - t0) / 60 * 368, H = k.hist.filter(h => h[0] >= t0), top = Math.max(20, ...H.map(h => h[1])), Y = v => 276 - v / top * 84;
  s += `<path d="M40 188V276H410" fill="none" stroke="#94a3b8"/>` + tekst(String(Math.round(top)), 34, 196, 'm', 'end', 11) + tekst('0', 34, 280, 'm', 'end', 11) + tekst('hoeveelheid P', 48, 186, 't', 'start', 12) + tekst('tijd · laatste minuut', 410, 292, 'm', 'end', 11);
  if (stil) s += tekst('?', 224, 244, 'm', 'middle', 36); else if (H.length > 1) s += `<polyline points="${H.map(h => `${n1(X(h[0]))},${n1(Y(h[1]))}`).join(' ')}" fill="none" stroke="${KP}" stroke-width="3"/>`;
  return s;
}
/** Banen van losse deeltjes tussen de enzymen. */
export const BAAN = { v1: [[104, 80], [140, 70], '#f6e7a8'], v2: [[218, 76], [240, 70], '#cfe3a1'], v3: [[314, 76], [352, 72], KP], uit: [[400, 120], [418, 160], KP], s: [[-6, 88], [30, 80], KS] };
/** Welk enzym staat op deze plek van het beeld? */
export const enzymOp = (x, y) => x > 26 && x < 108 && y > 20 && y < 140 ? 'e1' : Math.hypot(x - 196, y - 76) < 30 ? 'e2' : Math.hypot(x - 290, y - 76) < 30 ? 'e3' : null;
