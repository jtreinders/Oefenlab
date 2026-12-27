/* Een fiets in onderdelen, voor de animaties onder de hulpknoppen van Massa en massapercentage en van Zouten (issue #2276).
   FIETSDELEN: eigen soorten voor uitlegbeeld.js. fietsenAnimatie(naam): overmaat, met 5 frames en 6 wielen. De twee assen van het frame liggen op x = −17 en x = 17: zet daar de wielen neer. */
import './uitlegbeeld.js';
const { maak, zet, INKT } = globalThis.UitlegBeeld, rij = (n, f) => Object.fromEntries(Array.from({ length: n }, (_, i) => f(i)));
const T = (x, y, t, m = 17) => ['tekst', x, y, { t, m }];
export const FIETSDELEN = {
  wiel: () => `<circle r="13" fill="#fff" stroke="${INKT}" stroke-width="3.5"/><circle r="2.5" fill="${INKT}"/>`,
  frame: () => `<path d="M-17 0L-7 -22H11L0 0ZM17 0L9 -29M0 0L-10 -29" fill="none" stroke="#f4b03c" stroke-width="5" stroke-linejoin="round"/><path d="M4 -30H15M-16 -30H-4" stroke="${INKT}" stroke-width="4.5" stroke-linecap="round"/>`
};

/* Overmaat: 5 frames en 6 wielen. */
const PLEK = [70, 180, 290], fiets = i => ({ ['f' + i]: ['frame', PLEK[i], 82, {}], ['w' + 2 * i]: ['wiel', PLEK[i] - 17, 82, {}], ['w' + (2 * i + 1)]: ['wiel', PLEK[i] + 17, 82, {}] });
const af = { ...fiets(0), ...fiets(1), ...fiets(2), f3: ['frame', 140, 164, {}], f4: ['frame', 220, 164, {}] };
export const fietsenAnimatie = naam => zet(naam, maak({ naam: 'Vijf frames en zes wielen. Er komen drie fietsen, de wielen zijn op en er blijven twee frames over.', hoog: 206, soorten: FIETSDELEN, scenes: [
  { tekst: 'Je hebt 5 frames en 6 wielen. In elke fiets gaan 1 frame en 2 wielen. Wat is het eerst op?', items: { ...rij(5, i => ['f' + i, ['frame', 52 + 64 * i, 74, {}]]), ...rij(6, i => ['w' + i, ['wiel', 55 + 50 * i, 126, {}]]), u: T(180, 198, '5 frames en 6 wielen') } },
  { tekst: 'De wielen! Je maakt er 3 fietsen mee en dan zijn ze op. Toch had je méér wielen dan frames.', items: { ...af, t: T(180, 28, '3 fietsen') } },
  { tekst: 'Over zijn 5 − 3 = 2 frames. Dat is de overmaat. Kijk dus niet wat je het minst hebt, maar wat het eerst opraakt.', items: { ...af, t: T(180, 28, '3 fietsen'), u: T(180, 198, 'over: 2 frames') } }
] }));
