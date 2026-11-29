// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../a/opgave.js';
import { nl } from './rk-v-019.js';

const namen = ['lengte', 'breedte', 'hoogte'];
const aantalBlokjes = maten => maten.reduce((a, b) => a * b, 1);
const geheel = { notation: 'integer' };

export const inhoud = kandidaat('rk.m.017', ['blokjes', 'maten'], (tier, variant, trek) => {
  const blokjes = variant === 'blokjes';
  const kubus = trek(0, 1) === 0;
  const zijde = trek(2, tier + 2);
  const maten = kubus ? [zijde, zijde, zijde] : [zijde, zijde - 1, trek(2, tier + 2)];
  const kubiek = aantalBlokjes(maten);
  const eenheid = tier >= 3 ? 'dm' : 'cm';
  const terug = tier >= 4 && !blokjes;
  const dimensie = terug ? trek(0, 2) : -1;
  const liter = !blokjes && tier >= 3;
  const maatVeld = (naam, label = naam) => getal(naam, label,
    'Controleer de gevraagde richting. Lengte, breedte en hoogte staan loodrecht op elkaar.', geheel);
  const visual = terug
    ? { soort: 'lagen', schema: true, kubus, eenheid, maten: maten.map((maat, i) => i === dimensie ? null : maat), inhoud: kubiek, inhoudEenheid: tier === 5 ? 'mL' : 'L' }
    : { soort: 'lagen', maten, kubus, eenheid, blokjes };
  if (terug && tier === 5) visual.inhoud *= 1000;
  const product = getal('inhoud', 'Inhoud', 'Vermenigvuldig de drie maten. Elke laag telt mee, ook de verborgen blokjes.', geheel);
  const eenheidVeld = keuze('eenheid', 'Eenheid van inhoud', 'Inhoud telt in kubieke maten.', [eenheid, eenheid + '²', eenheid + '³']);
  const literVeld = getal('omgezet', 'Inhoud in liter', 'Eén kubieke decimeter is één liter.');
  return {
    prompt: blokjes ? `Hoeveel eenheidsblokjes zitten in deze ${kubus ? 'kubus' : 'balk'}? Lees ook de drie maten af.`
      : terug ? `Een ${kubus ? 'kubus' : 'balk'} heeft een inhoud van ${visual.inhoud} ${visual.inhoudEenheid}. Bereken eerst de inhoud in dm³. Bereken daarna de ontbrekende ${namen[dimensie]}.`
        : `Bereken de inhoud van de ${kubus ? 'kubus' : 'balk'} uit de drie maten.${liter ? ' Zet de inhoud daarna om naar liter.' : ''}`,
    visual,
    velden: blokjes ? [
      ...namen.map(naam => maatVeld(naam, `${naam} in blokjes`)),
      getal('inhoud', 'Totaal aantal blokjes', 'Tel blokjes per laag en neem alle lagen mee.', geheel),
    ] : [
      product, eenheidVeld, ...(terug ? [maatVeld('maat', `Ontbrekende ${namen[dimensie]} (dm)`)] : []),
      ...(liter && !terug ? [literVeld] : []),
    ],
    signalen: blokjes ? ['blokjes-tellen'] : terug ? ['inhoud-omzetten', 'maat-terugrekenen']
      : ['inhoud-berekenen', ...(liter ? ['inhoud-omzetten'] : [])],
    oplossingen: blokjes ? Object.fromEntries([...namen.map((naam, index) => [naam, maten[index]]), ['inhoud', kubiek]])
      : { inhoud: kubiek, eenheid: eenheid + '³', ...(terug ? {maat: maten[dimensie]} : {}), ...(liter && !terug ? {omgezet: kubiek} : {}) },
    hints: [
      blokjes ? 'Kijk eerst naar één laag. Tel rijen en blokjes per rij.' : 'Gebruik lengte, breedte en hoogte in dezelfde eenheid.',
      terug ? '1 liter is 1 dm³. 1.000 mL is 1 liter. Deel de inhoud in dm³ door het product van de twee bekende maten.'
        : 'Een volle laag bevat lengte maal breedte blokjes. Neem evenveel lagen als de hoogte.',
      terug ? `De inhoud is ${kubiek} dm³. De twee bekende maten zijn ${maten.filter((_, i) => i !== dimensie).join(' en ')} dm.`
        : `Het product is ${maten.join(' × ')} = ${kubiek}. Elk blokje is 1 ${eenheid}³.`,
    ],
    uitleg: `${maten.join(' × ')} = ${nl(kubiek)} ${blokjes ? 'eenheidsblokjes' : eenheid + '³'}.${liter ? ` Dat is ${nl(kubiek)} L.` : ''}`,
  };
});
