/* Bloedgroepen en transplantatie – regels en rekenwerk (geen DOM). */
export const GROEPEN = ['A', 'B', 'AB', '0'];
export const antigenen = (g, d = false) => ({ A: g.includes('A'), B: g.includes('B'), D: d });
/** Antistoffen in het plasma. Anti-D ontstaat pas na contact met resuspositief bloed. */
export const antistoffen = g => ({ A: !g.includes('A'), B: !g.includes('B') });
export const naam = (g, d) => `${g}${d === undefined ? '' : d ? ' positief' : ' negatief'}`;
/** Past dit bloed? cellen: antigeen van de donor tegenover antistof van de ontvanger. plasma: andersom. */
export function past(donor, ontv, soort = 'cellen') {
  if (soort === 'plasma') { const b = ['A', 'B'].filter(k => antistoffen(donor.g)[k] && antigenen(ontv.g)[k]); return { ok: !b.length, botst: b }; }
  const b = ['A', 'B'].filter(k => antigenen(donor.g)[k] && antistoffen(ontv.g)[k]); if (donor.d && !ontv.d) b.push('D'); return { ok: !b.length, botst: b };
}
/** Verdeling in Nederland in procenten (Sanquin, 2018). */
export const NL = [['0', true, 39.5], ['0', false, 7.5], ['A', true, 35], ['A', false, 7], ['B', true, 6.7], ['B', false, 1.3], ['AB', true, 2.5], ['AB', false, .5]].map(([g, d, p]) => ({ g, d, p }));
export const geschikt = (ontv, soort = 'cellen') => NL.filter(x => past(x, ontv, soort).ok);
export const som = l => l.reduce((a, x) => a + x.p, 0);

/** Overerving: A en B zijn codominant, 0 is recessief. */
export const TYPEN = ['AA', 'A0', 'BB', 'B0', 'AB', '00'];
export const fenotype = t => { const a = t.includes('A'), b = t.includes('B'); return a && b ? 'AB' : a ? 'A' : b ? 'B' : '0'; };
export const orden = (a, b) => [a, b].sort((x, y) => 'AB0'.indexOf(x) - 'AB0'.indexOf(y)).join('');
export function kruis(m, v) { const k = [...m].flatMap(a => [...v].map(b => orden(a, b))), f = {}; k.forEach(t => { const x = fenotype(t); f[x] = (f[x] || 0) + 25; }); return { kinderen: k, kans: f }; }

/** HLA: elk kind erft van elke ouder één van twee pakketten (haplotypen). */
export const KINDEREN = [['a', 'c'], ['a', 'd'], ['b', 'c'], ['b', 'd']];
export const gelijk = (i, j) => KINDEREN[i].filter((h, k) => KINDEREN[j][k] === h).length;
/** Kans dat minstens één van n broers en zussen helemaal past. */
export const kansBroer = n => 1 - .75 ** n;
