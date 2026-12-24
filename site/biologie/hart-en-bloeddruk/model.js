/* =====================================================================
   Hart en bloeddruk – rekenmodellen (geen DOM). Onderwijsmodellen: de
   verhoudingen kloppen, de getallen zijn geen medische waarden.
   Getest met: node --test bronnen/tests/hart-en-bloeddruk.test.mjs
   ===================================================================== */
const klem = (x, a, b) => Math.max(a, Math.min(b, x));

/** Vloeiende lijn door punten [x, y], zonder door te schieten (monotone kubische interpolatie). */
export function kromme(P) {
  const n = P.length, d = [], m = [];
  for (let i = 0; i < n - 1; i++) d.push((P[i + 1][1] - P[i][1]) / (P[i + 1][0] - P[i][0]));
  for (let i = 0; i < n; i++) m.push(i === 0 ? d[0] : i === n - 1 ? d[n - 2] : d[i - 1] * d[i] <= 0 ? 0 : 2 * d[i - 1] * d[i] / (d[i - 1] + d[i]));
  return x => {
    if (x <= P[0][0]) return P[0][1]; if (x >= P[n - 1][0]) return P[n - 1][1];
    let i = 0; while (x > P[i + 1][0]) i++; const h = P[i + 1][0] - P[i][0], u = (x - P[i][0]) / h, v = 1 - u;
    return P[i][1] * (1 + 2 * u) * v * v + m[i] * h * u * v * v + P[i + 1][1] * u * u * (3 - 2 * u) - m[i + 1] * h * u * u * v;
  };
}

/* ---------- één hartslag van 0,8 s ----------
   Tijdstippen: hartkleppen dicht SK, slagaderkleppen open OA, slagaderkleppen dicht SA, hartkleppen open OK */
export const DUUR = .8, SK = .235, OA = .285, SA = .53, OK = .575;
const KAMER = [[0, .8], [.13, 1.3], [.2, 1], [SK, 1.6], [OA, 11.2], [.33, 14.8], [.42, 16.4], [.49, 15.6], [SA, 14.2], [.555, 6], [OK, 1.6], [.63, .6], [.72, .7], [DUUR, .8]];
const AORTA = [[0, 12.3], [.15, 11.5], [OA, 11.1], [.33, 14.7], [.42, 16.3], [.49, 15.6], [SA, 14.3], [.55, 14.8], [.62, 14], [.72, 13], [DUUR, 12.3]];
const BOEZEM = [[0, .9], [.13, 1.5], [.2, 1], [.27, 1.4], [.33, .7], [.5, 1.4], [OK, 1.8], [.64, .8], [DUUR, .9]];
const VOLUME = [[0, 108], [.08, 110], [.2, 130], [OA, 130], [.35, 100], [.45, 60], [SA, 50], [OK, 50], [.66, 90], [DUUR, 108]];
const doe = (P, f) => kromme(P.map(([x, y]) => [x, f(y, x)]));
const uitpers = x => x > OA - .01 && x < SA + .03;
const DRUK = {
  links: { geen: [KAMER, AORTA, BOEZEM].map(kromme),
    stenose: [doe(KAMER, (y, x) => uitpers(x) && x > OA ? y * 1.45 : y), doe(AORTA, (y, x) => x > OA && x < .6 ? 11.1 + (y - 11.1) * .55 : 11.1 + (y - 11.1) * .5), kromme(BOEZEM)],
    lek: [doe(KAMER, (y, x) => uitpers(x) ? (x <= OA ? 7 : y * 1.15) : y + 1), kromme([[0, 8.6], [.15, 7.6], [OA, 7], [.33, 16], [.42, 18.8], [.49, 17.6], [SA, 15.5], [.62, 11.8], [.72, 9.8], [DUUR, 8.6]]), kromme(BOEZEM)],
    mitralis: [doe(KAMER, (y, x) => uitpers(x) && x > OA ? y * .9 : y), doe(AORTA, (y, x) => x > OA && x < .6 ? y * .9 : y - .6), kromme([[0, 1.6], [.13, 2.2], [.2, 1.6], [.27, 2.4], [.42, 5.2], [SA, 6], [OK, 3.6], [.64, 1.6], [DUUR, 1.6]])] },
  rechts: { geen: [doe(KAMER, (y, x) => x === OA ? 1.5 : y >= 6 ? y * .235 : y * .5), doe(AORTA, y => 1.4 + (y - 11.1) * .46), doe(BOEZEM, y => y * .5)] }
};
/** Druk in kPa op tijdstip t (s) in de hartslag: {kamer, slagader, boezem}. */
export function druk(t, helft = 'links', storing = 'geen') {
  const [k, s, b] = DRUK[helft][storing] || DRUK[helft].geen; return { kamer: k(t), slagader: s(t), boezem: b(t) };
}
export const volume = kromme(VOLUME);        // inhoud van de linkerkamer in mL
const heuvel = (t, a, b) => t <= a || t >= b ? 0 : Math.sin((t - a) / (b - a) * Math.PI);
/** Stand van het hart: kleppen 0 (dicht) tot 1 (open), samentrekken 0 tot 1. Een klepgebrek zit alleen links. */
export function stand(t, storing = 'geen') {
  const hk = t < SK ? klem((SK - t) / .02, 0, 1) : t > OK ? klem((t - OK) / .04, 0, 1) : 0, sk = t > OA && t < SA ? klem(Math.min(t - OA, SA - t) / .03, 0, 1) : 0;
  return { hart: { links: storing === 'mitralis' ? Math.max(hk, .3) : hk, rechts: hk }, slagader: { links: storing === 'lek' ? Math.max(sk, .3) : storing === 'stenose' ? sk * .35 : sk, rechts: sk }, boezem: heuvel(t, .08, .22), kamer: heuvel(t, SK, .62) };
}
export const fase = t => t < .08 || t >= OK ? 'diastole' : t < SK ? 'boezems' : t < OA ? 'aanspannen' : t < SA ? 'uitpersen' : 'ontspannen';

/* ---------- ritmes: tijdstippen van de boezems (P) en de kamers (R) ---------- */
export const RITMES = {
  normaal: { naam: 'normaal', duur: .8, P: [.07], R: [.22] },
  snel: { naam: 'inspanning', duur: .4, P: [.05], R: [.15], kort: .62 },
  sinus: { naam: 'sinusknoop valt uit', duur: 1.4, P: [], R: [.3] },
  blok: { naam: 'AV-knoop geblokkeerd', duur: 8, P: Array.from({ length: 10 }, (_, i) => .07 + i * .8), R: [.4, 2, 3.6, 5.2, 6.8] },
  boezemfib: { naam: 'boezemfibrilleren', duur: 4.8, P: [], R: [.2, .82, 1.77, 2.47, 3.57, 4.12], ruis: .05 },
  kamerfib: { naam: 'kamerfibrilleren', duur: 7.3, P: [], R: [], ruis: .3 }
};
const top = (t, m, s) => Math.exp(-((t - m) ** 2) / (2 * s * s));
/** Spanning in mV op tijdstip t (s) bij een ritme. */
export function ecg(t, id = 'normaal') {
  const r = RITMES[id], u = ((t % r.duur) + r.duur) % r.duur, k = r.kort || 1; let v = 0;
  for (const w of [-r.duur, 0, r.duur]) {
    for (const p of r.P) v += .13 * top(u, p + w, .022 * k);
    for (const q of r.R) v += -.08 * top(u, q + w - .02, .006) + .85 * top(u, q + w, .009) - .13 * top(u, q + w + .022, .007) + .24 * top(u, q + w + .21 * k, .035 * k);
  }
  if (id === 'boezemfib') v += r.ruis * (Math.sin(t * 41) + .6 * Math.sin(t * 57 + 1) + .4 * Math.sin(t * 33 + 2)) * .5;
  if (id === 'kamerfib') v += r.ruis * (Math.sin(t * 27) * Math.sin(t * 3.1 + 1) + .7 * Math.sin(t * 34 + 2) * Math.sin(t * 2.3) + .4 * Math.sin(t * 19));
  return v;
}
/** Hoeveel seconden geleden begonnen de boezems (P) en de kamers (R)? 9 = lang geleden of niet. */
export function sinds(t, id) {
  const r = RITMES[id], u = ((t % r.duur) + r.duur) % r.duur, na = L => L.length ? Math.min(...L.map(x => ((u - x) % r.duur + r.duur) % r.duur)) : 9;
  return { P: na(r.P), R: na(r.R) };
}
export const frequentie = id => { const r = RITMES[id]; return r.R.length / r.duur * 60; };

/* ---------- bloeddruk meten ---------- */
export const PERSONEN = { A: { boven: 16, onder: 10 }, B: { boven: 20, onder: 12.6 }, C: { boven: 13.4, onder: 8.2 } };
const GOLF = kromme([[0, 0], [.1, .75], [.18, 1], [.28, .82], [.33, .62], [.37, .68], [.55, .34], [1, 0]]);
export const golf = (t, p) => p.onder + (p.boven - p.onder) * GOLF((t / DUUR) % 1);
export const hoor = (manchet, p) => manchet >= p.boven ? 'dicht' : manchet > p.onder ? 'kloppen' : 'open';
export const mmHg = kPa => kPa / .1333;

/* ---------- langs de vaten (0 = begin aorta, 1 = holle ader) ---------- */
export const VATEN = [['aorta', 0, .22], ['slagaders', .22, .39], ['slagadertjes', .39, .475], ['haarvaten', .475, .535], ['adertjes', .535, .62], ['aders', .62, .785], ['holle ader', .785, 1]];
export const vat = s => VATEN.find(v => s <= v[2])[0];
const hoog = kromme([[0, 16], [.22, 16], [.33, 13.8], [.41, 9.6], [.475, 5], [.535, 2.6], [.62, 1.6], [.785, .8], [1, .3]]), laag = kromme([[0, 10.4], [.22, 10.2], [.33, 9.4], [.41, 7.8], [.475, 4.6], [.535, 2.5], [.62, 1.6], [.785, .8], [1, .3]]);
const opp = kromme([[0, 0], [.33, .01], [.39, .16], [.44, .65], [.505, 1], [.56, .75], [.62, .34], [.7, .06], [.785, .02], [1, .01]]), snel = kromme([[0, 100], [.22, 96], [.33, 80], [.39, 55], [.435, 14], [.475, 2], [.535, 2], [.62, 14], [.785, 44], [1, 50]]);
export const langs = s => ({ hoog: hoog(s), laag: Math.min(hoog(s), laag(s)), oppervlak: 4500 * opp(s) + 4, snelheid: snel(s) });

/* ---------- inspanning ---------- */
export const ORGANEN = [['spieren', 20, 76], ['buikorganen', 25, 4], ['nieren', 20, 3], ['hersenen', 15, 3.5], ['huid', 5, 6], ['hartspier', 5, 5], ['overig', 10, 2.5]];
/** x: 0 (rust) tot 1 (maximaal). Frequentie per minuut, slagvolume in mL, hartminuutvolume in L/min, deel per orgaan in %. */
export function inspanning(x, getraind = false) {
  const f = getraind ? 50 + 140 * x : 70 + 125 * x, slag = getraind ? 100 + 55 * Math.min(1, x * 2) : 70 + 42 * Math.min(1, x * 2), hmv = f * slag / 1000;
  return { f, slag, hmv, deel: ORGANEN.map(([n, a, b]) => { const p = a + (b - a) * Math.pow(x, .7); return { n, p, L: hmv * p / 100 }; }) };
}

/* ---------- zwaartekracht ---------- */
export const RHO = 1050;                      // dichtheid van bloed in kg/m³
/** Druk in kPa in het hoofd: h meter boven het hart, g = aantal keer de gewone zwaartekracht. */
export const hoofd = (hart, h, g = 1) => hart - RHO * 9.81 * g * h / 1000;
export const HOUDING = { staan: { n: 'mens, staand', hart: 12.5, h: .35 }, liggen: { n: 'mens, liggend', hart: 12.5, h: 0 }, giraf: { n: 'giraffe, staand', hart: 27, h: 1.5 }, drinkt: { n: 'giraffe, drinkt', hart: 20, h: -1 } };

/* ---------- voor en na de geboorte: zuurstofverzadiging per plek (0 tot 1) ---------- */
export const GEBOORTE = {
  voor: { placenta: .8, lichaam: .4, holleader: .62, rechts: .62, long: .55, links: .6, aorta: .57 },
  na: { placenta: 0, lichaam: .72, holleader: .72, rechts: .72, long: .98, links: .98, aorta: .97 }
};
