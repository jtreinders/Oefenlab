/* Genen aan en uit – rekenen (geen DOM). */
/** Operon: op = 'lac' (afbraak van lactose) of 'trp' (maken van tryptofaan); stof = is de stof er?; mut = kapot onderdeel. */
export function operon(op, stof, mut = '') {
  const past = op === 'lac' ? !stof : stof, repr = mut !== 'repressor', vast = repr && past && mut !== 'operator', aan = mut !== 'promotor' && !vast;
  return { past, repr, vast, aan, waarom: mut === 'promotor' ? 'RNA-polymerase kan niet binden.' : vast ? 'De repressor zit op de operator.' : !repr ? 'Er is geen werkende repressor.' : past ? 'De repressor past niet meer op de veranderde operator.' : 'De repressor heeft de verkeerde vorm en laat los.' };
}
export const OPERON = { lac: { n: 'lac-operon', stof: 'lactose', doet: 'enzymen die lactose afbreken' }, trp: { n: 'trp-operon', stof: 'tryptofaan', doet: 'enzymen die tryptofaan maken' } };
export const MUTATIE = { '': 'niets', repressor: 'repressor', operator: 'operator', promotor: 'promotor' };
/** Expressie van een eukaryoot gen in procenten van het maximum (voorbeeldgetallen). */
export function expressie({ a = false, b = false, r = false, m = false }) { if (m) return 0; const x = 5 + (r ? 0 : (a ? 30 : 0) + (b ? 25 : 0) + (a && b ? 40 : 0)); return x; }
/** Chromatine: acetylgroepen op 4 nucleosomen, methylgroepen op 4 plekken bij de promotor. */
export function chromatine(ac, me) { const A = ac.filter(Boolean).length, C = me.filter(Boolean).length; return { A, C, los: A / 4, aan: A >= 3 && C <= 1, reden: A < 3 ? 'Het DNA zit te strak om de histonen.' : C > 1 ? 'De methylgroepen houden de eiwitten bij de promotor weg.' : 'De promotor is bereikbaar.' }; }
/** Vacht van een lapjeskat: n × n cellen; op stadium s (2^s bij 2^s cellen) kiest elke cel welk X-chromosoom uitgaat. */
const toeval = (k, s) => { const v = Math.sin((k + 1) * 12.9898 + s * 78.233) * 43758.5453; return v - Math.floor(v); };
export function vacht(stadium, dier = 1, xx = true, n = 16) { const z = 2 ** stadium, d = n / z; return Array.from({ length: n }, (_, r) => Array.from({ length: n }, (_, k) => xx ? (toeval(Math.floor(r / d) * 31 + Math.floor(k / d) * 7 + 3, dier) < .5 ? 0 : 1) : dier % 2)); }
/** miRNA (5' → 3') op een mRNA (5' → 3'): langste aaneengesloten stuk dat past. */
const P = { A: 'U', U: 'A', C: 'G', G: 'C' };
export const compl = s => [...s].map(b => P[b]).join(''), om = s => [...s].reverse().join('');
export function past(mi, m) { const doel = om(compl(mi)); let best = 0, op = -1; for (let i = 0; i <= m.length - doel.length; i++) { let n = 0, h = 0; for (let k = 0; k < doel.length; k++) { if (m[i + k] === doel[k]) { n++; h = Math.max(h, n); } else n = 0; } if (h > best) { best = h; op = i; } } return { best, op }; }
export const MIR = 'UGAGGUAG';
export const DOELEN = [['mRNA 1', 'GGCAUCUACCUCAAGC'], ['mRNA 2', 'AUCGUGAGGUAGCCAU'], ['mRNA 3', 'CCAGUUACGGAUCAGG'], ['mRNA 4', 'UUCUACCUCAGCGGAA']];
export const GRENS = 7;
/** Microarray: hoeveelheid mRNA in weefsel 1 (groen) en 2 (rood), van 0 tot 3. */
export const spot = (g, r) => g < 1 && r < 1 ? 'zwart' : g >= 2 * r ? 'groen' : r >= 2 * g ? 'rood' : 'geel';
export const SPOT = { zwart: ['zwart', 'Dit gen staat in geen van beide weefsels aan.'], groen: ['groen', 'Dit gen is vooral actief in weefsel 1.'], rood: ['rood', 'Dit gen is vooral actief in weefsel 2.'], geel: ['geel', 'Dit gen is in beide weefsels actief.'] };
export const CHIP = [[3, 0], [2, 2], [0, 0], [0, 3], [3, 3], [0, 0], [1, 3], [3, 1], [0, 0], [0, 2], [2, 2], [2, 0], [3, 3], [0, 0], [2, 0], [1, 1]];
/** Welke genen staan aan? */
export const GENEN = ['hemoglobine', 'insuline', 'keratine', 'kanaaltje voor Na⁺', 'ribosoomeiwit'];
export const CELLEN = { bloed: ['voorloper van een rode bloedcel', [1, 0, 0, 0, 1]], beta: ['bètacel', [0, 1, 0, 0, 1]], huid: ['huidcel', [0, 0, 1, 0, 1]], zenuw: ['zenuwcel', [0, 0, 0, 1, 1]] };
/** Genomische inprenting over drie generaties. uit = van welke ouder het allel altijd uitstaat ('moeder' of 'vader');
    van = wie het kapotte allel aan de ouder gaf ('opa' of 'oma'); ouder = 'man' of 'vrouw'. De ouder geeft het kapotte allel door.
    Het merk wordt in de geslachtscellen gewist en opnieuw gezet, passend bij het geslacht van de ouder. */
export function inprent({ uit = 'moeder', van = 'oma', ouder = 'man' }) {
  const kant = uit === 'moeder' ? 1 : 0, kO = van === 'opa' ? 0 : 1, kK = ouder === 'man' ? 0 : 1, rij = k => [0, 1].map(i => ({ kapot: i === k, uit: i === kant })), werkt = r => r.some(a => !a.uit && !a.kapot);
  const O = rij(kO), K = rij(kK); return { ouder: O, kind: K, ouderOk: werkt(O), kindOk: werkt(K), wissel: O[kO].uit !== K[kK].uit };
}
