// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';
import { nl } from './rk-v-019.js';

const kanswoorden = [
  'onmogelijk', 'minder waarschijnlijk dan de andere uitkomst', 'even waarschijnlijk als de andere uitkomst',
  'waarschijnlijker dan de andere uitkomst', 'zeker',
];

function duid(teller, noemer) {
  if (teller === 0) return kanswoorden[0];
  if (teller === noemer) return kanswoorden[4];
  return kanswoorden[Math.sign(2 * teller - noemer) + 2];
}

export const waarschijnlijkheid = kandidaat('rk.b.030', ['duiden', 'noteren'], (tier, variant, trek, herzien) => {
  const noemer = [4, 8, 10, 20, 25][tier - 1];
  const teller = tier === 1 ? trek(0, 1) * noemer : tier === 2 ? trek(1, 3) * 2 : trek(0, noemer);
  const uitkomsten = shuffle(Array.from({length: noemer}, (_, i) => i < teller ? 'Ster' : 'Ring'), trek);
  const taal = variant === 'duiden';
  const verwacht = `${teller}/${noemer}`;
  const decimaal = teller / noemer;
  const kommaTekst = herzien && Number.isInteger(decimaal) ? decimaal + ',0' : nl(decimaal);
  const percentage = teller * (100 / noemer);
  const woord = duid(teller, noemer);
  const procentVeld = getal('procent', 'Kans in procenten, zonder %-teken',
    'Een kans van 1 is 100%. Vermenigvuldig de waarde tussen 0 en 1 met 100.');
  const breukVeld = getal('breuk', 'Kans als breuk', 'Schrijf het aantal sterren gedeeld door het totale aantal fiches.', { notation: 'fraction' });
  const kommaVeld = getal('komma', 'Kans als kommagetal', 'Deel de teller door de noemer. Schrijf ook bij 0 en 1 een komma en een decimaal.', { notation: 'decimal' });
  // Vergelijk een andere kans, zodat de keuzetaak het open antwoord niet prijsgeeft.
  const honderdste = (percentage + trek(15, 42)) % 101;
  const referentie = nl(honderdste / 100);
  const gelijk = `${honderdste}%`;
  const paren = shuffle([gelijk, `${(honderdste + 10) % 101}%`, `${(honderdste + 50) % 101}%`], trek);
  const vergelijking = keuze('gelijk', `Welke procentnotatie heeft dezelfde waarde als ${referentie}?`,
    'Vermenigvuldig het kommagetal met 100 voor de waarde in procenten.', paren);
  return {
    prompt: `Je trekt blind één fiche. Elk fiche heeft evenveel kans. ${taal
      ? 'Duid de kans dat je een ster trekt. Vergelijk zo nodig met een ring.'
      : 'Noteer de kans dat je een ster trekt in de gevraagde notatie.'}`,
    visual: { soort: 'kanslijn', uitkomsten },
    velden: taal ? [
      keuze('duiding', 'Een ster trekken is', 'Vergelijk het aantal sterren met het aantal ringen. Controleer eerst 0 en alle fiches.', kanswoorden),
      ...(tier >= 4 ? [breukVeld] : []),
    ] : [
      breukVeld, ...(tier >= 2 ? [kommaVeld] : []), ...(tier >= 3 ? [procentVeld] : []), ...(tier >= 5 ? [vergelijking] : []),
    ],
    signalen: taal ? ['kans-duiden', ...(tier >= 4 ? ['kans-als-breuk'] : [])]
      : ['kans-als-breuk', ...(tier >= 3 ? ['kansnotaties'] : [])],
    oplossingen: taal ? { duiding: woord, ...(tier >= 4 ? { breuk: verwacht } : {}) }
      : { breuk: verwacht, ...(tier >= 2 ? { komma: verwacht } : {}), ...(tier >= 3 ? { procent: percentage } : {}),
        ...(tier >= 5 ? { gelijk } : {}) },
    hints: [
      'Tel eerst hoeveel fiches er zijn. Bekijk daarna hoeveel een ster hebben.',
      taal ? 'Nul sterren betekent onmogelijk. Alleen sterren betekent zeker. Vergelijk anders de twee aantallen.'
        : 'Deel het aantal sterren door het totaal. Dat geeft een waarde van 0 tot en met 1.',
      `${teller} van de ${noemer} fiches hebben een ster. Dat is ${verwacht}, of ${percentage}%.`,
    ],
    uitleg: `De kans op een ster is ${verwacht}, oftewel ${kommaTekst} en ${percentage}%. Een ster trekken is ${woord}.${!taal && tier >= 5 ? ` Bij ${referentie} hoort ${gelijk}.` : ''}`,
  };
});
