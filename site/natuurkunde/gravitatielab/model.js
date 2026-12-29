/* =====================================================================
   Gravitatielab – rekenkern, getallen en vraaggenerators (geen DOM).
   Wordt geladen door index.html en getest met node --test
   (bronnen/gravitatielab/tests/model.test.mjs).

   Eenheden: alles in SI (m, kg, s, N, J). Hoogtes in vragen soms in km.
   Het baanmodel is hetzelfde als het computermodel in de uitleg:
     vx := vx + ax*dt ; x := x + vx*dt   (eerst snelheid, dan plaats)
   ===================================================================== */
import { getalGoed, leesGetal as leesGedeeld } from '../../gedeeld/nakijken.js';

export const G = 6.674e-11;
export const AE = 1.496e11;
export const DAG = 86400, JAAR = 365.25 * 86400;

/* Hemellichamen (afgeronde tabelwaarden). baan: straal en omlooptijd van de baan om 'om'. */
export const HL = {
  aarde:   { n: 'de aarde', N: 'Aarde', M: 5.972e24, R: 6.371e6, kl: '#6aa6e8', baan: { om: 'zon', r: 1.496e11, T: 365.25 * DAG } },
  maan:    { n: 'de maan', N: 'Maan', M: 7.342e22, R: 1.737e6, kl: '#c9c9c4', baan: { om: 'aarde', r: 3.844e8, T: 27.32 * DAG } },
  mars:    { n: 'Mars', N: 'Mars', M: 6.417e23, R: 3.390e6, kl: '#d9824f', baan: { om: 'zon', r: 2.279e11, T: 687.0 * DAG } },
  venus:   { n: 'Venus', N: 'Venus', M: 4.867e24, R: 6.052e6, kl: '#e8cf8a' },
  mercurius: { n: 'Mercurius', N: 'Mercurius', M: 3.301e23, R: 2.440e6, kl: '#b7aea1' },
  jupiter: { n: 'Jupiter', N: 'Jupiter', M: 1.898e27, R: 6.991e7, kl: '#e3c08d', baan: { om: 'zon', r: 7.785e11, T: 11.86 * JAAR } },
  saturnus:{ n: 'Saturnus', N: 'Saturnus', M: 5.683e26, R: 5.823e7, kl: '#ead29b' },
  zon:     { n: 'de zon', N: 'Zon', M: 1.989e30, R: 6.957e8, kl: '#f6d24a' },
  phobos:  { n: 'Phobos', N: 'Phobos', M: 1.07e16, R: 1.11e4, kl: '#a89f91', baan: { om: 'mars', r: 9.376e6, T: 0.3189 * DAG } },
  io:      { n: 'Io', N: 'Io', M: 8.93e22, R: 1.822e6, kl: '#e6d36a', baan: { om: 'jupiter', r: 4.217e8, T: 1.769 * DAG } },
  titan:   { n: 'Titan', N: 'Titan', M: 1.345e23, R: 2.575e6, kl: '#d9a54f', baan: { om: 'saturnus', r: 1.2219e9, T: 15.945 * DAG } },
  komeet:  { n: 'komeet 67P', N: 'Komeet 67P', M: 1.0e13, R: 2.0e3, kl: '#8f8a80' }
};

/* ---------------------------------------------------------------- natuurkunde */
export const gm = b => G * b.M;
export const vCirkel = (b, r) => Math.sqrt(gm(b) / r);
export const vOntsnap = (b, r) => Math.sqrt(2 * gm(b) / r);
export const omloop = (b, a) => 2 * Math.PI * Math.sqrt(a ** 3 / gm(b));
export const fGrav = (m1, m2, r) => G * m1 * m2 / (r * r);
export const eGrav = (m, M, r) => -G * m * M / r;
export const visviva = (b, r, a) => Math.sqrt(gm(b) * (2 / r - 1 / a));

/** Baangegevens bij start op afstand r met snelheid v onder hoek h (graden, 0 = loodrecht op de straal). */
export function baanInfo(b, r, v, hoekGr = 0) {
  const mu = gm(b), h = r * v * Math.cos(hoekGr * Math.PI / 180), E = v * v / 2 - mu / r;
  const e = Math.sqrt(Math.max(0, 1 + 2 * E * h * h / (mu * mu)));
  const out = { E, e, h, gebonden: E < 0 };
  if (E < 0) { out.a = -mu / (2 * E); out.rp = out.a * (1 - e); out.ra = out.a * (1 + e); out.T = omloop(b, out.a); }
  else { out.rp = h * h / (mu * (1 + e)); out.ra = Infinity; }
  const vr = v * Math.sin(hoekGr * Math.PI / 180);
  if (out.rp < b.R && (E < 0 || vr < 0)) out.soort = 'neer';
  else if (E >= 0) out.soort = 'weg';
  else out.soort = e < 0.02 ? 'cirkel' : 'ellips';
  return out;
}
export const SOORT_TEKST = { neer: 'stort neer', cirkel: 'cirkelbaan', ellips: 'ellipsbaan', weg: 'ontsnapt' };

/** Eén stap van het computermodel (semi-impliciete Euler, zoals in Coach). Verandert s. */
export function modelStap(s, mu, dt) {
  const r = Math.hypot(s.x, s.y), a = mu / (r * r);
  const ax = -(s.x / r) * a, ay = -(s.y / r) * a;
  s.vx += ax * dt; s.vy += ay * dt; s.x += s.vx * dt; s.y += s.vy * dt; s.t += dt;
  return s;
}

/** Zwaartekrachtslinger: rekent in het stelsel van de planeet, geeft functies voor beide stelsels. */
export function maakSlinger({ b = HL.jupiter, vp = 1.3e4, u = 1.4e4, rpFactor = 2.2, start = 45 } = {}) {
  const mu = gm(b), rp = rpFactor * b.R, vPeri = Math.sqrt(u * u + 2 * mu / rp);
  const dt = 30, rMax = start * b.R;
  // vanuit het perihelium terug en vooruit rekenen
  const pad = s => { const p = []; const t = { ...s }; let n = 0; while (Math.hypot(t.x, t.y) < rMax && n < 400000) { modelStap(t, mu, s.dtRun); n++; if (n % 20 === 0) p.push({ x: t.x, y: t.y, vx: t.vx, vy: t.vy }); } p.push({ x: t.x, y: t.y, vx: t.vx, vy: t.vy }); return p; };
  const terug = pad({ x: rp, y: 0, vx: 0, vy: -vPeri, t: 0, dtRun: dt }).reverse().map(p => ({ x: p.x, y: p.y, vx: -p.vx, vy: -p.vy }));
  const voor = pad({ x: rp, y: 0, vx: 0, vy: vPeri, t: 0, dtRun: dt });
  const alles = terug.concat(voor);
  // draai alles zo dat de uitgaande richting precies tegen de x-as in wijst (meebewegen met de planeet)
  const uit = voor[voor.length - 1], hoek = Math.atan2(uit.vy, uit.vx), rot = Math.PI - hoek;
  const c = Math.cos(rot), s = Math.sin(rot);
  const R = p => ({ x: p.x * c - p.y * s, y: p.x * s + p.y * c, vx: p.vx * c - p.vy * s, vy: p.vx * s + p.vy * c });
  const pf = alles.map(R), tStap = dt * 20;
  const vIn = Math.hypot(pf[0].vx - vp, pf[0].vy), vUit = Math.hypot(pf[pf.length - 1].vx - vp, pf[pf.length - 1].vy);
  return { b, vp, u, rp, tStap, pf, vIn, vUit, iPeri: terug.length - 1, duur: tStap * (pf.length - 1),
    afbuiging: Math.acos(Math.max(-1, Math.min(1, (pf[0].vx * pf.at(-1).vx + pf[0].vy * pf.at(-1).vy) / (u * u)))) * 180 / Math.PI };
}

/* ---------------------------------------------------------------- getallen */
const SUP = { '0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻' };
export const supStr = n => String(n).split('').map(c => SUP[c] || c).join('');
/** Getal met komma, wetenschappelijk als het groot of klein is: 6,67 × 10⁻¹¹ */
export function fmt(x, sig = 3) {
  if (x === null || x === undefined || !Number.isFinite(x)) return '–';
  if (x === 0) return '0';
  const neg = x < 0, a = Math.abs(x);
  let e = Math.floor(Math.log10(a)), txt;
  if (e >= -2 && e < 5) {
    const d = Math.max(0, sig - 1 - e);
    txt = a.toFixed(d);
    if (d > 0 && Number(txt) >= 10 ** (e + 1) && sig - 2 - e >= 0) txt = a.toFixed(Math.max(0, sig - 2 - e));
    txt = txt.replace('.', ',');
  } else {
    let m = (a / 10 ** e).toFixed(sig - 1);
    if (Number(m) >= 10) { e++; m = (a / 10 ** e).toFixed(sig - 1); }
    txt = m.replace('.', ',') + ' × 10' + supStr(e);
  }
  return (neg ? '−' : '') + txt;
}
export const fmtE = (x, eenheid, sig = 3) => fmt(x, sig) + (eenheid ? ' ' + eenheid : '');

/** Leest een getal zoals een leerling het typt: komma of punt, 6,67·10^-11, 6.67e-11, 6,67 × 10⁻¹¹, met of zonder eenheid. */
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
export const leesGetal = invoer => leesGedeeld(invoer);
export const dichtbij = (a, b, tol = 0.03) => Number.isFinite(a) && Math.abs(a - b) <= tol * Math.abs(b) + 1e-300;

/** Controle van een getalantwoord met foutdiagnose. Geeft {ok, melding}. */
export function controleer(stap, invoer) {
  const v = leesGetal(invoer);
  if (!Number.isFinite(v)) return { ok: false, leeg: true, melding: 'Vul een getal in. Gebruik een komma of punt; machten mag je typen als 6,67e-11 of 6,67·10^-11.' };
  const tol = stap.tol ?? 0.03;
  // Een stap met een marge onder 0,5 % vraagt bewust veel cijfers (massadefect): daar geldt de afrondregel niet.
  if (getalGoed({ antwoord: stap.ans, tol, streng: stap.streng ?? tol < 0.005 }, v)) return { ok: true };
  for (const [waarde, melding] of stap.diag || []) if (Number.isFinite(waarde) && dichtbij(v, waarde, tol)) return { ok: false, melding };
  if (dichtbij(-v, stap.ans, tol)) return { ok: false, melding: 'Het getal klopt, maar het teken niet. Denk aan de min.' };
  const q = Math.log10(Math.abs(v / stap.ans));
  if (Number.isFinite(q) && Math.abs(q - Math.round(q)) < 0.02 && Math.round(q) !== 0)
    return { ok: false, melding: `Je zit er een factor 10${supStr(Math.round(q))} naast. Controleer de eenheden (bijvoorbeeld km → m, uur → s) en de machten van 10.` };
  return { ok: false, melding: 'Dat klopt niet. Controleer de formule, de eenheden en of je de juiste afstand r gebruikt.' };
}

/* ---------------------------------------------------------------- toeval */
let SEED = null;
export function zetSeed(s) { SEED = s >>> 0; }
export function rnd() { if (SEED === null) return Math.random(); SEED = (SEED * 1664525 + 1013904223) >>> 0; return SEED / 4294967296; }
export const kies = arr => arr[Math.floor(rnd() * arr.length)];
export const geheel = (a, b) => a + Math.floor(rnd() * (b - a + 1));
export const tussen = (a, b, stap = 1) => a + stap * Math.floor(rnd() * (Math.round((b - a) / stap) + 1));
export function schud(arr) { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }
/** Zet het goede antwoord tussen de afleiders; geeft {opties, goed, fout}. Dubbele teksten vallen weg. */
export function opties(goedTekst, afleiders, foutMeldingen = {}) {
  const set = [goedTekst];
  for (const a of afleiders) if (!set.includes(a)) set.push(a);
  const lijst = schud(set), fout = {};
  lijst.forEach((t, i) => { if (t !== goedTekst && foutMeldingen[t]) fout[i] = foutMeldingen[t]; });
  return { opties: lijst, goed: lijst.indexOf(goedTekst), fout };
}
/** Factor als leesbare tekst: 4 → '4 keer zo groot', 0,25 → '4 keer zo klein', 1 → 'even groot'. */
export function factorTekst(f) {
  if (Math.abs(f - 1) < 1e-9) return 'blijft even groot';
  const breuk = x => { for (let d = 1; d <= 36; d++) { const n = Math.round(x * d); if (Math.abs(n / d - x) < 1e-9) return d === 1 ? String(n) : `${n}/${d}`; } return fmt(x, 3); };
  const wortel = x => { const k = Math.round(x * x); return Math.abs(Math.sqrt(k) - x) < 1e-9 && Math.abs(Math.round(x) - x) > 1e-9 ? `√${k}` : null; };
  if (f > 1) return `wordt ${wortel(f) || breuk(f)} keer zo groot`;
  const g = 1 / f; return `wordt ${wortel(g) || breuk(g)} keer zo klein`;
}

/** Opties voor een factorvraag: vult aan met extra afleiders tot er minstens vier zijn. */
export function factorOpties(pre, f, kandidaten, meldingen = {}) {
  const goed = `${pre} ${factorTekst(f)}`, af = [];
  const voeg = x => { const t = `${pre} ${factorTekst(x)}`; if (Number.isFinite(x) && x > 0 && t !== goed && !af.includes(t)) af.push(t); };
  kandidaten.forEach(voeg);
  [f * 2, f / 2, 1 / f, f * f, Math.sqrt(f), 1].forEach(x => { if (af.length < 3) voeg(x); });
  const mm = {}; for (const [k, v] of Object.entries(meldingen)) mm[`${pre} ${factorTekst(+k)}`] = v;
  return opties(goed, af.slice(0, 3), mm);
}
/** Haalt diagnoses weg die (bijna) gelijk zijn aan het goede antwoord. */
export function opschonen(q) {
  q.steps.forEach(s => { if (s.diag) s.diag = s.diag.filter(([w]) => !(Number.isFinite(w) && dichtbij(w, s.ans, s.tol ?? 0.03))); });
  return q;
}

/* ---------------------------------------------------------------- vraaggenerators
   Elke generator geeft een vraag:
   { tag, ask, big, ctx?, bron?, steps:[...], scene, naScene, res }
   Stap: { t:'choice', titel, hint, opties, goed, fout:{i:melding}, uitw, kern }
         { t:'num', titel, hint, label, ans, eenheid, diag:[[waarde,melding]], uitw, kern, tol }
         { t:'model', ... als choice, met code:{coach,excel} en regel }
   scene/naScene: beschrijving van het beeld (zie index.html, functie toonScene).
   ===================================================================== */
const F = (x, e, s = 3) => fmtE(x, e, s);
const km = m => fmt(m / 1e3, 3) + ' km';

/* ===== 1. Gravitatiekracht ===== */
function gFBereken() {
  const soort = kies(['sat', 'sat', 'twee', 'hemel']);
  if (soort === 'sat') {
    const b = HL.aarde, m = tussen(400, 3000, 100), h = tussen(300, 2000, 50) * 1e3, r = b.R + h, Fg = fGrav(m, b.M, r);
    const o = opties(`r = R + h = ${F(r, 'm')}`, [`r = h = ${F(h, 'm')}`, `r = R = ${F(b.R, 'm')}`],
      { [`r = h = ${F(h, 'm')}`]: 'Nee. In de formule is r de afstand tussen de <b>middelpunten</b>. Tel de straal van de aarde erbij op.', [`r = R = ${F(b.R, 'm')}`]: 'Nee. De satelliet staat niet op het aardoppervlak, maar op een hoogte h erboven.' });
    return { tag: 'berekenen', ask: `Een satelliet van ${m} kg draait op ${km(h)} hoogte om de aarde.`, big: 'Hoe groot is de gravitatiekracht op de satelliet?',
      ctx: `M<sub>aarde</sub> = ${F(b.M, 'kg')} · R<sub>aarde</sub> = ${F(b.R, 'm')} · G = ${F(G, 'N m² kg⁻²', 4)}`,
      steps: [
        { t: 'choice', titel: 'Welke afstand r vul je in?', hint: 'r is de afstand tussen de middelpunten van de twee massa’s.', ...o, uitw: `r = ${F(b.R, 'm')} + ${F(h, 'm')} = ${F(r, 'm')}` },
        { t: 'num', kern: true, titel: 'Bereken de gravitatiekracht', hint: 'F<sub>g</sub> = G · m · M / r². Vergeet het kwadraat niet.', label: 'F<sub>g</sub> =', eenheid: 'N', ans: Fg,
          diag: [[fGrav(m, b.M, h), 'Je hebt de hoogte h gebruikt als r. Gebruik r = R + h.'], [G * m * b.M / r, 'Je bent het kwadraat van r vergeten.'], [fGrav(m, b.M, b.R), 'Dat is de zwaartekracht op het aardoppervlak. Gebruik r = R + h.']],
          uitw: `F<sub>g</sub> = ${F(G, '', 4)} · ${m} · ${F(b.M, '')} / (${F(r, '')})² = ${F(Fg, 'N')}` }],
      scene: { type: 'baan', body: 'aarde', h, stil: true, label: 'satelliet' }, naScene: { type: 'baan', body: 'aarde', h, label: 'satelliet' },
      res: `satelliet op ${km(h)}: F = ${F(Fg, 'N')}` };
  }
  const ctxs = [
    { n: 'twee leerlingen', a: `Twee leerlingen van ${'m1'} kg en ${'m2'} kg zitten naast elkaar.`, gen: () => { const m1 = tussen(45, 85, 5), m2 = tussen(45, 85, 5), r = tussen(0.5, 2, 0.1); return { m1, m2, r, t1: `${m1} kg`, t2: `${m2} kg`, rt: `${fmt(r, 2)} m` }; }, wie: ['leerling A', 'leerling B'] },
    { n: 'aarde en maan', gen: () => ({ m1: HL.aarde.M, m2: HL.maan.M, r: 3.844e8, t1: F(HL.aarde.M, 'kg', 4), t2: F(HL.maan.M, 'kg', 4), rt: F(3.844e8, 'm', 4) }), wie: ['de aarde', 'de maan'] },
    { n: 'zon en aarde', gen: () => ({ m1: HL.zon.M, m2: HL.aarde.M, r: 1.496e11, t1: F(HL.zon.M, 'kg', 4), t2: F(HL.aarde.M, 'kg', 4), rt: F(1.496e11, 'm', 4) }), wie: ['de zon', 'de aarde'] },
    { n: 'Jupiter en Io', gen: () => ({ m1: HL.jupiter.M, m2: HL.io.M, r: 4.217e8, t1: F(HL.jupiter.M, 'kg', 4), t2: F(HL.io.M, 'kg', 3), rt: F(4.217e8, 'm', 4) }), wie: ['Jupiter', 'Io'] }
  ];
  const c = soort === 'twee' ? ctxs[0] : kies(ctxs.slice(1)), d = c.gen(), Fg = fGrav(d.m1, d.m2, d.r);
  return { tag: 'berekenen', ask: `${c.wie[0][0].toUpperCase() + c.wie[0].slice(1)} (${d.t1}) en ${c.wie[1]} (${d.t2}) staan op ${d.rt} van elkaar (middelpunt tot middelpunt).`,
    big: 'Bereken de gravitatiekracht tussen die twee.', ctx: `G = ${F(G, 'N m² kg⁻²', 4)}`,
    steps: [{ t: 'num', kern: true, titel: 'Bereken F<sub>g</sub>', hint: 'F<sub>g</sub> = G · m · M / r²', label: 'F<sub>g</sub> =', eenheid: 'N', ans: Fg,
      diag: [[G * d.m1 * d.m2 / d.r, 'Je bent het kwadraat van r vergeten.'], [d.m1 * d.m2 / d.r ** 2, 'Je bent G vergeten.']],
      uitw: `F<sub>g</sub> = ${F(G, '', 4)} · ${fmt(d.m1, 4)} · ${fmt(d.m2, 4)} / (${fmt(d.r, 4)})² = ${F(Fg, 'N')}` }],
    scene: { type: 'twee', m1: d.m1, m2: d.m2, l1: c.wie[0], l2: c.wie[1] }, naScene: { type: 'twee', m1: d.m1, m2: d.m2, l1: c.wie[0], l2: c.wie[1], toonF: F(Fg, 'N') },
    res: `${c.n}: F = ${F(Fg, 'N')}` };
}
function gFFactor() {
  const a = kies([1, 2, 3]), b = kies([1, 2, 3, 4]), c = kies([2, 3, 0.5, 1]);
  if (a === 1 && b === 1 && c === 1) return gFFactor();
  const f = a * b / (c * c), deel = [];
  if (a !== 1) deel.push(`de massa van A wordt ${a} keer zo groot`);
  if (b !== 1) deel.push(`de massa van B wordt ${b} keer zo groot`);
  if (c !== 1) deel.push(c > 1 ? `de afstand wordt ${c} keer zo groot` : 'de afstand wordt 2 keer zo klein');
  const tekst = deel.join(' en ');
  const o = factorOpties('F', f, [a * b / c, a * b * c * c, (a + b) / (c * c), a * b * c],
    { [a * b / c]: 'Let op: de afstand staat in het kwadraat in de formule.', [a * b * c * c]: 'De afstand staat <b>onder</b> de deelstreep: grotere afstand geeft een kleinere kracht.', [(a + b) / (c * c)]: 'De massa’s worden met elkaar vermenigvuldigd, niet opgeteld.' });
  return { tag: 'redeneren', ask: `Twee voorwerpen A en B trekken elkaar aan. Nu geldt: ${tekst}.`, big: 'Wat gebeurt er met de gravitatiekracht?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies je antwoord', hint: 'F = G·m·M / r². Vermenigvuldig de factoren boven de streep en deel door het kwadraat van de afstandsfactor.', ...o,
      uitw: `F wordt ${a} × ${b} / ${fmt(c, 2)}² = ${fmt(f, 3)} keer zo groot als eerst.` }],
    scene: { type: 'twee', m1: 1, m2: 1, l1: 'A', l2: 'B' }, naScene: { type: 'twee', m1: a, m2: b, l1: 'A', l2: 'B', rFactor: c, vergelijk: true },
    res: `${tekst}: F ×${fmt(f, 3)}` };
}
function gFOrden() {
  let sit;
  for (let p = 0; p < 50; p++) {
    sit = ['A', 'B', 'C', 'D'].map(n => ({ n, m1: geheel(1, 3), m2: geheel(1, 4), r: geheel(1, 3) }));
    sit.forEach(s => s.F = s.m1 * s.m2 / (s.r * s.r));
    if (new Set(sit.map(s => s.F.toFixed(6))).size === 4) break;
  }
  const volg = sit.slice().sort((x, y) => x.F - y.F).map(s => s.n).join(' < ');
  const af = []; while (af.length < 3) { const p = schud(['A', 'B', 'C', 'D']).join(' < '); if (p !== volg && !af.includes(p)) af.push(p); }
  const fout = sit.slice().sort((x, y) => (x.m1 * x.m2 / x.r) - (y.m1 * y.m2 / y.r)).map(s => s.n).join(' < ');
  const o = opties(volg, fout !== volg ? [fout, ...af].slice(0, 3) : af, { [fout]: 'Dit klopt als je het kwadraat van r vergeet. F hangt af van 1/r².' });
  return { tag: 'ordenen', ask: 'Orden de situaties van kleinste naar grootste gravitatiekracht.',
    big: sit.map(s => `${s.n}: ${s.m1} kg · ${s.m2} kg · ${s.r} m`).join('<br>'),
    steps: [{ t: 'choice', kern: true, titel: 'Kies de goede volgorde', hint: 'Reken voor elke situatie m₁·m₂/r² uit. G is overal hetzelfde.', ...o,
      uitw: sit.map(s => `${s.n}: ${s.m1}·${s.m2}/${s.r}² = ${fmt(s.F, 3)}`).join(' · ') }],
    scene: { type: 'leeg', msg: 'Reken eerst. Daarna zie je de krachten.' }, naScene: { type: 'orden', sit }, res: `volgorde ${volg}` };
}

/* ===== 2. Valversnelling ===== */
function gGOpp() {
  const k = kies(['maan', 'mars', 'venus', 'mercurius', 'jupiter', 'phobos', 'titan', 'io']), b = HL[k], g = gm(b) / b.R ** 2;
  const o = opties('g = G · M / R²', ['g = G · M / R', 'g = G · m · M / R²', 'g = M / R²'],
    { 'g = G · M / R': 'Bijna: het kwadraat van R ontbreekt.', 'g = G · m · M / R²': 'Dat is de kracht F<sub>g</sub>. Deel nog door m: g = F<sub>g</sub>/m.', 'g = M / R²': 'De gravitatieconstante G ontbreekt.' });
  return { tag: 'afleiden + berekenen', ask: `${b.n.charAt(0).toUpperCase() + b.n.slice(1)} heeft een massa van ${F(b.M, 'kg')} en een straal van ${F(b.R, 'm')}.`, big: `Hoe groot is de valversnelling aan het oppervlak van ${b.n}?`,
    ctx: `G = ${F(G, 'N m² kg⁻²', 4)}`,
    steps: [
      { t: 'choice', titel: 'Welke formule geldt voor g?', hint: 'Aan het oppervlak geldt F<sub>z</sub> = F<sub>g</sub>: m·g = G·m·M/R². Deel beide kanten door m.', ...o, uitw: 'm·g = G·m·M/R² → g = G·M/R²' },
      { t: 'num', kern: true, titel: 'Bereken g', label: 'g =', eenheid: 'm/s²', ans: g, hint: 'Vul M en R in. R in meter.',
        diag: [[gm(b) / b.R, 'Je bent het kwadraat van R vergeten.'], [gm(b) / (b.R / 1e3) ** 2, 'Je hebt R in km ingevuld. Reken eerst om naar meter.']],
        uitw: `g = ${F(G, '', 4)} · ${fmt(b.M, 4)} / (${fmt(b.R, 4)})² = ${F(g, 'm/s²')}` }],
    scene: { type: 'baan', body: k, h: 0, stil: true, label: 'steen' }, naScene: { type: 'val', body: k, g },
    res: `${b.N}: g = ${F(g, 'm/s²')}` };
}
function gGHoogte() {
  const c = kies([{ n: 'Een parachutist springt uit een ballon', h: 39.0e3 }, { n: 'Het ISS draait', h: 410e3 }, { n: 'Een GPS-satelliet draait', h: 20200e3 }, { n: 'Een weersatelliet draait', h: tussen(700, 1500, 50) * 1e3 }]);
  const b = HL.aarde, r = b.R + c.h, g = gm(b) / r ** 2;
  return { tag: 'berekenen', ask: `${c.n} op ${km(c.h)} hoogte boven het aardoppervlak.`, big: 'Hoe groot is de valversnelling op die hoogte?',
    ctx: `M<sub>aarde</sub> = ${F(b.M, 'kg', 4)} · R<sub>aarde</sub> = ${F(b.R, 'm', 4)}`,
    steps: [
      { t: 'choice', titel: 'Welke afstand r gebruik je?', hint: 'r loopt vanaf het middelpunt van de aarde.', ...opties('r = R + h', ['r = h', 'r = R'], { 'r = h': 'r is de afstand tot het middelpunt, niet tot het oppervlak.', 'r = R': 'Op hoogte h ben je verder van het middelpunt.' }), uitw: `r = ${F(r, 'm', 4)}` },
      { t: 'num', kern: true, titel: 'Bereken g op die hoogte', label: 'g =', eenheid: 'm/s²', ans: g, tol: 0.006, hint: 'g = G·M/r². Geef je antwoord in 3 decimalen als het dicht bij 9,81 ligt.',
        diag: [[gm(b) / c.h ** 2, 'Je hebt h gebruikt in plaats van R + h.'], [9.81, 'Dat is g aan het aardoppervlak. Op hoogte is r groter.']],
        uitw: `g = G·M/(R+h)² = ${fmt(g, 4)} m/s² (aan het oppervlak 9,82)` }],
    scene: { type: 'baan', body: 'aarde', h: c.h, stil: true, label: 'hier' }, naScene: { type: 'baan', body: 'aarde', h: c.h, stil: true, label: `g = ${fmt(g, 3)} m/s²` },
    res: `op ${km(c.h)}: g = ${fmt(g, 4)} m/s²` };
}
function gGFactor() {
  const a = kies([2, 3, 4, 8, 0.5]), b = kies([2, 3, 0.5, 1]); if (a === 1 && b === 1) return gGFactor();
  const f = a / (b * b), deel = [`${a >= 1 ? a + ' keer zo groot' : '2 keer zo klein'} als die van de aarde`];
  const t2 = b === 1 ? 'dezelfde straal als de aarde' : `een straal die ${b >= 1 ? b + ' keer zo groot' : '2 keer zo klein'} is`;
  const o = factorOpties('g', f, [a / b, a * b * b, a * b, a], { [a / b]: 'De straal staat in het kwadraat: g = G·M/R².', [a * b * b]: 'Een grotere straal geeft een kleinere g: R staat onder de deelstreep.' });
  return { tag: 'redeneren', ask: `Een planeet heeft een massa die ${deel[0]} is, en ${t2}.`, big: 'Hoe verhoudt de valversnelling zich tot die op aarde?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies je antwoord', hint: 'g = G·M/R². Neem de factor van M en deel door het kwadraat van de factor van R.', ...o, uitw: `g wordt ${fmt(a, 2)} / ${fmt(b, 2)}² = ${fmt(f, 3)} keer de waarde op aarde.` }],
    scene: { type: 'leeg', msg: 'Redeneer met g = G·M/R².' }, naScene: { type: 'leeg', msg: `g × ${fmt(f, 3)}` }, res: `M×${fmt(a, 2)}, R×${fmt(b, 2)} → g×${fmt(f, 3)}` };
}
function gGDichtheid() {
  const d = tussen(10, 60, 2) * 1e3, rho = tussen(1.5, 3.0, 0.1) * 1e3, R = d / 2, M = rho * 4 / 3 * Math.PI * R ** 3, g = G * M / R ** 2;
  return { tag: 'berekenen', ask: `Een planetoïde is bolvormig met een diameter van ${fmt(d / 1e3, 3)} km en een dichtheid van ${F(rho, 'kg/m³', 2)}.`,
    big: 'Bereken de valversnelling aan het oppervlak.', ctx: 'Volume van een bol: V = 4/3 · π · r³',
    steps: [
      { t: 'num', titel: 'Bereken de massa', hint: 'M = ρ · V met V = 4/3·π·r³. Let op: r is de halve diameter, in meter.', label: 'M =', eenheid: 'kg', ans: M,
        diag: [[rho * 4 / 3 * Math.PI * d ** 3, 'Je hebt de diameter gebruikt in plaats van de straal.']], uitw: `M = ${fmt(rho, 2)} · 4/3 · π · (${fmt(R, 3)})³ = ${F(M, 'kg')}` },
      { t: 'num', kern: true, titel: 'Bereken g aan het oppervlak', hint: 'g = G·M/R²', label: 'g =', eenheid: 'm/s²', ans: g,
        diag: [[G * M / d ** 2, 'Gebruik de straal, niet de diameter.'], [G * M / R, 'Het kwadraat van R ontbreekt.']], uitw: `g = G·M/R² = ${F(g, 'm/s²')}` }],
    scene: { type: 'baan', body: 'komeet', h: 0, stil: true, label: 'jij' }, naScene: { type: 'leeg', msg: `g = ${F(g, 'm/s²')}` }, res: `planetoïde d = ${fmt(d / 1e3, 3)} km: g = ${F(g, 'm/s²')}` };
}

/* ===== 3. Krachtenparen (derde wet van Newton) ===== */
// Getekende x-richtingen en versnellingslengten, relatief aan de lichtste massa.
export function pijlenPaar(m1, m2, duwt = false) {
  const links = duwt ? -1 : 1;
  const rechts = -links;
  const lichtste = Math.min(m1, m2);
  return { links, rechts, aLinks: links * lichtste / m1, aRechts: rechts * lichtste / m2 };
}

const PAREN = [
  { a: 'De aarde trekt aan de maan.', r: 'De maan trekt aan de aarde.', f: ['De maan trekt aan de zon.', 'De middelpuntzoekende kracht op de maan.', 'De zwaartekracht op de maan.'], l: ['aarde', 'maan'], ongelijk: true },
  { a: 'Je hand duwt tegen de tafel.', r: 'De tafel duwt tegen je hand.', f: ['De zwaartekracht op de tafel.', 'De normaalkracht van de vloer op de tafel.', 'De wrijvingskracht op je hand.'], l: ['hand', 'tafel'], duwt: true },
  { a: 'De raket duwt de verbrandingsgassen naar achteren.', r: 'De gassen duwen de raket naar voren.', f: ['De gassen duwen tegen de lucht.', 'De zwaartekracht op de raket.', 'De luchtweerstand op de raket.'], l: ['raket', 'gas'], duwt: true, ongelijk: true },
  { a: 'De aarde trekt aan een appel.', r: 'De appel trekt aan de aarde.', f: ['De steel houdt de appel vast.', 'De normaalkracht op de appel.', 'De luchtweerstand op de appel.'], l: ['aarde', 'appel'], ongelijk: true },
  { a: 'Een boek drukt op de tafel (het gewicht van het boek).', r: 'De tafel duwt omhoog tegen het boek (normaalkracht).', f: ['De aarde trekt aan het boek (zwaartekracht).', 'De vloer duwt tegen de tafel.', 'Het boek trekt aan de aarde.'], l: ['boek', 'tafel'], duwt: true,
    extra: 'De zwaartekracht op het boek is ook even groot, maar die hoort bij een ander paar: aarde en boek.' },
  { a: 'De zon trekt aan Jupiter.', r: 'Jupiter trekt aan de zon.', f: ['Jupiter trekt aan zijn manen.', 'De middelpuntzoekende kracht op Jupiter.', 'De zon trekt aan de aarde.'], l: ['zon', 'Jupiter'], ongelijk: true },
  { a: 'Een zwemmer duwt met zijn voeten tegen de kant van het bad.', r: 'De kant duwt tegen de voeten van de zwemmer.', f: ['Het water remt de zwemmer af.', 'De zwaartekracht op de zwemmer.', 'De opwaartse kracht op de zwemmer.'], l: ['zwemmer', 'kant'], duwt: true }
];
function gNPaar() {
  const p = kies(PAREN);
  const o1 = opties(p.r, p.f, { [p.f[0]]: 'Bij een krachtenpaar gaat het om <b>dezelfde twee voorwerpen</b>, met de rollen omgedraaid.', [p.f[1]]: 'Dat is geen kracht van het tweede voorwerp terug op het eerste.', [p.f[2]]: 'Die kracht werkt op een ander voorwerp of komt van een ander voorwerp. Draai de rollen om: “B op A”.' });
  const steps = [{ t: 'choice', kern: true, titel: 'Wat is de reactiekracht?', hint: 'De reactie op “A op B” is altijd “B op A”: dezelfde twee voorwerpen, omgekeerd.', ...o1, uitw: p.extra || `Actie: ${p.a.toLowerCase()} Reactie: ${p.r.toLowerCase()}` }];
  if (p.ongelijk) steps.push({ t: 'choice', titel: 'Hoe groot is de reactiekracht?', hint: 'De derde wet zegt niets over de massa’s. Het gevolg (de versnelling) is wel verschillend.',
    ...opties('Precies even groot, tegengesteld gericht', ['Groter, want het eerste voorwerp is zwaarder', 'Kleiner, want het tweede voorwerp is lichter', 'Nul, ze heffen elkaar op'],
      { 'Groter, want het eerste voorwerp is zwaarder': 'Nee: F<sub>A op B</sub> = −F<sub>B op A</sub>, altijd. Wel krijgt het lichte voorwerp een grotere versnelling (a = F/m).', 'Kleiner, want het tweede voorwerp is lichter': 'Nee: de krachten zijn even groot. Het lichte voorwerp versnelt wel meer.', 'Nul, ze heffen elkaar op': 'Ze werken op <b>verschillende</b> voorwerpen. Je mag ze dus niet optellen.' }),
    uitw: 'Even groot. Het lichtere voorwerp krijgt de grootste versnelling: a = F/m.' });
  if (!p.ongelijk && rnd() < 0.6) steps.push({ t: 'choice', titel: 'Heffen actie en reactie elkaar op?', hint: 'Kijk op welk voorwerp elke kracht werkt.',
    ...opties('Nee, ze werken op verschillende voorwerpen', ['Ja, ze zijn even groot en tegengesteld', 'Ja, daarom beweegt er niets'], { 'Ja, ze zijn even groot en tegengesteld': 'Krachten heffen elkaar alleen op als ze op hetzelfde voorwerp werken.', 'Ja, daarom beweegt er niets': 'Of iets beweegt, hangt af van alle krachten op <b>dat ene</b> voorwerp.' }),
    uitw: 'Nee. Actie werkt op het ene voorwerp, reactie op het andere.' });
  return { tag: 'derde wet', ask: p.a, big: 'Welke kracht hoort hierbij volgens de derde wet van Newton?', steps,
    scene: { type: 'twee', m1: p.ongelijk ? 6 : 1, m2: 1, l1: p.l[0], l2: p.l[1], duwt: p.duwt, half: true }, naScene: { type: 'twee', m1: p.ongelijk ? 6 : 1, m2: 1, l1: p.l[0], l2: p.l[1], duwt: p.duwt, paar: true }, res: p.r };
}
function gNStoelen() {
  const m1 = tussen(45, 80, 5), m2 = tussen(45, 95, 5), a1 = tussen(0.8, 3.0, 0.1), Fk = m1 * a1, a2 = Fk / m2;
  return { tag: 'berekenen', ask: `Twee leerlingen zitten op bureaustoelen met wieltjes en duwen zich tegen elkaar af. Leerling A (${m1} kg, met stoel) krijgt een versnelling van ${fmt(a1, 2)} m/s².`,
    big: `Hoe groot is de versnelling van leerling B (${m2} kg, met stoel)?`,
    steps: [
      { t: 'num', titel: 'Bereken de kracht op A', hint: 'Tweede wet: F = m · a', label: 'F =', eenheid: 'N', ans: Fk, uitw: `F = ${m1} · ${fmt(a1, 2)} = ${fmt(Fk, 3)} N` },
      { t: 'choice', titel: 'Hoe groot is de kracht op B?', hint: 'Derde wet van Newton.', ...opties('Even groot als de kracht op A', ['Groter als B zwaarder is', 'Kleiner als B zwaarder is']), uitw: `Ook ${fmt(Fk, 3)} N, tegengesteld gericht.` },
      { t: 'num', kern: true, titel: 'Bereken de versnelling van B', hint: 'a = F / m', label: 'a<sub>B</sub> =', eenheid: 'm/s²', ans: a2,
        diag: [[a1, 'De krachten zijn gelijk, niet de versnellingen. Gebruik a = F/m.'], [a1 * m2 / m1, 'Je hebt de massa’s omgedraaid. a<sub>B</sub> = a<sub>A</sub> · m<sub>A</sub>/m<sub>B</sub>.']],
        uitw: `a<sub>B</sub> = ${fmt(Fk, 3)} / ${m2} = ${fmt(a2, 2)} m/s²` }],
    scene: { type: 'twee', m1, m2, l1: 'A', l2: 'B', half: true, duwt: true }, naScene: { type: 'twee', m1, m2, l1: 'A', l2: 'B', paar: true, versnelling: true, duwt: true }, res: `a_B = ${fmt(a2, 2)} m/s²` };
}
function gNLancering() {
  const m = tussen(50, 150, 10), M = tussen(1000, 3000, 100), dv = tussen(0.5, 2.0, 0.1), dt = tussen(0.2, 1.0, 0.1), Fk = m * dv / dt, dV = Fk * dt / M;
  return { tag: 'berekenen', ask: `Een ruimtesonde (${M} kg) zet een lander (${m} kg) uit. Tijdens ${fmt(dt, 2)} s duwen ze tegen elkaar. De lander krijgt een snelheid van ${fmt(dv, 2)} m/s ten opzichte van de beginsituatie.`,
    big: 'Hoeveel snelheid krijgt de sonde de andere kant op?',
    steps: [
      { t: 'num', titel: 'Bereken de gemiddelde kracht op de lander', hint: 'a = Δv/Δt en F = m·a', label: 'F =', eenheid: 'N', ans: Fk, uitw: `a = ${fmt(dv, 2)}/${fmt(dt, 2)} = ${fmt(dv / dt, 3)} m/s², F = ${m} · ${fmt(dv / dt, 3)} = ${fmt(Fk, 3)} N` },
      { t: 'choice', titel: 'Welke kracht werkt er op de sonde?', hint: 'Derde wet.', ...opties('Een even grote kracht, de andere kant op', ['Geen kracht: de sonde duwt alleen', 'Een kleinere kracht, want de sonde is zwaarder']), uitw: `${fmt(Fk, 3)} N, tegengesteld.` },
      { t: 'num', kern: true, titel: 'Bereken de snelheidsverandering van de sonde', hint: 'Δv = F·Δt / M', label: 'Δv<sub>sonde</sub> =', eenheid: 'm/s', ans: dV,
        diag: [[dv, 'De snelheden zijn niet gelijk: de sonde is veel zwaarder.']], uitw: `Δv = ${fmt(Fk, 3)} · ${fmt(dt, 2)} / ${M} = ${F(dV, 'm/s')}. Let op: m·Δv is voor beide gelijk (impulsbehoud).` }],
    scene: { type: 'twee', m1: M, m2: m, l1: 'sonde', l2: 'lander', half: true, duwt: true }, naScene: { type: 'twee', m1: M, m2: m, l1: 'sonde', l2: 'lander', paar: true, versnelling: true, duwt: true }, res: `Δv sonde = ${F(dV, 'm/s')}` };
}

/* ===== 4. Gravitatie-energie en ontsnappen ===== */
function gEEg() {
  const b = HL.aarde, m = tussen(200, 2500, 100), h = tussen(300, 36000, 100) * 1e3, r = b.R + h, Eg = eGrav(m, b.M, r);
  return { tag: 'berekenen', ask: `Een satelliet van ${m} kg staat op ${km(h)} boven het aardoppervlak.`, big: 'Bereken de gravitatie-energie ten opzichte van de aarde.',
    ctx: `M<sub>aarde</sub> = ${F(b.M, 'kg', 4)} · R<sub>aarde</sub> = ${F(b.R, 'm', 4)}`,
    steps: [{ t: 'num', kern: true, titel: 'Bereken E<sub>g</sub>', hint: 'E<sub>g</sub> = −G·m·M/r. De min hoort erbij: op oneindige afstand is E<sub>g</sub> = 0.', label: 'E<sub>g</sub> =', eenheid: 'J', ans: Eg,
      diag: [[-Eg, 'De gravitatie-energie is altijd negatief. Zet een min voor je antwoord.'], [eGrav(m, b.M, h), 'Je hebt h gebruikt. r = R + h.'], [Eg / r, 'Bij E<sub>g</sub> deel je door r, niet door r².'], [-Eg / r, 'Bij E<sub>g</sub> deel je door r, niet door r². En vergeet de min niet.']],
      uitw: `E<sub>g</sub> = −${F(G, '', 4)} · ${m} · ${fmt(b.M, 4)} / ${fmt(r, 4)} = ${F(Eg, 'J')}` }],
    scene: { type: 'baan', body: 'aarde', h, stil: true, label: 'satelliet', view: 'energie' }, naScene: { type: 'baan', body: 'aarde', h, label: 'satelliet', view: 'energie' }, res: `E_g = ${F(Eg, 'J')}` };
}
function gEEsc() {
  const k = kies(['aarde', 'maan', 'mars', 'jupiter', 'venus', 'phobos', 'mercurius']), b = HL[k], v = vOntsnap(b, b.R);
  const o = opties('½mv² − G·m·M/R = 0 → v = √(2GM/R)', ['½mv² = G·m·M/R² → v = √(2GM/R²)', 'mv²/R = G·m·M/R² → v = √(GM/R)', '½mv² = mgh → v = √(2gh)'],
    { '½mv² = G·m·M/R² → v = √(2GM/R²)': 'Gebruik de <b>energie</b> E<sub>g</sub> = −GmM/r (gedeeld door r), niet de kracht.', 'mv²/R = G·m·M/R² → v = √(GM/R)': 'Dat is de snelheid voor een cirkelbaan, niet om te ontsnappen.', '½mv² = mgh → v = √(2gh)': 'mgh geldt alleen dicht bij het oppervlak. Ver weg wordt de kracht kleiner.' });
  return { tag: 'afleiden + berekenen', ask: `${b.N}: M = ${F(b.M, 'kg')}, R = ${F(b.R, 'm')}.`, big: `Bereken de ontsnappingssnelheid van ${b.n}.`,
    steps: [
      { t: 'choice', titel: 'Hoe leid je de formule af?', hint: 'Net ontsnappen: op oneindige afstand is de snelheid 0 en is E<sub>g</sub> = 0. Dus E<sub>totaal</sub> = 0.', ...o, uitw: 'E<sub>k</sub> + E<sub>g</sub> = 0 → ½mv² = GmM/R → v = √(2GM/R)' },
      { t: 'num', kern: true, titel: 'Bereken de ontsnappingssnelheid', label: 'v =', eenheid: 'm/s', ans: v, hint: 'v = √(2·G·M/R)',
        diag: [[vCirkel(b, b.R), 'Je bent de 2 vergeten. Dit is de snelheid voor een cirkelbaan vlak boven het oppervlak.'], [2 * gm(b) / b.R, 'Je bent de wortel vergeten.'], [vOntsnap(b, b.R / 1e3), 'Je hebt R in km gebruikt.']],
        uitw: `v = √(2 · ${F(G, '', 4)} · ${fmt(b.M, 4)} / ${fmt(b.R, 4)}) = ${F(v, 'm/s')}` }],
    scene: { type: 'baan', body: k, h: 0, stil: true, label: 'raket' }, naScene: { type: 'baan', body: k, h: 0, v, hoek: 90, label: 'raket', view: 'energie' }, res: `${b.N}: v_ontsnap = ${F(v, 'm/s')}` };
}
function gEBehoud() {
  const k = kies(['maan', 'mars', 'mercurius', 'phobos']), b = HL[k], h = b.R * tussen(0.3, 2.0, 0.1), r1 = b.R + h;
  const v = Math.sqrt(2 * gm(b) * (1 / b.R - 1 / r1)), gO = gm(b) / b.R ** 2;
  return { tag: 'energiebehoud', ask: `Boven ${b.n} (M = ${F(b.M, 'kg')}, R = ${F(b.R, 'm')}) wordt een sonde stil losgelaten op ${F(h, 'm')} hoogte. Er is geen dampkring.`,
    big: 'Met welke snelheid raakt de sonde het oppervlak?',
    steps: [
      { t: 'choice', titel: 'Welke vergelijking gebruik je?', hint: 'De hoogte is groot: de kracht is onderweg niet constant.',
        ...opties('E<sub>k,1</sub> + E<sub>g,1</sub> = E<sub>k,2</sub> + E<sub>g,2</sub> met E<sub>g</sub> = −GmM/r', ['m·g·h = ½·m·v² met g aan het oppervlak', 'F<sub>g</sub> = m·v²/r'],
          { 'm·g·h = ½·m·v² met g aan het oppervlak': 'Dat mag alleen als de hoogte klein is ten opzichte van R. Hier niet: g wordt onderweg groter.', 'F<sub>g</sub> = m·v²/r': 'Dat geldt voor een cirkelbaan. De sonde valt recht naar beneden.' }),
        uitw: '0 − GmM/(R+h) = ½mv² − GmM/R' },
      { t: 'num', kern: true, titel: 'Bereken de snelheid bij het oppervlak', label: 'v =', eenheid: 'm/s', ans: v, hint: 'v = √(2GM · (1/R − 1/(R+h)))',
        diag: [[Math.sqrt(2 * gO * h), 'Je hebt m·g·h gebruikt. Dat geeft hier een te grote snelheid: ver weg is g kleiner.'], [vOntsnap(b, b.R), 'Dat is de ontsnappingssnelheid: die hoort bij loslaten op oneindige afstand.']],
        uitw: `v = √(2 · ${F(gm(b), '', 4)} · (1/${fmt(b.R, 4)} − 1/${fmt(r1, 4)})) = ${F(v, 'm/s')}` }],
    scene: { type: 'baan', body: k, h, stil: true, label: 'sonde', view: 'energie' }, naScene: { type: 'baan', body: k, h, v: 0, label: 'sonde', view: 'energie' }, res: `${b.N}: v = ${F(v, 'm/s')}` };
}
function gEFactor() {
  const a = kies([2, 4, 8, 0.5]), b = kies([2, 0.5, 4, 1]); if (a === b) return gEFactor();
  const f = Math.sqrt(a / b);
  const o = factorOpties('v', f, [a / b, a / (b * b), Math.sqrt(a * b)], { [a / b]: 'Er staat een wortel in de formule: v = √(2GM/R).', [a / (b * b)]: 'In de ontsnappingssnelheid staat R, niet R². En er staat een wortel.' });
  return { tag: 'redeneren', ask: `Planeet X heeft ${a >= 1 ? a + ' keer zoveel' : 'half zoveel'} massa als planeet Y, en een straal die ${b === 1 ? 'even groot' : b >= 1 ? b + ' keer zo groot' : '2 keer zo klein'} is.`,
    big: 'Hoe verhoudt de ontsnappingssnelheid van X zich tot die van Y?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies je antwoord', hint: 'v = √(2GM/R): neem de wortel van (factor M / factor R).', ...o, uitw: `v wordt √(${fmt(a, 2)}/${fmt(b, 2)}) = ${fmt(f, 3)} keer zo groot.` }],
    scene: { type: 'leeg', msg: 'Redeneer met v = √(2GM/R).' }, naScene: { type: 'leeg', msg: `v × ${fmt(f, 3)}` }, res: `v_ontsnap × ${fmt(f, 3)}` };
}

/* ===== 5. Cirkelbeweging ===== */
function gCV() {
  const c = kies([
    () => { const d = kies([0.254, 0.305]), n = 100 / 3; return { n: `Een langspeelplaat met een diameter van ${fmt(d * 100, 3)} cm draait met 33⅓ toeren per minuut.`, r: d / 2, T: 60 / n, Tt: '33⅓ toeren per minuut', d, wat: 'een punt op de buitenrand' }; },
    () => { const r = tussen(20, 60, 5), Tm = tussen(10, 25, 1); return { n: `Een reuzenrad heeft een straal van ${r} m en draait één rondje in ${Tm} minuten.`, r, T: Tm * 60, Tt: `${Tm} minuten`, wat: 'een gondel', Tmin: Tm }; },
    () => { const r = tussen(4, 8, 0.5), n = tussen(15, 30, 1); return { n: `Een kermismolen draait ${n} rondjes per minuut. De gondels zitten op ${fmt(r, 2)} m van de as.`, r, T: 60 / n, Tt: `${n} rondjes per minuut`, wat: 'een gondel' }; },
    () => { const r = tussen(0.05, 0.15, 0.01), n = tussen(1000, 6000, 500); return { n: `Een centrifuge draait ${n} toeren per minuut. Het buisje zit op ${fmt(r * 100, 2)} cm van de as.`, r, T: 60 / n, Tt: `${n} toeren per minuut`, wat: 'het buisje' }; },
    () => ({ n: 'De aarde draait in één jaar (365,25 dagen) om de zon, op 1,496 × 10¹¹ m afstand.', r: 1.496e11, T: 365.25 * DAG, Tt: '365,25 dagen', wat: 'de aarde' }),
    () => ({ n: 'De aarde draait in 24 uur om haar as. De straal bij de evenaar is 6,378 × 10⁶ m.', r: 6.378e6, T: 24 * 3600, Tt: '24 uur', wat: 'iemand op de evenaar' })
  ])();
  const v = 2 * Math.PI * c.r / c.T;
  const steps = [];
  steps.push({ t: 'num', titel: 'Bereken de omlooptijd T in seconden', hint: 'T is de tijd voor één rondje. Bij “n per minuut”: T = 60/n s.', label: 'T =', eenheid: 's', ans: c.T,
    diag: [[c.T / 60, 'Dat is T in minuten. Reken om naar seconden.'], [c.T * 60 * 60, 'Te groot: controleer je omrekening.']], uitw: `T = ${F(c.T, 's')}` });
  if (c.d) steps.push({ t: 'num', titel: 'Bereken de straal in meter', hint: 'De straal is de helft van de diameter.', label: 'r =', eenheid: 'm', ans: c.r, diag: [[c.d, 'Dat is de diameter. Neem de helft.']], uitw: `r = ${fmt(c.r, 3)} m` });
  steps.push({ t: 'num', kern: true, titel: `Bereken de baansnelheid van ${c.wat}`, hint: 'v = 2π·r / T', label: 'v =', eenheid: 'm/s', ans: v,
    diag: [[c.r / c.T, 'Je bent 2π vergeten: in één omlooptijd leg je de omtrek 2πr af.'], [2 * Math.PI * (c.d || 2 * c.r) / c.T, 'Je hebt de diameter gebruikt in plaats van de straal.'], [2 * Math.PI * c.r / (c.T / 60), 'Je hebt T in minuten gebruikt.'], [Math.PI * c.r / c.T, 'De omtrek is 2πr, niet πr.']],
    uitw: `v = 2π · ${fmt(c.r, 3)} / ${fmt(c.T, 3)} = ${F(v, 'm/s')}` });
  return { tag: 'berekenen', ask: c.n, big: `Bereken de baansnelheid van ${c.wat}.`, steps,
    scene: { type: 'cirkel', obj: c.wat, kracht: '', stil: true }, naScene: { type: 'cirkel', obj: c.wat, kracht: '', toonV: F(v, 'm/s') }, res: `v = ${F(v, 'm/s')}` };
}
function gCFmpz() {
  const m = tussen(800, 1600, 50), vkmh = tussen(36, 90, 6), r = tussen(30, 150, 10), v = vkmh / 3.6, Fm = m * v * v / r;
  if (rnd() < 0.5) {
    return { tag: 'berekenen', ask: `Een auto van ${m} kg rijdt met ${vkmh} km/h door een bocht met een straal van ${r} m.`, big: 'Hoe groot moet de middelpuntzoekende kracht zijn?',
      steps: [
        { t: 'num', titel: 'Reken de snelheid om naar m/s', hint: 'Deel km/h door 3,6.', label: 'v =', eenheid: 'm/s', ans: v, diag: [[vkmh * 3.6, 'Delen door 3,6, niet vermenigvuldigen.']], uitw: `v = ${vkmh}/3,6 = ${fmt(v, 3)} m/s` },
        { t: 'num', kern: true, titel: 'Bereken F<sub>mpz</sub>', hint: 'F<sub>mpz</sub> = m·v²/r', label: 'F<sub>mpz</sub> =', eenheid: 'N', ans: Fm,
          diag: [[m * vkmh ** 2 / r, 'Je hebt v in km/h ingevuld.'], [m * v / r, 'Je bent het kwadraat van v vergeten.']], uitw: `F<sub>mpz</sub> = ${m} · ${fmt(v, 3)}² / ${r} = ${F(Fm, 'N')}` }],
      scene: { type: 'cirkel', obj: 'auto', kracht: '', stil: true, centrum: 'middelpunt bocht' }, naScene: { type: 'cirkel', obj: 'auto', kracht: 'F<sub>w</sub>', centrum: 'middelpunt bocht' }, res: `F_mpz = ${F(Fm, 'N')}` };
  }
  const Fw = Math.round(m * tussen(4, 8, 0.5) / 100) * 100, vmax = Math.sqrt(Fw * r / m);
  return { tag: 'berekenen', ask: `Op een glad wegdek is de wrijvingskracht op een auto van ${m} kg hoogstens ${F(Fw, 'N')}. De bocht heeft een straal van ${r} m.`,
    big: 'Hoe snel kan de auto de bocht hoogstens nemen?',
    steps: [
      { t: 'choice', titel: 'Welke kracht levert hier de middelpuntzoekende kracht?', hint: 'Welke kracht duwt de auto naar het midden van de bocht?', ...opties('De wrijvingskracht van de weg op de banden', ['De zwaartekracht', 'De motorkracht', 'De normaalkracht']), uitw: 'F<sub>mpz</sub> = F<sub>w</sub>' },
      { t: 'num', kern: true, titel: 'Bereken de grootste snelheid', hint: 'F<sub>w,max</sub> = m·v²/r → v = √(F·r/m)', label: 'v<sub>max</sub> =', eenheid: 'm/s', ans: vmax,
        diag: [[Fw * r / m, 'Je bent de wortel vergeten.'], [vmax * 3.6, 'Dat is in km/h. Geef m/s.']], uitw: `v = √(${fmt(Fw, 3)} · ${r} / ${m}) = ${fmt(vmax, 3)} m/s (${fmt(vmax * 3.6, 3)} km/h)` }],
    scene: { type: 'cirkel', obj: 'auto', kracht: '', stil: true, centrum: 'middelpunt bocht' }, naScene: { type: 'cirkel', obj: 'auto', kracht: 'F<sub>w</sub>', centrum: 'middelpunt bocht' }, res: `v_max = ${fmt(vmax, 3)} m/s` };
}
const WELKE = [
  { s: 'Een auto rijdt door een bocht.', g: 'De wrijvingskracht van de weg op de banden', obj: 'auto', k: 'F<sub>w</sub>' },
  { s: 'De maan draait om de aarde.', g: 'De gravitatiekracht van de aarde', obj: 'maan', k: 'F<sub>g</sub>' },
  { s: 'Je slingert een steen aan een touw rond.', g: 'De spankracht in het touw', obj: 'steen', k: 'F<sub>s</sub>' },
  { s: 'Een elektron draait (in het model van Bohr) om een atoomkern.', g: 'De elektrische kracht van de kern', obj: 'elektron', k: 'F<sub>el</sub>' },
  { s: 'In een draaiende rotor (gravitron) staan mensen tegen de wand.', g: 'De normaalkracht van de wand', obj: 'persoon', k: 'F<sub>n</sub>' },
  { s: 'Een satelliet draait om de aarde.', g: 'De gravitatiekracht van de aarde', obj: 'satelliet', k: 'F<sub>g</sub>' },
  { s: 'Wasgoed draait rond in een centrifuge.', g: 'De normaalkracht van de trommel', obj: 'wasgoed', k: 'F<sub>n</sub>' }
];
function gCWelke() {
  const w = kies(WELKE), alles = ['De wrijvingskracht van de weg op de banden', 'De gravitatiekracht van de aarde', 'De spankracht in het touw', 'De elektrische kracht van de kern', 'De normaalkracht van de wand', 'De middelpuntvliedende kracht', 'De zwaartekracht'];
  const af = schud(alles.filter(x => x !== w.g && !(w.g.includes('gravitatie') && x === 'De zwaartekracht'))).slice(0, 2);
  if (!af.includes('De middelpuntvliedende kracht')) af[1] = 'De middelpuntvliedende kracht';
  const o = opties(w.g, af, { 'De middelpuntvliedende kracht': 'Die bestaat niet als echte kracht. De middelpuntzoekende kracht wordt altijd door een bestaande kracht geleverd.' });
  return { tag: 'herkennen', ask: w.s, big: 'Welke kracht zorgt voor de middelpuntzoekende kracht?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies de kracht', hint: 'Zoek de kracht die naar het <b>middelpunt</b> wijst. F<sub>mpz</sub> is geen extra kracht.', ...o, uitw: `F<sub>mpz</sub> = ${w.k}` }],
    scene: { type: 'cirkel', obj: w.obj, kracht: '' }, naScene: { type: 'cirkel', obj: w.obj, kracht: w.k }, res: `${w.obj}: ${w.k}` };
}
function gCFactor() {
  const c = kies([
    { s: 'De snelheid wordt 2 keer zo groot; de straal blijft gelijk.', f: 4, fout: [2, 1 / 2] },
    { s: 'De snelheid wordt 3 keer zo groot; de straal blijft gelijk.', f: 9, fout: [3, 1 / 3] },
    { s: 'De straal wordt 2 keer zo groot; de snelheid blijft gelijk.', f: 1 / 2, fout: [2, 1 / 4] },
    { s: 'De omlooptijd wordt 2 keer zo groot; de straal blijft gelijk.', f: 1 / 4, fout: [1 / 2, 4] },
    { s: 'De straal wordt 2 keer zo groot; de omlooptijd blijft gelijk.', f: 2, fout: [1 / 2, 4] },
    { s: 'De massa wordt 2 keer zo groot; snelheid en straal blijven gelijk.', f: 2, fout: [4, 1] }]);
  const o = factorOpties('F<sub>mpz</sub>', c.f, c.fout);
  return { tag: 'redeneren', ask: `Een voorwerp maakt een eenparige cirkelbeweging. ${c.s}`, big: 'Wat gebeurt er met de middelpuntzoekende kracht?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies je antwoord', hint: 'F<sub>mpz</sub> = m·v²/r en v = 2πr/T. Blijft T gelijk en wordt r groter, dan wordt v óók groter.', ...o, uitw: `F<sub>mpz</sub> wordt ${fmt(c.f, 3)} keer zo groot.` }],
    scene: { type: 'cirkel', obj: 'blokje', kracht: 'F<sub>mpz</sub>' }, naScene: { type: 'cirkel', obj: 'blokje', kracht: 'F<sub>mpz</sub>' }, res: c.s };
}
function gCBreek() {
  const o = opties('Rechtdoor, langs de raaklijn aan de cirkel', ['Recht naar buiten, weg van het midden', 'Verder in een kromme baan die langzaam rechter wordt', 'Recht naar het midden toe'],
    { 'Recht naar buiten, weg van het midden': 'Er is geen kracht die naar buiten duwt. Zonder kracht houdt het voorwerp zijn snelheid: grootte én richting.', 'Verder in een kromme baan die langzaam rechter wordt': 'Zonder kracht kan de richting niet veranderen (eerste wet van Newton).', 'Recht naar het midden toe': 'De kracht naar het midden is juist weg.' });
  return { tag: 'redeneren', ask: 'Je slingert een steen aan een touw in een horizontale cirkel. Op een moment breekt het touw.', big: 'Hoe beweegt de steen daarna (van bovenaf gezien)?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies de baan', hint: 'Welke kracht werkt er na het breken nog in het horizontale vlak?', ...o, uitw: 'De snelheid staat altijd langs de raaklijn. Zonder F<sub>mpz</sub> gaat de steen rechtdoor in die richting.' }],
    scene: { type: 'cirkel', obj: 'steen', kracht: 'F<sub>s</sub>', touw: true }, naScene: { type: 'cirkel', obj: 'steen', kracht: 'F<sub>s</sub>', touw: true, breek: true }, res: 'touw breekt: langs de raaklijn' };
}
function gCKermis() {
  const m = tussen(50, 80, 5), r = tussen(5, 8, 0.5), n = tussen(15, 25, 1), T = 60 / n, v = 2 * Math.PI * r / T, Fm = m * v * v / r, g = 9.81;
  const onder = rnd() < 0.5, Fn = onder ? Fm + m * g : Fm - m * g;
  return { tag: 'constructie', ask: `Een molen draait in een verticaal vlak, ${n} rondjes per minuut. Een inzittende van ${m} kg zit op ${fmt(r, 2)} m van de as.`,
    big: `Hoe groot is de normaalkracht van de stoel op de inzittende ${onder ? 'onder' : 'boven'} in de baan?`,
    steps: [
      { t: 'num', titel: 'Bereken de middelpuntzoekende kracht', hint: 'v = 2πr/T, F<sub>mpz</sub> = m·v²/r', label: 'F<sub>mpz</sub> =', eenheid: 'N', ans: Fm, uitw: `v = ${fmt(v, 3)} m/s, F<sub>mpz</sub> = ${F(Fm, 'N')}` },
      { t: 'choice', titel: `Welke krachten leveren samen F<sub>mpz</sub> ${onder ? 'onderin' : 'bovenin'}?`, hint: 'F<sub>mpz</sub> wijst naar het midden. Onderin is dat omhoog, bovenin omlaag.',
        ...opties(onder ? 'F<sub>n</sub> − F<sub>z</sub> = F<sub>mpz</sub>' : 'F<sub>n</sub> + F<sub>z</sub> = F<sub>mpz</sub>', [onder ? 'F<sub>n</sub> + F<sub>z</sub> = F<sub>mpz</sub>' : 'F<sub>n</sub> − F<sub>z</sub> = F<sub>mpz</sub>', 'F<sub>n</sub> = F<sub>mpz</sub>']),
        uitw: onder ? 'Onderin wijst F<sub>n</sub> omhoog (naar het midden) en F<sub>z</sub> omlaag.' : 'Bovenin wijzen F<sub>n</sub> en F<sub>z</sub> allebei omlaag, naar het midden.' },
      { t: 'num', kern: true, titel: 'Bereken F<sub>n</sub>', hint: `F<sub>z</sub> = m·g = ${fmt(m * g, 3)} N`, label: 'F<sub>n</sub> =', eenheid: 'N', ans: Fn,
        diag: [[onder ? Fm - m * g : Fm + m * g, onder ? 'Onderin moet F<sub>n</sub> ook de zwaartekracht opheffen: F<sub>n</sub> = F<sub>mpz</sub> + F<sub>z</sub>.' : 'Bovenin helpt de zwaartekracht mee: F<sub>n</sub> = F<sub>mpz</sub> − F<sub>z</sub>.'], [Fm, 'Je bent de zwaartekracht vergeten.']],
        uitw: `F<sub>n</sub> = ${F(Fm, 'N')} ${onder ? '+' : '−'} ${fmt(m * g, 3)} N = ${F(Fn, 'N')}. Onderin voel je je zwaarder.` }],
    scene: { type: 'cirkel', obj: 'gondel', kracht: '', verticaal: true, stil: true }, naScene: { type: 'cirkel', obj: 'gondel', kracht: 'F<sub>n</sub>', verticaal: true }, res: `F_n ${onder ? 'onder' : 'boven'} = ${F(Fn, 'N')}` };
}

/* ===== 6. Satellieten en manen ===== */
function gSV() {
  const k = kies(['aarde', 'aarde', 'mars', 'maan']), b = HL[k], h = (k === 'aarde' ? tussen(300, 2000, 50) : tussen(100, 1000, 50)) * 1e3, r = b.R + h, v = vCirkel(b, r);
  return { tag: 'afleiden + berekenen', ask: `Een satelliet draait in een cirkelbaan op ${km(h)} boven ${b.n} (M = ${F(b.M, 'kg')}, R = ${F(b.R, 'm')}).`, big: 'Hoe groot is de baansnelheid?',
    steps: [
      { t: 'choice', titel: 'Welke kracht levert F<sub>mpz</sub>?', hint: 'Er werkt maar één kracht op de satelliet.', ...opties('De gravitatiekracht', ['De motorkracht van de satelliet', 'Er is geen kracht: in de ruimte zweeft alles', 'De middelpuntvliedende kracht'], { 'Er is geen kracht: in de ruimte zweeft alles': 'Zonder kracht zou de satelliet rechtdoor vliegen.', 'De motorkracht van de satelliet': 'Een satelliet in zijn baan heeft geen motor aan.' }), uitw: 'F<sub>g</sub> = F<sub>mpz</sub>' },
      { t: 'choice', titel: 'Wat volgt uit F<sub>g</sub> = F<sub>mpz</sub>?', hint: 'G·m·M/r² = m·v²/r. Deel door m en vermenigvuldig met r.', ...opties('v = √(G·M/r)', ['v = √(2·G·M/r)', 'v = G·M/r²', 'v = √(G·M·r)'], { 'v = √(2·G·M/r)': 'Dat is de ontsnappingssnelheid.' }), uitw: 'GmM/r² = mv²/r → v² = GM/r' },
      { t: 'num', kern: true, titel: 'Bereken v', label: 'v =', eenheid: 'm/s', ans: v, hint: 'Gebruik r = R + h.',
        diag: [[vCirkel(b, h), 'Je hebt h gebruikt in plaats van r = R + h.'], [vOntsnap(b, r), 'Dat is de ontsnappingssnelheid (met de 2).'], [gm(b) / r, 'De wortel ontbreekt.']], uitw: `v = √(${F(gm(b), '', 4)} / ${fmt(r, 4)}) = ${F(v, 'm/s')}` }],
    scene: { type: 'baan', body: k, h, stil: true, label: 'satelliet' }, naScene: { type: 'baan', body: k, h, label: 'satelliet' }, res: `${km(h)} boven ${b.N}: v = ${F(v, 'm/s')}` };
}
function gST() {
  const c = kies([{ b: 'aarde', h: 410e3, n: 'Het ISS' }, { b: 'aarde', h: tussen(500, 1500, 50) * 1e3, n: 'Een aardobservatiesatelliet' }, { b: 'aarde', h: 20200e3, n: 'Een GPS-satelliet' }, { b: 'mars', h: tussen(250, 400, 10) * 1e3, n: 'Een satelliet' }, { b: 'maan', h: 100e3, n: 'Een maanverkenner' }]);
  const b = HL[c.b], r = b.R + c.h, T = omloop(b, r), uur = T > 4 * 3600;
  return { tag: 'berekenen', ask: `${c.n} draait in een cirkelbaan op ${km(c.h)} boven ${b.n}.`, big: `Bereken de omlooptijd in ${uur ? 'uren' : 'minuten'}.`,
    ctx: `M = ${F(b.M, 'kg', 4)} · R = ${F(b.R, 'm', 4)}`,
    steps: [
      { t: 'num', titel: 'Bereken de omlooptijd in seconden', hint: 'r³/T² = G·M/(4π²) → T = 2π·√(r³/(G·M)), met r = R + h.', label: 'T =', eenheid: 's', ans: T,
        diag: [[omloop(b, c.h), 'Je hebt h gebruikt in plaats van r = R + h.'], [4 * Math.PI ** 2 * r ** 3 / gm(b), 'Dat is T². Neem nog de wortel.']], uitw: `T = 2π · √(${fmt(r, 4)}³ / ${F(gm(b), '', 4)}) = ${F(T, 's')}` },
      { t: 'num', kern: true, titel: `Reken om naar ${uur ? 'uren' : 'minuten'}`, label: 'T =', eenheid: uur ? 'h' : 'min', ans: uur ? T / 3600 : T / 60, uitw: `T = ${fmt(uur ? T / 3600 : T / 60, 3)} ${uur ? 'uur' : 'minuten'}` }],
    scene: { type: 'baan', body: c.b, h: c.h, stil: true, label: 'satelliet' }, naScene: { type: 'baan', body: c.b, h: c.h, label: 'satelliet' }, res: `${c.n}: T = ${fmt(uur ? T / 3600 : T / 60, 3)} ${uur ? 'h' : 'min'}` };
}
function gSGeo() {
  const mars = rnd() < 0.3, b = mars ? HL.mars : HL.aarde, T = mars ? 24 * 3600 + 37 * 60 : 24 * 3600, r = Math.cbrt(gm(b) * T * T / (4 * Math.PI ** 2)), h = r - b.R;
  return { tag: 'berekenen', ask: mars ? 'Een ‘areostationaire’ satelliet blijft steeds boven hetzelfde punt van Mars. Mars draait in 24 h 37 min om zijn as.' : 'Een geostationaire satelliet blijft steeds boven hetzelfde punt van het aardoppervlak. Neem T = 24 uur.',
    big: 'Op welke hoogte boven het oppervlak draait hij?', ctx: `M = ${F(b.M, 'kg', 4)} · R = ${F(b.R, 'm', 4)}`, bron: mars ? '' : 'Ook in: examen vwo 2016-I (Ruimtelift)',
    steps: [
      { t: 'num', titel: 'Hoe groot is T in seconden?', hint: 'De satelliet draait even snel rond als de planeet om zijn as.', label: 'T =', eenheid: 's', ans: T, diag: [[T / 3600, 'Dat is in uren.']], uitw: `T = ${fmt(T, 5)} s` },
      { t: 'num', titel: 'Bereken de baanstraal r', hint: 'r³ = G·M·T²/(4π²) → r = ∛(G·M·T²/(4π²))', label: 'r =', eenheid: 'm', ans: r,
        diag: [[Math.cbrt(gm(b) * (T / 3600) ** 2 / (4 * Math.PI ** 2)), 'Je hebt T in uren ingevuld.'], [Math.sqrt(gm(b) * T * T / (4 * Math.PI ** 2)), 'Je hebt de wortel genomen in plaats van de derdemachtswortel.']], uitw: `r = ∛(${F(gm(b), '', 4)} · ${fmt(T, 5)}² / 4π²) = ${F(r, 'm')}` },
      { t: 'num', kern: true, titel: 'Bereken de hoogte boven het oppervlak in km', hint: 'h = r − R', label: 'h =', eenheid: 'km', ans: h / 1e3,
        diag: [[r / 1e3, 'Dat is de afstand tot het middelpunt. Trek de straal van de planeet eraf.'], [h, 'Geef je antwoord in km.']], uitw: `h = ${F(r, 'm')} − ${F(b.R, 'm')} = ${fmt(h / 1e3, 3)} km` }],
    scene: { type: 'baan', body: mars ? 'mars' : 'aarde', h, stil: true, label: '?', geenGetal: true }, naScene: { type: 'baan', body: mars ? 'mars' : 'aarde', h, label: 'geostationair', draai: true },
    res: `${mars ? 'areo' : 'geo'}stationair: h = ${fmt(h / 1e3, 3)} km` };
}
function gSMassa() {
  const k = kies(['io', 'phobos', 'titan', 'maan', 'aarde']), mb = HL[k], cb = HL[mb.baan.om], M = 4 * Math.PI ** 2 * mb.baan.r ** 3 / (G * mb.baan.T ** 2);
  const Td = mb.baan.T / DAG;
  return { tag: 'berekenen', ask: `${mb.N} draait om ${cb.n} in ${Td > 2 ? fmt(Td, 4) + ' dagen' : fmt(mb.baan.T / 3600, 3) + ' uur'}, op een gemiddelde afstand van ${F(mb.baan.r, 'm', 4)}.`,
    big: `Bereken de massa van ${cb.n}.`, ctx: 'Neem aan dat de baan een cirkel is.',
    steps: [
      { t: 'choice', titel: 'Welke formule gebruik je?', hint: 'Derde wet van Kepler: r³/T² = G·M/(4π²). M is de massa van het lichaam in het midden.', ...opties('M = 4π²·r³ / (G·T²)', ['M = G·T² / (4π²·r³)', 'M = 4π²·r² / (G·T)', 'Dat kan niet: je hebt de massa van de maan nodig'], { 'Dat kan niet: je hebt de massa van de maan nodig': 'De massa van de draaiende maan valt weg: hij staat links én rechts in F<sub>g</sub> = F<sub>mpz</sub>.' }), uitw: 'M = 4π²r³/(GT²)' },
      { t: 'num', kern: true, titel: `Bereken de massa van ${cb.n}`, hint: 'T in seconden, r in meter.', label: 'M =', eenheid: 'kg', ans: M,
        diag: [[4 * Math.PI ** 2 * mb.baan.r ** 3 / (G * Td ** 2), 'Je hebt T in dagen ingevuld. Reken om naar seconden.'], [4 * Math.PI ** 2 * mb.baan.r ** 3 / (G * (mb.baan.T / 3600) ** 2), 'Je hebt T in uren ingevuld.']],
        uitw: `M = 4π² · (${fmt(mb.baan.r, 4)})³ / (${F(G, '', 4)} · (${fmt(mb.baan.T, 4)})²) = ${F(M, 'kg')} (tabel: ${F(cb.M, 'kg')})` }],
    scene: { type: 'baan', body: mb.baan.om, r: mb.baan.r, stil: true, label: mb.N, satKl: mb.kl, satHL: k }, naScene: { type: 'baan', body: mb.baan.om, r: mb.baan.r, label: mb.N, satKl: mb.kl, satHL: k }, res: `${cb.N}: M = ${F(M, 'kg')}` };
}
function gSAfleiding() {
  return { tag: 'afleiden', ask: 'Leid de derde wet van Kepler af voor een cirkelbaan.', big: 'r³ / T² = G·M / (4π²)',
    steps: [
      { t: 'choice', titel: 'Waar begin je?', hint: 'Welke kracht levert de middelpuntzoekende kracht?', ...opties('F<sub>g</sub> = F<sub>mpz</sub>', ['F<sub>g</sub> = m·g', 'E<sub>k</sub> + E<sub>g</sub> = 0']), uitw: 'G·m·M/r² = m·v²/r' },
      { t: 'choice', titel: 'Vereenvoudig G·m·M/r² = m·v²/r', hint: 'Deel door m en vermenigvuldig met r.', ...opties('v² = G·M/r', ['v² = G·M·r', 'v = G·M/r', 'v² = G·m·M/r']), uitw: 'v² = GM/r' },
      { t: 'choice', kern: true, titel: 'Vul v = 2πr/T in en herschrijf', hint: '(2πr/T)² = 4π²r²/T²', ...opties('4π²r²/T² = GM/r → r³/T² = GM/(4π²)', ['4π²r²/T² = GM/r → r²/T² = GM/(4π²)', '2πr/T = GM/r → r²/T = GM/(2π)']), uitw: 'r³/T² = GM/4π²: voor alle manen van één planeet dezelfde waarde.' }],
    scene: { type: 'baan', body: 'aarde', h: 4e6, stil: true, label: 'satelliet' }, naScene: { type: 'baan', body: 'aarde', h: 4e6, label: 'satelliet' }, res: 'afleiding Kepler 3' };
}
function gSGewichtloos() {
  const h = 410e3, g = gm(HL.aarde) / (HL.aarde.R + h) ** 2, pct = g / 9.82 * 100;
  return { tag: 'uitleggen', ask: 'Astronauten in het ISS (410 km hoogte) zweven. Ze zijn gewichtloos.', big: 'Werkt er een gravitatiekracht op een astronaut in het ISS?',
    steps: [
      { t: 'choice', kern: true, titel: 'Kies je antwoord', hint: 'Gewicht is de kracht op je ondersteuning. Wat doet het ISS zelf?',
        ...opties('Ja, bijna even groot als op aarde. Astronaut en ISS vallen samen om de aarde: vrije val.', ['Nee, in de ruimte is geen zwaartekracht.', 'Nee, de middelpuntvliedende kracht heft hem op.', 'Ja, maar hij is bijna nul zo ver weg.'],
          { 'Nee, in de ruimte is geen zwaartekracht.': 'Zonder gravitatiekracht zou het ISS rechtdoor de ruimte in vliegen.', 'Nee, de middelpuntvliedende kracht heft hem op.': 'Die kracht bestaat niet. De gravitatiekracht <b>is</b> de middelpuntzoekende kracht.', 'Ja, maar hij is bijna nul zo ver weg.': '410 km is klein vergeleken met de straal van de aarde (6371 km).' }),
        uitw: 'Gewichtloos betekent: geen kracht op je ondersteuning, omdat alles even snel valt.' },
      { t: 'num', titel: 'Hoeveel procent van g op aarde is g op 410 km?', hint: 'g = G·M/(R+h)². Deel door 9,82 en maal 100.', label: 'percentage =', eenheid: '%', ans: pct, tol: 0.01, uitw: `g = ${fmt(g, 3)} m/s² → ${fmt(pct, 3)} %` }],
    scene: { type: 'baan', body: 'aarde', h, stil: true, label: 'ISS' }, naScene: { type: 'baan', body: 'aarde', h, label: 'ISS' }, res: `ISS: ${fmt(pct, 3)} % van g` };
}

/* ===== 7. Ellipsbanen en modellen ===== */
function gKSnel() {
  const o = opties('In P, het punt het dichtst bij de zon', ['In A, het punt het verst van de zon', 'Overal even snel', 'In de punten B en C, halverwege'],
    { 'In A, het punt het verst van de zon': 'Ver weg is E<sub>g</sub> het grootst (minst negatief). Dan is E<sub>k</sub> juist klein.', 'Overal even snel': 'Dat geldt alleen voor een cirkelbaan.' });
  return { tag: 'uitleggen', ask: 'Een komeet draait in een ellipsbaan om de zon. P is het punt het dichtst bij de zon, A het verst weg.', big: 'Waar is de baansnelheid het grootst?',
    steps: [
      { t: 'choice', kern: true, titel: 'Kies het punt', hint: 'De totale energie E<sub>k</sub> + E<sub>g</sub> is overal in de baan gelijk.', ...o, uitw: 'Bij P is de komeet het snelst (perkenwet, tweede wet van Kepler).' },
      { t: 'choice', titel: 'Waarom?', hint: 'Kijk naar de energie.', ...opties('Dicht bij de zon is E<sub>g</sub> het laagst, dus E<sub>k</sub> het grootst', ['Dicht bij de zon duwt de zon de komeet harder vooruit', 'De baan is daar korter'], { 'Dicht bij de zon duwt de zon de komeet harder vooruit': 'De gravitatiekracht wijst naar de zon, niet vooruit. Op weg naar P versnelt hij wel, omdat F<sub>g</sub> dan een stukje mee wijst.' }), uitw: 'E<sub>tot</sub> constant: E<sub>g</sub> omlaag → E<sub>k</sub> omhoog.' }],
    scene: { type: 'ellips', stil: true }, naScene: { type: 'ellips', perken: true }, res: 'snelst in het perihelium' };
}
function gKVisviva() {
  const rp = tussen(1.0, 2.5, 0.05) * 1e11, ra = tussen(5, 8, 0.1) * 1e11, a = (rp + ra) / 2, r1 = tussen(Math.ceil(rp / 1e10) + 5, Math.floor(ra / 1e10), 1) * 1e10;
  const v1 = visviva(HL.zon, r1, a), vp = visviva(HL.zon, rp, a);
  return { tag: 'energiebehoud', ask: `Een komeet staat op ${F(r1, 'm')} van de zon en heeft daar een snelheid van ${F(v1, 'm/s')}. Het perihelium ligt op ${F(rp, 'm')}.`,
    big: 'Bereken de snelheid in het perihelium.', ctx: `M<sub>zon</sub> = ${F(HL.zon.M, 'kg', 4)}. Houd alleen rekening met de zon.`,
    steps: [
      { t: 'choice', titel: 'Welke vergelijking?', hint: 'Er werkt alleen gravitatie: de totale energie blijft gelijk.', ...opties('½mv₁² − GmM/r₁ = ½mv₂² − GmM/r₂', ['v₁·r₁ = v₂·r₂ (altijd)', 'GmM/r₁² = mv₂²/r₂'], { 'v₁·r₁ = v₂·r₂ (altijd)': 'Dat geldt alleen als de snelheid loodrecht op de straal staat (in P en A). In punt 1 weet je dat niet.', 'GmM/r₁² = mv₂²/r₂': 'De baan is geen cirkel.' }), uitw: 'De massa m valt weg.' },
      { t: 'num', kern: true, titel: 'Bereken v in het perihelium', label: 'v<sub>P</sub> =', eenheid: 'm/s', ans: vp, hint: 'v₂ = √(v₁² + 2GM·(1/r₂ − 1/r₁))',
        diag: [[v1 * r1 / rp, 'Je hebt v·r = constant gebruikt. Dat mag hier niet; gebruik energiebehoud.']], uitw: `v<sub>P</sub> = √((${fmt(v1, 3)})² + 2·${F(gm(HL.zon), '', 4)}·(1/${fmt(rp, 3)} − 1/${fmt(r1, 3)})) = ${F(vp, 'm/s')}` }],
    scene: { type: 'ellips', rp, ra, stil: true }, naScene: { type: 'ellips', rp, ra }, res: `v_P = ${F(vp, 'm/s')}` };
}
function gKKepler3() {
  if (rnd() < 0.5) {
    const T2 = tussen(3, 10, 0.01), r2 = tussen(0.03, 0.09, 0.0001), T3 = T2 * tussen(1.5, 3.5, 0.1), r3 = r2 * (T3 / T2) ** (2 / 3);
    return { tag: 'berekenen', ask: `Om een ster draaien twee exoplaneten. Planeet b: T = ${fmt(T2, 3)} dagen, r = ${fmt(r2, 3)} AE. Planeet c: T = ${fmt(T3, 3)} dagen.`,
      big: 'Bereken de baanstraal van planeet c in AE.', bron: 'Naar het systeem Kepler-18',
      steps: [
        { t: 'choice', titel: 'Wat is hetzelfde voor beide planeten?', hint: 'Ze draaien om dezelfde ster.', ...opties('r³/T²', ['r/T', 'r²/T³', 'r·T²']), uitw: 'r³/T² = GM/4π² hangt alleen af van de ster.' },
        { t: 'num', kern: true, titel: 'Bereken r<sub>c</sub>', hint: 'r<sub>c</sub> = r<sub>b</sub> · (T<sub>c</sub>/T<sub>b</sub>)^(2/3). Je hoeft niet om te rekenen naar m en s.', label: 'r<sub>c</sub> =', eenheid: 'AE', ans: r3,
          diag: [[r2 * T3 / T2, 'r is niet evenredig met T. Gebruik r³/T².'], [r2 * (T3 / T2) ** 1.5, 'Je hebt de macht omgedraaid: r ∝ T^(2/3).']], uitw: `r<sub>c</sub> = ${fmt(r2, 3)} · (${fmt(T3, 3)}/${fmt(T2, 3)})^(2/3) = ${fmt(r3, 3)} AE` }],
      scene: { type: 'leeg', msg: 'Twee planeten om één ster' }, naScene: { type: 'baan', body: 'zon', r: r3 * AE, label: 'planeet c' }, res: `r_c = ${fmt(r3, 3)} AE` };
  }
  const Tj = tussen(5, 12, 0.1), rp = tussen(1.5, 2.5, 0.05) * 1e11, T = Tj * JAAR, a = Math.cbrt(gm(HL.zon) * T * T / (4 * Math.PI ** 2)), ra = 2 * a - rp;
  return { tag: 'berekenen', ask: `Een komeet heeft een omlooptijd van ${fmt(Tj, 3)} jaar. Het perihelium ligt op ${F(rp, 'm')} van de zon.`, big: 'Bereken het aphelium: de grootste afstand tot de zon.',
    ctx: `M<sub>zon</sub> = ${F(HL.zon.M, 'kg', 4)}. Bij een ellips vul je in r³/T² = GM/4π² de halve lange as a in.`,
    steps: [
      { t: 'num', titel: 'Bereken de halve lange as a', hint: 'a = ∛(G·M·T²/4π²), T in seconden.', label: 'a =', eenheid: 'm', ans: a, diag: [[Math.cbrt(gm(HL.zon) * Tj * Tj / (4 * Math.PI ** 2)), 'Je hebt T in jaren ingevuld.']], uitw: `a = ${F(a, 'm')}` },
      { t: 'num', kern: true, titel: 'Bereken het aphelium', hint: 'De lange as is 2a = r<sub>P</sub> + r<sub>A</sub>.', label: 'r<sub>A</sub> =', eenheid: 'm', ans: ra, diag: [[a, 'Dat is de halve lange as. r<sub>A</sub> = 2a − r<sub>P</sub>.'], [a - rp, 'r<sub>A</sub> = 2a − r<sub>P</sub>, niet a − r<sub>P</sub>.']], uitw: `r<sub>A</sub> = 2 · ${fmt(a, 3)} − ${fmt(rp, 3)} = ${F(ra, 'm')}` }],
    scene: { type: 'ellips', rp, ra, stil: true }, naScene: { type: 'ellips', rp, ra }, res: `r_A = ${F(ra, 'm')}` };
}
function gKGebonden() {
  const k = kies(['aarde', 'maan', 'mars']), b = HL[k], h = tussen(200, 3000, 100) * 1e3, r = b.R + h, ve = vOntsnap(b, r), v = ve * kies([0.8, 0.9, 0.95, 1.05, 1.1, 1.2]), m = 1000;
  const E = 0.5 * m * v * v + eGrav(m, b.M, r), weg = E >= 0;
  return { tag: 'redeneren', ask: `Een sonde van ${m} kg heeft op ${km(h)} boven ${b.n} een snelheid van ${F(v, 'm/s')}.`, big: 'Ontsnapt de sonde, of blijft hij in een gesloten baan?',
    ctx: `M = ${F(b.M, 'kg', 4)} · R = ${F(b.R, 'm', 4)}`,
    steps: [
      { t: 'num', titel: 'Bereken de totale energie', hint: 'E<sub>tot</sub> = ½mv² − GmM/r', label: 'E<sub>tot</sub> =', eenheid: 'J', ans: E, tol: 0.06,
        diag: [[0.5 * m * v * v - eGrav(m, b.M, r), 'E<sub>g</sub> is negatief: trek GmM/r af.']], uitw: `E<sub>tot</sub> = ${F(0.5 * m * v * v, 'J')} − ${F(-eGrav(m, b.M, r), 'J')} = ${F(E, 'J')}` },
      { t: 'choice', kern: true, titel: 'Wat volgt hieruit?', hint: 'E<sub>tot</sub> < 0: gebonden. E<sub>tot</sub> ≥ 0: ontsnapt.', ...opties(weg ? 'De sonde ontsnapt: E<sub>tot</sub> ≥ 0' : 'Gesloten baan: E<sub>tot</sub> < 0', [weg ? 'Gesloten baan: E<sub>tot</sub> < 0' : 'De sonde ontsnapt: E<sub>tot</sub> ≥ 0', 'Dat hangt af van de massa van de sonde']), uitw: `v<sub>ontsnap</sub> op die hoogte = ${F(ve, 'm/s')}` }],
    scene: { type: 'baan', body: k, h, stil: true, label: 'sonde', view: 'energie' }, naScene: { type: 'baan', body: k, h, v, hoek: 20, label: 'sonde', view: 'energie' }, res: weg ? 'ontsnapt' : 'gebonden' };
}
/* Modelregels: coach en excel. Excel: kolommen A t, B x, C y, D vx, E vy, F r, G Fg, H a, I ax, J ay; constanten L2 G, L3 M, L4 m, L5 dt. */
/* ===== Havo: satellieten met alleen F_g = F_mpz en v = 2πr/T (syllabus havo E1) =====
   De derde wet van Kepler, gravitatie-energie en ontsnappen horen bij vwo en komen hier niet voor. */
const WELKE_BAAN = { t: 'choice', titel: 'Welke kracht levert F<sub>mpz</sub>?', hint: 'Er werkt maar één kracht op de satelliet.' };
const baanKracht = () => ({ ...WELKE_BAAN, ...opties('De gravitatiekracht', ['De motorkracht van de satelliet', 'Er is geen kracht: in de ruimte zweeft alles', 'De middelpuntvliedende kracht'],
  { 'Er is geen kracht: in de ruimte zweeft alles': 'Zonder kracht zou de satelliet rechtdoor vliegen.', 'De motorkracht van de satelliet': 'Een satelliet in zijn baan heeft geen motor nodig.', 'De middelpuntvliedende kracht': 'Die kracht bestaat niet.' }), uitw: 'F<sub>mpz</sub> = F<sub>g</sub>' });
function hSV() {
  const k = kies(['aarde', 'aarde', 'mars', 'maan']), b = HL[k], h = (k === 'aarde' ? tussen(300, 2000, 50) : tussen(100, 1000, 50)) * 1e3, r = b.R + h, v = vCirkel(b, r);
  return { tag: 'afleiden + berekenen', ask: `Een satelliet draait in een cirkelbaan op ${km(h)} boven ${b.n} (M = ${F(b.M, 'kg')}, R = ${F(b.R, 'm')}).`, big: 'Hoe groot is de baansnelheid?', ctx: `G = ${F(G, 'N m² kg⁻²', 4)}`,
    steps: [baanKracht(),
      { t: 'choice', titel: 'Wat volgt uit F<sub>g</sub> = F<sub>mpz</sub>?', hint: 'G·m·M/r² = m·v²/r. Deel door m en vermenigvuldig met r.', ...opties('v = √(G·M/r)', ['v = G·M/r²', 'v = √(G·M·r)', 'v = √(G·m·M/r)'], { 'v = √(G·m·M/r)': 'De massa m van de satelliet staat aan beide kanten. Die valt weg.', 'v = G·M/r²': 'Dat is de valversnelling op die afstand.' }), uitw: 'GmM/r² = mv²/r → v² = GM/r' },
      { t: 'num', kern: true, titel: 'Bereken v', label: 'v =', eenheid: 'm/s', ans: v, hint: 'Gebruik r = R + h.',
        diag: [[vCirkel(b, h), 'Je hebt h gebruikt in plaats van r = R + h.'], [vCirkel(b, b.R), 'Je hebt R gebruikt. Tel de hoogte h erbij op.'], [gm(b) / r, 'De wortel ontbreekt.']], uitw: `v = √(${F(gm(b), '', 4)} / ${fmt(r, 4)}) = ${F(v, 'm/s')}` }],
    scene: { type: 'baan', body: k, h, stil: true, label: 'satelliet' }, naScene: { type: 'baan', body: k, h, label: 'satelliet' }, res: `${km(h)} boven ${b.N}: v = ${F(v, 'm/s')}` };
}
function hST() {
  const c = kies([{ b: 'aarde', h: 410e3, n: 'Het ISS' }, { b: 'aarde', h: tussen(500, 1500, 50) * 1e3, n: 'Een aardobservatiesatelliet' }, { b: 'mars', h: tussen(250, 400, 10) * 1e3, n: 'Een satelliet' }, { b: 'maan', h: 100e3, n: 'Een maanverkenner' }]);
  const b = HL[c.b], r = b.R + c.h, v = vCirkel(b, r), T = omloop(b, r), vt = Number(v.toPrecision(3));
  return { tag: 'berekenen', ask: `${c.n} draait in een cirkelbaan op ${km(c.h)} boven ${b.n}. De baansnelheid is ${F(vt, 'm/s')}.`, big: 'Bereken de omlooptijd in minuten.', ctx: `R = ${F(b.R, 'm', 4)}`,
    steps: [
      { t: 'num', titel: 'Hoe groot is de baanstraal r?', hint: 'De baanstraal meet je vanaf het middelpunt: r = R + h.', label: 'r =', eenheid: 'm', ans: r, tol: 0.01, diag: [[c.h, 'Dat is de hoogte. Tel R erbij op.']], uitw: `r = ${F(b.R, 'm', 4)} + ${F(c.h, 'm')} = ${F(r, 'm', 4)}` },
      { t: 'num', titel: 'Bereken de omlooptijd in seconden', hint: 'v = 2π·r/T → T = 2π·r/v', label: 'T =', eenheid: 's', ans: T,
        diag: [[r / v, 'Je bent 2π vergeten: één rondje is de omtrek 2πr.'], [2 * Math.PI * c.h / v, 'Je hebt h gebruikt in plaats van r = R + h.'], [2 * Math.PI * b.R / v, 'Je hebt R gebruikt. Tel de hoogte h erbij op.'], [v / (2 * Math.PI * r), 'Je hebt de breuk omgedraaid: T = 2πr/v.']], uitw: `T = 2π · ${fmt(r, 4)} / ${fmt(vt, 3)} = ${F(T, 's')}` },
      { t: 'num', kern: true, titel: 'Reken om naar minuten', hint: 'Deel door 60.', label: 'T =', eenheid: 'min', ans: T / 60, diag: [[T, 'Dat is de tijd in seconden.']], uitw: `T = ${fmt(T / 60, 3)} minuten` }],
    scene: { type: 'baan', body: c.b, h: c.h, stil: true, label: 'satelliet' }, naScene: { type: 'baan', body: c.b, h: c.h, label: 'satelliet' }, res: `${c.n}: T = ${fmt(T / 60, 3)} min` };
}
function hSGeo() {
  const b = HL.aarde, T = 24 * 3600, h = 3.58e7, r = b.R + h, m = tussen(1000, 5000, 200), v = 2 * Math.PI * r / T, Fm = m * v * v / r, Fg = fGrav(m, b.M, r);
  return { tag: 'aantonen', ask: `Een geostationaire satelliet van ${m} kg hangt steeds boven hetzelfde punt van de evenaar, op ${F(h, 'm')} hoogte.`, big: 'Laat met een berekening zien dat F<sub>g</sub> daar gelijk is aan F<sub>mpz</sub>.',
    ctx: `M<sub>aarde</sub> = ${F(b.M, 'kg', 4)} · R<sub>aarde</sub> = ${F(b.R, 'm', 4)} · G = ${F(G, 'N m² kg⁻²', 4)}`,
    steps: [
      { t: 'num', titel: 'Bereken de baansnelheid', hint: `De omlooptijd is 24 uur = 86 400 s. r = R + h = ${F(r, 'm', 4)}. v = 2π·r/T`, label: 'v =', eenheid: 'm/s', ans: v,
        diag: [[2 * Math.PI * h / T, 'Je hebt h gebruikt in plaats van r = R + h.'], [2 * Math.PI * r / 24, 'Je hebt T in uren ingevuld.'], [r / T, 'Je bent 2π vergeten.']], uitw: `v = 2π · ${fmt(r, 4)} / 86 400 = ${F(v, 'm/s')}` },
      { t: 'num', titel: 'Bereken de middelpuntzoekende kracht die nodig is', hint: 'F<sub>mpz</sub> = m·v²/r', label: 'F<sub>mpz</sub> =', eenheid: 'N', ans: Fm, diag: [[m * v / r, 'Je bent het kwadraat van v vergeten.'], [m * v * v / h, 'Je hebt h gebruikt in plaats van r.']], uitw: `F<sub>mpz</sub> = ${m} · (${fmt(v, 3)})² / ${fmt(r, 4)} = ${F(Fm, 'N')}` },
      { t: 'num', kern: true, titel: 'Bereken de gravitatiekracht op de satelliet', hint: 'F<sub>g</sub> = G·m·M/r²', label: 'F<sub>g</sub> =', eenheid: 'N', ans: Fg, diag: [[fGrav(m, b.M, h), 'Je hebt h gebruikt in plaats van r = R + h.'], [Fg * r, 'Je bent het kwadraat van r vergeten.']], uitw: `F<sub>g</sub> = ${F(Fg, 'N')}. Dat is even groot als F<sub>mpz</sub>: de satelliet blijft in zijn baan.` }],
    scene: { type: 'baan', body: 'aarde', h, stil: true, label: 'satelliet' }, naScene: { type: 'baan', body: 'aarde', h, label: 'geostationair', draai: true }, res: `geostationair: F_g = F_mpz = ${F(Fg, 'N')}` };
}
function hSMassa() {
  const k = kies(['io', 'phobos', 'titan', 'maan', 'aarde']), mb = HL[k], cb = HL[mb.baan.om], r = mb.baan.r, T = mb.baan.T, Td = T / DAG, v = 2 * Math.PI * r / T, M = v * v * r / G;
  return { tag: 'berekenen', ask: `${mb.N} draait om ${cb.n} in ${Td > 2 ? fmt(Td, 4) + ' dagen' : fmt(T / 3600, 3) + ' uur'}, op een gemiddelde afstand van ${F(r, 'm', 4)}.`, big: `Bereken de massa van ${cb.n}.`, ctx: `Neem aan dat de baan een cirkel is. G = ${F(G, 'N m² kg⁻²', 4)}`,
    steps: [
      { t: 'num', titel: `Bereken de baansnelheid van ${mb.n}`, hint: 'v = 2π·r/T, met T in seconden.', label: 'v =', eenheid: 'm/s', ans: v, diag: [[2 * Math.PI * r / Td, 'Je hebt T in dagen ingevuld.'], [2 * Math.PI * r / (T / 3600), 'Je hebt T in uren ingevuld.'], [r / T, 'Je bent 2π vergeten.']], uitw: `v = 2π · ${fmt(r, 4)} / ${fmt(T, 4)} = ${F(v, 'm/s')}` },
      { t: 'choice', titel: 'Hoe vind je M?', hint: 'G·m·M/r² = m·v²/r. Deel door m en maak M vrij.', ...opties('M = v²·r/G', ['M = v·r/G', 'M = G·r/v²', 'Dat kan niet: je hebt de massa van de maan nodig'], { 'M = v·r/G': 'Het kwadraat van v ontbreekt.', 'Dat kan niet: je hebt de massa van de maan nodig': 'De massa m van het voorwerp dat ronddraait, staat aan beide kanten. Die valt weg.' }), uitw: 'GM/r = v² → M = v²·r/G' },
      { t: 'num', kern: true, titel: `Bereken de massa van ${cb.n}`, hint: 'M = v²·r/G', label: 'M =', eenheid: 'kg', ans: M, diag: [[v * r / G, 'Je bent het kwadraat van v vergeten.'], [v * v * r, 'Je bent G vergeten.']], uitw: `M = (${fmt(v, 3)})² · ${fmt(r, 4)} / ${F(G, '', 4)} = ${F(M, 'kg')} (tabel: ${F(cb.M, 'kg')})` }],
    scene: { type: 'baan', body: mb.baan.om, r, stil: true, label: mb.N, satKl: mb.kl, satHL: k }, naScene: { type: 'baan', body: mb.baan.om, r, label: mb.N, satKl: mb.kl, satHL: k }, res: `${cb.N}: M = ${F(M, 'kg')}` };
}
function hSHoger() {
  const lager = rnd() < 0.5, goed = lager ? 'Hij gaat sneller en doet korter over een rondje' : 'Hij gaat langzamer en doet langer over een rondje';
  return { tag: 'redeneren', ask: `Een satelliet krijgt een nieuwe cirkelbaan, ${lager ? 'dichter bij' : 'verder van'} de aarde.`, big: 'Wat verandert er aan de baansnelheid en de omlooptijd?',
    steps: [{ t: 'choice', kern: true, titel: 'Kies je antwoord', hint: 'v = √(G·M/r) en T = 2π·r/v.', ...opties(goed, ['Hij gaat sneller en doet korter over een rondje', 'Hij gaat langzamer en doet langer over een rondje', 'Hij gaat even snel, maar het rondje is ' + (lager ? 'korter' : 'langer'), lager ? 'Hij gaat langzamer en doet korter over een rondje' : 'Hij gaat sneller en doet langer over een rondje'].filter(x => x !== goed),
      { ['Hij gaat even snel, maar het rondje is ' + (lager ? 'korter' : 'langer')]: 'De snelheid hangt ook van r af: de gravitatiekracht is daar anders.' }),
      uitw: lager ? 'Dichterbij is F<sub>g</sub> groter. De satelliet moet sneller gaan, en het rondje is ook nog korter.' : 'Verder weg is F<sub>g</sub> kleiner. De satelliet gaat langzamer, en het rondje is ook nog langer.' }],
    scene: { type: 'baan', body: 'aarde', h: 2000e3, stil: true, label: 'satelliet' }, naScene: { type: 'baan', body: 'aarde', h: lager ? 800e3 : 6000e3, label: 'satelliet' }, res: lager ? 'lagere baan: sneller, kortere T' : 'hogere baan: langzamer, langere T' };
}
function hCWelke() { let q; do q = gCWelke(); while (/elektron/.test(q.ask)); return q; }

export const MODEL = {
  coach: [
    ['r', 'r := sqrt(x^2 + y^2)'], ['Fg', 'Fg := G*M*m/r^2'], ['a', 'a := Fg/m'], ['ax', 'ax := -(x/r)*a'], ['ay', 'ay := -(y/r)*a'],
    ['vx', 'vx := vx + ax*dt'], ['vy', 'vy := vy + ay*dt'], ['x', 'x := x + vx*dt'], ['y', 'y := y + vy*dt'], ['t', 't := t + dt']],
  excel: [
    ['r', 'F2: =WORTEL(B2^2+C2^2)'], ['Fg', 'G2: =$L$2*$L$3*$L$4/F2^2'], ['a', 'H2: =G2/$L$4'], ['ax', 'I2: =-(B2/F2)*H2'], ['ay', 'J2: =-(C2/F2)*H2'],
    ['vx', 'D3: =D2+I2*$L$5'], ['vy', 'E3: =E2+J2*$L$5'], ['x', 'B3: =B2+D3*$L$5'], ['y', 'C3: =C2+E3*$L$5'], ['t', 'A3: =A2+$L$5']]
};
const MODEL_FOUT = {
  r: { coach: ['r := x + y', 'r := sqrt(x + y)', 'r := x^2 + y^2'], excel: ['F2: =B2+C2', 'F2: =WORTEL(B2+C2)', 'F2: =B2^2+C2^2'], m: 'r is de afstand tot het middelpunt: stelling van Pythagoras, r = √(x² + y²).' },
  a: { coach: ['a := Fg*m', 'a := m/Fg', 'a := Fg'], excel: ['H2: =G2*$L$4', 'H2: =$L$4/G2', 'H2: =G2'], m: 'Tweede wet van Newton: a = F/m.' },
  ax: { coach: ['ax := (x/r)*a', 'ax := -x*a', 'ax := -(r/x)*a'], excel: ['I2: =(B2/F2)*H2', 'I2: =-B2*H2', 'I2: =-(F2/B2)*H2'], m: 'De versnelling wijst naar het middelpunt (min-teken). Het deel in de x-richting is x/r van de totale versnelling.' },
  vx: { coach: ['vx := ax*dt', 'vx := vx + ax', 'vx := vx + a*dt'], excel: ['D3: =I2*$L$5', 'D3: =D2+I2', 'D3: =D2+H2*$L$5'], m: 'De nieuwe snelheid is de oude snelheid plus de verandering: v + a·dt, in de x-richting met a<sub>x</sub>.' },
  x: { coach: ['x := vx*dt', 'x := x + vx', 'x := x + ax*dt'], excel: ['B3: =D3*$L$5', 'B3: =B2+D3', 'B3: =B2+I2*$L$5'], m: 'De nieuwe plaats is de oude plaats plus v·dt.' }
};
function gKModel(taal = 'coach') {
  const welk = kies(['r', 'a', 'ax', 'vx', 'x', 'dt']);
  const regels = MODEL[taal];
  if (welk === 'dt') {
    const T = tussen(5000, 20000, 1000);
    return { tag: 'computermodel', taal: true, ask: `Een computermodel rekent de baan van een satelliet uit. De omlooptijd is ongeveer ${F(T, 's')}.`, big: 'Welke tijdstap dt is geschikt?',
      code: { regels, leeg: null },
      steps: [{ t: 'choice', kern: true, titel: 'Kies dt', hint: 'Je wilt veel rekenstappen per omloop (honderden tot duizenden), maar niet zoveel dat het model eindeloos rekent.',
        ...opties(`dt = ${fmt(T / 1000, 2)} s`, [`dt = ${fmt(T / 4, 2)} s`, `dt = ${fmt(T, 2)} s`, 'dt = 1 · 10⁻⁶ s'], { [`dt = ${fmt(T / 4, 2)} s`]: 'Dan heb je maar 4 punten per omloop: de baan klopt dan niet.', [`dt = ${fmt(T, 2)} s`]: 'Dan rekent het model één stap per omloop.', 'dt = 1 · 10⁻⁶ s': 'Dat is veel te klein: miljarden stappen voor één omloop.' }),
        uitw: 'Ongeveer 1000 stappen per omloop is een goed begin. Controleer met een kleinere dt of de uitkomst gelijk blijft.' }],
      scene: { type: 'baan', body: 'aarde', h: 1.0e6, label: 'satelliet', stappen: 6 }, naScene: { type: 'baan', body: 'aarde', h: 1.0e6, label: 'satelliet' }, res: 'tijdstap kiezen' };
  }
  const i = regels.findIndex(r => r[0] === welk), goed = regels[i][1], f = MODEL_FOUT[welk];
  const o = opties(goed, f[taal], Object.fromEntries(f[taal].map(x => [x, f.m])));
  return { tag: 'computermodel', taal: true, ask: `Dit model rekent de baan van een satelliet om de aarde uit (aarde in de oorsprong). Eén regel ontbreekt.`,
    big: `Wat hoort er op de plek van (?)`, code: { regels, leeg: i },
    steps: [{ t: 'model', kern: true, titel: 'Kies de ontbrekende regel', hint: f.m, ...o, uitw: goed }],
    scene: { type: 'baan', body: 'aarde', h: 1.0e6, stil: true, label: 'satelliet' }, naScene: { type: 'baan', body: 'aarde', h: 1.0e6, v: 8200, label: 'satelliet' }, res: `modelregel ${welk}` };
}

/* ===== 8. Examentraining (contexten in eigen woorden, met bron) ===== */
function exRuimtelift() {
  const b = HL.aarde, T = 24 * 3600, r = Math.cbrt(gm(b) * T * T / (4 * Math.PI ** 2)), h = r - b.R;
  return { tag: 'examencontext', bron: 'Naar examen vwo 2016-I, opgave Ruimtelift', ask: 'Een ruimtelift is een kabel van de evenaar tot ver in de ruimte. Een lift klimt langs de kabel. Op de geostationaire hoogte zweeft een lift zonder dat de kabel trekt.',
    big: 'Bereken de geostationaire hoogte in km.', ctx: `T = 24 h · M<sub>aarde</sub> = ${F(b.M, 'kg', 4)} · R<sub>aarde</sub> = ${F(b.R, 'm', 4)}`,
    steps: [
      { t: 'num', titel: 'Bereken de baanstraal', hint: 'r³/T² = GM/4π²', label: 'r =', eenheid: 'm', ans: r, uitw: `r = ${F(r, 'm')}` },
      { t: 'num', kern: true, titel: 'Bereken de hoogte in km', hint: 'h = r − R', label: 'h =', eenheid: 'km', ans: h / 1e3, diag: [[r / 1e3, 'Trek de straal van de aarde eraf.']], uitw: `h = ${fmt(h / 1e3, 3)} km` },
      { t: 'choice', titel: 'Een lift hangt stil aan de kabel, hóger dan de geostationaire baan. Hij draait mee met de aarde. Wat doet de kabel?', hint: 'Hoger: T is nog steeds 24 h, maar r is groter. Is F<sub>g</sub> dan genoeg voor F<sub>mpz</sub>?',
        ...opties('De kabel trekt de lift naar de aarde toe: F<sub>g</sub> is te klein voor F<sub>mpz</sub>', ['De kabel duwt de lift omhoog: F<sub>g</sub> is te groot', 'De kabel doet niets: boven de geostationaire baan is er geen gravitatie']),
        uitw: 'Bij gelijke T en grotere r is F<sub>mpz</sub> = m·4π²r/T² groter, terwijl F<sub>g</sub> kleiner is. De kabel moet het verschil leveren, naar binnen.' }],
    scene: { type: 'baan', body: 'aarde', h: 3.58e7, stil: true, label: 'lift', kabel: true }, naScene: { type: 'baan', body: 'aarde', h: 3.58e7, label: 'lift', kabel: true, draai: true }, res: `Ruimtelift: h = ${fmt(h / 1e3, 3)} km` };
}
function exPhobos() {
  const b = HL.phobos, g = gm(b) / b.R ** 2, ve = vOntsnap(b, b.R), vc = vCirkel(b, b.R);
  return { tag: 'examencontext', bron: 'Naar examen vwo 2026-II, opgave Sporen op Phobos', ask: `Op Phobos, een maan van Mars, liggen rotsblokken die over het oppervlak zijn gerold. Phobos: M = ${F(b.M, 'kg')}, R = ${F(b.R, 'm')}.`,
    big: 'Wat gebeurt er met een rotsblok dat met grote snelheid weg rolt?',
    steps: [
      { t: 'num', titel: 'Bereken de valversnelling aan het oppervlak', hint: 'g = GM/R²', label: 'g =', eenheid: 'm/s²', ans: g, uitw: `g = ${F(g, 'm/s²')}` },
      { t: 'num', titel: 'Bereken de ontsnappingssnelheid', hint: 'v = √(2GM/R)', label: 'v<sub>ontsnap</sub> =', eenheid: 'm/s', ans: ve, diag: [[vc, 'De 2 ontbreekt.']], uitw: `v = ${fmt(ve, 3)} m/s` },
      { t: 'num', titel: 'Bij welke snelheid raakt een blok het oppervlak net niet meer (cirkelbaan vlak boven het oppervlak)?', hint: 'F<sub>z</sub> = F<sub>mpz</sub>: mg = mv²/R → v = √(gR)', label: 'v =', eenheid: 'm/s', ans: vc, diag: [[ve, 'Dat is de ontsnappingssnelheid.']], uitw: `v = √(${fmt(g, 2)} · ${fmt(b.R, 3)}) = ${fmt(vc, 3)} m/s` },
      { t: 'choice', kern: true, titel: `Een blok rolt met ${fmt((vc + ve) / 2, 2)} m/s horizontaal weg. Wat gebeurt er?`, hint: 'Vergelijk met de twee snelheden die je net hebt berekend.',
        ...opties('Het komt in een ellipsbaan om Phobos', ['Het ontsnapt van Phobos', 'Het blijft over het oppervlak rollen', 'Het komt in een cirkelbaan']), uitw: 'Sneller dan de cirkelsnelheid, langzamer dan de ontsnappingssnelheid: een gesloten ellipsbaan.' }],
    scene: { type: 'baan', body: 'phobos', h: 0, stil: true, label: 'rotsblok' }, naScene: { type: 'baan', body: 'phobos', h: 0, v: (vc + ve) / 2, label: 'rotsblok' }, res: `Phobos: v_ontsnap = ${fmt(ve, 3)} m/s` };
}
function exSlinger() {
  const b = HL.jupiter, vJ = 2 * Math.PI * b.baan.r / b.baan.T, vin = tussen(8, 14, 1) * 1e3, vuit = vin + 2 * vJ, vzon = vOntsnap(HL.zon, b.baan.r);
  return { tag: 'examencontext', bron: 'Naar examen vwo 2016-II (zwaartekrachtslinger)', ask: `Een ruimtesonde vliegt vlak langs Jupiter en buigt er bijna helemaal omheen. Jupiter draait in ${fmt(b.baan.T / JAAR, 4)} jaar om de zon, op ${F(b.baan.r, 'm', 4)}.`,
    big: 'Hoeveel snelheid wint de sonde?',
    steps: [
      { t: 'num', titel: 'Bereken de baansnelheid van Jupiter', hint: 'v = 2πr/T, T in seconden', label: 'v<sub>J</sub> =', eenheid: 'm/s', ans: vJ, uitw: `v<sub>J</sub> = ${F(vJ, 'm/s')}` },
      { t: 'choice', titel: 'Sanne zegt: “Naar Jupiter toe gaat de sonde sneller, dus hij wint snelheid.” Klopt dat als Jupiter stil zou staan?', hint: 'Wat gebeurt er met de gravitatie-energie op de terugweg?',
        ...opties('Nee: op de terugweg verliest hij precies evenveel. Ver weg is de snelheid weer gelijk.', ['Ja: hij houdt de extra snelheid', 'Ja, maar alleen als de sonde licht is']), uitw: 'Ten opzichte van Jupiter is de snelheid vóór en na even groot. Winst ontstaat alleen doordat Jupiter zelf beweegt.' },
      { t: 'num', kern: true, titel: `De sonde nadert Jupiter frontaal met ${F(vin, 'm/s')} (t.o.v. de zon) en keert om. Hoe groot is de snelheid na de passage (t.o.v. de zon)?`, hint: 'T.o.v. Jupiter: vóór v + v<sub>J</sub>, erna even groot terug. Tel v<sub>J</sub> er weer bij: v<sub>na</sub> = v + 2v<sub>J</sub>.', label: 'v<sub>na</sub> =', eenheid: 'm/s', ans: vuit,
        diag: [[vin + vJ, 'Je telt v<sub>J</sub> maar één keer. Kijk vanuit Jupiter: vóór v + v<sub>J</sub>, na ook v + v<sub>J</sub>, dan nog + v<sub>J</sub>.'], [vin, 'Dat geldt alleen als Jupiter stil staat.']], uitw: `v<sub>na</sub> = ${fmt(vin, 3)} + 2 · ${fmt(vJ, 3)} = ${F(vuit, 'm/s')}` },
      { t: 'choice', titel: `De ontsnappingssnelheid uit het zonnestelsel is op die afstand ${F(vzon, 'm/s')}. Ontsnapt de sonde?`, hint: 'Vergelijk.', ...opties(vuit > vzon ? 'Ja' : 'Nee', [vuit > vzon ? 'Nee' : 'Ja']), uitw: `${F(vuit, 'm/s')} ${vuit > vzon ? '>' : '<'} ${F(vzon, 'm/s')}` }],
    scene: { type: 'slinger', frame: 'zon', stil: true }, naScene: { type: 'slinger', frame: 'zon' }, res: `slinger: v_na = ${F(vuit, 'm/s')}` };
}
function exRosetta() {
  const b = HL.komeet, r = 10e3, T = omloop(b, r), ve = vOntsnap(b, b.R), v = 0.38;
  return { tag: 'context', bron: 'Context: de Rosetta-missie naar komeet 67P (ESA, 2014)', ask: `Rosetta draaide in een cirkelbaan op 10 km van het middelpunt van komeet 67P (M = ${F(b.M, 'kg')}, diameter 4 km). Lander Philae stuiterde bij de landing terug met 38 cm/s.`,
    big: 'Bereken de omlooptijd van Rosetta en ga na of Philae kon ontsnappen.',
    steps: [
      { t: 'num', titel: 'Bereken de omlooptijd in uren', hint: 'T = 2π√(r³/GM)', label: 'T =', eenheid: 'h', ans: T / 3600, diag: [[T, 'Dat is in seconden.']], uitw: `T = ${F(T, 's')} = ${fmt(T / 3600, 3)} h` },
      { t: 'num', titel: 'Bereken de ontsnappingssnelheid aan het oppervlak', hint: 'R = 2 km (de helft van de diameter)', label: 'v =', eenheid: 'm/s', ans: ve, diag: [[vOntsnap(b, 4e3), 'Gebruik de straal, niet de diameter.']], uitw: `v = ${fmt(ve, 2)} m/s` },
      { t: 'choice', kern: true, titel: 'Kon Philae met 0,38 m/s ontsnappen?', hint: 'Vergelijk de twee snelheden.', ...opties(v > ve ? 'Ja' : 'Nee, 0,38 m/s is kleiner dan de ontsnappingssnelheid', [v > ve ? 'Nee' : 'Ja, de komeet is zo licht dat alles ontsnapt']), uitw: 'Philae viel na een lange sprong terug op de komeet.' }],
    scene: { type: 'baan', body: 'komeet', r, stil: true, label: 'Rosetta' }, naScene: { type: 'baan', body: 'komeet', r, label: 'Rosetta' }, res: `Rosetta: T = ${fmt(T / 3600, 3)} h` };
}
function exLaplace() {
  const R = 250 * HL.zon.R, rho = 5.51e3, M = rho * 4 / 3 * Math.PI * R ** 3, v = Math.sqrt(2 * G * M / R), c = 2.998e8;
  return { tag: 'context', bron: 'Context: Laplace (1796) over “donkere sterren”', ask: `Laplace bedacht een ster met een straal van 250 keer die van de zon (R<sub>zon</sub> = ${F(HL.zon.R, 'm', 4)}) en de dichtheid van de aarde (${F(rho, 'kg/m³', 3)}).`,
    big: 'Kan licht aan die ster ontsnappen?',
    steps: [
      { t: 'num', titel: 'Bereken de massa van de ster', hint: 'M = ρ · 4/3·π·R³', label: 'M =', eenheid: 'kg', ans: M, uitw: `M = ${F(M, 'kg')}` },
      { t: 'num', titel: 'Bereken de ontsnappingssnelheid', hint: 'v = √(2GM/R)', label: 'v =', eenheid: 'm/s', ans: v, uitw: `v = ${F(v, 'm/s')}` },
      { t: 'choice', kern: true, titel: 'Vergelijk met de lichtsnelheid (3,00 × 10⁸ m/s)', hint: 'Groter of kleiner?', ...opties(v > c ? 'Nee: de ontsnappingssnelheid is groter dan de lichtsnelheid' : 'Ja', [v > c ? 'Ja' : 'Nee']), uitw: `${F(v, 'm/s')} ${v > c ? '>' : '<'} ${F(c, 'm/s')}` }],
    scene: { type: 'leeg', msg: 'Een ster van 250 zonnestralen' }, naScene: { type: 'leeg', msg: `v<sub>ontsnap</sub> = ${F(v, 'm/s')}` }, res: `Laplace: v = ${F(v, 'm/s')}` };
}
function exExoplaneet() {
  const r = 0.0752 * AE, T = 7.64 * DAG, M = 4 * Math.PI ** 2 * r ** 3 / (G * T * T), T3 = 14.9, r3 = 0.0752 * (T3 / 7.64) ** (2 / 3);
  return { tag: 'context', bron: 'Context: exoplaneten rond Kepler-18', ask: 'Rond de ster Kepler-18 draait planeet c in 7,64 dagen op 0,0752 AE (1 AE = 1,496 × 10¹¹ m). Planeet d heeft een omlooptijd van 14,9 dagen.',
    big: 'Bereken de massa van de ster en de baanstraal van planeet d.',
    steps: [
      { t: 'num', titel: 'Bereken de massa van Kepler-18', hint: 'M = 4π²r³/(GT²), in m en s', label: 'M =', eenheid: 'kg', ans: M, diag: [[4 * Math.PI ** 2 * 0.0752 ** 3 / (G * 7.64 ** 2), 'Reken AE om naar m en dagen naar s.']], uitw: `M = ${F(M, 'kg')} (de zon: ${F(HL.zon.M, 'kg', 4)})` },
      { t: 'num', kern: true, titel: 'Bereken de baanstraal van planeet d in AE', hint: 'r<sub>d</sub> = r<sub>c</sub> · (T<sub>d</sub>/T<sub>c</sub>)^(2/3)', label: 'r<sub>d</sub> =', eenheid: 'AE', ans: r3, uitw: `r<sub>d</sub> = ${fmt(r3, 3)} AE` }],
    scene: { type: 'leeg', msg: 'Kepler-18 en zijn planeten' }, naScene: { type: 'baan', body: 'zon', r: r3 * AE, label: 'planeet d' }, res: `Kepler-18: M = ${F(M, 'kg')}` };
}


/* ===== aanvullingen: gewicht, zweefmolen, uitkomst van het model ===== */
function gNGewicht() {
  const m = tussen(45, 90, 5), a = tussen(0.5, 2.5, 0.1), op = rnd() < 0.5, g = 9.81, Fn = m * (op ? g + a : g - a);
  return { tag: 'gewicht', ask: `Je staat (${m} kg) op een weegschaal in een lift. De lift versnelt ${op ? 'omhoog' : 'omlaag'} met ${fmt(a, 2)} m/s².`, big: 'Hoe groot is je gewicht?',
    steps: [
      { t: 'choice', titel: 'Wat is gewicht?', hint: 'Gewicht en zwaartekracht werken op verschillende voorwerpen.', ...opties('De kracht van jou op de vloer (of weegschaal)', ['De kracht van de aarde op jou', 'Je massa in kg', 'De kracht van de vloer op jou'], { 'De kracht van de aarde op jou': 'Dat is de zwaartekracht. Gewicht is de kracht op je <b>ondersteuning</b>.', 'Je massa in kg': 'Gewicht is een kracht, in newton.', 'De kracht van de vloer op jou': 'Dat is de normaalkracht. Gewicht is zijn reactiekracht (derde wet).' }), uitw: 'Gewicht = kracht op de ondersteuning. Volgens de derde wet even groot als de normaalkracht op jou.' },
      { t: 'num', kern: true, titel: 'Bereken de normaalkracht op jou en dus je gewicht', hint: `Tweede wet: F<sub>n</sub> − F<sub>z</sub> = m·a (omhoog positief). ${op ? 'a wijst omhoog.' : 'a wijst omlaag: neem a negatief.'}`, label: 'gewicht =', eenheid: 'N', ans: Fn,
        diag: [[m * g, 'Dat is je gewicht in een stilstaande lift. De lift versnelt.'], [m * (op ? g - a : g + a), 'Let op de richting van de versnelling.']], uitw: `F<sub>n</sub> = m·(g ${op ? '+' : '−'} a) = ${m} · (9,81 ${op ? '+' : '−'} ${fmt(a, 2)}) = ${fmt(Fn, 3)} N` }],
    scene: { type: 'twee', m1: 6, m2: 1, l1: 'vloer', l2: 'jij', half: true, duwt: true }, naScene: { type: 'twee', m1: 6, m2: 1, l1: 'vloer', l2: 'jij', paar: true, duwt: true }, res: `gewicht in lift = ${fmt(Fn, 3)} N` };
}
function gCZweef() {
  const r = tussen(4, 9, 0.5), T = tussen(4, 9, 0.5), g = 9.81, v = 2 * Math.PI * r / T, tan = v * v / (r * g), alfa = Math.atan(tan) * 180 / Math.PI;
  return { tag: 'constructie', ask: `In een zweefmolen hangt een stoeltje aan een ketting. Het draait rond op ${fmt(r, 2)} m van de as, met een omlooptijd van ${fmt(T, 2)} s.`,
    big: 'Onder welke hoek met de verticaal hangt de ketting?',
    steps: [
      { t: 'num', titel: 'Bereken de baansnelheid', hint: 'v = 2πr/T', label: 'v =', eenheid: 'm/s', ans: v, uitw: `v = ${fmt(v, 3)} m/s` },
      { t: 'choice', titel: 'Welke krachten werken er, en wat is hun som?', hint: 'Maak een constructie: de spankracht en de zwaartekracht geven samen een resultante.',
        ...opties('F<sub>s</sub> en F<sub>z</sub>; samen geven ze F<sub>mpz</sub>, horizontaal naar de as', ['F<sub>s</sub>, F<sub>z</sub> en F<sub>mpz</sub>; samen nul', 'Alleen F<sub>s</sub>; die is gelijk aan F<sub>mpz</sub>'], { 'F<sub>s</sub>, F<sub>z</sub> en F<sub>mpz</sub>; samen nul': 'F<sub>mpz</sub> is geen extra kracht. Hij is de resultante.', 'Alleen F<sub>s</sub>; die is gelijk aan F<sub>mpz</sub>': 'De zwaartekracht werkt ook. De ketting hangt schuin.' }),
        uitw: 'In de constructie: tan α = F<sub>mpz</sub>/F<sub>z</sub> = v²/(r·g).' },
      { t: 'num', kern: true, titel: 'Bereken de hoek α met de verticaal', hint: 'tan α = v²/(r·g). De massa valt weg.', label: 'α =', eenheid: '°', ans: alfa, tol: 0.02,
        diag: [[90 - alfa, 'Dat is de hoek met de horizontaal.'], [Math.atan(v / (r * g)) * 180 / Math.PI, 'Je bent het kwadraat van v vergeten.']], uitw: `tan α = ${fmt(v, 3)}² / (${fmt(r, 2)} · 9,81) = ${fmt(tan, 3)} → α = ${fmt(alfa, 3)}°` }],
    scene: { type: 'cirkel', obj: 'stoeltje', kracht: '', stil: true }, naScene: { type: 'cirkel', obj: 'stoeltje', kracht: 'F<sub>mpz</sub>' }, res: `zweefmolen: α = ${fmt(alfa, 3)}°` };
}
function gKUitkomst() {
  const f = kies([0.8, 1, 1.2, 1.5]), soort = f === 1 ? 'Een cirkel' : f < 1 ? 'Een ellips die dichter bij de aarde komt' : f < Math.SQRT2 ? 'Een ellips die verder van de aarde komt' : 'Geen gesloten baan: de satelliet ontsnapt';
  const af = ['Een cirkel', 'Een ellips die dichter bij de aarde komt', 'Een ellips die verder van de aarde komt', 'Geen gesloten baan: de satelliet ontsnapt'].filter(x => x !== soort);
  return { tag: 'model analyseren', ask: `In het baanmodel is de beginsnelheid ${f === 1 ? 'precies' : fmt(f, 2) + ' keer'} de snelheid voor een cirkelbaan, loodrecht op de straal.`, big: 'Welke baan geeft het model?',
    steps: [
      { t: 'choice', kern: true, titel: 'Voorspel de uitkomst van het model', hint: 'Vergelijk met v<sub>cirkel</sub> = √(GM/r) en v<sub>ontsnap</sub> = √2 · v<sub>cirkel</sub>.', ...opties(soort, af), uitw: `v<sub>ontsnap</sub> = ${fmt(Math.SQRT2, 3)} × v<sub>cirkel</sub>. Bij ${fmt(f, 2)} × v<sub>cirkel</sub>: ${soort.toLowerCase()}.` },
      { t: 'choice', titel: 'Hoe controleer je met het model of de tijdstap klein genoeg is?', hint: 'Een goed model geeft dezelfde uitkomst als je dt verandert.', ...opties('Maak dt kleiner en kijk of de baan gelijk blijft', ['Maak dt groter: dan rekent het model sneller', 'Kijk of de grafiek mooi glad is'], { 'Kijk of de grafiek mooi glad is': 'Ook een verkeerde baan kan glad zijn.' }), uitw: 'Blijft de uitkomst gelijk bij een kleinere dt, dan is dt klein genoeg.' }],
    scene: { type: 'baan', body: 'aarde', h: 1.0e6, stil: true, label: 'satelliet' }, naScene: { type: 'baan', body: 'aarde', h: 1.0e6, v: f * vCirkel(HL.aarde, HL.aarde.R + 1e6), label: 'satelliet' }, res: `model: ${soort.toLowerCase()}` };
}


/* ===== constructie: krachten tekenen bij een cirkelbeweging (zweefmolen, racemotor) ===== */
function gCConstructie() {
  const motor = rnd() < 0.45, g = 9.81;
  const m = motor ? tussen(250, 300, 10) : tussen(60, 90, 5), schaal = motor ? 750 : 200;
  const alfa = motor ? 90 - tussen(40, 55, 1) : tussen(25, 42, 1), r = motor ? tussen(40, 120, 5) : tussen(5, 9, 0.5);
  const Fz = m * g, Fm = Fz * Math.tan(alfa * Math.PI / 180), Fs = Fz / Math.cos(alfa * Math.PI / 180), v = Math.sqrt(Fm * r / m);
  const naam = motor ? 'F<sub>w</sub> (kracht van de weg)' : 'F<sub>s</sub>';
  return { tag: 'constructie', ask: motor ? `Een racemotor met rijder (${m} kg) hangt schuin in een bocht met een straal van ${r} m. De kracht van de weg op de motor werkt langs de lijn van het contactpunt naar het zwaartepunt Z.` : `Een stoeltje met inzittende (${m} kg) van een zweefmolen hangt schuin aan een ketting. Het draait in een cirkel met een straal van ${fmt(r, 2)} m.`,
    big: 'Construeer de middelpuntzoekende kracht.', ctx: `Schaal: 1 cm ≙ ${schaal} N · F<sub>z</sub> = ${fmt(Fz, 3)} N is al getekend.`,
    steps: [
      { t: 'teken', kern: true, titel: `Teken ${naam}`, hint: `${naam} werkt langs de ${motor ? 'lijn van het contactpunt naar Z' : 'ketting'}. Maak hem zo lang dat ${naam} + F<sub>z</sub> horizontaal naar het midden wijst: het verticale deel moet even groot zijn als F<sub>z</sub>.`,
        context: motor ? 'motor' : 'zweef', alfa, Fz, schaal, naam, Fs, uitw: `${naam} = ${fmt(Fs, 3)} N, onder ${alfa}° met de verticaal. Kop-staart met F<sub>z</sub> geeft een horizontale resultante: F<sub>mpz</sub>.` },
      { t: 'num', kern: true, titel: 'Meet F<sub>mpz</sub> in de tekening', hint: 'Leg de nul van de geodriehoek op het aangrijpingspunt, langs de resultante. Lees de lengte af in cm en reken om met de schaal. Het vergrootglas helpt bij het aflezen.', label: 'F<sub>mpz</sub> =', eenheid: 'N', ans: Fm, tol: 0.06,
        diag: [[Fm / schaal, 'Dat is de lengte in cm. Vermenigvuldig met de schaal.'], [Fs, `Dat is ${naam}. Meet de horizontale resultante.`]], uitw: `F<sub>mpz</sub> = F<sub>z</sub> · tan ${alfa}° = ${fmt(Fm, 3)} N (${fmt(Fm / schaal, 2)} cm)` },
      { t: 'num', kern: true, titel: 'Bereken de snelheid', hint: 'F<sub>mpz</sub> = m·v²/r → v = √(F<sub>mpz</sub>·r/m)', label: 'v =', eenheid: 'm/s', ans: v, tol: 0.06,
        diag: [[Fm * r / m, 'Je bent de wortel vergeten.']], uitw: `v = √(${fmt(Fm, 3)} · ${fmt(r, 3)} / ${m}) = ${fmt(v, 3)} m/s${motor ? ` (${fmt(v * 3.6, 3)} km/h)` : ''}` }],
    scene: { type: 'cirkel', obj: motor ? 'motor' : 'stoeltje', kracht: '', stil: true, centrum: motor ? 'middelpunt bocht' : 'as' }, naScene: { type: 'cirkel', obj: motor ? 'motor' : 'stoeltje', kracht: 'F<sub>mpz</sub>', centrum: motor ? 'middelpunt bocht' : 'as', toonV: `${fmt(v, 3)} m/s` },
    res: `${motor ? 'racemotor' : 'zweefmolen'}: F_mpz = ${fmt(Fm, 3)} N` };
}

/* ===== Leg uit: extra uitleg na een opgave ===== */
const S_ = t => t.replace(/_([a-z]+|tot)/g, '<sub>$1</sub>');
export const LEGUIT = Object.fromEntries(Object.entries({
  gFBereken: ['Elke twee massa’s trekken elkaar aan. De kracht werkt langs de lijn tussen de middelpunten.', 'r is de afstand tussen de middelpunten. Bij een satelliet: r = R + h.', 'Twee keer zo ver weg geeft een vier keer zo kleine kracht.', 'G is heel klein. Je merkt gravitatie pas bij een enorme massa, zoals een planeet.'],
  gFFactor: ['Schrijf het als verhouding: F₂/F₁ = (m₂/m₁) · (M₂/M₁) · (r₁/r₂)².', 'Factoren van de massa’s vermenigvuldig je. De afstandsfactor deel je, in het kwadraat.', 'Controleer met gezond verstand: verder weg betekent altijd een kleinere kracht.'],
  gFOrden: ['G is in alle situaties gelijk. Die hoef je niet in te vullen.', 'Reken per situatie m₁·m₂/r² uit en vergelijk die getallen.', 'De afstand weegt zwaar, want hij staat in het kwadraat.'],
  gGOpp: ['Aan het oppervlak is de zwaartekracht de gravitatiekracht: m·g = G·m·M/R².', 'De massa m valt weg. Daarom vallen alle voorwerpen even snel (zonder lucht).', 'Een zware planeet heeft niet altijd een grote g: een grote straal maakt g kleiner.'],
  gGHoogte: ['g neemt af met 1/r². Op een paar honderd km hoogte is dat nog maar een klein verschil.', 'Bij het ISS (410 km) is g nog 8,7 m/s²: bijna 90 % van de waarde op aarde.', 'Pas op een afstand zo groot als de straal van de aarde wordt g echt veel kleiner.'],
  gGFactor: ['g = G·M/R². Een factor in M geeft dezelfde factor in g.', 'Een factor in R telt in het kwadraat, onder de deelstreep.'],
  gGDichtheid: ['Van een kleine planetoïde ken je vaak alleen de grootte en de dichtheid.', 'Massa = dichtheid × volume, met V = 4/3·π·r³.', 'Bij gelijke dichtheid is g evenredig met r. Een kleine planetoïde heeft dus een heel kleine g.'],
  gNPaar: ['Een krachtenpaar gaat altijd over twee voorwerpen: A op B en B op A.', 'De krachten zijn even groot en tegengesteld, ook als de massa’s heel verschillend zijn.', 'Ze heffen elkaar niet op: ze werken op verschillende voorwerpen.', 'De versnelling verschilt wel: a = F/m. Daarom beweegt de aarde nauwelijks als een appel valt.'],
  gNStoelen: ['Beide leerlingen krijgen een even grote kracht (derde wet).', 'De lichtste krijgt de grootste versnelling (tweede wet): a = F/m.', 'm·a is voor beide gelijk.'],
  gNLancering: ['Tijdens het duwen werken even grote, tegengestelde krachten even lang.', 'Daarom krijgen sonde en lander een even grote impulsverandering m·Δv, de andere kant op.', 'De zware sonde krijgt daardoor maar een kleine snelheid.'],
  gNGewicht: ['Zwaartekracht: de aarde trekt aan jou. Gewicht: jij duwt op de vloer.', 'Volgens de derde wet is je gewicht even groot als de normaalkracht van de vloer op jou.', 'Versnelt de lift omhoog, dan is F_n groter dan F_z: je voelt je zwaarder.', 'In vrije val is F_n = 0. Je bent gewichtloos, terwijl de zwaartekracht gewoon werkt.'],
  gEEg: ['Afspraak: op oneindige afstand is E_g = 0.', 'Dichterbij komen levert energie op. Daarom is E_g negatief.', 'Let op: bij E_g deel je door r, bij F_g door r².', 'Dicht bij het oppervlak geeft het verschil in E_g hetzelfde als m·g·Δh.'],
  gEEsc: ['Ontsnappen betekent: oneindig ver komen, met snelheid nul.', 'Daar zijn E_k en E_g allebei 0. Bij de lancering geldt dus ½mv² − GmM/R = 0.', 'De massa van de raket valt weg: elk voorwerp heeft dezelfde ontsnappingssnelheid.', 'In het energiediagram ligt de lijn E_tot dan precies op 0.'],
  gEBehoud: ['Bij een grote hoogte is g onderweg niet constant. Dan mag m·g·h niet.', 'Gebruik E_k + E_g = constant, met E_g = −GmM/r.', 'm valt weg: je hoeft de massa van de sonde niet te weten.'],
  gEFactor: ['v = √(2GM/R): een factor in M of R komt onder de wortel.', 'Vier keer zoveel massa geeft dus maar twee keer zo’n grote ontsnappingssnelheid.'],
  gCV: ['In één omlooptijd T legt het voorwerp één omtrek af: 2πr.', 'Reken T om naar seconden en r naar meter.', '“n toeren per minuut” betekent T = 60/n seconde.'],
  gCFmpz: ['Een bocht vraagt een kracht naar het midden: F_mpz = m·v²/r.', 'Twee keer zo hard rijden vraagt vier keer zoveel kracht.', 'Bij een auto levert de wrijving die kracht. Is de wrijving te klein, dan rijdt de auto rechtdoor.'],
  gCWelke: ['F_mpz is geen extra kracht. Het is de naam voor de som van de echte krachten, als die naar het midden wijst.', 'Zoek steeds: welke kracht wijst naar het middelpunt van de cirkel?', 'Een middelpuntvliedende kracht bestaat niet. Wat je in een bocht voelt, is je traagheid.'],
  gCFactor: ['Werk met F_mpz = m·v²/r en v = 2πr/T.', 'Samen geeft dat F_mpz = 4π²·m·r/T².', 'Kijk dus goed wat er gelijk blijft: v of T.'],
  gCBreek: ['Zolang het touw trekt, verandert de richting van de snelheid steeds.', 'Na het breken werkt er (horizontaal) geen kracht meer. Volgens de eerste wet gaat de steen rechtdoor.', 'Die rechte lijn is de raaklijn op het moment van breken.'],
  gCKermis: ['Teken eerst de krachten: F_z wijst altijd omlaag, F_n wijst van de stoel naar je toe.', 'De som van de krachten wijst naar het middelpunt en is gelijk aan m·v²/r.', 'Onderin moet F_n ook F_z opheffen: daar voel je je het zwaarst.'],
  gCZweef: ['Op het stoeltje werken twee krachten: F_s langs de ketting en F_z omlaag.', 'Hun som is F_mpz, horizontaal naar de as.', 'Uit de constructie: tan α = F_mpz/F_z = v²/(r·g). De massa valt weg: een leeg en een vol stoeltje hangen even schuin.'],
  gCConstructie: ['Twee krachten werken op het voorwerp. Hun som moet horizontaal naar het midden wijzen: dat is F_mpz.', 'Teken de krachten kop-staart: begin de tweede pijl bij de punt van de eerste. De resultante loopt van het begin van de eerste naar de punt van de tweede.', 'Het verticale deel van de schuine kracht heft F_z op. Het horizontale deel is F_mpz.', 'Bij de racemotor geldt hetzelfde: hoe schuiner de motor, hoe groter F_mpz en hoe sneller hij door de bocht kan.'],
  gSV: ['Bij een satelliet levert de gravitatiekracht de middelpuntzoekende kracht.', 'G·m·M/r² = m·v²/r geeft v = √(GM/r). De massa van de satelliet valt weg.', 'Hoe hoger de baan, hoe langzamer de satelliet.'],
  gST: ['Combineer v = √(GM/r) met v = 2πr/T, of gebruik direct r³/T² = GM/4π².', 'r is de afstand tot het middelpunt: r = R + h.', 'Het ISS doet ongeveer anderhalf uur over een rondje, de maan bijna een maand.'],
  gSGeo: ['Geostationair: dezelfde omlooptijd als de draaiing van de aarde, en boven de evenaar.', 'Uit r³/T² = GM/4π² volgt één vaste baanstraal: ongeveer 42 000 km vanaf het middelpunt.', 'Trek de straal van de aarde eraf voor de hoogte: ongeveer 36 000 km.'],
  gSMassa: ['Uit de baan van een maan bepaal je de massa van de planeet.', 'De massa van de maan zelf valt weg in F_g = F_mpz.', 'Zo is ook de massa van de zon bepaald: uit de baan van de aarde.'],
  hSV: ['Bij een satelliet levert de gravitatiekracht de middelpuntzoekende kracht.', 'G·m·M/r² = m·v²/r geeft v = √(GM/r). De massa van de satelliet valt weg.', 'Hoe hoger de baan, hoe langzamer de satelliet.'],
  hST: ['In één omlooptijd T legt de satelliet de omtrek 2πr af.', 'Uit v = 2πr/T volgt T = 2πr/v.', 'r is de afstand tot het middelpunt: r = R + h.'],
  hSGeo: ['Geostationair: T is gelijk aan één draaiing van de aarde, en de baan ligt boven de evenaar.', 'Op die ene hoogte is F_g precies zo groot als de F_mpz die nodig is voor T = 24 uur.', 'Lager is F_g groter: daar gaat een satelliet sneller rond dan de aarde draait.'],
  hSMassa: ['Uit de baan van een maan bepaal je de massa van de planeet.', 'Eerst v = 2πr/T, daarna M = v²·r/G.', 'De massa van de maan zelf valt weg in F_g = F_mpz.'],
  hSHoger: ['Verder weg is de gravitatiekracht kleiner. Er is dus minder F_mpz: de snelheid is lager.', 'Het rondje is ook langer. Daarom wordt T veel groter.', 'Het ISS doet er ongeveer anderhalf uur over, de maan bijna een maand.'],
  gSAfleiding: ['Begin bij de krachten: F_g = F_mpz.', 'Werk m en een factor r weg: v² = GM/r.', 'Vervang v door 2πr/T en breng alles met r en T naar links.'],
  gSGewichtloos: ['Gewichtloos betekent niet: zonder zwaartekracht.', 'ISS en astronaut vallen allebei steeds naar de aarde. Ze bewegen zo snel opzij dat ze de aarde blijven missen.', 'Alles valt even snel. De astronaut duwt dus niet op de vloer: zijn gewicht is nul.'],
  gKSnel: ['De totale energie in de baan blijft gelijk.', 'Dicht bij de zon is E_g het laagst (het meest negatief), dus E_k het grootst.', 'Dat zegt ook de perkenwet: in gelijke tijden gelijke oppervlakken.'],
  gKVisviva: ['Er werkt alleen gravitatie: E_k + E_g blijft gelijk.', 'Schrijf ½v₁² − GM/r₁ = ½v₂² − GM/r₂. De massa van de komeet valt weg.', 'v·r = constant mag alleen in het perihelium en aphelium, waar v loodrecht op r staat.'],
  gKKepler3: ['Voor alles wat om dezelfde massa draait, is r³/T² gelijk (bij een ellips: a³/T²).', 'Bij een verhouding hoef je niet om te rekenen naar m en s, zolang je overal dezelfde eenheden gebruikt.', 'Bij een ellips is de lange as 2a = r_P + r_A.'],
  gKGebonden: ['E_tot < 0: de baan is gesloten (cirkel of ellips).', 'E_tot ≥ 0: het voorwerp ontsnapt.', 'De richting maakt voor de energie niet uit. Ze bepaalt wel de vorm van de baan.'],
  gKModel: ['Het model rekent in kleine stapjes dt.', 'Elke stap: eerst de afstand r, dan de kracht en de versnelling, dan de nieuwe snelheid, dan de nieuwe plaats.', 'De versnelling wijst naar het middelpunt: a_x = −(x/r)·a, en zo ook voor y.', 'Is dt te groot, dan schuift de baan op. Controleer altijd met een kleinere dt.'],
  gKUitkomst: ['Precies v_cirkel: een cirkel. Iets sneller: een ellips die verder weg gaat. Iets langzamer: een ellips die dichterbij komt.', 'Vanaf √2 · v_cirkel ontsnapt het voorwerp.', 'Klopt de uitkomst niet met je verwachting? Kijk eerst naar dt en de beginwaarden.'],
  exRuimtelift: ['Elk punt van de kabel draait mee met de aarde: T = 24 uur.', 'Alleen op geostationaire hoogte is F_g precies genoeg voor F_mpz.', 'Hoger is F_g te klein: de kabel trekt de lift naar binnen. Lager is F_g te groot: de kabel houdt hem omhoog.'],
  exPhobos: ['Phobos is zo licht dat een rotsblok bijna kan wegrollen.', 'Bij v = √(gR) vliegt het blok in een baan vlak boven het oppervlak.', 'Tussen die snelheid en v_ontsnap: een ellipsbaan. Daarboven ontsnapt het blok.'],
  exSlinger: ['Vanaf Jupiter gezien is de snelheid vóór en na even groot (energiebehoud).', 'Vanaf de zon tel je de snelheid van Jupiter erbij op. Na het omkeren beweegt de sonde mee met Jupiter.', 'De winst komt van Jupiter. Die is zo zwaar dat hij er niets van merkt.'],
  exRosetta: ['Een komeet is klein en licht: alle snelheden zijn heel laag.', 'Rosetta deed bijna 6 dagen over een rondje op maar 10 km.', 'Philae was langzamer dan de ontsnappingssnelheid. Hij maakte een lange sprong en viel terug.'],
  exLaplace: ['Laplace redeneerde in 1796 met de wetten van Newton: is v_ontsnap groter dan de lichtsnelheid, dan kan licht niet weg.', 'Bij gelijke dichtheid is v_ontsnap evenredig met R: een grotere ster houdt alles beter vast.', 'Zo’n ster noemen we nu een zwart gat. De echte verklaring komt uit de relativiteitstheorie.'],
  exExoplaneet: ['Uit één planeet volgt de massa van de ster: M = 4π²r³/(GT²).', 'Voor een tweede planeet om dezelfde ster geldt dezelfde r³/T².', 'Kepler-18 blijkt bijna even zwaar als de zon.']
}).map(([k, v]) => [k, v.map(S_)]));
LEGUIT.hCWelke = LEGUIT.gCWelke;

/* ---------------------------------------------------------------- leerpad */
export const LEVELS = [
  { id: 1, title: 'Gravitatiekracht', ex: 'F<sub>g</sub> = G·m·M/r²', desc: 'Bereken de aantrekkingskracht tussen twee massa’s. Redeneer: wat als r twee keer zo groot wordt?', gens: [gFBereken, gFBereken, gFFactor, gFOrden] },
  { id: 2, title: 'Valversnelling', ex: 'g = G·M/R²', desc: 'Hoe hangt g af van de massa en de straal van een planeet? En hoe groot is g op hoogte?', gens: [gGOpp, gGHoogte, gGFactor, gGDichtheid] },
  { id: 3, title: 'Krachtenparen', ex: 'F<sub>A op B</sub> = −F<sub>B op A</sub>', desc: 'Derde wet van Newton: herken actie en reactie, reken met even grote krachten, en het verschil tussen gewicht en zwaartekracht.', gens: [gNPaar, gNPaar, gNStoelen, gNLancering, gNGewicht] },
  { id: 4, title: 'Gravitatie-energie en ontsnappen', ex: 'E<sub>g</sub> = −G·m·M/r', desc: 'Reken met gravitatie-energie, energiebehoud en de ontsnappingssnelheid.', gens: [gEEg, gEEsc, gEEsc, gEBehoud, gEFactor] },
  { id: 5, title: 'Cirkelbeweging', ex: 'v = 2πr/T · F<sub>mpz</sub> = m·v²/r', desc: 'Baansnelheid en middelpuntzoekende kracht. Welke kracht levert F<sub>mpz</sub>?', gens: [gCV, gCFmpz, gCWelke, gCFactor, gCBreek, gCKermis, gCZweef, gCConstructie, gCConstructie] },
  { id: 6, title: 'Satellieten en manen', ex: 'F<sub>g</sub> = F<sub>mpz</sub> · r³/T² = GM/4π²', desc: 'Baansnelheid, omlooptijd, geostationaire baan en de massa van een planeet uit de baan van een maan.', gens: [gSV, gST, gSGeo, gSMassa, gSAfleiding, gSGewichtloos] },
  { id: 7, title: 'Ellipsbanen en modellen', ex: 'E<sub>k</sub> + E<sub>g</sub> = constant', desc: 'Snelheid en energie in een ellipsbaan, Kepler, gebonden of niet, en het computermodel van een baan.', gens: [gKSnel, gKVisviva, gKKepler3, gKGebonden, gKModel, gKModel, gKUitkomst] },
  { id: 8, title: 'Examentraining', ex: 'contexten uit examens', desc: 'Alles door elkaar, met langere opgaven naar examens en echte missies.', gens: [exRuimtelift, exPhobos, exSlinger, exRosetta, exLaplace, exExoplaneet], mix: true }
];
export const ALLE_GENS = LEVELS.slice(0, 7).flatMap(l => l.gens);

/* Havo: dezelfde vragen waar dat kan, zonder dichtheid, impuls, twee krachten, energie, Kepler en ellipsen. Eigen ids: de voortgang staat los van vwo. */
export const LEVELS_HAVO = [
  { ...LEVELS[0], id: 101 },
  { ...LEVELS[1], id: 102, gens: [gGOpp, gGHoogte, gGFactor] },
  { ...LEVELS[2], id: 103, gens: [gNPaar, gNPaar, gNStoelen, gNGewicht] },
  { ...LEVELS[4], id: 104, gens: [gCV, gCFmpz, hCWelke, gCFactor, gCBreek] },
  { id: 105, title: 'Satellieten en manen', ex: 'F<sub>g</sub> = F<sub>mpz</sub>', desc: 'Baansnelheid, omlooptijd, geostationaire baan en de massa van een planeet uit de baan van een maan.', gens: [hSV, hST, hSGeo, hSMassa, hSHoger, gSGewichtloos] },
  { id: 106, title: 'Alles door elkaar', ex: 'gemengd', desc: 'Je kiest zelf de juiste formule.' }
];
LEVELS_HAVO[5].gens = [...new Set(LEVELS_HAVO.slice(0, 5).flatMap(l => l.gens))];

/** Maakt een vraag voor een niveau. Bij niveau 8: om en om een examencontext en een gewone vraag. */
export function maakVraag(levelId, i = 0, taal = 'coach', vermijd = []) {
  const L = [...LEVELS, ...LEVELS_HAVO].find(l => l.id === levelId);
  // afwisseling binnen een ronde: liefst een soort vraag die nog niet geweest is
  const uit = lijst => { const vrij = lijst.filter(g => !vermijd.includes(g.name)); return kies(vrij.length ? vrij : lijst); };
  const gen = L.mix ? (i % 2 === 0 ? uit(L.gens) : uit(ALLE_GENS)) : uit(L.gens);
  const q = gen === gKModel ? gKModel(taal) : gen(taal);
  q.gen = gen.name; q.taal = taal;
  q.legUit = LEGUIT[gen.name] || null;
  q.steps.forEach(s => { if (s.t === 'model') s.t = 'choice', s.isModel = true; });
  if (!q.steps.some(s => s.kern)) q.steps[q.steps.length - 1].kern = true;
  return opschonen(q);
}
/** Zet een modelvraag om naar de andere modelleeromgeving (Coach ↔ Excel). Zelfde regel, zelfde afleiders. */
export function wisselTaal(q, naar) {
  if (!q.code || q.taal === naar) return q;
  const van = q.taal, paren = [];
  MODEL[van].forEach((r, i) => paren.push([r[1], MODEL[naar][i][1]]));
  Object.values(MODEL_FOUT).forEach(f => f[van].forEach((t, i) => paren.push([t, f[naar][i]])));
  const kaart = new Map(paren);
  q.steps.forEach(st => { if (st.isModel) { st.opties = st.opties.map(o => kaart.get(o) ?? o); if (st.uitw) st.uitw = kaart.get(st.uitw) ?? st.uitw; } });
  q.code.regels = MODEL[naar]; q.taal = naar;
  return q;
}
export const GENERATORS = { gFBereken, gFFactor, gFOrden, gGOpp, gGHoogte, gGFactor, gGDichtheid, gNPaar, gNStoelen, gNLancering, gEEg, gEEsc, gEBehoud, gEFactor, gCV, gCFmpz, gCWelke, gCFactor, gCBreek, gCKermis, gSV, gST, gSGeo, gSMassa, gSAfleiding, gSGewichtloos, gNGewicht, gCZweef, gCConstructie, gKUitkomst, gKSnel, gKVisviva, gKKepler3, gKGebonden, gKModel, exRuimtelift, exPhobos, exSlinger, exRosetta, exLaplace, exExoplaneet, hSV, hST, hSGeo, hSMassa, hSHoger, hCWelke };
