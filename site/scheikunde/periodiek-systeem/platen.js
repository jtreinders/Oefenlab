/* Platen (SVG) voor het lab Periodiek systeem. Elke functie geeft een complete <svg> terug.
   Alle getallen komen uit gedeeld/elementen.js en gedeeld/nucliden.js, behalve waar het
   om historische waarden gaat (Mendelejev 1871, gallium 1875). */
import { ELEMENTEN, BIJ_Z, NUCLIDEN, SOORT_KLEUR, BLOK_KLEUR, hoofdVerval } from '../../gedeeld/kernhulp.js';
import { EIG_Z } from '../../gedeeld/eigenschappen.js';

const INKT = '#16233b', ZACHT = '#55647e', LIJN = '#c9d4e5', VAK = '#6d28d9';
const esc = t => String(t).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const svg = (w, h, label, inhoud) =>
  `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)}" preserveAspectRatio="xMidYMid meet" font-family="'Atkinson Hyperlegible', system-ui, sans-serif">${inhoud}</svg>`;
const txt = (x, y, t, { maat = 13, vet = false, kleur = INKT, anker = 'start' } = {}) =>
  `<text x="${x}" y="${y}" font-size="${maat}" ${vet ? 'font-weight="700"' : ''} fill="${kleur}" text-anchor="${anker}">${t}</text>`;

/* ---------- het periodiek systeem ---------- */
export const KLEURMODI = {
  soort: { naam: 'Soort element' },
  blok: { naam: 'Blok (s, p, d, f)' },
  k1869: { naam: 'Bekend rond 1869' },
  stabiel: { naam: 'Stabiel of radioactief' },
  kunst: { naam: 'Gemaakt door mensen' },
  lab: { naam: 'Welk lab maakte het?' },
  r: { naam: 'Atoomstraal' },
  ie: { naam: 'Ionisatie-energie' },
  en: { naam: 'Elektronegativiteit' }
};
const TREND = { r: [25, 260, 'pm'], ie: [350, 2400, 'kJ/mol'], en: [0.7, 4.0, ''] };
const SCHAAL = ['#f7fbff', '#deebf7', '#c6dbef', '#9ecae1', '#7fb3dc', '#6aa3d6'];
function schaalKleur(v, [a, b]) {
  if (v == null) return '#ffffff';
  const f = Math.max(0, Math.min(0.999, (v - a) / (b - a)));
  return SCHAAL[Math.floor(f * SCHAAL.length)];
}
function labVan(Z) {
  if (Z >= 107 && Z <= 112) return ['Darmstadt (Duitsland)', '#ffe4c7'];
  if (Z === 113) return ['RIKEN (Japan)', '#ffd6d6'];
  if (Z >= 114 && Z <= 118) return ['Dubna (Rusland) met Livermore en Oak Ridge (VS)', '#d6f0fa'];
  if (Z >= 93 && Z <= 106) return ['Berkeley (VS) en Dubna', '#e2ecd3'];
  return null;
}
export function kleurVan(el, modus) {
  if (TREND[modus]) return schaalKleur(EIG_Z[el.Z]?.[modus], TREND[modus]);
  if (modus === 'blok') return BLOK_KLEUR[el.blok];
  if (modus === 'k1869') return el.k1869 ? '#fff1b8' : '#f4f6f9';
  if (modus === 'stabiel') return el.stabiel ? '#d4f2e4' : '#ffd6d6';
  if (modus === 'kunst') return el.kunst ? '#e6dcff' : '#f4f6f9';
  if (modus === 'lab') return (labVan(el.Z) || [, '#f4f6f9'])[1];
  return SOORT_KLEUR[el.soort];
}
export function legendaVan(modus) {
  if (TREND[modus]) { const [a, b, e] = TREND[modus]; return [[`laag (${String(a).replace('.', ',')}${e ? ' ' + e : ''})`, SCHAAL[0]], ['', SCHAAL[2]], ['', SCHAAL[4]], [`hoog (${String(b).replace('.', ',')}${e ? ' ' + e : ''})`, SCHAAL[5]], ['geen gegevens', '#ffffff']]; }
  if (modus === 'blok') return [['s-blok', BLOK_KLEUR.s], ['p-blok', BLOK_KLEUR.p], ['d-blok', BLOK_KLEUR.d], ['f-blok', BLOK_KLEUR.f]];
  if (modus === 'k1869') return [['rond 1869 bekend', '#fff1b8'], ['later ontdekt of gemaakt', '#f4f6f9']];
  if (modus === 'stabiel') return [['heeft een stabiele kern', '#d4f2e4'], ['alleen radioactieve kernen', '#ffd6d6']];
  if (modus === 'kunst') return [['eerst door mensen gemaakt', '#e6dcff'], ['in de natuur gevonden', '#f4f6f9']];
  if (modus === 'lab') return [['Berkeley en Dubna (93–106)', '#e2ecd3'], ['Darmstadt (107–112)', '#ffe4c7'], ['RIKEN (113)', '#ffd6d6'], ['Dubna + VS (114–118)', '#d6f0fa']];
  return [['alkalimetaal', SOORT_KLEUR.alkali], ['aardalkalimetaal', SOORT_KLEUR.aardalk], ['overgangsmetaal', SOORT_KLEUR.overgang],
    ['overig metaal', SOORT_KLEUR.metaal], ['halfmetaal', SOORT_KLEUR.halfmet], ['niet-metaal', SOORT_KLEUR.nietmet],
    ['halogeen', SOORT_KLEUR.halogeen], ['edelgas', SOORT_KLEUR.edelgas], ['lanthanide', SOORT_KLEUR.lanthanide], ['actinide', SOORT_KLEUR.actinide]];
}
/* Plaats van een element in het raster: [kolom 1–18, rij 1–7; f-rijen 9 en 10]. */
export function cel(el) {
  if (el.blok === 'f') {
    const start = el.p === 6 ? 57 : 89;
    return [3 + (el.Z - start), el.p === 6 ? 9 : 10];
  }
  return [el.g, el.p];
}
export function tabel({ modus = 'soort', licht = [], acht = false, tekst = {}, label = 'Het periodiek systeem' } = {}) {
  const C = 33, X0 = 6, Y0 = 6, W = 18 * C + 12;
  const lichtSet = new Set(licht);
  let s = '';
  const blok = (x, y, el, kleur, nadruk) => {
    s += `<rect x="${x + 1}" y="${y + 1}" width="${C - 2}" height="${C - 2}" rx="4" fill="${kleur}" stroke="${nadruk ? VAK : LIJN}" stroke-width="${nadruk ? 3 : 1}"/>`;
    s += txt(x + C / 2, y + 12, el.Z, { maat: 8, kleur: ZACHT, anker: 'middle' });
    s += txt(x + C / 2, y + 26, el.sym, { maat: 13, vet: true, anker: 'middle' });
  };
  for (const el of ELEMENTEN) {
    const [k, r] = cel(el);
    const y = r <= 7 ? Y0 + (r - 1) * C : Y0 + 7 * C + 12 + (acht ? C : 0) + (r - 9) * C;
    blok(X0 + (k - 1) * C, y, el, kleurVan(el, modus), lichtSet.has(el.Z));
  }
  // verwijzing naar de f-rijen in groep 3
  for (const [r, t] of [[6, '57–71'], [7, '89–103']]) {
    s += `<rect x="${X0 + 2 * C + 1}" y="${Y0 + (r - 1) * C + 1}" width="${C - 2}" height="${C - 2}" rx="4" fill="#f4f6f9" stroke="${LIJN}" stroke-dasharray="3 2"/>`;
    s += txt(X0 + 2.5 * C, Y0 + (r - 1) * C + 20, t, { maat: 7.5, kleur: ZACHT, anker: 'middle' });
  }
  // het lege vakje 119 (en 120)
  if (!acht) {
    s += `<rect x="${X0 + 1}" y="${Y0 + 7 * C + 1}" width="${C - 2}" height="${C - 2}" rx="4" fill="white" stroke="${VAK}" stroke-dasharray="4 3"/>`;
    s += txt(X0 + C / 2, Y0 + 7 * C + 21, '119?', { maat: 10, vet: true, kleur: VAK, anker: 'middle' });
  } else {
    const y = Y0 + 7 * C;
    for (const [i, z] of [[0, 119], [1, 120]]) {
      s += `<rect x="${X0 + i * C + 1}" y="${y + 1}" width="${C - 2}" height="${C - 2}" rx="4" fill="white" stroke="${VAK}" stroke-dasharray="4 3"/>`;
      s += txt(X0 + i * C + C / 2, y + 21, z, { maat: 10, vet: true, kleur: VAK, anker: 'middle' });
    }
    s += `<rect x="${X0 + 2 * C + 1}" y="${y + 1}" width="${16 * C - 2}" height="${C - 2}" rx="4" fill="${BLOK_KLEUR.g}" stroke="${VAK}" stroke-dasharray="4 3"/>`;
    s += txt(X0 + 10 * C, y + 21, 'g-blok vanaf ± 121: 18 kolommen breed (voorspeld, past hier niet)', { maat: 11, vet: true, kleur: '#4c1d95', anker: 'middle' });
  }
  // legenda
  const lg = legendaVan(modus);
  let lx = X0, ly = Y0 + 7 * C + 12 + (acht ? C : 0) + 2 * C + 24;
  for (const [t, k] of lg) {
    const w = 22 + t.length * 6.4;
    if (lx + w > W) { lx = X0; ly += 18; }
    s += `<rect x="${lx}" y="${ly - 10}" width="12" height="12" rx="2" fill="${k}" stroke="${LIJN}"/>` + txt(lx + 16, ly, t, { maat: 11, kleur: ZACHT });
    lx += w;
  }
  for (const [zStr, t] of Object.entries(tekst)) {
    const el = BIJ_Z[zStr]; if (!el) continue;
    const [k, r] = cel(el);
    const y = r <= 7 ? Y0 + (r - 1) * C : Y0 + 7 * C + 12 + (acht ? C : 0) + (r - 9) * C;
    s += txt(X0 + (k - 0.5) * C, y - 4, t, { maat: 11, vet: true, kleur: VAK, anker: 'middle' });
  }
  return svg(W, ly + 30, label, s);
}

/* ---------- Mendelejev (tabel van 1871, vereenvoudigd: groepen I–VII) ---------- */
const MEND = [
  [['H', 1]],
  [['Li', 7], ['Be', 9.4], ['B', 11], ['C', 12], ['N', 14], ['O', 16], ['F', 19]],
  [['Na', 23], ['Mg', 24], ['Al', 27.3], ['Si', 28], ['P', 31], ['S', 32], ['Cl', 35.5]],
  [['K', 39], ['Ca', 40], ['?', 44], ['Ti', 48], ['V', 51], ['Cr', 52], ['Mn', 55]],
  [['Cu', 63], ['Zn', 65], ['?', 68], ['?', 72], ['As', 75], ['Se', 78], ['Br', 80]],
  [['Rb', 85], ['Sr', 87], ['Y', 88], ['Zr', 90], ['Nb', 94], ['Mo', 96], ['?', 100]]
];
export function mendelejev({ kolom = null, gaten = false, nadruk = [], verborgen = false } = {}) {
  const C = 62, X0 = 70, Y0 = 46;
  let s = txt(X0, 24, 'Mendelejev, 1871 (vereenvoudigd): gerangschikt op atoommassa', { maat: 14, vet: true });
  ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII'].forEach((g, i) => { s += txt(X0 + i * C + C / 2, Y0 - 6, g, { maat: 12, vet: true, kleur: ZACHT, anker: 'middle' }); });
  MEND.forEach((rij, r) => {
    s += txt(X0 - 12, Y0 + r * C + 36, `rij ${r + 1}`, { maat: 11, kleur: ZACHT, anker: 'end' });
    rij.forEach(([sym, m], k) => {
      const x = X0 + k * C, y = Y0 + r * C, gat = sym === '?';
      const licht = (kolom !== null && k === kolom) || nadruk.includes(sym + m);
      s += `<rect x="${x + 2}" y="${y + 2}" width="${C - 4}" height="${C - 4}" rx="6" fill="${gat ? (gaten ? '#efe0ff' : 'white') : licht ? '#fff1b8' : '#f7f9fc'}" stroke="${gat && gaten ? VAK : licht ? '#b08900' : LIJN}" stroke-width="${(gat && gaten) || licht ? 2.5 : 1}" ${gat ? 'stroke-dasharray="5 3"' : ''}/>`;
      s += txt(x + C / 2, y + 30, gat ? '?' : sym, { maat: 20, vet: true, kleur: gat ? VAK : INKT, anker: 'middle' });
      s += txt(x + C / 2, y + 48, gat && verborgen ? '…' : `${String(m).replace('.', ',')}`, { maat: 11, kleur: ZACHT, anker: 'middle' });
    });
  });
  s += txt(X0, Y0 + 6 * C + 22, gaten ? 'Paars: lege vakjes. Mendelejev voorspelde de elementen die daar horen.' : 'Onder elk symbool: de atoommassa die Mendelejev gebruikte.', { maat: 12, kleur: ZACHT });
  return svg(X0 + 7 * C + 20, Y0 + 6 * C + 36, 'Tabel van Mendelejev uit 1871, groepen I tot VII', s);
}

/* ---------- gallium: voorspelling tegenover meting ---------- */
export function gallium() {
  const rijen = [
    ['atoommassa (u)', 68, 69.7, 69.7, 80],
    ['dichtheid (g/cm³)', 5.9, 4.7, 5.9, 7]
  ];
  let s = txt(20, 26, 'Eka-aluminium (1871) en gallium (1875)', { maat: 15, vet: true });
  rijen.forEach(([naam, voorspeld, eerst, later, max], i) => {
    const y = 60 + i * 150, W = 380;
    s += txt(20, y, naam, { maat: 13, vet: true });
    [['voorspeld door Mendelejev', voorspeld, '#d6c8ff'], ['eerste meting', eerst, '#ffd6d6'], ['na zuiveren', later, '#d4f2e4']].forEach(([t, v, k], j) => {
      const yy = y + 14 + j * 36;
      s += `<rect x="190" y="${yy}" width="${(v / max) * W}" height="26" rx="4" fill="${k}" stroke="${LIJN}"/>`;
      s += txt(20, yy + 18, t, { maat: 12, kleur: ZACHT }) + txt(196 + (v / max) * W, yy + 18, String(v).replace('.', ','), { maat: 13, vet: true });
    });
  });
  s += txt(20, 372, 'De eerste meting van de dichtheid klopte niet: het monster was nog niet zuiver.', { maat: 12, kleur: ZACHT });
  return svg(620, 390, 'Voorspelling van Mendelejev naast de metingen aan gallium', s);
}

/* ---------- Moseley: röntgenlijnen in gelijke stappen ---------- */
export function moseley({ gat = true } = {}) {
  const X0 = 60, Y0 = 330, sx = 46, sy = 26;
  let s = txt(20, 26, 'Moseley (1913): röntgenstraling van metalen', { maat: 15, vet: true });
  s += `<line x1="${X0}" y1="${Y0}" x2="${X0 + 11 * sx}" y2="${Y0}" stroke="${INKT}"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="50" stroke="${INKT}"/>`;
  s += txt(X0 + 5.5 * sx, Y0 + 40, 'atoomnummer Z', { maat: 12, anker: 'middle' });
  s += `<text x="20" y="190" font-size="12" fill="${INKT}" transform="rotate(-90 20 190)" text-anchor="middle">√frequentie (relatief)</text>`;
  for (let Z = 38; Z <= 48; Z++) {
    const x = X0 + (Z - 37.5) * sx, y = Y0 - (Z - 36) * sy * 0.9;
    s += txt(x, Y0 + 18, Z, { maat: 11, kleur: ZACHT, anker: 'middle' });
    if (Z === 43 && gat) {
      s += `<circle cx="${x}" cy="${y}" r="9" fill="white" stroke="${VAK}" stroke-width="2.5" stroke-dasharray="3 2"/>`;
      s += txt(x, y - 16, '43: geen metaal gevonden', { maat: 12, vet: true, kleur: VAK, anker: 'middle' });
    } else {
      s += `<circle cx="${x}" cy="${y}" r="7" fill="#2f86d6"/>`;
      s += txt(x + 10, y + 4, BIJ_Z[Z].sym, { maat: 11, kleur: ZACHT });
    }
  }
  s += `<line x1="${X0 + 0.5 * sx}" y1="${Y0 - 2 * sy * 0.9}" x2="${X0 + 10.5 * sx}" y2="${Y0 - 12 * sy * 0.9}" stroke="#2f86d6" stroke-dasharray="6 5" opacity=".6"/>`;
  s += txt(20, 400, 'Elke stap naar rechts is één element verder: één proton meer in de kern.', { maat: 12, kleur: ZACHT });
  return svg(620, 412, 'Moseley: de punten liggen in gelijke stappen op een rechte lijn, bij 43 ontbreekt een punt', s);
}

/* ---------- krachten in de kern ---------- */
export function krachten() {
  const bol = (x, y, k, t) => `<circle cx="${x}" cy="${y}" r="22" fill="${k}" stroke="#1d3a5a"/>` + txt(x, y + 6, t, { maat: 18, vet: true, kleur: 'white', anker: 'middle' });
  const pijl = (x1, y1, x2, y2, k) => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${k}" stroke-width="4" marker-end="url(#pk${k.slice(1)})"/>`;
  const mk = k => `<marker id="pk${k.slice(1)}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${k}"/></marker>`;
  const ROOD = '#b3261e', GROEN = '#17703f';
  let s = `<defs>${mk(ROOD)}${mk(GROEN)}</defs>`;
  s += txt(20, 26, 'Twee krachten in de kern', { maat: 15, vet: true });
  s += txt(20, 48, 'Dichtbij: buren', { maat: 13, vet: true });
  s += bol(140, 110, '#2f86d6', '+') + bol(186, 110, '#2f86d6', '+');
  s += pijl(118, 150, 150, 150, GROEN) + pijl(208, 150, 176, 150, GROEN) + txt(163, 178, 'sterke kracht trekt (heel sterk)', { maat: 12, kleur: GROEN, anker: 'middle' });
  s += pijl(118, 86, 92, 86, ROOD) + pijl(208, 86, 234, 86, ROOD) + txt(163, 72, 'elektrische kracht duwt', { maat: 12, kleur: ROOD, anker: 'middle' });
  s += txt(330, 48, 'Verder weg: overkant van de kern', { maat: 13, vet: true });
  s += bol(350, 110, '#2f86d6', '+') + bol(560, 110, '#2f86d6', '+');
  s += pijl(330, 86, 300, 86, ROOD) + pijl(580, 86, 610, 86, ROOD) + txt(455, 72, 'elektrische kracht duwt nog steeds', { maat: 12, kleur: ROOD, anker: 'middle' });
  s += txt(455, 150, 'sterke kracht: bijna nul', { maat: 12, kleur: ZACHT, anker: 'middle' });
  s += `<circle cx="190" cy="${282}" r="22" fill="#e09a48" stroke="#7a4a12"/>` + txt(230, 280, 'Een neutron heeft geen lading.', { maat: 13, vet: true }) + txt(230, 298, 'Het trekt wel mee, maar duwt niet.', { maat: 13 });
  s += txt(20, 360, 'Grote kern: elk proton duwt tegen álle andere protonen, maar trekt alleen aan zijn buren.', { maat: 12, kleur: ZACHT });
  s += txt(20, 378, 'Daarom hebben zware kernen extra neutronen. Bij heel grote kernen wint het duwen.', { maat: 12, kleur: ZACHT });
  return svg(630, 392, 'De sterke kracht trekt alleen tussen buren, de elektrische afstoting werkt door de hele kern', s);
}

/* ---------- langste halveringstijd per element (uit de gegevens) ---------- */
export function halveringstijden({ van = 76, tot = 118 } = {}) {
  const J = 365.25 * 86400, X0 = 64, Y0 = 330, W = 520, H = 270;
  const lg = s => Math.log10(s / J);
  const ymin = -12, ymax = 23, yy = v => Y0 - (v - ymin) / (ymax - ymin) * H, xx = z => X0 + (z - van) / (tot - van) * W;
  let s = txt(20, 24, 'Langstlevende kern per element', { maat: 15, vet: true });
  for (const [v, t] of [[-10, '0,003 s'], [-6, '30 s'], [0, '1 jaar'], [9, '1 miljard jaar'], [19, '10¹⁹ jaar']]) {
    s += `<line x1="${X0}" y1="${yy(v)}" x2="${X0 + W}" y2="${yy(v)}" stroke="${LIJN}"/>` + txt(X0 - 6, yy(v) + 4, t, { maat: 10, kleur: ZACHT, anker: 'end' });
  }
  s += `<line x1="${X0}" y1="${yy(Math.log10(13.8e9))}" x2="${X0 + W}" y2="${yy(Math.log10(13.8e9))}" stroke="#8a5a00" stroke-dasharray="5 4"/>` + txt(X0 + W, yy(Math.log10(13.8e9)) - 5, 'leeftijd heelal', { maat: 10, kleur: '#8a5a00', anker: 'end' });
  let pad = '';
  for (let Z = van; Z <= tot; Z++) {
    const kernen = Object.values(NUCLIDEN).filter(x => x.Z === Z && !x.meta);
    if (!kernen.length) continue;
    if (kernen.some(x => x.t === 0)) {
      s += `<rect x="${xx(Z) - 3}" y="${yy(ymax) - 2}" width="6" height="8" fill="#17703f"/>`;
      continue;
    }
    const t = Math.max(...kernen.map(x => x.t)), x = xx(Z), y = yy(Math.max(ymin, lg(t)));
    pad += (pad ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
    s += `<circle cx="${x}" cy="${y}" r="3.2" fill="#b3261e"/>`;
  }
  s += `<path d="${pad}" fill="none" stroke="#b3261e" stroke-width="1.5" opacity=".5"/>`;
  for (const Z of [76, 82, 92, 100, 110, 118]) s += txt(xx(Z), Y0 + 16, `${BIJ_Z[Z].sym} ${Z}`, { maat: 10, kleur: ZACHT, anker: 'middle' });
  s += txt(xx(83) + 6, yy(lg(6.343e26)) + 4, 'bismut', { maat: 11, vet: true, kleur: '#b3261e' });
  s += txt(xx(82), yy(ymax) - 8, 'lood: laatste stabiele', { maat: 10, kleur: '#17703f', anker: 'middle' });
  s += txt(X0, Y0 + 34, 'Groen boven: element met een stabiele kern. Rood: alleen radioactieve kernen (langstlevende vorm).', { maat: 11, kleur: ZACHT });
  return svg(620, Y0 + 44, 'Grafiek: na lood wordt de langste halveringstijd per element steeds korter', s);
}

/* ---------- kaart van alle kernen (protonen tegen neutronen) ---------- */
const KAART_KLEUR = { stabiel: '#16233b', a: '#f2c94c', 'b-': '#6fa8dc', 'b+': '#ef7f7f', ec: '#ef7f7f', sf: '#7cc96a', it: '#c9a0dc' };
export function kaart({ licht = [], zoom = 'alles', eiland = true } = {}) {
  const ber = zoom === 'zwaar' ? { n0: 120, n1: 190, z0: 76, z1: 124 } : { n0: 0, n1: 190, z0: 0, z1: 124 };
  const W = 600, H = 430, X0 = 44, Y0 = 390;
  const sx = (W - X0 - 10) / (ber.n1 - ber.n0), sz = (Y0 - 20) / (ber.z1 - ber.z0);
  const X = n => X0 + (n - ber.n0) * sx, Y = z => Y0 - (z - ber.z0) * sz;
  let s = '';
  if (eiland) {
    s += `<ellipse cx="${X(184)}" cy="${Y(116)}" rx="${12 * sx}" ry="${8 * sz}" fill="#efe0ff" stroke="${VAK}" stroke-width="2" stroke-dasharray="6 4" opacity=".9"/>`;
    s += txt(X(184), Y(116) + 4, 'eiland?', { maat: 12, vet: true, kleur: VAK, anker: 'middle' });
  }
  const st = Math.max(1.6, sx), hz = Math.max(1.6, sz);
  for (const [k, x] of Object.entries(NUCLIDEN)) {
    if (x.meta) continue;
    const N = x.A - x.Z;
    if (N < ber.n0 || N > ber.n1 || x.Z < ber.z0) continue;
    const v = hoofdVerval(k), kleur = x.t === 0 ? KAART_KLEUR.stabiel : KAART_KLEUR[v ? v[0] : 'a'];
    s += `<rect x="${(X(N) - st / 2).toFixed(1)}" y="${(Y(x.Z) - hz / 2).toFixed(1)}" width="${st.toFixed(1)}" height="${hz.toFixed(1)}" fill="${kleur}"/>`;
  }
  // magische getallen
  for (const n of [82, 126, 184]) if (n >= ber.n0) s += `<line x1="${X(n)}" y1="${Y(ber.z0)}" x2="${X(n)}" y2="20" stroke="${n === 184 ? VAK : '#8a5a00'}" stroke-dasharray="4 4"/>` + txt(X(n) + (n === 184 ? -3 : 3), 32, `N = ${n}${n === 184 ? ' (voorspeld)' : ''}`, { maat: 10, kleur: n === 184 ? VAK : '#8a5a00', anker: n === 184 ? 'end' : 'start' });
  for (const z of [50, 82]) if (z >= ber.z0) s += `<line x1="${X0}" y1="${Y(z)}" x2="${W - 10}" y2="${Y(z)}" stroke="#8a5a00" stroke-dasharray="4 4"/>` + txt(W - 12, Y(z) - 4, `Z = ${z}`, { maat: 10, kleur: '#8a5a00', anker: 'end' });
  for (const k of licht) {
    const x = NUCLIDEN[k]; if (!x) continue;
    const N = x.A - x.Z;
    s += `<circle cx="${X(N)}" cy="${Y(x.Z)}" r="8" fill="none" stroke="${VAK}" stroke-width="2.5"/>` + txt(X(N) + (licht.indexOf(k) % 2 ? 10 : -10), Y(x.Z) + (licht.indexOf(k) % 2 ? 22 : -10), k.replace('-', '‑'), { maat: 11, vet: true, kleur: VAK, anker: licht.indexOf(k) % 2 ? 'start' : 'end' });
  }
  s += `<line x1="${X0}" y1="${Y0}" x2="${W - 10}" y2="${Y0}" stroke="${INKT}"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="16" stroke="${INKT}"/>`;
  s += txt((X0 + W) / 2, Y0 + 30, 'aantal neutronen N →', { maat: 12, anker: 'middle' });
  s += `<text x="14" y="${Y0 / 2}" font-size="12" fill="${INKT}" transform="rotate(-90 14 ${Y0 / 2})" text-anchor="middle">aantal protonen Z →</text>`;
  for (let n = Math.ceil(ber.n0 / 20) * 20; n <= ber.n1; n += 20) s += txt(X(n), Y0 + 14, n, { maat: 10, kleur: ZACHT, anker: 'middle' });
  for (let z = Math.ceil(ber.z0 / 20) * 20; z <= ber.z1; z += 20) s += txt(X0 - 4, Y(z) + 4, z, { maat: 10, kleur: ZACHT, anker: 'end' });
  const lg = [['stabiel', KAART_KLEUR.stabiel], ['α', KAART_KLEUR.a], ['β⁻', KAART_KLEUR['b-']], ['β⁺ / EC', KAART_KLEUR['b+']], ['splijting', KAART_KLEUR.sf]];
  let lx = X0 + 8;
  for (const [t, k] of lg) { s += `<rect x="${lx}" y="${H - 12}" width="11" height="11" fill="${k}"/>` + txt(lx + 15, H - 2, t, { maat: 11, kleur: ZACHT }); lx += 30 + t.length * 7; }
  return svg(W, H + 4, 'Kaart van de kernen: protonen tegen neutronen, gekleurd naar stabiel of soort verval, met het voorspelde eiland van stabiliteit', s);
}

/* ---------- goud en zilver: snelle binnenste elektronen ---------- */
export function goud() {
  let s = txt(20, 26, 'Waarom is goud geel?', { maat: 15, vet: true });
  const rij = (y, sym, naam, Z, kleur) => {
    const v = Z / 137;
    s += `<rect x="20" y="${y}" width="90" height="90" rx="10" fill="${kleur}" stroke="${LIJN}"/>` + txt(65, y + 56, sym, { maat: 26, vet: true, anker: 'middle', kleur: '#1d2733' });
    s += txt(130, y + 22, `${naam}: ${Z} protonen`, { maat: 13, vet: true });
    s += txt(130, y + 44, 'snelheid binnenste elektronen ≈ Z / 137 × lichtsnelheid', { maat: 12, kleur: ZACHT });
    s += `<rect x="130" y="${y + 56}" width="440" height="18" rx="4" fill="#f4f6f9" stroke="${LIJN}"/><rect x="130" y="${y + 56}" width="${440 * v}" height="18" rx="4" fill="#6fa8dc"/>`;
    s += txt(136 + 440 * v, y + 70, `≈ ${String(v.toFixed(2)).replace('.', ',')} c`, { maat: 12, vet: true });
  };
  rij(50, 'Ag', 'Zilver', 47, 'url(#zilver)');
  rij(170, 'Au', 'Goud', 79, 'url(#goudkl)');
  s = `<defs><linearGradient id="zilver" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f4f6f8"/><stop offset="1" stop-color="#aab3bd"/></linearGradient>
       <linearGradient id="goudkl" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe68a"/><stop offset="1" stop-color="#c8931e"/></linearGradient></defs>` + s;
  s += txt(20, 300, 'Bij goud zijn de binnenste elektronen zo snel dat de relativiteitstheorie meetelt.', { maat: 12, kleur: ZACHT });
  s += txt(20, 318, 'De energieniveaus schuiven. Goud neemt daardoor wat blauw licht op: wat overblijft, ziet er geel uit.', { maat: 12, kleur: ZACHT });
  s += txt(20, 336, 'Z / 137 is een ruwe schatting voor de binnenste schil.', { maat: 12, kleur: ZACHT });
  return svg(620, 350, 'Zilver en goud: de binnenste elektronen van goud gaan veel sneller', s);
}

/* ---------- fusie: bundel op trefplaat ---------- */
export function fusie({ bundel = ['Ca', 20, 48], doel = ['Cf', 98, 249], uitkomst = '118', noot = '' } = {}) {
  const bol = (x, y, r, k) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${k}" stroke="#1d3a5a" stroke-width="1.5"/>`;
  let s = txt(20, 26, 'Een nieuw element maken: botsen en samensmelten', { maat: 15, vet: true });
  s += `<defs><marker id="pf" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="${INKT}"/></marker></defs>`;
  s += bol(80, 140, 22, '#9fc1d6') + txt(80, 186, bundel[2] ? `${bundel[0]}-${bundel[2]}` : bundel[0], { maat: 13, vet: true, anker: 'middle' }) + txt(80, 204, `${bundel[1]} protonen`, { maat: 12, kleur: ZACHT, anker: 'middle' });
  s += txt(80, 100, 'bundel', { maat: 12, kleur: ZACHT, anker: 'middle' });
  s += `<line x1="110" y1="140" x2="210" y2="140" stroke="${INKT}" stroke-width="3" marker-end="url(#pf)"/>`;
  s += bol(270, 140, 40, '#e0b27a') + txt(270, 204, doel[2] ? `${doel[0]}-${doel[2]}` : doel[0], { maat: 13, vet: true, anker: 'middle' }) + txt(270, 222, `${doel[1]} protonen`, { maat: 12, kleur: ZACHT, anker: 'middle' });
  s += txt(270, 86, 'trefplaat', { maat: 12, kleur: ZACHT, anker: 'middle' });
  s += txt(345, 148, '→', { maat: 28, anker: 'middle' });
  s += bol(460, 140, 46, '#efe0ff') + txt(460, 147, uitkomst, { maat: 24, vet: true, kleur: VAK, anker: 'middle' });
  s += txt(460, 214, `${bundel[1]} + ${doel[1]} = ${bundel[1] + doel[1]} protonen`, { maat: 13, vet: true, anker: 'middle' });
  s += txt(20, 268, 'Bijna altijd missen de kernen elkaar of ketsen ze af. Een lab schiet wekenlang', { maat: 12, kleur: ZACHT });
  s += txt(20, 286, 'biljoenen kernen per seconde op de trefplaat voor één nieuw atoom.', { maat: 12, kleur: ZACHT });
  if (noot) s += txt(20, 312, noot, { maat: 12, vet: true, kleur: VAK });
  return svg(620, 326, `Fusie: ${bundel[0]} met ${bundel[1]} protonen op ${doel[0]} met ${doel[1]} protonen geeft ${bundel[1] + doel[1]} protonen`, s);
}

/* ---------- isotopen: een eenvoudig massaspectrum ---------- */
export function isotopen({ Z = 17, verborgen = false } = {}) {
  const e = EIG_Z[Z], el = BIJ_Z[Z], iso = e?.iso || [];
  const W = 620, H = 360, X0 = 70, Y0 = 290, B = 500;
  const a0 = Math.min(...iso.map(i => i[0])) - 2, a1 = Math.max(...iso.map(i => i[0])) + 2;
  const X = A => X0 + (A - a0) / (a1 - a0) * B, Y = p => Y0 - p / 100 * 230;
  let s = txt(16, 24, `Isotopen van ${el.naam}: hoeveel komt er van elk voor?`, { maat: 15, vet: true });
  for (let p = 0; p <= 100; p += 25) s += `<line x1="${X0}" y1="${Y(p)}" x2="${X0 + B}" y2="${Y(p)}" stroke="${LIJN}"/>` + txt(X0 - 6, Y(p) + 4, p + ' %', { maat: 10, kleur: ZACHT, anker: 'end' });
  for (const [A, pr] of iso) {
    s += `<rect x="${X(A) - 9}" y="${Y(pr)}" width="18" height="${Y0 - Y(pr)}" fill="${VAK}" opacity=".8"/>`;
    s += txt(X(A), Y0 + 16, A, { maat: 11, anker: 'middle' });
    if (pr >= 1) s += txt(X(A), Y(pr) - 6, String(pr.toFixed(pr >= 10 ? 1 : 2)).replace('.', ',') + ' %', { maat: 11, vet: true, anker: 'middle' });
  }
  s += `<line x1="${X0}" y1="${Y0}" x2="${X0 + B}" y2="${Y0}" stroke="${INKT}"/>` + txt(X0 + B / 2, Y0 + 36, 'massagetal', { maat: 12, anker: 'middle' });
  const gem = iso.reduce((t, [, pr, m]) => t + pr * m, 0) / 100;
  s += txt(16, H - 6, verborgen ? 'Gemiddelde atoommassa: reken het zelf uit.' : `Gemiddelde atoommassa: ${String(gem.toFixed(2)).replace('.', ',')} u. Dat getal staat in het periodiek systeem.`, { maat: 13, vet: true });
  return svg(W, H, `Massaspectrum van ${el.naam}`, s);
}

/* ---------- trend: een eigenschap tegen het atoomnummer ---------- */
export function trend({ eig = 'r', tot = 56, licht = [] } = {}) {
  const [a, b, eenheid] = TREND[eig], namen = { r: 'Atoomstraal (pm)', ie: 'Eerste ionisatie-energie (kJ/mol)', en: 'Elektronegativiteit (Pauling)' };
  const W = 620, H = 380, X0 = 64, Y0 = 320, B = 530, Hh = 270;
  const X = z => X0 + (z - 1) / (tot - 1) * B, Y = v => Y0 - (v - a) / (b - a) * Hh;
  let s = txt(16, 24, namen[eig], { maat: 15, vet: true });
  for (const z of [2, 10, 18, 36, 54, 86]) if (z <= tot) s += `<line x1="${X(z)}" y1="${Y0}" x2="${X(z)}" y2="40" stroke="${LIJN}" stroke-dasharray="4 4"/>` + txt(X(z), 50, BIJ_Z[z].sym, { maat: 10, kleur: ZACHT, anker: 'middle' });
  let d = '';
  for (let z = 1; z <= tot; z++) { const v = EIG_Z[z]?.[eig]; if (v == null) continue; d += (d ? 'L' : 'M') + X(z).toFixed(1) + ',' + Y(v).toFixed(1); }
  s += `<path d="${d}" fill="none" stroke="${VAK}" stroke-width="2"/>`;
  for (let z = 1; z <= tot; z++) { const v = EIG_Z[z]?.[eig]; if (v == null) continue; const alk = BIJ_Z[z].soort === 'alkali'; s += `<circle cx="${X(z)}" cy="${Y(v)}" r="${alk || licht.includes(z) ? 5 : 3}" fill="${alk ? '#b3261e' : licht.includes(z) ? '#17703f' : VAK}"/>`; if (alk || licht.includes(z)) s += txt(X(z) + 7, Y(v) - 6, BIJ_Z[z].sym, { maat: 11, vet: true, kleur: alk ? '#b3261e' : '#17703f' }); }
  s += `<line x1="${X0}" y1="${Y0}" x2="${X0 + B}" y2="${Y0}" stroke="${INKT}"/><line x1="${X0}" y1="${Y0}" x2="${X0}" y2="40" stroke="${INKT}"/>`;
  for (let z = 10; z <= tot; z += 10) s += txt(X(z), Y0 + 16, z, { maat: 10, kleur: ZACHT, anker: 'middle' });
  for (const v of [a, (a + b) / 2, b]) s += txt(X0 - 6, Y(v) + 4, String(Math.round(v * 10) / 10).replace('.', ','), { maat: 10, kleur: ZACHT, anker: 'end' });
  s += txt(X0 + B / 2, Y0 + 34, 'atoomnummer · stippellijnen: edelgassen (einde periode) · rood: alkalimetalen', { maat: 11, kleur: ZACHT, anker: 'middle' });
  return svg(W, H, `${namen[eig]} tegen het atoomnummer`, s);
}
