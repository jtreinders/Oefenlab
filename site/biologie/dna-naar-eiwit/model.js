/* Van DNA naar eiwit – rekenen (geen DOM). De genetische code staat ook in Binas 71G. */
const PR = { A: 'U', T: 'A', C: 'G', G: 'C' }, PD = { A: 'T', T: 'A', C: 'G', G: 'C' }, RR = { A: 'U', U: 'A', C: 'G', G: 'C' };
export const matrijs = c => [...c].map(b => PD[b]).join('');           // coderende streng → matrijsstreng (zelfde plek, andere richting)
export const rna = m => [...m].map(b => PR[b]).join('');               // matrijsstreng → mRNA
export const naarRna = c => c.replace(/T/g, 'U');                      // coderende streng → mRNA
export const anti = r => [...r].map(b => RR[b]).join('');              // codon → anticodon (zelfde plek)
const EEN = 'FFLLSSSSYY**CC*WLLLLPPPPHHQQRRRRIIIMTTTTNNKKSSRRVVVVAAAADDEEGGGG', B = 'UCAG';
export const NAAM = { F: ['Phe', 'fenylalanine'], L: ['Leu', 'leucine'], S: ['Ser', 'serine'], Y: ['Tyr', 'tyrosine'], C: ['Cys', 'cysteïne'], W: ['Trp', 'tryptofaan'], P: ['Pro', 'proline'], H: ['His', 'histidine'], Q: ['Gln', 'glutamine'], R: ['Arg', 'arginine'], I: ['Ile', 'isoleucine'], M: ['Met', 'methionine'], T: ['Thr', 'threonine'], N: ['Asn', 'asparagine'], K: ['Lys', 'lysine'], V: ['Val', 'valine'], A: ['Ala', 'alanine'], D: ['Asp', 'asparaginezuur'], E: ['Glu', 'glutaminezuur'], G: ['Gly', 'glycine'], '*': ['stop', 'stop'] };
export const code = c => EEN[B.indexOf(c[0]) * 16 + B.indexOf(c[1]) * 4 + B.indexOf(c[2])];
export const az = c => NAAM[code(c)][0];
export const CODONS = [...B].flatMap(a => [...B].flatMap(b => [...B].map(c => a + b + c)));
export const codonsVan = l => CODONS.filter(c => code(c) === l);
/** Vertaal mRNA vanaf het eerste AUG. Geeft letters; eindigt op '*' als er een stopcodon is. */
export function vertaal(m) { const s = m.indexOf('AUG'); if (s < 0) return ''; let u = ''; for (let i = s; i + 3 <= m.length; i += 3) { const l = code(m.slice(i, i + 3)); u += l; if (l === '*') break; } return u; }
export const drie = u => [...u].map(l => NAAM[l][0]).join('–');
/** Mini-gen (coderende streng) dat in het hele lab terugkomt: Met Glu Trp Leu Lys Cys Ser stop. */
export const GEN = 'ATGGAATGGCTCAAATGCTCATAA';
export const vervang = (s, i, b) => s.slice(0, i) + b + s.slice(i + 1);
export const weg = (s, i, n = 1) => s.slice(0, i) + s.slice(i + n);
export const erbij = (s, i, b) => s.slice(0, i) + b + s.slice(i);
/** Soort gevolg van een verandering in het mini-gen. */
export function gevolg(s, oud = GEN) {
  if (s === oud) return 'geen'; const a = vertaal(naarRna(oud)), b = vertaal(naarRna(s)); if (!naarRna(s).startsWith('AUG')) return 'start'; if (a === b) return 'stil';
  if ((s.length - oud.length) % 3) return 'raam'; if (s.length !== oud.length) return 'stuk'; if (b.length < a.length) return 'vroeg'; if (!b.endsWith('*')) return 'lang'; return 'ander';
}
export const GEVOLG = {
  geen: ['geen verandering', 'Kies een base en daarna een verandering.'], stil: ['stille mutatie', 'Het codon is anders, maar het aminozuur is hetzelfde.'], ander: ['ander aminozuur', 'Eén aminozuur is anders. Het gevolg hangt af van de plek in het eiwit.'],
  vroeg: ['stopcodon te vroeg', 'Het eiwit is te kort en werkt meestal niet.'], lang: ['geen stopcodon meer', 'Het ribosoom leest door na het einde.'], raam: ['leesraam verschoven', 'Vanaf hier zijn bijna alle aminozuren anders.'], stuk: ['drie basen verschil', 'Er is een aminozuur weg of bij. Het leesraam blijft goed.'], start: ['geen startcodon', 'Het ribosoom kan hier niet beginnen.']
};
/** Alternatieve splicing: exonlengtes in basen. */
export const EXON = [90, 60, 75, 120];
export const aminozuren = ks => ks.reduce((s, k) => s + EXON[k], 0) / 3 - 1; // laatste codon is stop
/** Chromosoommutaties op stukken A t/m F. */
export const CHROM = { geen: { n: 'normaal', zin: 'Alle genen staan er één keer op, in de goede volgorde.' }, deletie: { n: 'deletie', zin: 'Een stuk is weg. De genen op dat stuk ontbreken.' }, duplicatie: { n: 'duplicatie', zin: 'Een stuk staat er dubbel op.' }, inversie: { n: 'inversie', zin: 'Een stuk is omgedraaid. Er is geen DNA weg, maar een breuk kan midden in een gen liggen.' }, translocatie: { n: 'translocatie', zin: 'Een stuk zit nu vast aan een ander chromosoom.' } };
export const stukken = s => ({ geen: 'ABCDEF', deletie: 'ABEF', duplicatie: 'ABCDCDEF', inversie: 'ABDCEF', translocatie: 'ABCDXY' })[s];
/** Celdeling: gas (proto-oncogen) en rem (tumorsuppressorgen, twee allelen). */
export function deling(onc, sup) { const gas = onc ? 2 : 1, rem = sup >= 2 ? 0 : 1; return { gas, rem, deelt: gas - rem }; }
/** Gen voor dystrofine: lengte van exon 43 t/m 54 in basen (het hele gen heeft 79 exons). */
export const DMD = { 43: 173, 44: 148, 45: 176, 46: 148, 47: 150, 48: 186, 49: 102, 50: 109, 51: 233, 52: 118, 53: 212, 54: 155 };
export const NRS = Object.keys(DMD).map(Number);
/** Leesraam aan het begin en eind van een exon: hoeveel basen van een codon zijn al gelezen (0, 1 of 2). */
export const begin = n => NRS.filter(k => k < n).reduce((s, k) => s + DMD[k], 0) % 3;
export const eind = n => (begin(n) + DMD[n]) % 3;
/** mRNA met weggevallen exons (weg) en een afgeplakt exon (af). breuk = eerste exon dat niet aansluit (55 = het exon na dit stuk), of null. */
export function dmd(weg = [], af = 0) {
  const ks = NRS.filter(k => !weg.includes(k) && k !== af), mist = NRS.filter(k => !ks.includes(k)).reduce((s, k) => s + DMD[k], 0); let p = 0, breuk = null; for (const k of ks) { if (p !== begin(k)) { breuk = k; break; } p = eind(k); } if (breuk === null && p !== eind(54)) breuk = 55; return { ks, mist, breuk };
}
export const WEG = { geen: [], '45-47': [45, 46, 47], '48-50': [48, 49, 50], 45: [45], 52: [52] };
