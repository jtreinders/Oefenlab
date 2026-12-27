/* =====================================================================
   Redoxreacties (havo/vwo) – het model
   Redoxtabel (standaardelektrodepotentialen bij 298 K), sterkste oxidator
   en reductor, halfreacties, totaalreactie en bronspanning. Geen DOM.
   ===================================================================== */

/* ---------- formules lezen: atomen en lading ---------- */
const SUB = '₀₁₂₃₄₅₆₇₈₉', SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
export function lees(f) {
  if (f === 'e⁻') return {atomen: {}, lading: -1};
  let m = f.match(/([⁰¹²³⁴⁵⁶⁷⁸⁹]*)([⁺⁻])$/), lading = 0, kern = f;
  if (m) { lading = (m[1] ? +[...m[1]].map(c => SUP.indexOf(c)).join('') : 1) * (m[2] === '⁺' ? 1 : -1); kern = f.slice(0, -m[0].length); }
  const atomen = {};
  for (const [, el, n] of kern.matchAll(/([A-Z][a-z]?)([₀₁₂₃₄₅₆₇₈₉]*)/g)) atomen[el] = (atomen[el] || 0) + (n ? +[...n].map(c => SUB.indexOf(c)).join('') : 1);
  return {atomen, lading};
}

/* ---------- de redoxtabel ----------
   links: oxidator-kant (met de elektronen), rechts: reductor-kant.
   Waarden: Binas havo/vwo 7e editie, tabel 48 (nagekeken 16-12-2026); Br₂ is hier opgelost broom (broomwater).
   voorwaarde: 'zuur' = als oxidator alleen met H⁺ erbij (H⁺ staat links), 'niet-zuur' = alleen zonder H⁺.
   Lees je een zuur-halfreactie andersom (reductor), dan ontstaat er juist H⁺: zuur is dan niet nodig (#2465). Zie kanRed. */
const H = (E0, links, e, rechts, o = {}) => ({E0, links, e, rechts, ...o});
export const TABEL = [
  H(2.87, [[1, 'F₂']], 2, [[2, 'F⁻']]),
  H(1.78, [[1, 'H₂O₂'], [2, 'H⁺']], 2, [[2, 'H₂O']], {voorwaarde: 'zuur'}),
  H(1.51, [[1, 'MnO₄⁻'], [8, 'H⁺']], 5, [[1, 'Mn²⁺'], [4, 'H₂O']], {voorwaarde: 'zuur'}),
  H(1.36, [[1, 'Cl₂']], 2, [[2, 'Cl⁻']]),
  H(1.36, [[1, 'Cr₂O₇²⁻'], [14, 'H⁺']], 6, [[2, 'Cr³⁺'], [7, 'H₂O']], {voorwaarde: 'zuur'}),
  H(1.23, [[1, 'O₂'], [4, 'H⁺']], 4, [[2, 'H₂O']], {voorwaarde: 'zuur'}),
  H(1.09, [[1, 'Br₂']], 2, [[2, 'Br⁻']]),
  H(0.96, [[1, 'NO₃⁻'], [4, 'H⁺']], 3, [[1, 'NO'], [2, 'H₂O']], {voorwaarde: 'zuur'}),
  H(0.80, [[1, 'Ag⁺']], 1, [[1, 'Ag']]),
  H(0.77, [[1, 'Fe³⁺']], 1, [[1, 'Fe²⁺']]),
  H(0.70, [[1, 'O₂'], [2, 'H⁺']], 2, [[1, 'H₂O₂']], {voorwaarde: 'zuur'}),
  H(0.60, [[1, 'MnO₄⁻'], [2, 'H₂O']], 3, [[1, 'MnO₂'], [4, 'OH⁻']], {voorwaarde: 'niet-zuur'}),
  H(0.54, [[1, 'I₂']], 2, [[2, 'I⁻']]),
  H(0.40, [[1, 'O₂'], [2, 'H₂O']], 4, [[4, 'OH⁻']], {voorwaarde: 'niet-zuur'}),
  H(0.34, [[1, 'Cu²⁺']], 2, [[1, 'Cu']]),
  H(0.17, [[1, 'SO₄²⁻'], [4, 'H⁺']], 2, [[1, 'SO₂'], [2, 'H₂O']], {voorwaarde: 'zuur'}),
  H(0.00, [[2, 'H⁺']], 2, [[1, 'H₂']], {voorwaarde: 'zuur'}),
  H(-0.13, [[1, 'Pb²⁺']], 2, [[1, 'Pb']]),
  H(-0.14, [[1, 'Sn²⁺']], 2, [[1, 'Sn']]),
  H(-0.26, [[1, 'Ni²⁺']], 2, [[1, 'Ni']]),
  H(-0.45, [[1, 'Fe²⁺']], 2, [[1, 'Fe']]),
  H(-0.76, [[1, 'Zn²⁺']], 2, [[1, 'Zn']]),
  H(-0.83, [[2, 'H₂O']], 2, [[1, 'H₂'], [2, 'OH⁻']], {voorwaarde: 'niet-zuur'}),
  H(-1.66, [[1, 'Al³⁺']], 3, [[1, 'Al']]),
  H(-2.37, [[1, 'Mg²⁺']], 2, [[1, 'Mg']]),
  H(-2.71, [[1, 'Na⁺']], 1, [[1, 'Na']]),
  H(-2.93, [[1, 'K⁺']], 1, [[1, 'K']]),
].map((h, i) => ({...h, id: i, ox: h.links[0][1], red: h.rechts[0][1]}));

/* ---------- tekst van een halfreactie ---------- */
const term = ([n, s]) => (n > 1 ? n + ' ' : '') + s;
export const zijde = l => l.map(term).join(' + ');
export const alsReductie = h => `${zijde([...h.links, [h.e, 'e⁻']])} → ${zijde(h.rechts)}`;
export const alsOxidatie = h => `${zijde(h.rechts)} → ${zijde([...h.links, [h.e, 'e⁻']])}`;
export const komma = (x, d = 2) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(d).replace('.', ',');
export const volt = x => `${x > 0 ? '+' : ''}${komma(x)} V`;

/* klopt een halfreactie (atomen en lading)? */
export function klopt(h) {
  const som = (l, metE) => { const a = {}; let q = 0; for (const [n, s] of l) { const p = lees(s); for (const [el, k] of Object.entries(p.atomen)) a[el] = (a[el] || 0) + n * k; q += n * p.lading; } if (metE) q -= metE; return {a, q}; };
  const L = som(h.links, h.e), R = som(h.rechts, 0);
  const els = new Set([...Object.keys(L.a), ...Object.keys(R.a)]);
  return [...els].every(el => (L.a[el] || 0) === (R.a[el] || 0)) && L.q === R.q;
}

/* ---------- oplossingen en stoffen ---------- */
export const OPLOSSINGEN = [
  {id: 'kmno4z', naam: 'aangezuurde kaliumpermanganaatoplossing', d: ['K⁺', 'MnO₄⁻', 'H⁺', 'SO₄²⁻']},
  {id: 'kmno4', naam: 'kaliumpermanganaatoplossing (niet aangezuurd)', d: ['K⁺', 'MnO₄⁻']},
  {id: 'dichromaat', naam: 'aangezuurde kaliumdichromaatoplossing', d: ['K⁺', 'Cr₂O₇²⁻', 'H⁺', 'SO₄²⁻']},
  {id: 'h2o2', naam: 'waterstofperoxide-oplossing', d: ['H₂O₂']},
  {id: 'h2o2z', naam: 'aangezuurde waterstofperoxide-oplossing', d: ['H₂O₂', 'H⁺', 'SO₄²⁻']},
  {id: 'chloorwater', naam: 'chloorwater', d: ['Cl₂']},
  {id: 'broomwater', naam: 'broomwater', d: ['Br₂']},
  {id: 'jood', naam: 'joodoplossing', d: ['I₂']},
  {id: 'ki', naam: 'kaliumjodide-oplossing', d: ['K⁺', 'I⁻']},
  {id: 'kbr', naam: 'kaliumbromide-oplossing', d: ['K⁺', 'Br⁻']},
  {id: 'nacl', naam: 'natriumchloride-oplossing', d: ['Na⁺', 'Cl⁻']},
  {id: 'fe2', naam: 'ijzer(II)sulfaatoplossing', d: ['Fe²⁺', 'SO₄²⁻']},
  {id: 'fe3', naam: 'ijzer(III)chloride-oplossing', d: ['Fe³⁺', 'Cl⁻']},
  {id: 'agno3', naam: 'zilvernitraatoplossing', d: ['Ag⁺', 'NO₃⁻']},
  {id: 'cuso4', naam: 'kopersulfaatoplossing', d: ['Cu²⁺', 'SO₄²⁻']},
  {id: 'zncl2', naam: 'zinkchloride-oplossing', d: ['Zn²⁺', 'Cl⁻']},
  {id: 'pbno3', naam: 'lood(II)nitraatoplossing', d: ['Pb²⁺', 'NO₃⁻']},
  {id: 'hcl', naam: 'zoutzuur', d: ['H⁺', 'Cl⁻']},
  {id: 'h2so4', naam: 'verdund zwavelzuur', d: ['H⁺', 'SO₄²⁻']},
  {id: 'hno3', naam: 'verdund salpeterzuur', d: ['H⁺', 'NO₃⁻']},
  {id: 'naoh', naam: 'natronloog', d: ['Na⁺', 'OH⁻']},
  {id: 'so2', naam: 'zwaveldioxide-oplossing', d: ['SO₂']},
  {id: 'zn', naam: 'zink', d: ['Zn']},
  {id: 'fe', naam: 'ijzer', d: ['Fe']},
  {id: 'cu', naam: 'koper', d: ['Cu']},
  {id: 'ag', naam: 'zilver', d: ['Ag']},
  {id: 'mg', naam: 'magnesium', d: ['Mg']},
  {id: 'pb', naam: 'lood', d: ['Pb']},
  {id: 'na', naam: 'natrium', d: ['Na']},
  {id: 'water', naam: 'water', d: []},
];
export const oplossing = id => OPLOSSINGEN.find(x => x.id === id);
export const deeltjesVan = ids => [...new Set([...ids.flatMap(id => oplossing(id).d), 'H₂O'])];

/* welke halfreacties kunnen meedoen? */
const magVoorwaarde = (h, d) => !h.voorwaarde || (h.voorwaarde === 'zuur' ? d.includes('H⁺') : !d.includes('H⁺'));
export const kanOx = (h, d) => d.includes(h.ox) && magVoorwaarde(h, d) && (h.voorwaarde !== 'niet-zuur' || h.ox !== 'MnO₄⁻' || true);
/* Een reductor uit een zuur-halfreactie heeft zelf geen H⁺ nodig: SO₂ en H₂O₂ doen ook zonder zuur mee.
   Uitzondering is water: dat laat het lab weg als reductor (besluit JT 27-12-2026, #2531), behalve bij F₂.
   Anders zouden chloorwater en aangezuurd permanganaat volgens de tabel met water zelf reageren, en dat gaat in de praktijk heel langzaam. */
export const kanRed = (h, d) => d.includes(h.red) && (h.red === 'H₂O' ? d.includes('F₂') : h.voorwaarde === 'zuur' || magVoorwaarde(h, d));
/* staat water als reductor in de tabel onder deze oxidator, terwijl het lab die reactie weglaat? */
const V_WATER = TABEL.find(h => h.red === 'H₂O' && h.ox === 'O₂').E0;
export const waterWeggelaten = b => !!b.ox && b.ox.ox !== 'F₂' && b.ox.E0 > V_WATER && !(b.red && b.red.E0 < V_WATER);
/* Ag⁺ met een halogenide-ion geeft een neerslag. Bij jodide voorspelt de tabel ook een redoxreactie (2 Ag⁺ + 2 I⁻ → 2 Ag + I₂),
   maar in de proef zie je alleen het neerslag: het lab laat die redoxreactie weg (#2531). */
const NEERSLAG = {'I⁻': ['AgI', 'geel'], 'Br⁻': ['AgBr', 'lichtgeel'], 'Cl⁻': ['AgCl', 'wit']};
export function neerslag(d) { const ion = d.includes('Ag⁺') && Object.keys(NEERSLAG).find(i => d.includes(i)); return ion ? {ion, zout: NEERSLAG[ion][0], kleur: NEERSLAG[ion][1], vgl: `Ag⁺ + ${ion} → ${NEERSLAG[ion][0]}`} : null; }
export function rolVan(f) {
  const ox = TABEL.some(h => h.ox === f), red = TABEL.some(h => h.red === f);
  return ox && red ? 'beide' : ox ? 'oxidator' : red ? 'reductor' : 'geen';
}

/* ---------- totaalreactie ---------- */
const ggd = (a, b) => b ? ggd(b, a % b) : a;
export function totaal(ox, red) {
  const k = ox.e * red.e / ggd(ox.e, red.e), a = k / ox.e, b = k / red.e;
  const L = new Map(), R = new Map();
  const zet = (m, l, f) => l.forEach(([n, s]) => m.set(s, (m.get(s) || 0) + n * f));
  zet(L, ox.links, a); zet(R, ox.rechts, a); zet(L, red.rechts, b); zet(R, red.links, b);
  const ruw = {L: new Map(L), R: new Map(R)};
  /* H⁺ en OH⁻ aan dezelfde kant vormen samen water */
  for (const m of [L, R]) { const w = Math.min(m.get('H⁺') || 0, m.get('OH⁻') || 0); if (w) { m.set('H⁺', m.get('H⁺') - w); m.set('OH⁻', m.get('OH⁻') - w); m.set('H₂O', (m.get('H₂O') || 0) + w); } }
  for (const s of [...L.keys()]) if (R.has(s)) { const m = Math.min(L.get(s), R.get(s)); L.set(s, L.get(s) - m); R.set(s, R.get(s) - m); }
  const lijst = m => [...m].filter(([, n]) => n > 0).map(([s, n]) => [n, s]);
  const tekst = (l, r) => `${zijde(l)} → ${zijde(r)}`;
  return {a, b, k, links: lijst(L), rechts: lijst(R), vgl: tekst(lijst(L), lijst(R)), ruw: tekst([...ruw.L].map(([s, n]) => [n, s]), [...ruw.R].map(([s, n]) => [n, s])), weggestreept: [...ruw.L.keys()].some(s => ruw.R.has(s))};
}

/* ---------- een mengsel beoordelen ---------- */
export function beoordeel(d) {
  const oxen = TABEL.filter(h => kanOx(h, d)), reds = TABEL.filter(h => kanRed(h, d));
  const ox = oxen.reduce((b, h) => !b || h.E0 > b.E0 ? h : b, null), red = reds.reduce((b, h) => !b || h.E0 < b.E0 ? h : b, null);
  const ns = neerslag(d), doorNeerslag = !!(ns && ox && red && ox.ox === 'Ag⁺' && red.red === ns.ion && ox.E0 > red.E0);   // het neerslag gaat vóór
  const verloopt = !!(ox && red && ox.E0 > red.E0 && ox !== red) && !doorNeerslag;
  return {d, oxen, reds, ox, red, verloopt, neerslag: ns, doorNeerslag, dV: ox && red ? ox.E0 - red.E0 : null, tot: verloopt ? totaal(ox, red) : null};
}

/* =====================================================================
   Vraaggeneratoren
   ===================================================================== */
let RNG = Math.random;
export const zetRandom = f => { RNG = f; };
export const kies = l => l[Math.floor(RNG() * l.length)];
export const hussel = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(RNG() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

export const ROL_DEELTJES = ['MnO₄⁻', 'Cl₂', 'Br₂', 'I₂', 'Ag⁺', 'Cu²⁺', 'Zn²⁺', 'Cr₂O₇²⁻', 'F₂', 'Zn', 'Mg', 'Cu', 'Fe', 'Na', 'Cl⁻', 'I⁻', 'Br⁻', 'SO₂', 'Fe²⁺', 'H₂O₂', 'H₂O', 'Fe³⁺', 'Al'];
export function genRol() { const f = kies(ROL_DEELTJES); return {f, rol: rolVan(f)}; }

/* halfreactie herkennen: de juiste en foute varianten */
export function genHalf() {
  const h = kies(TABEL.filter(x => x.ox !== 'K⁺')), alsOx = RNG() < .5;
  const goed = alsOx ? alsOxidatie(h) : alsReductie(h);
  const fout = new Set();
  const varE = (e) => alsOx ? `${zijde(h.rechts)} → ${zijde([...h.links, [e, 'e⁻']])}` : `${zijde([...h.links, [e, 'e⁻']])} → ${zijde(h.rechts)}`;
  fout.add(varE(h.e === 1 ? 2 : h.e - 1)); fout.add(varE(h.e + 1));
  // elektronen aan de verkeerde kant
  fout.add(alsOx ? `${zijde([...h.rechts, [h.e, 'e⁻']])} → ${zijde(h.links)}` : `${zijde(h.links)} → ${zijde([...h.rechts, [h.e, 'e⁻']])}`);
  const hp = h.links.find(x => x[1] === 'H⁺');
  if (hp) { const l2 = h.links.map(x => x[1] === 'H⁺' ? [x[0] / 2, 'H⁺'] : x).filter(x => Number.isInteger(x[0])); fout.add(alsOx ? `${zijde(h.rechts)} → ${zijde([...l2, [h.e, 'e⁻']])}` : `${zijde([...l2, [h.e, 'e⁻']])} → ${zijde(h.rechts)}`); }
  fout.delete(goed);
  return {h, alsOx, goed, opties: hussel([goed, ...hussel([...fout]).slice(0, 3)])};
}

/* mengsels waar iets gebeurt (of niet) */
const PAREN = [
  ['kmno4z', 'fe2'], ['kmno4z', 'ki'], ['kmno4z', 'h2o2'], ['kmno4z', 'so2'], ['dichromaat', 'fe2'], ['dichromaat', 'ki'], ['h2o2z', 'ki'], ['h2o2z', 'fe2'],
  ['chloorwater', 'ki'], ['chloorwater', 'kbr'], ['broomwater', 'ki'], ['broomwater', 'nacl'], ['jood', 'kbr'], ['fe3', 'ki'], ['fe3', 'cu'], ['fe3', 'kbr'],
  ['agno3', 'cu'], ['cuso4', 'zn'], ['cuso4', 'fe'], ['cuso4', 'ag'], ['zncl2', 'cu'], ['pbno3', 'zn'], ['hcl', 'zn'], ['hcl', 'mg'], ['hcl', 'cu'], ['h2so4', 'fe'],
  ['hno3', 'cu'], ['water', 'na'], ['naoh', 'cu'], ['h2so4', 'ag'], ['kbr', 'ki'], ['cuso4', 'cu'],
];
export function genMengsel(filter = () => true) {
  for (let t = 0; t < 100; t++) { const p = kies(PAREN), b = beoordeel(deeltjesVan(p)); if (filter(b)) return {ids: p, namen: p.map(id => oplossing(id).naam), ...b}; }
  throw new Error('geen mengsel');
}
/* totaalreactie: de juiste en foute varianten */
export function totaalOpties(b) {
  const goed = b.tot.vgl, fout = new Set();
  const opgeteld = totaal({...b.ox, e: 1}, {...b.red, e: 1});           // elektronen niet gelijk gemaakt
  if (b.ox.e !== b.red.e) { const L = [...b.ox.links, ...b.red.rechts], R = [...b.ox.rechts, ...b.red.links]; fout.add(`${zijde(L)} → ${zijde(R)}`); }
  void opgeteld;
  if (b.tot.weggestreept) fout.add(b.tot.ruw);
  fout.add(`${zijde(b.tot.rechts)} → ${zijde(b.tot.links)}`);             // omgekeerd
  const ander = TABEL.find(h => h !== b.red && h.red !== b.red.red && (kanRed(h, b.d) || (h.red === 'H₂O' && b.red.E0 < V_WATER && magVoorwaarde(h, b.d))) && h.E0 < b.ox.E0);   // water blijft een goede afleider
  if (ander) fout.add(totaal(b.ox, ander).vgl);
  fout.delete(goed);
  return {goed, opties: hussel([goed, ...[...fout].slice(0, 3)])};
}
/* halfreactie opstellen: hoeveel H₂O, H⁺ en e⁻? (alleen halfreacties met H⁺ en H₂O) */
export function genOpstellen() {
  const h = kies(TABEL.filter(x => x.voorwaarde === 'zuur' && x.rechts.some(y => y[1] === 'H₂O') && x.ox !== 'H⁺'));
  const n = s => (h.links.find(x => x[1] === s) || h.rechts.find(x => x[1] === s) || [0])[0];
  return {h, h2o: n('H₂O'), hplus: n('H⁺'), e: h.e, ox: h.links[0], red: h.rechts[0]};
}
