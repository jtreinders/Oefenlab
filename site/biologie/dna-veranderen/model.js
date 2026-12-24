/* DNA veranderen en veredelen – rekenen (geen DOM). */
const P = { A: 'T', T: 'A', C: 'G', G: 'C' };
export const compl = s => [...s].map(b => P[b]).join('');
export const omgekeerd = s => [...s].reverse().join('');
/** Leest de onderste streng van 5' naar 3'. */
export const onder = s => omgekeerd(compl(s));
export const palindroom = s => onder(s) === s;
/** Restrictie-enzymen: s = herkenningsplaats (5' → 3'), k = knip na zoveel basen. De onderste streng is het spiegelbeeld. */
export const ENZ = { EcoRI: { s: 'GAATTC', k: 1, kl: '#e07b1a' }, BamHI: { s: 'GGATCC', k: 1, kl: '#2f8f4e' }, HindIII: { s: 'AAGCTT', k: 1, kl: '#8a4ab8' }, SmaI: { s: 'CCCGGG', k: 3, kl: '#c2352b' } };
/** Enkelstrengs plakuiteinde, 5' → 3'; leeg bij een rechte knip. */
export const plak = e => ENZ[e].s.slice(ENZ[e].k, 6 - ENZ[e].k);
export const past = (a, b) => plak(a) === plak(b);
export const plaatsen = (seq, e) => { const u = []; for (let i = 0; i + 6 <= seq.length; i++) if (seq.slice(i, i + 6) === ENZ[e].s) u.push(i); return u; };
/** Voorbeeldstreng voor de proef Zoek de knipplaats. */
export const REEKS = 'CATGGATCCTTACGAATTCGACAAGCTTGC';
/** Plasmide van 4000 basenparen met knipplaatsen. */
export const LEN = 4000, KAART = { EcoRI: [300, 1500], BamHI: [2600], HindIII: [900, 3100] };
export const plekken = es => es.flatMap(e => KAART[e].map(p => [p, e])).sort((a, b) => a[0] - b[0]);
/** Lengtes van de stukken als je een cirkel knipt. */
export function stukkenRond(ps, len = LEN) { const q = [...ps].sort((a, b) => a - b); return q.length ? q.map((p, i) => (i + 1 < q.length ? q[i + 1] : q[0] + len) - p) : [len]; }
export const stukkenRecht = (ps, len) => { const q = [0, ...[...ps].sort((a, b) => a - b), len]; return q.slice(1).map((p, i) => p - q[i]); };
/** CRISPR: gids van 8 basen (in het echt ongeveer 20), daarna de PAM NGG. */
export const DOEL = 'TACGTTACAGTGGATCCGATTACGGCTAAGC', GL = 8;
export const pam = i => DOEL.slice(i + GL, i + GL + 3);
export const heeftPam = i => /^.GG$/.test(pam(i));
export const gids = i => DOEL.slice(i, i + GL).replace(/T/g, 'U');
export const knipNa = i => i + GL - 3;                                  // knip drie basen vóór de PAM
export const MAXI = DOEL.length - GL - 3;
/** Selectie: groeit een cel? */
export const groeit = (plasmide, antibioticum) => plasmide || !antibioticum;
/** Deel van het DNA van het goede ras na n keer terugkruisen (gemiddeld). */
export const terug = n => 1 - .5 ** (n + 1);
/** Nakomelingen: klonen zijn gelijk, kruisen geeft variatie. Kenmerken: kleur 0–3, resistent. */
export const VADER = { kleur: 3, res: true }, MOEDER = { kleur: 0, res: false };
const R = [[1, 0], [2, 1], [0, 1], [3, 0], [1, 1], [2, 0], [0, 0], [3, 1], [2, 1], [1, 0], [0, 0], [2, 0]];
export const nakomelingen = hoe => R.map(([k, r]) => hoe === 'kruisen' ? { kleur: k, res: !!r } : { ...MOEDER });
export const overleeft = (p, schimmel) => !schimmel || p.res;
export const FOUT = { '': 'geen verschil', a: 'één verkeerde base' };
