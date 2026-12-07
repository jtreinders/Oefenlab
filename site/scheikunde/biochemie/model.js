/* =====================================================================
   Chemie van het leven (havo/vwo) – het model
   Vetten (triglyceriden, verzadiging, harden, verzepen), koolhydraten
   (mono-, di- en polysachariden), eiwitstructuur en DNA (basenparing).
   Geen DOM.
   ===================================================================== */
const SUB = '₀₁₂₃₄₅₆₇₈₉';
export const sub = n => n === 1 ? '' : String(n).split('').map(d => SUB[d]).join('');
export const formule = t => ['C', 'H', ...Object.keys(t).filter(e => e !== 'C' && e !== 'H').sort()].filter(e => t[e]).map(e => e + sub(t[e])).join('');
const plus = (...l) => { const t = {}; for (const [f, x] of l) for (const [e, n] of Object.entries(x)) t[e] = (t[e] || 0) + f * n; return t; };
let RNG = Math.random;
export const zetRandom = f => { RNG = f; };
export const kies = l => l[Math.floor(RNG() * l.length)];
export const hussel = l => { const a = [...l]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(RNG() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ri = (a, b) => a + Math.floor(RNG() * (b - a + 1));

/* =====================================================================
   Vetten
   ===================================================================== */
/* vetzuren: C-atomen, aantal C=C, plaatsen van de dubbele bindingen (vanaf de COOH, cis) */
export const VETZUREN = [
  {id: 'lau', naam: 'laurinezuur', C: 12, cc: 0, plek: []},
  {id: 'pal', naam: 'palmitinezuur', C: 16, cc: 0, plek: []},
  {id: 'ste', naam: 'stearinezuur', C: 18, cc: 0, plek: []},
  {id: 'ole', naam: 'oliezuur', C: 18, cc: 1, plek: [9]},
  {id: 'lin', naam: 'linolzuur', C: 18, cc: 2, plek: [9, 12]},
  {id: 'lnn', naam: 'linoleenzuur', C: 18, cc: 3, plek: [9, 12, 15]},
];
export const vetzuur = id => VETZUREN.find(x => x.id === id);
export const vzAtomen = v => ({C: v.C, H: 2 * v.C - 2 * v.cc, O: 2});        // CₙH₂ₙ₋₂ₖO₂
export const vzKort = v => `C${sub(v.C - 1)}H${sub(2 * (v.C - 1) + 1 - 2 * v.cc)}COOH`;
export const GLYCEROL = {C: 3, H: 8, O: 3};
export function vet(ids) {
  const vz = ids.map(vetzuur), at = plus([1, GLYCEROL], ...vz.map(v => [1, vzAtomen(v)]), [-3, {H: 2, O: 1}]);
  const cc = vz.reduce((t, v) => t + v.cc, 0);
  const M = at.C * 12.01 + at.H * 1.008 + at.O * 16.00;
  return {vz, at, formule: formule(at), cc, verzadigd: cc === 0, h2: cc, water: 3, naoh: 3, M,
    soort: cc === 0 ? 'verzadigd vet' : cc <= 2 ? 'onverzadigd vet' : 'meervoudig onverzadigd vet',
    vast: cc === 0 ? 'meestal vast bij kamertemperatuur (vet)' : 'meestal vloeibaar bij kamertemperatuur (olie)'};
}
export const ZEEP = v => `C${sub(v.C - 1)}H${sub(2 * (v.C - 1) + 1 - 2 * v.cc)}COO⁻ Na⁺`;

/* =====================================================================
   Koolhydraten
   ===================================================================== */
export const MONO = [
  {id: 'glc', naam: 'glucose', ring: 6, kleur: 'a'},
  {id: 'fru', naam: 'fructose', ring: 5, kleur: 'b'},
  {id: 'gal', naam: 'galactose', ring: 6, kleur: 'c'},
];
export const mono = id => MONO.find(x => x.id === id);
export const DI = [
  {a: 'glc', b: 'glc', naam: 'maltose (moutsuiker)', waar: 'ontstaat bij de afbraak van zetmeel'},
  {a: 'glc', b: 'fru', naam: 'sacharose (rietsuiker, kristalsuiker)', waar: 'in suikerriet en suikerbieten'},
  {a: 'glc', b: 'gal', naam: 'lactose (melksuiker)', waar: 'in melk'},
];
export const di = (a, b) => DI.find(x => (x.a === a && x.b === b) || (x.a === b && x.b === a)) || null;
export const POLY = [
  {id: 'zetmeel', naam: 'zetmeel', waar: 'opslag van glucose in planten (aardappel, graan)'},
  {id: 'glycogeen', naam: 'glycogeen', waar: 'opslag van glucose in lever en spieren'},
  {id: 'cellulose', naam: 'cellulose', waar: 'celwanden van planten; wij kunnen het niet verteren'},
];
export const GLUCOSE = {C: 6, H: 12, O: 6};
/* n glucose → polysacharide: n − 1 watermoleculen; formule per eenheid C₆H₁₀O₅ */
export const keten = n => ({at: plus([n, GLUCOSE], [-(n - 1), {H: 2, O: 1}]), water: n - 1});

/* =====================================================================
   Eiwitten
   ===================================================================== */
export const STRUCTUUR = [
  {id: 'primair', naam: 'primaire structuur', wat: 'de volgorde van de aminozuren in de keten', binding: 'peptidebindingen'},
  {id: 'secundair', naam: 'secundaire structuur', wat: 'spiralen (α-helix) en vlakke stukken (β-plaat) in de keten', binding: 'waterstofbruggen tussen C=O en N–H van de keten'},
  {id: 'tertiair', naam: 'tertiaire structuur', wat: 'de ruimtelijke vouwing van de hele keten', binding: 'waterstofbruggen, ionbindingen, zwavelbruggen en vanderwaalsbindingen tussen zijgroepen'},
  {id: 'quaternair', naam: 'quaternaire structuur', wat: 'meerdere ketens die samen één eiwit vormen (zoals hemoglobine)', binding: 'dezelfde bindingen tussen de zijgroepen van verschillende ketens'},
];

/* =====================================================================
   DNA
   ===================================================================== */
export const PAAR = {A: 'T', T: 'A', G: 'C', C: 'G'};
export const BRUG = {A: 2, T: 2, G: 3, C: 3};
export const BASE = {A: 'adenine', T: 'thymine', G: 'guanine', C: 'cytosine', U: 'uracil'};
export const complement = s => [...s].map(b => PAAR[b]).join('');
export const rna = s => [...complement(s)].map(b => b === 'T' ? 'U' : b).join('');
export const bruggen = s => [...s].reduce((t, b) => t + BRUG[b], 0);
export const schoon = s => String(s).toUpperCase().replace(/[^ATGC]/g, '');
export const willekeurig = n => Array.from({length: n}, () => kies(['A', 'T', 'G', 'C'])).join('');

/* =====================================================================
   Vraaggeneratoren
   ===================================================================== */
export function genVet() { const ids = [kies(VETZUREN).id, kies(VETZUREN).id, kies(VETZUREN).id]; return {ids, ...vet(ids)}; }
export function genVetzuur() { const v = kies(VETZUREN); return {v, verzadigd: v.cc === 0}; }
export function genDi() { const d = kies(DI); return {...d, formule: 'C₁₂H₂₂O₁₁'}; }
export function genKeten() { const n = kies([3, 5, 10, 100, 250, 1000]); return {n, ...keten(n)}; }
export function genDNA() { const s = willekeurig(ri(5, 8)); return {s, c: complement(s), h: bruggen(s), rna: rna(s)}; }
export function genStructuur() { return kies(STRUCTUUR); }
/* Chargaff: in dubbelstrengs DNA is %A = %T en %G = %C */
export function genChargaff() { const a = ri(15, 35); return {A: a, T: a, G: 50 - a, C: 50 - a, vraag: kies(['T', 'G', 'C'])}; }
