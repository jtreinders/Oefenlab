/* Hulpbeeld: wat de natuurkundelabs van ronde 4 (issue #2276) samen gebruiken voor de animaties onder de hulpknoppen van Uitleg.
   De tekenmotor is ../scheikunde/uitlegbeeld.js (maak, zet). Hier staan de kleuren van natuurkunde en een klok voor dingen die
   blijven bewegen (trillen, trappen). Geen DOM: bronnen/tests/uitleghulp-ronde-4.test.mjs rekent elk beeld na. */
import '../scheikunde/uitlegbeeld.js';
const { maak: basis, zet, INKT } = globalThis.UitlegBeeld;
export { zet, INKT };
/** 1 = vakkleur (60%), 2 = blauw voor een tweede ding (LABSTIJL.md §8.5). */
export const VAK = '#f0a27c', BLAUW = '#9cc2ea', GRIJS = '#e5e8ee', WIT = '#fff', BRUIN = '#8a5a00';
export const f = x => (+x).toFixed(1), klem = x => Math.max(0, Math.min(1, x));
export const rij = (n, g) => Object.fromEntries(Array.from({ length: n }, (_, i) => g(i)));
/** Seconden sinds het begin van de animatie; een eigen soort mag hiermee blijven bewegen. */
export const klok = { s: 0 };
export function maak(o) { const A = basis(o), b = A.beeld; A.beeld = t => { klok.s = klem(t) * A.duur / 1000; return b(t); }; return A; }
export const letter = (x, y, t, m = 15, k = INKT, a = 'middle') => `<text x="${f(x)}" y="${f(y)}" font-size="${m}" font-weight="700" text-anchor="${a}" fill="${k}">${t}</text>`;
/** Getal met een komma. */
export const nl = (x, d = 0) => (+x).toFixed(d).replace('.', ',');
/** Een teller die meeloopt: ['getal', x, y, { v, d, voor, na, m, a }]. */
export const getal = r => letter(0, 0, `${r.voor || ''}${nl(r.v, r.d || 0)}${r.na || ''}`, r.m || 18, r.k || INKT, r.a);
