/* =====================================================================
   Kringlopen en omslagpunten – rekenmodellen (geen DOM).
   Voorraden: Global Carbon Budget 2025 (atmosfeer 2024, stromen 2015-2024),
   Global Carbon Budget 2023 (overige voorraden). Stikstof: Fowler e.a. 2013.
   Meer, heide en koraal zijn onderwijsmodellen: het verloop klopt, de getallen
   zijn geen voorspelling.
   Getest met: node --test bronnen/tests/kringlopen.test.mjs
   ===================================================================== */
const klem = (x, a, b) => Math.max(a, Math.min(b, x));

/* ---------- koolstof: voorraden in Gt C, stromen in Gt C per jaar ---------- */
export const VOORRAAD = {
  lucht: { n: 'lucht', v: 898 }, planten: { n: 'planten', v: 450 }, bodem: { n: 'bodem', v: 1700 }, permafrost: { n: 'permafrost', v: 1400 },
  zee: { n: 'zee, bovenlaag', v: 900 }, diep: { n: 'diepzee', v: 37000 }, fossiel: { n: 'fossiele brandstof', v: 905 }
};
export const STROOM = { fossiel: 9.8, landgebruik: 1.4, lucht: 5.6, zee: 3.2, land: 2.4 };
export const LUCHT_1750 = 590;
const UIT = STROOM.lucht + STROOM.zee + STROOM.land;
export const DEEL = { lucht: STROOM.lucht / UIT, zee: STROOM.zee / UIT, land: STROOM.land / UIT };
/** Na n jaar met u Gt C uitstoot per jaar uit fossiele brandstof. De verdeling blijft gelijk aan die van 2015-2024. */
export function verschuif(u, n) {
  const E = u * n; return { E, lucht: 898 + E * DEEL.lucht, zee: 37900 + E * DEEL.zee, land: 2150 + E * DEEL.land, fossiel: 905 - E };
}
export const ppm = gt => gt / 2.124;           // 1 ppm CO2 = 2,124 Gt C
export const verblijf = (voorraad, stroom) => voorraad / stroom;

/* ---------- broeikasgassen: opwarmend vermogen over 100 jaar (IPCC AR6) ---------- */
export const GWP = { CO2: 1, CH4: 28, N2O: 273 };

/* ---------- stikstof op een akker, in kg N per hectare per jaar ---------- */
/** gift: kunstmest of mest; klaver: groenbemester; nat: bodem staat onder water; winter: kale akker met veel regen. */
export function akker({ gift = 150, klaver = false, nat = false, regen = .4 }) {
  const aan = gift + (klaver ? 100 : 0) + 25 + 40;                    // + neerslag uit de lucht + afbraak van humus
  const top = 230, gewas = top * (1 - Math.exp(-aan * .72 / top)) * (nat ? .7 : 1), over = aan - gewas, d = nat ? .62 : .22, lucht = over * d, rest = over - lucht, uit = rest * klem(.35 + regen * .6, 0, .95);
  return { aan, gewas, over, lucht, uit, bodem: rest - uit };
}

/* ---------- ondiep meer: troebelheid x (0 helder, ~1,2 troebel) bij aanvoer a ----------
   dx/dt = a - b x + r x^p / (x^p + h^p), vorm uit Scheffer e.a. 2001 (Nature 413) */
const B = 1, RR = .62, PP = 8, HH = .6;
export const dx = (x, a) => a - B * x + RR * x ** PP / (x ** PP + HH ** PP);
export const stapMeer = (x, a, dt = .05) => klem(x + dx(x, a) * dt, 0, 2);
/** Aanvoer waarbij x een evenwicht is. */
export const aanvoer = x => B * x - RR * x ** PP / (x ** PP + HH ** PP);
export function evenwichten(a) { const uit = []; let v = dx(0, a); for (let x = .002; x <= 1.6; x += .002) { const w = dx(x, a); if (v > 0 !== w > 0) uit.push({ x, stabiel: v > 0 }); v = w; } return uit; }
/** De twee omslagpunten: T1 (helder → troebel) en T2 (troebel → helder). */
export const OMSLAG = (() => { let T1 = 0, x1 = 0, T2 = 9, x2 = 0; for (let x = .05; x < .6; x += .001) if (aanvoer(x) > T1) { T1 = aanvoer(x); x1 = x; } for (let x = x1; x < 1.2; x += .001) if (aanvoer(x) < T2) { T2 = aanvoer(x); x2 = x; } return { T1, x1, T2, x2 }; })();
/** Hoogte van het landschap waarin de bal ligt: V(x) = -∫ dx/dt. */
export function landschap(a, n = 90, max = 1.4) { const L = [[0, 0]]; let v = 0; for (let i = 1; i <= n; i++) { const x = i / n * max; v -= dx(x - max / n / 2, a) * max / n; L.push([x, v]); } return L; }
export const troebel = x => klem((x - .2) / .75, 0, 1);

/* ---------- heide: deel gras (0-1) na t jaar bij n kg N per hectare per jaar ---------- */
export const KDW = [5, 15];                    // kritische waarde droge heide, kg N per hectare per jaar
export const molNaarKg = mol => mol * 14 / 1000;
/** Bodemvoorraad N loopt op zolang er meer neerkomt dan wegspoelt; plaggen (jaar p) haalt de voorraad weg. */
export function heide({ n = 20, plag = 0, jaren = 40, n2 = n, van = 99 }) {
  let g = .05, s = 0; const L = [];
  for (let j = 0; j <= jaren; j++) { L.push({ j, gras: g, bodem: s }); if (plag && j === plag) { s = 0; g = .05; continue; } const aan = j >= van ? n2 : n; s = klem(s + (aan - 11) * .055 - s * .012, 0, 12); g = klem(g + g * (1 - g) * (s - 2) * .11, .03, .95); }
  return L;
}

/* ---------- koraal: opgetelde hitte in °C-weken (degree heating weeks, NOAA) ---------- */
/** warm: aantal graden boven de warmste normale maand, weken lang. */
export function koraal(warm, weken) {
  const L = []; let algen = 1, leeft = 1, som = 0;
  for (let w = 0; w <= 40; w++) { const t = w < weken ? warm : 0; som = t >= 1 ? som + t : som * .82; if (som >= 4) algen = klem(algen - (som - 2.5) * .06, 0, 1); else if (leeft > .15) algen = klem(algen + .05 * leeft, 0, 1); if (som >= 8 && algen < .3) leeft = klem(leeft - (som - 6) * .02, 0, 1); L.push({ w, t, som, algen: algen * Math.max(leeft, .02), leeft }); }
  return L;
}

/* ---------- vissen: populatie met logistische groei, vangst als deel van de populatie ---------- */
export function vis(vangst, jaren = 50, stop = 99) { let N = .9; const L = []; for (let j = 0; j <= jaren; j++) { const v = j < stop ? Math.min(vangst, N) : 0; L.push({ j, N, v }); N = klem(N + .5 * N * (1 - N) * klem((N - .08) / .12, -.4, 1) - v, 0, 1); } return L; }

/* ---------- Amazone: regen die het bos zelf teruggeeft ----------
   Zeven stroken van de oceaan naar het westen. Bos geeft 75% van de regen terug aan de lucht, savanne 30%. */
export const DROOG = 17;
export function amazone(kap, n = 7) {
  let soort = Array.from({ length: n }, (_, i) => i < kap ? 'kaal' : 'bos'), regen = [];
  for (let k = 0; k < n + 1; k++) { let v = 100; regen = soort.map(s => { const r = v * .3; v -= r * (s === 'bos' ? .25 : .7); return r; }); const nieuw = soort.map((s, i) => s === 'bos' && regen[i] < DROOG ? 'savanne' : s); if (nieuw.join() === soort.join()) break; soort = nieuw; }
  return { soort, regen };
}

/* ---------- successie: bedekking van vier begroeiingen na j jaar ---------- */
export function successie(j, beheer = false) {
  const op = (a, b) => klem((j - a) / (b - a), 0, 1), gras = op(1, 8), struik = op(8, 28), bos = op(35, 90);
  return beheer ? { gras: gras * .25, heide: op(4, 15), struik: 0, bos: 0 } : { gras: gras * (1 - bos * .7), heide: op(4, 15) * (1 - op(28, 60)), struik: struik * (1 - bos * .6), bos };
}

/* ---------- visserij met regels: twee gebieden, logistische groei en vissen die heen en weer zwemmen ----------
   Alle hoeveelheden zijn een deel van de grootst mogelijke populatie. De vloot wil elk jaar 60% vangen van wat er buiten het reservaat zwemt. */
export const REGEL = { vrij: { n: 'geen regels', deel: 0 }, quotum: { n: 'quotum', deel: 0, max: .1 }, reservaat: { n: 'zeereservaat', deel: .3 }, beide: { n: 'allebei', deel: .3, max: .1 } };
export function zee(regel = 'vrij', jaren = 40) {
  const { deel: d, max = 9 } = REGEL[regel], dt = .05, uitD = 1 - d, groei = (b, k) => k ? .5 * b * (1 - b / k) : 0, L = []; let a = .8 * d, b = .8 * uitD, v = 0;
  for (let i = 0; i <= jaren / dt; i++) { const vang = Math.min(.6 * b, max); if (i % 20 === 0) L.push({ j: i / 20, in: a, uit: b, v: i ? v : vang }); if (i % 20 === 0) v = 0; const stroom = d ? .25 * (a / d - b / uitD) : 0; v += vang * dt; a = Math.max(0, a + (groei(a, d) - stroom * d) * dt); b = Math.max(0, b + (groei(b, uitD) + stroom * d - vang) * dt); }
  return L;
}

/* ---------- overgang van heide naar bos: schaduw van 0 (open) tot 1 (dicht bos) ----------
   breed = welk deel van het gebied de overgang is. Een soort heeft genoeg plek bij minstens 5% van het gebied. */
export const SOORT = [['struikhei', 0, .2], ['zandhagedis', 0, .3], ['heideblauwtje', 0, .25], ['boompieper', .2, .6], ['braam', .25, .7], ['citroenvlinder', .3, .65], ['koekoeksbloem', .4, .8], ['salomonszegel', .6, 1], ['boomklever', .75, 1], ['bosuil', .8, 1]];
export const schaduw = (x, breed) => { const u = klem((x - .5) / Math.max(.02, breed) + .5, 0, 1); return u; };
export function soortenBij(breed) { return SOORT.map(([n, van, tot]) => { let k = 0; for (let i = 0; i < 1000; i++) { const s = schaduw((i + .5) / 1000, breed); if (s >= van && s <= tot) k++; } return { n, deel: k / 1000, ok: k >= 50 }; }); }
