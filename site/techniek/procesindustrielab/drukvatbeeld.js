import {blue, orange, green, chart, flow, label, pipe, repeat, text} from '../machines/beeld.js';
import {vat} from './veiligheid.js';

const INK = '#22354a', GAS = '#cfe9f5', n = x => Math.round(x * 10) / 10;
const komma = x => x.toLocaleString('nl-NL', {minimumFractionDigits: 2, maximumFractionDigits: 2});
const IN = 'M14 250H204', UIT = 'M336 250H626', OP = 'M270 152V126', ZIJ = 'M296 92H626';
// Eén pad voor de buis en voor de stroom erin.
const veer = (y1, y2) => `<path d="M270 ${y1}${repeat(8, i => `L${i % 2 ? 259 : 281} ${n(y1 + (y2 - y1) * (i + .5) / 8)}`)}L270 ${n(y2)}" fill="none" stroke="${INK}" stroke-width="2.6" stroke-linejoin="round"/>`;

export function drukvatView(p, r, t, v) {
  if (v.overlay === 'Drukverloop') {
    const lijn = vat(r.storing, p.doel, r.stap).lijn, punten = f => lijn.map((y, x) => [x, f(y)]);
    return chart('Tijdstap', 'Druk (eenheden)', [{name: 'Druk in het vat', color: blue, points: punten(y => y)}, {name: 'Gemeten druk', color: orange, points: punten(y => y - r.afwijking)},
      {name: 'Veer geeft mee', color: green, points: [[0, 5], [25, 5]]}], [r.stap, r.p], {x: 25, y: 7.5});
  }
  const klep = 22 * r.regel, schijf = 113 - 22 * r.lift, loopt = r.stap > 0, s = t * 3;
  const deel = repeat(Math.round(r.p * 13), i => `<circle cx="${n(212 + 116 * ((i * .7549 + .1 + .05 * Math.sin(t * 9 + i)) % 1))}" cy="${n(166 + 132 * ((i * .5698 + .1 + .04 * Math.cos(t * 8 + i * 2)) % 1))}" r="2.6" fill="${blue}"/>`);
  return `${pipe(IN, 22, GAS)}${pipe(UIT, 22, GAS)}${pipe(ZIJ, 18, r.lift ? GAS : '#eef3f6')}
    <rect x="200" y="152" width="140" height="160" rx="24" fill="${GAS}" stroke="${INK}" stroke-width="5"/>
    <rect x="196" y="240" width="9" height="20" fill="${GAS}"/><rect x="335" y="240" width="9" height="20" fill="${GAS}"/>
    <rect x="240" y="76" width="60" height="50" rx="4" fill="${r.lift ? GAS : '#eef3f6'}" stroke="${INK}" stroke-width="4"/><rect x="295" y="84" width="9" height="16" fill="${r.lift ? GAS : '#eef3f6'}"/>
    <path d="M258 154V120M282 154V120" stroke="${INK}" stroke-width="4"/><rect x="260" y="120" width="20" height="38" fill="${GAS}"/>
    <rect x="250" y="14" width="40" height="62" rx="4" fill="#fff" stroke="${INK}" stroke-width="3"/>${veer(18, schijf)}
    <rect x="248" y="${n(schijf)}" width="44" height="7" rx="1.5" fill="#973825" stroke="${INK}"/>
    ${deel}${text(komma(r.p), 270, 236).replace('<text', '<text style="font-size:24px;font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:5px"')}
    <path d="M428 226V274L472 226V274Z" fill="#f3cf87" stroke="${INK}" stroke-width="2"/><rect x="438" y="239" width="24" height="22" fill="${GAS}"/>
    <rect x="445" y="${n(239 - klep)}" width="10" height="22" fill="#793121" stroke="${INK}"/><path d="M450 ${n(239 - klep)}V206" stroke="${INK}" stroke-width="3"/>
    <path d="M340 186H366M394 186H436M450 200V206" fill="none" stroke="${INK}" stroke-width="2" stroke-dasharray="5 4"/>
    ${[[380, 'PT'], [450, 'PC']].map(([x, naam]) => `<circle cx="${x}" cy="186" r="15" fill="#fff" stroke="${INK}" stroke-width="2"/>${text(naam, x, 191)}`).join('')}
    ${v.flow && loopt ? flow(IN, s, blue, 3) + (r.regel ? flow(UIT, s, blue, 1.5 + 4 * r.uitNu) : '') + (r.lift ? flow(OP, s, blue, 2) + flow(ZIJ, s, blue, 1.5 + 4 * r.lift) : '') : ''}
    ${label('Toevoer', 40, 222, 60, 240)}${label('Drukvat', 110, 338, 208, 296)}${label('Veer', 196, 32, 259, 40)}${label('Veiligheidsklep', 98, 104, 250, n(schijf + 4))}
    ${label('Drukmeter PT', 350, 150, 376, 172)}${label('Regelaar PC', 478, 164, 463, 180)}${label('Regelklep', 478, 312, 455, 262)}
    ${text(`meet ${komma(r.meting)}`, 380, 220)}${text(`doel ${p.doel}`, 474, 200, 'start')}${text('naar het proces', 626, 226, 'end')}${text('noodafvoer', 626, 122, 'end')}
    ${text(`tijdstap ${r.stap}`, 626, 346, 'end')}`;
}
