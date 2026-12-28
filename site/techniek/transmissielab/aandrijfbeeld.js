import {blue, orange, bearing, bolt, chart, flow, label, repeat, shaft, text} from '../machines/beeld.js';
import {planeetbeeld, n1} from './tandwielbeeld.js';
import {CVT, OPSCHAKELEN, SIMPSON, filmdruk, glijlager, versterking} from './aandrijfmodel.js';

const TAU = Math.PI * 2, INK = '#22354a';
export const IN = '#8fc3e0', UIT = '#f3bd7c', STIL = '#c3ccd4', LOS = '#eef2f5', OLIE = '#f3d27a';
const nl = (x, d = 0) => x.toLocaleString('nl-NL', {maximumFractionDigits: d, useGrouping: false});
const legenda = (x, y, delen) => delen.map(([kleur, naam], i) => `<rect x="${x}" y="${y + i * 23 - 12}" width="16" height="14" rx="3" fill="${kleur}" stroke="${INK}"/>${text(naam, x + 23, y + i * 23, 'start')}`).join('');
/** Draaiend cilindervlak van opzij: merktekens schuiven over de voorkant. omw = aantal omwentelingen (met teken). */
const trommel = (x, y, b, r, omw, vul, n = 7) => `<rect x="${n1(x)}" y="${n1(y - r)}" width="${b}" height="${n1(2 * r)}" rx="2" fill="${vul}" stroke="${INK}" stroke-width="1.5"/>`
  + Array.from({length: n}, (_, i) => TAU * (i / n + omw)).filter(a => Math.sin(a) > .12).map(a => `<path d="M${n1(x + 2)} ${n1(y - r * .97 * Math.cos(a))}h${n1(b - 4)}" stroke="${INK}" stroke-width="1.5" opacity=".55"/>`).join('');

/** Naam onder het onderdeel: de lijn komt aan de bovenkant van de tekst aan. */
export const naamOnder = (naam, x, y, px, py, align = 'start') => `<g class="machine-label"><path d="M${n1(px)} ${n1(py)} L${align === 'start' ? x + 14 : align === 'end' ? x - 14 : x} ${y - 14}" stroke="#526982" stroke-width="1.2"/><circle cx="${n1(px)}" cy="${n1(py)}" r="2.6" fill="#22354a"/><text x="${x}" y="${y}" text-anchor="${align}">${naam}</text></g>`;

/* ---------- planeetwielstel ---------- */
const rolkleur = rol => ({in: IN, uit: UIT, vast: STIL})[rol];
export function planeetView(p, r, t, v) {
  if (v.overlay === 'Hefboomdiagram') return hefboom(r);
  const w = t * .5, hoek = naam => TAU * w * r.n[naam] / p.rpm;
  const kleur = {zon: rolkleur(r.rol.zon), ring: rolkleur(r.rol.ring), drager: rolkleur(r.rol.drager)};
  const vast = r.rol.ring === 'vast' ? repeat(6, i => `<path transform="rotate(${30 + i * 60} 200 181)" d="M186 10h28l-4 14h-20Z" fill="url(#snede)" stroke="${INK}" stroke-width="1.5"/>`) : '';
  const balk = (naam, titel, y) => { const u = r.n[naam] / p.rpm * 70, x = 505;
    return `${text(titel, 416, y - 16, 'start')}<path d="M${x} ${y - 8}v22" stroke="${INK}" stroke-width="2"/><rect x="${n1(Math.min(x, x + u))}" y="${y - 3}" width="${n1(Math.abs(u))}" height="12" fill="${kleur[naam]}" stroke="${INK}"/>${text(`${nl(r.n[naam])}`, 632, y + 9, 'end')}`; };
  return vast + planeetbeeld(200, 181, 132, r.zz, r.zr, hoek('zon'), hoek('drager'), kleur)
    + (r.rol.zon === 'vast' ? bolt(200, 181, 9) : r.rol.drager === 'vast' ? `<g>${repeat(3, i => { const a = -Math.PI / 2 + i * TAU / 3, d = 132 * (r.zz + r.zp) / r.zr; return bolt(200 + d * Math.cos(a), 181 + d * Math.sin(a), 7); })}</g>` : '')
    + text('Toerental (omw/min)', 416, 78, 'start') + balk('zon', 'Zonnewiel', 118) + balk('drager', 'Drager', 172) + balk('ring', 'Ringwiel', 226)
    + legenda(416, 280, [[IN, 'aangedreven'], [UIT, 'gaat naar de uitgang'], [STIL, 'wordt vastgehouden']])
    + label('Zonnewiel', 24, 26, 200 - 11, 181 - 15) + naamOnder('Planeetwiel', 24, 350, 200 - 132 * (r.zz + r.zp) / r.zr * .87, 181 + 132 * (r.zz + r.zp) / r.zr * .5)
    + label('Ringwiel', 392, 26, 200 + 104, 181 - 98, 'end') + naamOnder('Drager', 392, 350, 200 + 26, 181 + 132 * (r.zz + r.zp) / r.zr * .5, 'end');
}
function hefboom(r) {
  // Afstand zon–drager : drager–ring = zr : zz. Dan liggen de drie toerentallen altijd op één rechte lijn.
  const x0 = 120, b = 400, plek = {zon: x0, drager: x0 + b * r.zr / (r.zz + r.zr), ring: x0 + b};
  const top = Math.max(...Object.values(r.n).map(Math.abs)), y = n => 176 - n / top * 108;
  return `<path d="M88 176H552" stroke="${INK}" stroke-width="2"/>${text('0', 76, 181, 'end')}`
    + Object.entries(plek).map(([naam, x]) => `<path d="M${n1(x)} 60V292" stroke="#9fb0bd" stroke-width="2" stroke-dasharray="4 4"/>`).join('')
    + `<path d="M${plek.zon} ${n1(y(r.n.zon))}L${plek.ring} ${n1(y(r.n.ring))}" stroke="${blue}" stroke-width="4"/>`
    + Object.entries(plek).map(([naam, x]) => { const yy = y(r.n[naam]); return `<circle cx="${n1(x)}" cy="${n1(yy)}" r="8" fill="${rolkleur(r.rol[naam])}" stroke="${INK}" stroke-width="2"/>${text(nl(r.n[naam]), x + 14, yy - 12, 'start')}${text({zon: 'Zonnewiel', drager: 'Drager', ring: 'Ringwiel'}[naam], x, 314)}`; }).join('')
    + text('Toerental (omw/min)', 88, 38, 'start') + text('De drie toerentallen liggen altijd op één rechte lijn.', 320, 346);
}

/* ---------- koppelomvormer ---------- */
const lus = (x, y, rx, ry, a) => [x + rx * Math.cos(a), y - ry * Math.sin(a)];
export function omvormerView(p, r, t, v) {
  if (v.overlay === 'Schoepen uitgerold') return omvormerSchoepen(p, r, t, v);
  if (v.overlay === 'Grafiek') {
    const lijn = f => Array.from({length: 49}, (_, i) => [i * 2, f(i * 2 / 100)]);
    return chart('Snelheidsverhouding turbine : pomp (%)', 'Koppelversterking (−) en rendement (−)', [
      {name: 'Koppelversterking', color: blue, points: lijn(versterking)}, {name: 'Rendement', color: orange, points: lijn(s => s * versterking(s))}
    ], r.dicht ? [100, 1] : [r.sr * 100, r.K], {x: 100, y: 2.5});
  }
  const y0 = 186, cx = 292, R = 92, w = t * .9, wt = w * r.sr, ws = w * r.leidwiel / p.pomp;
  // Eén helft (s = −1 boven de as, +1 eronder): schoepen van pomp en turbine, met de ring van olie ertussen.
  const helft = s => {
    const y = y0 + s * R, B = 60, H = 62;
    const schelp = (kant, vul) => `<path d="M${cx + kant * 5} ${y - H}A${B} ${H} 0 0 ${kant > 0 ? 1 : 0} ${cx + kant * 5} ${y + H}V${y + 24}A${24} ${24} 0 0 ${kant > 0 ? 0 : 1} ${cx + kant * 5} ${y - 24}Z" fill="${vul}" stroke="${INK}" stroke-width="2"/>`;
    const schoep = (kant, omw) => Array.from({length: 10}, (_, i) => Math.cos(TAU * (i / 10 + omw))).map((c, i) => `<path d="M${n1(cx + kant * (12 + 9 * (c + 1)))} ${y - H + 7}Q${n1(cx + kant * (44 + 6 * c))} ${y} ${n1(cx + kant * (12 + 9 * (c + 1)))} ${y + H - 7}" fill="none" stroke="${INK}" stroke-width="1.2" opacity="${n1(.35 + .4 * Math.abs(c))}"/>`).join('');
    const vaste = `<path d="M${cx - 15} ${y - s * 26}L${cx + 15} ${y - s * 26}L${cx + 10} ${y - s * 58}H${cx - 10}Z" fill="${r.leidwiel ? LOS : STIL}" stroke="${INK}" stroke-width="2"/>`
      + Array.from({length: 7}, (_, i) => TAU * (i / 7 + ws)).filter(a => Math.sin(a) > .1).map(a => `<path d="M${cx - 9 + 9 * Math.cos(a)} ${y - s * 29}l8 ${-s * 26}" stroke="${INK}" stroke-width="1.6"/>`).join('');
    // Olie: naar buiten in de pomp (rechts), naar binnen in de turbine (links), door het leidwiel terug.
    const n = 13, tempo = r.dicht ? 0 : .28 + .5 * (1 - r.sr);
    const olie = v.flow && !r.dicht ? repeat(n, i => { const f = i / n + t * tempo, [x, yy] = lus(cx, y, 40, 41, -s * TAU * f); return `<circle cx="${n1(x)}" cy="${n1(yy)}" r="4" fill="${x > cx ? IN : UIT}" stroke="${INK}"/>`; }) : '';
    return `<ellipse cx="${cx}" cy="${y}" rx="${B + 3}" ry="${H + 2}" fill="${OLIE}" opacity=".5"/>${schelp(1, IN)}${schelp(-1, UIT)}${schoep(1, w)}${schoep(-1, wt)}${vaste}${olie}`;
  };
  const dichtX = r.dicht ? 194 : 203;
  return `<path d="M178 ${y0 - 160}Q178 ${y0 - 166} 186 ${y0 - 166}H352Q372 ${y0 - 160} 372 ${y0 - 120}V${y0 - 30}H440V${y0 - 20}H362V${y0 - 118}Q360 ${y0 - 152} 346 ${y0 - 156}H190V${y0 - 13}H178Z" fill="url(#snede)" stroke="${INK}" stroke-width="2"/>
    <path d="M178 ${y0 + 160}Q178 ${y0 + 166} 186 ${y0 + 166}H352Q372 ${y0 + 160} 372 ${y0 + 120}V${y0 + 30}H440V${y0 + 20}H362V${y0 + 118}Q360 ${y0 + 152} 346 ${y0 + 156}H190V${y0 + 13}H178Z" fill="url(#snede)" stroke="${INK}" stroke-width="2"/>
    ${helft(-1)}${helft(1)}
    <path d="M${dichtX} ${y0 - 146}h9V${y0 + 146}h-9Z" fill="${r.dicht ? UIT : LOS}" stroke="${INK}" stroke-width="1.6"/><path d="M${dichtX - 4} ${y0 - 146}h4v34h-4ZM${dichtX - 4} ${y0 + 112}h4v34h-4Z" fill="#7b5a3a" stroke="${INK}"/>
    <path d="M212 ${y0 - 14}H236V${y0 - 40}H226V${y0 - 60}M212 ${y0 + 14}H236V${y0 + 40}H226V${y0 + 60}" fill="none" stroke="${INK}" stroke-width="7"/>
    ${trommel(80, y0, 98, 24, w, IN)}${trommel(204, y0, 332, 12, wt, UIT)}
    <path d="M282 ${y0 - 34}h20v20h-20ZM282 ${y0 + 14}h20v20h-20Z" fill="${r.leidwiel ? LOS : STIL}" stroke="${INK}" stroke-width="1.6"/>${bolt(292, y0 - 24, 5)}${bolt(292, y0 + 24, 5)}
    <path d="M302 ${y0 - 18}H470V${y0 - 13}H302ZM302 ${y0 + 13}H470V${y0 + 18}H302Z" fill="${STIL}" stroke="${INK}"/><path d="M470 ${y0 - 60}h16v120h-16Z" fill="url(#snede)" stroke="${INK}" stroke-width="2"/><path d="M468 ${y0 - 12}h20v24h-20Z" fill="${UIT}" stroke="${INK}"/>
    ${text('van de motor', 82, y0 - 34, 'start')}${text('naar de bak', 500, y0 - 24, 'start')}
    ${label('Pomp', 440, 52, 340, y0 - 104)}${label('Turbine', 40, 60, 246, y0 - 100)}${naamOnder('Leidwiel', 440, 322, 296, y0 + 46)}${label('Vrijloop', 440, 96, 292, y0 - 24)}${naamOnder('Overbruggingskoppeling', 172, 300, dichtX + 4, y0 + 128, 'end')}
    ${text(r.dicht ? 'Koppeling dicht: alles draait als één geheel' : 'Olie: pomp → turbine → leidwiel', 636, 354, 'end')}`;
}
/** Schoepenrijen plat uitgerold. f(u) is de hartlijn van een schoep (u = 0 bij de intrede). De olie volgt dezelfde lijn tussen twee schoepen. */
const RIJEN = [
  {x: 60, b: 110, naam: 'Pomp', f: u => 14 - 30 * u ** 1.4},
  {x: 210, b: 120, naam: 'Turbine', f: u => 34 * u * u - 34 * u + 16 * u ** 3},
  {x: 370, b: 110, naam: 'Leidwiel', f: u => 40 * u - 48 * u * u - 8 * u ** 4}
];
const STEEK = 40, BOVEN = 54, HOOG = 248;
function omvormerSchoepen(p, r, t, v) {
  const snel = 86 * .6, U = [snel, snel * r.sr, snel * r.leidwiel / p.pomp], kleur = [IN, UIT, r.leidwiel ? LOS : STIL], tijd = t;
  const blad = f => { const q = Array.from({length: 13}, (_, i) => i / 12); return q.map(u => [u, f(u) - 3.2 * Math.sin(Math.PI * u) - .8]).concat(q.reverse().map(u => [u, f(u) + 3.2 * Math.sin(Math.PI * u) + .8])); };
  const rijen = RIJEN.map((rij, j) => `<clipPath id="uitgerold${j}"><rect x="${rij.x}" y="${BOVEN}" width="${rij.b}" height="${HOOG}"/></clipPath><rect x="${rij.x}" y="${BOVEN}" width="${rij.b}" height="${HOOG}" fill="#fbf5e2" stroke="${INK}"/><g clip-path="url(#uitgerold${j})">${repeat(10, i => { const y = BOVEN - 60 + ((i * STEEK - U[j] * tijd) % 400 + 400) % 400; return `<path d="M${blad(rij.f).map(([u, dy]) => `${n1(rij.x + 5 + u * (rij.b - 10))} ${n1(y + dy)}`).join('L')}Z" fill="${kleur[j]}" stroke="${INK}" stroke-width="1.5"/>`; })}</g>`).join('');
  // Een druppel zit in elke rij midden tussen twee schoepen en schuift met die rij mee. Tussen de rijen steekt hij recht over.
  const vx = r.dicht ? 0 : 60 + 70 * (1 - r.sr), midden = (j, y, op) => { const nul = BOVEN - 60 - U[j] * op + STEEK / 2; return nul + Math.round((y - nul) / STEEK) * STEEK; };
  const baan = (start, y0) => { let y = y0, nu = start, uit = []; RIJEN.forEach((rij, j) => { const m = midden(j, y - rij.f(0), nu), duur = rij.b / vx; uit.push({x: rij.x, b: rij.b, van: nu, duur, y: m, j}); y = m + rij.f(1) - U[j] * duur; const gat = ((RIJEN[j + 1]?.x ?? 530) - rij.x - rij.b) / vx; uit.push({x: rij.x + rij.b, b: gat * vx, van: nu + duur, duur: gat, recht: y}); nu += duur + gat; }); return uit; };
  const olie = v.flow && vx ? repeat(9, k => repeat(4, q => {
    const interval = .55, start = Math.floor(tijd / interval) * interval - k * interval, weg = baan(start, 120 + q * STEEK * 1.6), i = weg.findIndex(d => tijd >= d.van && tijd < d.van + d.duur); if (i < 0) return '';
    const d = weg[i], u = (tijd - d.van) / d.duur, x = d.x + u * d.b, na = weg[i + 1], y = d.recht === undefined ? d.y + RIJEN[d.j].f(u) - U[d.j] * u * d.duur : na ? d.recht + (na.y + RIJEN[na.j].f(0) - d.recht) * u : d.recht - 20 * u;
    return y > BOVEN + 4 && y < BOVEN + HOOG - 4 ? `<circle cx="${n1(x)}" cy="${n1(y)}" r="5" fill="${blue}" stroke="#fff" stroke-width="1.5"/>` : ''; })) : '';
  const n = [p.pomp, r.turbine, r.leidwiel];
  return rijen + olie + RIJEN.map((rij, j) => { const x = rij.x + rij.b / 2; return text(rij.naam, x, 24) + text(`${nl(n[j])} omw/min`, x, 44) + (n[j] > 5 ? `<path d="M${x} 332V310" stroke="${blue}" stroke-width="3" marker-end="url(#pijl)"/>` : text('staat stil', x, 326)); }).join('')
    + (r.dicht ? '' : `<path d="M494 ${r.leidwiel ? 190 : 206}L560 ${r.leidwiel ? 180 : 160}" stroke="${blue}" stroke-width="3" marker-end="url(#pijl)"/>` + text('naar de pomp', 572, 146))
    + text(r.dicht ? 'Koppeling dicht: er stroomt bijna geen olie rond.' : r.leidwiel ? 'De olie raakt het leidwiel van achteren: het draait vrij mee.' : 'Het leidwiel buigt de olie om. Die komt met de draairichting mee in de pomp.', 320, 354);
}

/* ---------- automaat ---------- */
export function automaatView(p, r, t, v) {
  if (v.overlay === 'Schakellijnen') {
    const lijn = f => Array.from({length: 20}, (_, i) => [f(5 + i * 5), 5 + i * 5]);
    return chart('Snelheid (km/h)', 'Gaspedaal (%)', [{name: 'van 1 naar 2', color: blue, points: lijn(OPSCHAKELEN[0])}, {name: 'van 2 naar 3', color: orange, points: lijn(OPSCHAKELEN[1])}], [Math.min(p.snelheid, 140), p.gas], {x: 140, y: 100});
  }
  const top = Math.max(1, ...[r.ingaand, r.uit, r.zon, r.ring1, r.drager2].map(Math.abs)), w = n => t * .55 * n / top, op = k => r.aan.includes(k);
  const stil = n => Math.abs(n) < 1;
  if (v.overlay === 'Planeetwielen') {
    const zonkleur = op('K2') ? IN : stil(r.zon) ? STIL : LOS;
    const stel = (x, drager, kleur, titel, regel) => planeetbeeld(x, 182, 112, SIMPSON.zon, SIMPSON.ring, TAU * w(r.zon), TAU * w(drager), kleur) + text(titel, x, 26) + text(regel, x, 344);
    return stel(160, r.uit, {zon: zonkleur, drager: UIT, ring: op('K1') ? IN : LOS}, 'Voorste stel', 'Drager → uitgang')
      + stel(480, r.drager2, {zon: zonkleur, drager: op('B2') ? STIL : LOS, ring: UIT}, 'Achterste stel', 'Ringwiel → uitgang')
      + text(r.trap, 320, 60) + `<path d="M292 182H348" stroke="${INK}" stroke-width="3" stroke-dasharray="5 4"/>` + text('zelfde zonnewielas', 320, 330);
  }
  // Halve doorsnede boven de as, gespiegeld eronder. r = afstand tot de as. Elke verbinding hoort bij één draaiend geheel.
  const y = 176, mes = (d, vul) => `<path d="${d}" stroke="${INK}" stroke-width="9" fill="none"/><path d="${d}" stroke="${vul}" stroke-width="6" fill="none"/>`;
  const cil = (x1, x2, q, vul) => mes(`M${x1} ${y - q}H${x2}M${x1} ${y + q}H${x2}`, vul), schijf = (x, q1, q2, vul) => mes(`M${x} ${y - q1}V${y - q2}M${x} ${y + q1}V${y + q2}`, vul);
  const blok = (x, b, q1, q2, vul) => [y - q2, y + q1].map(yy => `<rect x="${x}" y="${yy}" width="${b}" height="${q2 - q1}" fill="${vul}" stroke="${INK}" stroke-width="1.4"/>`).join('');
  const merken = (x, b, q1, q2, omw) => Array.from({length: 14}, (_, i) => TAU * (i / 14 + omw)).filter(a => Math.sin(a) > .05).map(a => -q2 * Math.cos(a)).filter(q => Math.abs(q) > q1 + 2 && Math.abs(q) < q2 - 2).map(q => `<path d="M${x + 2} ${n1(y + q)}h${b - 4}" stroke="${INK}" stroke-width="1.7"/>`).join('');
  // Dichte platen raken elkaar. Open platen hebben spleten.
  const platen = (x, q1, q2, naam) => { const d = op(naam) ? 5 : 7.5; return repeat(6, i => blok(n1(x + i * d), 4, q1 + (i % 2 ? 0 : 3), q2 - (i % 2 ? 3 : 0), i % 2 ? '#8a6540' : '#dfe7ed')); };
  const naam = (k, x, yy) => `<rect x="${x - 17}" y="${yy - 16}" width="34" height="22" rx="6" fill="${op(k) ? orange : '#fff'}" stroke="${INK}"/><text x="${x}" y="${yy}" text-anchor="middle" style="fill:${op(k) ? '#fff' : INK}">${k}</text>`;
  const zonK = op('K2') ? IN : stil(r.zon) ? STIL : LOS, ringK = op('K1') ? IN : LOS, dragK = op('B2') ? STIL : LOS;
  const stel = (x, ring, ringV, planeet) => blok(x, 46, 88, 104, ringV) + merken(x, 46, 88, 104, w(ring)) + blok(x + 4, 38, 52, 86, '#e6edf2') + merken(x + 4, 38, 52, 86, w(planeet)) + blok(x, 46, 22, 50, zonK) + merken(x, 46, 22, 50, w(r.zon));
  const band = op('B1') ? 123 : 128;
  return `<path d="M104 ${y - 146}H540V${y - 158}H92V${y - 14}H104ZM104 ${y + 146}H540V${y + 158}H92V${y + 14}H104ZM528 ${y - 146}h12V${y - 14}h-12ZM528 ${y + 146}h12V${y + 14}h-12Z" fill="url(#snede)" stroke="${INK}" stroke-width="2"/>
    ${trommel(20, y, 216, 11, w(r.ingaand), IN, 6)}
    ${schijf(150, 12, 84, IN)}${cil(147, 198, 84, IN)}${platen(156, 88, 114, 'K2')}
    ${cil(152, 379, 118, zonK)}${schijf(376, 20, 118, zonK)}${cil(300, 466, 20, zonK)}
    ${schijf(214, 12, 58, IN)}${cil(211, 264, 58, IN)}${platen(222, 62, 92, 'K1')}${cil(222, 302, 96, ringK)}
    ${schijf(288, 10, 72, UIT)}${cil(285, 356, 69, UIT)}${stel(302, r.ring1, ringK, r.uit - (r.zon - r.uit) * 2)}
    ${schijf(402, 66, 124, dragK)}${cil(399, 446, 121, dragK)}${cil(399, 476, 69, dragK)}${platen(408, 126, 145, 'B2')}
    ${stel(418, r.uit, UIT, r.drager2 - (r.zon - r.drager2) * 2)}${cil(464, 489, 96, UIT)}${schijf(486, 10, 99, UIT)}
    ${trommel(285, y, 335, 8, w(r.uit), UIT, 6)}
    ${blok(236, 62, band, band + 7, op('B1') ? orange : '#dfe7ed')}<path d="M262 ${y - band - 7}V${y - 146}M262 ${y + band + 7}V${y + 146}" stroke="${INK}" stroke-width="5"/>
    ${naam('K2', 128, y - 96)}${naam('K1', 194, y - 82 + 42)}${naam('B1', 212, y - 128)}${naam('B2', 466, y - 128)}
    ${text('ingang', 46, y - 26)}${text('uitgang', 592, y - 26)}
    ${text(r.trap, 634, 34, 'end')}${text(r.aan.length ? `${r.aan.join(' + ')} dicht` : 'alles open', 634, 350, 'end')}
    ${naamOnder('Zonnewiel', 556, 300, 456, y + 36)}${naamOnder('Voorste stel', 290, 351, 325, y + 96, 'middle')}${naamOnder('Achterste stel', 440, 351, 441, y + 96, 'middle')}${naamOnder('Huis', 100, 351, 130, y + 152)}`;
}

/* ---------- traploze transmissie ---------- */
export function cvtView(p, r, t, v) {
  if (v.overlay === 'Toerental en snelheid') return cvtGrafiek(p, r);
  const C = 197, x1 = 208, x2 = x1 + C, m = C / CVT.as, yb = 102, r1 = r.r1 * m, r2 = r.r2 * m, w = TAU * t * .45;
  const g = Math.asin((r2 - r1) / C), nx = Math.sin(g), ny = Math.cos(g);
  const rand = 78 * m;
  // Zijaanzicht: de band loopt om de lopende straal. De stand van de band volgt de weg s langs dezelfde lijn.
  const L = {recht: C * Math.cos(g), b1: r1 * (Math.PI - 2 * g), b2: r2 * (Math.PI + 2 * g)}, tot = 2 * L.recht + L.b1 + L.b2;
  const plek = s0 => { let s = ((s0 % tot) + tot) % tot;
    if (s < L.recht) { const f = s / L.recht; return [x1 - nx * r1 + (C - nx * (r2 - r1)) * f, yb - ny * r1 + (-ny * (r2 - r1)) * f]; } s -= L.recht;
    if (s < L.b2) { const a = -Math.PI / 2 - g + s / r2; return [x2 + r2 * Math.cos(a), yb + r2 * Math.sin(a)]; } s -= L.b2;
    if (s < L.recht) { const f = s / L.recht; return [x2 - nx * r2 + (-C + nx * (r2 - r1)) * f, yb + ny * r2 - ny * (r2 - r1) * f]; } s -= L.recht;
    const a = Math.PI / 2 + g + s / r1; return [x1 + r1 * Math.cos(a), yb + r1 * Math.sin(a)]; };
  const band = 'M' + Array.from({length: 121}, (_, i) => plek(i / 120 * tot).map(n1).join(' ')).join('L') + 'Z';
  const schijf = (x, hoek, vul, h2) => `<circle cx="${x}" cy="${yb}" r="${n1(rand)}" fill="${vul}" stroke="${INK}" stroke-width="2"/><g transform="translate(${x} ${yb}) rotate(${n1(hoek * 360 / TAU)})">${repeat(3, i => `<path d="M12 0H${n1(rand - 4)}" transform="rotate(${i * 120})" stroke="${INK}" stroke-width="1.5" opacity=".5"/>`)}</g>`;
  // Bovenaanzicht: van elke poelie staat één schijf vast en schuift de andere. t = helling van de flank.
  const tan = .17, B = 30, y0 = 285, dy = (h) => h * tan;
  const midden = y0 - dy(r1 - 64), ys1 = midden - B / 2 + dy(r1), ys2 = midden + B / 2 - dy(r2);
  const kegel = (x, y, kant, los, omw, vul) => `<path d="M${x - rand} ${n1(y + kant * dy(rand))}L${x - 14} ${n1(y + kant * dy(14))}H${x + 14}L${x + rand} ${n1(y + kant * dy(rand))}V${n1(y + kant * (dy(rand) + 10))}H${x + 16}V${n1(y + kant * 36)}H${x - 16}V${n1(y + kant * (dy(rand) + 10))}H${x - rand}Z" fill="${vul}" stroke="${INK}" stroke-width="1.6"/>`
    + Array.from({length: 7}, (_, i) => TAU * (i / 7) + omw).filter(a => Math.sin(a) > .1).map(a => `<path d="M${n1(x - rand * Math.cos(a))} ${n1(y + kant * (dy(rand * Math.abs(Math.cos(a))) + 1))}V${n1(y + kant * (dy(rand) + 9))}" stroke="${INK}" stroke-width="1.4" opacity=".55"/>`).join('');
  const pijl = (x, y, kant) => `<path d="M${x} ${y + kant * 26}V${y}" stroke="${orange}" stroke-width="4" marker-end="url(#pijl)"/>`;
  const w2 = w / r.i;
  return schijf(x1, w, IN) + schijf(x2, w2, UIT)
    + `<path d="${band}" fill="none" stroke="${INK}" stroke-width="13"/><path d="${band}" fill="none" stroke="#8d9cab" stroke-width="9"/><path d="${band}" fill="none" stroke="#e9eff4" stroke-width="9" stroke-dasharray="2 ${n1(tot / 90 - 2)}" stroke-dashoffset="${n1(-(w * r1) % tot)}"/>`
    + bearing(x1, yb, 13) + bearing(x2, yb, 13)
    + `<path d="M${x1 - 7} 214h14v144h-14ZM${x2 - 7} 214h14v144h-14Z" fill="url(#staal)" stroke="${INK}"/>`
    + kegel(x1, ys1, -1, false, w, IN) + kegel(x1, 2 * midden - ys1, 1, true, w, '#c9e2f0') + kegel(x2, ys2, 1, false, w2, UIT) + kegel(x2, 2 * midden - ys2, -1, true, w2, '#f9dcb8')
    + `<rect x="${n1(x1 - r1)}" y="${n1(midden - B / 2)}" width="${n1(C + r1 + r2)}" height="${B}" rx="5" fill="#8d9cab" stroke="${INK}" stroke-width="2"/>${repeat(34, i => { const b = C + r1 + r2, x = x1 - r1 + ((i * b / 34 + w * r1) % b); return `<path d="M${n1(x)} ${n1(midden - B / 2 + 1)}v${B - 2}" stroke="#e9eff4" stroke-width="1.6"/>`; })}`
    + text('Van opzij', 8, 60, 'start') + text('Van boven', 8, 240, 'start')
    + label('Motorpoelie', 8, 18, x1 - 40, yb - 62) + label('Wielpoelie', 632, 18, x2 + 40, yb - 62, 'end')
    + naamOnder('Verschuifbare schijf', 8, 350, x1 - 62, n1(2 * midden - ys1 + 16)) + label('Stalen band', 632, 222, n1(x2 + r2 * .85), n1(midden - 6), 'end');
}
const TRAPPEN = [2.4, 1.55, 1.05, .74, .55];
function cvtGrafiek(p, r) {
  const v = n => n / 60 * TAU * .31 * 3.6 / 5, max = 7000;       // eindoverbrenging 5, wielstraal 0,31 m
  const bak = []; TRAPPEN.forEach((i, k) => { const van = k ? v(4500 / TRAPPEN[k - 1]) : 0, tot = k < 4 ? v(4500 / i) : 200; bak.push([van, van * i / v(1)], [Math.min(tot, 200), Math.min(tot, 200) * i / v(1)]); });
  const vast = 2600, a = v(vast / 2.4), b = v(vast / .45);
  return chart('Snelheid (km/h)', 'Motortoerental (omw/min)', [{name: 'Traploos', color: blue, points: [[0, 0], [a, vast], [b, vast], [200, 200 * .45 / v(1)]]}, {name: 'Bak met 5 vaste stappen', color: orange, points: bak}],
    [Math.min(200, v(p.rpm / p.i)), p.rpm], {x: 200, y: max});
}

/* ---------- riem en ketting ---------- */
export function riemView(p, r, t, v) {
  const m = .5, x1 = 130, C = 340 * .82, x2 = x1 + C, y = 152, r1 = p.d1 * m * .82, r2 = p.d2 * m * .82, w = TAU * t * .5, ketting = p.type === 'Rollenketting', tand = p.type === 'Tandriem';
  const g = Math.asin((r2 - r1) / C), a = -Math.PI / 2 - g, boven = [[x1 + r1 * Math.cos(a), y + r1 * Math.sin(a)], [x2 + r2 * Math.cos(a), y + r2 * Math.sin(a)]], onder = boven.map(([x, q]) => [x, 2 * y - q]);
  const door = r.strak ? (1 - Math.min(1, r.slap / Math.max(1, r.strak))) * 20 : 0;
  // Het trekkende part is strak (boven), het slappe part hangt door (onder). De eerste schijf draait linksom.
  const boog = (r0, x, [ax, ay], [bx, by], groot, veeg) => `A${n1(r0)} ${n1(r0)} 0 ${groot} ${veeg} ${n1(bx)} ${n1(by)}`;
  const route = `M${boven[1].map(n1).join(' ')}L${boven[0].map(n1).join(' ')}${boog(r1, x1, boven[0], onder[0], g > 0 ? 0 : 1, 0)}Q${n1((onder[0][0] + onder[1][0]) / 2)} ${n1((onder[0][1] + onder[1][1]) / 2 + door * 2)} ${onder[1].map(n1).join(' ')}${boog(r2, x2, onder[1], boven[1], g > 0 ? 1 : 0, 0)}Z`;
  const loop = w * r1, uit = r.slipt ? 0 : r.i ? w / r.i * (1 - r.slip) : 0;
  const steek = STEEKPX(p, r1, r);
  const wiel = (x, q, z, omw, vul) => (ketting || tand)
    ? `<g transform="translate(${n1(x)} ${y}) rotate(${n1(-omw * 360 / TAU)})">${repeat(z, i => { const h = 360 * (i + .5) / z; return `<path d="M${n1(q - 3)} ${ketting ? -2.4 : -2.6}L${n1(q + (ketting ? 5 : 1.5))} -1.3V1.3L${n1(q - 3)} ${ketting ? 2.4 : 2.6}Z" transform="rotate(${n1(h)})" fill="${vul}" stroke="${INK}" stroke-width=".8"/>`; })}<circle r="${n1(q - 2.5)}" fill="${vul}" stroke="${INK}" stroke-width="1.5"/>${repeat(3, i => `<path d="M14 0H${n1(q - 8)}" transform="rotate(${i * 120})" stroke="${INK}" stroke-width="2.5"/>`)}</g>`
    : `<g transform="translate(${n1(x)} ${y}) rotate(${n1(-omw * 360 / TAU)})"><circle r="${n1(q + 5)}" fill="${vul}" stroke="${INK}" stroke-width="1.5"/><circle r="${n1(q - 5)}" fill="none" stroke="${INK}" stroke-width="1" opacity=".5"/>${repeat(3, i => `<path d="M14 0H${n1(q - 8)}" transform="rotate(${i * 120})" stroke="${INK}" stroke-width="2.5"/>`)}</g>`;
  const band = ketting
    ? `<path d="${route}" fill="none" stroke="${INK}" stroke-width="7"/><path d="${route}" fill="none" stroke="#c9d4dc" stroke-width="4.5"/><path d="${route}" fill="none" stroke="${INK}" stroke-width="7" stroke-linecap="round" stroke-dasharray="0 ${n1(steek)}" stroke-dashoffset="${n1(-loop % steek)}"/>`
    : `<path d="${route}" fill="none" stroke="${INK}" stroke-width="10"/><path d="${route}" fill="none" stroke="#5c6b78" stroke-width="7"/><path d="${route}" fill="none" stroke="#dfe7ed" stroke-width="${tand ? 5 : 3}" stroke-dasharray="${tand ? `2 ${n1(steek - 2)}` : '10 26'}" stroke-dashoffset="${n1(-loop % (tand ? steek : 36))}"/>`;
  const kracht = (x, q, F, naam) => `${text(`${naam}: ${nl(F)} N`, x, q)}<path d="M${x + 50} ${q + 16}h${n1(-14 - Math.min(110, F / 16))}" stroke="${orange}" stroke-width="3" marker-end="url(#pijl)"/>`;
  return wiel(x1, r1, r.z1, w, IN) + wiel(x2, r2, r.z2, uit, UIT) + band + bearing(x1, y, 12) + bearing(x2, y, 12)
    + kracht(240, 20, r.strak, 'Trekkend part') + text(`Slap part: ${nl(r.slap)} N`, 268, n1(Math.max(onder[0][1], onder[1][1]) + door + 26 > 262 ? 262 : (onder[0][1] + onder[1][1]) / 2 + door + 30))
    + detail(p, r) + naamOnder(ketting ? 'Aandrijvend kettingwiel' : 'Aandrijvende schijf', 10, 312, x1 - 6, y + r1 * .7) + naamOnder(ketting ? 'Gedreven kettingwiel' : 'Gedreven schijf', 440, 312, x2 - 14, y + r2 * .6)
    + label(ketting ? 'Ketting' : 'Riem', 14, 40, x1 - r1 * .75, y - r1 * .75) + text(r.stand, 10, 350, 'start');
}
const STEEKPX = (p, r1, r) => r.z1 ? TAU * r1 / r.z1 : 36;
/** Uitvergroting: hoe pakt dit type het wiel vast? */
function detail(p, r) {
  const kader = titel => `<rect x="520" y="62" width="114" height="150" rx="10" fill="#fff" stroke="#8fa0b0"/>${text(titel, 577, 54)}`;
  if (p.type === 'V-riem') return kader('In de groef') + `<path d="M530 204V88L556 88L566 166H588L598 88L624 88V204Z" fill="url(#snede)" stroke="${INK}" stroke-width="2"/><path d="M557 98H597L590 152H564Z" fill="#5c6b78" stroke="${INK}" stroke-width="2"/>${repeat(4, i => `<circle cx="${565 + i * 8}" cy="106" r="2.6" fill="#f3d27a"/>`)}<path d="M531 128H557M623 128H597" stroke="${orange}" stroke-width="2.5" marker-end="url(#pijl)"/>` + text('klemt opzij', 577, 232);
  if (p.type === 'Tandriem') return kader('In de tanden') + `<path d="M526 206V150h12l4 16h14l4 -16h16l4 16h14l4 -16h16V206Z" fill="${IN}" stroke="${INK}" stroke-width="2"/><path d="M526 118H628V146H597l-4 16h-14l-4 -16H559l-4 16h-14l-4 -16H526Z" fill="#5c6b78" stroke="${INK}" stroke-width="2"/>${repeat(3, i => `<path d="M528 ${123 + i * 5}H626" stroke="#f3d27a" stroke-width="1.6"/>`)}` + text('tand duwt tand', 577, 232);
  return kader('Rol in tandgat') + `<path d="M526 206V176Q534 176 539 158Q543 146 548 158Q552 180 562 180Q572 180 576 158Q580 146 585 158Q589 180 599 180Q609 180 613 158Q617 146 622 158L628 170V206Z" fill="${IN}" stroke="${INK}" stroke-width="2"/>${[562, 599].map(x => `<circle cx="${x}" cy="166" r="12" fill="#eef5fb" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="166" r="5" fill="#8d9cab" stroke="${INK}"/>`).join('')}<path d="M562 152a14 14 0 0 0 0 28Q580 172 599 180a14 14 0 0 0 0 -28Q580 160 562 152Z" fill="#c9d4dc" opacity=".65" stroke="${INK}" stroke-width="1.6"/>` + text('rol tegen tand', 577, 232);
}

/* ---------- glijlager ---------- */
export function lagerView(p, r, t, v) {
  if (v.overlay === 'Stribeck-kromme') {
    const P = Array.from({length: 61}, (_, i) => { const n = 5 * 600 ** (i / 60), q = glijlager({...p, rpm: n}); return [n, q.mu]; });
    return stribeck(P, p.rpm ? [Math.max(5, p.rpm), r.mu] : null);
  }
  const x = 208, y = 178, R = 98, S = 76, speling = R - S, w = -TAU * t * p.rpm / 1500 * .55;
  // Onder in beeld is de lastkant. Linksom draaiend schuift de dunste film naar rechts.
  const af = Math.PI / 2 - r.stand, ex = speling * r.e * Math.cos(af), ey = speling * r.e * Math.sin(af), cx = x + ex, cy = y + ey;
  const lob = p.rpm ? Array.from({length: 61}, (_, i) => { const h = i / 60 * Math.PI, d = filmdruk(h, r.e, p.olie / 1000, r.U) / r.piek, a = af + Math.PI - h; return [h, d, a]; }) : [];
  const buiten = 58, pad = lob.map(([, d, a]) => `${n1(x + (R + 4 + buiten * d) * Math.cos(a))} ${n1(y + (R + 4 + buiten * d) * Math.sin(a))}`), terug = lob.map(([, , a]) => `${n1(x + (R + 4) * Math.cos(a))} ${n1(y + (R + 4) * Math.sin(a))}`).reverse();
  const deeltjes = v.flow && p.rpm ? repeat(34, i => { const a = i / 34 * TAU + w * .5, b = [Math.cos(a), Math.sin(a)], q = ex * b[0] + ey * b[1], binnen = q + Math.sqrt(q * q - r.e * r.e * speling * speling + S * S), mid = (binnen + R) / 2; return R - binnen > 5 ? `<circle cx="${n1(x + mid * b[0])}" cy="${n1(y + mid * b[1])}" r="2.6" fill="#8a5a00"/>` : ''; }) : '';
  return `<circle cx="${x}" cy="${y}" r="${R + 22}" fill="url(#gietwerk)" stroke="${INK}" stroke-width="2"/><circle cx="${x}" cy="${y}" r="${R + 5}" fill="#d9a566" stroke="${INK}"/><circle cx="${x}" cy="${y}" r="${R}" fill="${OLIE}" stroke="${INK}" stroke-width="1.5"/>
    <path d="M${x - 7} ${y - R - 60}h14v${60 + 4}h-14Z" fill="${OLIE}" stroke="${INK}" stroke-width="1.6"/>${v.flow && p.rpm ? flow(`M${x} ${y - R - 56}v48`, t * .5, '#8a5a00', 3) : ''}
    ${lob.length ? `<path d="M${pad.join('L')}L${terug.join('L')}Z" fill="${orange}" opacity=".45" stroke="${orange}" stroke-width="1.5"/>${lob.filter((q, i) => i % 5 === 0 && q[1] > .12).map(([, d, a]) => `<path d="M${n1(x + (R + 4 + buiten * d) * Math.cos(a))} ${n1(y + (R + 4 + buiten * d) * Math.sin(a))}L${n1(x + (R + 6) * Math.cos(a))} ${n1(y + (R + 6) * Math.sin(a))}" stroke="${orange}" stroke-width="2" marker-end="url(#pijl)"/>`).join('')}` : ''}
    <g transform="translate(${n1(cx)} ${n1(cy)}) rotate(${n1(w * 360 / TAU)})"><circle r="${S}" fill="url(#staal)" stroke="${INK}" stroke-width="2"/><path d="M0 0H${S - 6}" stroke="${INK}" stroke-width="4" stroke-linecap="round"/><circle r="5" fill="${INK}"/></g>${deeltjes}
    <path d="M${n1(cx)} ${n1(cy + 14)}v${n1(18 + p.kracht / 160)}" stroke="${blue}" stroke-width="5" marker-end="url(#pijl)"/>
    ${film(r, p, t)}
    ${label('Olietoevoer', 64, 20, x, y - R - 44)}${label('As', 62, 44, cx - 30, cy - 34, 'end')}${naamOnder('Lagerschaal', 4, 322, x - 72, y + 74)}${label('Belasting', 330, 60, cx, n1(cy + 26))}
    ${lob.length ? naamOnder('Oliedruk', 60, 350, n1(x + (R + 26) * Math.cos(af + .5)), n1(y + (R + 26) * Math.sin(af + .5))) : ''}`;
}
/** Uitvergroting van de dunste plek: de ruwheid van staal en lagerschaal met de film ertussen. */
function film(r, p, t) {
  const x = 408, b = 216, y = 238, top = Math.min(74, r.lambda * 9), dx = p.rpm ? t * 60 : 0, golf = (fase, n) => Array.from({length: 45}, (_, i) => { const u = i * b / 44; return [x + u, 5 * Math.sin(u * .23 + fase) + 3 * Math.sin(u * .61 + fase * 1.7)]; });
  const onder = golf(2, 0).map(([a, q]) => [a, y + q]), boven = golf(dx * .12, 0).map(([a, q], i) => [a, Math.min(y - top + q, onder[i][1] - (r.lambda < 1 ? 0 : 1))]);
  const raak = boven.filter(([, q], i) => onder[i][1] - q < 2.5);
  return `<rect x="${x}" y="110" width="${b}" height="172" rx="8" fill="${OLIE}" stroke="${INK}"/><path d="M${x} 110H${x + b}V${n1(boven.at(-1)[1])}L${boven.slice().reverse().map(q => q.map(n1).join(' ')).join('L')}Z" fill="#aebccb" stroke="${INK}" stroke-width="1.5"/><path d="M${x} 282H${x + b}V${n1(onder.at(-1)[1])}L${onder.slice().reverse().map(q => q.map(n1).join(' ')).join('L')}Z" fill="#d9a566" stroke="${INK}" stroke-width="1.5"/>
    ${r.lambda < 3 ? raak.filter((_, i) => i % 3 === 0).map(([a, q]) => `<path d="M${n1(a - 4)} ${n1(q - 4)}l8 8m0 -8l-8 8" stroke="#b3261e" stroke-width="2.4"/>`).join('') : ''}
    ${text('Dunste plek, sterk vergroot', x + b / 2, 98)}${text('as', x + 14, 130, 'start')}${text('lagerschaal', x + 14, 274, 'start')}${text(`film ${nl(r.film * 1e6, 1)} µm`, x + b / 2, 304)}${text(r.regime, x + b / 2, 328)}`;
}
function stribeck(P, punt) {
  const lx = n => 84 + 500 * Math.log(n / 5) / Math.log(600), ly = m => 292 - 208 * Math.min(m, .14) / .14;
  return `${[0, .04, .08, .12].map(m => `<path d="M84 ${ly(m)}H584" stroke="#d7e2eb"/>${text(nl(m, 2), 74, ly(m) + 5, 'end')}`).join('')}${[10, 100, 1000, 3000].map(n => `<path d="M${n1(lx(n))} 84V292" stroke="#d7e2eb"/>${text(n, lx(n), 312)}`).join('')}
    <path d="M84 84V292H584" fill="none" stroke="${INK}" stroke-width="2"/><polyline points="${P.map(([n, m]) => `${n1(lx(n))},${n1(ly(m))}`).join(' ')}" fill="none" stroke="${blue}" stroke-width="4"/>
    ${punt ? `<circle cx="${n1(lx(punt[0]))}" cy="${n1(ly(punt[1]))}" r="7" fill="#fff" stroke="${INK}" stroke-width="3"/>` : ''}${text('Wrijvingsgetal', 84, 66, 'start')}${text('Toerental (omw/min, logaritmisch)', 584, 340, 'end')}
    ${text('metaal raakt', 150, 40)}${text('olie draagt', 500, 40)}`;
}
