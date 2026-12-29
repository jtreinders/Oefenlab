/* Bouwstenen voor de labs van Koken: kleuren, eiwitketens en een glas dat scheef staat. Geen DOM.
   Lijnen, pijlen en tekst komen uit gedeeld/tekenbouw.js. Kleur in de ketens: oranje = waterafstotend stuk, blauw = stuk dat graag bij water zit. */
import {f, klem, tx, lijn, INKT, ZACHT} from '../gedeeld/tekenbouw.js';
import {kies, keuze} from '../gedeeld/vraagbouw.js';
export {f, klem, tx, lijn, pijl, bol, stip, INKT, BLAUW, GRIJS, GROEN, ZACHT, TAU} from '../gedeeld/tekenbouw.js';
export const VAK = '#74305a', VET = '#e58a2f', NAT = '#7fb2ea', WATER = '#d9ebfb', RAND = `stroke="${INKT}" stroke-width="2.2" stroke-linejoin="round" stroke-linecap="round"`;
export const reeks = (n, g) => Array.from({length: n}, (_, i) => g(i)), mod = (x, m) => (x % m + m) % m;
export const toeval = i => mod(Math.sin(i * 127.1 + 11.7) * 43758.5453, 1);
export const glad = x => { x = klem(x, 0, 1); return x * x * (3 - 2 * x); };
export const g = (x, y, h, s = 1, r = 0) => `<g transform="translate(${f(x)} ${f(y)})${r ? ` rotate(${f(r)})` : ''}${s !== 1 ? ` scale(${s})` : ''}">${h}</g>`;
/** Mengkleur tussen twee hexkleuren. */
export const meng = (a, b, u) => { const h = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16)), A = h(a), B = h(b); u = klem(u, 0, 1); return `rgb(${A.map((v, i) => Math.round(v + (B[i] - v) * u)).join(',')})`; };
/** Vraagteken op de plek van iets wat de leerling nog moet vinden. */
export const raadsel = (x, y) => tx(x, y, '?', 'middle', 44, VAK);
/** Een kader voor het vergrote beeld. */
export const kader = (x, y, b, h, vul = WATER) => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="10" fill="${vul}" ${RAND}/>`;

/* ---------- eiwitketen ---------- */
/** Welke stukjes van een keten van n stukjes houden niet van water? Het patroon is schematisch. */
export const afkeer = i => [1, 2, 5, 8, 9, 12, 15].includes(i % 16);
/** Punten van een keten; u = 0 opgevouwen (waterafstotende stukjes binnenin), u = 1 uitgerold. */
export function ketenPunten(n, u, maat = 7, zaad = 0) {
  const p = reeks(n, i => { const h = i * 2.4 + zaad, r = maat * (afkeer(i) ? .55 + .5 * (i % 3) : 1.9 + .25 * (i % 2)); return [r * Math.cos(h), r * Math.sin(h)]; });
  const uit = reeks(n, i => [(i - (n - 1) / 2) * maat * 1.25, maat * 1.5 * Math.sin(i * .8 + zaad)]), s = glad(u);
  return p.map((q, i) => [q[0] + (uit[i][0] - q[0]) * s, q[1] + (uit[i][1] - q[1]) * s]);
}
/** Teken een keten op (x, y), gedraaid over r graden. tril = uitslag van de trilling in px. */
export function keten(x, y, {n = 16, u = 0, maat = 7, zaad = 0, r = 0, tril = 0, t = 0, dik = .72} = {}) {
  const p = ketenPunten(n, u, maat, zaad).map(([a, b], i) => [a + tril * Math.sin(t * 9 + i * 1.7 + zaad), b + tril * Math.cos(t * 8 + i * 2.3 + zaad)]);
  return g(x, y, lijn(p, INKT, 2.4) + p.map(([a, b], i) => `<circle cx="${f(a)}" cy="${f(b)}" r="${f(maat * dik)}" fill="${afkeer(i) ? VET : NAT}" stroke="${INKT}" stroke-width="1.3"/>`).join(''), 1, r);
}

/* ---------- een scheef glas: vloeistof blijft waterpas, een vaste massa kantelt mee ---------- */
/** vast = 0 vloeibaar … 1 stevig. Zo zie je het verschil zonder tekst. */
export function scheefGlas(x, y, {b = 74, h = 84, hoek = 24, vast = 0, vul = '#fff', dicht = 1, peil = .5} = {}) {
  const w = b / 2, s = Math.tan(-hoek * Math.PI / 180 * (1 - vast)), y0 = -h * peil, L = klem(y0 - w * s, -h, 0), R = klem(y0 + w * s, -h, 0);
  return g(x, y, `<path d="M${-w} ${f(L)}L${w} ${f(R)}V0H${-w}Z" fill="${vul}" fill-opacity="${dicht}" stroke="${INKT}" stroke-width="1.4"/><path d="M${-w} ${-h}V0H${w}V${-h}" fill="none" ${RAND}/>`, 1, hoek);
}

/* ---------- opgaven met vaste vragen ---------- */
/** rij = [vraag, goed, [fout, …], hint, beeld, samen, toon?]; de motor hangt er zelf hulp en feedback aan. */
export function meerkeuze(tag, rijen, r) {
  const [v, goed, fout, hint, beeld, samen, toon] = kies(rijen, r);
  return {tag, prompt: v, beeld, samen, stappen: [keuze('Kies het beste antwoord.', goed, fout, r, {hint, toon})]};
}
export const zacht = (x, y, t, a = 'middle', m = 15) => tx(x, y, t, a, m, ZACHT);
