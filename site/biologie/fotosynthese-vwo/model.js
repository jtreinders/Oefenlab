/* Fotosynthese van dichtbij – rekenen (geen DOM). Aantallen zoals in Binas 69. */
/** Voedingselementen (Binas 91D): soort, opgenomen als, gebruik, wat je ziet bij een tekort, welke bladeren eerst. */
export const VOEDING = {
  '': { n: 'niets tekort', zin: 'De plant krijgt alle elementen in de juiste hoeveelheid.' },
  N: { n: 'stikstof', soort: 'macro', als: 'NO₃⁻ of NH₄⁺', voor: 'aminozuren, DNA en chlorofyl', zie: 'Kleine plant. De oudste bladeren worden eerst geel.' },
  P: { n: 'fosfor', soort: 'macro', als: 'H₂PO₄⁻ of HPO₄²⁻', voor: 'ATP, DNA en membranen', zie: 'Kleine plant met donkere, vaak paarsige bladeren.' },
  K: { n: 'kalium', soort: 'macro', als: 'K⁺', voor: 'waterbalans en huidmondjes', zie: 'De randen van de oudste bladeren worden bruin.' },
  Mg: { n: 'magnesium', soort: 'macro', als: 'Mg²⁺', voor: 'chlorofyl', zie: 'De oudste bladeren worden geel tussen de nerven.' },
  Fe: { n: 'ijzer', soort: 'micro', als: 'Fe²⁺ of Fe³⁺', voor: 'het maken van chlorofyl en voor elektronendragers', zie: 'De jongste bladeren worden geel tussen de nerven.' },
  Mo: { n: 'molybdeen', soort: 'micro', als: 'MoO₄²⁻', voor: 'het enzym dat nitraat omzet', zie: 'Het lijkt op een tekort aan stikstof, ook als er genoeg nitraat is.' }
};
/** Kleur van anthocyaan bij een pH van 3 tot 7 (vereenvoudigd: rood, paars, blauw). */
export const anthocyaan = ph => { const K = [[3, 214, 40, 72], [5, 158, 84, 178], [7, 70, 96, 206]], i = ph < 5 ? 0 : 1, f = Math.max(0, Math.min(1, (ph - K[i][0]) / 2)); return `rgb(${[1, 2, 3].map(k => Math.round(K[i][k] + (K[i + 1][k] - K[i][k]) * f)).join(',')})`; };
const klem = (x, a, b) => Math.max(a, Math.min(b, x));
/* ---------- beperkende factoren ---------- */
export const MAX = 40;
export const warm = T => klem(T <= 30 ? (T - 2) / 28 : 1 - (T - 30) / 15, 0, 1);      // enzymen: optimum 30 °C
export const grens = (L, C, T) => ({ licht: L * .5, co2: klem((C - 50) * .05, 0, 99), temperatuur: MAX * warm(T) });
/** Bruto fotosynthese (0–40) bij licht L (%), CO₂ C (ppm) en temperatuur T (°C): de kleinste van drie grenzen. */
export const bruto = (L, C, T) => Math.min(...Object.values(grens(L, C, T)));
export const adem = T => 3 * 2 ** ((T - 20) / 10);
export const netto = (L, C, T) => bruto(L, C, T) - adem(T);
export function beperkend(L, C, T) { const g = grens(L, C, T), m = Math.min(...Object.values(g)); return Object.keys(g).filter(k => g[k] - m < .3); }
export const compensatie = T => adem(T) / .5;                                          // lichtintensiteit waarbij netto = 0
/* ---------- etmaal ---------- */
export const dag = u => ({ b: u > 5 && u < 21 ? 25 * Math.sin(Math.PI * (u - 5) / 16) : 0, r: 3 });
/* ---------- licht ---------- */
const piek = (x, m, b, h) => h * Math.exp(-(((x - m) / b) ** 2));
export const PIGMENT = { a: ['chlorofyl a', '#1f7a3d', x => piek(x, 430, 18, 88) + piek(x, 662, 14, 72) + piek(x, 615, 26, 12)], b: ['chlorofyl b', '#7aa61a', x => piek(x, 455, 17, 92) + piek(x, 643, 13, 40) + piek(x, 600, 24, 9)], c: ['caroteen', '#e07b1a', x => piek(x, 450, 24, 70) + piek(x, 480, 15, 48)] };
export const vangt = x => Math.max(...Object.values(PIGMENT).map(p => p[2](x)));
export const KLEUR = [[380, 'violet'], [450, 'blauw'], [495, 'groen'], [570, 'geel'], [590, 'oranje'], [620, 'rood']];
export const kleurnaam = x => KLEUR.findLast(k => x >= k[0])[1];
export function rgb(x) { const f = (a, b) => klem((x - a) / (b - a), 0, 1), r = x < 440 ? .55 * (1 - f(400, 440)) + .1 : x < 510 ? 0 : f(510, 580), g = x < 440 ? 0 : x < 490 ? f(440, 490) : x < 580 ? 1 : 1 - f(580, 645), b = x < 490 ? 1 : 1 - f(490, 510); return `rgb(${[r, g, b].map(v => Math.round(40 + 205 * v)).join(',')})`; }
/* ---------- lichtreactie: iets uitvallen ---------- */
export const UITVAL = {
  '': { n: 'niets', o2: 1, nadph: 1, atp: 1, zin: 'Elektronen gaan van water naar NADP⁺. Er ontstaan O₂, NADPH en ATP.' },
  licht: { n: 'licht', o2: 0, nadph: 0, atp: 0, zin: 'Zonder fotonen krijgt geen elektron genoeg energie. Alles stopt.' },
  water: { n: 'water', o2: 0, nadph: 0, atp: .3, zin: 'Fotosysteem II krijgt geen nieuwe elektronen. Alleen de cyclische route kan nog wat ATP maken.' },
  nadp: { n: 'NADP⁺', o2: 0, nadph: 0, atp: .3, zin: 'De laatste acceptor is op. De keten loopt vol. Alleen de cyclische route gaat nog door.' },
  pq: { n: 'plastochinon', o2: 0, nadph: 0, atp: .3, zin: 'De elektronen komen niet voorbij fotosysteem II. Zo werken sommige onkruidmiddelen.' },
  lek: { n: 'dicht membraan', o2: 1, nadph: 1, atp: 0, zin: 'H⁺ lekt terug naast ATP-synthase. De elektronen lopen door, maar er komt geen ATP.' }
};
/* ---------- tellen ---------- */
export const perCO2 = n => ({ atp: 3 * n, nadph: 2 * n, g3p: n / 3, glucose: n / 6 });   // Binas 69C: 18 ATP en 12 NADPH per glucose
export const licht = nadph => ({ fotonen: 4 * nadph, elektronen: 2 * nadph, water: nadph, o2: nadph / 2 });
/* ---------- C3, C4 en CAM ---------- */
export const TYPE = { C3: { n: 'C3-plant', vb: 'tarwe, rijst, aardappel', eerste: 'rubisco' }, C4: { n: 'C4-plant', vb: 'maïs, suikerriet', eerste: 'PEP-carboxylase' }, CAM: { n: 'CAM-plant', vb: 'vetplant, ananas', eerste: 'PEP-carboxylase' } };
export const WEER = { koel: 'koel en vochtig', heet: 'heet en zonnig', droog: 'heet en droog' };
/** Geschatte score 0–10: suiker en waterverlies (om te vergelijken, geen meetwaarden). */
export const SCORE = { koel: { C3: [8, 4], C4: [6, 3], CAM: [2, 1] }, heet: { C3: [5, 9], C4: [10, 5], CAM: [3, 1] }, droog: { C3: [1, 2], C4: [2, 2], CAM: [3, 1] } };
export const beste = w => Object.entries(SCORE[w]).sort((a, b) => b[1][0] - a[1][0])[0][0];
