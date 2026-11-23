// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { balk } from './lichamen.js';
import { nl } from './rk-v-019.js';

const NS = 'http://www.w3.org/2000/svg';
function svg(tag, attrs, tekst) {
  const el = document.createElementNS(NS, tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  if (tekst !== undefined) el.textContent = tekst;
  return el;
}
const formaat = (viewBox = '0 0 320 220') => svg('svg', { viewBox, class: 'rekenbeeld', 'aria-hidden': 'true' });
const poly = (punten, klasse) => svg('polygon', { points: punten.map(p => p.slice(0, 2).join(',')).join(' '), class: klasse });
const lijn = ([x1, y1], [x2, y2], klasse) => svg('line', { x1, y1, x2, y2, class: klasse });
const label = ([x, y], tekst) => svg('text', { x, y, class: 'maat' }, tekst);
const midden = punten => punten[0].map((_, i) => punten.reduce((som, p) => som + p[i], 0) / punten.length);
const meng = (a, b, r) => a.map((x, i) => x + r * (b[i] - x));

function projectie(punten, yaw, pitch) {
  const draai = yaw * Math.PI / 180;
  const kantel = pitch * Math.PI / 180;
  const ruwePunten = punten.map(([x, y, z]) => {
    const diepte = -x * Math.sin(draai) + y * Math.cos(draai);
    return [x * Math.cos(draai) + y * Math.sin(draai),
      diepte * Math.sin(kantel) - z * Math.cos(kantel),
      diepte * Math.cos(kantel) + z * Math.sin(kantel)];
  });
  const min = i => Math.min(...ruwePunten.map(p => p[i]));
  const max = i => Math.max(...ruwePunten.map(p => p[i]));
  const schaal = Math.min(224 / (max(0) - min(0)), 152 / (max(1) - min(1)));
  return ruwePunten.map(([x, y, z]) => [160 + (x - (max(0) + min(0)) / 2) * schaal,
    105 + (y - (max(1) + min(1)) / 2) * schaal, z]);
}

function polygonen(model, yaw, pitch) {
  const punten = projectie(model.punten, yaw, pitch);
  const centrum = midden(punten);
  const beeld = formaat();
  const zichtbaar = [];
  const verborgen = new Map();
  const rand = (a, b) => [a, b].sort((x, y) => x - y).join('-');
  for (const indices of model.vlakken) {
    const vlak = indices.map(i => punten[i]);
    const [a, b, c] = vlak;
    const u = b.map((x, i) => x - a[i]);
    const v = c.map((x, i) => x - a[i]);
    const normaal = [u[1] * v[2] - v[1] * u[2], u[2] * v[0] - v[2] * u[0], u[0] * v[1] - v[0] * u[1]];
    const verschil = midden(vlak).map((x, i) => x - centrum[i]);
    const zijde = normaal.reduce((som, component, i) => som + component * verschil[i], 0);
    if (normaal[2] * zijde > 1e-8) zichtbaar.push({ indices, vlak, diepte: midden(vlak)[2] });
    else indices.forEach((n, i) => {
      const m = indices[(i + 1) % indices.length];
      verborgen.set(rand(n, m), [n, m]);
    });
  }
  zichtbaar.sort((a, b) => a.diepte - b.diepte);
  for (const [i, { vlak }] of zichtbaar.entries()) beeld.append(poly(vlak, `zijde zijde-${i}`));
  for (const { indices } of zichtbaar) indices.forEach((n, i) => verborgen.delete(rand(n, indices[(i + 1) % indices.length])));
  for (const [a, b] of verborgen.values()) beeld.append(lijn(punten[a], punten[b], 'verborgen-ribbe'));
  return { beeld, zichtbaar, punten };
}

function convexHull(punten) {
  const gesorteerd = [...punten].sort(([x, y], [u, v]) => x - u || y - v);
  const draai = (a, b, c) => (b[0] - a[0]) * (c[1] - a[1]) - (b[1] - a[1]) * (c[0] - a[0]);
  function keten(lijst) {
    const stapel = [];
    for (const p of lijst) {
      while (stapel.length >= 2 && draai(stapel.at(-2), stapel.at(-1), p) <= 0) stapel.pop();
      stapel.push(p);
    }
    return stapel.slice(0, -1);
  }
  return [...keten(gesorteerd), ...keten(gesorteerd.reverse())];
}

function rond(model, yaw, pitch) {
  const beeld = formaat();
  if (model.straal) {
    beeld.append(svg('circle', { cx: 160, cy: 105, r: 76, class: 'ronde-zijde' }));
    return beeld;
  }
  const stappen = 64;
  const ringen = model.stralen.map((r, i) => Array.from({ length: r ? stappen : 1 }, (_, stap) => {
    const hoek = 2 * Math.PI * stap / stappen;
    return [r * Math.cos(hoek), r * Math.sin(hoek), i * model.hoogte];
  }));
  const projecties = projectie(ringen.flat(), yaw, pitch);
  beeld.append(poly(convexHull(projecties), 'ronde-zijde'));
  let start = 0;
  for (const [index, ring] of ringen.entries()) {
    const punten = projecties.slice(start, start + ring.length);
    start += ring.length;
    if (punten.length < 2) continue;
    const mid = midden(punten);
    for (let i = 0; i < punten.length; i++) {
      const a = punten[i], b = punten[(i + 1) % punten.length];
      beeld.append(lijn(a, b, index === 1 || (a[2] + b[2]) / 2 > mid[2] ? 'cirkelrand' : 'verborgen-ribbe'));
    }
  }
  return beeld;
}

export function lichaamSvg(model, yaw, pitch) {
  return model.vlakken ? polygonen(model, yaw, pitch).beeld : rond(model, yaw, pitch);
}

export function laagSvg({ maten, blokjes, schema }, laag) {
  const [l, b, h] = maten.map(n => n ?? 3);
  const model = balk([l, b, h]);
  const { beeld, zichtbaar, punten } = polygonen(model, 32, 29);
  if (blokjes) {
    const [basisA, basisB, basisC, basisD] = punten.slice(0, 4);
    const [topA, topB, topC, topD] = punten.slice(4);
    const hoekpunten = [basisA, basisB, basisC, basisD];
    const toppen = [topA, topB, topC, topD];
    if (laag > 0) beeld.append(poly(hoekpunten.map((p, i) => meng(p, toppen[i], laag / h)), 'actieve-laag'));
    const verdeel = (a, b, c, d, stappen) => {
      for (let i = 1; i < stappen; i++) beeld.append(lijn(meng(a, b, i / stappen), meng(d, c, i / stappen), 'rooster'));
    };
    for (const { indices, vlak: [a, b, c, d] } of zichtbaar) {
      const assen = [model.punten[indices[0]], model.punten[indices[1]], model.punten[indices[2]]];
      const perRand = (i, j) => Math.max(...assen[i].map((x, k) => Math.abs(x - assen[j][k])));
      verdeel(a, b, c, d, perRand(0, 1));
      verdeel(b, c, d, a, perRand(1, 2));
    }
  }
  if (schema) beeld.classList.add('schematisch');
  return beeld;
}

export function kaartSvg({ lengteStaaf, maatStaaf, eenheid, ratio, kaart, variatie }) {
  const beeld = formaat('0 0 320 208');
  beeld.append(svg('rect', { x: 3, y: 3, width: 314, height: 145, rx: 10, class: 'kaartvlak' }));
  const rivier = ['M 20 33 Q 117 77 154 12 T 302 26', 'M 15 30 Q 80 73 129 19 T 298 41',
    'M 15 38 Q 90 8 143 43 T 301 27'][variatie];
  beeld.append(svg('path', { d: rivier, class: 'rivier' }));
  const meter = 26;
  const eind = kaart === undefined ? 62 : 62 + kaart * meter;
  if (kaart !== undefined) beeld.append(lijn([62, 98], [eind, 98], 'meetlijn'));
  for (const [x, naam] of kaart === undefined ? [[62, 'A']] : [[62, 'A'], [eind, 'B']]) {
    beeld.append(svg('circle', { cx: x, cy: 98, r: 5, class: 'meetpunt' }), label([x, 79], naam));
  }
  if (kaart !== undefined) beeld.append(label([(62 + eind) / 2, 126], `${nl(kaart)} cm op de kaart`));
  else beeld.append(label([170, 122], 'Afstand naar B gevraagd'));
  if (lengteStaaf) {
    const links = 55;
    const breedte = lengteStaaf * meter;
    beeld.append(svg('rect', { x: links, y: 169, width: breedte, height: 8, class: 'schaalbalk' }));
    beeld.append(svg('rect', { x: links, y: 169, width: breedte / 2, height: 8, class: 'schaaldeel' }));
    beeld.append(label([links, 192], '0'), label([links + breedte + 18, 192], `${nl(maatStaaf)} ${eenheid}`));
  } else beeld.append(label([86, 181], `Schaal 1 : ${ratio}`));
  return beeld;
}

export function kanslijnSvg() {
  const beeld = formaat('0 0 320 97');
  beeld.append(lijn([25, 35], [295, 35], 'meetlijn'));
  for (const [x, waarde, woord] of [[25, '0', 'Onmogelijk'], [160, '0,5', 'Even waarschijnlijk'], [295, '1', 'Zeker']]) {
    beeld.append(lijn([x, 28], [x, 42], 'meetlijn'), label([x, 16], waarde),
      label([Math.max(49, Math.min(271, x)), 58], woord));
  }
  return beeld;
}

export function fiches(uitkomsten) {
  const lijst = document.createElement('ol');
  lijst.className = 'fiches';
  lijst.setAttribute('aria-label', 'Fiches in de zak');
  for (const uitkomst of uitkomsten) {
    const cel = document.createElement('li');
    const token = document.createElement('span');
    token.textContent = uitkomst === 'Ster' ? '★' : '○';
    token.className = uitkomst === 'Ster' ? 'ster' : 'ring';
    token.setAttribute('aria-hidden', 'true');
    const tekst = document.createElement('span');
    tekst.className = 'schermlezer';
    tekst.textContent = uitkomst;
    cel.append(token, tekst);
    lijst.append(cel);
  }
  return lijst;
}
