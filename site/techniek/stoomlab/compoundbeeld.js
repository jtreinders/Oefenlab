import {blue, orange, chart, flow, label, repeat, text, warmtekleur, warmteschaal} from '../machines/beeld.js';
import * as K from './kern.js';
import {lus} from './compoundmodel.js';

const INK = '#22354a', L0 = 96, L1 = 228, LAP = 12, n = x => Math.round(x * 10) / 10, rad = g => g * Math.PI / 180;
const kleur = p => warmtekleur(K.kookpunt(p), 60, 200);
const komma = (x, d = 1) => n(x).toLocaleString('nl-NL', {minimumFractionDigits: d, maximumFractionDigits: d});
const stip = (x, y) => `<circle cx="${n(x)}" cy="${n(y)}" r="2.3" fill="#fff" stroke="${INK}" stroke-width=".9"/>`;

/** Eén cilinder met zuigerschuif. boven = de schuifkast ligt boven de cilinder; binnen = verse stoom komt in het midden van de schuif. */
function cilinder(c, {top, half, kast, boven, binnen, pin, puit, naam}, t, v) {
  const cy = top + half, zuiger = L0 + 16 + 100 * c.weg, u = (binnen ? -1 : 1) * c.schuif * LAP, kruk = 560, r = 50;
  const px = kruk - r * Math.cos(rad(c.theta)), py = cy - r * Math.sin(rad(c.theta)), kop = zuiger + 198;
  const deling = c.s.delta + (binnen ? -90 : 90), ex = kruk - c.s.E * LAP * Math.cos(rad(c.theta + deling)), ey = cy - c.s.E * LAP * Math.sin(rad(c.theta + deling));
  const pa = boven ? kast + 13 : top + 2 * half, pb = boven ? top : kast - 13;                 // kanaal tussen schuifkast en cilinder
  const poort = (x, kant) => `<rect x="${x}" y="${n(pa) - 1}" width="8" height="${n(pb - pa) + 2}" fill="${kleur(kant.p)}"/><path d="M${x} ${n(pa)}V${n(pb)}M${x + 8} ${n(pa)}V${n(pb)}" stroke="${INK}" stroke-width="1.6"/>`;
  const kopx = binnen ? [[L0, L0 + 8 + LAP], [L1 - 8 - LAP, L1]] : [[L0 - LAP, L0 + 8], [L1 - 8, L1 + LAP]];
  const buitenP = binnen ? puit : pin, middenP = binnen ? pin : puit, [a, b] = kopx.map(q => q.map(x => x + u));
  const gas = (x0, x1, kant) => { const aantal = Math.min(26, Math.max(2, Math.round(kant.p * (x1 - x0) * half / 800))); return repeat(aantal, i => stip(x0 + 4 + (x1 - x0 - 8) * ((i * .7549 + .1 + .05 * Math.sin(t * 5 + i)) % 1), cy - half + 5 + (2 * half - 10) * ((i * .5698 + .1 + .04 * Math.cos(t * 6 + i * 2)) % 1))); };
  const stroom = (x, kant) => { if (!v.flow || !['stoom', 'uitlaat'].includes(kant.fase)) return ''; const naar = (kant.fase === 'stoom') === boven; return flow(naar ? `M${x} ${n(pa) - 6}V${n(pb) + 7}` : `M${x} ${n(pb) + 6}V${n(pa) - 7}`, t * 2, INK, 2.4); };
  return `<rect x="${L0 - 8}" y="${top - 7}" width="${L1 - L0 + 16}" height="${2 * half + 14}" rx="4" fill="url(#gietwerk)" stroke="${INK}" stroke-width="2"/>
    <rect x="52" y="${kast - 20}" width="220" height="40" rx="5" fill="url(#gietwerk)" stroke="${INK}" stroke-width="2"/>${poort(L0, c.links)}${poort(L1 - 8, c.rechts)}
    <rect x="${L0}" y="${top}" width="${n(zuiger - 8 - L0)}" height="${2 * half}" fill="${kleur(c.links.p)}"/><rect x="${n(zuiger + 8)}" y="${top}" width="${n(L1 - zuiger - 8)}" height="${2 * half}" fill="${kleur(c.rechts.p)}"/>
    <rect x="60" y="${kast - 13}" width="204" height="26" fill="${kleur(buitenP)}"/><rect x="${n(a[1])}" y="${kast - 13}" width="${n(b[0] - a[1])}" height="26" fill="${kleur(middenP)}"/>
    <rect x="${n(a[0])}" y="${kast - 6}" width="${n(b[1] - a[0])}" height="12" fill="${kleur(buitenP)}" stroke="${INK}" stroke-width="1.6"/>
    ${[a, b].map(([q, w]) => `<path d="M${n(q)} ${kast - 13}H${n(w)}V${kast - 5}H${n(q)}ZM${n(q)} ${kast + 5}H${n(w)}V${kast + 13}H${n(q)}Z" fill="url(#staal)" stroke="${INK}" stroke-width="1.6"/>`).join('')}
    ${v.flow ? gas(L0, zuiger - 8, c.links) + gas(zuiger + 8, L1, c.rechts) : ''}${stroom(L0 + 4, c.links)}${stroom(L1 - 4, c.rechts)}
    <path d="M${n(b[1])} ${kast}H${n(290 + u)}L${n(ex)} ${n(ey)}" fill="none" stroke="${INK}" stroke-width="4.5" stroke-linejoin="round"/><path d="M${n(b[1])} ${kast}H${n(290 + u)}L${n(ex)} ${n(ey)}" fill="none" stroke="#b9c7d2" stroke-width="2" stroke-linejoin="round"/>
    <rect x="${n(zuiger - 8)}" y="${top}" width="16" height="${2 * half}" fill="url(#staal)" stroke="${INK}" stroke-width="1.8"/><path d="M${n(zuiger - 4)} ${top}v5m8-5v5M${n(zuiger - 4)} ${top + 2 * half}v-5m8 5v-5" stroke="${INK}" stroke-width="2"/>
    <rect x="${n(zuiger + 8)}" y="${cy - 4}" width="190" height="8" fill="url(#staal)" stroke="${INK}"/><rect x="${L1}" y="${cy - 9}" width="16" height="18" fill="#7f95a6" stroke="${INK}"/>
    <path d="M296 ${cy + 15}H426" stroke="#7f95a6" stroke-width="5"/>
    <circle cx="${kruk}" cy="${cy}" r="${r + 9}" fill="#dfe7ed" stroke="${INK}" stroke-width="2"/><circle cx="${n(ex)}" cy="${n(ey)}" r="6" fill="#f3bd7c" stroke="${INK}" stroke-width="1.5"/><circle cx="${kruk}" cy="${cy}" r="10" fill="url(#staal)" stroke="${INK}" stroke-width="2"/>
    <path d="M${n(kop)} ${cy}L${n(px)} ${n(py)}" stroke="${INK}" stroke-width="13" stroke-linecap="round"/><path d="M${n(kop)} ${cy}L${n(px)} ${n(py)}" stroke="#b9c7d2" stroke-width="9" stroke-linecap="round"/><rect x="${n(kop - 13)}" y="${cy - 12}" width="26" height="24" rx="3" fill="url(#staal)" stroke="${INK}" stroke-width="1.6"/><circle cx="${n(px)}" cy="${n(py)}" r="6" fill="#fff" stroke="${INK}" stroke-width="2"/>`;
}

export function compoundView(p, r, t, v) {
  if (v.overlay === 'pV-diagram') {
    const V = r.ratio * K.volLinks(180), H = lus(r.sH, r.ketel, r.pr), L = lus(r.sL, r.pr, r.pc, r.ratio);
    return chart('Volume links van de zuiger (L)', 'Druk (bar)', [{name: 'Hogedrukcilinder', color: orange, points: H}, {name: 'Lagedrukcilinder', color: blue, points: L}],
      [K.volLinks(r.theta), r.H.links.p], {x: Math.ceil(V), y: 16});
  }
  if (v.overlay === 'Temperatuurwisseling') {
    const y = T => 300 - (T - 40) * 1.5, staaf = (x, laag, hoog, naam, extra) => `<rect x="${x}" y="${n(y(hoog))}" width="112" height="${n(y(laag) - y(hoog))}" fill="url(#wisselkleur)" stroke="${INK}" stroke-width="1.5"/>${text(`${Math.round(hoog)} °C`, x + 56, n(y(hoog) - 8))}${text(`${Math.round(laag)} °C`, x + 56, n(y(laag) + 18))}${text(naam, x + 56, 336)}${text(`verschil ${Math.round(hoog - laag)} °C`, x + 56, n((y(hoog) + y(laag)) / 2 + 5)).replace('<text', '<text font-weight="700"')}${extra || ''}`;
    return `<defs><linearGradient id="wisselkleur" gradientUnits="userSpaceOnUse" x1="0" y1="${y(200)}" x2="0" y2="${y(60)}">${repeat(6, i => `<stop offset="${i / 5}" stop-color="${warmtekleur(200 - 28 * i, 60, 200)}"/>`)}</linearGradient></defs><path d="M70 40V316H600" fill="none" stroke="${INK}" stroke-width="2"/>${text('Stoomtemperatuur in de cilinder', 70, 28, 'start')}
      ${staaf(100, r.T.uit, r.T.ketel, 'Eén cilinder')}${staaf(300, r.T.receiver, r.T.ketel, 'Hoge druk')}${staaf(450, r.T.uit, r.T.receiver, 'Lage druk')}<path d="M246 44V316" stroke="#8fa0b0" stroke-dasharray="5 5"/>`;
  }
  const half = 24 * Math.sqrt(r.ratio), cL = 215 + half, buis = (d, p) => `<path d="${d}" fill="none" stroke="${INK}" stroke-width="28"/><path d="${d}" fill="none" stroke="${kleur(p)}" stroke-width="22"/>`;
  return `${buis('M12 115H58', r.ketel)}${buis('M12 188H58', r.pc)}
    ${cilinder(r.L, {top: 215, half, kast: 188, boven: true, binnen: true, pin: r.pr, puit: r.pc}, t, v)}
    ${cilinder(r.H, {top: 38, half: 24, kast: 115, boven: false, binnen: false, pin: r.ketel, puit: r.pr}, t, v)}
    <rect x="52" y="104" width="10" height="22" fill="${kleur(r.ketel)}"/><rect x="52" y="177" width="10" height="22" fill="${kleur(r.pc)}"/>
    <path d="M146 126V178M178 126V178" stroke="${INK}" stroke-width="3"/><rect x="147.5" y="126" width="29" height="51" fill="${kleur(r.pr)}"/>
    ${v.flow ? flow('M14 115H54', t * 2, INK) + flow('M54 188H16', t * 2, INK) + flow('M162 128V174', t * 2, INK) : ''}
    <path d="M622 62V${n(cL)}" stroke="#8fa0b0" stroke-width="2" stroke-dasharray="6 5"/><path d="M619 62H622M619 ${n(cL)}H622" stroke="#8fa0b0" stroke-width="2"/>
    ${label('Verse stoom', 6, 84, 26, 106)}${label('Condensor', 6, 250, 26, 197)}${label('Receiver', 200, 158, 170, 152)}${label('Hogedrukcilinder', 60, 20, 150, 40)}${label('Lagedrukcilinder', 60, 348, 150, n(212 + 2 * half))}
    ${label('Zuigerschuif', 330, 148, 232 + r.H.schuif * LAP, 122)}${label('Kruiskop', 330, 28, 310 + 100 * r.H.weg, 52)}${label('Kruk', 470, 20, n(560 - 50 * Math.cos(rad(r.theta))), n(62 - 50 * Math.sin(rad(r.theta))))}${label('Excentriek', 400, 186, 560, n(cL))}
    ${text('één as, krukken', 634, 144, 'end')}${text('90° verdraaid', 634, 164, 'end')}
    ${text(`${komma(r.ketel, 0)} bar`, 12, 144, 'start')}${text(`${komma(r.pr)} bar`, 272, 158, 'start')}${text(`${komma(r.pc)} bar`, 12, 168, 'start')}`;
}
