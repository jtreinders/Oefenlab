/* De zes faseovergangen met moleculen: het onderste vak bij het schema.
   Zuivere functies van de tijd. Kwalitatief model: 24 dezelfde watermoleculen, sterk vergroot en vertraagd.
   Stollen, condenseren en rijpen zijn dezelfde route als smelten, verdampen en vervluchtigen, maar dan terug. */
export const VAK = {x: 14, y: 474, w: 512, h: 196};
export const N = 24;
export const DUUR = {begin: 1.6, over: 6.4, eind: 2};
const TOTAAL = DUUR.begin + DUUR.over + DUUR.eind, PI2 = 2 * Math.PI;
const klem = (x, a, b) => Math.max(a, Math.min(b, x)), meng = (a, b, t) => a + (b - a) * t, zacht = t => t * t * (3 - 2 * t);
const bodem = VAK.y + VAK.h - 34, mx = VAK.x + VAK.w / 2;

/* ijs: open zeshoekige ringen, met een vaste plek per molecuul */
const S = 21, RIJ = S * Math.sqrt(3);
const ijs = (() => {
  const p = new Map();
  for (let k = -4; k <= 4; k++) for (let r = -3; r <= 3; r++) {
    const cx = k * S * 1.5, cy = (r + (k & 1 ? .5 : 0)) * RIJ;
    for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3, x = cx + Math.cos(a) * S, y = cy + Math.sin(a) * S; p.set(Math.round(x * 10) + ',' + Math.round(y * 10), {x, y, h: a + .25}); }
  }
  const q = [...p.values()].sort((a, b) => Math.hypot(a.x * .7, a.y) - Math.hypot(b.x * .7, b.y) || a.x - b.x || a.y - b.y).slice(0, N), laag = Math.max(...q.map(a => a.y));
  return q.map(a => ({x: mx + a.x, y: bodem + a.y - laag, h: a.h}));
})();
/* vloeistof: twee lagen dicht op elkaar, zonder vast patroon */
const plas = Array.from({length: N}, (_, i) => { const rij = i < 13 ? 0 : 1, k = rij ? i - 13 : i, n = rij ? 11 : 13; return {x: mx + (k - (n - 1) / 2) * 21 + Math.sin(i * 7.3) * 2.5, y: bodem - rij * 20 + Math.sin(i * 4.1) * 2}; });

/* Volgorde: van het ijs laten de buitenste het eerst los; uit de vloeistof gaan de bovenste het eerst weg. */
const midden = {x: mx, y: bodem - 40};
const losIJs = ijs.map((p, i) => [i, Math.hypot(p.x - midden.x, p.y - midden.y)]).sort((a, b) => b[1] - a[1]).map(a => a[0]);
const rangIJs = losIJs.reduce((r, m, k) => (r[m] = k, r), []);
const buitenPlas = plas.map((p, i) => [i, Math.abs(p.x - mx)]).sort((a, b) => b[1] - a[1]).map(a => a[0]);
const plekPlas = rangIJs.map(r => buitenPlas[r]);
const losPlas = plekPlas.map((s, i) => [i, s >= 13 ? 0 : 1, (s * 7) % 13]).sort((a, b) => a[1] - b[1] || a[2] - b[2]).map(a => a[0]);
const rangPlas = losPlas.reduce((r, m, k) => (r[m] = k, r), []);

const kaats = (t, a, b) => { const L = b - a, u = ((t % (2 * L)) + 2 * L) % (2 * L); return a + (u < L ? u : 2 * L - u); };
const plaats = {
  vast: (i, t) => ({x: ijs[i].x + Math.sin(t * 11 + i * 2.1) * 1.3, y: ijs[i].y + Math.cos(t * 10 + i * 1.7) * 1.3, h: ijs[i].h + Math.sin(t * 9 + i) * .08}),
  vloeibaar: (i, t) => { const p = plas[plekPlas[i]]; return {x: p.x + Math.sin(t * 1.3 + i * 2.4) * 6, y: p.y + Math.sin(t * 1.7 + i * 1.9) * 3, h: i * 1.7 + t * .8}; },
  gas: (i, t) => { const a = i * 2.39996, v = 62 + (i * 37 % 40); return {x: kaats(i * 97 + Math.cos(a) * v * t + 4000, VAK.x + 14, VAK.x + VAK.w - 14), y: kaats(i * 53 + Math.sin(a) * v * t + 4000, VAK.y + 34, bodem - 4), h: i + t * 2}; }
};
const ROUTE = {smelten: ['vast', 'vloeibaar', 1], stollen: ['vast', 'vloeibaar', -1], verdampen: ['vloeibaar', 'gas', 1], condenseren: ['vloeibaar', 'gas', -1], vervluchtigen: ['vast', 'gas', 1], rijpen: ['vast', 'gas', -1]};

/** Voortgang van 0 naar 1 op tijd t; aan het eind begint de animatie opnieuw. */
export const voortgang = t => klem(((t % TOTAAL) - DUUR.begin) / DUUR.over, 0, 1);
/** Alle moleculen op tijd t, met fase: 'vast', 'vloeibaar', 'gas' of 'onderweg'. */
export function moleculen(naam, t, u = voortgang(t)) {
  const [van, naar, zin] = ROUTE[naam], v = zin > 0 ? u : 1 - u, rang = van === 'vast' ? rangIJs : rangPlas, B = .16;
  return Array.from({length: N}, (_, i) => {
    const s = klem((v - rang[i] / N * (1 - B)) / B, 0, 1), a = plaats[van](i, t);
    if (s === 0) return {i, ...a, fase: van};
    const b = plaats[naar](i, t); if (s === 1) return {i, ...b, fase: naar};
    const z = zacht(s); return {i, x: meng(a.x, b.x, z), y: meng(a.y, b.y, z), h: meng(a.h, b.h, z), fase: 'onderweg'};
  });
}
/** Het vak als svg. molecuul(x, y, hoek, schaal) tekent één watermolecuul. */
export function overgangVak(o, t, molecuul, stil = false) {
  const m = stil ? moleculen(o.n, 1, .5) : moleculen(o.n, t), erbij = o.w === 'erbij', k = erbij ? '#c2410c' : '#2766ad', {x, y, w, h} = VAK;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="12" fill="#f7fbfd" stroke="#698a9d" stroke-width="1.8"/><path d="M${x + 10} ${bodem + 11}H${x + w - 10}" stroke="#698a9d" stroke-width="3"/>`;
  for (let i = 0; i < 5; i++) { const px = x + 90 + i * 83, a = bodem + (erbij ? 31 : 15), b = bodem + (erbij ? 15 : 31), r = erbij ? 1 : -1; s += `<path d="M${px} ${a}V${b}M${px - 5} ${b + 6 * r}L${px} ${b}L${px + 5} ${b + 6 * r}" fill="none" stroke="${k}" stroke-width="2.6"/>`; }
  for (const p of m) s += `<g data-fase="${p.fase}">${molecuul(p.x, p.y, p.h, .95)}</g>`;
  return s + `<text x="${x + 12}" y="${y + 22}" font-size="15" font-weight="700" fill="#244960">van ${o.van} naar ${o.naar}</text><text x="${x + w - 12}" y="${y + 22}" font-size="14" text-anchor="end" fill="${k}">warmte ${erbij ? 'erbij' : 'eraf'}</text>`;
}
