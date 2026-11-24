// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { balk } from '../../opgaven4s/b/lichamen.js';
import { shuffle } from '../../gegevens4q/gegevens.js';

const nl = n => String(n).replace('.', ',');

function prisma(tier, trek) {
  const basis = tier === 5 ? trek(5, 12) / 2 : trek(3, 4 + tier);
  const hoogte = tier === 5 ? trek(5, 9) / 2 : trek(2, 4 + tier);
  const lengte = trek(3, 5 + tier);
  const verschuiving = tier >= 3 ? basis / 4 : 0;
  const voorkant = verschuiving ? [[0,0],[basis,0],[basis + verschuiving,hoogte],[verschuiving,hoogte]]
    : [[0,0],[basis,0],[basis / 2,hoogte]];
  const n = voorkant.length;
  const punten = [0, lengte].flatMap(y => voorkant.map(([x,z]) => [x,y,z]));
  const vlakken = [voorkant.map((_,i) => i), voorkant.map((_, i) => n+i),
    ...voorkant.map((_,i) => [i, (i+1)%n, (i+1)%n+n, i+n])];
  const opp = basis * hoogte / (verschuiving ? 1 : 2);
  const vlakkenTekst = `een grondlijn van ${nl(basis)} cm en een loodrechte hoogte van ${nl(hoogte)} cm`;
  return {
    prompt: `De dwarsdoorsnede is een ${verschuiving ? 'parallellogram' : 'driehoek'} met ${vlakkenTekst}. Over een lengte van ${lengte} cm is de doorsnede steeds gelijk. Bereken de inhoud.`,
    visual: { soort: 'prisma', voorkant, lengte, model: {punten, vlakken} },
    velden: [
      getal('doorsnede', 'Oppervlakte van de doorsnede in cm²', 'Bereken eerst de oppervlakte van één dwarsdoorsnede.'),
      getal('inhoud', 'Inhoud in cm³', 'Vermenigvuldig de oppervlakte van de dwarsdoorsnede met de loodrechte lengte.'),
      ...(tier >= 3 ? [keuze('voorwaarde', 'Waarom mag je de doorsnede met de lengte vermenigvuldigen?',
        'Bedenk of de dwarsdoorsnede onderweg van vorm of grootte verandert.',
        shuffle(['De dwarsdoorsnede blijft onderweg gelijk.', 'Alle vlakken zijn vierkanten.', 'Elke lengte is even groot.'], trek))] : []),
    ],
    signalen: ['prisma-berekenen', ...(tier >= 3 ? ['formulevoorwaarde'] : [])],
    oplossingen: { doorsnede: opp, inhoud: opp * lengte, ...(tier >= 3 ? {voorwaarde: 'De dwarsdoorsnede blijft onderweg gelijk.'} : {}) },
    hints: [
      'Kijk eerst naar het los getekende dwarsvlak.',
      verschuiving ? 'Vermenigvuldig de grondlijn met de loodrechte hoogte.'
        : 'Vermenigvuldig de basis met de hoogte en deel door twee.',
      `De doorsnede is ${nl(opp)} cm². Vermenigvuldig met ${lengte} cm.`,
    ],
    uitleg: `${nl(opp)} × ${lengte} = ${nl(opp * lengte)} cm³.`,
  };
}

function samengesteld(tier, trek) {
  const a = [trek(4, 7 + tier), trek(3, 5 + tier), trek(2, 4 + tier)];
  const b = [a[0] - trek(1, 2), a[1] - trek(1, 2), trek(1, tier + 1)];
  const weghalen = tier >= 3 && trek(0, 1) === 1;
  if (weghalen) b[2] = Math.min(a[2] - 1, b[2]);
  const inhoud = maten => maten.reduce((product, maat) => product * maat, 1);
  const [av,bv] = [inhoud(a), inhoud(b)];
  const totaal = av + (weghalen ? -bv : bv);
  const soort = weghalen ? 'Trek af' : 'Tel op';
  return {
    prompt: weghalen
      ? `Uit de bovenste hoek van blok A (${a.join(' × ')} cm) is stuk B (${b.join(' × ')} cm) gehaald. Bereken de overgebleven inhoud.`
      : `Blok B (${b.join(' × ')} cm) staat op blok A (${a.join(' × ')} cm). De blokken overlappen niet. Bereken de totale inhoud.`,
    visual: { soort: 'delen', a, b, weghalen, modellen: [balk(a), balk(b)] },
    velden: [
      keuze('bewerking', 'Wat doe je met de twee inhouden?', 'Let erop of er materiaal bijkomt of verdwijnt.', ['Tel op', 'Trek af']),
      getal('a', 'Inhoud van blok A in cm³', 'Vermenigvuldig de drie maten van blok A.'),
      getal('b', 'Inhoud van blok B in cm³', 'Vermenigvuldig de drie maten van blok B.'),
      getal('inhoud', 'Totale inhoud in cm³', 'Pas de gekozen bewerking toe op de twee tussenuitkomsten.'),
    ],
    signalen: ['inhoud-samenstellen', weghalen ? 'inhoud-uitsparing' : 'inhoud-samenvoegen'],
    oplossingen: { bewerking: soort, a: av, b: bv, inhoud: totaal },
    hints: [
      'Werk eerst uit hoeveel ruimte ieder van de twee blokken inneemt.',
      'Denk aan lengte × breedte × hoogte, eerst voor A en dan voor B.',
      `A heeft inhoud ${av} cm³ en B heeft inhoud ${bv} cm³. ${soort}.`,
    ],
    uitleg: `${av} ${weghalen ? '−' : '+'} ${bv} = ${totaal} cm³.`,
  };
}

export const prismavolume = kandidaat('rk.m.018', ['prisma', 'samengesteld'],
  (tier, variant, trek) => variant === 'prisma' ? prisma(tier, trek) : samengesteld(tier, trek));
