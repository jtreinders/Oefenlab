// Tekeningen van het lab Osmose (SVG als tekst). Geen DOM: ook te gebruiken in node-tests.
import { celToestand, gebarsten, osmoseToestand, richting, tekenSchaal } from './model.js';

const r1 = n => Math.round(n * 10) / 10;
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
export const svg = (label, inhoud, breedte, hoogte) =>
  `<svg viewBox="0 0 ${breedte} ${hoogte}" role="img" aria-label="${esc(label)}">${inhoud}</svg>`;

// Eén bad is 190 × 250. De cel staat in het midden; de waterpijlen staan erboven en eronder,
// buiten de cel, zodat ze nooit over de kern of de celinhoud vallen.
export const BAD = { b: 190, h: 250, cx: 95, cy: 142 };
const WAND = { x0: 35, y0: 97, x1: 155, y1: 187 };
const PIJLZONES = [{ x0: 70, y0: 44, x1: 120, y1: 93 }, { x0: 70, y0: 191, x1: 120, y1: 240 }];

export function plantGeometrie(volume) {
  const s = tekenSchaal(true, volume);
  const binnen = { x0: WAND.x0 + 4, y0: WAND.y0 + 4, x1: WAND.x1 - 4, y1: WAND.y1 - 4 };
  const W = binnen.x1 - binnen.x0, H = binnen.y1 - binnen.y0;
  const w = W * s, h = H * (0.35 + 0.65 * s);
  const inhoud = { x0: BAD.cx - w / 2, y0: BAD.cy - h / 2, x1: BAD.cx + w / 2, y1: BAD.cy + h / 2 };
  const k = Math.max(0.75, s);
  const kern = { cx: inhoud.x0 + 11 * k, cy: BAD.cy - h * 0.12, rx: 7 * k, ry: 9.5 * k };
  const bolling = volume > 1 ? Math.min(6, (volume - 1) * 90) : 0;
  return { wand: WAND, binnen, inhoud, kern, bolling, s, pijlen: PIJLZONES };
}

export function dierGeometrie(volume) {
  const f = tekenSchaal(false, volume);
  const rx = 46 * f, ry = 36 * f;
  const k = Math.sqrt(f);
  return { rx, ry, f, kern: { cx: BAD.cx - rx * 0.22, cy: BAD.cy - ry * 0.12, rx: 11 * k, ry: 9 * k }, pijlen: PIJLZONES };
}

// Afgeronde rechthoek waarvan de zijden naar buiten bollen (turgor).
function bolleVorm({ x0, y0, x1, y1 }, r, b) {
  const mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  return `M${r1(x0 + r)} ${r1(y0)}Q${r1(mx)} ${r1(y0 - 2 * b)} ${r1(x1 - r)} ${r1(y0)}Q${r1(x1)} ${r1(y0)} ${r1(x1)} ${r1(y0 + r)}` +
    `Q${r1(x1 + 2 * b)} ${r1(my)} ${r1(x1)} ${r1(y1 - r)}Q${r1(x1)} ${r1(y1)} ${r1(x1 - r)} ${r1(y1)}` +
    `Q${r1(mx)} ${r1(y1 + 2 * b)} ${r1(x0 + r)} ${r1(y1)}Q${r1(x0)} ${r1(y1)} ${r1(x0)} ${r1(y1 - r)}` +
    `Q${r1(x0 - 2 * b)} ${r1(my)} ${r1(x0)} ${r1(y0 + r)}Q${r1(x0)} ${r1(y0)} ${r1(x0 + r)} ${r1(y0)}Z`;
}

// Rimpelige rand van een gekrompen dierlijke cel.
function rimpelVorm(cx, cy, rx, ry, diepte) {
  const n = 16;
  let d = '';
  for (let i = 0; i <= n; i++) {
    const a = i / n * 2 * Math.PI;
    const x = cx + rx * Math.cos(a), y = cy + ry * Math.sin(a);
    if (i === 0) { d += `M${r1(x)} ${r1(y)}`; continue; }
    const m = (i - 0.5) / n * 2 * Math.PI;
    const t = 1 - diepte;
    d += `Q${r1(cx + rx * t * Math.cos(m))} ${r1(cy + ry * t * Math.sin(m))} ${r1(x)} ${r1(y)}`;
  }
  return d + 'Z';
}

const deeltje = (x, y, k = 1) => `<rect x="${r1(x - 3.5 * k)}" y="${r1(y - 3.5 * k)}" width="${r1(7 * k)}" height="${r1(7 * k)}" rx="1" fill="#803e8a" stroke="#382449" stroke-width=".8"/>`;

function vrij(x, y, vakken) {
  return !vakken.some(v => x > v.x0 - 6 && x < v.x1 + 6 && y > v.y0 - 6 && y < v.y1 + 6);
}

// Opgeloste deeltjes in het bad: vaste, regelmatig verspreide plekken buiten de cel en de pijlen.
function badDeeltjes(aantal, celVak) {
  const uit = [];
  for (let i = 0; uit.length < aantal && i < 400; i++) {
    const x = 16 + 158 * ((17 + 43 * i) % 101) / 100;
    const y = 46 + 188 * ((29 + 61 * i) % 103) / 102;
    if (vrij(x, y, [celVak, ...PIJLZONES])) uit.push(deeltje(x, y));
  }
  return uit.join('');
}

function pijlen(netto, sterkte = 1) {
  const dun = 2.5, dik = dun + 4.5 * Math.min(1, sterkte), kleur = '#1e526e';
  const pijl = (x, y1, y2, breed) => {
    const op = y2 < y1 ? -1 : 1;
    return `<path d="M${x} ${y1}V${y2 - op * 9}" stroke="${kleur}" stroke-width="${breed}"/>` +
      `<path d="M${x - 7 - breed / 2} ${y2 - op * 11}L${x} ${y2}L${x + 7 + breed / 2} ${y2 - op * 11}Z" fill="${kleur}"/>`;
  };
  const inBreed = netto === 'in' ? dik : dun, uitBreed = netto === 'uit' ? dik : dun;
  // Boven: links naar binnen (omlaag), rechts naar buiten (omhoog). Onder gespiegeld.
  return `<g aria-hidden="true">${pijl(83, 48, 90, inBreed)}${pijl(107, 90, 48, uitBreed)}` +
    `${pijl(83, 236, 194, inBreed)}${pijl(107, 194, 236, uitBreed)}</g>`;
}

function plantCel(volume, toonDeeltjes) {
  const g = plantGeometrie(volume);
  const { inhoud: p, kern, s } = g;
  const w = p.x1 - p.x0, h = p.y1 - p.y0;
  const rond = Math.min(w, h) / 2 * (s < 1 ? Math.min(0.95, 0.3 + (1 - s) * 1.4) : 0.25);
  const vac = { x0: p.x0 + 21, y0: p.y0 + 9, x1: p.x1 - 9, y1: p.y1 - 9 };
  const vw = vac.x1 - vac.x0, vh = vac.y1 - vac.y0;
  const korrels = [];
  const n = Math.max(2, Math.round(w / 20));
  for (let i = 0; i < n; i++) {
    const x = p.x0 + 26 + (w - 34) * (i + 0.5) / n;
    korrels.push(`<ellipse cx="${r1(x)}" cy="${r1(p.y0 + 4.6)}" rx="5" ry="2.8" fill="#3f8a3c" stroke="#24552a" stroke-width=".8"/>`,
      `<ellipse cx="${r1(x)}" cy="${r1(p.y1 - 4.6)}" rx="5" ry="2.8" fill="#3f8a3c" stroke="#24552a" stroke-width=".8"/>`);
  }
  const binnenDeeltjes = toonDeeltjes ? Array.from({ length: 6 }, (_, i) =>
    deeltje(vac.x0 + vw * (0.2 + 0.3 * (i % 3)), vac.y0 + vh * (i < 3 ? 0.3 : 0.7), 0.85)).join('') : '';
  // Bij plasmolyse zit buitenwater (met opgeloste stof) tussen de celwand en de celinhoud.
  const tussen = toonDeeltjes && s < 0.9 ? [[g.binnen.x0 + 8, BAD.cy - 24], [g.binnen.x1 - 8, BAD.cy + 22], [g.binnen.x0 + 10, BAD.cy + 30], [g.binnen.x1 - 9, BAD.cy - 30]]
    .filter(([x, y]) => vrij(x, y, [p])).map(([x, y]) => deeltje(x, y, 0.85)).join('') : '';
  return `<path d="${bolleVorm(WAND, 14, g.bolling)}" fill="#e9f4f8" stroke="#6d8a2c" stroke-width="7"/>
    ${tussen}
    <rect x="${r1(p.x0)}" y="${r1(p.y0)}" width="${r1(w)}" height="${r1(h)}" rx="${r1(rond)}" fill="#d9eecb" stroke="#2c6a34" stroke-width="2.6"/>
    <rect x="${r1(vac.x0)}" y="${r1(vac.y0)}" width="${r1(Math.max(4, vw))}" height="${r1(Math.max(4, vh))}" rx="${r1(Math.max(2, rond - 8))}" fill="#c9e5f2" stroke="#5f97ab" stroke-width="1.5"/>
    ${korrels.join('')}${binnenDeeltjes}
    <ellipse cx="${r1(kern.cx)}" cy="${r1(kern.cy)}" rx="${r1(kern.rx)}" ry="${r1(kern.ry)}" fill="#9a6fb0" stroke="#5d3a75" stroke-width="1.5"/>`;
}

function dierCel(volume, toonDeeltjes) {
  const g = dierGeometrie(volume);
  const { cx, cy } = BAD;
  const kern = `<ellipse cx="${r1(g.kern.cx)}" cy="${r1(g.kern.cy)}" rx="${r1(g.kern.rx)}" ry="${r1(g.kern.ry)}" fill="#9a6fb0" stroke="#5d3a75" stroke-width="1.5"/>`;
  if (gebarsten(false, volume)) {
    return `<ellipse cx="${cx}" cy="${cy}" rx="${r1(g.rx)}" ry="${r1(g.ry)}" fill="#f7e4df" fill-opacity=".55" stroke="#8a3b3b" stroke-width="2.6" stroke-dasharray="26 16"/>
      ${kern}${[[-50, -30], [52, 24], [-44, 36], [40, -40]].map(([dx, dy]) => `<path d="M${cx + dx} ${cy + dy}l8 -3l3 6z" fill="#f2d0c8" stroke="#8a3b3b"/>`).join('')}
      <text x="${cx}" y="${cy + 5}" text-anchor="middle" font-size="19" font-weight="700" fill="#16233b" paint-order="stroke" stroke="#fff" stroke-width="4">gebarsten</text>`;
  }
  const diepte = volume < 1 ? Math.min(0.14, (1 - volume) * 0.3) : 0;
  const vorm = diepte > 0.01 ? `<path d="${rimpelVorm(cx, cy, g.rx, g.ry, diepte)}"` : `<ellipse cx="${cx}" cy="${cy}" rx="${r1(g.rx)}" ry="${r1(g.ry)}"`;
  const binnen = toonDeeltjes ? Array.from({ length: 6 }, (_, i) =>
    deeltje(cx + g.rx * (0.05 + 0.25 * (i % 3)), cy + g.ry * (i < 3 ? -0.32 : 0.36), 0.85)).join('') : '';
  return `${vorm} fill="#f6ddd6" stroke="#8a3b3b" stroke-width="2.6"/>${kern}${binnen}`;
}

// Eén bad met cel. p: { plant, bad, volume, naam, deeltjes, pijlen }
export function badPaneel(p, x = 0) {
  const plant = p.plant;
  const celVak = plant ? WAND : { x0: BAD.cx - 64, y0: BAD.cy - 50, x1: BAD.cx + 64, y1: BAD.cy + 50 };
  const netto = richting(plant, p.volume, p.bad);
  const aantal = p.deeltjes === false ? 0 : Math.round(p.bad / 50);
  return `<g transform="translate(${x} 0)">
    <text x="${BAD.cx}" y="24" text-anchor="middle" font-size="22" font-weight="700" fill="#16233b">${esc(p.naam || '')}</text>
    <rect x="5" y="34" width="180" height="210" rx="10" fill="#e9f4f8" stroke="#55788b" stroke-width="2"/>
    ${badDeeltjes(aantal, celVak)}
    ${plant ? plantCel(p.volume, p.deeltjes !== false) : dierCel(p.volume, p.deeltjes !== false)}
    ${p.pijlen === false || gebarsten(plant, p.volume) ? '' : pijlen(netto, Math.abs(osmoseToestand(plant, p.volume, p.bad).verschil) / 120)}
  </g>`;
}

const toestandTekst = {
  turgor: 'de celinhoud drukt stevig tegen de celwand',
  slap: 'de celinhoud raakt de celwand net, zonder druk',
  plasmolyse: 'de celinhoud is gekrompen en losgelaten van de celwand',
  gekrompen: 'de cel is gekrompen en heeft een rimpelige rand',
  normaal: 'de cel heeft zijn gewone vorm',
  gezwollen: 'de cel is opgezwollen',
  gebarsten: 'de cel is gebarsten'
};
const richtingTekst = { in: 'netto stroomt water de cel in', uit: 'netto stroomt water de cel uit', geen: 'er stroomt evenveel water in als uit' };

export function beschrijf(p) {
  const t = celToestand(p.plant, p.volume);
  const pijl = p.pijlen === false || t === 'gebarsten' ? '' : `, ${richtingTekst[richting(p.plant, p.volume, p.bad)]}`;
  const zin = `${p.plant ? 'plantencel' : 'dierlijke cel'}, ${toestandTekst[t]}${pijl}`;
  return p.naam ? `${p.naam}: ${zin}` : zin[0].toUpperCase() + zin.slice(1);
}

// Eén tot drie baden naast elkaar.
export function baden(panelen) {
  const breedte = Math.max(390, panelen.length * 200 - 10);
  const start = (breedte - (panelen.length * 200 - 10)) / 2;
  const label = `${panelen.length > 1 ? 'Baden naast elkaar. ' : ''}${panelen.map(beschrijf).join('. ')}.`;
  return svg(label, panelen.map((p, i) => badPaneel(p, start + i * 200)).join(''), breedte, 250);
}

// Eén cel groot, met namen van de delen.
export function dichtbij(p) {
  const k = 1.34, dx = 172, dy = 2;
  const X = x => r1(dx + x * k), Y = y => r1(dy + y * k);
  const lijn = (x1, y1, x2, y2) => `<path d="M${x1} ${y1}L${x2} ${y2}" stroke="#16233b" stroke-width="1.3"/>`;
  const naam = (x, y, t, anker) => `<text x="${x}" y="${y}" text-anchor="${anker}" font-size="24" fill="#16233b">${t}</text>`;
  let labels = '';
  if (p.plant) {
    const g = plantGeometrie(p.volume);
    const ky = Y(g.kern.cy);
    labels = naam(162, Y(WAND.y0) - 14, 'Celwand', 'end') + lijn(164, Y(WAND.y0) - 18, X(WAND.x0 + 10), Y(WAND.y0) + 1) +
      naam(162, ky + 6, 'Kern', 'end') + lijn(164, ky, X(g.kern.cx - g.kern.rx), ky) +
      naam(162, Y(WAND.y1) + 30, 'Celmembraan', 'end') + lijn(164, Y(WAND.y1) + 24, X(g.inhoud.x0 + 6), Y(g.inhoud.y1 - 2)) +
      naam(436, Y(BAD.cy) + 6, 'Vacuole', 'start') + lijn(434, Y(BAD.cy), X(g.inhoud.x1 - 16), Y(BAD.cy)) +
      naam(436, Y(g.inhoud.y0) - 16, 'Bladgroen', 'start') + lijn(434, Y(g.inhoud.y0) - 20, X(g.inhoud.x1 - 16), Y(g.inhoud.y0 + 4));
    if (g.s < 0.9) labels += naam(436, Y(WAND.y1) + 30, 'Buitenwater', 'start') + lijn(434, Y(WAND.y1) + 24, X(g.binnen.x1 - 3), Y(g.inhoud.y1 + 2));
  } else if (!gebarsten(false, p.volume)) {
    const g = dierGeometrie(p.volume);
    labels = naam(162, Y(g.kern.cy) + 6, 'Kern', 'end') + lijn(164, Y(g.kern.cy), X(g.kern.cx - g.kern.rx), Y(g.kern.cy)) +
      naam(436, Y(BAD.cy - g.ry * 0.6) - 4, 'Celmembraan', 'start') + lijn(434, Y(BAD.cy - g.ry * 0.6) - 10, X(BAD.cx + g.rx * 0.8), Y(BAD.cy - g.ry * 0.6)) +
      naam(436, Y(BAD.cy + 20) + 6, 'Cytoplasma', 'start') + lijn(434, Y(BAD.cy + 20), X(BAD.cx + g.rx * 0.45), Y(BAD.cy + 12));
  }
  return svg(`Eén cel van dichtbij. ${beschrijf(p)}.`, `<g transform="translate(${dx} ${dy}) scale(${k})">${badPaneel({ ...p, naam: '' })}</g>${labels}`, 600, 340);
}

const watermolecuul = (x, y) => `<g transform="translate(${x} ${y})" stroke="#382449" stroke-width=".8">
  <circle cx="-3.2" cy="-2.7" r="2.4" fill="white"/><circle cx="3.2" cy="-2.7" r="2.4" fill="white"/><circle r="3.3" fill="#dd474f"/></g>`;
function meetvak(aantal, x, y, breedte, hoogte) {
  return Array.from({ length: aantal }, (_, i) =>
    deeltje(x + breedte * ((5 + 37 * i) % 23) / 22, y + hoogte * ((3 + 53 * i) % 17) / 16)).join('');
}

// Sterk uitvergroot membraan met een waterkanaal.
export function membraan(plant, volume, bad) {
  if (gebarsten(plant, volume)) {
    return dichtbij({ plant, volume, bad, pijlen: false });
  }
  const { binnen } = osmoseToestand(plant, volume, bad);
  const netto = richting(plant, volume, bad);
  const koppen = Array.from({ length: 10 }, (_, i) => 57 + 24 * i).filter(y => y < 128 || y > 191)
    .map(y => `<g stroke="#34575c" fill="#86c8bc"><path d="M259 ${y}h19m4 0h19" stroke-width="3"/><circle cx="255" cy="${y}" r="6"/><circle cx="305" cy="${y}" r="6"/></g>`).join('');
  // De pijlen gaan door de opening van het kanaal.
  const pijl = (y, naarRechts, breed, kleur = '#1e526e') => `<path d="M${naarRechts ? 196 : 364} ${y}H${naarRechts ? 352 : 208}" stroke="${kleur}" stroke-width="${breed}"/>` +
    `<path d="M${naarRechts ? 350 : 210} ${y - 7 - breed / 2}L${naarRechts ? 364 : 196} ${y}L${naarRechts ? 350 : 210} ${y + 7 + breed / 2}Z" fill="${kleur}"/>`;
  const tekst = { in: 'Netto gaat water naar binnen.', uit: 'Netto gaat water naar buiten.', geen: 'Water gaat evenveel heen als terug.' }[netto];
  return svg(`Sterk uitvergroot celmembraan met een waterkanaal. Water gaat in beide richtingen door het kanaal; opgeloste deeltjes blijven aan hun eigen kant. ${tekst} De twee dunne pijlen zijn beweging in beide richtingen, de afzonderlijke dikke pijl is netto transport. Ook in evenwicht bewegen watermoleculen.`, `
    <rect width="560" height="325" rx="12" fill="#eaf4f8"/>
    <rect x="280" width="280" height="325" rx="12" fill="#e2f5ee"/>
    <g font-size="20" font-weight="700" fill="#16233b"><text x="24" y="32">Buiten de cel</text><text x="536" y="32" text-anchor="end">Binnen de cel</text></g>
    <path d="M258 125Q281 139 302 125V143Q280 153 258 143ZM258 176Q281 165 302 176V194Q280 181 258 194Z" fill="#3c8586" stroke="#264953" stroke-width="2"/>
    ${koppen}${[[196, 226], [222, 250], [340, 228], [366, 252]].map(([x, y]) => watermolecuul(x, y)).join('')}
    ${meetvak(Math.round(bad / 45), 30, 72, 170, 135)}${meetvak(Math.round(binnen / 45), 375, 72, 160, 135)}
    <g data-stroom="beide" aria-hidden="true">${pijl(150, true, 2.5)}${pijl(166, false, 2.5)}</g>
    <text x="280" y="306" font-size="19" text-anchor="middle" fill="#16233b">Membraan met een waterkanaal</text>
    <rect x="5" y="332" width="550" height="93" rx="10" fill="#f3f6f7" stroke="#55788b"/>
    <text x="20" y="358" font-size="19" fill="#16233b">Dunne pijlen: water beweegt heen en terug</text>
    <text x="20" y="407" font-size="19" font-weight="700" fill="#16233b">Netto</text>
    <g data-netto="${netto}">${netto === 'geen' ? '<text x="280" y="407" text-anchor="middle" font-size="19" fill="#16233b">Geen netto transport</text>' : pijl(399, netto === 'in', 7, '#83521c') + `<text x="382" y="407" font-size="19" fill="#16233b">${netto === 'in' ? 'Naar binnen' : 'Naar buiten'}</text>`}</g>`, 560, 435);
}
