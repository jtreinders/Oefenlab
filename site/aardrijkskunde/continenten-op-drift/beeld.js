// Tekeningen bij Continenten op drift: een wereldbol met echte plaatbewegingen en schematische doorsneden.
import { INKT, WATER, stip, tekst, boom } from '../beweging.js';
import { LAND, GRENS, PUNT } from './aarde.js';
import { klem, vec, matrix, maal, plekOp, RAD, LAAG } from './model.js';
const glad = x => { x = klem(x); return x * x * (3 - 2 * x); }, f1 = v => v.toFixed(1);
export const KL = { na: '#d9a05b', za: '#e2c14e', eu: '#8fb46a', az: '#6fa287', in: '#d97b5f', af: '#c98f86', au: '#a889b8', an: '#c9d6dc' };
export const deel = p => { p = String(p); return p[0] === '1' ? 'na' : p[0] === '2' ? 'za' : p[0] === '3' ? 'eu' : p[0] === '4' || p[0] === '6' || p[0] === '9' ? 'az' : p[0] === '5' ? 'in' : p[0] === '7' ? 'af' : /^801(?!21)/.test(p) || p[0] !== '8' ? 'au' : 'an'; };
const NAAM = { newyork: 'Noord-Amerika', brazilie: 'Zuid-Amerika', sahara: 'Afrika', nl: 'Nederland', india: 'India', antarctica: 'Antarctica', australie: 'Australië' };
const VLAK = Object.entries(LAND).map(([p, rs]) => [p, deel(p), rs.map(r => { const v = []; for (let i = 0; i < r.length; i += 2) v.push(vec(r[i], r[i + 1])); return v; })]);
const LIJN = Object.fromEntries(Object.entries(GRENS).map(([t, g]) => [t, Object.fromEntries(Object.entries(g).map(([k, ls]) => [k, ls.map(l => { const v = []; for (let i = 0; i < l.length; i += 2) v.push(vec(l[i], l[i + 1])); return v; })]))]));
const kijk = (lon, lat) => { const a = lon * RAD, b = lat * RAD; return ([x, y, z]) => { const u = x * Math.cos(a) + y * Math.sin(a), v = -x * Math.sin(a) + y * Math.cos(a); return [v, z * Math.cos(b) - u * Math.sin(b), u * Math.cos(b) + z * Math.sin(b)]; }; };
/** Wereldbol op tijd t. o: { lon, lat, grenzen, namen, punten: [{ids, kleur, vorm}], volg } */
export function bol(t, { lon = 0, lat = 15, grenzen = true, namen = true, punten = [], volg = null } = {}) {
  const X = 450, Y = 235, R = 218, K = kijk(lon, lat), P = ([a, b]) => f1(X + a * R) + ' ' + f1(Y - b * R);
  let s = `<rect width="900" height="470" fill="#1d3a4d"/><circle cx="${X}" cy="${Y}" r="${R}" fill="#5aa9cf"/>`;
  for (const b of [-60, -30, 0, 30, 60]) { let d = '', pen = 0; for (let l = -180; l <= 180; l += 6) { const q = K(vec(l, b)); if (q[2] > 0) { d += (pen ? 'L' : 'M') + P(q); pen = 1; } else pen = 0; } s += `<path d="${d}" fill="none" stroke="#fff" stroke-width="${b ? 1.2 : 2.6}" opacity=".55"/>`; }
  let rand = '', vlak = ''; for (const [p, d, rs] of VLAK) { const m = matrix(p, t); let pad = ''; for (const r of rs) { let zicht = 0; const q = r.map(v => { const w = K(maal(m, v)); if (w[2] > 0) zicht++; else { const n = Math.hypot(w[0], w[1]) || 1; w[0] /= n; w[1] /= n; } return P(w); }); if (zicht) pad += 'M' + q.join('L') + 'Z'; } if (pad) { rand += pad; vlak += `<path d="${pad}" fill="${KL[d]}" stroke="${KL[d]}" stroke-width="1.2"/>`; } }
  s += `<path d="${rand}" fill="none" stroke="${INKT}" stroke-width="3.6" stroke-linejoin="round"/>${vlak}`;
  if (grenzen) for (const [k, kl] of [['r', '#e8552b'], ['s', '#1d211c']]) { let d = ''; for (const l of LIJN[Math.round(t / 20) * 20][k]) { let pen = 0; for (const v of l) { const w = K(v); if (w[2] > .02) { d += (pen ? 'L' : 'M') + P(w); pen = 1; } else pen = 0; } } s += `<path d="${d}" fill="none" stroke="${kl}" stroke-width="3.4" stroke-linejoin="round"/>`; }
  for (const { ids, kleur, vorm, lijn } of punten) { const q = ids.map(i => K(vec(...plekOp(i, t)))); if (lijn) { let d = '', pen = 0; for (const w of q) { if (w[2] > 0) { d += (pen ? 'L' : 'M') + P(w); pen = 1; } else pen = 0; } s += `<path d="${d}" fill="none" stroke="#fff" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${kleur}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`; }
    else for (const w of q) if (w[2] > 0) { const x = X + w[0] * R, y = Y - w[1] * R; s += vorm === 'ruit' ? `<path d="M${f1(x)} ${f1(y - 13)}l13 13l-13 13l-13 -13Z" fill="${kleur}" stroke="#fff" stroke-width="3"/>` : vorm === 'drie' ? `<path d="M${f1(x)} ${f1(y - 13)}l13 23h-26Z" fill="${kleur}" stroke="#fff" stroke-width="3"/>` : vorm === 'vier' ? `<rect x="${f1(x - 10)}" y="${f1(y - 10)}" width="20" height="20" fill="${kleur}" stroke="#fff" stroke-width="3"/>` : `<circle cx="${f1(x)}" cy="${f1(y)}" r="11" fill="${kleur}" stroke="#fff" stroke-width="3"/>`; } }
  if (namen) for (const [i, n] of Object.entries(NAAM)) { if (volg === i) continue; const w = K(vec(...plekOp(i, t))); if (w[2] > .25) s += tekst(X + w[0] * R, Y - w[1] * R, n, { a: 'middle', m: 21 }); }
  if (volg) { const w = K(vec(...plekOp(volg, t))); if (w[2] > 0) s += `<circle cx="${f1(X + w[0] * R)}" cy="${f1(Y - w[1] * R)}" r="12" fill="#b3261e" stroke="#fff" stroke-width="4"/>`; }
  const e = K(vec(lon - 62, 0)); if (e[2] > 0) s += tekst(X + e[0] * R + 12, Y - e[1] * R - 6, 'evenaar', { m: 19 });
  return s + `<circle cx="${X}" cy="${Y}" r="${R}" fill="none" stroke="#fff" stroke-width="3"/>` + tekst(24, 44, t < 1 ? 'nu' : `${Math.round(t)} miljoen`, { m: 30 }) + (t < 1 ? '' : tekst(24, 78, 'jaar geleden', { m: 24 }));
}

/* ---------- de motor: rug, plaat en duikende plaat ---------- */
export function motor(slab, oud, v, t) {
  // Rechts het continent: de korst met daaronder het harde deel van de mantel. Daaronder loopt de asthenosfeer door.
  const s0 = slab / 100, schuif = (t * v * 9) % 60, L = 60 + s0 * 150; let s = `<rect width="900" height="430" fill="#dcebf5"/><path d="M0 96H900V430H0Z" fill="${WATER}"/><path d="M0 190H900V430H0Z" fill="#c96a4a"/>`;
  s += `<path d="M640 186L640 150Q700 118 760 110L900 104V252H716Z" fill="#5f6b70" stroke="${INKT}" stroke-width="3"/><path d="M640 186L640 150Q700 118 760 110L900 104V196H652Z" fill="#cbb79a" stroke="${INKT}" stroke-width="3"/>` + boom(800, 110, .6) + boom(860, 107, .5) + `<path d="M716 128L744 70H760L790 112Z" fill="#6f6a68" stroke="${INKT}" stroke-width="2.5"/>`;
  const dik = 14 + oud * .22, top = x => 128 + 46 * Math.sqrt(klem((x - 130) / 470)); // plaat zakt en wordt dikker met de ouderdom
  const xs = [...Array(24)].map((_, i) => 130 + i * 20.5), hoek = 40 * RAD, ex = 600, ey = top(600);
  s += `<path d="M130 128L${xs.map(x => f1(x) + ' ' + f1(top(x))).join('L')}Q${ex + 26} ${f1(ey + 4)} ${f1(ex + 26 + L * Math.cos(hoek))} ${f1(ey + 14 + L * Math.sin(hoek))}l${f1(-dik * .75)} ${f1(dik * .8)}Q${ex - 6} ${f1(ey + dik + 10)} ${ex - 20} ${f1(ey + dik)}L${[...xs].reverse().map(x => f1(x) + ' ' + f1(top(x) + 5 + (dik - 5) * Math.sqrt(klem((x - 130) / 470)))).join('L')}Z" fill="#5f6b70" stroke="${INKT}" stroke-width="3"/>`;
  s += `<path d="M130 128L0 160V186L130 140Z" fill="#5f6b70" stroke="${INKT}" stroke-width="3"/><path d="M118 430Q112 240 128 140H136Q150 240 146 430Z" fill="#e8552b"/>`;
  for (let i = 0; i < 9; i++) { const x = 140 + (i * 60 + schuif) % 480, y = top(x); s += `<path d="M${f1(x)} ${f1(y + 3)}v${f1(5 + (dik - 5) * Math.sqrt(klem((x - 130) / 470)) - 5)}" stroke="#cfd6d8" stroke-width="4"/>`; }
  for (let i = 0; i < 6; i++) { const u = (t * .25 + i / 6) % 1; s += stip(132 + Math.sin(i + t) * 5, 420 - u * 280, 5, '#ffd23f'); }
  s += `<path d="M190 100h${f1(54 + Math.sin(t * 3) * 5)}m-15 -12l15 12l-15 12" stroke="#b3261e" stroke-width="8" fill="none"/>` + tekst(150, 74, 'ridge push', { m: 22 });
  if (slab > 4) { const a = ex + 40 + L * Math.cos(hoek), b = ey + 34 + L * Math.sin(hoek), k = 24 + s0 * 46 + Math.sin(t * 3) * 5, d = 5 + s0 * 7; s += `<path d="M${f1(a)} ${f1(b)}l${f1(k * .77)} ${f1(k * .64)}m-4 -22l4 22l-22 0" stroke="#fff" stroke-width="${f1(d)}" fill="none"/>` + tekst(630, 412, 'slab pull', { m: 22, a: 'end' }); }
  return s + tekst(20, 120, 'zee', { m: 21 }) + tekst(300, 300, 'asthenosfeer', { m: 22 }) + tekst(330, 40, `snelheid: ongeveer ${v.toFixed(1).replace('.', ',')} cm per jaar`, { m: 24 });
}

/* ---------- druk: plooien, overschuiven, een wortel ---------- */
const LAGEN = ['#d9b878', '#8fa37a', '#c98f86', '#b7a0b0', '#9c8f7a'];
export function druk(p, t) {
  const A = 46 * glad(p / .7), over = 120 * glad((p - .55) / .45), kort = 90 * p; let s = `<rect width="900" height="430" fill="#dcebf5"/><path d="M0 316H900V430H0Z" fill="#c96a4a"/>`;
  const y = (x, k) => 190 + k * 26 - glad(1 - Math.abs(x - 450) / 330) * (p * 62 * (1 - k * .5) + A * Math.sin((x - 450) / 46) * (1 - k * .1)) + glad(1 - Math.abs(x - 450) / 330) * p * 60 * (k / 5);
  const X0 = kort, X1 = 900 - kort, rij = k => [...Array(61)].map((_, i) => { const x = X0 + (X1 - X0) * i / 60; return f1(x) + ' ' + f1(y(x, k)); });
  LAGEN.forEach((kl, k) => { s += `<path d="M${rij(k).join('L')}L${rij(k + 1).reverse().join('L')}Z" fill="${kl}" stroke="${INKT}" stroke-width="2"/>`; });
  if (over > 4) { // het rechterpakket schuift langs een breuk naar links over de rest heen; aan de voorkant loopt het dun toe
    const N = 34, baan = (k, dy) => [...Array(N)].map((_, i) => { const u = i / (N - 1), w = glad(1 - u), x = 455 + u * (X1 - 455 - 20), a = x - over * w, voor = klem(i / 7), grond = y(a, 0); return [a, grond + (Math.min(y(x, k) - 30 * w + dy, grond + 200) - grond) * voor]; }), l = a => a.map(q => q.map(f1).join(' ')).join('L');
    const B = [baan(0, 0), baan(1, 0), baan(2, 0), baan(3, 0)]; for (let k = 2; k >= 0; k--) s += `<path d="M${l(B[k])}L${l([...B[k + 1]].reverse())}Z" fill="${LAGEN[k]}" stroke="${INKT}" stroke-width="2"/>`; s += `<path d="M${l(B[3])}" fill="none" stroke="#b3261e" stroke-width="5"/>`; }
  const q = 8 + Math.sin(t * 3) * 6; if (p > .02 && p < 1) s += `<path d="M${f1(X0 - 74 + q)} 250h50m-17 -14l17 14l-17 14M${f1(X1 + 74 - q)} 250h-50m17 -14l-17 14l17 14" stroke="#b3261e" stroke-width="9" fill="none"/>`;
  return s + tekst(450, 34, p < .06 ? 'vlakke lagen' : p < .6 ? 'plooien' : 'plooien en een overschuiving', { a: 'middle', m: 25 });
}
/* ---------- rek: horst en slenk, riftvallei, nieuwe oceaan ---------- */
export function rek(p, t) {
  const e = glad(p) * 250, open = Math.max(0, p - .55) / .45, zak = 74 * glad(p / .45), zee = open > .12, zeeY = 236; let s = `<rect width="900" height="430" fill="#dcebf5"/><path d="M0 340H900V430H0Z" fill="#c96a4a"/>`;
  const dik = 150 - 46 * glad(p / .6), schouder = 26 * glad(p / .5) * (1 - open * .7);
  s += `<path d="M${f1(450 - 60 - e)} 340Q450 ${f1(340 - 96 * glad(p / .55))} ${f1(510 + e)} 340V430H${f1(390 - e)}Z" fill="#e0764f"/>`;
  const blok = (a, b, c, d, y, h) => { let q = ''; LAGEN.forEach((kl, k) => { const u = k / 5, v = (k + 1) / 5; q += `<path d="M${f1(a + (c - a) * u)} ${f1(y + h * u)}L${f1(b + (d - b) * u)} ${f1(y + h * u)}L${f1(b + (d - b) * v)} ${f1(y + h * v)}L${f1(a + (c - a) * v)} ${f1(y + h * v)}Z" fill="${kl}" stroke="${INKT}" stroke-width="1.8"/>`; }); return q; };
  const go = open * 250; // open zee tussen de stukken continent
  if (zee) { const w = go + 62 + e * .16 - 30; s += `<path d="M${f1(450 - w - 130)} 300H${f1(450 - w)}V252H${f1(450 + w)}V300H${f1(450 + w + 130)}V345H${f1(450 - w - 130)}Z" fill="#e0764f"/><path d="M${f1(450 - w)} 264L450 246L${f1(450 + w)} 264V298L450 260L${f1(450 - w)} 298Z" fill="#4b4745" stroke="${INKT}" stroke-width="2"/>`; }
  // blokken van buiten naar binnen: horst, trede, slenk
  const r = zee ? go : 0, L = 450 - r, M = 450 + r, br = 62 + e * .16;
  if (!zee) s += blok(L - br, M + br, L - br + 34, M + br - 34, 190 + zak, dik - zak * .35);
  s += blok(L - br - 86, L - br - (zee ? -40 : 0), L - br - 52, L - br + 34 - (zee ? -6 : 0), 190 + zak * .55, dik - zak * .1) + blok(M + br - (zee ? 40 : 0), M + br + 86, M + br - 34 - (zee ? 6 : 0), M + br + 52, 190 + zak * .55, dik - zak * .1);
  s += blok(-20, L - br - 86, -20, L - br - 52, 190 - schouder, 150 + schouder) + blok(M + br + 86, 920, M + br + 52, 920, 190 - schouder, 150 + schouder);
  if (p > .06) for (const [a, k, h] of [[L - br - 86, 1, 0], [M + br + 86, -1, 0], ...(zee ? [] : [[L - br, 1, 1], [M + br, -1, 1]])]) s += `<path d="M${f1(a)} ${f1(h ? 190 + zak * .55 : 190 - schouder)}l${k * 34} ${f1(h ? dik - zak * .1 : 150 + schouder)}" stroke="#b3261e" stroke-width="4.5" stroke-dasharray="10 6"/>`;
  if (p > .3 && !zee) { s += `<path d="M446 340Q442 300 446 ${f1(196 + zak)}H454Q458 300 454 340Z" fill="#e8552b"/><path d="M424 ${f1(192 + zak)}L444 ${f1(160 + zak)}H456L476 ${f1(192 + zak)}Z" fill="#6f6a68" stroke="${INKT}" stroke-width="2.5"/>`; for (let i = 0; i < 4; i++) { const u = (t * .25 + i / 4) % 1; s += `<circle cx="${f1(450 + u * 26)}" cy="${f1(154 + zak - u * 50)}" r="${f1(5 + u * 12)}" fill="#8d8a88" opacity="${f1(.7 - u * .6)}"/>`; } s += `<path d="M${f1(478)} ${f1(190 + zak)}h${f1(br - 34)}v-9h${f1(-(br - 40))}Z" fill="${WATER}"/>`; }
  if (zee) { s += `<path d="M${f1(L - br - 80)} ${zeeY - 8}H${f1(M + br + 80)}V262H${f1(450 + go + 62 + e * .16 - 30)}L450 246L${f1(450 - go - 62 - e * .16 + 30)} 262H${f1(L - br - 80)}Z" fill="${WATER}" opacity=".85"/><path d="M445 340Q442 300 447 250H453Q458 300 455 340Z" fill="#e8552b"/>`; for (let i = 0; i < 8; i++) { const u = (t * .09 + i / 8) % 1, k = i % 2 ? 1 : -1; if (u * go < go - 8) s += `<path d="M${f1(450 + k * u * go)} ${f1(250 + u * 10)}v14" stroke="#cfd6d8" stroke-width="3.5"/>`; } }
  const q = Math.sin(t * 3) * 6; s += `<path d="M${f1(120 - q)} 380h-60m17 -14l-17 14l17 14M${f1(780 + q)} 380h60m-17 -14l17 14l-17 14" stroke="#b3261e" stroke-width="9" fill="none"/>`;
  const n = p < .06 ? 'rustige korst' : p < .3 ? 'horst en slenk' : !zee ? 'riftvallei met vulkaan en meer' : open < .5 ? 'smalle zee met een rug' : 'jonge oceaan';
  return s + (p > .1 && !zee ? tekst(450, 184 + zak * .2 - (p > .3 ? 60 : 0), 'slenk', { a: 'middle', m: 21 }) + tekst(L - br - 170, 178 - schouder, 'horst', { a: 'middle', m: 21 }) + tekst(M + br + 170, 178 - schouder, 'horst', { a: 'middle', m: 21 }) : '') + tekst(450, 34, n, { a: 'middle', m: 25 });
}

/* ---------- lift naar het midden van de aarde ---------- */
const KKL = ['#8c6b40', '#b06a55', '#d98a5f', '#c96a4a', '#f0a63c', '#ffe39a'];
export function lift(km, l, t) {
  const X = 470, Y = 940, R = 890, k = R / 6371, hoek = 27 * RAD; let s = '<rect width="900" height="980" fill="#10202c"/>';
  const wig = (r, kl) => `<path d="M${X} ${Y}L${f1(X - r * Math.sin(hoek))} ${f1(Y - r * Math.cos(hoek))}A${f1(r)} ${f1(r)} 0 0 1 ${f1(X + r * Math.sin(hoek))} ${f1(Y - r * Math.cos(hoek))}Z" fill="${kl}" stroke="${INKT}" stroke-width="2"/>`;
  let van = 0; LAAG.forEach((g, i) => { s += wig((6371 - van) * k, KKL[i]); van = g.tot; });
  for (let i = 0; i < 16; i++) { const h = ((i * 53 + 7) % 46 - 23) * RAD, u = (t * .02 + i / 16) % 1, r = (6371 - 380 - u * 2300) * k; s += stip(X + r * Math.sin(h), Y - r * Math.cos(h), 4, '#ffd9a8', .7); }
  const y = Y - (6371 - km) * k; s += `<path d="M${X} 50V${f1(y)}" stroke="#fff" stroke-width="5"/><rect x="${X - 20}" y="${f1(y - 18)}" width="40" height="36" rx="7" fill="#b3261e" stroke="#fff" stroke-width="4"/>`;
  const m = (a, b, q, kl = '#fff') => `<text x="${a}" y="${b}" style="font-size:27px;font-weight:700;fill:${kl}">${q}</text>`;
  s += m(24, 50, 'korst en', '#e8d5b5') + m(24, 82, 'lithosfeer', '#e8d5b5') + m(24, 250, 'mantel', '#f0b494') + m(24, 640, 'buitenkern', '#f7c777') + m(24, 860, 'binnenkern', '#ffe39a');
  return s + m(690, 640, `${km.toLocaleString('nl-NL').replace('.', '\u202f')} km`) + m(690, 676, `± ${l.T.toLocaleString('nl-NL').replace('.', '\u202f')} °C`) + m(690, 712, l.st.split(',')[0]);
}
