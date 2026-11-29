// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { rational, text } from '../../rational.js';
import { show } from '../../meten4e/gemeenschappelijk.js';

const noemers = [[2, 3, 4], [3, 4, 5], [4, 5, 8], [5, 8, 10, 12], [6, 8, 12, 15]];

export const breukVanHoeveelheid = kandidaat('rk.v.006', ['losse-voorwerpen', 'doorlopende-maat'], (tier, variant, trek) => {
  const discreet = variant === 'losse-voorwerpen';
  const opties = noemers[tier - 1];
  const noemer = opties[trek(0, opties.length - 1)];
  const teller = tier === 1 || (tier === 2 && trek(0, 1) === 0) ? 1 : trek(2, noemer - 1);
  const delenSchaal = discreet ? 1 : [1, 2, 4, 5, 10][tier - 1];
  const perDeel = trek(discreet ? 2 : 3, tier * 3 + 4);
  const deel = rational(perDeel, delenSchaal);
  const geheel = rational(perDeel * noemer, delenSchaal);
  const uitkomst = rational(perDeel * teller, delenSchaal);
  const eenheid = discreet ? 'kaartjes' : tier > 2 ? 'm' : 'L';
  const foutAlleenDeel = teller !== 1;
  const keuzes = discreet ? ['kaartjes', 'dozen', 'stukjes van een kaartje'] : ['cm', 'L', 'm'].filter(x => x !== eenheid);
  return {
    prompt: discreet ? `Een doos bevat ${show(geheel)} kaartjes. Hoeveel kaartjes is ${teller}/${noemer} van de doos?`
      : `Je hebt ${show(geheel)} ${eenheid}. Hoeveel ${eenheid} is ${teller}/${noemer} daarvan?`,
    visual: { soort: 'breukstrook', teller, noemer, geheel: show(geheel), eenheid, discreet },
    velden: [
      getal('eendeel', `Hoeveel ${eenheid} in één even groot deel?`, 'Deel de hele hoeveelheid door de noemer.'),
      {
        ...getal('deel', 'De gevraagde hoeveelheid', 'Vermenigvuldig de hoeveelheid per deel met de teller.'),
        ...(foutAlleenDeel ? { fouten: { [show(deel)]: 'Dit is één deel. Neem zoveel delen als de teller aangeeft.' } } : {}),
      },
      keuze('eenheid', 'Eenheid', 'Gebruik de gevraagde eenheid.', Array.from(new Set([eenheid, ...keuzes])).sort()),
    ],
    signalen: [variant, teller === 1 ? 'eenheidsbreuk' : 'meer-delen'],
    oplossingen: { eendeel: text(deel), deel: text(uitkomst), eenheid },
    hints: [
      'De noemer geeft het aantal even grote delen in het geheel.',
      `Deel ${show(geheel)} door ${noemer}. Neem daarna ${teller} van die delen.`,
      `Elk deel bevat ${show(deel)} ${eenheid}. Bereken ${teller} × ${show(deel)}.`,
    ],
    uitleg: `Verdeel ${show(geheel)} ${eenheid} over ${noemer} gelijke delen. Neem ${teller} delen. Dat geeft ${show(uitkomst)} ${eenheid}.`,
  };
});
