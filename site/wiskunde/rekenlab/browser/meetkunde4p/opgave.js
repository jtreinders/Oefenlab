// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { random } from '../random.js';

export const getal = (id, label, value, feedback) => ({ id, label, kind: 'getal', value, feedback });
export const keuze = (id, label, value, options, feedback) => ({ id, label, kind: 'keuze', value, options, feedback });
export const selectie = (id, label, value, options, feedback) => ({ id, label, kind: 'selectie', value, options, feedback });

export const eenheid = (value, lengte = value.replace('²', '')) => keuze(
  'eenheid', 'Eenheid', value, [lengte, lengte + '²', lengte + '³'],
  value.endsWith('²') ? 'Oppervlakte telt vierkante eenheden. Kies de eenheid met ².'
    : 'Een lengte meet je langs een lijn. Gebruik een eenheid zonder ² of ³.'
);

export function maakKandidaat(id, label, tiers, maker) {
  const meta = { id, label, tiers: tiers.map(forms => forms.map(({ naam, bewijs }) => ({ naam, bewijs }))) };
  function make(tier, variant, trek) {
    const vorm = tiers[tier - 1]?.find(({ naam }) => naam === variant);
    if (!Number.isInteger(tier) || !vorm || typeof trek !== 'function') throw new RangeError('Onbekende tier of vorm');
    return { skillId: id, tier, variant, bewijs: vorm.bewijs, ...maker(vorm, trek) };
  }
  function generate(tier, variant, seed) {
    if (!Number.isInteger(seed) || seed < 0 || seed > 0xffffffff) throw new RangeError('Verwacht een 32-bits seed');
    return make(tier, variant, random(seed));
  }
  return { meta, make, generate };
}

export function vormen(tiers) {
  return tiers.map(forms => forms.map(([naam, bewijs]) => ({ naam, bewijs })));
}
