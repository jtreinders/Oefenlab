/* Rekenkern zetelverdeling Tweede Kamer (Kieswet, sinds 2017 zonder lijstencombinaties).
 * - Kiesdeler = aantal geldige stemmen ÷ aantal zetels.
 * - Een partij die de kiesdeler niet haalt, krijgt geen zetel (ook geen restzetel).
 * - Volle zetels = stemmen ÷ kiesdeler, naar beneden afgerond.
 * - Restzetels één voor één naar het grootste gemiddelde: stemmen ÷ (zetels tot nu toe + 1).
 * - Bij een stemmenmeerderheid zonder zetelmeerderheid: correctie volgens Kieswet P 9 (Tweede Kamer).
 * Alles rekent met hele getallen (kruiselings vermenigvuldigen), dus zonder afrondfouten.
 * Wordt ook gebruikt door het spel Verkiezingen en coalitie. Geen DOM, geen opslag.
 */

export const TWEEDE_KAMER = 150;
export const MEERDERHEID = 76;

export const kiesdeler = (totaal, zetels = TWEEDE_KAMER) => totaal / zetels;

/** Haalt de partij de kiesdeler? (stemmen ≥ totaal ÷ zetels) */
export const haaltKiesdeler = (stemmen, totaal, zetels = TWEEDE_KAMER) => stemmen * zetels >= totaal;

/** Aantal volle zetels: stemmen ÷ kiesdeler, naar beneden afgerond. */
export const volleZetels = (stemmen, totaal, zetels = TWEEDE_KAMER) => Math.floor((stemmen * zetels) / totaal);

/** Gemiddelde voor de volgende restzetel. */
export const gemiddelde = (stemmen, zetelsNu) => stemmen / (zetelsNu + 1);

/** Is gemiddelde a groter dan b? (exact, zonder delen) */
const groter = (va, sa, vb, sb) => va * (sb + 1) > vb * (sa + 1);
const gelijk = (va, sa, vb, sb) => va * (sb + 1) === vb * (sa + 1);

/**
 * Verdeel de zetels.
 * @param {number[]} stemmen geldige stemmen per partij
 * @param {number} zetels aantal zetels (standaard 150)
 * @returns {{totaal:number,kiesdeler:number,gehaald:boolean[],volle:number[],rest:number[],zetels:number[],
 *            correctie:{naar:number,van:number,donoren:number[]}|null,restzetels:number,stappen:{partij:number,gemiddelden:(number|null)[],gelijkspel:boolean}[]}}
 */
export function verdeel(stemmen, zetels = TWEEDE_KAMER) {
  const totaal = stemmen.reduce((a, b) => a + b, 0);
  if (!(totaal > 0)) throw new Error('Geen geldige stemmen');
  if (stemmen.some(v => !Number.isInteger(v) || v < 0)) throw new Error('Stemmen moeten hele getallen ≥ 0 zijn');
  const gehaald = stemmen.map(v => haaltKiesdeler(v, totaal, zetels));
  const volle = stemmen.map(v => volleZetels(v, totaal, zetels));
  const nu = volle.slice();
  const rest = stemmen.map(() => 0);
  const restzetels = zetels - volle.reduce((a, b) => a + b, 0);
  const stappen = [];
  for (let r = 0; r < restzetels; r++) {
    let best = -1;
    for (let i = 0; i < stemmen.length; i++) {
      if (!gehaald[i]) continue;
      if (best < 0 || groter(stemmen[i], nu[i], stemmen[best], nu[best])) best = i;
    }
    if (best < 0) break;                       // kan alleen als niemand de kiesdeler haalt
    const gelijkspel = stemmen.some((v, i) => i !== best && gehaald[i] && gelijk(v, nu[i], stemmen[best], nu[best]));
    stappen.push({ partij: best, gemiddelden: stemmen.map((v, i) => (gehaald[i] ? gemiddelde(v, nu[i]) : null)), gelijkspel });
    nu[best]++; rest[best]++;
  }
  // P 9 geldt voor de Tweede Kamer, niet voor de Eerste Kamer (hoofdstuk U).
  // Bewaar de ruwe D'Hondt-stappen; de correctie gebeurt pas daarna.
  let correctie = null;
  const meerderheid = stemmen.findIndex(v => v * 2 > totaal);
  if (zetels === TWEEDE_KAMER && meerderheid >= 0 &&
      nu[meerderheid] * 2 <= zetels && stappen.length) {
    const laatste = stappen.at(-1).partij;
    // Kleinste toegewezen gemiddelde = stemmen / definitief aantal zetels.
    // Bij gelijke kleinste gemiddelden beslist in het echt het lot.
    const donoren = stemmen.map((_, i) => i).filter(i =>
      i !== meerderheid && rest[i] > 0 &&
      stemmen[i] * nu[laatste] === stemmen[laatste] * nu[i]);
    if (donoren.length) {
      const van = donoren[0]; // vaste keuze voor reproduceerbare oefeningen
      nu[van]--; rest[van]--;
      nu[meerderheid]++; rest[meerderheid]++;
      correctie = { naar: meerderheid, van, donoren };
    }
  }
  return { totaal, kiesdeler: kiesdeler(totaal, zetels), gehaald, volle, rest, zetels: nu, restzetels, stappen, correctie };
}

/** Voorkeursdrempel Tweede Kamer: 25% van de kiesdeler. Gekozen bij méér dan de drempel. */
export const voorkeursdrempel = kd => kd / 4;
export const gekozenMetVoorkeur = (stemmenKandidaat, kd) => stemmenKandidaat * 4 >= kd;

export const heeftMeerderheid = (zetels, totaal = TWEEDE_KAMER) => zetels > totaal / 2;

/**
 * Posities van stoelen in een halfrond, gesorteerd van links naar rechts.
 * @returns {{x:number,y:number}[]} in een vak van 0..b × 0..h (h = b/2 + marge)
 */
export function halfrond(n = TWEEDE_KAMER, b = 400) {
  const rijen = Math.max(1, Math.round(Math.sqrt(n / 2.4)));
  const R = b / 2 - 8, r0 = R * 0.38;
  const stralen = Array.from({ length: rijen }, (_, i) => r0 + (R - r0) * (rijen === 1 ? 1 : i / (rijen - 1)));
  const som = stralen.reduce((a, b) => a + b, 0);
  let aantallen = stralen.map(s => Math.floor((n * s) / som));
  let over = n - aantallen.reduce((a, b) => a + b, 0);
  for (let i = rijen - 1; over > 0; i = (i - 1 + rijen) % rijen, over--) aantallen[i]++;
  const stoelen = [];
  stralen.forEach((s, ri) => {
    const k = aantallen[ri];
    for (let j = 0; j < k; j++) {
      const hoek = Math.PI - (k === 1 ? Math.PI / 2 : (Math.PI * j) / (k - 1));
      stoelen.push({ x: b / 2 + s * Math.cos(hoek), y: b / 2 - s * Math.sin(hoek) + 4, hoek });
    }
  });
  stoelen.sort((a, c) => c.hoek - a.hoek || Math.hypot(a.x - b / 2, a.y) - Math.hypot(c.x - b / 2, c.y));
  return stoelen.map(({ x, y }) => ({ x, y }));
}

/** Afmeting van één stoel bij n stoelen in een vak van breedte b. */
export const stoelStraal = (n = TWEEDE_KAMER, b = 400) => Math.max(3, Math.min(14, (b / 2) * 0.62 / Math.sqrt(n / 2.4) / 2.25));
