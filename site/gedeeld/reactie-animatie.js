/* Gedeelde deeltjesanimatie voor reactievergelijkingen (ES-module, geen afhankelijkheden).
   Atomen van de beginstoffen laten los en vormen de reactieproducten, zoals bij Reactievergelijkingen.
   Gebruik:
     import {maakScene, tekenScene, speelReactie, klopt} from '../../gedeeld/reactie-animatie.js';
     const sc = maakScene('2 H₂O(l) → 2 H₂(g) + O₂(g)');
     el.innerHTML = tekenScene(sc, 0);              // 0 = vóór, 1 = na
     speelReactie(el, sc, {klaar(){…}});            // speelt 0 → 1 af (± 2,6 s)
   Formules: hoofdletter + kleine letter, getallen (ook ₀–₉), haakjes zoals Ca(OH)₂ en een · voor kristalwater.
   De pauzeknop van gedeeld/animatie-bediening.js (OefenlabAnimatie) werkt mee als die geladen is.
   Model: een metaal of zout tekenen we als losse formule-eenheden (geen rooster); dat staat in Voor de docent. */

export const KLEUR = Object.freeze({
  H:'#f4f4f0', C:'#4a4a4a', N:'#4d8fe0', O:'#ef6a6a', F:'#b6e88f', S:'#f1d03a', Cl:'#5cc35c', Br:'#a8503a', I:'#8a4cc4', P:'#a77ce0',
  Na:'#b48ce6', K:'#8f5bd6', Ca:'#7fc7a0', Ba:'#d9c27a', Mg:'#9ad18a', Al:'#bfc6ce', Fe:'#d9824f', Cu:'#c98a4a', Zn:'#9fb0c0',
  Pb:'#6f7782', Sn:'#a9b0b8', Ag:'#d7dbe0', Hg:'#9ca3af', Cr:'#7a8fb0', Ni:'#bcae8f', Si:'#c9b48a', Au:'#e2b93b', Pt:'#dfe2e5', Co:'#3b6fd6', Li:'#c084fc',
});
const DONKER = new Set(['C','Pb','Br','I','Co','K','Cr','N']);
export const METALEN = new Set(['Li','Na','K','Mg','Ca','Ba','Al','Fe','Cu','Zn','Pb','Sn','Ag','Hg','Cr','Ni','Au','Pt','Co']);
const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const gewoon = s => String(s).replace(/[₀-₉]/g, c => SUBS.indexOf(c));

/* ---------- formules ---------- */
export function atomenVan(formule) {
  const f = gewoon(formule).replace(/\s+/g, '');
  const delen = f.split(/[·.*]/);
  const uit = [];
  for (const deel of delen) {
    const m = deel.match(/^(\d+)?(.*)$/);
    const keer = +(m[1] || 1);
    const lijst = groep(m[2]);
    for (let i = 0; i < keer; i++) uit.push(...lijst);
  }
  return uit;
}
function groep(t) {
  const uit = []; let i = 0;
  while (i < t.length) {
    if (t[i] === '(') {
      let diep = 1, j = i + 1;
      while (j < t.length && diep) { if (t[j] === '(') diep++; if (t[j] === ')') diep--; j++; }
      const binnen = groep(t.slice(i + 1, j - 1)); let n = ''; while (/\d/.test(t[j] || '')) n += t[j++];
      for (let k = 0; k < (+n || 1); k++) uit.push(...binnen); i = j; continue;
    }
    const m = t.slice(i).match(/^([A-Z][a-z]?)(\d*)/);
    if (!m) throw new SyntaxError('Onbekende formule: ' + t);
    for (let k = 0; k < (+m[2] || 1); k++) uit.push(m[1]);
    i += m[0].length;
  }
  return uit;
}
/* "2 Fe₂O₃(s)" → {n:2, f:'Fe₂O₃', fase:'s'} */
export function leesTerm(term) {
  const m = term.trim().match(/^(\d+)?\s*([^(\s]+(?:\([^)]*\)\d*[^(\s]*)*?)(?:\((s|l|g|aq)\))?$/);
  if (!m) throw new SyntaxError('Onbekende term: ' + term);
  return {n: +(m[1] || 1), f: m[2], fase: m[3] || null, atomen: atomenVan(m[2])};
}
export function leesVergelijking(vgl) {
  const [l, r] = String(vgl).split(/\s*(?:→|->)\s*/);
  if (r == null) throw new SyntaxError('Geen pijl in: ' + vgl);
  return {links: l.split(/\s\+\s/).map(leesTerm), rechts: r.split(/\s\+\s/).map(leesTerm)};
}
const tel = kant => { const t = {}; for (const s of kant) for (const a of s.atomen) t[a] = (t[a] || 0) + s.n; return t; };
export function klopt(vgl) {
  const v = typeof vgl === 'string' ? leesVergelijking(vgl) : vgl, a = tel(v.links), b = tel(v.rechts);
  return Object.keys({...a, ...b}).every(k => a[k] === b[k]);
}

/* ---------- vorm van één deeltje (relatieve posities in eenheden van een atoomdiameter) ---------- */
function vorm(atomen) {
  const n = atomen.length, tel1 = {};
  for (const a of atomen) tel1[a] = (tel1[a] || 0) + 1;
  const pos = [];
  if (n === 1) return [[0, 0]];
  if (n === 2) return [[-0.5, 0], [0.5, 0]];
  const soorten = Object.keys(tel1);
  // alkaan of alcohol: koolstofketen met H eromheen (CₙH₂ₙ₊₂, CₙH₂ₙ₊₁OH)
  if (tel1.C >= 2 && tel1.H && soorten.every(s => 'CHO'.includes(s)) && (tel1.O || 0) <= 1 && tel1.H === 2 * tel1.C + 2) {
    return keten(atomen, tel1.C, tel1.O || 0);
  }
  // één centraal atoom met liganden
  const nMetaal = atomen.filter(a => METALEN.has(a)).length;
  const centraal = soorten.filter(s => !METALEN.has(s)).find(s => tel1[s] === 1 && s !== 'H' && n - 1 - nMetaal <= 4 && n - 1 - nMetaal >= 1)
    || (n === 3 && tel1.O === 1 && tel1.H === 2 ? 'O' : null);
  if (centraal && soorten.length <= 3 && nMetaal <= 2) {
    const ci = atomen.indexOf(centraal);
    const rest = atomen.map((a, i) => i).filter(i => i !== ci);
    const lig = rest.filter(i => !METALEN.has(atomen[i]));
    const extra = rest.filter(i => METALEN.has(atomen[i]));
    const P = new Array(n); P[ci] = [0, 0];
    const k = lig.length;
    const hoeken = k === 2 ? (centraal === 'O' || centraal === 'S' ? [215, 325] : [180, 0]) : k === 3 ? [90, 210, 330] : k === 4 ? [0, 90, 180, 270] : [0];
    lig.forEach((i, j) => { const h = hoeken[j] * Math.PI / 180; P[i] = [Math.cos(h) * 0.98, Math.sin(h) * 0.98]; });
    extra.forEach((i, j) => { P[i] = [-1.6 - j, 0.9]; });
    return P;
  }
  // metaaloxide of ander zout: afwisselend metaal en niet-metaal in een zigzag
  const metaal = atomen.map((a, i) => METALEN.has(a) ? i : -1).filter(i => i >= 0);
  const niet = atomen.map((a, i) => METALEN.has(a) ? -1 : i).filter(i => i >= 0);
  if (metaal.length && niet.length && n <= 8) {
    const volg = []; const a = metaal.length >= niet.length ? metaal : niet, b = a === metaal ? niet : metaal;
    for (let i = 0; i < Math.max(a.length, b.length); i++) { if (i < b.length && b.length > a.length) volg.push(b[i]); if (i < a.length) volg.push(a[i]); if (i < b.length && b.length <= a.length) volg.push(b[i]); }
    const P = new Array(n); volg.forEach((i, k) => { P[i] = [k * 0.9, k % 2 ? 0.45 : 0]; });
    return centreer(P);
  }
  // anders: compacte kluit (hexagonaal), zware atomen in het midden
  const volg = atomen.map((a, i) => i).sort((x, y) => (atomen[x] === 'H') - (atomen[y] === 'H'));
  const plek = hexPlekken(n); const P = new Array(n); volg.forEach((i, k) => { P[i] = plek[k]; });
  return P;
}
function keten(atomen, nC, nO) {
  const P = new Array(atomen.length); const C = [], H = [], O = [];
  atomen.forEach((a, i) => (a === 'C' ? C : a === 'H' ? H : O).push(i));
  const ketting = [...C, ...O]; let h = 0;
  ketting.forEach((i, k) => { P[i] = [k * 1.05, k % 2 ? 0.35 : 0]; });
  const plaats = (x, y) => { if (h < H.length) P[H[h++]] = [x, y]; };
  ketting.forEach((i, k) => {
    const [x, y] = P[i]; const op = k % 2 ? 1 : -1;
    if (atomen[i] === 'O') { plaats(x + 0.95, y); return; }
    plaats(x, y + op * 0.95);
    if (atomen[i] === 'C') plaats(x + (k === 0 ? -0.95 : 0), k === 0 ? y : y - op * 0.95);
    if (k === 0) plaats(x - 0.35, y - op * 0.9);
    if (k === ketting.length - 1 && atomen[i] === 'C') plaats(x + 0.95, y);
  });
  while (h < H.length) { P[H[h]] = [h * 0.5, 1.8]; h++; }
  return centreer(P);
}
function hexPlekken(n) {
  const uit = [[0, 0]]; let ring = 1;
  while (uit.length < n) {
    for (let z = 0; z < 6 && uit.length < n; z++) for (let s = 0; s < ring && uit.length < n; s++) {
      const a = Math.PI / 3 * z, b = Math.PI / 3 * (z + 2);
      uit.push([Math.cos(a) * ring + Math.cos(b) * s, Math.sin(a) * ring + Math.sin(b) * s].map(v => v * 0.98));
    }
    ring++;
  }
  return uit;
}
function centreer(P) {
  const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
  const cx = (Math.min(...xs) + Math.max(...xs)) / 2, cy = (Math.min(...ys) + Math.max(...ys)) / 2;
  return P.map(([x, y]) => [x - cx, y - cy]);
}

/* ---------- scène: deeltjes op het podium, atomen gekoppeld van vóór naar na ---------- */
const W = 360, H = 260, VAK = {x: 14, y: 46, w: 332, h: 168};
function plaatsKant(kant, d) {
  const deeltjes = [];
  for (const s of kant) for (let k = 0; k < s.n; k++) {
    const P = vorm(s.atomen).map(([x, y]) => [x * d, y * d]);
    const xs = P.map(p => p[0]), ys = P.map(p => p[1]);
    deeltjes.push({f: s.f, atomen: s.atomen, P, b: Math.max(...xs) - Math.min(...xs) + d, h: Math.max(...ys) - Math.min(...ys) + d, x0: Math.min(...xs) - d / 2, y0: Math.min(...ys) - d / 2});
  }
  // rijen vullen
  const gap = d * 0.6; let x = 0, y = 0, rijH = 0; const rijen = [[]];
  for (const m of deeltjes) {
    if (x > 0 && x + m.b > VAK.w) { y += rijH + gap; x = 0; rijH = 0; rijen.push([]); }
    m.px = x; m.py = y; x += m.b + gap; rijH = Math.max(rijH, m.h); rijen.at(-1).push(m);
  }
  const hoogte = y + rijH;
  if (hoogte > VAK.h) return null;
  const dy = VAK.y + (VAK.h - hoogte) / 2;
  for (const rij of rijen) {
    const br = rij.reduce((a, m) => a + m.b, 0) + gap * (rij.length - 1), dx = VAK.x + (VAK.w - br) / 2;
    let xx = dx; for (const m of rij) { m.px = xx; xx += m.b + gap; m.py += dy; }
  }
  const atomen = [];
  deeltjes.forEach((m, mi) => m.atomen.forEach((el, i) => atomen.push({el, mi, x: m.px - m.x0 + m.P[i][0], y: m.py - m.y0 + m.P[i][1]})));
  return {deeltjes, atomen};
}
function bindingen(kant, d) {
  const uit = [];
  kant.deeltjes.forEach((m, mi) => {
    const idx = kant.atomen.map((a, i) => a.mi === mi ? i : -1).filter(i => i >= 0);
    const ion = m.atomen.some(e => METALEN.has(e));
    if (ion || m.atomen.length < 2) return;
    for (let a = 0; a < idx.length; a++) for (let b = a + 1; b < idx.length; b++) {
      const A = kant.atomen[idx[a]], B = kant.atomen[idx[b]];
      if (Math.hypot(A.x - B.x, A.y - B.y) < d * 1.12 && !(A.el === 'H' && B.el === 'H' && m.atomen.length > 2)) uit.push([idx[a], idx[b]]);
    }
  });
  return uit;
}
export function maakScene(vgl, {kop = ['vóór de reactie', 'na de reactie']} = {}) {
  const v = typeof vgl === 'string' ? leesVergelijking(vgl) : vgl;
  if (!klopt(v)) throw new Error('Vergelijking klopt niet: ' + vgl);
  let d = 30, L, R;
  for (; d >= 5; d -= 0.5) { L = plaatsKant(v.links, d); R = plaatsKant(v.rechts, d); if (L && R) break; }
  if (!L || !R) throw new Error('Te veel deeltjes voor het beeld: ' + vgl);
  // koppel atomen per atoomsoort, gesorteerd op positie (minder kruisende paden)
  const koppel = new Array(L.atomen.length);
  const soorten = [...new Set(L.atomen.map(a => a.el))];
  for (const el of soorten) {
    const sl = (k) => k.atomen.map((a, i) => ({a, i})).filter(o => o.a.el === el).sort((p, q) => (p.a.x + p.a.y * 0.3) - (q.a.x + q.a.y * 0.3));
    const l = sl(L), r = sl(R); l.forEach((o, k) => { koppel[o.i] = r[k].i; });
  }
  return {vgl: typeof vgl === 'string' ? vgl : null, v, d, L, R, koppel, bL: bindingen(L, d), bR: bindingen(R, d), kop};
}

/* ---------- tekenen ---------- */
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const zacht = t => t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t);
const straal = (el, d) => d / 2 * (el === 'H' ? 0.78 : METALEN.has(el) ? 1.08 : 1);
const kantTekst = kant => kant.map(s => (s.n > 1 ? s.n + ' ' : '') + s.f).join(' + ');
/* t: 0 = vóór, 1 = na. Fasen: bindingen los (0–0,2), atomen bewegen (0,2–0,8), nieuwe bindingen (0,8–1). */
export function tekenScene(sc, t = 0, {symbolen = true, titel = true} = {}) {
  const los = zacht(t / 0.2), beweeg = zacht((t - 0.2) / 0.6), vast = zacht((t - 0.8) / 0.2);
  const pos = sc.L.atomen.map((a, i) => { const b = sc.R.atomen[sc.koppel[i]]; return [a.x + (b.x - a.x) * beweeg, a.y + (b.y - a.y) * beweeg]; });
  let s = `<svg viewBox="0 0 ${W} ${H}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(t < 0.5 ? 'Deeltjes vóór de reactie: ' + kantTekst(sc.v.links) : 'Deeltjes na de reactie: ' + kantTekst(sc.v.rechts))}"><rect width="${W}" height="${H}" fill="#fff"/>`;
  const lijn = (p, q, o) => `<line x1="${p[0].toFixed(1)}" y1="${p[1].toFixed(1)}" x2="${q[0].toFixed(1)}" y2="${q[1].toFixed(1)}" stroke="#1d211c" stroke-width="${Math.max(1.4, sc.d * 0.13).toFixed(1)}" stroke-linecap="round" opacity="${o.toFixed(2)}"/>`;
  if (los < 1) for (const [a, b] of sc.bL) s += lijn(pos[a], pos[b], 1 - los);
  if (vast > 0) { const naar = []; sc.koppel.forEach((r, i) => { naar[r] = i; }); for (const [a, b] of sc.bR) s += lijn(pos[naar[a]], pos[naar[b]], vast); }
  if (vast > 0 && vast < 1) for (const m of sc.R.deeltjes) s += `<circle cx="${(m.px + m.b / 2).toFixed(1)}" cy="${(m.py + m.h / 2).toFixed(1)}" r="${(Math.max(m.b, m.h) / 2 + sc.d * 0.3).toFixed(1)}" fill="none" stroke="rgb(240,180,20)" stroke-width="2.5" opacity="${(1 - vast).toFixed(2)}"/>`;
  const fs = Math.max(6, sc.d * 0.42);
  sc.L.atomen.forEach((a, i) => {
    const [x, y] = pos[i], r = straal(a.el, sc.d);
    s += `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${KLEUR[a.el] || '#cccccc'}" stroke="#1d211c" stroke-width="${sc.d > 14 ? 1.5 : 1}"/>`;
    if (symbolen && sc.d >= 13) s += `<text x="${x.toFixed(1)}" y="${(y + fs * 0.35).toFixed(1)}" font-size="${fs.toFixed(1)}" font-weight="700" text-anchor="middle" fill="${DONKER.has(a.el) ? '#fff' : '#1d211c'}">${a.el}</text>`;
  });
  if (titel) {
    s += `<text x="180" y="26" font-size="14" font-weight="700" text-anchor="middle" fill="#1d211c">${esc(t < 0.5 ? sc.kop[0] : sc.kop[1])}</text>`;
    const regel = t < 0.5 ? kantTekst(sc.v.links) : kantTekst(sc.v.rechts);
    s += `<text x="180" y="244" font-size="13" text-anchor="middle" fill="#1d211c">${esc(regel)}</text>`;
  }
  return s + '</svg>';
}
/* Speelt de reactie af in el. Geeft een stopfunctie terug. */
export function speelReactie(el, sc, {ms = 2600, klaar = null, opties = {}} = {}) {
  const A = typeof window !== 'undefined' && window.OefenlabAnimatie;
  const nu = () => A ? A.now() : performance.now();
  const minder = (() => { try { return matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } })();
  if (minder) { el.innerHTML = tekenScene(sc, 1, opties); if (klaar) klaar(); return () => {}; }
  const start = nu() + 500; let id = null, stop = false;
  el.innerHTML = tekenScene(sc, 0, opties);
  const stap = () => {
    if (stop) return; const t = (nu() - start) / ms;
    el.innerHTML = tekenScene(sc, Math.max(0, Math.min(1, t)), opties);
    if (t >= 1) { if (klaar) klaar(); return; }
    id = A ? A.frame(stap) : requestAnimationFrame(stap);
  };
  id = A ? A.frame(stap) : requestAnimationFrame(stap);
  return () => { stop = true; if (A && id) A.cancelFrame(id); else if (id) cancelAnimationFrame(id); };
}
