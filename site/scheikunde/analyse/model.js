/* =====================================================================
   Analysetechnieken (havo/vwo) – het model
   Massaspectra van moleculen, IR-spectra, ijklijn (colorimetrie) en
   gehaltebepaling met een titratie. Spectra zijn vereenvoudigd: alleen
   de belangrijkste pieken, intensiteit afgerond.
   ===================================================================== */

export const kies = a => a[Math.floor(Math.random() * a.length)];
export const hussel = a => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
export const tussen = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
const SUB = '₀₁₂₃₄₅₆₇₈₉';
export const mooi = f => f.replace(/\d/g, d => SUB[d]);
export const komma = (x, d = 1) => (Math.round(x * 10 ** d) / 10 ** d).toFixed(d).replace('.', ',');
export const rond = (x, d) => Math.round(x * 10 ** d) / 10 ** d;

/* ---------------------------------------------------------------------
   Massaspectrometrie. Nominale massa's: H 1, C 12, N 14, O 16, Cl 35/37, Br 79/81.
   pieken: [m/z, relatieve intensiteit (%), ion]. De hoogste piek is 100 %.
   --------------------------------------------------------------------- */
export const MS = [
  {id: 'ethanol', naam: 'ethanol', formule: 'C2H6O', M: 46, groep: 'alkanol', pieken: [[46, 20, 'C2H6O+'], [45, 45, 'C2H5O+'], [31, 100, 'CH2OH+'], [29, 25, 'C2H5+'], [15, 10, 'CH3+']]},
  {id: 'propaan-1-ol', naam: 'propaan-1-ol', formule: 'C3H8O', M: 60, groep: 'alkanol', pieken: [[60, 8, 'C3H8O+'], [59, 10, 'C3H7O+'], [31, 100, 'CH2OH+'], [29, 20, 'C2H5+'], [27, 20, 'C2H3+']]},
  {id: 'propaan-2-ol', naam: 'propaan-2-ol', formule: 'C3H8O', M: 60, groep: 'alkanol', pieken: [[60, 3, 'C3H8O+'], [45, 100, 'C2H5O+'], [43, 15, 'C3H7+'], [27, 15, 'C2H3+']]},
  {id: 'propanon', naam: 'propanon', formule: 'C3H6O', M: 58, groep: 'keton', pieken: [[58, 30, 'C3H6O+'], [43, 100, 'CH3CO+'], [15, 20, 'CH3+']]},
  {id: 'propanal', naam: 'propanal', formule: 'C3H6O', M: 58, groep: 'aldehyde', pieken: [[58, 70, 'C3H6O+'], [57, 20, 'C2H5CO+'], [29, 100, 'CHO+'], [28, 60, 'C2H4+'], [27, 40, 'C2H3+']]},
  {id: 'butanon', naam: 'butanon', formule: 'C4H8O', M: 72, groep: 'keton', pieken: [[72, 20, 'C4H8O+'], [57, 10, 'C2H5CO+'], [43, 100, 'CH3CO+'], [29, 15, 'C2H5+']]},
  {id: 'ethaanzuur', naam: 'ethaanzuur', formule: 'C2H4O2', M: 60, groep: 'zuur', pieken: [[60, 70, 'C2H4O2+'], [45, 90, 'COOH+'], [43, 100, 'CH3CO+'], [15, 15, 'CH3+']]},
  {id: 'ethylethanoaat', naam: 'ethylethanoaat', formule: 'C4H8O2', M: 88, groep: 'ester', pieken: [[88, 8, 'C4H8O2+'], [73, 5, 'C3H5O2+'], [45, 15, 'C2H5O+'], [43, 100, 'CH3CO+'], [29, 20, 'C2H5+']]},
  {id: 'butaan', naam: 'butaan', formule: 'C4H10', M: 58, groep: 'alkaan', pieken: [[58, 12, 'C4H10+'], [43, 100, 'C3H7+'], [29, 45, 'C2H5+'], [15, 5, 'CH3+']]},
  {id: 'benzeen', naam: 'benzeen', formule: 'C6H6', M: 78, groep: 'aromaat', pieken: [[78, 100, 'C6H6+'], [77, 20, 'C6H5+'], [51, 20, 'C4H3+'], [50, 15, 'C4H2+']]},
  {id: 'methylbenzeen', naam: 'methylbenzeen', formule: 'C7H8', M: 92, groep: 'aromaat', pieken: [[92, 60, 'C7H8+'], [91, 100, 'C7H7+'], [65, 12, 'C5H5+']]},
  {id: 'chloormethaan', naam: 'chloormethaan', formule: 'CH3Cl', M: 50, halogeen: 'Cl', pieken: [[50, 100, 'CH3³⁵Cl+'], [52, 33, 'CH3³⁷Cl+'], [15, 85, 'CH3+']]},
  {id: 'chloorethaan', naam: 'chloorethaan', formule: 'C2H5Cl', M: 64, halogeen: 'Cl', pieken: [[64, 100, 'C2H5³⁵Cl+'], [66, 32, 'C2H5³⁷Cl+'], [49, 20, 'CH2³⁵Cl+'], [51, 7, 'CH2³⁷Cl+'], [29, 70, 'C2H5+']]},
  {id: 'broomethaan', naam: 'broomethaan', formule: 'C2H5Br', M: 108, halogeen: 'Br', pieken: [[108, 90, 'C2H5⁷⁹Br+'], [110, 88, 'C2H5⁸¹Br+'], [29, 100, 'C2H5+'], [27, 50, 'C2H3+']]},
  {id: 'dichloormethaan', naam: 'dichloormethaan', formule: 'CH2Cl2', M: 84, halogeen: 'Cl2', pieken: [[84, 60, 'CH2³⁵Cl2+'], [86, 38, 'CH2³⁵Cl³⁷Cl+'], [88, 6, 'CH2³⁷Cl2+'], [49, 100, 'CH2³⁵Cl+'], [51, 33, 'CH2³⁷Cl+']]},
];
export const ms = id => MS.find(s => s.id === id);
/* Het ion netjes: subscripts, en + als superscript */
export const ion = t => t.replace(/\d/g, d => SUB[d]).replace(/\+$/, '⁺');
export const ionTekst = t => ion(t).replace(/⁺$/, '+');
/* massa van een fragmention (nominaal) */
const NOM = {H: 1, C: 12, N: 14, O: 16, Cl: 35, Br: 79};
export function nominaal(f) {
  let s = f.replace(/\+$/, '').replace('³⁵Cl', 'Cl').replace('³⁷Cl', 'X').replace('⁷⁹Br', 'Br').replace('⁸¹Br', 'Y');
  let m = 0; const re = /([A-Z][a-z]?)(\d*)/g; let r;
  while ((r = re.exec(s))) { const el = r[1], n = r[2] ? +r[2] : 1; m += n * (el === 'X' ? 37 : el === 'Y' ? 81 : NOM[el]); }
  return m;
}
/* Basispiek = hoogste piek */
export const basispiek = s => s.pieken.reduce((a, p) => p[1] > a[1] ? p : a);
/* Molecuulpiek = piek van het molecuulion met de lichtste isotopen */
export const molecuulpiek = s => s.pieken.find(p => p[0] === s.M);
/* Verlies naar het molecuulion: welk deeltje is afgesplitst */
export const VERLIES = {1: 'H', 15: 'CH₃', 17: 'OH', 18: 'H₂O', 29: 'C₂H₅ of CHO', 31: 'OCH₃', 43: 'C₃H₇ of CH₃CO', 45: 'COOH of OC₂H₅'};
export const FRAGMENTEN = ['CH3+', 'C2H5+', 'C3H7+', 'CHO+', 'CH3CO+', 'CH2OH+', 'COOH+', 'C2H5O+', 'C6H5+', 'C7H7+', 'C2H3+'];

/* ---------------------------------------------------------------------
   Infrarood. Golfgetal in cm⁻¹ (gebied zoals in BINAS, afgerond).
   --------------------------------------------------------------------- */
export const BANDEN = {
  'OH-alc': {naam: 'O–H (alcohol)', van: 3200, tot: 3550, midden: 3350, breed: 170, diep: 55},
  'OH-zuur': {naam: 'O–H (carbonzuur)', van: 2500, tot: 3300, midden: 3000, breed: 380, diep: 45},
  'NH': {naam: 'N–H (amine)', van: 3300, tot: 3500, midden: 3380, breed: 60, diep: 35},
  'CH': {naam: 'C–H', van: 2850, tot: 3000, midden: 2940, breed: 45, diep: 50},
  'CO-d': {naam: 'C=O', van: 1680, tot: 1750, midden: 1720, breed: 22, diep: 75},
  'CC-d': {naam: 'C=C', van: 1620, tot: 1680, midden: 1645, breed: 15, diep: 30},
  'CO-e': {naam: 'C–O', van: 1050, tot: 1300, midden: 1150, breed: 40, diep: 45},
};
export const IR = [
  {id: 'ethanol', naam: 'ethanol', soort: 'alkanol', banden: ['OH-alc', 'CH', 'CO-e']},
  {id: 'propanon', naam: 'propanon', soort: 'keton', banden: ['CH', 'CO-d']},
  {id: 'ethaanzuur', naam: 'ethaanzuur', soort: 'carbonzuur', banden: ['OH-zuur', 'CH', 'CO-d', 'CO-e']},
  {id: 'ethylethanoaat', naam: 'ethylethanoaat', soort: 'ester', banden: ['CH', 'CO-d', 'CO-e']},
  {id: 'hexaan', naam: 'hexaan', soort: 'alkaan', banden: ['CH']},
  {id: 'hex-1-een', naam: 'hex-1-een', soort: 'alkeen', banden: ['CH', 'CC-d']},
  {id: 'propaan-1-amine', naam: 'propaan-1-amine', soort: 'amine', banden: ['NH', 'CH']},
];
export const ir = id => IR.find(s => s.id === id);
/* Transmissie (%) bij golfgetal g. Kleine vaste rimpels in het vingerafdrukgebied. */
export function transmissie(s, g) {
  let a = 0;
  for (const b of s.banden) { const B = BANDEN[b]; a += B.diep * Math.exp(-((g - B.midden) ** 2) / (2 * B.breed ** 2)); }
  if (g < 1500) a += 8 + 7 * Math.sin(g / 23 + s.naam.length) * Math.sin(g / 61);
  return Math.max(3, 96 - a);
}

/* ---------------------------------------------------------------------
   Ijklijn (colorimetrie). Extinctie E = k · c (wet van Lambert-Beer).
   --------------------------------------------------------------------- */
export const IJK = [
  {id: 'ijzer', naam: 'ijzer in kraanwater', stof: 'Fe³⁺', eenheid: 'mg/L', stap: 0.5, k: 0.16, kleur: '#b45309', uitleg: 'IJzerionen vormen met thiocyanaat een rood complex.'},
  {id: 'koper', naam: 'koper in een oplossing', stof: 'Cu²⁺', eenheid: 'g/L', stap: 1, k: 0.085, kleur: '#0e7490', uitleg: 'Koperionen kleuren met ammonia diepblauw.'},
  {id: 'kleurstof', naam: 'blauwe kleurstof in sportdrank', stof: 'kleurstof E133', eenheid: 'mg/L', stap: 2, k: 0.045, kleur: '#1d4ed8', uitleg: 'De kleurstof absorbeert zelf oranje licht.'},
  {id: 'fosfaat', naam: 'fosfaat in slootwater', stof: 'fosfaat', eenheid: 'mg/L', stap: 0.2, k: 0.55, kleur: '#1e40af', uitleg: 'Fosfaat vormt met molybdaat een blauw complex.'},
];
export const ijk = id => IJK.find(x => x.id === id);
export const ijkpunten = x => [0, 1, 2, 3, 4, 5].map(i => [rond(i * x.stap, 2), rond(i * x.stap * x.k, 3)]);

/* ---------------------------------------------------------------------
   Gehaltebepaling met een titratie.
   verhouding = mol bepaalde stof per mol titrant.
   --------------------------------------------------------------------- */
export const TITRATIES = [
  {id: 'azijn', naam: 'azijnzuur in azijn', stof: 'ethaanzuur', Mstof: 60.05, titrant: 'natronloog', tf: 'OH⁻', verhouding: 1, monster: 'mL', vergelijking: 'CH₃COOH + OH⁻ → CH₃COO⁻ + H₂O', gevraagd: 'g/L', c: [0.100, 0.150, 0.200], Vm: [10.00, 20.00, 25.00], gehalte: [40, 60]},
  {id: 'ammonia', naam: 'ammoniak in een schoonmaakmiddel', stof: 'ammoniak', Mstof: 17.03, titrant: 'zoutzuur', tf: 'H₃O⁺', verhouding: 1, monster: 'mL', vergelijking: 'NH₃ + H₃O⁺ → NH₄⁺ + H₂O', gevraagd: 'g/L', c: [0.100, 0.200, 0.500], Vm: [5.00, 10.00], gehalte: [20, 45]},
  {id: 'vitc', naam: 'vitamine C in een tablet', stof: 'vitamine C', Mstof: 176.12, titrant: 'joodoplossing', tf: 'I₂', verhouding: 1, monster: 'tablet', vergelijking: 'C₆H₈O₆ + I₂ → C₆H₆O₆ + 2 H⁺ + 2 I⁻', gevraagd: 'mg', c: [0.0500, 0.100], gehalte: [400, 1000]},
  {id: 'kalk', naam: 'calciumcarbonaat in een maagtablet', stof: 'calciumcarbonaat', Mstof: 100.09, titrant: 'zoutzuur', tf: 'H₃O⁺', verhouding: 0.5, monster: 'g', vergelijking: 'CaCO₃ + 2 H₃O⁺ → Ca²⁺ + CO₂ + 3 H₂O', gevraagd: 'massa%', c: [0.500, 1.00], massa: [0.800, 1.200], gehalte: [40, 75]},
];
export const titratie = id => TITRATIES.find(t => t.id === id);

/* Maak een getallenvoorbeeld: titrantvolume volgt uit een gekozen gehalte */
export function maakTitratie(t, verdunning = 1) {
  const c = kies(t.c), gehalte = tussen(t.gehalte[0], t.gehalte[1]);
  let Vm = null, m = null, nStof;
  if (t.monster === 'mL') { Vm = kies(t.Vm); nStof = gehalte * Vm / 1000 / t.Mstof; }           // mol
  else if (t.monster === 'g') { m = rond(t.massa[0] + Math.random() * (t.massa[1] - t.massa[0]), 3); nStof = gehalte / 100 * m / t.Mstof; }
  else nStof = gehalte / 1000 / t.Mstof;
  const nTitrant = nStof / t.verhouding / verdunning;
  let Vt = rond(nTitrant / c * 1000, 2);
  if (Vt < 5 || Vt > 40) return maakTitratie(t, verdunning);
  return reken(t, {c, Vm, m, Vt, verdunning});
}
/* Bereken alles uit de (afgeronde) meetwaarden */
export function reken(t, o) {
  const nT = o.c * o.Vt;                            // mmol titrant
  const nS = nT * t.verhouding * o.verdunning;      // mmol stof in het hele monster
  const mg = nS * t.Mstof;                          // mg stof
  let gehalte;
  if (t.monster === 'mL') gehalte = mg / o.Vm;      // mg/mL = g/L
  else if (t.monster === 'g') gehalte = mg / 1000 / o.m * 100;
  else gehalte = mg;
  return {...o, nT, nS, mg, gehalte};
}
/* Terugtitratie (vwo): overmaat zoutzuur bij een maagtablet, rest titreren met natronloog */
export function maakTerug() {
  const t = titratie('kalk'), m = rond(0.4 + Math.random() * 0.4, 3), gehalte = tussen(45, 80);
  const nCa = gehalte / 100 * m / t.Mstof * 1000;          // mmol
  const cH = 0.500, VH = 50.00, nH = cH * VH;              // mmol HCl toegevoegd
  const rest = nH - 2 * nCa, cOH = 0.500, Vb = rond(rest / cOH, 2);
  if (Vb < 5 || Vb > 45) return maakTerug();
  const nRest = cOH * Vb, nCa2 = (nH - nRest) / 2, massa = nCa2 * t.Mstof / 1000;
  return {m, cH, VH, nH, cOH, Vb, nRest, nCa: nCa2, massa, pct: massa / m * 100};
}

/* ---------------------------------------------------------------------
   Chromatografie (havo en vwo: R&A, scheiden en herkennen).
   Papier- of dunnelaagchromatografie: Rf = afstand vlek / afstand loopmiddelfront,
   gemeten vanaf de startlijn tot het midden van de vlek.
   De Rf-waarden en retentietijden zijn voorbeeldwaarden voor één loopmiddel
   en één kolom; ze hangen af van loopmiddel, kolom en temperatuur.
   --------------------------------------------------------------------- */
export const KLEURSTOFFEN = [
  {id: 'E129', naam: 'allurarood', kleur: '#dc2626', rf: 0.30},
  {id: 'E104', naam: 'chinolinegeel', kleur: '#eab308', rf: 0.38},
  {id: 'E131', naam: 'patentblauw', kleur: '#2563eb', rf: 0.47},
  {id: 'E110', naam: 'zonnegeel', kleur: '#f97316', rf: 0.55},
  {id: 'E124', naam: 'ponceau 4R', kleur: '#e11d48', rf: 0.62},
  {id: 'E102', naam: 'tartrazine', kleur: '#facc15', rf: 0.72},
  {id: 'E133', naam: 'briljantblauw', kleur: '#1d4ed8', rf: 0.85},
];
export const kleurstof = id => KLEURSTOFFEN.find(k => k.id === id);
export const PC_MENGSELS = [
  {id: 'groen', naam: 'groen snoepje', stoffen: ['E102', 'E133']},
  {id: 'oranje', naam: 'oranje limonade', stoffen: ['E110', 'E124']},
  {id: 'paars', naam: 'paarse stift', stoffen: ['E129', 'E131']},
  {id: 'bruin', naam: 'bruin snoepje', stoffen: ['E104', 'E129', 'E133']},
];
export const pcMengsel = id => PC_MENGSELS.find(m => m.id === id);
/* Rf uit twee gemeten afstanden, afgerond op twee decimalen */
export const rf = (a, b) => rond(a / b, 2);

/* Gaschromatografie: retentietijd (min) op één kolom bij vaste omstandigheden. */
export const GC_STOFFEN = [
  {id: 'propanon', naam: 'propanon', tr: 1.6},
  {id: 'methanol', naam: 'methanol', tr: 2.1},
  {id: 'ethanol', naam: 'ethanol', tr: 2.7},
  {id: 'ethylethanoaat', naam: 'ethylethanoaat', tr: 3.4},
  {id: 'propaan-2-ol', naam: 'propaan-2-ol', tr: 4.0},
  {id: 'propaan-1-ol', naam: 'propaan-1-ol', tr: 4.9},
  {id: 'butaan-1-ol', naam: 'butaan-1-ol', tr: 6.3},
];
export const gcStof = id => GC_STOFFEN.find(s => s.id === id);
/* oppervlak in willekeurige eenheden; aangenomen: elke stof geeft per gram even veel oppervlak */
export const GC_MENGSELS = [
  {id: 'nagellak', naam: 'nagellakremover', pieken: [['propanon', 620], ['ethanol', 80], ['ethylethanoaat', 300]]},
  {id: 'alcoholen', naam: 'mengsel van alcoholen', pieken: [['methanol', 150], ['ethanol', 400], ['propaan-1-ol', 300], ['butaan-1-ol', 150]]},
  {id: 'ontsmetting', naam: 'ontsmettingsalcohol', pieken: [['ethanol', 700], ['propaan-2-ol', 260], ['propanon', 40]]},
];
export const gcMengsel = id => GC_MENGSELS.find(m => m.id === id);
/* piekbreedte (σ, min) groeit met de retentietijd */
export const gcSigma = tr => 0.05 + 0.015 * tr;
/* detectorsignaal op tijd t voor pieken [[stof-id, oppervlak]] */
export function gcSignaal(pieken, t) {
  let y = 0;
  for (const [id, A] of pieken) { const s = gcSigma(gcStof(id).tr); y += A / (s * Math.sqrt(2 * Math.PI)) * Math.exp(-((t - gcStof(id).tr) ** 2) / (2 * s * s)); }
  return y;
}
/* massapercentage uit piekoppervlakken */
export const gcProcent = (pieken, id) => { const tot = pieken.reduce((a, p) => a + p[1], 0); return pieken.find(p => p[0] === id)[1] / tot * 100; };
