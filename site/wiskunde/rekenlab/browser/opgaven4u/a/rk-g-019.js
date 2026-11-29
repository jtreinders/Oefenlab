// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';

const code = {'+': 'optellen', '−': 'aftrekken', '×': 'vermenigvuldigen', ':': 'delen'};
const maatregelen = { '+': (a,b) => a+b, '−': (a,b) => a-b, '×': (a,b) => a*b, ':': (a,b) => a/b };

function maakUitdrukking(waarden, links, rechts, begin, haak) {
  const [a,b,c] = waarden;
  return begin === 1
    ? { woorden: haak ? `(${a} ${links} ${b}) ${rechts} ${c}` : `${a} ${links} ${b} ${rechts} ${c}`,
      tussen: maatregelen[links](a,b), resultaat: maatregelen[rechts](maatregelen[links](a,b),c),
      opties: [`${a} ${links} ${b}`, `${b} ${rechts} ${c}`] }
    : { woorden: haak ? `${a} ${links} (${b} ${rechts} ${c})` : `${a} ${links} ${b} ${rechts} ${c}`,
      tussen: maatregelen[rechts](b,c), resultaat: maatregelen[links](a,maatregelen[rechts](b,c)),
      opties: [`${a} ${links} ${b}`, `${b} ${rechts} ${c}`] };
}

export const bewerkingsvolgorde = kandidaat('rk.g.019', ['eerste-stap', 'haakjes-vergelijken'], (tier, variant, trek) => {
  const b = trek(3, 4+tier), c = trek(2, 4+tier);
  const a = tier === 5 ? b*c+trek(3,18) : tier === 4 ? b*c*(tier+1) : tier === 3 ? (b+c)*3 : trek(11, 16+tier*5);
  const ontwerpen = [
    ['+', '×', 2, false], ['×', '+', 2, true], ['−', '+', 1, false], [':', '×', 1, false], ['−', '×', 2, true],
  ];
  const vergelijken = variant === 'haakjes-vergelijken';
  let [links, rechts, begin, haak] = ontwerpen[tier-1];
  if (vergelijken && tier <= 2) [links, rechts, begin, haak] = ['+', '×', 2, false];
  const staart = tier === 5 ? trek(2,12) : 0;
  function voegToe(model) {
    if (staart === 0) return model;
    return {...model,woorden:`${model.woorden} + ${staart}`,resultaat:model.resultaat+staart};
  }
  const uitdrukking = voegToe(maakUitdrukking([a,b,c], links, rechts, begin, haak));
  if (!vergelijken) return kiesEerste(uitdrukking, begin === 1 ? links : rechts);
  const eersteA = trek(1, 2);
  const eersteB = 3 - eersteA;
  const vormA = voegToe(maakUitdrukking([a,b,c], links, rechts, eersteA, true));
  const vormB = voegToe(maakUitdrukking([a,b,c], links, rechts, eersteB, true));
  const hoogste = vormA.resultaat > vormB.resultaat ? 'A' : 'B';
  return {
    prompt: 'Bereken A en B. Kies daarna welke uitdrukking de grootste uitkomst heeft.',
    visual: {soort:'uitdrukkingen', links: vormA.woorden, rechts: vormB.woorden},
    velden: [
      getal('a', 'Uitkomst A', 'Werk eerst de haakjes in A uit.'),
      getal('b', 'Uitkomst B', 'Bereken in B eerst het andere groepje tussen haakjes.'),
      keuze('hoogste', 'Grootste uitkomst', 'Vergelijk de twee uitkomsten.', ['A','B']),
    ],
    oplossingen: {a: vormA.resultaat, b: vormB.resultaat, hoogste},
    signalen: ['haakjes-vergelijken'],
    hints: ['Bereken de haakjes in elke uitdrukking eerst.', 'De haakjes maken een andere groep. Bereken dan met het overgebleven teken.',
      `A begint met ${vormA.opties[eersteA - 1]} en B begint met ${vormB.opties[eersteB - 1]}.`],
    uitleg: `A geeft ${vormA.resultaat}. B geeft ${vormB.resultaat}. ${hoogste} is groter.`,
  };

  function kiesEerste(vorm, teken) {
    const eerste = vorm.opties[begin-1];
    return {
      prompt: 'Kies de bewerking die eerst aan de beurt is. Bereken die stap en daarna de uitkomst.',
      visual: {soort:'uitdrukkingen', links: vorm.woorden},
      velden: [
        keuze('eerste', 'Eerste bewerking', 'Kijk eerst naar haakjes. Vermenigvuldigen en delen hebben voorrang op optellen en aftrekken.', vorm.opties),
        getal('tussen', 'Uitkomst van de eerste bewerking', 'Reken alleen de gevraagde eerste stap uit.'),
        getal('totaal', 'Uitkomst van de hele uitdrukking', 'Gebruik de eerste uitkomst bij de andere bewerking.'),
      ],
      oplossingen: {eerste, tussen: vorm.tussen, totaal: vorm.resultaat},
      signalen: ['eerste-bewerking'],
      hints: ['Zoek eventuele haakjes. Kijk dan naar de soorten bewerkingen.',
        'Bij bewerkingen met dezelfde voorrang begin je links.', `Begin met ${eerste}. Dat geeft ${vorm.tussen}.`],
      uitleg: `Begin met ${code[teken]}: ${eerste} = ${vorm.tussen}. Daarna is de uitkomst ${vorm.resultaat}.`,
    };
  }
});
