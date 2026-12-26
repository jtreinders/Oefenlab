// Detail: hoe gaat de warmte door een muur of een raam? Warmte is een pijl, lucht en gas zijn bolletjes die op hun plek blijven of rondgaan.
import { doorsnede } from './model.js';
const L = '#1d211c', MUUR = [150, 240, 360, 450], nl = (x, d = 0) => x.toLocaleString('nl-NL', { maximumFractionDigits: d }).replace(/\./g,'\u00a0');
const kleur = t => { const k = Math.max(0, Math.min(1, t / 20)); return `rgb(${Math.round(70 + 170 * k)},${Math.round(130 - 20 * k)},${Math.round(200 - 140 * k)})`; };
const pijl = (x0, x1, y, h, fase) => { const kop = Math.max(14, h * .55), n = 6; let s = ''; for (let i = 0; i < n; i++) { const k = (i + fase % 1) / n, x = x0 + 6 + (x1 - x0 - kop - 18) * k; s += `<path d="M${x} ${y - h / 2 + 1}l${Math.min(9, h / 2)} ${h / 2 - 1}l${-Math.min(9, h / 2)} ${h / 2 - 1}" fill="none" stroke="#fff" stroke-width="2" opacity="${(.9 - .5 * k).toFixed(2)}"/>`; } return `<path d="M${x0} ${y - h / 2}H${x1 - kop}V${y - h / 2 - 7}L${x1} ${y}L${x1 - kop} ${y + h / 2 + 7}V${y + h / 2}H${x0}Z" fill="#e8542f" stroke="${L}" stroke-width="1.5" opacity=".88"/>${s}`; };
const bol = (x, y, r, t) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r}" fill="${kleur(t)}" stroke="${L}" stroke-width="1"/>`;
const steen = (x, b) => { let s = ''; for (let r = 0; r < 7; r++) s += `<rect x="${x}" y="${30 + r * 25}" width="${b}" height="23" fill="#c98a63" stroke="${L}" stroke-width="1.5"/>`; return s; };
export function tekenDichtbij(deel, hoe, tijd) {
  const d = doorsnede(deel, hoe), h = d.flux * .55, y = 117; let lagen, x, tekst = '';
  if (deel === 'muur') {
    x = MUUR; const [a, b, c, e] = x; let lucht = '';
    if (hoe === 'zonder') for (let i = 0; i < 16; i++) { // lucht stijgt langs de warme kant en daalt langs de koude kant
      const H = 130, B = c - b - 36, om = 2 * (H + B); let p = ((i / 16 + tijd * .07) % 1) * om, px, py;
      if (p < H) { px = 0; py = H - p; } else if ((p -= H) < B) { px = p; py = 0; } else if ((p -= B) < H) { px = B; py = p; } else { px = B - (p - H); py = H; }
      lucht += bol(b + 18 + px, 52 + py, 5, d.t[2] + (d.t[3] - d.t[2]) * px / B);
    } else { for (let r = 0; r < 7; r++) for (let k = 0; k < 5; k++) { const cx = b + 13 + k * 23.5 + (r % 2) * 5, cy = 43 + r * 25; lucht += `<ellipse cx="${cx}" cy="${cy}" rx="10.500" ry="10" fill="#fff6cf" stroke="#c99a1e" stroke-width="1.5"/>` + bol(cx + Math.sin(tijd * 3 + r * 2 + k) * 2.5, cy + Math.cos(tijd * 2.6 + k * 3 + r) * 2.5, 3.6, d.t[2] + (d.t[3] - d.t[2]) * (k + .5) / 5); } }
    lagen = `${steen(a, b - a)}<rect x="${b}" y="30" width="${c - b}" height="173" fill="${hoe === 'met' ? '#f2d15c' : '#eef6fb'}" stroke="${L}" stroke-width="1.5"/>${lucht}${steen(c, e - c)}`;
    tekst = `<text x="${(b + c) / 2}" y="222" text-anchor="middle" class="dt">${hoe === 'met' ? 'spouw met vlokken' : 'spouw met lucht'}</text>`;
  } else if (hoe === 'zonder') { x = [290, 306]; lagen = `<rect x="290" y="30" width="16" height="173" fill="#bfe0ee" stroke="${L}" stroke-width="2"/>`; tekst = '<text x="298" y="222" text-anchor="middle" class="dt">één ruit</text>'; }
  else { x = [220, 236, 364, 380]; let gas = ''; for (let i = 0; i < 18; i++) gas += bol(250 + (i * .7549 % 1) * 102 + Math.sin(tijd * 1.4 + i * 2) * 4, 44 + (i * .5698 % 1) * 146 + Math.cos(tijd * 1.2 + i) * 4, 5.5, d.t[2] + (d.t[3] - d.t[2]) * (i * .7549 % 1));
    let terug = ''; for (const q of [60, 172]) terug += `<path d="M204 ${q}H232Q240 ${q} 240 ${q + 7}T232 ${q + 14}H186" fill="none" stroke="#e8542f" stroke-width="3" stroke-dasharray="7 5" stroke-dashoffset="${(-tijd * 18 % 12).toFixed(1)}"/><path d="M190 ${q + 8}L181 ${q + 14}L190 ${q + 20}" fill="none" stroke="#e8542f" stroke-width="3"/>`;
    lagen = `<rect x="236" y="30" width="128" height="173" fill="#f1f3fa" stroke="${L}"/>${gas}${[220, 364].map(q => `<rect x="${q}" y="30" width="16" height="173" fill="#bfe0ee" stroke="${L}" stroke-width="2"/>`).join('')}<path d="M238 31V202" stroke="#a86f00" stroke-width="4"/>${terug}`;
    tekst = '<text x="300" y="222" text-anchor="middle" class="dt">gas tussen twee ruiten</text>'; }
  // temperatuurlijn: vlak in de kamer en buiten, dalend door elke laag
  const px = [0, x[0] - 24, ...x, x.at(-1) + 24, 600], pt = [20, ...d.t.slice(0, 1), ...d.t.slice(1, -1), 0, 0], ty = t => 326 - t * 3.7;
  const punten = px.map((q, i) => `${q} ${ty(pt[i]).toFixed(1)}`).join('L');
  return `<rect width="600" height="236" fill="#fbead6"/><rect x="${x.at(-1)}" width="${600 - x.at(-1)}" height="236" fill="#d5e4f1"/>${lagen}
    ${pijl(x[0] - 74, x.at(-1) + 76, y, h, tijd * .8)}<text x="16" y="24" class="dt">binnen 20 °C</text><text x="586" y="24" text-anchor="end" class="dt">buiten 0 °C</text>${tekst}
    <rect y="236" width="600" height="110" fill="#fff"/>${x.map(q => `<path d="M${q} 236V336" stroke="#c9ced6" stroke-dasharray="4 4"/>`).join('')}<path d="M${punten}" fill="none" stroke="#b3261e" stroke-width="4" stroke-linejoin="round"/><text x="10" y="${ty(20) - 0 + 20}" class="dk">20 °C</text><text x="590" y="${ty(0) - 8}" text-anchor="end" class="dk">0 °C</text>`;
}
export const ZIN = {
  muur: { zonder: '<b>De lucht in de spouw gaat rond.</b> Hij wordt warm aan de binnenkant en stijgt. Aan de koude kant zakt hij weer. Zo brengt hij de warmte naar buiten. Dat heet <b>stroming</b>.', met: '<b>De lucht zit gevangen tussen de vlokken.</b> Hij kan niet meer rondgaan. Stilstaande lucht geleidt warmte heel slecht. Daarom gaat er veel minder warmte door de muur.' },
  glas: { zonder: '<b>Eén dunne ruit houdt bijna niets tegen.</b> Glas geleidt warmte goed. De ruit is van binnen ook koud, dus je voelt kou bij het raam.', met: '<b>Tussen de ruiten zit een gas dat bijna stilstaat</b> en warmte slecht geleidt. Een heel dun laagje metaal kaatst warmtestraling terug de kamer in.' }
};
export const cijfer = (deel, hoe) => { const d = doorsnede(deel, hoe); return `Door 1 m² gaat <b>${nl(d.flux)} watt</b> (U = ${nl(d.u, 2)}).`; };
