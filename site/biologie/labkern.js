/* =====================================================================
   labkern.js – gedeelde kern van de bovenbouwlabs biologie (geen DOM).
   Getallen lezen en schrijven, vragen opbouwen en nakijken.
   Getest met: node --test bronnen/tests/biologie-labkern.test.mjs
   De bediening staat in labschil.js.
   ===================================================================== */
import { getalGoed } from '../gedeeld/nakijken.js';

const SUP = { 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶', 7: '⁷', 8: '⁸', 9: '⁹', '-': '⁻' };
export const macht = n => String(n).split('').map(c => SUP[c] ?? c).join('');

/** Getal met komma; heel groot of klein als 1,2 × 10⁶. sig = significante cijfers. */
export function fmt(x, sig = 3) {
  if (!Number.isFinite(x)) return '–';
  if (x === 0) return '0';
  const a = Math.abs(x), min = x < 0 ? '−' : '';
  let e = Math.floor(Math.log10(a));
  if (e >= -2 && e < 5) return min + String(+a.toPrecision(sig)).replace('.', ',');
  let m = (a / 10 ** e).toPrecision(sig);
  if (+m >= 10) { e++; m = (a / 10 ** e).toPrecision(sig); }
  return `${min}${m.replace('.', ',')} × 10${macht(e)}`;
}

/** Leest 4,5 · 4.5 · 1,2e6 · 1,2·10^6 · 1,2 × 10⁶ · −70. Geeft NaN bij onzin. */
export function leesGetal(invoer) {
  const terug = Object.fromEntries(Object.entries(SUP).map(([k, v]) => [v, k]));
  let s = String(invoer ?? '').trim().replace(/[−–]/g, '-').replace(/\s+/g, '').replace(/,/g, '.');
  s = s.replace(/10([⁻⁰¹²³⁴⁵⁶⁷⁸⁹]+)/, (_, p) => '10^' + [...p].map(c => terug[c]).join(''));
  s = s.replace(/^([+-]?(?:\d+\.?\d*|\.\d+))[x×*·]10\^?\(?([+-]?\d+)\)?/i, '$1e$2');
  const m = s.match(/^[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/i);
  if (!m || /^[\d.]/.test(s.slice(m[0].length))) return NaN;
  return parseFloat(m[0]);
}

export function controleer(stap, invoer) {
  const v = leesGetal(invoer), wat = (antwoord, w) => getalGoed({ antwoord, tol: stap.tol ?? 0.02 }, w);
  if (!Number.isFinite(v)) return { ok: false, leeg: true, melding: 'Vul een getal in, met een komma of een punt.' };
  if (wat(stap.ans, v)) return { ok: true };
  for (const [fout, melding] of stap.diag || []) if (wat(fout, v)) return { ok: false, melding };
  if (wat(stap.ans, -v)) return { ok: false, melding: 'Het getal klopt, maar het teken niet. Let op de min.' };
  const q = Math.log10(Math.abs(v / stap.ans));
  if (Number.isFinite(q) && Math.abs(q - Math.round(q)) < 0.01) return { ok: false, melding: 'Je zit er een factor 10, 100 of 1000 naast. Controleer de eenheden.' };
  return { ok: false, melding: 'Dat klopt niet. Kijk nog eens naar de hint en je tussenstappen.' };
}

/* ---------- toeval (met seed voor de tests) ---------- */
let SEED = null;
export const zetSeed = s => { SEED = s === null ? null : s >>> 0; };
export function rnd() { if (SEED === null) return Math.random(); SEED = (Math.imul(SEED, 1664525) + 1013904223) >>> 0; return SEED / 4294967296; }
export const kies = a => a[Math.floor(rnd() * a.length)];
export function schud(a) { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; }

/* ---------- vragen maken ----------
   mc(titel, goed, [[fout, melding], …], hint, uitwerking)
   num(titel, label, eenheid, antwoord, hint, uitwerking, [[fout getal, melding], …])
   Een stap met .kern = true blijft staan als de leerling zelfstandig werkt.      */
export function mc(titel, goed, fouten, hint, uitw) { return { t: 'choice', titel, goedTekst: goed, fouten, hint, uitw }; }
export function num(titel, label, eenheid, ans, hint, uitw, diag = []) { return { t: 'num', titel, label, eenheid, ans, hint, uitw, diag }; }
/** vr(id, tag, vraag, onderwerp, beeld vóór, beeld ná, stappen, conclusie, extra) */
export function vr(gen, tag, ask, big, scene, naScene, steps, res, extra = {}) { return { gen, tag, ask, big, scene, naScene: naScene || scene, steps, res, ...extra }; }

/** Maakt een vraag klaar voor gebruik: antwoorden husselen, laatste stap is altijd de kern. */
export function klaarmaken(bron) {
  const q = { ...bron, steps: bron.steps.map(s => ({ ...s })) };
  q.steps.forEach(s => {
    if (s.t !== 'choice') return;
    const lijst = schud([[s.goedTekst, null], ...s.fouten]);
    s.opties = lijst.map(x => x[0]); s.goed = s.opties.indexOf(s.goedTekst); s.fout = lijst.map(x => x[1]);
  });
  if (!q.steps.some(s => s.kern)) q.steps.at(-1).kern = true;
  return q;
}
/** Kiest uit de vragen van een niveau een vraag die in deze ronde nog niet is geweest. */
export function kiesVraag(levels, id, gebruikt) {
  const L = levels.find(l => l.id === id);
  const bron = L.mix ? levels.filter(l => !l.mix).flatMap(l => l.vragen) : L.vragen;
  const alle = bron.map(f => (typeof f === 'function' ? f() : f));
  const vrij = alle.filter(q => !gebruikt.includes(q.gen));
  return klaarmaken(kies(vrij.length ? vrij : alle));
}
