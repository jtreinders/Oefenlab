import {blue, orange, bolt, chart, flow, label, repeat, text, warmtekleur} from '../machines/beeld.js';
import {buitenwiel, ringwiel, n1} from '../transmissielab/tandwielbeeld.js';
import {naamOnder} from '../transmissielab/aandrijfbeeld.js';
import {W, KAMERS, POORT, huis, kamerhart, kamerhoek, kamerkoppel, druk, volume} from './wankelmodel.js';

const TAU = Math.PI * 2, INK = '#22354a', S = 1.27, X = 306, Y = 181;
// Het model ligt een kwartslag gedraaid in beeld: links de poorten, rechts de bougies. De rotor draait met de klok mee.
const plek = ([x, y]) => [X - S * y, Y + S * x], pad = p => 'M' + p.map(q => q.map(n1).join(' ')).join('L') + 'Z';
const boog = (van, tot, f, n = 40) => Array.from({length: n + 1}, (_, i) => f(van + (tot - van) * i / n));
/** Rotorflank tussen twee topveren: cirkelboog door de toppen en het midden van de flank. */
function flank(midden, a) {
  const d = W.R / 2, h = W.flank - d, k = W.R * Math.sqrt(3) / 2, r = (k * k + h * h) / (2 * h), hart = W.flank - r, b = Math.asin(k / r);
  return boog(-b, b, u => { const x = hart + r * Math.cos(u), y = r * Math.sin(u); return [midden[0] + x * Math.cos(a) - y * Math.sin(a), midden[1] + x * Math.sin(a) + y * Math.cos(a)]; }, 24);
}
const vulkleur = k => k.fase === 'Inlaat' ? '#cfe9f5' : k.fase === 'Uitlaat' ? '#cdbfb2' : warmtekleur(k.p * 14 + (k.brand || k.c > 540 ? 160 : 0), 0, 700);

export function wankelView(p, r, t, v) {
  if (v.overlay === 'Druk in de kamer') return chart('Stand van de as (graden)', 'Kamerdruk (bar)', [{name: 'Gekozen kamer', color: blue, points: boog(0, 1080, c => [c, druk(c, p.gas, r.lek)], 216)}], [r.volg.c, r.volg.p], {x: 1080, y: 50})
    + ['inlaat', 'compressie', 'arbeid', 'uitlaat'].map((n, i) => text(n, 146 + i * 125, 105)).join('');
  if (v.overlay === 'Koppel op de as') {
    const y = m => 200 - m * .27, x = g => 70 + g * 500 / 1080, lijn = f => boog(0, 1080, g => `${n1(x(g))},${n1(y(f(g)))}`, 216).join(' ');
    return `${[0, 360, 720, 1080].map(g => `<path d="M${x(g)} 50V310" stroke="#d7e2eb"/>${text(`${g}°`, x(g), 328)}`).join('')}<path d="M70 200H570M70 50V310" stroke="${INK}" stroke-width="2"/>${[-300, 300].map(m => text(m, 62, y(m) + 5, 'end')).join('')}${text('0', 62, 205, 'end')}
      ${KAMERS.map((_, k) => `<polyline points="${lijn(g => kamerkoppel(kamerhoek(g, k), p.gas, r.lek))}" fill="none" stroke="#8fa0b0" stroke-width="2" stroke-dasharray="5 4"/>`).join('')}
      <polyline points="${lijn(r.koppel)}" fill="none" stroke="${orange}" stroke-width="3.5"/><path d="M70 ${n1(y(r.gemiddeld))}H570" stroke="${blue}" stroke-width="2.5"/><circle cx="${n1(x(r.theta))}" cy="${n1(y(r.koppelNu))}" r="6" fill="#fff" stroke="${INK}" stroke-width="3"/>
      ${text('Koppel (Nm)', 70, 36, 'start')}${text('Stand van de as', 570, 350, 'end')}${text('oranje: samen · blauw: gemiddeld · grijs: per kamer', 330, 36)}`;
  }
  const th = r.theta * Math.PI / 180, hart = [W.e * Math.cos(th), W.e * Math.sin(th)], phi = th / 3;
  const kamers = r.kamers.map((k, i) => {
    const h = kamerhart(k.c), a0 = h - TAU / 6, a1 = h + TAU / 6, wand = boog(a0, a1, huis), rand = flank(hart, h);
    const punten = pad([...wand, ...rand.reverse()].map(plek));
    // Gasdeeltjes: aantal en plaats volgen de kamer. Vaste verhouding tussen wand en flank.
    const rij = rand.reverse(), vol = k.fase === 'Inlaat' ? k.c / 270 : k.fase === 'Uitlaat' ? 1 - (k.c - 810) / 270 : 1, n = Math.max(3, Math.round(20 * vol));
    const gas = v.flow ? repeat(n, j => { const u = (.06 + .88 * ((j * .618 + .07 * Math.sin(t * 2 + j)) % 1)), w = .25 + .5 * ((j * .414) % 1), A = wand[Math.round(u * 40)], B = rij[Math.round(u * 24)]; const q = plek([A[0] + (B[0] - A[0]) * w, A[1] + (B[1] - A[1]) * w]); const verbrand = k.c > 560; return `<circle cx="${n1(q[0])}" cy="${n1(q[1])}" r="2.5" fill="${verbrand ? '#8a5a4a' : j % 5 ? '#4d8fb8' : '#e8c65a'}" stroke="${INK}" stroke-width=".7"/>`; }) : '';
    const mid = plek(huis(h, 6)), vlam = k.brand ? (() => { const b = plek(huis(270 * Math.PI / 180, -8)); return `<ellipse cx="${n1(b[0] - 4)}" cy="${n1(b[1])}" rx="${n1(6 + 10 * k.brand)}" ry="${n1(12 + 58 * k.brand)}" fill="#ffd45e" opacity="${n1(.9 - .5 * k.brand)}"/>`; })() : '';
    return {svg: `<clipPath id="wkamer${i}"><path d="${punten}"/></clipPath><path d="${punten}" fill="${vulkleur(k)}" stroke="${INK}"/><g clip-path="url(#wkamer${i})">${vlam}</g>${gas}`, h, k};
  });
  const toppen = [0, 1, 2].map(i => { const a = phi + i * TAU / 3; return [hart[0] + W.R * Math.cos(a), hart[1] + W.R * Math.sin(a), a]; });
  const lichaam = r.kamers.flatMap(k => flank(hart, kamerhart(k.c)).map(q => [q, Math.atan2(q[1] - hart[1], q[0] - hart[0])])).sort((a, b) => a[1] - b[1]).map(a => plek(a[0]));
  const kuil = r.kamers.map(k => { const h = kamerhart(k.c), q = d => [hart[0] + (W.flank - 7) * Math.cos(h) - d * Math.sin(h), hart[1] + (W.flank - 7) * Math.sin(h) + d * Math.cos(h)]; const [a, b] = [plek(q(-24)), plek(q(24))]; return `<path d="M${a.map(n1).join(' ')}L${b.map(n1).join(' ')}" stroke="#7f95a6" stroke-width="7" stroke-linecap="round"/>`; }).join('');
  const [hx, hy] = plek(hart), draai = Math.PI / 2;
  const buiten = pad(boog(0, TAU, a => { const [x, y] = plek(huis(a, 24)); return [x, y]; }, 120)), binnen = pad(boog(0, TAU, a => plek(huis(a)), 160));
  const poort = naam => { const a = POORT[naam] * Math.PI / 180, q = plek(huis(a)), y = q[1]; return [q[0], y]; };
  const pi = poort('inlaat'), pu = poort('uitlaat'), kanaal = (q, vul) => `<path d="M${n1(q[0] + 8)} ${n1(q[1] - 13)}H70V${n1(q[1] + 13)}H${n1(q[0] + 8)}Z" fill="${vul}" stroke="${INK}" stroke-width="2"/>`;
  const [bx] = plek(huis(1.5 * Math.PI)), bougie = y => `<path d="M${n1(bx + 58)} ${y - 5}H${n1(bx + 30)}V${y - 8}H${n1(bx + 8)}V${y + 8}H${n1(bx + 30)}V${y + 5}H${n1(bx + 58)}Z" fill="url(#staal)" stroke="${INK}" stroke-width="1.4"/><path d="M${n1(bx + 8)} ${y}H${n1(bx + 1)}" stroke="${INK}" stroke-width="2.5"/>`;
  const vonk = r.kamers.some(k => k.c > 512 && k.c < 536);
  const stroomIn = r.kamers.some(k => k.fase === 'Inlaat'), wij = kamers[KAMERS.indexOf(p.kamer)], [mx, my] = plek([hart[0] + (W.flank - 21) * Math.cos(wij.h), hart[1] + (W.flank - 21) * Math.sin(wij.h)]);
  const letters = kamers.map(({h, k}) => { const [x, y] = plek([hart[0] + (W.flank - 21) * Math.cos(h), hart[1] + (W.flank - 21) * Math.sin(h)]); return `<circle cx="${n1(x)}" cy="${n1(y)}" r="10" fill="${k.naam === p.kamer ? orange : '#fff'}" stroke="${INK}" stroke-width="1.5"/><text x="${n1(x)}" y="${n1(y + 5)}" text-anchor="middle" style="fill:${k.naam === p.kamer ? '#fff' : INK}">${k.naam}</text>`; }).join('');
  return `<path fill-rule="evenodd" d="${buiten}${binnen}" fill="url(#gietwerk)" stroke="${INK}" stroke-width="2"/>
    ${boog(.12, TAU - .12, a => a, 17).filter(a => Math.abs(a - TAU * .75) > .3 && Math.abs(a - POORT.inlaat / 57.3) > .28 && Math.abs(a - POORT.uitlaat / 57.3) > .28).map(a => { const [x, y] = plek(huis(a, 12)); return `<circle cx="${n1(x)}" cy="${n1(y)}" r="6" fill="#a5d6e8" stroke="${INK}"/>`; }).join('')}
    ${kanaal(pi, '#dff1f9')}${kanaal(pu, '#d8cabd')}<path d="${binnen}" fill="#f4f8fb"/>${kamers.map(k => k.svg).join('')}
    ${v.flow && stroomIn ? flow(`M78 ${n1(pi[1])}H${n1(pi[0] + 4)}`, t * 1.4, blue, 3) : ''}${v.flow ? flow(`M${n1(pu[0] + 2)} ${n1(pu[1])}H78`, t * 1.4, orange, 3) : ''}
    ${bougie(Y - 24)}${bougie(Y + 24)}${vonk ? [Y - 24, Y + 24].map(y => `<path d="M${n1(bx + 2)} ${y - 7}l-7 5l4 2l-6 7" fill="none" stroke="#e8a317" stroke-width="3"/>`).join('') : ''}
    <path d="${pad(lichaam)}" fill="url(#staal)" stroke="${INK}" stroke-width="2"/>${kuil}
    ${ringwiel(hx, hy, 45 * S, 51, (th + Math.PI) / 3 - Math.PI / 51 + draai, n1(51 * S), '#c9d4dc')}
    <circle cx="${n1(hx)}" cy="${n1(hy)}" r="${n1(41 * S)}" fill="#dfe7ed" stroke="${INK}"/><circle cx="${n1(hx)}" cy="${n1(hy)}" r="${n1(37 * S)}" fill="#f3bd7c" stroke="${INK}" stroke-width="1.5"/>
    ${buitenwiel(X, Y, 30 * S, 34, draai, '#aebccb', 20 * S, false)}<circle cx="${X}" cy="${Y}" r="${n1(17 * S)}" fill="#f3bd7c" stroke="${INK}" stroke-width="2"/><path d="M${X} ${Y}L${n1(X + (hx - X) * 2.2)} ${n1(Y + (hy - Y) * 2.2)}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle cx="${X}" cy="${Y}" r="4" fill="${INK}"/>
    ${toppen.map(([x, y, a]) => { const [q, w] = [plek([x, y]), plek([x - 7 * Math.cos(a), y - 7 * Math.sin(a)])]; return `<path d="M${q.map(n1).join(' ')}L${w.map(n1).join(' ')}" stroke="${r.lek ? '#b3261e' : INK}" stroke-width="5"/>${r.lek && v.flow ? `<circle cx="${n1(q[0] + 5 * Math.sin(t * 9))}" cy="${n1(q[1] + 5 * Math.cos(t * 9))}" r="3" fill="${orange}"/>` : ''}`; }).join('')}${letters}
    ${label('Inlaatpoort', 8, 72, 96, pi[1])}${naamOnder('Uitlaatpoort', 8, 306, 96, pu[1])}${label('Bougie', 556, 104, bx + 44, Y - 24)}${label('Rotor', 520, 44, X + 24, Y - 58)}
    ${naamOnder('Topveer', 520, 340, ...plek(toppen.slice().sort((a, b) => plek(b)[1] - plek(a)[1])[0]))}${naamOnder('Vast tandwiel', 540, 306, X + 30, Y + 22)}${label('Excentrische as', 8, 24, X - 8, Y - 8)}
    ${text(`Kamer ${p.kamer}: ${r.volg.fase.toLowerCase()}`, 634, 226, 'end').replace('<text', '<text font-weight="700"')}${text(`${Math.round(r.volg.V)} cm³ · ${n1(r.volg.p).toLocaleString('nl-NL')} bar`, 634, 248, 'end')}`;
}
