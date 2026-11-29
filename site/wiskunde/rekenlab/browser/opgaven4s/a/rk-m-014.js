// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze, oppervlakteEenheid } from './opgave.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

const oppervlakte = ([, , breedte, hoogte]) => breedte * hoogte;

function indelingen(links, rechts, boven, onder) {
  const breedte = links + rechts;
  const hoogte = boven + onder;
  return [
    { id: 'horizontaal', label: 'Horizontale snede', a: [0, 0, links, boven], b: [0, boven, breedte, onder] },
    { id: 'verticaal', label: 'Verticale snede', a: [0, 0, links, hoogte], b: [links, boven, rechts, onder] },
    { id: 'overlap', label: 'Lange linkerstrook en lange onderstrook', a: [0, 0, links, hoogte], b: [0, boven, breedte, onder] },
    { id: 'gat', label: 'Korte linkerstrook en korte onderstrook', a: [0, 0, links, boven], b: [links, boven, rechts, onder] },
  ];
}

export const samengesteldeOppervlakte = kandidaat('rk.m.014', ['ontleden', 'aanvullen'], (tier, variant, trek) => {
  const links = trek(2, 3 + tier);
  const rechts = trek(2, 2 + tier);
  const boven = trek(2, 2 + tier);
  const onder = trek(2, 3 + tier);
  const breedte = links + rechts;
  const hoogte = boven + onder;
  const uitsparing = [links, 0, rechts, boven];
  const geheel = [0, 0, breedte, hoogte];
  const ontleden = variant === 'ontleden';
  const eenheid = tier <= 2 ? 'cm' : trek(0, 1) ? 'm' : 'dm';
  const spiegel = tier >= 3 && trek(0, 1) === 1;
  const ondersteboven = tier >= 4 && trek(0, 1) === 1;
  const plannen = ontleden ? shuffle(indelingen(links, rechts, boven, onder), trek) : [];
  const keuzeId = index => `indeling-${index + 1}`;
  const netto = oppervlakte(geheel) - oppervlakte(uitsparing);
  const omtrek = 2 * (breedte + hoogte);
  return {
    prompt: ontleden
      ? 'Welke indeling bedekt de hele gekleurde figuur precies één keer? Bereken de twee deeloppervlakten en de totale oppervlakte.'
      : 'Vul de figuur in gedachten aan tot een rechthoek. Bereken de hele rechthoek, het ontbrekende deel en de gekleurde oppervlakte.',
    visual: { soort: 'inkeping', geheel, uitsparing, plannen: plannen.map(({ a, b, label }, index) => ({ id: keuzeId(index), a, b, label })), spiegel, ondersteboven, eenheid, rooster: tier < 5 },
    velden: [
      ...(ontleden ? [{
        ...keuze('indeling', 'Indeling', 'Beide delen moeten samen precies de gekleurde figuur bedekken.',
          plannen.map(({label}, index) => ({ id: keuzeId(index), label }))),
        fouten: {
          [keuzeId(plannen.findIndex(plan => plan.id === 'overlap'))]: 'De delen overlappen. Het gedeelde stuk telt dan twee keer.',
          [keuzeId(plannen.findIndex(plan => plan.id === 'gat'))]: 'Er ontbreekt een stuk van de gekleurde figuur.',
        },
      }] : []),
      getal('a', ontleden ? 'Oppervlakte van deel A' : 'Oppervlakte van de hele rechthoek', 'Vermenigvuldig de lengte en breedte van dit deel.'),
      getal('b', ontleden ? 'Oppervlakte van deel B' : 'Oppervlakte van het weggelaten deel', 'Vermenigvuldig de lengte en breedte van dit deel.'),
      {
        ...getal('totaal', 'Gekleurde oppervlakte', ontleden ? 'Tel de twee deeloppervlakten op.' : 'Trek de uitsparing af van de grote rechthoek.'),
        ...(omtrek !== netto ? { fouten: { [omtrek]: 'Dit is de lengte van de buitenrand. Bereken de oppervlakte van het gekleurde vlak.' } } : {}),
      },
      oppervlakteEenheid(eenheid),
    ],
    signalen: [ontleden ? 'oppervlakte-ontleden' : 'uitsparing-aftrekken'],
    oplossingen: ontleden ? plannen.flatMap((plan, index) => ['horizontaal', 'verticaal'].includes(plan.id) ? [{
      indeling: keuzeId(index), a: oppervlakte(plan.a), b: oppervlakte(plan.b), totaal: netto, eenheid: eenheid + '²',
    }] : []) : { a: oppervlakte(geheel), b: oppervlakte(uitsparing), totaal: netto, eenheid: eenheid + '²' },
    hints: [
      ontleden ? 'Kies een snede die twee rechthoeken maakt.' : 'Kijk naar de gestreepte rand van het aangevulde stuk.',
      ontleden ? 'Elk gekleurd stukje moet in precies één deel vallen. Bekijk A en B in de figuur.' : 'Bereken beide oppervlakten met lengte maal breedte.',
      ontleden ? 'Vermenigvuldig de twee maten van A. Doe dat ook voor B. Tel de uitkomsten op.'
        : `Reken ${breedte} × ${hoogte} − ${rechts} × ${boven}.`,
    ],
    uitleg: `De aangevulde rechthoek heeft ${oppervlakte(geheel)} ${eenheid}². De uitsparing heeft ${oppervlakte(uitsparing)} ${eenheid}². De gekleurde oppervlakte is ${netto} ${eenheid}².`,
  };
});
