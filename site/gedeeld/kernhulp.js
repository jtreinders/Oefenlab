/* Hulpjes voor de labs Periodiek systeem en Radioactief verval: elementen, kernen, tijden en notatie.
   Gegevens: gedeeld/elementen.js en gedeeld/nucliden.js (gemaakt met bronnen/kernen/maak_gegevens.py). */
import { ELEMENTEN, BIJ_Z, BIJ_SYM } from './elementen.js';
import { NUCLIDEN } from './nucliden.js';
export { ELEMENTEN, BIJ_Z, BIJ_SYM, NUCLIDEN };

export const SOORT_NAAM = {
  alkali: 'alkalimetaal', aardalk: 'aardalkalimetaal', overgang: 'overgangsmetaal', metaal: 'overig metaal',
  halfmet: 'halfmetaal', nietmet: 'niet-metaal', halogeen: 'halogeen', edelgas: 'edelgas',
  lanthanide: 'lanthanide', actinide: 'actinide', onbekend: 'onbekend (te weinig atomen)'
};
/* Lichte kleuren voor het periodiek systeem (tekst in donker blijft goed leesbaar). */
export const SOORT_KLEUR = {
  alkali: '#ffd6d6', aardalk: '#ffe4c7', overgang: '#fff1b8', metaal: '#dfe6ee', halfmet: '#d4f2e4',
  nietmet: '#d6f0fa', halogeen: '#e6dcff', edelgas: '#ffd9f1', lanthanide: '#efe2cf', actinide: '#e2ecd3', onbekend: '#e9ecf1'
};
export const BLOK_KLEUR = { s: '#ffd6d6', p: '#d6f0fa', d: '#fff1b8', f: '#e2ecd3', g: '#efe0ff' };

/* Atoomkleuren in het beeld (zoals Formules en namen en Reactievergelijkingen, waar die bestaan). */
const ATOOM_KLEUR = { H: '#f4f4f0', C: '#4a4a4a', N: '#4d8fe0', O: '#ef6a6a', F: '#b6e88f', S: '#f1d03a', Cl: '#5cc35c', Br: '#a8503a',
  I: '#8a4cc4', P: '#a77ce0', Na: '#b48ce6', Fe: '#d9824f', Cu: '#c98a4a', Au: '#d4a72c', Ag: '#c4ccd4', Pb: '#7d8794', U: '#6f9a7c',
  He: '#9fdbe6', Ne: '#ff9a6a', Ar: '#b59adf', Kr: '#8fd3c8', Xe: '#6fa8dc', Rn: '#c9a0dc', Hg: '#b8c0c8', Ga: '#b9c4cc', Bi: '#c9a6b8' };
const SOORT_ATOOM = { alkali: '#b48ce6', aardalk: '#9fc1d6', overgang: '#a9b0b8', metaal: '#8c96a3', halfmet: '#7fb3a0', nietmet: '#d8d8d0',
  halogeen: '#7cc96a', edelgas: '#9fdbe6', lanthanide: '#b9a98c', actinide: '#6f9a7c', onbekend: '#a9b3c4' };

const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export const sub = n => String(n).replace(/\d/g, d => SUB[d]);
export const sup = n => String(n).replace(/\d/g, d => SUP[d]).replace('-', '⁻');

export const VERVAL = {
  a: { kort: 'α', naam: 'alfaverval', straling: 'alfastraling (α)' },
  'b-': { kort: 'β⁻', naam: 'bèta-min-verval', straling: 'bètastraling (β⁻)' },
  'b+': { kort: 'β⁺', naam: 'bèta-plus-verval', straling: 'positronstraling (β⁺)' },
  ec: { kort: 'EC', naam: 'elektronvangst', straling: 'röntgenstraling na elektronvangst' },
  it: { kort: 'γ', naam: 'gammaverval', straling: 'gammastraling (γ)' },
  sf: { kort: 'SF', naam: 'spontane splijting', straling: 'splijtingsstukken en neutronen' }
};

/* Getal met komma en n significante cijfers. */
export function getal(x, n = 2) {
  if (x === 0) return '0';
  const s = Number(x.toPrecision(n));
  return (Math.abs(s) >= 1e6 || Math.abs(s) < 1e-3) ? macht(s, n) : String(s).replace('.', ',');
}
export function macht(x, n = 2) {
  const e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e;
  return `${Number(m.toPrecision(n)).toString().replace('.', ',')}·10${sup(e)}`;
}

/* Halveringstijd in seconden → leesbare tekst. */
export function tijd(s) {
  if (!s) return 'stabiel';
  const J = 365.25 * 86400;
  const r = (x, e) => `${getal(x, 2)} ${e}`;
  if (s < 1e-4) return r(s * 1e6, 'microseconde');
  if (s < 1) return r(s * 1e3, 'milliseconde');
  if (s < 120) return r(s, 'seconde');
  if (s < 7200) return r(s / 60, 'minuten');
  if (s < 2 * 86400) return r(s / 3600, 'uur');
  if (s < J) return r(s / 86400, 'dagen');
  const j = s / J;
  if (j < 1e4) return r(j, 'jaar');
  if (j < 1e6) return `${getal(j / 1e3, 2)} duizend jaar`;
  if (j < 1e9) return `${getal(j / 1e6, 2)} miljoen jaar`;
  if (j < 1e12) return `${getal(j / 1e9, 2)} miljard jaar`;
  return `${macht(j, 2)} jaar`;
}

export const kern = naam => NUCLIDEN[naam];
export function isotopen(Z) {
  return Object.entries(NUCLIDEN).filter(([k, x]) => x.Z === Z && !x.meta).map(([k]) => k)
    .sort((a, b) => NUCLIDEN[a].A - NUCLIDEN[b].A);
}
export function hoofdVerval(naam) {
  const x = NUCLIDEN[naam];
  if (!x || !x.t || !x.v || !x.v.length) return null;
  return x.v.reduce((a, b) => (b[2] > a[2] ? b : a));
}
/* Kort: "stabiel" of "instabiel · t½ ≈ 4,5 miljard jaar · α". */
export function vervalInfo(naam) {
  const x = NUCLIDEN[naam];
  if (!x) return 'onbekende kern';
  if (!x.t) return 'stabiel';
  const v = hoofdVerval(naam);
  return `instabiel · t½ ${x.ongeveer ? '≈ ' : ''}${tijd(x.t)}${v ? ' · ' + VERVAL[v[0]].kort : ''}`;
}
/* De vervalreeks via de belangrijkste tak, tot een stabiele kern (of splijting). */
export function reeks(naam, max = 30) {
  const uit = [];
  let n = naam;
  for (let i = 0; i < max; i++) {
    const v = hoofdVerval(n);
    if (!v) break;
    uit.push({ van: n, wijze: v[0], naar: v[1], t: NUCLIDEN[n].t });
    if (v[1] === 'SF' || !NUCLIDEN[v[1]]) break;
    n = v[1];
  }
  return uit;
}

/* Kernnotatie als HTML: massagetal boven, atoomnummer onder. */
export function notatie(A, Z, sym) {
  return `<span class="nucl" aria-label="${sym} met massagetal ${A} en atoomnummer ${Z}"><span class="nucl-az" aria-hidden="true"><span>${A}</span><span>${Z}</span></span><span aria-hidden="true">${sym}</span></span>`;
}
export function notatieVan(naam) {
  if (naam === 'SF') return 'splijtingsstukken';
  const x = NUCLIDEN[naam], sym = naam.split('-')[0];
  return x ? notatie(x.A, x.Z, sym) : naam;
}
/* Kernnotatie als platte tekst, ook voor schermlezers: "uraan-238". */
export function naamVan(naam) {
  if (naam === 'SF') return 'splijtingsstukken';
  const [sym, A] = naam.split('-');
  return `${BIJ_SYM[sym]?.naam || sym}-${A.replace(/m$/, 'm')}`;
}

/* Hoe ziet de stof eruit? Voor de uitsnede links in het kernbeeld. */
function stofVan(el) {
  const s = el.sym;
  if (el.Z >= 100) return ['geen', ''];
  if (['H', 'N', 'O', 'F', 'Cl', 'Br', 'I'].includes(s)) return ['twee', `${el.naam} (${s}${sub(2)})`];
  if (el.soort === 'edelgas') return ['los', `${el.naam}gas`];
  if (s === 'C') return ['rooster', 'diamant'];
  if (['B', 'Si', 'P', 'S', 'Se', 'Ge', 'As', 'Sb', 'Te'].includes(s)) return ['rooster', `${el.naam} (vaste stof)`];
  return ['metaal', `${el.naam} (metaal)`];
}

/* Een object voor maakKernbeeld: element Z met massagetal A (standaard: de standaardisotoop). */
export function atoomVoor(Z, A, { info } = {}) {
  const el = BIJ_Z[Z];
  if (!el) return null;
  if (!A) A = el.std ? NUCLIDEN[el.std]?.A || Math.round(el.massa || 2 * Z) : Math.round(2.5 * Z);
  const naam = `${el.sym}-${A}`;
  const [stof, stofNaam] = stofVan(el);
  return {
    Z, N: Math.max(0, A - Z), sym: el.sym, naam: el.naam, stof, stofNaam,
    kleur: ATOOM_KLEUR[el.sym] || SOORT_ATOOM[el.soort] || '#a9b3c4',
    info: info ?? (NUCLIDEN[naam] ? vervalInfo(naam) : 'deze kern is (nog) niet waargenomen'),
    kernNaam: naam
  };
}

/* Vervalvergelijking als HTML, bijvoorbeeld ²³⁸₉₂U → ²³⁴₉₀Th + ⁴₂He. */
export function vergelijking(van, wijze, naar) {
  const L = notatieVan(van), R = notatieVan(naar);
  if (wijze === 'a') return `${L} → ${R} + ${notatie(4, 2, 'He')}`;
  if (wijze === 'b-') return `${L} → ${R} + ${notatie(0, '−1', 'e')}`;
  if (wijze === 'b+') return `${L} → ${R} + ${notatie(0, '+1', 'e')}`;
  if (wijze === 'ec') return `${L} + ${notatie(0, '−1', 'e')} → ${R}`;
  if (wijze === 'it') return `${L} → ${R} + γ`;
  if (wijze === 'sf') return `${L} → twee kleinere kernen + losse neutronen`;
  return `${L} → ${R}`;
}
