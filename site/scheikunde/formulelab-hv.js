/* Formules en namen op havo/vwo: extra ionen, hydraten, stoffen met een eigen naam, covalentie en structuurformules.
   Alleen gegevens en rekenwerk, geen DOM. Bron: syllabi scheikunde havo en vwo 2027, subsfeer M1 (specificaties 1, 6, 11 en 13).
   Getest met: node --test bronnen/tests/formulelab-hv.test.mjs */

/* ---------- ionen ---------- */
/* `hv`: alleen op havo/vwo. `vwo`: staat alleen in de vwo-syllabus. `tabel`: alleen in de ionentabel, niet om mee te bouwen. */
export const IONEN_HV = [
  { id: 'Li', f: 'Li', q: 1, nm: 'lithium', r: .6, hv: true },
  { id: 'Au1', f: 'Au', q: 1, nm: 'goud', rom: 'I', r: .95, hv: true },
  { id: 'Au3', f: 'Au', q: 3, nm: 'goud', rom: 'III', r: .7, hv: true },
  { id: 'Hg1', f: 'Hg', q: 1, nm: 'kwik', rom: 'I', r: .95, hv: true, tabel: true },
  { id: 'Hg2', f: 'Hg', q: 2, nm: 'kwik', rom: 'II', r: .8, hv: true },
  { id: 'U3', f: 'U', q: 3, nm: 'uraan', rom: 'III', r: .85, hv: true },
  { id: 'U6', f: 'U', q: 6, nm: 'uraan', rom: 'VI', r: .65, hv: true },
  { id: 'NO2', f: 'NO2', q: -1, nm: 'nitriet', poly: true, hv: true },
  { id: 'SO3', f: 'SO3', q: -2, nm: 'sulfiet', poly: true, hv: true },
  { id: 'HCO3', f: 'HCO3', q: -1, nm: 'waterstofcarbonaat', poly: true, hv: true },
  { id: 'Ac', f: 'CH3COO', q: -1, nm: 'acetaat', alt: 'ethanoaat', poly: true, hv: true },
  { id: 'MnO4', f: 'MnO4', q: -1, nm: 'permanganaat', poly: true, hv: true, vwo: true },
  { id: 'S2O3', f: 'S2O3', q: -2, nm: 'thiosulfaat', poly: true, hv: true, vwo: true },
];
/* Welke zouten met deze ionen in de vragen en keuzelijsten komen. Calcium- en magnesiumwaterstofcarbonaat bestaan alleen opgelost (hard water). */
export const HV_KAN = {
  Li: ['F', 'Cl', 'Br', 'I', 'O', 'S', 'OH', 'NO3', 'CO3', 'SO4', 'PO4', 'NO2', 'Ac'],
  Au1: ['Cl', 'I'], Au3: ['Cl', 'Br', 'O', 'OH'], Hg2: ['Cl', 'Br', 'I', 'O', 'S', 'NO3', 'SO4', 'Ac'],
  U3: ['Cl', 'F'], U6: ['O'], Pb4: ['O'], Sn4: ['O', 'S'],
  NO2: ['Li', 'Na', 'K', 'Ag', 'NH4', 'Mg', 'Ca', 'Ba'], SO3: ['Na', 'K', 'NH4', 'Mg', 'Ca', 'Ba', 'Ag', 'Zn'],
  HCO3: ['Na', 'K', 'NH4', 'Mg', 'Ca'], Ac: ['Li', 'Na', 'K', 'Ag', 'NH4', 'Mg', 'Ca', 'Ba', 'Zn', 'Al', 'Cu2', 'Pb2', 'Fe2', 'Hg2'],
  MnO4: ['Na', 'K'], S2O3: ['Na', 'K'],
};
export const isExtra = i => !!(i.hv || HV_KAN[i.id]);
export function magHV(c, a) {
  if (HV_KAN[c.id] && !HV_KAN[c.id].includes(a.id)) return false;
  if (HV_KAN[a.id] && !HV_KAN[a.id].includes(c.id)) return false;
  return true;
}
export const EINDES = { NO2: 'NO3', SO3: 'SO4', HCO3: 'CO3' };

/* ---------- hydraten ---------- */
export const TEL = ['', 'mono', 'di', 'tri', 'tetra', 'penta', 'hexa', 'hepta', 'octa', 'nona', 'deca'];
/* [positief ion, negatief ion, aantal watermoleculen] */
export const HYDRATEN = [
  ['Cu2', 'SO4', 5], ['Fe2', 'SO4', 7], ['Mg', 'SO4', 7], ['Zn', 'SO4', 7], ['Ca', 'SO4', 2], ['Na', 'SO4', 10], ['Na', 'CO3', 10],
  ['Ba', 'Cl', 2], ['Mg', 'Cl', 6], ['Ca', 'Cl', 6], ['Al', 'Cl', 6], ['Fe3', 'Cl', 6], ['Cu2', 'Cl', 2], ['Sn2', 'Cl', 2],
  ['Cu2', 'NO3', 3], ['Zn', 'NO3', 6], ['Mg', 'NO3', 6], ['Ca', 'NO3', 4], ['Ba', 'OH', 8], ['Na', 'S', 9], ['Na', 'Ac', 3], ['Pb2', 'Ac', 3],
];

/* ---------- structuurformules ---------- */
export const COVALENTIE = { H: 1, F: 1, Cl: 1, Br: 1, I: 1, O: 2, S: 2, N: 3, P: 3, C: 4, Si: 4 };
const VALENTIE = { H: 1, F: 7, Cl: 7, Br: 7, I: 7, O: 6, S: 6, N: 5, P: 5, C: 4, Si: 4 };
/* Elke tekening is een raster: een punt is een lege plek. Twee atomen naast of onder elkaar kunnen een binding krijgen.
   `niet`: plekken waar geen binding aangeboden wordt, omdat er anders een tweede goede tekening ontstaat. */
const S = (f, naam, raster, extra = {}) => ({ f, naam, raster, ...extra });
export const STRUCTUREN = [
  S('H2', 'waterstof', 'H H'), S('O2', 'zuurstof', 'O O'), S('N2', 'stikstof', 'N N'), S('Cl2', 'chloor', 'Cl Cl'),
  S('HCl', 'waterstofchloride', 'H Cl'), S('H2O', 'water', 'H O H'), S('H2S', 'waterstofsulfide', 'H S H'), S('H2O2', 'waterstofperoxide', 'H O O H'),
  S('Cl2O', 'dichloormono-oxide', 'Cl O Cl'), S('NH3', 'ammoniak', 'H N H / . H .'), S('PCl3', 'fosfortrichloride', 'Cl P Cl / . Cl .'),
  S('NCl3', 'stikstoftrichloride', 'Cl N Cl / . Cl .'), S('N2H4', 'hydrazine', 'H N N H / . H H .'),
  S('CH4', 'methaan', '. H . / H C H / . H .'), S('CCl4', 'koolstoftetrachloride', '. Cl . / Cl C Cl / . Cl .'), S('SiCl4', 'siliciumtetrachloride', '. Cl . / Cl Si Cl / . Cl .'),
  S('CH3Cl', 'chloormethaan', '. H . / H C Cl / . H .'), S('CHCl3', 'trichloormethaan', '. Cl . / H C Cl / . Cl .'),
  S('CO2', 'koolstofdioxide', 'O C O'), S('CS2', 'koolstofdisulfide', 'S C S'), S('HCN', 'waterstofcyanide', 'H C N'), S('CH2O', 'methanal', '. O . / H C H'),
  S('C2H6', 'ethaan', '. H H . / H C C H / . H H .'), S('C2H4', 'etheen', '. H H . / . C C . / . H H .'), S('C2H2', 'ethyn', 'H C C H'),
  S('C3H8', 'propaan', '. H H H . / H C C C H / . H H H .'), S('C3H6', 'propeen', '. H H H . / H C C C H / . . . H .'),
  S('CH4O', 'methanol', '. H . . / H C O H / . H . .'), S('C2H6O', 'ethanol', '. H H . . / H C C O H / . H H . .'),
  S('C2H6O', 'methoxymethaan', '. H . H . / H C O C H / . H . H .'), S('CH5N', 'methaanamine', '. H . . / H C N H / . H H .'),
  S('CH2O2', 'methaanzuur', '. O . . / H C O H'), S('C2H4O2', 'ethaanzuur', '. H O . . / H C C O H / . H . . .', { niet: [[0, 1]] }), S('C2H5Cl', 'chloorethaan', '. H H . / H C C Cl / . H H .'),
];
STRUCTUREN.forEach((s, i) => { s.id = 'str' + i; });

/* De atomen en de plekken waar een binding kan komen. */
export function plan(s) {
  if (s.plan) return s.plan;
  const atomen = [], op = {};
  s.raster.split('/').forEach((r, y) => r.trim().split(/\s+/).forEach((el, x) => { if (el !== '.') { op[x + ',' + y] = atomen.length; atomen.push({ el, x, y }); } }));
  const niet = new Set((s.niet || []).map(p => p.join('-'))), plekken = [];
  atomen.forEach((a, i) => [[1, 0], [0, 1]].forEach(([dx, dy]) => { const j = op[(a.x + dx) + ',' + (a.y + dy)]; if (j != null && !niet.has(i + '-' + j)) plekken.push([i, j]); }));
  return (s.plan = { atomen, plekken, breed: Math.max(...atomen.map(a => a.x)) + 1, hoog: Math.max(...atomen.map(a => a.y)) + 1 });
}
const som = (p, orde, i) => p.plekken.reduce((t, [a, b], k) => t + (a === i || b === i ? orde[k] : 0), 0);
function samenhang(p, orde) {
  const gezien = new Set([0]), rij = [0];
  while (rij.length) { const i = rij.pop(); p.plekken.forEach(([a, b], k) => { if (!orde[k]) return; const j = a === i ? b : b === i ? a : -1; if (j >= 0 && !gezien.has(j)) { gezien.add(j); rij.push(j); } }); }
  return gezien.size === p.atomen.length;
}
/* Alle tekeningen die bij de covalenties passen (de test eist er precies één). */
export function oplossingen(s) {
  const p = plan(s), uit = [], orde = p.plekken.map(() => 0), over = p.atomen.map(a => COVALENTIE[a.el]);
  const laatste = p.atomen.map((_, i) => p.plekken.reduce((m, [a, b], k) => a === i || b === i ? k : m, -1));
  (function zoek(k) {
    if (k === p.plekken.length) { if (over.every(o => o === 0) && samenhang(p, orde)) uit.push([...orde]); return; }
    const [a, b] = p.plekken[k];
    for (let o = 0; o <= Math.min(3, over[a], over[b]); o++) {
      over[a] -= o; over[b] -= o; orde[k] = o;
      if (!(laatste[a] === k && over[a]) && !(laatste[b] === k && over[b])) zoek(k + 1);
      over[a] += o; over[b] += o; orde[k] = 0;
    }
  })(0);
  return uit;
}
export const goed = s => (s.goed ||= oplossingen(s)[0]);
/* Hoeveel bindingen heeft elk atoom nu? */
export const stand = (s, orde) => plan(s).atomen.map((a, i) => ({ el: a.el, nu: som(plan(s), orde, i), moet: COVALENTIE[a.el] }));
export function controleer(s, orde) {
  const st = stand(s, orde);
  if (orde.every(o => !o)) return { ok: false, leeg: true, msg: 'Teken eerst bindingen. Tik op de stippellijnen tussen de atomen.' };
  const veel = st.findIndex(a => a.nu > a.moet), weinig = st.findIndex(a => a.nu < a.moet), n = k => `${k} ${k === 1 ? 'binding' : 'bindingen'}`;
  if (veel >= 0) return { ok: false, atoom: veel, msg: `Een ${st[veel].el}-atoom heeft nu ${n(st[veel].nu)}. De covalentie van ${st[veel].el} is ${st[veel].moet}: dat zijn er te veel.` };
  if (weinig >= 0) return { ok: false, atoom: weinig, msg: `Een ${st[weinig].el}-atoom heeft nu ${n(st[weinig].nu)}. De covalentie van ${st[weinig].el} is ${st[weinig].moet}: er ${st[weinig].moet - st[weinig].nu === 1 ? 'moet' : 'moeten'} er nog ${st[weinig].moet - st[weinig].nu} bij.` };
  if (!samenhang(plan(s), orde)) return { ok: false, msg: 'Elk atoom heeft genoeg bindingen, maar je hebt losse stukken. Alle atomen moeten samen één molecuul vormen.' };
  return { ok: true };
}
export const SOORT_BINDING = ['geen binding', 'enkele binding', 'dubbele binding', 'drievoudige binding'];

/* ---------- 3D-vorm uit een structuurformule ---------- */
const plus = (a, b, k = 1) => a.map((v, i) => v + b[i] * k), maal = (a, k) => a.map(v => v * k), dot = (a, b) => a.reduce((s, v, i) => s + v * b[i], 0);
const kruis = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]], een = a => { const l = Math.hypot(...a) || 1; return maal(a, 1 / l); };
/* els: atoomsoorten. bindingen: [i, j, orde]. lengte(a, b): afstand. Geen ringen. Elk atoom krijgt 2, 3 of 4 richtingen (bindingen + vrije elektronenparen). */
export function vorm(els, bindingen, lengte) {
  const pos = els.map(() => null), bij = i => bindingen.filter(b => b[0] === i || b[1] === i).map(b => [b[0] === i ? b[1] : b[0], b[2] || 1]);
  const start = els.findIndex((_, i) => bij(i).length === 1);
  pos[start] = [0, 0, 0];
  (function zet(i, terug, ref, ouder) {
    const buren = bij(i), kind = buren.filter(([j]) => j !== ouder).sort((a, b) => (els[a[0]] === 'H') - (els[b[0]] === 'H'));
    const vrij = Math.max(0, Math.floor((VALENTIE[els[i]] - buren.reduce((s, b) => s + b[1], 0)) / 2)), aantal = buren.length + vrij;
    let ri;
    if (ouder == null) ri = [[1, 0, 0]];
    else if (aantal <= 2) ri = [maal(terug, -1)];
    else if (aantal === 3) ri = [-1, 1].map(k => plus(maal(terug, -.5), ref, k * .866));
    else { const dwars = kruis(terug, ref), draai = els[i] !== 'C' && els[i] === els[ouder] ? 70 : 0; /* O–O en N–N zijn gedraaid */ ri = [180, 60, -60].map(g => { const h = (g - draai) * Math.PI / 180; return plus(plus(maal(terug, -1 / 3), ref, .943 * Math.cos(h)), dwars, .943 * Math.sin(h)); }); }
    kind.forEach(([j, o], k) => {
      const r = een(ri[k]); pos[j] = plus(pos[i], r, lengte(els[i], els[j]) * (o > 1 ? .92 : 1));
      const kant = ouder == null ? [0, 1, 0] : terug; let rf = plus(kant, r, -dot(kant, r)); if (Math.hypot(...rf) < 1e-3) rf = ref;
      zet(j, maal(r, -1), een(rf), i);
    });
  })(start, null, [0, 1, 0], null);
  const m = [0, 1, 2].map(k => pos.reduce((s, p) => s + p[k], 0) / pos.length);
  return { atoms: els.map((el, i) => ({ el, p: plus(pos[i], m, -1) })), bonds: bindingen.map(b => [b[0], b[1], b[2] || 1]) };
}
export function vormVan(s, lengte) {
  const p = plan(s), o = goed(s);
  return vorm(p.atomen.map(a => a.el), p.plekken.map(([a, b], k) => [a, b, o[k]]).filter(b => b[2]), lengte);
}
/* Glucose heeft een ring: vijf C en één O om de beurt iets hoger en lager. */
export function glucose(lengte) {
  const atoms = [], bonds = [], zet = (el, p) => atoms.push({ el, p }) - 1, R = lengte('C', 'C') * .96, ring = [];
  for (let k = 0; k < 6; k++) { const h = k * Math.PI / 3; ring.push(zet(k ? 'C' : 'O', [R * Math.cos(h), R * Math.sin(h), k % 2 ? .28 : -.28])); }
  ring.forEach((i, k) => bonds.push([i, ring[(k + 1) % 6], 1]));
  ring.slice(1).forEach((i, k) => {
    const p = atoms[i].p, uit = een([p[0], p[1], 0]), op = p[2] > 0 ? 1 : -1, d = een(plus(uit, [0, 0, 1], -op * .33));
    bonds.push([i, zet('H', plus(p, [0, 0, op], lengte('C', 'H'))), 1]);
    let vast = i, q = p;
    if (k === 4) { q = plus(p, d, lengte('C', 'C')); vast = zet('C', q); bonds.push([i, vast, 1]); for (const s of [1, -1]) bonds.push([vast, zet('H', plus(q, een(plus(maal(d, .4), [0, 0, s])), lengte('C', 'H'))), 1]); }
    const o = plus(q, d, lengte('C', 'O')), oi = zet('O', o); bonds.push([vast, oi, 1]);
    bonds.push([oi, zet('H', plus(o, een(plus(d, [0, 0, op], .8)), lengte('O', 'H'))), 1]);
  });
  return { atoms, bonds };
}

/* ---------- stoffen met een eigen naam ---------- */
/* str: tekening uit STRUCTUREN; graaf: losse beschrijving voor stoffen waarvan het lab geen structuurformule vraagt. */
const st = n => STRUCTUREN.find(s => s.naam === n);
export const EIGEN = [
  { f: 'NH3', n: 'ammoniak', tip: 'Een gas met een scherpe geur. Opgelost in water zit het in schoonmaakmiddel.', str: st('ammoniak') },
  { f: 'CH3COOH', n: 'azijnzuur', alts: ['ethaanzuur'], ook: ['C2H4O2'], tip: 'Dit zuur zit in tafelazijn. Een molecuul heeft 2 C-atomen.', str: st('ethaanzuur') },
  { f: 'H3PO4', n: 'fosforzuur', tip: 'Dit zuur zit in cola. In een molecuul zitten 3 H-atomen.', graaf: [['P', 'O', 'O', 'O', 'O', 'H', 'H', 'H'], [[0, 1, 2], [0, 2, 1], [0, 3, 1], [0, 4, 1], [2, 5, 1], [3, 6, 1], [4, 7, 1]]] },
  { f: 'C6H12O6', n: 'glucose', tip: 'Deze suiker maken planten bij de fotosynthese. Een molecuul heeft 6 C-atomen.', ring: true },
  { f: 'HNO3', n: 'salpeterzuur', tip: 'Haal je H⁺ weg, dan blijft het nitraation over.', graaf: [['N', 'O', 'O', 'O', 'H'], [[0, 1, 2], [0, 2, 1], [0, 3, 1], [3, 4, 1]]] },
  { f: 'H2SO4', n: 'zwavelzuur', tip: 'Haal je twee keer H⁺ weg, dan blijft het sulfaation over.', graaf: [['S', 'O', 'O', 'O', 'O', 'H', 'H'], [[0, 1, 2], [0, 2, 2], [0, 3, 1], [0, 4, 1], [3, 5, 1], [4, 6, 1]]] },
  { f: 'H2O', n: 'water', tip: 'Een molecuul heeft 3 atomen.', str: st('water') },
  { f: 'H2O2', n: 'waterstofperoxide', tip: 'Lijkt op water, maar een molecuul heeft één O-atoom meer.', str: st('waterstofperoxide') },
  ...[['H', 'waterstof'], ['N', 'stikstof'], ['O', 'zuurstof'], ['F', 'fluor'], ['Cl', 'chloor'], ['Br', 'broom'], ['I', 'jood']].map(([e, n]) =>
    ({ f: e + '2', n, alts: ['di' + n], tip: 'Een element dat uit moleculen van twee dezelfde atomen bestaat.', graaf: [[e, e], [[0, 1, COVALENTIE[e]]]], twee: true })),
];
export function vormEigen(e, lengte) {
  if (e.ring) return glucose(lengte);
  if (e.str) return vormVan(e.str, lengte);
  return vorm(...e.graaf, lengte);
}
/* Samengestelde ionen die niet met een vaste vorm te tekenen zijn. */
export const ION_GRAAF = {
  HCO3: [['C', 'O', 'O', 'O', 'H'], [[0, 1, 2], [0, 2, 1], [0, 3, 1], [3, 4, 1]]],
  Ac: [['C', 'C', 'O', 'O', 'H', 'H', 'H'], [[0, 1, 1], [1, 2, 2], [1, 3, 1], [0, 4, 1], [0, 5, 1], [0, 6, 1]]],
};
