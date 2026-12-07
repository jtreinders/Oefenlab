/* =====================================================================
   Polymeren (havo/vwo) – het model
   Verestering en hydrolyse, additie- en condensatiepolymerisatie,
   thermoplasten en thermoharders, peptidebindingen.
   Namen van alkanolen, zuren en esters komen uit de naamgevingsmotor.
   Structuren zijn 'rijen': een hoofdketen van eenheden met groepen erboven
   en eronder (zie tekening.js). Geen DOM.
   ===================================================================== */
import * as N from '../naamgeving/model.js';

export const sub = n => String(n).split('').map(d => '₀₁₂₃₄₅₆₇₈₉'[d]).join('');
let RNG = Math.random;
export const zetRandom = f => { RNG = f; };
const ri = (a, b) => a + Math.floor(RNG() * (b - a + 1));
export const kies = l => l[Math.floor(RNG() * l.length)];
export const hussel = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(RNG() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

/* ---------- bouwstenen voor rijen ---------- */
const C = (o = {}) => ({t: 'C', ...o});
const O = (o = {}) => ({t: 'O', ...o});
const Nn = (o = {}) => ({t: 'N', ...o});
const L = (l, o = {}) => ({t: 'label', l, ...o});
const CO = (o = {}) => C({up: 'O', ...o});          // C=O in de keten
/* k CH₂-groepen: tot en met 3 als losse C-atomen, langer als blok (CH₂)ₖ */
const ch2 = (k, o = {}) => k <= 0 ? [] : k <= 3 ? Array.from({length: k}, () => C(o)) : [L(`(CH₂)${sub(k)}`, {blok: true})];
const ESTERCODE = {1: 'OMe', 2: 'OEt', 3: 'OPr', 4: 'OBu'};

/* =====================================================================
   Verestering en hydrolyse
   ===================================================================== */
export const ALKYL = ['methyl', 'ethyl', 'propyl', 'butyl'];
export const alkanolSpec = k => ({n: k, groepen: [{p: 1, g: 'OH'}]});
export const zuurSpec = n => ({n, groepen: [{p: 1, g: 'O'}, {p: 1, g: 'OH'}]});
export const esterSpec = (n, k) => ({n, groepen: [{p: 1, g: 'O'}, {p: 1, g: ESTERCODE[k]}]});
export const naam = spec => N.naamVan(spec);
/* rijen: het zuur met de C=O rechts, het alkanol met de O links */
export const zuurRij = n => ({units: [...Array.from({length: n - 1}, () => C()), CO(), O({weg: true}), L('H', {weg: true})]});
export const alkanolRij = k => ({units: [L('H', {weg: true}), O(), ...Array.from({length: k}, () => C())]});
export const esterRij = (n, k) => ({units: [...Array.from({length: n - 1}, () => C()), CO({groep: true}), O({groep: true}), ...Array.from({length: k}, () => C())]});
export function verestering(n, k) {
  const z = N.benoem(zuurSpec(n)), a = N.benoem(alkanolSpec(k)), e = N.benoem(esterSpec(n, k));
  return {n, k, zuur: z.naam, alkanol: a.naam, ester: e.naam, r: e,
    formule: {zuur: N.formule(zuurSpec(n)).tekst, alkanol: N.formule(alkanolSpec(k)).tekst, ester: e.formule},
    vgl: `${verkort('zuur', n)} + ${verkort('alkanol', k)} → ${verkort('ester', n, k)} + H₂O`};
}
/* verkorte structuurformules, zoals CH₃–COOH en HO–CH₂–CH₃ */
const alkR = m => [...Array.from({length: m - 1}, () => 'CH₂'), 'CH₃'].join('–');
const rest = n => n === 1 ? 'H' : alkR(n - 1).split('–').reverse().join('–') + '–';
export function verkort(soort, n, k) {
  if (soort === 'zuur') return `${rest(n)}COOH`;
  if (soort === 'alkanol') return `HO–${alkR(n)}`;
  return `${rest(n)}COO–${alkR(k)}`;
}

/* =====================================================================
   Additiepolymerisatie
   ===================================================================== */
export const ADDITIE = [
  {id: 'etheen', naam: 'etheen', poly: 'polyetheen', afk: 'PE', A: ['H', 'H'], B: ['H', 'H'], gebruik: 'plastic tassen, folie en flessen'},
  {id: 'propeen', naam: 'propeen', poly: 'polypropeen', afk: 'PP', A: ['H', 'H'], B: ['H', 'CH₃'], gebruik: 'bakjes, touw en bumpers'},
  {id: 'chlooretheen', naam: 'chlooretheen', poly: 'polychlooretheen', afk: 'PVC', A: ['H', 'H'], B: ['H', 'Cl'], gebruik: 'buizen en vloerbedekking'},
  {id: 'tfe', naam: 'tetrafluoretheen', poly: 'polytetrafluoretheen', afk: 'PTFE (teflon)', A: ['F', 'F'], B: ['F', 'F'], gebruik: 'de anti-aanbaklaag van pannen'},
  {id: 'styreen', naam: 'fenyletheen (styreen)', poly: 'polystyreen', afk: 'PS', A: ['H', 'H'], B: ['H', 'C₆H₅'], gebruik: 'piepschuim en wegwerpbekers'},
  {id: 'mp', naam: 'methylpropeen', poly: 'polymethylpropeen', afk: 'PIB', A: ['H', 'H'], B: ['CH₃', 'CH₃'], gebruik: 'kauwgom en binnenbanden'},
  {id: 'acryl', naam: 'propeennitril', poly: 'polypropeennitril', afk: 'PAN (acryl)', A: ['H', 'H'], B: ['H', 'CN'], gebruik: 'acrylvezels in kleding'},
  {id: 'pmma', naam: 'methyl-2-methylpropenoaat', poly: 'poly(methyl-2-methylpropenoaat)', afk: 'PMMA (plexiglas)', A: ['H', 'H'], B: ['CH₃', 'COOCH₃'], gebruik: 'plexiglas'},
];
export const additie = id => ADDITIE.find(x => x.id === id);
export const monomeerRij = m => ({units: [C({up: m.A[0], down: m.A[1]}), C({up: m.B[0], down: m.B[1], b: 2})]});
export const herhaalRij = m => ({units: [C({up: m.A[0], down: m.A[1]}), C({up: m.B[0], down: m.B[1]})], openL: true, openR: true, haak: [0, 1]});
export const stukjeAdditie = (m, keer = 3) => ({units: Array.from({length: keer}, () => [C({up: m.A[0], down: m.A[1]}), C({up: m.B[0], down: m.B[1]})]).flat(), openL: true, openR: true});
/* foute herhalingseenheden als afleiders */
export function afleidersAdditie(m) {
  const uit = [];
  uit.push({rij: {units: [C({up: m.A[0], down: m.A[1]}), C({up: m.B[0], down: m.B[1], b: 2})], openL: true, openR: true, haak: [0, 1]}, waarom: 'Bij additie verdwijnt de dubbele binding: in het polymeer zitten alleen enkele bindingen.'});
  const ander = ADDITIE.find(x => x.id !== m.id && x.B.join() !== m.B.join() && (x.B.includes(m.B[1]) || x.B[1] !== 'H')) || ADDITIE.find(x => x.id !== m.id);
  uit.push({rij: herhaalRij(ander), waarom: `Dit is de herhalingseenheid van ${ander.poly}.`});
  if (m.B[1] !== 'H') uit.push({rij: {units: [C({up: m.A[0], down: m.B[1]}), C({up: m.B[0], down: m.B[1]})], openL: true, openR: true, haak: [0, 1]}, waarom: 'Er staat een groep te veel: elk monomeer levert maar één keer zijn groepen.'});
  else uit.push({rij: {units: [C({up: m.A[0], down: m.A[1]}), C({up: m.B[0], down: m.B[1]}), C({up: 'H', down: 'H'})], openL: true, openR: true, haak: [0, 2]}, waarom: 'Eén monomeer levert twee C-atomen aan de keten, niet drie.'});
  return uit;
}

/* =====================================================================
   Condensatiepolymerisatie
   ===================================================================== */
export const DIOLEN = [{id: 'd2', k: 2}, {id: 'd3', k: 3}, {id: 'd4', k: 4}].map(x => ({...x, soort: 'diol', naam: N.naamVan({n: x.k, groepen: [{p: 1, g: 'OH'}, {p: x.k, g: 'OH'}]})}));
export const DIAMINES = [{id: 'a2', k: 2}, {id: 'a6', k: 6}].map(x => ({...x, soort: 'diamine', naam: N.naamVan({n: x.k, groepen: [{p: 1, g: 'NH2'}, {p: x.k, g: 'NH2'}]})}));
export const DIZUREN = [
  ...[2, 4, 6].map(m => ({id: 'z' + m, m, soort: 'dizuur', naam: N.naamVan({n: m, groepen: [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: m, g: 'O'}, {p: m, g: 'OH'}]})})),
  {id: 'tz', m: 'ar', soort: 'dizuur', naam: 'benzeen-1,4-dicarbonzuur'},
];
export const EEN = [
  {id: 'pla', soort: 'hydroxyzuur', naam: N.naamVan({n: 3, groepen: [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 2, g: 'OH'}]}), poly: 'PLA (polymelkzuur)', type: 'polyester', gebruik: 'afbreekbare bekers en hechtdraad'},
  {id: 'n6', soort: 'aminozuur', naam: N.naamVan({n: 6, groepen: [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 6, g: 'NH2'}]}), poly: 'nylon-6', type: 'polyamide', gebruik: 'vezels en touw'},
  {id: 'gly', soort: 'aminozuur', naam: N.naamVan({n: 2, groepen: [{p: 1, g: 'O'}, {p: 1, g: 'OH'}, {p: 2, g: 'NH2'}]}), poly: 'polyglycine (een eiwitketen)', type: 'polyamide', gebruik: 'zijde bevat veel glycine'},
];
const midden = z => z.m === 'ar' ? [L('C₆H₄', {blok: true})] : ch2(z.m - 2);
/* monomeerrijen */
export function monomeerRijC(x) {
  if (x.soort === 'diol') return {units: [L('H'), O(), ...ch2(x.k), O(), L('H')]};
  if (x.soort === 'diamine') return {units: [L('H'), Nn(), ...ch2(x.k), Nn(), L('H')]};
  if (x.soort === 'dizuur') return {units: [L('H'), O(), CO(), ...midden(x), CO(), O(), L('H')]};
  if (x.id === 'pla') return {units: [L('H'), O(), C({down: 'CH₃'}), CO(), O(), L('H')]};
  if (x.id === 'n6') return {units: [L('H'), Nn(), ...ch2(5), CO(), O(), L('H')]};
  return {units: [L('H'), Nn(), C(), CO(), O(), L('H')]};
}
/* herhalingseenheid; de ester- of amidegroep binnen de eenheid is gemarkeerd */
export function herhaalRijC(a, b) {
  let u;
  if (!b) {
    if (a.id === 'pla') u = [O(), C({down: 'CH₃'}), CO()];
    else if (a.id === 'n6') u = [Nn(), ...ch2(5), CO()];
    else u = [Nn(), C(), CO()];
  } else {
    const kop = a.soort === 'diol' ? O : Nn;
    u = [kop(), ...ch2(a.k), kop({groep: true}), CO({groep: true}), ...midden(b), CO()];
  }
  return {units: u, openL: true, openR: true, haak: [0, u.length - 1]};
}
/* een stukje van twee herhalingseenheden; de binding ertussen is gemarkeerd */
export function stukjeC(a, b) {
  const h = herhaalRijC(a, b).units, u1 = h.map(x => ({...x})), u2 = h.map(x => ({...x}));
  u1.forEach(x => delete x.groep); u2.forEach(x => delete x.groep);
  u1[u1.length - 1].groep = true; u2[0].groep = true;
  return {units: [...u1, ...u2], openL: true, openR: true};
}
export function polymeerC(a, b) {
  const type = b ? (a.soort === 'diol' ? 'polyester' : 'polyamide') : (a.soort === 'hydroxyzuur' ? 'polyester' : 'polyamide');
  const bekend = !b ? a.poly : a.id === 'a6' && b.id === 'z6' ? 'nylon-6,6' : a.id === 'd2' && b.id === 'tz' ? 'PET (petflessen)' : '';
  return {type, binding: type === 'polyester' ? 'esterbinding' : 'amidebinding (peptidebinding)', water: b ? 2 : 1, bekend};
}

/* =====================================================================
   Thermoplast of thermoharder
   ===================================================================== */
export const NETWERK = [
  {monomeren: ['etheen'], soort: 'thermoplast', uitleg: 'Additie van etheen geeft lange, losse ketens: een thermoplast.'},
  {monomeren: ['propeen'], soort: 'thermoplast', uitleg: 'Polypropeen bestaat uit lange ketens zonder dwarsverbindingen.'},
  {monomeren: ['ethaan-1,2-diol', 'butaandizuur'], soort: 'thermoplast', uitleg: 'Elk monomeer heeft twee reactieve groepen: er ontstaan lange ketens, geen netwerk.'},
  {monomeren: ['hexaan-1,6-diamine', 'hexaandizuur'], soort: 'thermoplast', uitleg: 'Twee groepen per monomeer: lineaire ketens (nylon-6,6).'},
  {monomeren: ['propaan-1,2,3-triol', 'butaandizuur'], soort: 'thermoharder', uitleg: 'Propaan-1,2,3-triol heeft drie OH-groepen: de ketens worden aan elkaar gekoppeld tot een netwerk.'},
  {monomeren: ['propaan-1,2,3-triol', 'hexaandizuur'], soort: 'thermoharder', uitleg: 'Een monomeer met drie reactieve groepen geeft dwarsverbindingen: een thermoharder.'},
  {monomeren: ['butaan-1,4-diol', 'benzeen-1,4-dicarbonzuur'], soort: 'thermoplast', uitleg: 'Twee groepen per monomeer: lineaire ketens.'},
];

/* =====================================================================
   Eiwitten: aminozuren en peptidebindingen
   ===================================================================== */
export const AMINOZUREN = [
  {id: 'Gly', naam: 'glycine', R: 'H'},
  {id: 'Ala', naam: 'alanine', R: 'CH₃'},
  {id: 'Ser', naam: 'serine', R: 'CH₂OH'},
  {id: 'Cys', naam: 'cysteïne', R: 'CH₂SH'},
  {id: 'Val', naam: 'valine', R: 'C₃H₇'},
];
export const aminozuur = id => AMINOZUREN.find(x => x.id === id);
export const aminozuurRij = a => ({units: [L('H'), Nn(), C({down: a.R}), CO(), O(), L('H')]});
export function peptideRij(ids) {
  const u = [L('H')];
  ids.forEach((id, k) => {
    const a = aminozuur(id), laatste = k === ids.length - 1;
    u.push(Nn({groep: k > 0}), C({down: a.R}), CO({groep: !laatste}));
  });
  u.push(O(), L('H'));
  return {units: u};
}

/* =====================================================================
   Vraaggeneratoren
   ===================================================================== */
export function genVerestering() { const n = ri(1, 5), k = ri(1, 4); return verestering(n, k); }
/* hydrolyse: welk alkanol en welk zuur? afleiders: omgedraaid en één C verschoven */
export function genHydrolyse() {
  let n, k; do { n = ri(1, 5); k = ri(1, 4); } while (n === k && RNG() < .7);
  const v = verestering(n, k), paar = (a, b) => `${N.naamVan(alkanolSpec(a))} en ${N.naamVan(zuurSpec(b))}`;
  const opties = new Set([paar(k, n)]);
  if (n <= 4 && k <= 5) opties.add(paar(n, k));
  for (const [a, b] of [[k + 1, n - 1], [k - 1, n + 1], [k, n + 1], [k + 1, n]]) if (a >= 1 && a <= 5 && b >= 1 && b <= 6 && opties.size < 4) opties.add(paar(a, b));
  return {...v, goed: paar(k, n), opties: hussel([...opties].slice(0, 4))};
}
export function genAdditie() { return kies(ADDITIE); }
export function genCondensatie() {
  if (RNG() < .3) { const a = kies(EEN); return {a, b: null, ...polymeerC(a, null)}; }
  const a = RNG() < .6 ? kies(DIOLEN) : kies(DIAMINES), b = kies(DIZUREN);
  return {a, b, ...polymeerC(a, b)};
}
/* welke monomeren horen bij een polymeer: de juiste plus verwisselde of verschoven paren */
export function afleidersCondensatie(c) {
  const tekst = (a, b) => b ? `${a.naam} en ${b.naam}` : a.naam;
  const goed = tekst(c.a, c.b), opties = new Set([goed]);
  if (c.b) {
    const andereKop = (c.a.soort === 'diol' ? DIOLEN : DIAMINES).filter(x => x.id !== c.a.id), andereZuur = DIZUREN.filter(x => x.id !== c.b.id);
    const wissel = c.a.soort === 'diol' ? DIAMINES.find(x => x.k === c.a.k) || DIAMINES[0] : DIOLEN.find(x => x.k === c.a.k) || DIOLEN[0];
    opties.add(tekst(wissel, c.b));
    if (andereKop.length) opties.add(tekst(kies(andereKop), c.b));
    opties.add(tekst(c.a, kies(andereZuur)));
  } else EEN.filter(x => x.id !== c.a.id).forEach(x => opties.add(x.naam));
  if (opties.size < 3) opties.add('etheen');
  return {goed, opties: hussel([...opties].slice(0, 4))};
}
export function genNetwerk() { return kies(NETWERK); }
export function genPeptide() {
  const a = kies(AMINOZUREN), b = kies(AMINOZUREN.filter(x => x.id !== a.id));
  const lengte = ri(2, 4);
  return {ids: [a.id, b.id], a, b, lengte, bindingen: lengte - 1};
}
/* additie of condensatie: bij welke monomeren hoort welke soort polymerisatie? */
export function genSoort() {
  if (RNG() < .45) { const m = kies(ADDITIE); return {tekst: m.naam, soort: 'additie', uitleg: `${m.naam} heeft een C=C: bij additie klappen de dubbele bindingen open. Er komt geen klein molecuul vrij.`}; }
  const c = genCondensatie();
  return {tekst: c.b ? `${c.a.naam} en ${c.b.naam}` : c.a.naam, soort: 'condensatie', uitleg: `Hier reageren ${c.a.soort === 'diol' || c.a.soort === 'hydroxyzuur' ? 'OH- en COOH-groepen' : 'NH₂- en COOH-groepen'} met elkaar. Bij elke binding komt een watermolecuul vrij: condensatie.`};
}
