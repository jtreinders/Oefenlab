import { modellen } from './proeven.js';

import { maak, registreer } from '../mechanismenlab/animatiebasis.js';

// De hulp toont een vergelijking met precies de instellingen van de uitlegstap.
const vergelijk = {
  afdracht: ['vrij', 'vrij', 'x', 'x', 'b', 'E'],
  as: ['P', 'P', 'P', 'd', 'F', 'F'],
  gat: ['t', 't', 't', 't', 't', 'P'],
  staaf: ['T', 'slot', 'P', 'P', 'A', 'P'],
  kolom: ['P', 'L', 'm', 'f', 'z', 'f'],
  dijk: ['P', 'P', 'L', 'k', 'P', 't'],
  montage: ['P', 'n', 'g', 'n', 'licht', 'd'],
};
export function voegProevenToe(modules, opgaven, hulp) {
  function proef(id, titel, opdracht, formule, grens, velden, stappen) {
    const start = {},
      regels = {};
    for (const [key, [naam, eenheid, min, max, stap, waarde]] of Object.entries(velden)) {
      start[key] = waarde;
      regels[key] = { naam, eenheid, min, max, stap };
    }
    const stapIds = stappen.map((_, i) => id + '-' + i);
    const les = stappen.map(([naam, vraag, goed, fout, uitleg, p], i) => {
      const key = vergelijk[id][i],
        veld = regels[key],
        eind = { ...start, ...p };
      const van = id === 'montage' && i === 0 ? 100 : eind[key] === veld.min ? veld.max : veld.min;
      const omschrijf = (x) => veld.naam + ' · ' + x.toLocaleString('nl-NL') + ' ' + veld.eenheid;
      const anim = 'bouw-' + stapIds[i];
      registreer({
        [anim]: maak({
          naam,
          duur: 6500,
          hoogte: 166,
          teksten: [omschrijf(van), omschrijf(eind[key])],
          teken(_, k) {
            const v = van + (eind[key] - van) * k(1);
            const waarde = ['vrij', 'slot', 'licht', 'n'].includes(key) ? Math.round(v) : v;
            return '<g transform="scale(.55)">' + modellen[id]({ ...eind, [key]: waarde }).beeld + '</g>';
          },
        }),
      });
      hulp[stapIds[i]] = {
        snap: '<p>' + vraag + ' ' + goed + '.</p><div data-uh-anim="' + anim + '"></div>',
        meer: '<p>' + formule + '</p>',
      };
      return [naam, uitleg, p];
    });
    modules[id] = {
      titel,
      kort: titel,
      opdracht,
      hulp: formule,
      formule,
      grens,
      velden: regels,
      start,
      stapIds,
      les,
      grafieken: [modellen[id](start).data.reeksen[0].naam],
    };
    opgaven[id] = stappen.map(([naam, vraag, goed, fout, uitleg, instellingen], i) => {
      const juist = (i * 5 + titel.length) % 7 < 3 ? 1 : 0;
      return {
        vraag,
        instellingen,
        opties: juist ? [fout, goed] : [goed, fout],
        hint: 'Denk aan de stap ‘' + naam + '’.',
        uitleg,
        toets: (v) => v === String(juist),
      };
    });
  }
  proef(
    'afdracht',
    'Van vloer naar grond',
    'Verplaats de last. Haal de kolommen weg om de krachten op de vloer te zien.',
    'De vloer is 6 m lang. Rechts geldt B × 6 = F × x. Links geldt A = F − B. Voor een voet geldt q = reactie / oppervlak. De zetting is q × laagdikte / samendrukkingsmodulus.',
    'Gewichtloze vloer op scharnier en rol. Vierkante voeten op een gelijkmatige laag van 2 m. Geen spreiding of tijdseffect.',
    {
      P: ['Last', 'kN', 0, 80, 1, 60],
      x: ['Vanaf links', 'm', 0, 6, 0.1, 2],
      vrij: ['Kolommen (0) of losse vloer (1)', '', 0, 1, 1, 0],
      b: ['Breedte voet', 'm', 0.5, 2, 0.1, 1],
      E: ['Samendrukkingsmodulus', 'MPa', 2, 50, 1, 10],
    },
    [
      [
        'Kies de vloer',
        'Hoe werken de kolommen op de vloer?',
        'Omhoog',
        'Omlaag',
        'Knip de vloer in gedachten los. De kolommen duwen de vloer omhoog.',
        { vrij: 1 },
      ],
      [
        'Tel de krachten',
        'Hoe groot zijn de reacties samen bij 60 kN?',
        '60 kN',
        '120 kN',
        'De twee reacties samen houden de last van 60 kN in evenwicht.',
        { vrij: 1, x: 3 },
      ],
      [
        'Neem momenten',
        '60 kN staat op 2 m van links. Wat draagt rechts bij 6 m overspanning?',
        '20 kN',
        '40 kN',
        'Rond links werkt de last met 120 kNm. Deel door de arm van 6 m.',
        { vrij: 1 },
      ],
      [
        'Volg de kracht',
        'Welke kolom draagt meer bij een last rechts van het midden?',
        'De rechter',
        'De linker',
        'De dichtstbijzijnde kolom geeft het grootste deel door aan de grond.',
        { x: 5 },
      ],
      [
        'Spreid de last',
        'Wat doet een dubbele zijde van een vierkante voet met de druk?',
        'Een kwart blijft over',
        'De helft blijft over',
        'De voet wordt in twee richtingen breder. De oppervlakte wordt viermaal zo groot.',
        { b: 2 },
      ],
      [
        'Vergelijk grond',
        'Wat gebeurt bij een dubbele modulus en gelijke druk?',
        'Halve zetting',
        'Dubbele zetting',
        'Stijvere grond drukt minder in. De modulus staat onder de deelstreep.',
        { E: 20 },
      ],
    ],
  );
  proef(
    'as',
    'Torsie en lagercontact',
    'Draai de as en belast de lagerrol afzonderlijk. Vergelijk de spanningen.',
    'Voor een volle as geldt J = πd⁴/32, τ = Mr/J en draaihoek = ML/(GJ) in radialen. Bij lijncontact is de halve breedte a = √(4FR/(πLE*)) en de piekdruk 2F/(πaL).',
    'Elastisch staal met G = 80 GPa. Afzonderlijke Hertz-proef met een rol van 20 mm lang, straal 10 mm en E* = 115 GPa op een vlakke baan. Geen randeffecten.',
    {
      P: ['Koppel', 'Nm', 0, 90, 1, 50],
      d: ['Asdiameter', 'mm', 20, 50, 1, 30],
      F: ['Kracht op rol', 'N', 0, 2000, 10, 1000],
    },
    [
      [
        'Ontlast de as',
        'Wat blijft bij nul koppel over aan verdraaiing?',
        'Niets',
        'Een blijvende hoek',
        'Binnen het elastische gebied veert de as helemaal terug.',
        { P: 0 },
      ],
      [
        'Bekijk de kern',
        'Waar is de schuifspanning nul bij torsie?',
        'Op de hartlijn',
        'Aan de rand',
        'De afstand tot het hart bepaalt de schuifspanning. In het hart is die afstand nul.',
        {},
      ],
      [
        'Verdubbel het koppel',
        'Wat doet dubbel koppel met de draaihoek?',
        'De hoek verdubbelt',
        'De hoek verviervoudigt',
        'Als de as gelijk blijft, groeit de draaihoek evenredig met het koppel.',
        { P: 80 },
      ],
      [
        'Maak de as dikker',
        'Wat doet dubbel zo dik met J?',
        '16 keer zo groot',
        '4 keer zo groot',
        'De diameter staat tot de vierde macht. Een dikkere as draait veel minder ver.',
        { d: 40 },
      ],
      [
        'Lees de druk',
        'Waar drukt de rol het hardst op de baan?',
        'Midden in het contact',
        'Aan de randen',
        'De groene drukverdeling heeft een top in het midden en loopt naar nul aan de randen.',
        { F: 500 },
      ],
      [
        'Vergroot de rolkracht',
        'Wat doet viermaal de rolkracht met de piekdruk?',
        'Die verdubbelt',
        'Die verviervoudigt',
        'De contactbreedte verdubbelt ook. Viermaal de kracht verdeeld over dubbel de breedte geeft dubbel de piekdruk.',
        { F: 2000 },
      ],
    ],
  );
  proef(
    'gat',
    'Plaat met gat en Mohr-cirkel',
    'Draai de blauwe straal. Vergelijk de spanning aan het gat met de spanning in een vlak ver weg.',
    'Bij trek S geldt aan het gat σθ = S(1 − 2 cos 2θ). Ver weg geldt σ = S cos²θ en τ = −S sin(2θ)/2. De hoek loopt vanaf de trekrichting.',
    'Kirsch voor een rond gat in een oneindige elastische plaat. De cirkel beschrijft alleen de eenassige toestand ver weg.',
    { P: ['Trekspanning', 'MPa', 0, 60, 1, 40], t: ['Hoek', '°', 0, 360, 1, 45] },
    [
      [
        'Kijk bovenaan',
        'Wat is bovenaan de randspanning bij 40 MPa trek?',
        '120 MPa',
        '40 MPa',
        'Boven en onder het gat is de trek driemaal zo groot als ver weg.',
        { t: 90 },
      ],
      [
        'Kijk rechts',
        'Wat ontstaat rechts aan de gatrand?',
        'Druk',
        'Trek',
        'Bij nul graden geeft de formule een negatieve omtrekspanning. Dat betekent druk.',
        { t: 0 },
      ],
      [
        'Kies een vlak',
        'Hoeveel normale spanning meet je ver weg met de normaal in de trekrichting?',
        'De volle trekspanning',
        'Nul',
        'De normaal wijst langs de kracht. Er werkt dan geen schuifspanning op dat vlak.',
        { t: 0 },
      ],
      [
        'Draai de normaal',
        'Waar is ver weg de absolute schuifspanning maximaal?',
        'Bij 45°',
        'Bij 90°',
        'Bij 45° staat het punt onderaan de cirkel. De verticale afstand tot de as is maximaal.',
        {},
      ],
      [
        'Volg het punt',
        'Hoe ver draait het punt bij 30° draaien van de normaal?',
        '60°',
        '30°',
        'Op de cirkel draait het punt over de dubbele hoek in tegengestelde richting.',
        { t: 30 },
      ],
      [
        'Meet de straal',
        'Welke straal hoort bij 60 MPa eenassige trek?',
        '30 MPa',
        '60 MPa',
        'De cirkel loopt van nul tot 60 MPa. Het midden ligt op 30 MPa.',
        { P: 60 },
      ],
    ],
  );
  proef(
    'staaf',
    'Twee staafelementen en warmte',
    'Verwarm de staaf. Zet het rechter einde vast en trek aan de middelste knoop.',
    'Links is A = 200 mm². Per element geldt k = EA/L. De knoop verplaatst tot de krachten in evenwicht zijn. σ = E(ΔL/L − αΔT). De grafiek toont de elastische trekproef.',
    'Twee lineaire eindige elementen. E = 200 GPa en α = 12 µm/(m·K). Geen plastische rek of knik.',
    {
      P: ['Kracht naar rechts', 'kN', 0, 20, 1, 10],
      T: ['Opwarming', 'K', 0, 60, 1, 20],
      A: ['Oppervlak rechts', 'mm²', 100, 400, 10, 200],
      slot: ['Rechts vrij (0) of vast (1)', '', 0, 1, 1, 1],
    },
    [
      [
        'Laat uitzetten',
        'Wat doet vrij opwarmen zonder trekkracht met de spanning?',
        'Die blijft nul',
        'Er ontstaat druk',
        'Het vrije einde schuift mee. Alle rek komt door warmte.',
        { P: 0, slot: 0 },
      ],
      [
        'Blokkeer het einde',
        'Wat veroorzaakt opwarming tussen vaste muren?',
        'Druk',
        'Trek',
        'De muren verhinderen de uitzetting. De staaf drukt op beide muren.',
        { P: 0 },
      ],
      [
        'Splits de staaf',
        'Hoeveel knopen hebben twee verbonden staafelementen samen?',
        'Drie',
        'Vier',
        'De elementen delen de middelste knoop. Daar hebben ze dezelfde verplaatsing.',
        { T: 0 },
      ],
      [
        'Trek aan de knoop',
        'Wat gebeurt rechts bij vaste uiteinden en een trek naar rechts zonder opwarming?',
        'Het deel wordt korter',
        'Het deel wordt langer',
        'De knoop beweegt naar rechts. Het linker deel rekt en het rechter deel wordt ingedrukt.',
        { T: 0 },
      ],
      [
        'Verstijf rechts',
        'Wat doet een groter rechter oppervlak bij vaste uiteinden zonder warmte met de verplaatsing?',
        'Die neemt af',
        'Die neemt toe',
        'De twee stijfheden tellen op. Een dikkere rechter staaf geeft meer weerstand.',
        { T: 0, A: 400 },
      ],
      [
        'Lees de helling',
        'Welke spanning hoort bij 0,001 elastische rek en E = 200 GPa?',
        '200 MPa',
        '20 MPa',
        'Vermenigvuldig 200 000 MPa met de elastische rek van 0,001.',
        { T: 0, slot: 0 },
      ],
    ],
  );
  proef(
    'kolom',
    'Knik en trillingsisolatie',
    'Vergelijk een staande kolom met een liggende balk. Zoek de top in de grafiek.',
    'Euler geeft Fkrit = π²EI/L². De liggende balk heeft k = 48EI/L³ en f₀ = √(k/m)/(2π). Bij r = f/f₀ is de overdracht √((1 + (2ζr)²)/((1 − r²)² + (2ζr)²)).',
    'Scharnierende uiteinden, massaloos staal van 40 × 40 mm, E = 200 GPa. Scheefstand versterkt volgens 1/(1 − F/Fkrit), begrensd. Afzonderlijke gedempte middenmassa bij harmonische beweging van de steunen.',
    {
      P: ['Drukkracht', 'kN', 0, 50, 1, 20],
      L: ['Lengte', 'm', 2, 5, 0.1, 3],
      m: ['Middenmassa', 'kg', 10, 100, 1, 50],
      f: ['Trilling steunen', 'Hz', 0, 30, 0.1, 6],
      z: ['Dempingsverhouding', '', 0.05, 0.5, 0.01, 0.1],
    },
    [
      [
        'Druk op de kolom',
        'Wat doet extra druk vlak onder de kniklast?',
        'Vergroot de uitwijking',
        'Maakt de kolom rechter',
        'Een kleine scheefstand wordt sterk versterkt als de kniklast nadert.',
        { P: 45 },
      ],
      [
        'Vergelijk lengtes',
        'Wat doet een dubbele lengte met de kniklast?',
        'Die wordt een kwart',
        'Die wordt de helft',
        'Het kwadraat van de lengte staat onder de deelstreep.',
        { L: 4 },
      ],
      [
        'Verander de massa',
        'Wat doet een viermaal zo grote massa met de eigenfrequentie?',
        'Die halveert',
        'Die verdubbelt',
        'De massa staat onder de wortel in de noemer.',
        { m: 100 },
      ],
      [
        'Zoek resonantie',
        'Waar ligt de piek bij weinig demping?',
        'Dicht bij de eigenfrequentie',
        'Bij nul hertz',
        'Rond de eigenfrequentie kan de massa veel verder bewegen dan de steun.',
        { f: 6.2, z: 0.05 },
      ],
      [
        'Demp de beweging',
        'Wat doet extra demping met de resonantiepiek?',
        'Verlagen',
        'Verhogen',
        'De demper voert bewegingsenergie af. De piek wordt lager.',
        { z: 0.4 },
      ],
      [
        'Isoleer de massa',
        'Wanneer beweegt de massa minder dan de steun?',
        'Bij overdracht onder één',
        'Bij overdracht boven één',
        'De overdracht deelt de uitslag van de massa door die van de steun.',
        { f: 25 },
      ],
    ],
  );
  proef(
    'dijk',
    'Kwel en stabiliteit van een talud',
    'Verhoog het waterpeil. Vergelijk de stroming door zand met het afschuiven op de helling.',
    'Darcy geeft flux = k × hoogteverschil / lengte. Op 5 m verticale diepte geldt glijfactor = (1 − u/(γ × 5 × cos²β)) × tan φ / tan β. Hier is u = 9,81 × waterhoogte in kPa.',
    'Twee losse benaderingen met dezelfde opgelegde waterhoogte. Stationaire verzadigde zandlaag en oneindig talud zonder cohesie met φ = 32° en γ = 20 kN/m³. Geen berekening van de freatische lijn of piping.',
    {
      P: ['Waterhoogte', 'm', 0, 5, 0.1, 3],
      L: ['Kwelweg', 'm', 10, 80, 1, 30],
      t: ['Helling', '°', 17, 42, 1, 25],
      k: ['Doorlatendheid', 'm/dag', 1, 20, 1, 5],
    },
    [
      [
        'Vergelijk peilen',
        'Wat is de flux bij gelijke peilen?',
        'Nul',
        'Maximaal',
        'Zonder hoogteverschil is er geen aandrijvend verhang.',
        { P: 0 },
      ],
      [
        'Meet het verhang',
        'Wat is het verhang bij 3 m verval over 30 m?',
        '0,1',
        '10',
        'Deel het hoogteverschil door de horizontale afstand.',
        {},
      ],
      [
        'Verleng de weg',
        'Wat doet een dubbele kwelweg bij gelijk verval?',
        'Halveert de flux',
        'Verdubbelt de flux',
        'Hetzelfde verval wordt over een langere weg verdeeld.',
        { L: 60 },
      ],
      [
        'Kies ander zand',
        'Wat doet dubbel zo goed doorlatend zand met de flux?',
        'Verdubbelen',
        'Halveren',
        'Bij gelijk verhang volgt de flux de doorlatendheid.',
        { k: 10 },
      ],
      [
        'Verhoog de poriedruk',
        'Wat doet meer poriedruk met de wrijving?',
        'Verkleinen',
        'Vergroten',
        'Water draagt meer van de druk. De korrels drukken minder hard op elkaar.',
        { P: 5 },
      ],
      [
        'Maak de helling steiler',
        'Wanneer is de aandrijvende kracht groter dan de weerstand?',
        'Bij een glijfactor onder één',
        'Bij een glijfactor boven één',
        'De glijfactor deelt de weerstand door de aandrijvende kracht.',
        { t: 40 },
      ],
    ],
  );
  proef(
    'montage',
    'As en ringen ontwerpen',
    'Schuif de ringen op de as. Onderzoek of alle toegestane maten passen.',
    'Elke ring is 220/n mm lang. De buitendiameter volgt de asdiameter plus 20 mm. Elke lengte en beide pasmaten hebben afwijking ±t. Speling = gatmaat − asmaat.',
    'Uiterste maten bij onafhankelijke afwijkingen. Massa bij nominale maten met staal 7,85 of aluminium 2,70 g/cm³. Geen wrijving, persberekening of sterktetoets.',
    {
      P: ['Montage', '%', 0, 100, 1, 100],
      d: ['Asdiameter', 'mm', 20, 40, 1, 30],
      g: ['Nominale speling', 'µm', -50, 100, 5, 40],
      t: ['Afwijking per maat', 'µm', 0, 50, 5, 15],
      n: ['Aantal ringen', '', 1, 4, 1, 3],
      licht: ['Staal (0) of aluminium (1)', '', 0, 1, 1, 0],
    },
    [
      [
        'Begin bij de schouder',
        'Welke ring schuif je als eerste vanaf rechts op de as?',
        'De meest linkse',
        'De meest rechtse',
        'De eerste ring moet helemaal tot aan de schouder kunnen schuiven.',
        { P: 0 },
      ],
      [
        'Tel afwijkingen',
        'Drie ringen mogen elk 15 µm langer zijn. Wat is de grootste extra lengte?',
        '45 µm',
        '15 µm',
        'In het uiterste geval zijn alle ringen tegelijk te lang.',
        {},
      ],
      [
        'Controleer de passing',
        'Wat geeft de kleinste speling?',
        'Klein gat en dikke as',
        'Groot gat en dunne as',
        'Trek beide afwijkingen af van de nominale speling.',
        { g: 10 },
      ],
      [
        'Vereenvoudig de montage',
        'Wat bespaar je met één lange bus in plaats van drie losse ringen?',
        'Twee plaatsingen',
        'Drie plaatsingen',
        'Je schuift nog maar één onderdeel op de as. De keten van lengtes wordt korter.',
        { n: 1 },
      ],
      [
        'Kies materiaal',
        'Welke ring is lichter bij dezelfde maten?',
        'Aluminium',
        'Staal',
        'Aluminium heeft een lagere dichtheid. Controleer apart of het sterk genoeg is.',
        { licht: 1 },
      ],
      [
        'Koppel de maten',
        'De buitendiameter volgt de as met 20 mm extra. Wat wordt hij bij een as van 35 mm?',
        '55 mm',
        '45 mm',
        'Bij parametrisch ontwerpen verandert de gekoppelde maat mee met de as.',
        { d: 35 },
      ],
    ],
  );
}
