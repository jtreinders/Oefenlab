// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal } from '../../opgaven4s/a/opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

const maxima = [5, 9, 12, 18, 24];

export const aantallenEnNul = kandidaat('rk.g.001', ['tellen', 'samenstellen'], (tier, variant, trek) => {
  const maximum = maxima[tier - 1];
  const aantal = trek(0, maximum);
  const vakken = maximum + (tier >= 4 ? 4 : 2);
  const samenstellen = variant === 'samenstellen';
  const doelSymbool = tier === 5 ? 'driehoek' : 'fiche';
  const objecten = shuffle(Array.from({ length: vakken }, (_, index) => {
    if (index < aantal) return doelSymbool;
    return tier >= 3 && !samenstellen && index % 2 === 0 ? 'vierkant' : null;
  }), trek);
  const meervoud = tier === 5 ? 'driehoeken' : 'fiches';
  return {
    prompt: samenstellen ? `Maak een verzameling van ${aantal} ${aantal === 1 ? doelSymbool : meervoud}. Kies zelf de vakjes.`
      : `Hoeveel ${meervoud} zie je?${tier >= 3 ? ' Tel alleen de gevraagde vorm.' : ''}`,
    visual: { soort: 'verzameling', vakken, doelSymbool, ...(samenstellen ? { opdracht: aantal } : { objecten }) },
    velden: [getal('aantal', samenstellen ? 'Gemaakte verzameling' : 'Aantal', samenstellen
      ? 'Controleer of er precies genoeg gevulde vakjes zijn.' : 'Tel elke gevraagde vorm één keer. Vul 0 in als er geen zijn.',
    { notation: 'integer' })],
    signalen: [variant],
    oplossingen: { aantal },
    hints: [
      'Ga rij voor rij. Een leeg vakje telt niet mee.',
      samenstellen ? 'Tik een leeg vakje aan om het te vullen. Tik opnieuw om het te legen.'
        : 'Tel alleen de gevraagde vorm, ook als er andere vormen in het rooster liggen.',
      `Het juiste aantal is ${aantal}. Bij nul blijft de verzameling leeg.`,
    ],
    uitleg: `De verzameling heeft ${aantal} ${aantal === 1 ? doelSymbool : meervoud}.`,
  };
});
