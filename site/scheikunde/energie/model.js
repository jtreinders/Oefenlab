/* =====================================================================
   Energie bij reacties – rekenmodel (zonder tekenen, ook te testen met Node)

   Vormingswarmte Ef in J mol⁻¹ bij 298 K en standaarddruk (afgeronde tabelwaarden, NBS),
   S° in J mol⁻¹ K⁻¹ (alleen voor het niveau hbo/wo). Elementen hebben Ef = 0.
   Reactiewarmte: ΔE = Σ coëf · Ef(reactieproducten) − Σ coëf · Ef(beginstoffen)  (wet van Hess).
   ===================================================================== */

import {getalGoed, leesGetal as leesGedeeld} from '../../gedeeld/nakijken.js';
export const R = 8.314;
export const M_CO2 = 44.01;

/* f: formule met toestand · Ef: J/mol · S: J/(mol K) · el: element (Ef = 0 per definitie)
   Vormings- en verbrandingswarmten uit Binas havo/vwo (7e editie), tabel 56 en 57 (nagekeken 24-12-2026). */
export const STOFFEN = {
  h2o_l: {f: 'H₂O(l)', Ef: -2.86e5, S: 69.9},
  h2o_g: {f: 'H₂O(g)', Ef: -2.42e5, S: 188.8},
  co2: {f: 'CO₂(g)', Ef: -3.935e5, S: 213.8},
  co: {f: 'CO(g)', Ef: -1.105e5, S: 197.7},
  ch4: {f: 'CH₄(g)', Ef: -0.75e5, S: 186.3, naam: 'methaan'},
  c2h6: {f: 'C₂H₆(g)', Ef: -0.84e5, S: 229.6, naam: 'ethaan'},
  c3h8: {f: 'C₃H₈(g)', Ef: -1.04e5, S: 270.3, naam: 'propaan'},
  c4h10: {f: 'C₄H₁₀(g)', Ef: -1.26e5, S: 310.2, naam: 'butaan'},
  c8h18: {f: 'C₈H₁₈(l)', Ef: -2.50e5, S: 361.1, naam: 'octaan'},
  c2h4: {f: 'C₂H₄(g)', Ef: 0.52e5, S: 219.6, naam: 'etheen'},
  ch3oh: {f: 'CH₃OH(l)', Ef: -2.39e5, S: 126.8, naam: 'methanol'},
  c2h5oh: {f: 'C₂H₅OH(l)', Ef: -2.78e5, S: 160.7, naam: 'ethanol'},
  // Glucose staat niet in Binas tabel 57. Ef is zo gekozen dat de verbrandingswarmte gelijk is aan Binas tabel 56: −28,16 × 10⁵ J/mol.
  glucose: {f: 'C₆H₁₂O₆(s)', Ef: -12.61e5, S: 212.1, naam: 'glucose'},
  nh3: {f: 'NH₃(g)', Ef: -0.459e5, S: 192.8},
  no: {f: 'NO(g)', Ef: 0.913e5, S: 210.8},
  no2: {f: 'NO₂(g)', Ef: 0.332e5, S: 240.1},
  n2o4: {f: 'N₂O₄(g)', Ef: 0.111e5, S: 304.4},
  so2: {f: 'SO₂(g)', Ef: -2.97e5, S: 248.2},
  so3: {f: 'SO₃(g)', Ef: -3.96e5, S: 256.8},
  h2s: {f: 'H₂S(g)', Ef: -0.206e5, S: 205.8},
  caco3: {f: 'CaCO₃(s)', Ef: -12.08e5, S: 92.9},
  cao: {f: 'CaO(s)', Ef: -6.35e5, S: 38.1},
  fe2o3: {f: 'Fe₂O₃(s)', Ef: -8.24e5, S: 87.4},
  al2o3: {f: 'Al₂O₃(s)', Ef: -16.76e5, S: 50.9},
  cuo: {f: 'CuO(s)', Ef: -1.57e5, S: 42.6},
  o2: {f: 'O₂(g)', Ef: 0, S: 205.2, el: true},
  h2: {f: 'H₂(g)', Ef: 0, S: 130.7, el: true, naam: 'waterstof'},
  n2: {f: 'N₂(g)', Ef: 0, S: 191.6, el: true},
  fe: {f: 'Fe(s)', Ef: 0, S: 27.3, el: true},
  al: {f: 'Al(s)', Ef: 0, S: 28.3, el: true},
  cu: {f: 'Cu(s)', Ef: 0, S: 33.2, el: true},
};

/* Reacties. per: de stof waarop 'per mol' slaat. brandstof: verbranding (specifieke CO₂-emissie).
   water: de reactie bevat water dat als vloeistof (h2o_l) of als gas (h2o_g) kan ontstaan. */
export const REACTIES = [
  {id: 'methaan', naam: 'Verbranding van methaan (aardgas)', links: [['ch4', 1], ['o2', 2]], rechts: [['co2', 1], ['h2o_l', 2]], per: 'ch4', brandstof: true, water: true},
  {id: 'propaan', naam: 'Verbranding van propaan', links: [['c3h8', 1], ['o2', 5]], rechts: [['co2', 3], ['h2o_l', 4]], per: 'c3h8', brandstof: true, water: true},
  {id: 'octaan', naam: 'Verbranding van octaan (benzine)', links: [['c8h18', 2], ['o2', 25]], rechts: [['co2', 16], ['h2o_l', 18]], per: 'c8h18', brandstof: true, water: true},
  {id: 'ethanol', naam: 'Verbranding van ethanol', links: [['c2h5oh', 1], ['o2', 3]], rechts: [['co2', 2], ['h2o_l', 3]], per: 'c2h5oh', brandstof: true, water: true},
  {id: 'waterstof', naam: 'Verbranding van waterstof', links: [['h2', 2], ['o2', 1]], rechts: [['h2o_l', 2]], per: 'h2', brandstof: true, water: true},
  {id: 'glucose', naam: 'Verbranding van glucose (verbranding in je cellen)', links: [['glucose', 1], ['o2', 6]], rechts: [['co2', 6], ['h2o_l', 6]], per: 'glucose', brandstof: true, water: true},
  {id: 'fotosynthese', naam: 'Fotosynthese', links: [['co2', 6], ['h2o_l', 6]], rechts: [['glucose', 1], ['o2', 6]], per: 'glucose', water: true},
  {id: 'elektrolyse', naam: 'Elektrolyse van water', links: [['h2o_l', 2]], rechts: [['h2', 2], ['o2', 1]], per: 'h2o_l'},
  {id: 'ammoniak', naam: 'Ammoniaksynthese', links: [['n2', 1], ['h2', 3]], rechts: [['nh3', 2]], per: 'nh3'},
  {id: 'kalk', naam: 'Kalk branden (ontleding van calciumcarbonaat)', links: [['caco3', 1]], rechts: [['cao', 1], ['co2', 1]], per: 'caco3'},
  {id: 'thermiet', naam: 'Thermietreactie', links: [['al', 2], ['fe2o3', 1]], rechts: [['al2o3', 1], ['fe', 2]], per: 'fe2o3'},
  {id: 'koperoxide', naam: 'Vorming van koper(II)oxide', links: [['cu', 2], ['o2', 1]], rechts: [['cuo', 2]], per: 'cuo'},
  {id: 'so3', naam: 'Zwaveltrioxide maken', links: [['so2', 2], ['o2', 1]], rechts: [['so3', 2]], per: 'so3'},
  {id: 'n2o4', naam: 'Distikstoftetraoxide uit stikstofdioxide', links: [['no2', 2]], rechts: [['n2o4', 1]], per: 'n2o4'},
  {id: 'h2s', naam: 'Verbranding van diwaterstofsulfide', links: [['h2s', 2], ['o2', 3]], rechts: [['so2', 2], ['h2o_g', 2]], per: 'h2s', water: true},
  {id: 'etheen', naam: 'Etheen + waterstof → ethaan', links: [['c2h4', 1], ['h2', 1]], rechts: [['c2h6', 1]], per: 'c2h6'},
];
export const reactie = id => REACTIES.find(r => r.id === id);

/* water als vloeistof of als gas */
export function metWater(rx, fase = 'l') {
  if (!rx.water) return rx;
  const w = s => s === 'h2o_l' || s === 'h2o_g' ? 'h2o_' + fase : s;
  return {...rx, links: rx.links.map(([s, c]) => [w(s), c]), rechts: rx.rechts.map(([s, c]) => [w(s), c])};
}
export const som = (kant, veld = 'Ef') => kant.reduce((t, [s, c]) => t + c * STOFFEN[s][veld], 0);
/* ΔE voor de reactie zoals geschreven (J), en per mol van de stof 'per' */
export function reactiewarmte(rx) {
  const totaal = som(rx.rechts) - som(rx.links);
  const coef = [...rx.links, ...rx.rechts].find(([s]) => s === rx.per)[1];
  return {totaal, perMol: totaal / coef, producten: som(rx.rechts), beginstoffen: som(rx.links), coef};
}
export function entropie(rx) { return som(rx.rechts, 'S') - som(rx.links, 'S'); }
export function gibbs(rx, T) { return reactiewarmte(rx).totaal - T * entropie(rx); }
/* specifieke CO₂-emissie in g CO₂ per MJ (alleen voor verbrandingen) */
export function specifiekeCO2(rx) {
  const co2 = rx.rechts.find(([s]) => s === 'co2'), brandstof = rx.links.find(([s]) => s === rx.per);
  const molCO2 = co2 ? co2[1] / brandstof[1] : 0;
  return molCO2 * M_CO2 / (Math.abs(reactiewarmte(rx).perMol) / 1e6);
}
export const vglTekst = rx => {
  const kant = k => k.map(([s, c]) => `${c > 1 ? c + ' ' : ''}${STOFFEN[s].f}`).join(' + ');
  return `${kant(rx.links)} → ${kant(rx.rechts)}`;
};

/* =====================================================================
   Getallen: Nederlandse notatie en invoer
   ===================================================================== */
const SUP = {'⁰': '0', '¹': '1', '²': '2', '³': '3', '⁴': '4', '⁵': '5', '⁶': '6', '⁷': '7', '⁸': '8', '⁹': '9', '⁻': '-', '⁺': '+'};
const NAAR_SUP = {'0': '⁰', '1': '¹', '2': '²', '3': '³', '4': '⁴', '5': '⁵', '6': '⁶', '7': '⁷', '8': '⁸', '9': '⁹', '-': '⁻'};
// Getallen lezen en nakijken staat voor de hele site in gedeeld/nakijken.js.
export const leesGetal = s => leesGedeeld(s);
const sup = e => String(e).split('').map(c => NAAR_SUP[c]).join('');
const nl = (x, sig) => String(Number(x.toPrecision(sig))).replace('.', ',').replace('-', '−');
export function fmt(x, sig = 3) {
  if (!Number.isFinite(x)) return '–';
  if (x === 0) return '0';
  const e = Math.floor(Math.log10(Math.abs(x)));
  if (e < -3 || e >= 5) { let m = Number((x / 10 ** e).toPrecision(sig)), ee = e; if (Math.abs(m) >= 10) { m /= 10; ee++; } return `${nl(m, sig)} × 10${sup(ee)}`; }
  return nl(x, sig);
}
/* energie in de schrijfwijze van de tabellen: × 10⁵ J mol⁻¹ (met teken) */
export function fmt5(J, sig = 3) {
  if (J === 0) return '0';
  const m = J / 1e5, d = Math.max(0, sig - 1 - Math.floor(Math.log10(Math.abs(m))));
  return `${(m > 0 ? '+' : '−') + Math.abs(m).toFixed(Math.min(3, d)).replace('.', ',')} × 10⁵`;
}
// isGoed: een vaste marge, voor het herkennen van een denkfout. 0 is nooit goed bij een antwoord dat niet 0 is.
export const isGoed = (v, juist, marge = 0.02) => Number.isFinite(v) && (juist === 0 ? Math.abs(v) <= 1e-9 : v !== 0 && Math.abs(v - juist) <= Math.abs(juist) * marge);
// antwoordGoed: het nakijken van de leerling. Goed afgerond (minstens twee cijfers) is ook goed.
export const antwoordGoed = (v, juist, marge = 0.02) => getalGoed({antwoord: juist, tol: marge}, v);

/* =====================================================================
   Vraaggeneratoren voor Oefenen
   ===================================================================== */
const kies = (a, rng) => a[Math.floor(rng() * a.length)];
const rond = (x, d) => Math.round(x * 10 ** d) / 10 ** d;

/* 1. Exotherm of endotherm */
export const PROCESSEN = [
  ['Aardgas verbrandt in een cv-ketel.', 'exo', 'Bij verbranden komt energie vrij als warmte en licht.'],
  ['Water verdampt van je hand.', 'endo', 'Verdampen kost energie: de bindingen tussen de watermoleculen worden verbroken. Je hand koelt af.'],
  ['Waterdamp condenseert tegen een koude ruit.', 'exo', 'Bij condenseren ontstaan bindingen tussen moleculen. Daarbij komt energie vrij.'],
  ['Een plant maakt glucose met fotosynthese.', 'endo', 'Fotosynthese kost energie; die komt uit zonlicht.'],
  ['Water wordt ontleed met elektrolyse.', 'endo', 'Elektrolyse kost voortdurend elektrische energie.'],
  ['Kalksteen (CaCO₃) wordt in een oven ontleed tot ongebluste kalk.', 'endo', 'Ontleden kost hier veel warmte.'],
  ['Je lost ammoniumchloride op in water; de temperatuur daalt.', 'endo', 'De oplossing neemt warmte op uit de omgeving: endotherm.'],
  ['Je lost natriumhydroxide op in water; de temperatuur stijgt.', 'exo', 'Er komt warmte vrij: exotherm.'],
  ['Water bevriest tot ijs.', 'exo', 'Bij stollen komt energie vrij. Fruittelers gebruiken dit bij nachtvorst.'],
  ['IJs smelt.', 'endo', 'Smelten kost energie.'],
  ['Een reactie heeft ΔE = −2,4 × 10⁵ J mol⁻¹.', 'exo', 'Een negatieve ΔE: de producten hebben minder chemische energie. Er komt energie vrij.'],
  ['Een reactie heeft ΔE = +1,8 × 10⁵ J mol⁻¹.', 'endo', 'Een positieve ΔE: de producten hebben meer chemische energie. Er is energie nodig.'],
  ['In een energiediagram ligt het niveau van de reactieproducten hoger dan dat van de beginstoffen.', 'endo', 'De producten hebben meer chemische energie: ΔE > 0.'],
  ['Glucose wordt in je cellen omgezet in koolstofdioxide en water.', 'exo', 'Deze verbranding levert de energie om te bewegen en warm te blijven.'],
  ['Bij een reactie levert het vormen van nieuwe bindingen meer energie op dan het verbreken kost.', 'exo', 'Er blijft energie over; die komt vrij.'],
];
export function genExoEndo(rng = Math.random) { const [t, a, u] = kies(PROCESSEN, rng); return {soort: 'exoendo', tekst: t, antwoord: a, uitleg: u, label: 'exotherm of endotherm'}; }

/* 2. Energiediagram lezen. Het diagram toont pijlen a (Ea), b (ΔE) en niveaus 1, 2, 3. */
export const DIAGRAMVRAGEN = [
  {vraag: 'Welke pijl geeft de activeringsenergie aan?', opties: ['pijl a', 'pijl b', 'niveau 2'], goed: 0, uitleg: 'De activeringsenergie loopt van de beginstoffen naar de geactiveerde toestand (de top).'},
  {vraag: 'Welke pijl geeft de reactiewarmte ΔE aan?', opties: ['pijl b', 'pijl a', 'niveau 2'], goed: 0, uitleg: 'ΔE is het verschil tussen het niveau van de producten en dat van de beginstoffen.'},
  {vraag: 'Wat stelt niveau 2 (de top) voor?', opties: ['de geactiveerde toestand', 'de reactieproducten', 'de elementen'], goed: 0, uitleg: 'Aan de top zijn de oude bindingen deels verbroken en de nieuwe nog niet gevormd: de geactiveerde toestand.'},
  {vraag: 'Is deze reactie exotherm of endotherm?', opties: ['exotherm', 'endotherm'], goed: 'exo', uitleg: 'Liggen de producten lager dan de beginstoffen, dan is de reactie exotherm (ΔE < 0).'},
  {vraag: 'Je voegt een katalysator toe. Wat verandert er in het diagram?', opties: ['pijl a wordt korter', 'pijl b wordt korter', 'beide pijlen worden korter'], goed: 0, uitleg: 'Een katalysator verlaagt de activeringsenergie. De reactiewarmte blijft gelijk.'},
];
export function genDiagram(rng = Math.random) {
  const exo = rng() < .6, v = kies(DIAGRAMVRAGEN, rng);
  const goed = v.goed === 'exo' ? (exo ? 0 : 1) : v.goed;
  const uitleg = v.goed === 'exo' && !exo ? 'Liggen de producten hoger dan de beginstoffen, dan is de reactie endotherm (ΔE > 0).' : v.uitleg;
  return {soort: 'diagram', exo, vraag: v.vraag, opties: v.opties, goed, uitleg, label: 'energiediagram'};
}

/* 3. Reactiewarmte uit vormingswarmten */
export function genReactiewarmte(rng = Math.random) {
  const basis = kies(REACTIES, rng), rx = basis.water && rng() < .3 && basis.id !== 'h2s' ? metWater(basis, 'g') : basis;
  return {soort: 'reactiewarmte', rx, vgl: vglTekst(rx), ...reactiewarmte(rx), label: 'reactiewarmte'};
}
/* 4. Vormingswarmte uit verbrandingswarmte (omgekeerd rekenen) */
export function genVormingswarmte(rng = Math.random) {
  const rx = kies(REACTIES.filter(r => r.brandstof && !STOFFEN[r.per].el), rng), w = reactiewarmte(rx);
  return {soort: 'vorming', rx, vgl: vglTekst(rx), verbranding: w.perMol, Ef: STOFFEN[rx.per].Ef, label: 'vormingswarmte'};
}
/* 5. Specifieke CO₂-emissie */
export function genCO2(rng = Math.random) {
  const rx = kies(REACTIES.filter(r => r.brandstof && r.id !== 'waterstof'), rng), w = reactiewarmte(rx);
  const brandstof = rx.links.find(([s]) => s === rx.per), co2 = rx.rechts.find(([s]) => s === 'co2');
  return {soort: 'co2', rx, vgl: vglTekst(rx), verbranding: w.perMol, molCO2: co2[1] / brandstof[1], antwoord: specifiekeCO2(rx), label: 'specifieke CO₂-emissie'};
}
/* 6. Calorimeter: Q = c · m · ΔT en ΔE per mol */
export const CALORIMETER = [
  {t: 'magnesium met zoutzuur', stof: 'magnesium', M: 24.31, exo: true, opl: 'zoutzuur', mg: [0.2, 0.6], dE: -4.67e5},
  {t: 'natriumhydroxide oplossen', stof: 'natriumhydroxide', M: 40.00, exo: true, opl: 'water', mg: [2, 6], dE: -0.445e5},
  {t: 'ammoniumchloride oplossen', stof: 'ammoniumchloride', M: 53.49, exo: false, opl: 'water', mg: [2, 6], dE: 0.148e5},
  {t: 'kaliumnitraat oplossen', stof: 'kaliumnitraat', M: 101.1, exo: false, opl: 'water', mg: [3, 8], dE: 0.349e5},
];
export function genCalorimeter(rng = Math.random) {
  const k = kies(CALORIMETER, rng), m = rond(k.mg[0] + rng() * (k.mg[1] - k.mg[0]), 2), mw = kies([50.0, 100.0, 150.0], rng), c = 4.18e3;
  const n = m / k.M, Q = -k.dE * n, dT = rond(Q / (c * mw / 1000), 1);   // ΔT afgerond, daarna rekenen we met die meting
  const T0 = rond(18 + rng() * 4, 1), T1 = rond(T0 + dT, 1);
  const Qm = c * (mw / 1000) * (T1 - T0);
  return {soort: 'calorimeter', k, m, mw, c, n, T0, T1, Q: Qm, antwoord: -Qm / n, label: 'calorimeter'};
}
/* 7. Rendement */
export function genRendement(rng = Math.random) {
  const rx = kies(REACTIES.filter(r => ['methaan', 'propaan', 'waterstof', 'ethanol'].includes(r.id)), rng), w = reactiewarmte(rx);
  // Een centrale haalt hoogstens ongeveer 60 % (STEG); de 90 % hoort alleen bij de vraag zonder centrale.
  const centrale = rng() < .5, eta = kies(centrale ? [0.35, 0.38, 0.40, 0.45, 0.55, 0.60] : [0.35, 0.38, 0.40, 0.45, 0.55, 0.60, 0.90], rng);
  if (centrale) {
    const P = kies([20, 50, 80, 120, 400], rng); // MW elektrisch
    const nodig = P * 1e6 / eta, mol = nodig / Math.abs(w.perMol);
    return {soort: 'rendement', vorm: 'mol', rx, vgl: vglTekst(rx), eta, P, verbranding: w.perMol, antwoord: mol, label: 'rendement'};
  }
  const mol = rond(1 + rng() * 9, 1), nuttig = rond(mol * Math.abs(w.perMol) * eta / 1e6, 2); // MJ
  return {soort: 'rendement', vorm: 'eta', rx, vgl: vglTekst(rx), mol, nuttig, verbranding: w.perMol, antwoord: nuttig * 1e6 / (mol * Math.abs(w.perMol)) * 100, label: 'rendement'};
}
/* 9. (hbo/wo) ΔS° en ΔG° */
export function genGibbs(rng = Math.random) {
  const rx = kies(REACTIES.filter(r => ['kalk', 'ammoniak', 'so3', 'n2o4', 'methaan', 'thermiet', 'elektrolyse'].includes(r.id)), rng);
  const T = kies([298, 500, 800, 1200], rng), dH = reactiewarmte(rx).totaal, dS = entropie(rx);
  return {soort: 'gibbs', rx, vgl: vglTekst(rx), T, dH, dS, dG: dH - T * dS, Tomslag: dH / dS, label: 'ΔG° = ΔH° − TΔS°'};
}
/* 10. (hbo/wo) Wet van Hess met deelreacties */
export const HESS = [
  {doel: 'C(s) + ½ O₂(g) → CO(g)', delen: [['C(s) + O₂(g) → CO₂(g)', -3.935e5], ['CO(g) + ½ O₂(g) → CO₂(g)', -2.830e5]], combi: [1, -1], uitleg: 'Neem de eerste reactie en trek de tweede ervan af (draai hem om): −3,935 − (−2,830) = −1,105 × 10⁵ J mol⁻¹.'},
  {doel: 'H₂O(l) → H₂O(g)', delen: [['H₂(g) + ½ O₂(g) → H₂O(l)', -2.86e5], ['H₂(g) + ½ O₂(g) → H₂O(g)', -2.42e5]], combi: [-1, 1], uitleg: 'Draai de eerste reactie om en tel de tweede erbij op: +2,86 − 2,42 = +0,44 × 10⁵ J mol⁻¹ (verdampen is endotherm).'},
  {doel: 'C₂H₄(g) + H₂(g) → C₂H₆(g)', delen: [['C₂H₄(g) + 3 O₂(g) → 2 CO₂(g) + 2 H₂O(l)', -14.11e5], ['H₂(g) + ½ O₂(g) → H₂O(l)', -2.86e5], ['C₂H₆(g) + 3½ O₂(g) → 2 CO₂(g) + 3 H₂O(l)', -15.60e5]], combi: [1, 1, -1], uitleg: 'Verbranding etheen + verbranding waterstof − verbranding ethaan: −14,11 − 2,86 + 15,60 = −1,37 × 10⁵ J mol⁻¹.'},
  {doel: '2 NO(g) + O₂(g) → 2 NO₂(g)', delen: [['N₂(g) + O₂(g) → 2 NO(g)', 1.826e5], ['N₂(g) + 2 O₂(g) → 2 NO₂(g)', 0.66e5]], combi: [-1, 1], uitleg: 'Draai de eerste om en tel de tweede erbij op: −1,826 + 0,66 = −1,17 × 10⁵ J mol⁻¹.'},
];
export function genHess(rng = Math.random) {
  const h = kies(HESS, rng);
  return {soort: 'hess', h, antwoord: h.delen.reduce((t, [, dE], i) => t + h.combi[i] * dE, 0), label: 'wet van Hess'};
}
