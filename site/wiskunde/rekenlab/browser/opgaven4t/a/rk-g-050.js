// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

const stappen = [[10, 10], [10, 10], [100, 10], [100, 100], [1000, 100]];
const afrond = (n, stap) => Math.floor((n + Math.floor(stap / 2)) / stap) * stap;
const nl = waarde => String(waarde).replace(/\B(?=(\d{3})+(?!\d))/g, '\u202f');

export const schatten = kandidaat('rk.g.050', ['benaderen', 'grootte-controleren'], (tier, variant, trek) => {
  const [stapA, stapB] = stappen[tier - 1];
  const benaderen = variant === 'benaderen';
  const optellen = tier <= 2;
  const echt = (veelvoud, stap) => veelvoud * stap + trek(1, Math.floor((stap - 1) / 2)) * (trek(0, 1) ? 1 : -1);
  const a = echt(tier === 2 ? trek(12, 35) : trek(2, 8), stapA);
  const b = echt(tier === 2 ? trek(11, 24) : trek(3, 9), stapB);
  const afgerondA = afrond(a, stapA);
  const afgerondB = afrond(b, stapB);
  const op = optellen ? '+' : '×';
  const bereken = optellen ? (x,y) => x+y : (x,y) => x*y;
  const schatting = bereken(afgerondA, afgerondB);
  const buurt = `Rond ${nl(schatting)}`;
  const opties = shuffle([buurt, `Rond ${nl(schatting * 10)}`, `Rond ${nl(schatting / 10)}`], trek);
  const passendeBenadering = `${nl(afgerondA)} ${op} ${nl(afgerondB)}`;
  const benaderingen = shuffle([passendeBenadering,
    `${nl(afgerondA * 10)} ${op} ${nl(afgerondB)}`, `${nl(afgerondA)} ${op} ${nl(afgerondB * 10)}`], trek);
  const andereSchatting = !benaderen && tier >= 3 ? schatting * (trek(0, 1) === 0 ? 2 : 20) : null;
  return {
    prompt: benaderen
      ? `Schat ${nl(a)} ${op} ${nl(b)}. Rond het eerste getal af op een veelvoud van ${nl(stapA)} en het tweede op een veelvoud van ${nl(stapB)}. Reken met die benaderingen.`
      : `Welke orde van grootte past bij ${nl(a)} ${op} ${nl(b)}? Schat eerst. Kies daarna welke uitkomst in de juiste buurt ligt.`,
    visual: { soort: 'uitdrukkingen', links: `${nl(a)} ${op} ${nl(b)}`, rechts: '≈ □',
      getallen: [a, b], stappen: [stapA, stapB], bewerking: op, andereSchatting },
    velden: benaderen ? [
      getal('eerste', 'Benadering eerste getal', 'Kies het dichtstbijzijnde veelvoud van de eerste stap.'),
      getal('tweede', 'Benadering tweede getal', 'Kies het dichtstbijzijnde veelvoud van de tweede stap.'),
      getal('schatting', 'Schatting', 'Reken met de afgeronde getallen.'),
    ] : [
      keuze('getallen', 'Kies een passende berekening met ronde getallen', 'De ronde getallen moeten dicht bij de oorspronkelijke getallen liggen.', benaderingen),
      keuze('grootte', 'Kies de passende orde van grootte', 'Vervang de getallen door nabije ronde getallen en vergelijk de uitkomsten.', opties),
      ...(tier >= 3 ? [keuze('nulcontrole', `Een leerling schat ${nl(andereSchatting)}. Is dat meer dan tien keer zo groot als een passende schatting?`,
        'Vergelijk de schatting van de leerling met tien keer de passende schatting.', ['Ja', 'Nee'])] : []),
    ],
    signalen: [variant],
    oplossingen: benaderen ? { eerste: afgerondA, tweede: afgerondB, schatting }
      : { getallen: passendeBenadering, grootte: buurt,
        ...(tier >= 3 ? { nulcontrole: andereSchatting > 10 * schatting ? 'Ja' : 'Nee' } : {}) },
    hints: [
      'Reken nog niet exact. Zoek ronde getallen dichtbij.',
      `Rond het eerste getal af bij stappen van ${nl(stapA)}. Rond het tweede af bij stappen van ${nl(stapB)}.`,
      `Schat met ${nl(afgerondA)} ${op} ${nl(afgerondB)}.`,
    ],
    uitleg: `${nl(afgerondA)} ${op} ${nl(afgerondB)} = ${nl(schatting)}. Dat geeft de orde van grootte.`,
  };
});
