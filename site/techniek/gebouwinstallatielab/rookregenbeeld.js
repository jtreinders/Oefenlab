import {blue, orange, green, chart, flow, label, pipe, repeat, text} from '../machines/beeld.js';
import {balans} from './verspreiding.js';

const INK = '#22354a', WATER = '#91d3e2', LUCHT = '#eef5fb', n = x => Math.round(x * 10) / 10;
const komma = (x, d = 2) => x.toLocaleString('nl-NL', {minimumFractionDigits: d, maximumFractionDigits: d});
const groot = (s, x, y) => text(s, x, y).replace('<text', '<text style="font-size:20px;font-weight:700;paint-order:stroke;stroke:#fff;stroke-width:5px"');

/** Plattegrond van twee kamers. Het aantal stippen hoort bij de hoeveelheid rook. */
export function rookView(p, r, t, v) {
  if (v.overlay === 'Verloop') {
    const reeks = f => Array.from({length: r.stap + 1}, (_, i) => [i, f(balans(p.deur / 100, 0, 0, i))]);
    return chart('Minuut', 'Rook (eenheden)', [{name: 'Kamer A', color: orange, points: reeks(q => q.a)}, {name: 'Kamer B', color: blue, points: reeks(q => q.b)}, {name: 'Samen', color: green, points: reeks(q => q.a + q.b)}], [r.stap, r.b], {x: 40, y: 10});
  }
  const kamer = (x, q) => `<rect x="${x}" y="60" width="256" height="240" fill="#354358" opacity="${n(q / 13 * 10) / 10}"/>` + repeat(Math.round(q * 12), i =>
    `<circle cx="${n(x + 10 + 236 * ((i * .7549 + .1 + .03 * Math.sin(t * 6 + i)) % 1))}" cy="${n(70 + 220 * ((i * .5698 + .1 + .03 * Math.cos(t * 5 + i * 2)) % 1))}" r="4" fill="#4a5568" stroke="#fff" stroke-width=".7"/>`);
  const hoek = p.deur * .9;
  return `<rect x="50" y="52" width="540" height="256" fill="${LUCHT}"/>${kamer(56, r.a)}${kamer(328, r.b)}
    <path d="M50 52H590V308H50Z" fill="none" stroke="${INK}" stroke-width="12"/><path d="M320 52V130M320 230V308" stroke="${INK}" stroke-width="14"/>
    <g transform="rotate(${-hoek} 320 130)"><rect x="315" y="130" width="10" height="100" fill="#b9793f" stroke="${INK}" stroke-width="1.5"/></g><circle cx="320" cy="130" r="5" fill="${INK}"/>
    <g><circle cx="110" cy="250" r="22" fill="#fff" stroke="${INK}" stroke-width="2"/>${r.stap < 10 ? `<path d="M110 266C92 262 96 246 106 236C106 246 112 244 112 232C126 244 130 262 110 266Z" fill="#ed722c" stroke="#9b3a12" stroke-width="1.5"/>` : text('uit', 110, 255)}</g>
    ${v.flow && r.wissel > .004 ? flow('M262 160H392', t * 3, '#7a2f12', 2 + 4 * r.wissel) + flow('M262 185H392', t * 3, '#7a2f12', 2 + 4 * r.wissel) : ''}
    ${groot(komma(r.a), 184, 110)}${groot(komma(r.b), 456, 110)}
    ${label('Kamer A', 70, 36, 90, 74)}${label('Kamer B', 500, 36, 520, 74)}${label('Deur', 350, 334, p.deur ? n(320 + 60 * Math.sin(hoek * Math.PI / 180)) : 320, n(130 + 60 * Math.cos(hoek * Math.PI / 180)))}${label('Rookbron', 70, 334, 104, 272)}${label('Scheidingswand', 250, 36, 320, 80)}
    ${text(`minuut ${r.stap}`, 626, 350, 'end')}`;
}

const RIOOL = 'M330 122H610', BODEM = 'M330 154H450V200', TANK = 'M306 164V', OVER = 'M356 216H378V300H610', REGEN = 'M206 94H226V138H282';
/** Schema van de weg van het regenwater. Elke pijl hoort bij het water van de laatste minuut. */
export function regenView(p, r, t, v) {
  if (v.overlay === 'Verloop') {
    const reeks = f => Array.from({length: r.stap + 1}, (_, i) => [i, 1000 * f(balans(0, p.regen, p.grond, i))]);
    const lijnen = [{name: 'In de buffer', color: blue, points: reeks(q => q.vat)}, {name: 'Op straat', color: orange, points: reeks(q => q.straat)}, {name: 'Buffer is vol', color: green, points: [[0, 1000], [40, 1000]]}];
    return chart('Minuut', 'Water (L)', lijnen, [r.stap, r.vat], {x: 40, y: Math.max(1, Math.ceil(r.straat / 1250)) * 1250});
  }
  const s = t * 3, d = L => n(1.8 + L / 28), peil = 326 - 114 * r.vat / 1000, nat = L => L > .01;
  const druppels = p.regen ? repeat(Math.round(p.regen / 4), i => { const x = 40 + 168 * ((i * .7549 + .1) % 1), y = 6 + 40 * ((i * .5698 + t * 2.2) % 1); return `<path d="M${n(x)} ${n(y)}v9" stroke="${blue}" stroke-width="2.4" stroke-linecap="round"/>`; }) : '';
  const plas = Math.min(1, r.straat / 1000);
  return `${druppels}<rect x="48" y="94" width="142" height="86" fill="#f6efe4" stroke="${INK}" stroke-width="3"/><path d="M28 94L119 48L210 94Z" fill="#a8674a" stroke="${INK}" stroke-width="3"/><rect x="72" y="118" width="34" height="30" fill="#cfe9f5" stroke="${INK}" stroke-width="2"/><rect x="132" y="126" width="28" height="54" fill="#8a6d4d" stroke="${INK}" stroke-width="2"/>
    <path d="M0 180H232" stroke="#6b8f4e" stroke-width="5"/>${pipe(REGEN, 12, '#dcf0f9')}${pipe(RIOOL, 14, '#dcf0f9')}${pipe(BODEM, 14, '#dcf0f9')}${pipe(TANK + '214', 14, '#dcf0f9')}
    <rect x="390" y="196" width="120" height="62" fill="#d9c5a0" stroke="none"/><rect x="402" y="200" width="96" height="42" fill="#fff" stroke="${INK}" stroke-width="2.5"/><rect x="404" y="${nat(r.bodemNu) ? 226 : 239}" width="92" height="${nat(r.bodemNu) ? 14 : 1}" fill="${WATER}"/>${repeat(5, i => `<path d="M${418 + i * 16} 200V242" stroke="${INK}" stroke-width="1.5" stroke-dasharray="4 3"/>`)}
    ${nat(r.bodemNu) && v.flow ? [420, 450, 480].map(x => flow(`M${x} 244V270`, s, blue, 2)).join('') : ''}
    ${pipe(OVER, 14, '#dcf0f9')}
    <path d="M240 206V330H354V206" fill="#fff" stroke="${INK}" stroke-width="5"/><rect x="243" y="${n(peil)}" width="108" height="${n(327 - peil)}" fill="${WATER}"/><path d="M243 212H351" stroke="#af471e" stroke-width="2" stroke-dasharray="5 4"/>
    <path d="M268 204V328" stroke="${INK}" stroke-width="2.5"/><rect x="254" y="${n(peil - 6)}" width="28" height="11" rx="5" fill="#ad4b17" stroke="${INK}"/>
    <rect x="282" y="108" width="48" height="58" rx="6" fill="url(#staal)" stroke="${INK}" stroke-width="2.5"/>
    <path d="M566 330H640" stroke="#6d7986" stroke-width="8"/>${plas ? `<ellipse cx="606" cy="324" rx="${n(8 + 24 * plas)}" ry="${n(2 + 3 * plas)}" fill="${WATER}" stroke="${blue}"/>` : ''}
    ${v.flow && r.stap ? (p.regen ? flow(REGEN, s, blue, d(r.perMinuut)) : '') + (nat(r.rioolNu) ? flow(RIOOL, s, blue, d(r.rioolNu)) : '') + (nat(r.bodemNu) ? flow(BODEM, s, blue, d(r.bodemNu)) : '') + (nat(r.vatNu + r.straatNu) ? flow(TANK + n(Math.max(196, peil - 4)), s, blue, d(r.vatNu + r.straatNu)) : '') + (nat(r.straatNu) ? flow(OVER, s, blue, d(r.straatNu)) : '') : ''}
    ${label('Dak 100 m²', 222, 40, 160, 66)}${label('Verdeler', 270, 88, 306, 110)}${label('Riool', 560, 90, 590, 116)}${label('Bodem', 524, 190, 494, 220)}${label('Buffer 1000 L', 100, 252, 246, 270)}${label('Vlotter', 130, 300, 256, n(peil))}${label('Overloop', 400, 340, 384, 304)}${label('Straat', 560, 278, 606, 322)}
    ${groot(`${Math.round(r.vat)} L`, 312, 282)}${text(`minuut ${r.stap}`, 4, 350, 'start')}`;
}
