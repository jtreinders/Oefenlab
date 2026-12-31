/* Bouwstenen voor de geschiedenislabs met stappenlab.js: vragen maken, foto's met bronregel en kaarten van Europa. Geen DOM.
   Gebruikt door Eerste Wereldoorlog en Interbellum. De kaartvlakken komen uit europa-1914-1923.js. */
import {kies, keuze, hussel} from '../gedeeld/vraagbouw.js';
import {tx, INKT, ZACHT} from '../gedeeld/tekenbouw.js';
import {punten} from './doebouw.js';
import {E1914, E1923, PLEK} from './europa-1914-1923.js';
export {PLEK};
export const BRUIN = '#8a4826', BLAUW = '#2f6db0', LICHTBRUIN = '#e3b697', LICHTBLAUW = '#a9c8ea', GEEL = '#ffd24d', LAND = '#e9e4da', ZEE = '#f3f8fc';

/** Een ronde vragen: rij = {v, g, f, h, b, s, toon, min, bron} of een volgordevraag {v, rij: [goede volgorde], h, b, s, min, boven},
    een sorteervraag {v, bakken, items: [[tekst, bak]], …} of een klikvraag {v, klik: naam, namen: {naam: tekst}, foutbij, …}. */
export function uitRijen(tag, rijen, r, mag = () => true) {
  const q = kies(rijen.filter(x => mag(x)), r), basis = {tag, prompt: q.v, beeld: q.b, samen: q.s, ...(q.bron ? {bron: q.bron} : {})};
  if (q.rij) return {...basis, stappen: [{soort: 'volgorde', vraag: 'Zet in de goede volgorde.', items: q.rij, hint: q.h, toon: q.toon, ...(q.boven ? {boven: q.boven} : {})}]};
  if (q.bakken) return {...basis, stappen: [{soort: 'sorteer', vraag: 'Leg elk kaartje in het goede vak.', bakken: q.bakken, items: greep(q.items, q.bakken.length, r), hint: q.h, toon: q.toon}]};
  if (q.klik) return {...basis, stappen: [{soort: 'klik', vraag: 'Klik het goede antwoord aan.', goed: q.klik, namen: q.namen, ...(q.foutbij ? {foutbij: q.foutbij} : {}), hint: q.h, toon: q.toon}]};
  return {...basis, stappen: [keuze('Kies het beste antwoord.', q.g, q.f, r, {hint: q.h, toon: q.toon})]};
}
/** Rijen als [vraag, goed, [fout, fout], hint, beeld, samenvatting, extra]. */
export const v = (vraag, g, f, h, b, s, extra = {}) => ({v: vraag, g, f, h, b, s, ...extra});
/** Hoogstens zes kaartjes, met uit elk vak minstens één. */
export const greep = (items, bakken, r, n = 6) => { const h = hussel(items, r), vast = Array.from({length: bakken}, (_, j) => h.find(x => x[1] === j)); return hussel([...vast, ...h.filter(x => !vast.includes(x)).slice(0, Math.max(0, n - bakken))], r); };
export const leg = (vraag, bakken, items, h, b, s, extra = {}) => ({v: vraag, bakken, items, h, b, s, ...extra});
export const wijs = (vraag, klik, namen, h, b, s, extra = {}) => ({v: vraag, klik, namen, h, b, s, ...extra});
export const orde = (vraag, rij, h, b, s, extra = {}) => ({v: vraag, rij, h, b, s, ...extra});

/** Plaats van een foto in het beeld. */
export const kader = F => { const s = Math.min(468 / F.breed, 296 / F.hoog), b = F.breed * s, h = F.hoog * s; return {x: (480 - b) / 2, y: 4 + (296 - h) / 2, b, h}; };
/** Foto of affiche met de bronregel eronder. F = {bestand, breed, hoog, alt, bron}. Met P en B ook de aan te klikken punten uit doebouw.js. */
export function foto(F, P = null, B = {}) {
  if (!F) throw new Error('onbekende foto');
  const {x, y, b, h} = kader(F);
  return {vast: `<image href="${F.bestand}" x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${b.toFixed(1)}" height="${h.toFixed(1)}"/><rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${b.toFixed(1)}" height="${h.toFixed(1)}" fill="none" stroke="${INKT}" stroke-width="1.5"/>` + tx(240, 320, F.bron, 'middle', 12.5, ZACHT), ...(P && B.punten ? {boven: punten({x, y, b, h}, P, B.kies, B.zien)} : {}), label: `Foto: ${F.alt}`};
}

/** Kaart van Europa. kleur: {staat: vulkleur}; zoom: [x, y, factor] met x en y als midden; extra: tekening in kaartmaten (wordt meegezoomd), boven: tekening erboverheen. */
export function kaart({jaar = 1914, kleur = {}, zoom = [240, 165, 1], extra = '', boven = '', klik = null, naam = {}}) {
  const E = jaar === 1923 ? E1923 : E1914, [zx, zy, k] = zoom;
  const vlak = Object.entries(E).map(([c, d]) => `<path d="${d}" fill="${kleur[c] || LAND}"${klik && naam[c] ? ` data-klik="${c}" role="button" tabindex="0" aria-label="${naam[c]}"` : ''}/>`).join('');
  return `<rect width="480" height="330" fill="${ZEE}"/><g transform="translate(${(240 - zx * k).toFixed(1)} ${(165 - zy * k).toFixed(1)}) scale(${k})"><g stroke="#6b6257" stroke-width="${(.8 / k).toFixed(2)}" stroke-linejoin="round">${vlak}</g>${extra}</g>${boven}`;
}
/** Zet een punt van de kaart om naar het beeld bij deze zoom. */
export const opKaart = ([x, y], [zx, zy, k] = [240, 165, 1]) => [240 + (x - zx) * k, 165 + (y - zy) * k];
/** Tekst over meer regels, met hoogstens n tekens per regel. */
export function regels(x, y, t, n = 30, a = 'middle', m = 15, c = INKT, h = m + 5) {
  const uit = []; let r = '';
  for (const w of t.split(' ')) { if ((r + ' ' + w).trim().length > n) { uit.push(r); r = w; } else r = (r + ' ' + w).trim(); }
  return [...uit, r].map((q, i) => tx(x, y + i * h, q, a, m, c)).join('');
}
export const vak = (x, y, b, h, k = '#fff', r = INKT, extra = '') => `<rect x="${x}" y="${y}" width="${b}" height="${h}" rx="8" fill="${k}" stroke="${r}" stroke-width="2" ${extra}/>`;
/** Poppetje van voren. */
export const pop = (x, y, k = BRUIN, m = 1) => `<g transform="translate(${x} ${y}) scale(${m})" stroke="${INKT}" stroke-width="1.6"><path d="M-9 0Q-9 -24 0 -24T9 0Z" fill="${k}"/><circle cy="-31" r="7.5" fill="#f0c9a4"/></g>`;
