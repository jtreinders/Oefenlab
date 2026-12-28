/* Lassen – tekeningen van de toortsen, de gasflessen en de las van dichtbij. Geen DOM: elke functie geeft svg-tekst terug.
 * Alles is een schema. Druppels, gas en draad bewegen vertraagd, zodat je ze kunt volgen. */
import {boogsoort, BOOG} from './kern.js';

const INKT = '#16233b', STAAL = '#9aa4b1', RUPS = '#7c8794', HEET = '#f59e0b', KOPER = '#c2763a', GAS = '#60a5fa', ZONE = '#d9b48a';
const f1 = x => (+x).toFixed(1);
const klem = (x, a, b) => Math.min(b, Math.max(a, x));
const vlak = (x, y, w, h, k, r = 0, sw = 1.5) => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${r}" fill="${k}" stroke="${INKT}" stroke-width="${sw}"/>`;
const pad = (d, k = 'none', sw = 1.5, lijn = INKT, extra = '') => `<path d="${d}" fill="${k}" stroke="${lijn}" stroke-width="${sw}" stroke-linejoin="round" stroke-linecap="round" ${extra}/>`;
const bol = (x, y, r, k, sw = 0, lijn = INKT, o = 1) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${k}" stroke="${lijn}" stroke-width="${sw}" opacity="${o}"/>`;
const tekst = (x, y, t, o = {}) => `<text x="${f1(x)}" y="${f1(y)}" font-size="${o.s || 13}" text-anchor="${o.a || 'middle'}" ${o.b ? 'font-weight="700"' : ''} fill="${o.k || INKT}" class="mtxt" paint-order="stroke" stroke="#fff" stroke-width="4" stroke-linejoin="round">${t}</text>`;
/** Naam met een lijn naar het onderdeel. */
const wijs = (x, y, t, nx, ny, a = 'start') => `<line x1="${f1(a === 'start' ? x - 3 : x + 3)}" y1="${f1(y - 4)}" x2="${f1(nx)}" y2="${f1(ny)}" stroke="${INKT}" stroke-width="1.2"/>${bol(nx, ny, 2.6, INKT)}${tekst(x, y, t, {a, b: 1, s: 14})}`;

/** Gas stroomt uit het mondstuk omlaag en waaiert over de plaat uit. */
export function gasstroom(x, y0, y1, breed, uit, t, n = 12, r = 2.4) {
  let s = '';
  for (let i = 0; i < n; i++) {
    const kant = i % 2 ? 1 : -1, p = ((t * .55 + i / n) % 1 + 1) % 1, baan = breed * (.62 + .36 * ((i * 7) % n) / n), omlaag = y1 - y0;
    const v = p < .55 ? {x: baan, y: y0 + omlaag * p / .55} : {x: baan + uit * (p - .55) / .45, y: y1};
    s += bol(x + kant * v.x, v.y, r, GAS, 0, INKT, f1(.85 * (p > .8 ? (1 - p) / .2 : 1)));
  }
  return s;
}

/* ---------- toortsen in het overzicht: (x, y) is de plek op de plaat onder de boog ---------- */
export function magToorts(x, y) {
  return `<g data-deel="toorts" transform="translate(${f1(x)} ${y})"><path d="M0 -82V-92Q0 -112 18 -121L34 -128" fill="none" stroke="${INKT}" stroke-width="15"/><path d="M0 -82V-92Q0 -112 18 -121L34 -128" fill="none" stroke="#b8a06a" stroke-width="11"/>`
    + `<g transform="rotate(-24 30 -126)">${vlak(28, -136, 58, 20, '#374151', 7, 2)}${[40, 47, 54].map(u => `<line x1="${u}" y1="-133" x2="${u}" y2="-119" stroke="#6b7280" stroke-width="2"/>`).join('')}${pad('M60 -116Q66 -106 76 -116Z', '#dc2626')}</g></g>`
    + `<g data-deel="mondstuk" transform="translate(${f1(x)} ${y})">${vlak(-12, -86, 24, 7, '#1f2937', 2)}${pad('M-12 -79H12V-60L9 -46H-9L-12 -60Z', '#d6b98a', 2)}<path d="M-7 -76V-60L-5 -49" fill="none" stroke="#fff" stroke-width="3" opacity=".6"/>${vlak(-3, -49, 6, 6, KOPER, 0, 1)}</g>`;
}
export const MAGKABEL = [82, -148];
export function tigToorts(x, y) {
  return `<g transform="translate(${f1(x)} ${y}) rotate(-12 0 0)"><g data-deel="elektrode">${pad('M-1.8 -46V-24L0 -17L1.8 -24V-46Z', '#6b7280', 1)}</g>`
    + `<g data-deel="toorts-tig"><g transform="rotate(38 -4 -66)">${vlak(-64, -74, 62, 16, '#374151', 7, 2)}${[-56, -49, -42].map(u => `<line x1="${u}" y1="-71" x2="${u}" y2="-61" stroke="#6b7280" stroke-width="2"/>`).join('')}</g>${vlak(-10, -78, 20, 24, '#4b5563', 4, 2)}${pad('M-6 -78V-112Q0 -119 6 -112V-78Z', '#4b5563', 2)}</g>`
    + `<g data-deel="mondstuk">${pad('M-11 -54H11L8 -30H-8Z', '#f2d3c4', 2)}<path d="M-7 -51L-5 -33" stroke="#fff" stroke-width="3" opacity=".8"/></g></g>`;
}
export const TIGKABEL = [-66, -92];
/** Beklede elektrode met houder. lang = lengte die nog over is. */
export function elektrodeHouder(x, y, lang) {
  const h = 19, a = Math.atan(.35) * 180 / Math.PI;
  return `<g transform="translate(${f1(x)} ${y - h}) rotate(${f1(a)})"><g data-deel="elektrode">${vlak(-4.5, -lang, 9, lang - 2, '#a8a29e', 2)}${vlak(-1.8, -6, 3.6, 7, '#6b7280', 0, .8)}${vlak(-1.8, -lang - 16, 3.6, 18, '#d1d5db', 0, .8)}</g>`
    + `<g data-deel="houder" transform="translate(0 ${f1(-lang - 10)}) rotate(28)">${vlak(-9, -6, 20, 5, KOPER, 1)}${vlak(-9, 1, 20, 5, KOPER, 1)}${vlak(9, -9, 56, 18, '#1f2937', 7, 2)}${[24, 32, 40, 48].map(u => `<line x1="${u}" y1="-6" x2="${u}" y2="6" stroke="#6b7280" stroke-width="2"/>`).join('')}</g></g>`;
}
export const houderKabel = (x, y, lang) => { const a = Math.atan(.35), b = a + 28 * Math.PI / 180, L = lang + 10; return [x + L * Math.sin(a) + 64 * Math.cos(b), y - 19 - L * Math.cos(a) + 64 * Math.sin(b)]; };

/** Gasfles met de kleur op de schouder (EN 1089-3): argon donkergroen, menggas lichtgroen. */
export function gasfles(argon) {
  const k = argon ? '#14532d' : '#65a30d';
  return `<g data-deel="fles">${pad('M262 374V326Q262 310 277 308Q292 310 292 326V374Z', '#a3abb6', 2)}${pad('M262 330V326Q262 310 277 308Q292 310 292 326V330Z', k, 2)}${vlak(271, 297, 12, 12, '#d1a94a', 2, 1.2)}`
    + `${bol(290, 298, 6.5, '#fff', 1.5)}${bol(303, 302, 5, '#fff', 1.5)}<path d="M290 298l3 -3M303 302l2 -2" stroke="#dc2626" stroke-width="1.4"/><path d="M260 350H294" stroke="${INKT}" stroke-width="1.6" stroke-dasharray="4 2"/></g>`;
}

/* ---------- van dichtbij: lengtedoorsnede door de las ---------- */
export const BAD = {x: 236, y: 214};
/** Maten van het beeld van dichtbij: 1 mm plaat = 10 eenheden. */
export function badmaten(o, r) {
  const dikte = o.d * 10, diep = Math.min(dikte, r.inbranding * dikte * .85), half = 26 + 22 * r.breedte;
  const zone = Math.min(dikte, diep + 9 + 9 * r.breedte), hoog = r.oordeel === 'koud' ? 13 : r.oordeel === 'heet' ? 4 : 8;
  return {dikte, diep, half, zone, hoog, door: diep >= dikte - .01};
}
/** st: {m, o, r, t, weg, namen, stil}. weg = gelaste afstand in beeldeenheden. */
export function dichtbij(st) { return st.m === 'punt' ? puntDichtbij(st) : boogDichtbij(st); }

function boogDichtbij({m, o, r, t, weg, namen}) {
  const {x, y} = BAD, b = badmaten(o, r), onder = y + b.dikte, soort = m === 'mag' ? boogsoort(o.U, o.I) : m;
  const boogAan = !(soort === 'kortsluit' && (t * 1.1) % 1 > .72);
  const pLas = `M0 ${y - b.hoog}H${f1(x - b.half * .9)}Q${f1(x - b.half * .35)} ${y - b.hoog + 1} ${f1(x - 8)} ${y + 5}Q${x} ${f1(y + b.diep)} ${f1(x - b.half * .9)} ${f1(y + b.diep)}H0Z`;
  const pBad = `M${f1(x - b.half * 1.25)} ${f1(y - b.hoog + 1)}Q${f1(x - b.half * .4)} ${f1(y - b.hoog - 1)} ${x - 4} ${y + 6}Q${f1(x + b.half * .5)} ${y + 7} ${f1(x + b.half * .85)} ${y}Q${f1(x + b.half * .8)} ${f1(y + b.diep * .75)} ${f1(x - b.half * .1)} ${f1(y + b.diep)}Q${f1(x - b.half * .95)} ${f1(y + b.diep * .8)} ${f1(x - b.half * 1.25)} ${f1(y - b.hoog + 1)}Z`;
  let s = `<defs><clipPath id="dbplaat"><rect x="0" y="${y - 40}" width="460" height="${f1(b.dikte + 40)}"/></clipPath><linearGradient id="dbbad" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff3b0"/><stop offset=".35" stop-color="#fbbf24"/><stop offset="1" stop-color="#ea580c"/></linearGradient><radialGradient id="dbboog" cx=".5" cy="0" r="1"><stop offset="0" stop-color="#fff"/><stop offset=".5" stop-color="#fef3c7" stop-opacity=".95"/><stop offset="1" stop-color="#93c5fd" stop-opacity=".35"/></radialGradient></defs>`;
  s += `<g data-deel="platen">${vlak(-4, y, 468, b.dikte, STAAL, 0, 2)}</g><g clip-path="url(#dbplaat)">`;
  s += `<g data-deel="zone">${pad(`M0 ${y}H${f1(x + b.half * 1.15)}Q${f1(x + b.half * 1.1)} ${f1(y + b.zone * .8)} ${f1(x - b.half * .1)} ${f1(y + b.zone)}H0Z`, ZONE, 0)}</g>`;
  // gestolde las: stolfronten schuiven met de lassnelheid mee naar links
  s += pad(pLas, RUPS, 1.5) + `<clipPath id="dblas"><path d="${pLas}"/></clipPath><g clip-path="url(#dblas)">`;
  for (let u = x - b.half - ((weg * 1.4) % 13); u > -20; u -= 13) s += `<path d="M${f1(u)} ${f1(y - b.hoog - 2)}q-13 ${f1((b.diep + b.hoog) * .55)} 5 ${f1(b.diep + b.hoog + 2)}" fill="none" stroke="#4b5563" stroke-width="1.2" opacity=".75"/>`;
  s += `</g></g><g data-deel="bad">${pad(pBad, 'url(#dbbad)', 1.8, '#b45309')}`;
  // stroming in het bad
  for (let i = 0; i < 6; i++) { const h = t * 1.6 + i * Math.PI / 3; s += bol(x - b.half * .28 + b.half * .5 * Math.cos(h), y + b.diep * .42 + b.diep * .24 * Math.sin(h), 1.8, '#fff7cc', 0, INKT, .9); }
  s += '</g>';
  if (b.door) s += tekst(x - 30, onder + 16, r.oordeel === 'heet' ? 'smeltbad zakt door' : 'tot onderin gesmolten', {s: 12, b: 1, k: r.oordeel === 'heet' ? '#b3261e' : '#17703f'});
  // boog
  const punt = m === 'mag' ? (soort === 'kortsluit' ? y - 14 + 14 * Math.min(1, ((t * 1.1) % 1) / .72) : y - 34) : m === 'tig' ? y - 28 : y - 26, w = soort === 'sproei' ? 24 : soort === 'kortsluit' ? 13 : m === 'tig' ? 24 : 20;
  const vlam = boogAan ? `<g data-deel="boog"><path d="M${x - 3} ${f1(punt)}L${x - w} ${y + 3}Q${x} ${y + 9} ${x + w} ${y + 3}L${x + 3} ${f1(punt)}Z" fill="url(#dbboog)" stroke="#fbbf24" stroke-width="1"/></g>` : '';
  if (m === 'mag') {
    s += `<g data-deel="gas">${gasstroom(x, 40, y - 12, 42, 62, t, 22, 3)}</g>${vlam}`;
    const toevoer = (t * o.I / 9) % 12;
    s += `<g data-deel="mondstuk">${pad(`M${x - 62} -4V96L${x - 50} 146H${x - 40}L${x - 50} 94V-4Z`, '#d6b98a', 2)}${pad(`M${x + 62} -4V96L${x + 50} 146H${x + 40}L${x + 50} 94V-4Z`, '#d6b98a', 2)}</g>`;
    s += `<g data-deel="contactbuis">${pad(`M${x - 17} -4V104L${x - 10} 124H${x - 4}V-4Z`, KOPER, 2)}${pad(`M${x + 17} -4V104L${x + 10} 124H${x + 4}V-4Z`, KOPER, 2)}</g>`;
    s += `<g data-deel="draad">${vlak(x - 4, -4, 8, punt + 4, '#d1a37a', 0, 1.2)}<line x1="${x}" y1="${f1(-14 + toevoer)}" x2="${x}" y2="${f1(punt - 4)}" stroke="#7c4a1e" stroke-width="2" stroke-dasharray="4 8"/>`;
    if (soort === 'sproei') for (let i = 0; i < 6; i++) { const p = (t * 1.5 + i / 6) % 1; s += bol(x + Math.sin(i * 2.4) * 5 * p, punt + 4 + (y - punt) * p, 3, HEET, 1, '#b45309'); }
    if (soort === 'tussen') { const p = (t * .55) % 1, val = p > .6 ? (p - .6) / .4 : 0; s += bol(x + 3 * Math.sin(t * 9) * (1 - val), punt + 5 + (y - punt - 2) * val * val, 3 + 6 * Math.min(1, p / .6), HEET, 1.2, '#b45309');
      if (p > .9 || p < .35) { const q = p < .35 ? (p + .1) / .45 : (p - .9) / .45; for (const [i, k] of [[-1, 60], [1, 74], [-1, 96], [1, 110]].entries()) s += bol(x + k[0] * (18 + k[1] * q), y - 6 - (70 + i * 9) * q * (1 - q) * 2, 2.6, HEET, .8, '#b45309'); } }
    if (soort === 'kortsluit') s += boogAan ? bol(x, punt, 5.5, HEET, 1.2, '#b45309') : pad(`M${x - 4} ${y - 12}Q${x - 1.6} ${y - 4} ${x - 9} ${y + 5}H${x + 9}Q${x + 1.6} ${y - 4} ${x + 4} ${y - 12}Z`, HEET, 1.2, '#b45309');
    s += '</g>';
  } else if (m === 'tig') {
    const duw = Math.sin(t * 2.1), sx = x + 16 - 6 * duw * (duw > 0 ? 1 : .8), dr = (t * 2.1 / (2 * Math.PI)) % 1;
    s += `<g data-deel="gas">${gasstroom(x, 56, y - 10, 38, 66, t, 22, 3)}</g>${vlam}`;
    s += `<g data-deel="mondstuk">${pad(`M${x - 56} 40H${x - 46}L${x - 40} 150H${x - 48}Z`, '#f2d3c4', 2)}${pad(`M${x + 56} 40H${x + 46}L${x + 40} 150H${x + 48}Z`, '#f2d3c4', 2)}</g>`;
    s += `<g data-deel="spantang">${vlak(x - 58, -4, 116, 44, '#4b5563', 3, 2)}${vlak(x - 13, -4, 26, 86, KOPER, 3, 2)}</g><g data-deel="elektrode">${pad(`M${x - 6} -4V${y - 52}L${x} ${y - 28}L${x + 6} ${y - 52}V-4Z`, '#6b7280', 1.8)}<line x1="${x - 2.5}" y1="4" x2="${x - 2.5}" y2="${y - 54}" stroke="#d1d5db" stroke-width="2"/></g>`;
    s += `<g data-deel="staaf"><line x1="${f1(sx + 6)}" y1="${y - 4}" x2="${f1(sx + 190)}" y2="${y - 72}" stroke="${INKT}" stroke-width="10" stroke-linecap="round"/><line x1="${f1(sx + 6)}" y1="${y - 4}" x2="${f1(sx + 190)}" y2="${y - 72}" stroke="#d6a76c" stroke-width="7" stroke-linecap="round"/>${dr < .35 ? bol(sx + 3 - 10 * dr, y + 2 + 12 * dr, 5, HEET, 1, '#b45309') : ''}</g>`;
  } else {
    // slak: drijft op het bad en blijft als laag op de las liggen
    s += `<g data-deel="slak">${pad(`M-4 ${y - b.hoog}V${y - b.hoog - 11}H${f1(x - b.half * 1.1)}Q${f1(x - b.half * .5)} ${y - b.hoog - 9} ${f1(x - 16)} ${y - 1}Q${f1(x - b.half * .5)} ${y - b.hoog + 1} ${f1(x - b.half * 1.1)} ${y - b.hoog}Z`, '#4b5563', 1.6)}</g>`;
    let g = ''; for (let i = 0; i < 12; i++) { const p = (t * .5 + i / 12) % 1, h = i % 2 ? 1 : -1; g += bol(x + h * (12 + 74 * p), y - 30 + 20 * p - 14 * Math.sin(p * 3) + (i % 3) * 5, 4 + 6 * p, '#cbd5e1', 0, INKT, f1(.75 * (1 - p))); }
    s += `<g data-deel="gas">${g}</g>${vlam}<g transform="rotate(12 ${x} ${punt})"><g data-deel="bekleding">${pad(`M${x - 20} -60V${punt + 5}L${x - 8} ${punt - 7}V-60Z`, '#a8a29e', 2)}${pad(`M${x + 20} -60V${punt + 5}L${x + 8} ${punt - 7}V-60Z`, '#a8a29e', 2)}</g><g data-deel="elektrode">${vlak(x - 8, -60, 16, punt + 53, '#d1d5db', 0, 1.5)}</g></g>`;
    for (let i = 0; i < 3; i++) { const p = (t * .9 + i / 3) % 1; s += bol(x + 2 - 3 * p, punt - 5 + (y - punt + 6) * p, 4.6 - p, HEET, 1, '#b45309'); }
  }
  s += pad(`M392 ${onder + 24}H438M429 ${onder + 18}L438 ${onder + 24}L429 ${onder + 30}`, 'none', 2.5) + tekst(386, onder + 28, 'lasrichting', {a: 'end', s: 12});
  if (soort in BOOG) s += tekst(10, 24, BOOG[soort].naam, {a: 'start', b: 1, s: 15});
  if (namen) {
    s += wijs(98, y + b.diep * .45 + 4, 'gestolde las', 118, y + b.diep * .45, 'end');
    s += wijs(320, y + 26, 'smeltbad', x + b.half * .35, y + Math.min(16, b.diep * .4)) + wijs(320, y + Math.min(b.dikte - 6, 48), 'verhitte zone', x + b.half * .55, y + klem((b.diep + b.zone) / 2, 0, b.dikte - 3) * .9);
    if (m === 'mag') s += wijs(320, 40, 'gasmondstuk', x + 57, 60) + wijs(320, 66, 'contactbuis', x + 11, 84) + wijs(320, 92, 'lasdraad', x + 2, 134) + wijs(320, 148, 'beschermgas', x + 30, 154);
    if (m === 'tig') s += wijs(320, 22, 'spantang', x + 9, 62) + wijs(320, 74, 'keramisch mondstuk', x + 48, 96) + wijs(320, 100, 'wolfraam', x + 3, 130) + wijs(120, 128, 'argon', x - 30, 132, 'end') + wijs(394, 200, 'lasstaaf', x + 150, y - 50);
    if (m === 'bmbe') s += wijs(320, 60, 'bekleding', x + 41, 80) + wijs(320, 88, 'metalen kern', x + 19, 112) + wijs(320, 160, 'gas', x + 58, y - 30) + wijs(62, y - b.hoog - 26, 'slak', 92, y - b.hoog - 6, 'end');
  }
  return s;
}

/** Puntlassen van dichtbij: twee plaatjes tussen de elektroden, met koelwater, stroom en lasklont. */
export const PUNTFASEN = ['1. platen plaatsen', '2. aandrukken', '3. lassen: stroom aan', '4. nahouden: stollen onder druk', '5. openen'];
export function puntfase(f) {
  const nr = f < .1 ? 0 : f < .25 ? 1 : f < .6 ? 2 : f < .85 ? 3 : 4;
  return {nr, druk: nr > 0 && nr < 4, stroom: nr === 2, groei: klem((f - .25) / .35, 0, 1), open: nr === 0 ? 1 - f / .1 : nr === 4 ? (f - .85) / .15 : 0};
}
function puntDichtbij({r, t, namen, stil}) {
  const f = stil ? .55 : (t * .14) % 1, p = puntfase(f), x = 218, y = 200, d = 38, gat = 34 * p.open;
  const kl = p.nr < 2 ? 0 : p.groei * klem(.25 + .75 * r.klont, .2, 1.3), deuk = p.nr > 1 ? (r.oordeel === 'heet' ? 11 : r.oordeel === 'goed' ? 4 : 1) * p.groei : 0;
  const rx = 62 * kl, ry = Math.min(d - 3, 30 * kl);
  let s = `<g data-deel="platen">${vlak(20, y - d, 396, d, STAAL, 0, 2)}${vlak(20, y, 396, d, '#aeb7c3', 0, 2)}</g>`;
  if (kl > .15) s += `<g data-deel="zone"><ellipse cx="${x}" cy="${y}" rx="${f1(rx + 16)}" ry="${f1(Math.min(d, ry + 9))}" fill="${ZONE}"/></g>`;
  if (kl > .15) s += `<g data-deel="klont"><ellipse cx="${x}" cy="${y}" rx="${f1(rx)}" ry="${f1(ry)}" fill="${p.stroom ? HEET : RUPS}" stroke="${p.stroom ? '#b45309' : INKT}" stroke-width="2"/></g>`;
  if (!p.stroom && kl > .15) for (let i = -4; i <= 4; i++) s += `<path d="M${f1(x + i * rx / 5)} ${f1(y - ry * .8 * Math.sqrt(1 - i * i / 25))}V${f1(y + ry * .8 * Math.sqrt(1 - i * i / 25))}" stroke="#4b5563" stroke-width="1"/>`;
  for (const z of [-1, 1]) {
    const v = y + z * (d - deuk + gat);
    s += `<g data-deel="elektroden">${pad(`M${x - 30} ${f1(v)}H${x + 30}L${x + 48} ${f1(v + z * 34)}V${z < 0 ? -4 : 384}H${x - 48}V${f1(v + z * 34)}Z`, KOPER, 2)}</g><g data-deel="koelwater">${pad(`M${x - 24} ${z < 0 ? -4 : 384}V${f1(v + z * 42)}Q${x} ${f1(v + z * 30)} ${x + 24} ${f1(v + z * 42)}V${z < 0 ? -4 : 384}`, '#bfdbfe', 1.5)}${vlak(x - 8, z < 0 ? -4 : v + 56, 16, z < 0 ? v - 52 : 384 - v - 56, '#e0f2fe', 0, 1.2)}`;
    for (let i = 0; i < 6; i++) { const q = (t * .35 + i / 6) % 1, in_ = q < .5, u = in_ ? q * 2 : (1 - q) * 2, eind = v + z * 46, begin = z < 0 ? 0 : 380; s += bol(in_ ? x : x + (i % 2 ? 16 : -16), begin + (eind - begin) * u, 3, '#2563eb'); }
    s += '</g>';
  }
  if (p.stroom) for (const k of [-20, 0, 20]) for (let i = 0; i < 9; i++) { const q = (t * .8 + i / 9) % 1, yy = 100 + 200 * q; s += pad(`M${x + k * (1 + .5 * Math.abs(q - .5))} ${f1(yy)}v9m-4 -4l4 5l4 -5`, 'none', 2, '#dc2626'); }
  if (p.stroom && r.oordeel === 'heet' && p.groei > .6) for (let i = 0; i < 7; i++) { const q = (t * 1.7 + i / 7) % 1; s += bol(x + (i % 2 ? 1 : -1) * (rx + 90 * q), y + 12 * Math.sin(i * 3) * q, 3, HEET, .8, '#b45309'); }
  s += tekst(10, 24, PUNTFASEN[p.nr].split(':')[0], {a: 'start', b: 1, s: 15, k: p.stroom ? '#b3261e' : INKT});
  if (namen) s += wijs(320, 70, 'koperen elektrode', x + 40, 90) + wijs(320, 118, 'koelwater', x + 16, 118) + wijs(320, 270, 'verhitte zone', x + Math.max(8, rx + 8), y + 6) + wijs(320, 296, kl > .15 ? 'lasklont' : 'contactvlak', x + rx * .5, y + 4) + wijs(100, 268, 'twee platen', 120, y + 20, 'end');
  return s;
}
