import { random } from '../../../site/wiskunde/rekenlab/random.mjs';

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

function gelijk(veld, invoer) {
  if (veld.kind === 'selectie') {
    return Array.isArray(invoer) && new Set(invoer).size === veld.value.length
      && invoer.length === veld.value.length && veld.value.every(item => invoer.includes(item));
  }
  if (veld.kind === 'getal') {
    if (typeof invoer !== 'string' && typeof invoer !== 'number') return false;
    const tekst = String(invoer).trim();
    return /^\d+(?:[.,]0+)?$/.test(tekst) && Number(tekst.replace(',', '.')) === veld.value;
  }
  return invoer === veld.value;
}

export function controleerAntwoord(opgave, antwoord) {
  const velden = Object.fromEntries(opgave.fields.map(veld => {
    const goed = gelijk(veld, antwoord?.[veld.id]);
    return [veld.id, { goed, feedback: goed ? '' : veld.feedback }];
  }));
  return { goed: Object.values(velden).every(veld => veld.goed), velden };
}

export function vormen(tiers) {
  return tiers.map(forms => forms.map(([naam, bewijs]) => ({ naam, bewijs })));
}
