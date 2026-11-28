// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../a/opgave.js';

export const nl = waarde => String(waarde).replace('.', ',');
const factoren = [[2, 5, 10], [50, 100, 200], [250, 500, 1000],
  [25_000, 50_000, 100_000], [10_000, 25_000, 50_000]];
const centimeters = { cm: 1, m: 100, km: 100_000 };

export const schaalafstand = kandidaat('rk.v.019', ['naar-werkelijkheid', 'naar-kaart'], (tier, variant, trek) => {
  const kies = lijst => lijst[trek(0, lijst.length - 1)];
  const factor = kies(factoren[tier - 1]);
  const kaart = tier < 3 ? trek(2, 7) : trek(5, 15) / 2;
  const echt = variant === 'naar-werkelijkheid';
  const eenheid = tier === 1 ? 'cm' : tier <= 3 ? 'm' : 'km';
  const werkelijkCm = kaart * factor;
  const werkelijk = werkelijkCm / centimeters[eenheid];
  const staaf = tier >= 3;
  const lengteStaaf = 2;
  const maatStaaf = (lengteStaaf * factor) / centimeters[eenheid];
  const manier = staaf ? `Op de schaalbalk staat ${lengteStaaf} cm voor ${nl(maatStaaf)} ${eenheid}.` : `De schaal is 1 : ${factor}.`;
  const afleidingsvraag = tier === 5;
  const eenheden = echt ? ['cm', 'm', 'km'].filter(u => u !== eenheid) : ['mm', 'm'];
  const antwoordEenheid = echt ? eenheid : 'cm';
  return {
    prompt: `${manier} ${echt
      ? `Op de kaart liggen A en B ${nl(kaart)} cm uit elkaar. Hoe ver liggen ze in het echt uit elkaar in ${eenheid}?`
      : `In het echt liggen A en B ${nl(werkelijk)} ${eenheid} uit elkaar. Hoe ver liggen ze op de kaart uit elkaar in cm?`}`,
    visual: { soort: 'schaalkaart', ...(staaf ? { lengteStaaf, maatStaaf } : { ratio: factor }), eenheid,
      ...(echt ? { kaart } : {}), variatie: trek(0, 2) },
    velden: [
      getal('afstand', 'Afstand', echt
        ? `Bepaal de werkelijke lengte in cm en zet die daarna om naar ${eenheid}.`
        : 'Zet de werkelijke lengte om naar cm. Deel daarna door het schaalgetal.'),
      keuze('eenheid', 'Eenheid', 'Controleer in welke eenheid de vraag het antwoord vraagt.',
        [antwoordEenheid, ...eenheden].sort()),
      ...(afleidingsvraag ? [
        keuze('oppervlaktefactor', 'Welke factor hoort bij oppervlakte?', 'Oppervlakte schaalt in twee richtingen.',
          ['Het schaalgetal', 'Het kwadraat van het schaalgetal', 'De helft van het schaalgetal']),
      ] : []),
    ],
    signalen: [variant, ...(staaf ? ['schaalbalk'] : []), ...(afleidingsvraag ? ['lengte-versus-oppervlakte'] : [])],
    oplossingen: { afstand: echt ? werkelijk : kaart, eenheid: antwoordEenheid,
      ...(afleidingsvraag ? { oppervlaktefactor: 'Het kwadraat van het schaalgetal' } : {}) },
    hints: [
      'Schrijf kaartlengte en werkelijke lengte eerst in dezelfde eenheid.',
      staaf ? `Reken de lengte bij de schaalbalk om naar cm. Deel door ${lengteStaaf} om te zien hoeveel één kaartcentimeter voorstelt.`
        : `Elke centimeter op de kaart stelt ${factor} cm voor.`,
      echt ? `Vermenigvuldig ${nl(kaart)} met ${factor} en zet om naar ${eenheid}.`
        : `De afstand in het echt is ${werkelijkCm} cm. Deel dat door ${factor}.`,
    ],
    uitleg: `${nl(kaart)} cm op de kaart komt overeen met ${werkelijkCm} cm in het echt. Dat is ${nl(werkelijk)} ${eenheid}.`,
  };
});
