// Straat met 100 ramen: elk raam is een huishouden uit model.js. Tien woonblokken staan voor de hele wijk.
import { INKT, toeval } from '../beweging.js';
export const KL = { laag: '#c46a1b', midden: '#8b8f3a', hoog: '#1f6f8b' };
const pop = (x, y, k, s = 1) => `<g transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) scale(${s})"><path d="M-9 14V6Q-9 -2 0 -2Q9 -2 9 6V14Z" fill="${k}" stroke="${INKT}" stroke-width="1.4"/><circle cy="-8" r="6.4" fill="#f0c9a0" stroke="${INKT}" stroke-width="1.4"/></g>`;
const loper = (x, y, k, t) => { const z = Math.sin(t * 7) * 7; return `<path d="M0 0L${z.toFixed(1)} 20M0 0L${(-z).toFixed(1)} 20" transform="translate(${x.toFixed(1)} ${y + 12})" stroke="${INKT}" stroke-width="5" stroke-linecap="round"/>` + pop(x, y, k, 1.25); };
const BLOK = [3, 7, 0, 5, 9, 2, 6, 1, 8, 4]; // volgorde waarin de blokken worden opgeknapt
// rang: opgeknapte blokken krijgen het eerst nieuwe bewoners, met wat toeval
const RANG = Array.from({ length: 100 }, (_, i) => ({ i, r: BLOK.indexOf(Math.floor(i / 10)) * 10 + toeval(i, 4) * 32 })).sort((a, b) => a.r - b.r).map(q => q.i);
export function straat(w, vorig, t) { // vorig = de wijk een jaar eerder
  const wie = Array(100); RANG.forEach((i, n) => { wie[i] = n < w.hoog ? 'hoog' : n >= 100 - w.laag ? 'laag' : 'midden'; });
  let s = '<rect width="900" height="430" fill="#cfe7f5"/><rect y="336" width="900" height="34" fill="#c9c4b6"/><rect y="370" width="900" height="60" fill="#6d7175"/><path d="M0 400H900" stroke="#fff" stroke-width="4" stroke-dasharray="34 26"/>';
  for (let b = 0; b < 10; b++) { const x = 6 + b * 89, f = w.netjes / 10 - BLOK.indexOf(b), klaar = f >= .99, bezig = f > 0 && !klaar, h = 262 + [0, 14, 6, 20, 2, 12, 18, 4, 10, 8][b], y = 336 - h, muur = klaar ? ['#d98f6a', '#e6c27f', '#c9d3d6', '#d9a583', '#b8cfa8'][b % 5] : '#a39a8c';
    s += `<rect x="${x}" y="${y}" width="84" height="${h}" fill="${muur}" stroke="${INKT}" stroke-width="3"/><rect x="${x - 3}" y="${y - 7}" width="90" height="10" fill="${klaar ? '#5a4636' : '#7d766b'}" stroke="${INKT}" stroke-width="2"/>`;
    if (klaar) s += `<rect x="${x + 6}" y="${y - 19}" width="34" height="12" fill="#27405f" stroke="${INKT}" stroke-width="1.5"/>`; else s += `<path d="M${x + 8} ${y + 20}l8 14l-6 12l9 14M${x + 76} ${y + 150}l-8 16l6 12" fill="none" stroke="#5f574c" stroke-width="2.4"/>`;
    for (let q = 0; q < 10; q++) { const wx = x + 8 + (q % 2) * 37, wy = 296 - h + 60 + Math.floor(q / 2) * 42; s += `<rect x="${wx}" y="${wy}" width="31" height="33" fill="${klaar ? '#fff6d6' : '#d5d3c6'}" stroke="${klaar ? '#fff' : '#5f574c'}" stroke-width="3"/><svg x="${wx}" y="${wy}" width="31" height="33">${pop(15.5, 20 + Math.sin(t * 1.3 + b * 3 + q) * .8, KL[wie[b * 10 + q]])}</svg>`; }
    s += `<rect x="${x + 32}" y="312" width="20" height="24" fill="${klaar ? '#2f6b4a' : '#6b5a45'}" stroke="${INKT}" stroke-width="2"/>`;
    if (bezig) { const py = y + 30 + (Math.sin(t * .6) + 1) * 90; s += `<g stroke="#8c6b40" stroke-width="4" fill="none"><path d="M${x + 2} ${y - 4}V336M${x + 82} ${y - 4}V336M${x + 42} ${y - 4}V336"/>${[0, 1, 2, 3, 4].map(q => `<path d="M${x} ${y + 40 + q * 50}H${x + 84}"/>`).join('')}</g>` + pop(x + 42, py, '#f2b705', 1.1) + `<path d="M${x + 52} ${py + 2}l${(10 + Math.sin(t * 6) * 5).toFixed(1)} -8" stroke="${INKT}" stroke-width="4"/>`; } }
  // voorbijgangers in dezelfde verhouding als de ramen
  for (let i = 0; i < 10; i++) { const p = (i + .5) * 10, k = p < w.hoog ? 'hoog' : p >= 100 - w.laag ? 'laag' : 'midden', kant = i % 2 ? 1 : -1, x = ((i * 97 + kant * t * (16 + i)) % 960 + 960) % 960 - 30; s += loper(x, 338, KL[k], t + i); }
  // verhuiswagens: alleen als er dit jaar mensen met een laag inkomen vertrekken
  const weg = vorig.laag - w.laag; if (weg > 0) { const x = 940 - (t * 90) % 1120; s += `<g transform="translate(${x.toFixed(1)} 378)"><rect x="34" y="-22" width="96" height="48" fill="#fff" stroke="${INKT}" stroke-width="3"/><path d="M34 26V-6H12L-2 10V26Z" fill="#c46a1b" stroke="${INKT}" stroke-width="3"/><path d="M28 -1H15L6 10H28Z" fill="#dff1fa"/><circle cx="18" cy="28" r="10" fill="#222"/><circle cx="106" cy="28" r="10" fill="#222"/><path d="M52 16V-6H74V16ZM80 16V-14H108V16ZM52 5H74M80 1H108" fill="#e2c27a" stroke="${INKT}" stroke-width="2"/></g>`; }
  return s;
}
