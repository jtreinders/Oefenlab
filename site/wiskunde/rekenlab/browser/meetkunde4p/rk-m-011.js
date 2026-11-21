// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { hoekuitsparing, inkeping, maten, randNamen, rechthoek } from './geometrie.js';
import { keuze, getal, eenheid, maakKandidaat, selectie, vormen } from './opgave.js';

const tiers = vormen([
  [['vierkant', 'Berekent de buitenrand uit één zijde van een vierkant.'],
   ['rechthoek', 'Telt beide paren tegenoverliggende zijden mee.']],
  [['veelhoek', 'Telt alle afzonderlijke maten van een onregelmatige veelhoek op.'],
   ['buitenrand-kiezen', 'Selecteert de hele buitenrand en sluit de diagonaal uit.']],
  [['ontbrekende-zijde', 'Leidt een ontbrekende deelmaat af uit twee hoogtes.'],
   ['samengestelde-omtrek', 'Berekent de omtrek met twee afgeleide deelmaten.']],
  [['binnenlijn-uitsluiten', 'Selecteert de rand en berekent de omtrek van een samengestelde figuur met een binnenlijn.'],
   ['zijde-uit-omtrek', 'Rekent terug van de totale omtrek naar één onbekende rechthoekszijde.']],
  [['inkeping', 'Leidt de breedte van een inkeping af en telt ook beide wanden ervan mee.'],
   ['rand-vergelijken', 'Verklaart met een lengteverschil waarom een inkeping de omtrek verandert.']]
]);

function maak({ naam }, trek) {
  const h = trek(5, 10);
  const b = h + trek(3, 7);
  const u = trek(2, 4);
  const v = trek(2, h - 2);
  const cm = trek(0, 1) ? 'cm' : 'm';
  const omtrek = waarde => getal('omtrek', 'Omtrek', waarde, 'Volg de buitenrand. Tel elke randzijde één keer mee.');
  const maat = (id, label, waarde) => getal(id, label, waarde, 'Vergelijk de totale maat met de bekende deelmaat of deelmaten.');
  const figuur = (punten, zichtbaar, extra = {}) => ({
    punten, labels: maten(punten).lengtes.map((lengte, i) =>
      zichtbaar.includes(i) ? `${lengte} ${cm}` : ''), ...extra
  });
  const rand = (punten, binnenlijn) => selectie('rand', 'Zijden op de buitenrand', randNamen(punten),
    [...randNamen(punten), binnenlijn].sort(), 'Loop vanaf A langs de buitenkant terug naar A. Laat de lijn door de figuur weg.');
  const l = hoekuitsparing(b, h, u, v);
  const basis = rechthoek(b, h);
  const randHints = [
    'Stel je voor dat je om de figuur heen loopt.',
    'Volg de rand vanaf één hoek totdat je weer bij die hoek bent.',
    'Schrijf de lengte van elke randzijde één keer op en tel de lengtes op.'
  ];
  const deelHints = [
    'Zoek de zijde die de totale lengte of hoogte aangeeft.',
    'Leg in gedachten de kortere stukjes op die totale zijde.',
    'Trek de bekende delen van de totale maat af om het ontbrekende stuk te vinden.'
  ];
  const geef = (prompt, panelen, fields, hints) => ({ prompt, visual: { panelen }, fields, hints });
  const bereken = (panel, prompt = 'Bereken de omtrek.') =>
    geef(prompt, [panel], [omtrek(maten(panel.punten).omtrek), eenheid(cm)], randHints);
  switch (naam) {
    case 'vierkant':
      return geef('Dit is een vierkant. Bereken de omtrek.', [figuur(rechthoek(h, h), [0])],
        [omtrek(4 * h), eenheid(cm)], [
          'Kijk naar de buitenrand van het vierkant.',
          'De vier zijden zijn even lang.',
          'Gebruik de gegeven lengte vier keer.'
        ]);
    case 'rechthoek':
      return geef('Bereken de omtrek van de rechthoek.', [figuur(basis, [0, 1])],
        [omtrek(maten(basis).omtrek), eenheid(cm)], [
          'Omtrek is de totale lengte langs de rand.',
          'De tegenoverliggende zijden van een rechthoek zijn even lang.',
          'Tel lengte en breedte op en verdubbel die som.'
        ]);
    case 'veelhoek':
      return bereken(figuur([[0, 0], [b - 3, 0], [b, 4], [b, h + 2], [0, h + 2]], [0, 1, 2, 3, 4]));
    case 'buitenrand-kiezen':
      return geef('Selecteer alle stukken van de buitenrand.', [figuur(basis, [], {
        hoekletters: true, randcodes: true, lijnen: [{ punten: [basis[0], basis[2]], naam: 'AC' }]
      })], [rand(basis, 'AC')], randHints);
    case 'ontbrekende-zijde':
      return geef('Alle randstukken lopen horizontaal of verticaal. Hoe lang is BC?', [figuur(l, [3, 5], {
        hoekletters: true, weergave: hoekuitsparing(11, 8, 4, 4), labels: ['', '?', '', `${h - v} ${cm}`, '', `${h} ${cm}`]
      })], [maat('zijde', 'Lengte BC', v), eenheid(cm)], deelHints);
    case 'samengestelde-omtrek':
      return geef('Alle randstukken lopen horizontaal of verticaal. Leid BC en CD af. Bereken de hele omtrek.', [
        figuur(l, [0, 3, 4, 5], { hoekletters: true, weergave: hoekuitsparing(11, 8, 4, 4) })
      ], [maat('hoogte', 'Lengte BC', v), maat('breedte', 'Lengte CD', u), omtrek(maten(l).omtrek), eenheid(cm)], [
        deelHints[0], deelHints[2], 'Vul de ontbrekende lengtes in en tel alle zes randstukken op.'
      ]);
    case 'binnenlijn-uitsluiten': {
      const diag = 'AC';
      return geef('Selecteer de buitenrand en bereken de omtrek. Alle randstukken lopen horizontaal of verticaal.', [
        figuur(l, [0, 1, 2, 3, 4, 5], {
          hoekletters: true, lijnen: [{ punten: [l[0], l[2]], naam: diag }]
        })
      ], [rand(l, diag), omtrek(maten(l).omtrek), eenheid(cm)], randHints);
    }
    case 'zijde-uit-omtrek':
      return geef(`Een rechthoek heeft een omtrek van ${maten(basis).omtrek} ${cm}. Bereken de onbekende zijde.`, [
        { punten: basis, weergave: rechthoek(9, 5), labels: [`${b} ${cm}`, '?'] }
      ], [getal('zijde', 'Onbekende zijde', h, 'Trek beide bekende zijden van de omtrek af. Verdeel de rest over twee zijden.'), eenheid(cm)], [
        'Een rechthoek heeft twee paren gelijke zijden.',
        'Trek twee keer de gegeven lengte van de omtrek af.',
        'Deel de resterende lengte door twee.'
      ]);
    case 'inkeping': {
      const n = inkeping(b + 4, h, u, b - u - 1, v);
      return geef('Leid de lengte van CD af. Bereken daarna de omtrek van de figuur met de inkeping.', [
        figuur(n, [0, 1, 4, 5, 6], { hoekletters: true, weergave: inkeping(15, 8, 4, 7, 4) })
      ], [maat('opening', 'Lengte CD', b - u - 1), omtrek(maten(n).omtrek), eenheid(cm)], [
        'Vergelijk de horizontale randstukken bovenaan met GH onderaan.',
        'Gebruik GH min AB min EF voor CD. De wanden van de inkeping zijn even lang.',
        'Tel CD en beide wanden van de inkeping mee bij de omtrek.'
      ]);
    }
    case 'rand-vergelijken': {
      const n = inkeping(b, h, 2, b - 4, v);
      const volgorde = trek(0, 1) ? [basis, n] : [n, basis];
      return geef('De figuren hebben dezelfde totale breedte en hoogte. Welke heeft de grootste omtrek? Hoeveel groter is die?', [
        ...volgorde.map((punten, i) => figuur(punten, punten === n ? [1] : [0, 1], { titel: ['Figuur A', 'Figuur B'][i] }))
      ], [
        keuze('grootste', 'Grootste omtrek', volgorde[0] === n ? 'Figuur A' : 'Figuur B', ['Figuur A', 'Figuur B', 'Gelijk'], 'Volg de uitwijking langs beide wanden van de inkeping.'),
        getal('verschil', 'Verschil in omtrek', maten(n).omtrek - maten(basis).omtrek, 'De extra lengte zit in beide wanden van de inkeping.'),
        eenheid(cm)
      ], [
        'Denk de inkeping even dicht.',
        'De horizontale stukken samen blijven even lang.',
        'De twee wanden van de inkeping komen bij de oorspronkelijke randlengte.'
      ]);
    }
  }
}

export const { meta, make, generate } = maakKandidaat('rk.m.011', 'Omtrek berekenen', tiers, maak);
