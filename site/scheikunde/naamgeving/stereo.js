/* =====================================================================
   Organische naamgeving – stereo-isomerie (vwo)
   Cis-trans-isomerie bij C=C en asymmetrische C-atomen, met tekeningen.
   Werkt op dezelfde molecuulgraaf als model.js.
   spec.stereo = {i: 'cis' | 'trans'} legt de ruimtelijke bouw van
   binding i (tussen Ci en Ci+1 van de getekende keten) vast:
   'cis' = de eerste buren aan beide kanten (de keten, of anders de eerste groep) aan dezelfde kant.
   ===================================================================== */
import {graaf, bezet, benoem, ESTER, HALOGEEN, sub, normaal} from './model.js';

/* buren van atoom a, zonder atoom 'zonder': C-atomen, groepen en H-atomen */
function buren(G, a, zonder) {
  const l = [];
  for (const {b, o} of G.at[a].nb) if (b !== zonder) l.push({s: 'C', id: b, o});
  for (const g of G.at[a].grp) l.push({s: 'g', g});
  const h = 4 - bezet(G, a);
  for (let k = 0; k < h; k++) l.push({s: 'H'});
  return l;
}
function sigC(G, a, van) {
  const delen = buren(G, a, van).map(x => x.s === 'C' ? x.o + sigC(G, x.id, a) : x.s === 'g' ? x.g : 'H');
  return 'C(' + delen.sort().join(',') + ')';
}
const sig = (G, x, van) => x.s === 'C' ? x.o + sigC(G, x.id, van) : x.s === 'g' ? 'g' + x.g : 'H';

/* asymmetrische C-atomen: vier verschillende groepen, alleen enkele bindingen */
export function asymmetrisch(G) {
  const uit = [];
  G.at.forEach((x, a) => {
    if (x.grp.includes('O') || x.nb.some(y => y.o > 1)) return;
    const l = buren(G, a, -1);
    if (l.length !== 4) return;
    const s = l.map(y => sig(G, y, a));
    if (new Set(s).size === 4) uit.push(a);
  });
  return uit;
}
/* dubbele bindingen met cis-trans-isomerie: aan beide C-atomen twee verschillende groepen */
export function cisTransBindingen(G, spec) {
  const uit = [];
  for (let i = 1; i < spec.n; i++) {
    if (((spec.bindingen || {})[i] || 1) !== 2) continue;
    const A = i - 1, B = i, la = buren(G, A, B), lb = buren(G, B, A);
    const ok = l => l.length === 2 && sig(G, l[0], l[0].s === 'C' ? null : null) !== sig(G, l[1]);
    const va = la.map(y => sig(G, y, A)), vb = lb.map(y => sig(G, y, B));
    if (la.length === 2 && lb.length === 2 && va[0] !== va[1] && vb[0] !== vb[1]) uit.push({i, A, B, la, lb});
    void ok;
  }
  return uit;
}
/* de 'eerste' buur van een atoom aan de dubbele binding (bepaalt de ligging in spec.stereo) */
function eerste(l, ketenBuur) {
  const k = l.findIndex(y => y.s === 'C' && y.id === ketenBuur);
  if (k >= 0) return k;
  const c = l.findIndex(y => y.s === 'C'); if (c >= 0) return c;
  const g = l.findIndex(y => y.s === 'g'); return g >= 0 ? g : 0;
}
/* ligging: voor elk van de vier groepen 0 (onder) of 1 (boven) */
export function ligging(ct, spec) {
  const w = (spec.stereo || {})[ct.i] || 'trans';
  const ea = eerste(ct.la, ct.A - 1), eb = eerste(ct.lb, ct.B + 1);
  const kantA = ct.la.map((_, k) => k === ea ? 0 : 1), kantB = ct.lb.map((_, k) => (k === eb ? 0 : 1) ^ (w === 'trans' ? 1 : 0));
  return {kantA, kantB, gekozen: (spec.stereo || {})[ct.i] || null};
}
/* cis of trans volgens de schoolregel: kijk naar de hoofdketen, of anders naar de enige groep die geen H is */
export function cisOfTrans(ct, spec, r) {
  const {kantA, kantB, gekozen} = ligging(ct, spec);
  if (!gekozen) return null;
  const keten = new Set(r?.keten || []);
  const ref = l => { let k = l.findIndex(y => y.s === 'C' && keten.has(y.id)); if (k >= 0) return k; const nh = l.map((y, j) => y.s !== 'H' ? j : -1).filter(j => j >= 0); return nh.length === 1 ? nh[0] : -1; };
  const ra = ref(ct.la), rb = ref(ct.lb);
  if (ra < 0 || rb < 0) return 'onduidelijk';
  return kantA[ra] === kantB[rb] ? 'cis' : 'trans';
}

/* ---------- verkorte formules van groepen ---------- */
const GTEKST = {OH: 'OH', NH2: 'NH₂', ...Object.fromEntries(Object.keys(HALOGEEN).map(k => [k, k]))};
function condC(G, a, van) {
  const x = G.at[a], h = 4 - bezet(G, a), kinderen = x.nb.filter(y => y.b !== van), g = x.grp;
  const H = h ? 'H' + sub(h) : '';
  if (g.includes('O') && g.includes('OH')) return 'COOH';
  if (g.includes('O') && g.some(v => ESTER[v])) { const k = ESTER[g.find(v => ESTER[v])]; return 'COO' + (k === 1 ? 'CH₃' : `C${sub(k)}H${sub(2 * k + 1)}`); }
  let kop = g.includes('O') ? (kinderen.length ? 'CO' : 'CHO') : 'C' + H;
  const rest = g.filter(v => v !== 'O').map(v => GTEKST[v]);
  if (!kinderen.length) return kop + rest.join('');
  if (rest.length) kop += rest.map(t => `(${t})`).join('');
  const st = y => (y.o === 2 ? '=' : y.o === 3 ? '≡' : '–') + condC(G, y.b, a);
  if (kinderen.length === 1) return kop + st(kinderen[0]);
  return kop + kinderen.slice(0, -1).map(y => `(${condC(G, y.b, a)})`).join('') + st(kinderen.at(-1));
}
export const cond = (G, x, van) => x.s === 'H' ? 'H' : x.s === 'g' ? (ESTER[x.g] ? 'O' + (ESTER[x.g] === 1 ? 'CH₃' : `C${sub(ESTER[x.g])}H${sub(2 * ESTER[x.g] + 1)}`) : GTEKST[x.g]) : condC(G, x.id, van);
/* omgekeerd lezen (voor groepen links van het atoom): splits op streepjes buiten haakjes */
function omdraai(t) {
  const delen = []; let d = 0, huidig = '';
  for (const c of t) { if (c === '(') d++; if (c === ')') d--; if (d === 0 && /[–=≡]/.test(c)) { delen.push(huidig, c); huidig = ''; } else huidig += c; }
  delen.push(huidig);
  return delen.reverse().map(x => x.replace(/^C(H[₀-₉]?)?\((.+)\)$/, (m, h, g) => `(${g})C${h || ''}`)).join('');
}

/* ---------- tekeningen ---------- */
const esc = t => String(t).replace(/[&<>"]/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]));
const SUBS = '₀₁₂₃₄₅₆₇₈₉';
const tx = (x, y, t, cls, anker = 'middle') => `<text class="${cls}" x="${x}" y="${y}" text-anchor="${anker}" dominant-baseline="central">${esc(t).replace(/[₀-₉]/g, c => `<tspan class="ng-sub">${SUBS.indexOf(c)}</tspan>`)}</text>`;
const klas = t => t === 'H' ? 'ng-h' : /^C/.test(t) || /C$/.test(t) ? 'ng-c' : 'ng-x';

/* een C=C met de vier groepen onder 120° */
export function alkeenSvg(spec, ct, o = {}) {
  const G = graaf(spec), {kantA, kantB} = ligging(ct, spec);
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-260 -105 520 210" class="ng-svg${o.klein ? ' klein' : ''}" role="img" aria-label="${esc(o.label || 'ruimtelijke bouw rond de dubbele binding')}">`;
  s += `<line class="ng-b" x1="-28" y1="-3" x2="28" y2="-3"/><line class="ng-b" x1="-28" y1="3" x2="28" y2="3"/>` + tx(-40, 0, 'C', 'ng-c') + tx(40, 0, 'C', 'ng-c');
  const zet = (x0, links, l, kanten, van) => l.forEach((y, k) => {
    const dy = kanten[k] ? -1 : 1, dx = links ? -1 : 1, ex = x0 + dx * 34, ey = dy * 56;
    s += `<line class="ng-b" x1="${x0 + dx * 8}" y1="${dy * 12}" x2="${ex - dx * 4}" y2="${ey - dy * 12}"/>`;
    const t = cond(G, y, van), tt = links ? omdraai(t) : t;
    s += tx(ex + dx * (tt.length > 2 ? 4 : 0), ey + dy * 6, tt, klas(t), tt.length > 2 ? (links ? 'end' : 'start') : 'middle');
  });
  zet(-40, true, ct.la, kantA, ct.A); zet(40, false, ct.lb, kantB, ct.B);
  if (o.titel) s += tx(0, 92, o.titel, 'ng-titel');
  return s + '</svg>';
}
/* een asymmetrisch C-atoom en zijn spiegelbeeld */
export function spiegelSvg(spec, a, o = {}) {
  const G = graaf(spec), l = buren(G, a, -1).sort((x, y) => (x.s === 'H') - (y.s === 'H')), t = l.map(y => cond(G, y, a));
  const P = [[-46, -32, 'n'], [-46, 34, 'n'], [44, 36, 'w'], [44, -30, 'd']];
  let s = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-270 -100 540 200" class="ng-svg${o.klein ? ' klein' : ''}" role="img" aria-label="${esc(o.label || 'asymmetrisch C-atoom en zijn spiegelbeeld')}">`;
  s += `<line class="ng-spiegel" x1="0" y1="-92" x2="0" y2="80"/>` + tx(0, 92, 'spiegel', 'ng-noot');
  for (const kant of [-1, 1]) {
    const cx = kant * 120;
    s += tx(cx, 0, 'C*', 'ng-c');
    P.forEach(([px, py, soort], k) => {
      const x = cx + kant * px * -1 * -1 * (kant < 0 ? 1 : -1) * -1, xx = kant < 0 ? cx + px : cx - px, y = py; void x;
      const ux = (xx - cx) / Math.hypot(xx - cx, y), uy = y / Math.hypot(xx - cx, y);
      const x1 = cx + ux * 12, y1 = uy * 12, x2 = xx - ux * 12, y2 = y - uy * 12;
      if (soort === 'n') s += `<line class="ng-b" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
      else if (soort === 'w') s += `<polygon class="ng-wig" points="${x1},${y1} ${x2 - uy * 5},${y2 + ux * 5} ${x2 + uy * 5},${y2 - ux * 5}"/>`;
      else for (let q = 1; q <= 6; q++) { const f = q / 6.5, mx = x1 + (x2 - x1) * f, my = y1 + (y2 - y1) * f, w = 1 + 4 * f; s += `<line class="ng-b" x1="${mx - uy * w}" y1="${my + ux * w}" x2="${mx + uy * w}" y2="${my - ux * w}"/>`; }
      const links = xx < cx, txt = links ? omdraai(t[k]) : t[k];
      s += tx(xx + (links ? 6 : -6) * (txt.length > 2 ? -1 : 0), y + (y < 0 ? -6 : 6), txt, klas(t[k]), txt.length > 2 ? (links ? 'end' : 'start') : 'middle');
    });
  }
  return s + '</svg>';
}

/* ---------- alles over één stof ---------- */
export function analyse(spec, r = benoem(spec)) {
  if (!r.ok) return null;
  const G = graaf(spec), ct = cisTransBindingen(G, spec), ch = asymmetrisch(G);
  const max = 2 ** (ct.length + ch.length);
  const ctNaam = ct.map(c => ({...c, wat: cisOfTrans(c, spec, r)}));
  const nummer = a => { const k = r.keten.indexOf(a); return k >= 0 ? `C${k + 1}` : 'een C-atoom in een zijtak'; };
  // naam met cis/trans ervoor (alleen bij één binding en een gekozen ligging)
  const voor = ctNaam.length === 1 && ['cis', 'trans'].includes(ctNaam[0].wat) ? ctNaam[0].wat + '-' : '';
  return {r, G, ct: ctNaam, ch, max, naam: voor + r.naam, voor, chNummers: ch.map(nummer)};
}
export function controleerStereoNaam(invoer, a) {
  const t = normaal(invoer);
  if (a.r.varianten.some(v => normaal(a.voor + v) === t)) return {goed: true};
  if (a.voor && a.r.varianten.some(v => normaal(v) === t)) return {goed: false, melding: 'Zet cis- of trans- voor de naam.'};
  const ander = a.voor === 'cis-' ? 'trans-' : 'cis-';
  if (a.voor && a.r.varianten.some(v => normaal(ander + v) === t)) return {goed: false, melding: `Kijk naar de hoofdketen: liggen de twee delen aan dezelfde kant van de dubbele binding (cis) of aan weerszijden (trans)?`};
  return {goed: false, melding: 'Deze naam klopt niet. Bepaal eerst de naam zonder cis/trans, en zet daar cis- of trans- voor.'};
}
