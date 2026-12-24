/* Eiwitten in de cel – rekenen (geen DOM). */
/* ---------- vouwen op een rooster: waterafstotende aminozuren (H) zoeken elkaar op ---------- */
export const N = 12, VOORBEELD = 'HPPHHPPHHPPH';
let WANDEL = null;
/** Alle vouwingen van 12 aminozuren op een vierkant rooster (spiegelbeelden maar één keer). */
export function wandelingen() {
  if (WANDEL) return WANDEL; WANDEL = []; const P = [[0, 0], [1, 0]], bezet = new Set(['0,0', '1,0']);
  const ga = om => { if (P.length === N) { WANDEL.push(P.map(p => [...p])); return; } const [x, y] = P.at(-1); for (const [a, b] of [[1, 0], [0, 1], [-1, 0], [0, -1]]) { if (!om && b < 0) continue; const k = `${x + a},${y + b}`; if (bezet.has(k)) continue; bezet.add(k); P.push([x + a, y + b]); ga(om || b !== 0); P.pop(); bezet.delete(k); } };
  ga(false); return WANDEL;
}
export function contacten(w, s) { const op = new Map(w.map((p, i) => [`${p}`, i])), L = []; w.forEach(([x, y], i) => { if (s[i] !== 'H') return; for (const [a, b] of [[1, 0], [0, 1]]) { const j = op.get(`${x + a},${y + b}`); if (j !== undefined && s[j] === 'H' && Math.abs(i - j) > 1) L.push([i, j]); } }); return L; }
const omvang = w => { const mx = w.reduce((s, p) => s + p[0], 0) / w.length, my = w.reduce((s, p) => s + p[1], 0) / w.length; return w.reduce((s, p) => s + (p[0] - mx) ** 2 + (p[1] - my) ** 2, 0); };
const KLAAR = new Map();
/** Beste vouwing: de meeste contacten tussen H's; bij gelijke stand de compactste. */
export function besteVouw(s) {
  if (KLAAR.has(s)) return KLAAR.get(s); let b = null, n = -1, o = 0, aantal = 0; for (const w of wandelingen()) { const c = contacten(w, s).length; if (c < n) continue; const q = omvang(w); if (c > n) { b = w; n = c; o = q; aantal = 1; } else { aantal++; if (q < o) { b = w; o = q; } } }
  const uit = { w: b, n, aantal, vorm: n > 0 }; KLAAR.set(s, uit); return uit;
}
export const wissel = (s, i) => s.slice(0, i) + (s[i] === 'H' ? 'P' : 'H') + s.slice(i + 1);

/* ---------- denatureren ---------- */
/** Deel van de moleculen dat nog goed gevouwen is (0 tot 1). Voorbeeldeiwit. */
export function gevouwen(T, pH = 7, brug = false) { const Tm = 60 + (brug ? 14 : 0) - 5 * Math.max(0, Math.abs(pH - 7) - 1.5) ** 1.5; return 1 / (1 + Math.exp((T - Tm) / 2.4)); }

/* ---------- adreslabels ---------- */
export const ADRES = {
  geen: { n: 'geen label', doel: 'grondplasma', zin: 'Zonder label blijft het eiwit in het grondplasma.' }, er: { n: 'label voor het ER', doel: 'ER', zin: 'Het ribosoom gaat naar het ER. Het eiwit komt in de binnenruimte.' },
  kern: { n: 'label voor de kern', doel: 'celkern', zin: 'Het eiwit gaat gevouwen door een kernporie de kern in.' }, mito: { n: 'label voor het mitochondrium', doel: 'mitochondrium', zin: 'Het eiwit gaat als losse keten door poorten in beide membranen.' }
};

/* ---------- eiwitten volgen in de tijd: ER, golgisysteem, blaasjes, buiten ---------- */
export const PLEK = ['ER', 'golgisysteem', 'blaasjes', 'buiten de cel'];
export const MISTV = { '': 'niets', er: 'blaasjes vanaf het ER', golgi: 'blaasjes vanaf het golgisysteem', fusie: 'versmelten met het celmembraan' };
/** Verdeling in procenten na t minuten. Op t = 0 zitten alle gemerkte eiwitten in het ER. */
export function volg(t, mist = '') { const k = [mist === 'er' ? 0 : 1 / 14, mist === 'golgi' ? 0 : 1 / 16, mist === 'fusie' ? 0 : 1 / 20], c = [100, 0, 0, 0], n = Math.round(t * 20); for (let i = 0; i < n; i++) { const s = k.map((q, j) => q * c[j] / 20); s.forEach((x, j) => { c[j] -= x; c[j + 1] += x; }); } return c; }

/* ---------- aanmaak en afbraak ---------- */
/** Aantal moleculen na t uur: aanmaak p per uur, halveringstijd h uur. */
export const aantal = (t, p, h) => { const k = Math.LN2 / h; return p / k * (1 - Math.exp(-k * t)); };
export const evenwicht = (p, h) => p * h / Math.LN2;
export const rest = (n0, t, h) => n0 * 2 ** (-t / h);

/* ---------- lading en iso-elektrisch punt ---------- */
const PKZ = { D: 3.9, E: 4.1, C: 8.3, Y: 10.1 }, PKB = { H: 6, K: 10.5, R: 12.5 };
export const EIW = { zuur: { n: 'eiwit 1', a: { D: 9, E: 9, K: 4, R: 2, H: 2 } }, midden: { n: 'eiwit 2', a: { D: 5, E: 5, K: 5, R: 4, H: 6 } }, basisch: { n: 'eiwit 3', a: { D: 3, E: 3, K: 11, R: 6, H: 2 } } };
export function lading(a, pH) { let q = 1 / (1 + 10 ** (pH - 8)) - 1 / (1 + 10 ** (3.1 - pH)); for (const [k, n] of Object.entries(a)) q += k in PKB ? n / (1 + 10 ** (pH - PKB[k])) : -n / (1 + 10 ** (PKZ[k] - pH)); return q; }
export function pI(a) { let l = 0, h = 14; for (let i = 0; i < 50; i++) { const m = (l + h) / 2; if (lading(a, m) > 0) l = m; else h = m; } return (l + h) / 2; }

/* ---------- 2D-gel ---------- */
/** Eiwitvlekken: [naam, pI, massa in kDa, gezond, ziek] (hoeveelheid 0 tot 3). */
export const VLEK = [['A', 4.2, 68, 2, 2], ['B', 5.1, 30, 1, 3], ['C', 5.1, 92, 2, 2], ['D', 6.4, 48, 2, 2], ['E', 7.3, 21, 2, 0], ['F', 7.3, 62, 1, 1], ['G', 8.7, 36, 2, 2], ['H', 9.4, 15, 1, 1]];
export const diep = m => (Math.log(110) - Math.log(m)) / (Math.log(110) - Math.log(12)); // 0 boven, 1 onder

/* ---------- vluchttijd in een massaspectrometer ---------- */
export const vlucht = m => 10 * Math.sqrt(m / 16); // microseconde, m in kDa, lading 1+
