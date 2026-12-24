/* DNA kopiëren en lezen – rekenen (geen DOM). */
export const PAAR = { A: 'T', T: 'A', C: 'G', G: 'C' };
/** Complementaire streng, op dezelfde plek onder elkaar (dus omgekeerde richting). */
export const compl = s => [...s].map(b => PAAR[b]).join('');
export const omgekeerd = s => [...s].reverse().join('');
/** Percentages van de vier basen als er a% adenine is (dubbelstrengs DNA). */
export const basen = a => ({ A: a, T: a, C: 50 - a, G: 50 - a });
/** H-bruggen in een stuk van n basenparen met a% adenine. */
export const hbruggen = (a, n) => { const at = Math.round(n * 2 * a / 100); return { at, cg: n - at, h: 2 * at + 3 * (n - at) }; };
/** PCR: aantal dubbelstrengs stukken na n rondes, en hoeveel daarvan precies de goede lengte hebben. */
export const kopie = (n, start = 1) => start * 2 ** n;
export const goedeLengte = (n, start = 1) => start * Math.max(0, 2 ** n - 2 * n);
/** Semi-conservatief: na n delingen in licht medium, beginnend met één zwaar molecuul. */
export const delingen = n => n === 0 ? { zwaar: 1, half: 0, licht: 0 } : { zwaar: 0, half: 2, licht: 2 ** n - 2 };
/** Gel: afgelegd deel (0 tot 1 bij tijd 1) van een stuk van bp baseparen. Vereenvoudigd: recht evenredig met de logaritme. */
export const afstand = (bp, tijd = 1) => Math.max(0, tijd * (1.62 - .42 * Math.log10(bp)));
/** STR's: vier plekken in het DNA. Frequenties zijn verzonnen voorbeeldgetallen. */
export const LOCI = [
  { id: 'TH01', motief: 'TCAT', f: { 6: .24, 7: .16, 8: .1, 9: .2, 10: .3 } },
  { id: 'D7S820', motief: 'GATA', f: { 7: .05, 8: .15, 9: .15, 10: .25, 11: .2, 12: .2 } },
  { id: 'D5S818', motief: 'AGAT', f: { 9: .05, 10: .05, 11: .35, 12: .35, 13: .2 } },
  { id: 'D16S539', motief: 'GATA', f: { 8: .05, 9: .1, 10: .1, 11: .3, 12: .3, 13: .15 } }
];
/** Kans dat een willekeurig persoon deze twee allelen heeft. */
export const kans = (f, [a, b]) => a === b ? f[a] ** 2 : 2 * f[a] * f[b];
export const SPOOR = [[6, 9], [8, 10], [11, 12], [9, 11]];
export const PERSOON = { A: [[6, 9], [8, 10], [11, 11], [10, 12]], B: [[6, 9], [8, 10], [11, 12], [9, 11]], C: [[7, 10], [9, 12], [12, 13], [11, 13]] };
export const past = (wie, n) => PERSOON[wie].slice(0, n).every((p, i) => p.join() === SPOOR[i].join());
export const profielkans = n => SPOOR.slice(0, n).reduce((k, p, i) => k * kans(LOCI[i].f, p), 1);
/** Kan dit kind van deze ouders zijn? Eén allel van elke ouder. */
export const kindVan = (k, m, v) => (m.includes(k[0]) && v.includes(k[1])) || (m.includes(k[1]) && v.includes(k[0]));
/** Stamboom voor mtDNA: id → [naam, geslacht, moeder, vader, x, y]. */
export const STAM = { oma1: ['oma', 'v', null, null, 90, 60], opa1: ['opa', 'm', null, null, 170, 60], oma2: ['oma', 'v', null, null, 290, 60], opa2: ['opa', 'm', null, null, 370, 60], tante: ['tante', 'v', 'oma1', 'opa1', 60, 170], vader: ['vader', 'm', 'oma1', 'opa1', 170, 170], moeder: ['moeder', 'v', 'oma2', 'opa2', 290, 170], oom: ['oom', 'm', 'oma2', 'opa2', 400, 170], zoon: ['zoon', 'm', 'moeder', 'vader', 180, 280], dochter: ['dochter', 'v', 'moeder', 'vader', 280, 280], neef: ['neef', 'm', 'tante', null, 60, 280] };
export const bron = id => { let k = id; while (STAM[k][2]) k = STAM[k][2]; return k; };
export const lijn = id => { const L = [id]; while (STAM[L.at(-1)][2]) L.push(STAM[L.at(-1)][2]); return L; };
/** Wat gebeurt er als een onderdeel van de replicatie ontbreekt? */
export const MIST = {
  '': { n: 'niets, alles werkt', zin: 'Beide strengen worden helemaal gekopieerd.' },
  helicase: { n: 'helicase', zin: 'Het DNA blijft dicht. Geen enkel ander enzym kan aan de slag.' },
  primase: { n: 'primase', zin: 'Er zijn geen primers. DNA-polymerase kan niet uit het niets beginnen.' },
  polymerase: { n: 'DNA-polymerase', zin: 'Er zijn alleen primers. Er groeit geen nieuwe streng.' },
  ligase: { n: 'ligase', zin: 'De leidende streng is af. In de volgende streng blijven breuken zitten.' }
};
/** eDNA: stukjes DNA uit zeewater vergelijken met bekende soorten. De volgordes zijn verzonnen. */
export const SOORT = { haring: 'ATGCCTAGGATTCA', makreel: 'ATGACTTGCATTGA', bruinvis: 'TTGCCAAGCTTTGA', oorkwal: 'CAGTCTTGGACGCT' };
export const WATER = ['ATGACTTGCATTGA', 'TTGCCAAGCTATGA', 'GACTGTACCTGGAC'];
export const verschil = (a, b) => [...a].filter((x, i) => x !== b[i]).length;
/** Beste soort bij een stukje; null als geen enkele soort op hoogstens één plek afwijkt. */
export const beste = w => { const [n, k] = Object.entries(SOORT).map(([k, s]) => [verschil(w, s), k]).sort((a, b) => a[0] - b[0])[0]; return n <= 1 ? k : null; };
/** SNP's: van 20 mensen per groep het aantal met de zeldzame base. Verzonnen getallen. */
export const SNP = [{ v: 'A', z: 'G', met: 5, zonder: 6 }, { v: 'C', z: 'T', met: 14, zonder: 3 }, { v: 'G', z: 'A', met: 9, zonder: 8 }];
export const procent = n => n / 20 * 100;
