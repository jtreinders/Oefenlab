/* =====================================================================
   Gravitatielab – hemellichamen tekenen zodat ze op het echte lijken.
   Elke bol krijgt een eigen textuur (lengte × breedte), wordt als bol
   geprojecteerd, belicht vanuit de richting van de zon en kan draaien.
   Alles wordt hier berekend; er wordt niets van buiten geladen.
   ===================================================================== */

/* ---------- ruis (vaste seed, zodat elke planeet er altijd hetzelfde uitziet) ---------- */
function hash(i, j, k, s) { let h = (i * 374761393 + j * 668265263 + k * 1274126177 + s * 982451653) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967295; }
const glad = t => t * t * (3 - 2 * t);
function ruis(x, y, z, s) {
  const i = Math.floor(x), j = Math.floor(y), k = Math.floor(z), fx = glad(x - i), fy = glad(y - j), fz = glad(z - k);
  const L = (a, b, t) => a + (b - a) * t;
  return L(L(L(hash(i, j, k, s), hash(i + 1, j, k, s), fx), L(hash(i, j + 1, k, s), hash(i + 1, j + 1, k, s), fx), fy),
    L(L(hash(i, j, k + 1, s), hash(i + 1, j, k + 1, s), fx), L(hash(i, j + 1, k + 1, s), hash(i + 1, j + 1, k + 1, s), fx), fy), fz);
}
function fbm(x, y, z, s, oct = 5) { let a = 0.5, f = 1, t = 0, n = 0; for (let o = 0; o < oct; o++) { t += a * ruis(x * f, y * f, z * f, s + o); n += a; a *= 0.5; f *= 2.03; } return t / n; }
const mix = (c1, c2, t) => [c1[0] + (c2[0] - c1[0]) * t, c1[1] + (c2[1] - c1[1]) * t, c1[2] + (c2[2] - c1[2]) * t];
const klem = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const stap = (a, b, x) => { const t = klem((x - a) / (b - a)); return t * t * (3 - 2 * t); };

/* ---------- texturen: kleur(breedte φ, lengte λ, punt op de bol) ---------- */
const TEX = {
  aarde(f, l, p) {
    const n = fbm(p[0] * 1.8 + 3, p[1] * 1.8, p[2] * 1.8, 11, 6), lat = Math.abs(f) * 180 / Math.PI;
    let c;
    if (n > 0.53) {
      const h = stap(0.53, 0.72, n), woestijn = stap(12, 22, lat) * (1 - stap(30, 38, lat)) * stap(0.45, 0.6, fbm(p[0] * 4, p[1] * 4, p[2] * 4, 5, 3));
      c = mix(mix([62, 122, 54], [120, 112, 70], h), [206, 178, 120], woestijn);
    } else c = mix([22, 60, 128], [38, 102, 170], stap(0.35, 0.53, n));
    if (lat > 68 + 6 * fbm(p[0] * 5, p[1] * 5, p[2] * 5, 8, 2)) c = [236, 242, 247];
    const w = stap(0.56, 0.72, fbm(p[0] * 3.2 + 9, p[1] * 3.2, p[2] * 6.0, 21, 5));
    return mix(c, [250, 252, 255], w * 0.85);
  },
  maan(f, l, p) {
    const zee = stap(0.5, 0.62, fbm(p[0] * 1.5 + 7, p[1] * 1.5, p[2] * 1.5, 31, 4)) * (p[2] > -0.2 ? 1 : 0.4);
    let c = mix([178, 176, 170], [104, 104, 106], zee);
    const k = fbm(p[0] * 9, p[1] * 9, p[2] * 9, 33, 3); c = mix(c, [205, 203, 198], stap(0.62, 0.7, k) * 0.7); c = mix(c, [120, 118, 116], stap(0.66, 0.74, fbm(p[0] * 14, p[1] * 14, p[2] * 14, 35, 2)) * 0.4);
    return c;
  },
  mars(f, l, p) {
    const n = fbm(p[0] * 2 + 1, p[1] * 2, p[2] * 2, 41, 5);
    let c = mix([196, 98, 52], [150, 70, 40], stap(0.45, 0.65, n)); c = mix(c, [224, 150, 96], stap(0.55, 0.75, fbm(p[0] * 5, p[1] * 5, p[2] * 5, 43, 3)) * 0.4);
    if (Math.abs(f) > 1.3 - 0.08 * ruis(p[0] * 6, p[1] * 6, p[2] * 6, 45)) c = [240, 236, 230];
    return c;
  },
  venus(f, l, p) { const n = fbm(p[0] * 2 + Math.sin(f * 6), p[1] * 2, p[2] * 1.2, 51, 4); return mix([232, 208, 150], [250, 236, 196], stap(0.35, 0.7, n)); },
  mercurius(f, l, p) { const n = fbm(p[0] * 6, p[1] * 6, p[2] * 6, 61, 4); return mix([122, 114, 106], [178, 168, 156], n); },
  jupiter(f, l, p) {
    const s = Math.sin(f), w = 0.08 * (fbm(p[0] * 3, p[1] * 3, p[2] * 8, 71, 4) - 0.5), b = Math.sin((s + w) * 21);
    let c = mix([214, 172, 124], [240, 226, 204], stap(-0.3, 0.6, b)); c = mix(c, [168, 112, 74], stap(0.55, 0.95, -b) * 0.6 * (1 - stap(0.8, 0.95, Math.abs(s))));
    const dl = ((l + Math.PI) % (2 * Math.PI)) - Math.PI, df = f + 0.38, v = (dl / 0.28) ** 2 + (df / 0.09) ** 2;
    if (v < 1) c = mix(c, [196, 92, 62], (1 - v) ** 0.5 * 0.9);
    return c;
  },
  saturnus(f, l, p) { const s = Math.sin(f), b = Math.sin(s * 16 + 0.6 * fbm(p[0] * 2, p[1] * 2, p[2] * 6, 81, 3)); return mix([214, 186, 128], [240, 222, 172], stap(-0.4, 0.7, b)); },
  zon(f, l, p) { const g = fbm(p[0] * 14, p[1] * 14, p[2] * 14, 91, 3), v = stap(0.62, 0.72, fbm(p[0] * 4, p[1] * 4, p[2] * 4, 93, 3)) * 0.25; return mix(mix([255, 196, 60], [255, 232, 120], g), [214, 120, 30], v); },
  phobos(f, l, p) { const n = fbm(p[0] * 5, p[1] * 5, p[2] * 5, 101, 4); return mix([96, 86, 78], [150, 138, 124], n); },
  io(f, l, p) { const n = fbm(p[0] * 4, p[1] * 4, p[2] * 4, 111, 4), v = stap(0.68, 0.74, fbm(p[0] * 8, p[1] * 8, p[2] * 8, 113, 2)); return mix(mix([230, 206, 96], [204, 144, 70], stap(0.4, 0.7, n)), [70, 50, 34], v); },
  titan(f, l, p) { return mix([206, 150, 70], [228, 178, 96], fbm(p[0] * 2, p[1] * 2, p[2] * 4, 121, 3)); },
  komeet(f, l, p) { const n = fbm(p[0] * 4, p[1] * 4, p[2] * 4, 131, 4); return mix([58, 56, 54], [110, 106, 100], n); }
};
const ATMOS = { aarde: [130, 180, 255, 0.55], venus: [255, 240, 200, 0.35], titan: [240, 190, 100, 0.5], mars: [240, 170, 130, 0.2] };
const VORM = { phobos: [0.16, 0.07, 1.2], komeet: [0.24, 0.1, 0.4] };   // onregelmatige vorm: amplitude 2θ, 3θ, fase
export const ROTATIE = { aarde: 86164, maan: 2.36e6, mars: 88642, venus: -2.1e7, mercurius: 5.07e6, jupiter: 35730, saturnus: 38362, zon: 2.19e6, phobos: 27554, io: 152854, titan: 1.378e6, komeet: 44640 };

const texCache = {};
function textuur(k) {
  if (texCache[k]) return texCache[k];
  const TW = k === 'aarde' ? 512 : 256, TH = TW / 2;
  const f = TEX[k] || TEX.mercurius, d = new Uint8ClampedArray(TW * TH * 3);
  for (let j = 0; j < TH; j++) { const phi = Math.PI / 2 - (j + 0.5) / TH * Math.PI, cf = Math.cos(phi), sf = Math.sin(phi);
    for (let i = 0; i < TW; i++) { const lam = (i + 0.5) / TW * 2 * Math.PI - Math.PI, p = [cf * Math.cos(lam), cf * Math.sin(lam), sf], c = f(phi, lam, p), o = (j * TW + i) * 3; d[o] = c[0]; d[o + 1] = c[1]; d[o + 2] = c[2]; } }
  return (texCache[k] = { d, TW, TH });
}

/* ---------- een bol renderen naar een eigen canvasje (met cache) ---------- */
const bolCache = new Map(), MAXR = 150;
function bolBeeld(k, rr, rot, lx, ly, lz) {
  const sleutel = `${k}|${rr}|${Math.round(rot * 45)}|${Math.round(lx * 12)},${Math.round(ly * 12)},${Math.round(lz * 12)}`;
  if (bolCache.has(sleutel)) { const c = bolCache.get(sleutel); bolCache.delete(sleutel); bolCache.set(sleutel, c); return c; }
  const { d: T, TW, TH } = textuur(k), vormF = VORM[k] ? 1.45 : 1, n = Math.ceil(rr * 2 * vormF) + 2, cv = document.createElement('canvas'); cv.width = cv.height = n;
  const c2 = cv.getContext('2d'), img = c2.createImageData(n, n), d = img.data, zon = k === 'zon', at = ATMOS[k], vorm = VORM[k];
  for (let py = 0; py < n; py++) for (let px = 0; px < n; px++) {
    let x = (px + 0.5 - n / 2) / rr, y = (n / 2 - py - 0.5) / rr;
    let schaal = 1; if (vorm) { const a = Math.atan2(y, x); schaal = 1 + vorm[0] * Math.cos(2 * a + vorm[2]) + vorm[1] * Math.cos(3 * a + 2 * vorm[2]); x /= schaal; y /= schaal; }
    const d2 = x * x + y * y; if (d2 > 1.0) { const rand = (1 - Math.sqrt(d2)) * rr * schaal + 1; if (rand <= 0) continue; }
    const z = Math.sqrt(Math.max(0, 1 - d2)), lat = Math.asin(klem(y, -1, 1)); let lon = Math.atan2(x, z) + rot;
    lon = ((lon + Math.PI) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    // bilineair bemonsteren: geen blokjes
    const fu = lon / (2 * Math.PI) * TW - 0.5, fv = klem((0.5 - lat / Math.PI) * TH - 0.5, 0, TH - 1.001), u0 = Math.floor(fu), v0 = Math.floor(fv), du = fu - u0, dv = fv - v0;
    const ua = (u0 + TW) % TW, ub = (u0 + 1 + TW) % TW, va = v0, vb = Math.min(TH - 1, v0 + 1);
    const o1 = (va * TW + ua) * 3, o2 = (va * TW + ub) * 3, o3 = (vb * TW + ua) * 3, o4 = (vb * TW + ub) * 3;
    const w1 = (1 - du) * (1 - dv), w2 = du * (1 - dv), w3 = (1 - du) * dv, w4 = du * dv;
    let r = T[o1] * w1 + T[o2] * w2 + T[o3] * w3 + T[o4] * w4, g = T[o1 + 1] * w1 + T[o2 + 1] * w2 + T[o3 + 1] * w3 + T[o4 + 1] * w4, b = T[o1 + 2] * w1 + T[o2 + 2] * w2 + T[o3 + 2] * w3 + T[o4 + 2] * w4;
    if (zon) { const ld = 0.55 + 0.45 * Math.sqrt(z); r *= ld; g *= ld; b *= ld; }
    else {
      const licht = Math.max(0, x * lx + y * ly + z * lz), s = 0.13 + 0.87 * Math.pow(licht, 0.85);
      r *= s; g *= s; b *= s;
      if (at) { const rim = Math.pow(1 - z, 3) * at[3] * (0.25 + 0.75 * licht); r = r + (at[0] - r) * rim; g = g + (at[1] - g) * rim; b = b + (at[2] - b) * rim; }
    }
    const q = (py * n + px) * 4, alfa = d2 > 1 ? klem((1 - Math.sqrt(d2)) * rr * schaal + 1) : 1;
    d[q] = r; d[q + 1] = g; d[q + 2] = b; d[q + 3] = 255 * alfa;
  }
  c2.putImageData(img, 0, 0);
  bolCache.set(sleutel, cv); if (bolCache.size > 60) bolCache.delete(bolCache.keys().next().value);
  return cv;
}

/**
 * Tekent een hemellichaam.
 * k: sleutel (aarde, maan, zon, mars, …) · x, y: midden · r: straal in px
 * opties.rot: draaiing (rad) · opties.licht: hoek (canvas, rad) waar het licht vandaan komt; leeg = linksboven
 */
export function tekenHemellichaam(ctx, k, x, y, r, { rot = 0, licht = null, ringen = true } = {}) {
  if (r < 0.5) return;
  if (k === 'zon') {
    const g = ctx.createRadialGradient(x, y, r * 0.9, x, y, r * 1.9 + 6);
    g.addColorStop(0, 'rgba(255,190,60,0.45)'); g.addColorStop(1, 'rgba(255,190,60,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, r * 1.9 + 6, 0, 7); ctx.fill();
  }
  let lx = -0.55, ly = 0.45, lz = 0.7;
  if (licht !== null) { lx = Math.cos(licht) * 0.94; ly = -Math.sin(licht) * 0.94; lz = 0.34; }
  const nl = Math.hypot(lx, ly, lz); lx /= nl; ly /= nl; lz /= nl;
  const rr = Math.max(3, Math.min(MAXR, Math.round(r)));
  const ring = k === 'saturnus' && ringen;
  if (ring) saturnusRing(ctx, x, y, r, true);
  const beeld = bolBeeld(k, rr, rot, lx, ly, lz), s = r / rr, n = beeld.width;
  ctx.save(); ctx.imageSmoothingEnabled = true; ctx.drawImage(beeld, x - n / 2 * s, y - n / 2 * s, n * s, n * s); ctx.restore();
  if (ring) saturnusRing(ctx, x, y, r, false);
}
function saturnusRing(ctx, x, y, r, achter) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(-0.38);
  ctx.beginPath(); if (achter) ctx.rect(-r * 3, -r * 3, r * 6, r * 3); else ctx.rect(-r * 3, 0, r * 6, r * 3); ctx.clip();
  [[1.25, 0.18, 'rgba(196,170,120,.55)'], [1.5, 0.22, 'rgba(226,206,160,.85)'], [1.78, 0.14, 'rgba(206,186,140,.7)'], [2.05, 0.1, 'rgba(190,170,130,.5)']]
    .forEach(([f, w, kl]) => { ctx.beginPath(); ctx.ellipse(0, 0, r * f, r * f * 0.32, 0, 0, Math.PI * 2); ctx.strokeStyle = kl; ctx.lineWidth = Math.max(1, r * w); ctx.stroke(); });
  ctx.restore();
}

/** Komeetstaart: wijst van de zon af, langer dichter bij de zon. */
export function tekenStaart(ctx, x, y, hoekVanZon, lengte, r) {
  const ex = x + Math.cos(hoekVanZon) * lengte, ey = y + Math.sin(hoekVanZon) * lengte;
  const g = ctx.createLinearGradient(x, y, ex, ey); g.addColorStop(0, 'rgba(120,170,230,0.55)'); g.addColorStop(1, 'rgba(120,170,230,0)');
  const px = -Math.sin(hoekVanZon), py = Math.cos(hoekVanZon), b = Math.max(3, r * 1.6);
  ctx.beginPath(); ctx.moveTo(x + px * b * 0.5, y + py * b * 0.5); ctx.quadraticCurveTo(ex * 0.6 + x * 0.4 + px * b * 1.5, ey * 0.6 + y * 0.4 + py * b * 1.5, ex + px * b * 2, ey + py * b * 2);
  ctx.lineTo(ex - px * b * 2, ey - py * b * 2); ctx.quadraticCurveTo(ex * 0.6 + x * 0.4 - px * b * 1.5, ey * 0.6 + y * 0.4 - py * b * 1.5, x - px * b * 0.5, y - py * b * 0.5); ctx.closePath();
  ctx.fillStyle = g; ctx.fill();
  const c = ctx.createRadialGradient(x, y, 0, x, y, b * 2.2); c.addColorStop(0, 'rgba(200,225,255,0.8)'); c.addColorStop(1, 'rgba(200,225,255,0)'); ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, b * 2.2, 0, 7); ctx.fill();
}

/** Kunstmaan: romp met twee zonnepanelen, panelen loodrecht op de richting naar de planeet. */
export function tekenSatelliet(ctx, x, y, hoekNaarCentrum, s = 1) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(hoekNaarCentrum);
  ctx.fillStyle = '#2f4f8f'; ctx.strokeStyle = '#16233b'; ctx.lineWidth = 1;
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.rect(-2.5 * s, k * 4 * s - (k < 0 ? 9 * s : 0), 5 * s, 9 * s); ctx.fill(); ctx.stroke(); }
  ctx.fillStyle = '#d9d4c8'; ctx.beginPath(); ctx.rect(-3.5 * s, -3.5 * s, 7 * s, 7 * s); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#9aa3ad'; ctx.beginPath(); ctx.arc(-4.5 * s, 0, 1.6 * s, 0, 7); ctx.fill();
  ctx.restore();
}
