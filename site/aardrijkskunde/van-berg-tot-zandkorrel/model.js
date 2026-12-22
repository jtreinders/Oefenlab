// Rekenmodellen van Van berg tot zandkorrel. Alles is een vereenvoudiging; zie 'Voor de docent' in index.html.
const klem = (x, a, b) => Math.min(b, Math.max(a, x));

/* ---------- 1. De reis van een steen: een verzonnen rivier van 800 km ---------- */
export const LENGTE = 800;
const PROFIEL = [[0, 3000], [2, 2500], [20, 1400], [60, 800], [150, 400], [300, 150], [450, 60], [650, 12], [780, 1], [800, 0]];
export function hoogte(km) {
  km = klem(km, 0, LENGTE);
  for (let i = 1; i < PROFIEL.length; i++) {
    const [a, ha] = PROFIEL[i - 1], [b, hb] = PROFIEL[i];
    if (km <= b) return ha + (hb - ha) * (km - a) / (b - a);
  }
  return 0;
}

/* ---------- 2. Verwering: indexen van 0 tot 100, geen gemeten waarden ---------- */
export const GESTEENTE = { graniet: { naam: 'graniet', chem: .35 }, zandsteen: { naam: 'zandsteen', chem: .3 }, kalksteen: { naam: 'kalksteen', chem: 1 } };
export function verwering({ temp, neerslag, gesteente, planten }) {
  const nat = klem(neerslag / 800, 0, 1);
  const vorst = 100 * Math.exp(-(((temp - 0) / 7) ** 2)) * nat;
  const zon = 85 * klem((temp + 5) / 30, 0, 1) * (1 - klem(neerslag / 700, 0, 1));
  const wortels = planten ? 75 * klem(temp / 15, 0, 1) * klem(neerslag / 600, 0, 1) : 0;
  const warmte = gesteente === 'kalksteen' ? klem((temp + 8) / 14, 0, 1) : klem((temp + 3) / 28, 0, 1);
  const chemisch = 100 * GESTEENTE[gesteente].chem * klem(neerslag / 1500, 0, 1) * warmte * (gesteente === 'kalksteen' ? 1 : 2.2);
  const uit = { vorst, zon, wortels, chemisch: Math.min(100, chemisch) };
  for (const k in uit) uit[k] = Math.round(uit[k]);
  const [sterkste, waarde] = Object.entries(uit).sort((a, b) => b[1] - a[1])[0];
  return { ...uit, sterkste: waarde < 10 ? null : sterkste, grot: gesteente === 'kalksteen' && uit.chemisch >= 25 };
}

/* ---------- 3. Vervoer in water: vereenvoudigd naar het diagram van Hjulström ---------- */
// [korrel in mm, snelheid in cm/s]
export const LOSMAKEN = [[.001, 400], [.004, 160], [.01, 95], [.03, 45], [.06, 30], [.2, 20], [.5, 22], [1, 30], [2, 45], [10, 110], [64, 250], [256, 450], [1000, 900]];
export const NEERLEGGEN = [[.001, .1], [.03, .1], [.06, .4], [.1, .8], [.2, 2], [.5, 5], [1, 8], [2, 15], [10, 60], [64, 170], [256, 320], [1000, 650]];
export function lijn(tabel, d) {
  const x = Math.log10(klem(d, tabel[0][0], tabel.at(-1)[0]));
  for (let i = 1; i < tabel.length; i++) {
    const a = Math.log10(tabel[i - 1][0]), b = Math.log10(tabel[i][0]);
    if (x <= b + 1e-12) {
      const va = Math.log10(tabel[i - 1][1]), vb = Math.log10(tabel[i][1]);
      return 10 ** (va + (vb - va) * (x - a) / (b - a));
    }
  }
  return tabel.at(-1)[1];
}
export function inWater(korrel, snelheid) {
  if (snelheid >= lijn(LOSMAKEN, korrel)) return 'los';
  return snelheid > lijn(NEERLEGGEN, korrel) ? 'mee' : 'neer';
}

/* ---------- 4. Jong en oud gebergte ---------- */
export function gebergte(mln) {
  const top = 8000, op = 50;
  if (mln <= op) return Math.round(500 + (top - 500) * Math.sin(Math.PI / 2 * mln / op));
  return Math.round(700 + (top - 700) * Math.exp(-(mln - op) / 110));
}

/* ---------- 5. Van korrel tot steen: poriën volgens de wet van Athy ---------- */
export const KORREL = {
  grind: { naam: 'grind', steen: 'conglomeraat', p0: .40, c: .27 },
  zand: { naam: 'zand', steen: 'zandsteen', p0: .49, c: .27 },
  klei: { naam: 'klei', steen: 'schalie', p0: .63, c: .51 },
  schelpen: { naam: 'schelpen', steen: 'kalksteen', p0: .70, c: .71 }
};
export const STEENDIEPTE = 2000;
export function begraven(soort, diepte) {
  const k = KORREL[soort], porie = k.p0 * Math.exp(-k.c * diepte / 1000);
  return { porie: Math.round(100 * porie), fase: diepte < 300 ? 'los' : diepte < STEENDIEPTE ? 'samengedrukt' : 'steen' };
}
