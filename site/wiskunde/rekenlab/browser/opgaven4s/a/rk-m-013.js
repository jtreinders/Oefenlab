// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze, oppervlakteEenheid } from './opgave.js';

const nl = waarde => String(waarde).replace('.', ',');

export const driehoekEnParallellogram = kandidaat('rk.m.013', ['driehoek', 'parallellogram'], (tier, variant, trek) => {
  const driehoek = variant === 'driehoek';
  const basis = tier === 5 ? trek(12, 23) / 2 : trek(5, 8 + tier);
  const hoogte = tier === 5 ? trek(7, 15) / 2 : trek(3, 4 + tier);
  const verschuiving = tier >= 4 && driehoek ? basis + trek(2, 4) : trek(1, 3);
  const figuur = [[0, 0], [basis, 0]];
  if (!driehoek) figuur.push([basis + verschuiving, hoogte]);
  figuur.push([verschuiving, hoogte]);
  const voet = [verschuiving, 0];
  const top = [verschuiving, hoogte];
  const schuineMaat = Math.round(Math.hypot(...top) * 10) / 10;
  const loodrechtEerst = trek(0, 1) === 0;
  const lijnen = [
    { label: loodrechtEerst ? 'A' : 'B', punten: [voet, top], maat: hoogte, markering: 'haaks' },
    { label: loodrechtEerst ? 'B' : 'A', punten: [[0, 0], top], maat: schuineMaat },
  ].sort((a, b) => a.label.localeCompare(b.label));
  const eenheid = tier >= 3 && trek(0, 1) === 0 ? 'm' : 'cm';
  const oppervlakte = basis * hoogte / (driehoek ? 2 : 1);
  const formule = driehoek ? 'grondlijn × hoogte ÷ 2' : 'grondlijn × hoogte';
  const invullen = tier >= 3;
  return {
    prompt: `Welke lijn geeft de loodrechte hoogte bij de gemarkeerde grondlijn van deze ${variant}? Bereken de oppervlakte.`,
    visual: { soort: 'hoogte', figuur, lijnen, eenheid, draai: tier === 1 ? 0 : trek(16, 70) * (trek(0, 1) ? 1 : -1) },
    velden: [
      keuze('hoogtelijn', 'Loodrechte hoogte', 'Gebruik de lijn die een rechte hoek maakt met de grondlijn of het verlengde.', ['A', 'B']),
      ...(invullen ? [getal('hoogte', `Lengte van de hoogte (${eenheid})`, 'Neem de maat van de gekozen loodrechte lijn.')] : []),
      getal('oppervlakte', 'Oppervlakte', driehoek ? 'Vermenigvuldig de grondlijn met de loodrechte hoogte. Deel door twee.'
        : 'Vermenigvuldig de grondlijn met de loodrechte hoogte.'),
      oppervlakteEenheid(eenheid),
    ],
    signalen: ['hoogte-herkennen', `oppervlakte-${variant}`],
    oplossingen: { hoogtelijn: loodrechtEerst ? 'A' : 'B', ...(invullen ? { hoogte } : {}), oppervlakte, eenheid: eenheid + '²' },
    hints: [
      'Zoek de grondlijn met het dikke lijnstuk.',
      'Het hoekvierkantje toont 90 graden. Bij een stompe driehoek kan de hoogte buiten de figuur vallen.',
      `Reken met ${formule}. De maten zijn ${nl(basis)} en ${nl(hoogte)} ${eenheid}.`,
    ],
    uitleg: `De loodrechte hoogte is lijn ${loodrechtEerst ? 'A' : 'B'}. Met ${formule} krijg je ${nl(oppervlakte)} ${eenheid}².`,
  };
});
