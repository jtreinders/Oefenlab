/* Kracht-en-bewegingslab – rekenmodel (zonder beeld, ook te testen met node).
   Eenheden: m, s, kg, N, J. g = 9,8 N/kg tenzij anders opgegeven. */

import {getalGoed, leesGetal as leesGedeeld, puntAanwijzing} from '../../gedeeld/nakijken.js';
export {puntAanwijzing};
export const G_AARDE = 9.8;

/* ---------- voortstuwen en tegenwerken ---------- */
/* p: {m, Fa (aandrijfkracht), k (luchtwrijving: F = k·v²), crol (rolwrijvingsgetal), Frem, g} */
export function ritKrachten(v, p) {
  const g = p.g ?? G_AARDE, rijdt = v > 1e-6;
  const Fl = p.k * v * v;
  const Fr = rijdt || p.Fa > p.crol * p.m * g ? p.crol * p.m * g : Math.min(p.Fa, p.crol * p.m * g);
  const Fa = p.Fa;
  // Bij stilstand houdt de rem precies tegen wat er na de rolwrijving overblijft.
  const Frem = rijdt ? (p.Frem || 0) : Math.min(p.Frem || 0, Math.max(0, Fa - Fr));
  let Fnet = Fa - Fl - Fr - Frem;
  if (!rijdt && Fnet < 0) Fnet = 0; // stilstaand voertuig gaat niet achteruit
  return {Fa, Fl, Fr, Frem, Fnet};
}
export function ritStap(st, p, dt) {
  const n = Math.max(1, Math.ceil(dt / .01)), h = dt / n;
  let {v, s} = st;
  for (let i = 0; i < n; i++) {
    const a = ritKrachten(v, p).Fnet / p.m;
    let vn = v + a * h;
    if (vn < 0) vn = 0;
    s += (v + vn) / 2 * h; v = vn;
  }
  return {v, s};
}
/* eindsnelheid: Fa = k·v² + Fr  →  v = √((Fa − Fr) / k) */
export function eindSnelheid(p) {
  const Fr = p.crol * p.m * (p.g ?? G_AARDE), rest = p.Fa - Fr - (p.Frem || 0);
  return rest > 0 ? Math.sqrt(rest / p.k) : 0;
}
export const soortBeweging = (Fnet, v, drempel = 1) => v < 1e-3 && Fnet <= 0 ? 'stilstand' : Math.abs(Fnet) < drempel ? 'constante snelheid' : Fnet > 0 ? 'versneld' : 'vertraagd';

/* ---------- F = m · a ---------- */
export const versnelling = (F, m) => F / m;

/* ---------- arbeid en energie ---------- */
export const arbeid = (F, s) => F * s;
export const zwaarteEnergie = (m, h, g = G_AARDE) => m * g * h;
export const bewegingsEnergie = (m, v) => .5 * m * v * v;
export const snelheidUitHoogte = (h, g = G_AARDE) => Math.sqrt(2 * g * h);
export const snelheidUitEk = (Ek, m) => Math.sqrt(2 * Ek / m);

/* ---------- vallen, met of zonder luchtwrijving ---------- */
/* st: {y (gevallen afstand), v, t}; p: {m, h, g, k (0 = geen luchtwrijving)} */
export function valStap(st, p, dt) {
  const n = Math.max(1, Math.ceil(dt / .002)), hh = dt / n;
  let {y, v, t} = st;
  for (let i = 0; i < n && y < p.h; i++) {
    const a = p.g - (p.k || 0) * v * v / p.m;
    const vn = v + a * hh; y += (v + vn) / 2 * hh; v = vn; t += hh;
    if (y >= p.h) { // precies op de grond uitkomen
      const over = y - p.h; v = Math.sqrt(Math.max(0, vn * vn - 2 * a * over)); y = p.h;
    }
  }
  return {y, v, t};
}
export function valEnergie(st, p) {
  const Ez = zwaarteEnergie(p.m, p.h - st.y, p.g), Ek = bewegingsEnergie(p.m, st.v), E0 = zwaarteEnergie(p.m, p.h, p.g);
  return {Ez, Ek, Q: p.k ? Math.max(0, E0 - Ez - Ek) : 0, E0};
}

/* ---------- halfpipe: vlakke bodem met twee kwartcirkels ---------- */
/* De baan als functie van de afstand s langs de baan (0 = bovenrand links). x en y in m, y omhoog. */
export function halfpipe(R = 3.5, vlak = 4) {
  const boog = Math.PI * R / 2, L = 2 * boog + vlak, xl = -vlak / 2, xr = vlak / 2;
  function pos(s) {
    s = Math.max(0, Math.min(L, s));
    if (s < boog) { const fi = s / R; // van boven (fi = 0) naar onder (fi = π/2), middelpunt (xl, R)
      return {x: xl - R * Math.cos(fi), y: R - R * Math.sin(fi), hoek: -(Math.PI / 2 - fi)}; }
    if (s <= boog + vlak) return {x: xl + (s - boog), y: 0, hoek: 0};
    const fi = (s - boog - vlak) / R; // van onder naar boven rechts, middelpunt (xr, R)
    return {x: xr + R * Math.sin(fi), y: R - R * Math.cos(fi), hoek: fi};
  }
  /* s bij een hoogte h aan de linkerkant */
  const sBijHoogte = h => R * Math.asin(Math.max(0, Math.min(1, (R - h) / R)));
  /* helling dy/ds */
  const helling = s => Math.sin(pos(s).hoek);
  return {R, vlak, L, boog, pos, sBijHoogte, helling};
}
/* st: {s, v, t}; p: {m, g, wr (wrijvingsvertraging in m/s²)}; baan = halfpipe() */
export function pijpStap(st, p, baan, dt) {
  const n = Math.max(1, Math.ceil(dt / .002)), h = dt / n;
  let {s, v, t} = st;
  for (let i = 0; i < n; i++) {
    let a = -p.g * baan.helling(s);
    if (Math.abs(v) > 1e-4) a -= Math.sign(v) * (p.wr || 0);
    else if (Math.abs(a) <= (p.wr || 0)) a = 0;
    v += a * h; s += v * h; t += h;
    if (s <= 0) { s = 0; v = 0; }
    if (s >= baan.L) { s = baan.L; v = 0; }
  }
  return {s, v, t};
}
export function pijpEnergie(st, p, baan, E0) {
  const y = baan.pos(st.s).y, Ez = zwaarteEnergie(p.m, y, p.g), Ek = bewegingsEnergie(p.m, st.v);
  return {Ez, Ek, Q: p.wr ? Math.max(0, E0 - Ez - Ek) : 0, h: y}; // zonder wrijving: geen warmte (afrondingen van de rekenstappen niet tonen)
}

/* ---------- getallen ---------- */
export function stap(max, doel = 6) {
  const ruw = Math.max(max, 1e-9) / doel, e = Math.pow(10, Math.floor(Math.log10(ruw)));
  for (const m of [1, 2, 2.5, 5, 10]) if (m * e >= ruw) return m * e;
  return 10 * e;
}
export function getal(x, dec = 2) {
  const r = Math.round(x * 10 ** dec) / 10 ** dec;
  return r.toLocaleString('nl-NL', {maximumFractionDigits: dec}).replace(/\./g,'\u00a0');
}
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
export const leesGetal = t => leesGedeeld(t);
// tol = een vaste marge in de eenheid van het antwoord (voor de aanwijzingen bij een fout). Zonder tol: vmbo-marge van 5 %.
export function klopt(waarde, antwoord, tol) {
  if (tol != null) return Number.isFinite(waarde) && Math.abs(waarde - antwoord) <= tol + 1e-9 && (antwoord === 0 || waarde !== 0);
  return getalGoed({antwoord, tol: 0.01, niveau: 'vmbo'}, waarde);
}
