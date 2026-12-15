import { apparatusSVG } from '../buffers/titratie-apparatuur.js';
import { fmt, ph } from './hulpen.js';

const KLEUREN = ['#763b9c', '#007d87', '#a6530e', '#325c9d'];
const AK = { H: '#f4f4f0', C: '#4a4a4a', N: '#4d8fe0', O: '#ef6a6a', Cl: '#5cc35c', Br: '#a8503a' };
const as = (x, y, tekst, extra = '') => `<text x="${x}" y="${y}" ${extra}>${tekst}</text>`;
const cirkel = (x, y, r, fill, extra = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" ${extra}/>`;
const lijn = (x, y, u, v, extra = '') => `<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" ${extra}/>`;
const svg = (breedte, hoogte, titel, inhoud) => `<svg viewBox="0 0 ${breedte} ${hoogte}" role="img" aria-label="${titel}">${inhoud}</svg>`;

export function grafiek(g) {
  const x = n => 67 + (n - g.min) / (g.max - g.min) * 389;
  const y = n => 214 - (n - g.ymin) / (g.ymax - g.ymin) * 172;
  let inhoud = as(16, 23, g.y, 'class="as-titel"') + as(456, 258, g.x, 'text-anchor="end" class="as-titel"');
  if (g.band) inhoud += `<rect x="67" y="${y(g.band[1])}" width="389" height="${y(g.band[0])-y(g.band[1])}" fill="#f3e5a9"/>`;
  for (let i = 0; i <= 5; i++) {
    const zetX = g.min + (g.max - g.min) * i / 5;
    const zetY = g.ymin + (g.ymax - g.ymin) * i / 5;
    inhoud += lijn(x(zetX), 42, x(zetX), 214, 'class="rooster"') + as(x(zetX), 235, fmt(zetX), 'text-anchor="middle"');
    inhoud += lijn(67, y(zetY), 456, y(zetY), 'class="rooster"') + as(61, y(zetY) + 4, fmt(zetY), 'text-anchor="end"');
  }
  inhoud += lijn(67, 214, 456, 214, 'class="as-lijn"') + lijn(67, 42, 67, 214, 'class="as-lijn"');
  if (g.ymin < 0 && g.ymax > 0) inhoud += lijn(67, y(0), 456, y(0), 'class="as-lijn"');
  for (const mark of g.markers ?? []) inhoud += lijn(x(mark), 42, x(mark), 214, 'stroke="#6b5975" stroke-dasharray="4 4"');
  g.lijnen.forEach(([, punten, soort], i) => {
    const kleur = KLEUREN[i % KLEUREN.length];
    if (soort === 'staven') {
      inhoud += punten.map(([a, b]) => lijn(x(a), y(0), x(a), y(b), `stroke="${kleur}" stroke-width="3"`)).join('');
    } else {
      inhoud += `<polyline fill="none" stroke="${kleur}" stroke-width="3" ${i > 0 ? 'stroke-dasharray="9 3"' : ''}
        stroke-linejoin="round" points="${punten.map(([a, b]) => x(a).toFixed(2) + ',' + y(b).toFixed(2)).join(' ')}"/>`;
    }
  });
  if (Number.isFinite(g.cursor)) inhoud += lijn(x(g.cursor), 39, x(g.cursor), 217, 'class="cursor-lijn"');
  const legenda = g.lijnen.map(([naam], i) =>
    `<li><span style="--kleur:${KLEUREN[i % KLEUREN.length]}"></span>${naam}</li>`).join('');
  return `<div class="grafiek">${svg(480, 268, `${g.y} tegen ${g.x}. Cursor bij ${fmt(g.cursor)}.`, inhoud)}
    <ul class="legenda">${legenda}</ul></div>`;
}

function moleculen({ links, rechts, hoek }) {
  const rad = hoek * Math.PI / 180;
  function model(m, midden) {
    const punten = m.pos.map(([x, y, z]) => [x * Math.cos(rad) + z * Math.sin(rad), y, z * Math.cos(rad) - x * Math.sin(rad)]);
    const schaal = 70 / Math.max(2.2, ...punten.map(p => Math.hypot(p[0], p[1])));
    const xy = ([x, y]) => [midden + schaal * x, 114 + schaal * y];
    const staven = m.bindingen.map(b => lijn(...xy(punten[b.a]), ...xy(punten[b.b]), 'stroke="#978a9b" stroke-width="4"')).join('');
    return staven + punten.map((p, i) => [p, m.atomen[i].e]).sort(([a], [b]) => a[2] - b[2]).map(([p, el]) => {
      const [x, y] = xy(p), r = el === 'H' ? 7 : 12;
      return cirkel(x, y, r, AK[el] ?? '#bbb', 'stroke="#28242c"') + (el === 'H' ? '' : as(x, y + 4, el, 'text-anchor="middle" style="fill:white"'));
    }).join('');
  }
  return svg(480, 235, `Bol-stokmodellen van ${links.naam} en ${rechts.gespiegeld ? 'het spiegelbeeld' : rechts.naam}. Kijkhoek ${hoek} graden.`,
    lijn(240, 26, 240, 208, 'class="rooster"') + model(links, 120) + model(rechts, 360) +
    as(120, 214, links.naam, 'text-anchor="middle"') + as(360, 214, rechts.gespiegeld ? 'Spiegelbeeld' : rechts.naam, 'text-anchor="middle"'));
}

function ez({ groepen, naam }) {
  const stelsel = (cx, links, rechts, label) => {
    const mol = [as(cx - 29, 86, 'C', 'text-anchor="middle"'), as(cx + 29, 86, 'C', 'text-anchor="middle"'),
      lijn(cx - 19, 79, cx + 19, 79, 'class="as-lijn"'), lijn(cx - 19, 86, cx + 19, 86, 'class="as-lijn"')];
    for (const [j, kant] of [links, rechts].entries()) for (const [k, g] of kant.entries()) {
      const dra = j === 0 ? -1 : 1, dyr = k === 0 ? -1 : 1;
      const voorkeur = g === 'Cl' || g === 'Br' || (g === 'CH₃' && !kant.includes('Br'));
      const style = voorkeur ? 'style="fill:#763b9c;font-weight:bold"' : '';
      mol.push(lijn(cx + dra * 38, 82 + dyr * 7, cx + dra * 63, 82 + dyr * 34, 'class="as-lijn"'),
        as(cx + dra * 78, 86 + dyr * 48, g, `text-anchor="middle" ${style}`));
    }
    return mol.join('') + as(cx, 157, label, 'text-anchor="middle" class="as-titel"');
  };
  const rechtsBijZ = groepen[1].includes('Br') ? [...groepen[1]].reverse() : groepen[1];
  return svg(480, 180, `Z en E van ${naam}. De groepen met voorrang zijn paars.`,
    stelsel(120, groepen[0], rechtsBijZ, 'Z-vorm') + stelsel(360, groepen[0], [...rechtsBijZ].reverse(), 'E-vorm'));
}

function binding({ bindingen, fase }) {
  const [atomen, start, eind] = bindingen;
  const coord = [[141, 63], [340, 63], [141, 147], [340, 147], [80, 147]];
  const teken = (b, opacity, kleur) => {
    const [a, z, orde] = b;
    const [x, y] = coord[a], [u, v] = coord[z];
    const dx = (u - x) / Math.hypot(u-x, v-y), dy = (v-y) / Math.hypot(u-x, v-y);
    return Array.from({ length: orde }, (_, i) => {
      const d = orde === 2 ? (i ? 4 : -4) : 0;
      return lijn(x + dx * 15 - dy * d, y + dy * 15 + dx * d, u - dx * 15 - dy * d, v - dy * 15 + dx * d,
        `stroke="${kleur}" stroke-width="4" opacity="${opacity}" stroke-linecap="round"`);
    }).join('');
  };
  const gelijk = (a, b) => a.every((v, i) => v === b[i]);
  const blijft = start.filter(b => eind.some(e => gelijk(b, e)));
  const uit = start.filter(b => !blijft.includes(b));
  const aan = eind.filter(b => !blijft.some(e => gelijk(b, e)));
  const labels = atomen.map((a, i) => {
    const [x, y] = coord[i], w = Math.max(37, a.length * 9 + 12);
    return `<rect x="${x-w/2}" y="${y-15}" width="${w}" height="30" rx="7" fill="#faf6fe" stroke="#997aab"/>` +
      as(x, y+5, a, 'text-anchor="middle" class="as-titel"');
  });
  return svg(480, 200, 'Atoomgroepen met afnemende oranje en opkomende groene bindingen.',
    blijft.map(b => teken(b, 1, '#62556a')).join('') +
    uit.map(b => teken(b, 1 - fase / 100, '#ae5a19')).join('') +
    aan.map(b => teken(b, fase / 100, '#008076')).join('') + labels.join(''));
}

function netwerk({ rek, crosslinks, breekt, vloeibaar }) {
  const xy = (r, n) => {
    const x = 33 + n * (24 + 0.095 * rek) + (breekt && n >= 7 ? 25 : 0);
    const y = 38 + r * 25 + Math.sin(n * 0.95 + r * 0.88) * (vloeibaar ? 15 : 10 - rek * 0.12);
    return [x, y];
  };
  let delen = '';
  for (let r = 0; r < 6; r++) {
    for (let n = 0; n < 13; n++) {
      if (!(breekt && n === 6)) delen += lijn(...xy(r, n), ...xy(r, n + 1), 'stroke="#655571" stroke-width="3"');
    }
  }
  for (let j = 0; j < crosslinks; j++) {
    const r = j % 5, n = 1 + (j * 7 + Math.floor(j / 5)) % 12;
    delen += lijn(...xy(r, n), ...xy(r+1, n), 'stroke="#a75204" stroke-width="3"');
  }
  for (let r = 0; r < 6; r++) {
    for (let n = 0; n < 14; n++) delen += cirkel(...xy(r, n), 4.2, r % 2 ? '#763b9c' : '#007d87');
  }
  return svg(480, 196, `Ketenmodel met ${crosslinks} dwarsverbindingen, ${rek} procent rek. ${breekt ? 'Gebroken.' : ''}`, delen);
}

function neerslag({ groepen, c }) {
  let punten = '';
  for (const [i, [ion, vast, opgelost]] of groepen.entries()) {
    const x = 32 + i * 221, breed = groepen.length === 1 ? 416 : 195;
    const tint = KLEUREN[i];
    const nVrij = Math.round(30 * opgelost / c);
    punten += `<path d="M${x} 39 V163 Q${x} 178 ${x+16} 178 H${x+breed-16} Q${x+breed} 178 ${x+breed} 163 V39" fill="#eff7fa" stroke="#557685" stroke-width="3"/>`;
    for (let n = 0; n < nVrij; n++) {
      punten += cirkel(x + 13 + ((n * 67 + 31) % (breed - 26)), 48 + ((n * 41) % 80), 4.3, tint);
    }
    for (let n = 0; n < 30 - nVrij; n++) {
      const px = x + breed/2 - 60 + (n % 10)*12, py = 164 - 10 * Math.floor(n / 10);
      punten += cirkel(px, py, 4.3, tint) + cirkel(px+5, py-4, 2.7, '#63ab8f');
    }
    punten += as(x+breed/2, 27, `${ion} / ${vast}(s)`, 'text-anchor="middle" class="as-titel"');
  }
  return svg(480, 194, 'Opgeloste kationen bovenin. Gekoppelde ionen van vast zout onderin. Dertig getekende kationen per metaal.', punten);
}

function massastaven({ m, s }) {
  const rijen = [['Monster', m, '#60647d'], ['Zuiver CaCO₃', s.zuiver, KLEUREN[0]], ['CaO theoretisch', s.theoretisch, KLEUREN[1]],
    ['CaO opgevangen', s.werkelijk, KLEUREN[2]]];
  return svg(480, 198, 'Massastaven van monster, zuiver calciumcarbonaat en beide productmassa’s.',
    rijen.map(([label, massa, kleur], i) => {
      const y = 18 + i * 44, w = 263 * massa / m;
      return as(16, y + 17, label) + `<rect x="148" y="${y}" width="263" height="23" rx="4" fill="#efe9f2"/>
        <rect x="148" y="${y}" width="${w}" height="23" rx="4" fill="${kleur}"/>` +
        as(465, y + 16, fmt(massa) + ' g', 'text-anchor="end" class="as-titel"');
    }).join(''));
}

function lading({ lading, formule }) {
  const x = 240 + 135 * Math.max(-1, Math.min(1, lading));
  return svg(480, 137, 'Elektroden en richting op basis van de gemiddelde nettolading.',
    `<rect x="31" y="33" width="418" height="66" rx="8" fill="#edf6fa" stroke="#7d95a2"/>
     <path d="M49 42v48 M431 42v48" stroke="#303548" stroke-width="8"/>` +
    as(49, 24, '+', 'text-anchor="middle" class="as-titel"') + as(431, 24, '−', 'text-anchor="middle" class="as-titel"') +
    lijn(240, 40, 240, 94, 'class="cursor-lijn"') + cirkel(x, 65, 12, KLEUREN[0]) +
    as(240, 122, formule, 'text-anchor="middle" class="as-titel"'));
}

function enzym({ rem, fractie, remmer, s }) {
  return `<div class="enzym-beeld">
    <img src="../enzymen/img/adenylaatkinase-gesloten.png" alt="Moleculaire oppervlaktestructuur van adenylaatkinase in gesloten stand">
    <div><p><strong>Enzymoppervlak</strong><br>Illustratie van een echt enzym uit Enzymen. De curve gebruikt een algemeen remmingsmodel.</p>
    <p>Relatieve plaats op de eigen snelheidskromme</p>
    <meter min="0" max="1" value="${fractie}" aria-label="Relatieve beginsnelheid">${fmt(fractie*100)}%</meter>
    <p>${s ? 'Substraat in oplossing' : 'Geen substraat'} · ${remmer ? rem : 'zonder remmer'}</p></div></div>`;
}

export function tekenBeeld(root, b) {
  if (!b) { root.replaceChildren(); return; }
  if (b.soort === 'buret') {
    if (!root.querySelector('#burLiq')) root.innerHTML = apparatusSVG();
    const bodem = 312, hoogte = bodem - (40 + 5.4 * b.v), vloeistof = root.querySelector('#burLiq');
    vloeistof.style.y = `${bodem - hoogte}px`;
    vloeistof.style.height = `${hoogte}px`;
    const kolf = root.querySelector('#flaskLiq');
    kolf.setAttribute('fill', b.kleur);
    kolf.setAttribute('y', String(501 - b.v * 0.65));
    root.querySelector('.small2').textContent = b.titrant;
    root.querySelector('#flaskLbl').textContent = b.stof;
    root.querySelector('svg').setAttribute('aria-label', `Buret met ${b.titrant}. Toegevoegd ${ph(b.v)} mL aan ${b.stof}.`);
    return;
  }
  const functie = { moleculen, ez, binding, netwerk, neerslag, massastaven, lading, enzym }[b.soort];
  root.innerHTML = functie(b);
}
