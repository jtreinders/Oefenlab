// Uitlegstappen. De hulpteksten bij een id staan in uitleghulp.js.
export const LESSONS = [
  {
    id: 'bv-piramide',
    title: 'Wat is een bevolkingspiramide?',
    text: 'Links staan de mannen, rechts de vrouwen. Elke rij toont een leeftijdsgroep op één peildatum. De jongste inwoners staan onderaan.',
    result: 'Na vijf jaar ziet de momentopname er anders uit. Om te bepalen of de plaats groeit, vergelijk je de totalen of de vier jaarstromen.',
    scenario: 2, year: 5, band: 0
  },
  {
    id: 'bv-aflezen',
    title: 'Hoe lees je de leeftijdsopbouw af?',
    text: 'Vergelijk de twee balken bij 65–69 jaar. Beide kanten gebruiken dezelfde schaal. Samen vormen ze één leeftijdsgroep.',
    result: 'Deze schaal geeft percentages van alle inwoners. Voor het aandeel van één leeftijdsgroep tel je links en rechts op.',
    scenario: 0, year: 6, band: 13, unit: 'share'
  },
  {
    id: 'bv-geboorte',
    title: 'Wat zijn geboorte en sterfte?',
    text: 'We verhogen het gemiddeld kindertal. In het model telt een vrouw van 30 jaar sterker mee voor het aantal geboorten dan een vrouw van 49 jaar.',
    result: 'Extra geboorten komen eerst in 0–4 jaar. Het gemiddeld kindertal is een maat over de vruchtbare leeftijden. Het jaarlijkse geboortecijfer is het aantal geboorten per 1.000 inwoners.',
    scenario: 0, year: 4, band: 0, change: { fertility: 3.8 }
  },
  {
    id: 'bv-natuurlijk',
    title: 'Wat is natuurlijke bevolkingsgroei?',
    text: 'Geboorten min sterfgevallen is de natuurlijke groei. Bij een negatief verschil is er een sterfteoverschot.',
    result: 'In dit voorbeeld zijn immigratie en emigratie nul. Een lager aantal sterfgevallen komt voort uit lagere sterftekansen per leeftijd en geslacht.',
    scenario: 3, year: 5, band: 16, base: { immigration: 0, emigration: 0 }, change: { mortality: 0.55 }
  },
  {
    id: 'bv-migratie',
    title: 'Wat zijn immigratie en emigratie?',
    text: 'Immigranten komen erbij. Emigranten vertrekken. Het migratiesaldo is immigratie min emigratie.',
    result: 'Meer jongvolwassenen veranderen de middelste balken. Ook met extra immigratie kan het aandeel ouderen stijgen, afhankelijk van de andere stromen.',
    scenario: 0, year: 5, band: 5, change: { immigration: 3500 }
  },
  {
    id: 'bv-vergrijzing',
    title: 'Wat zijn vergrijzing en ontgroening?',
    text: 'Bij vergrijzing stijgt het aandeel ouderen. Bij ontgroening daalt het aandeel jongeren. Een aandeel is een deel van het totaal.',
    result: 'Een dalend aandeel jongeren kan samengaan met een stijgend aantal jongeren, als de totale bevolking sneller groeit.',
    scenario: 1, year: 15, band: 13, unit: 'share'
  },
  {
    id: 'bv-cohort',
    title: 'Hoe verandert een cohort door de tijd?',
    text: 'Een cohort is een groep uit dezelfde geboortetijd. Volg de gemarkeerde inwoners van 10–14 jaar. Zij worden elk modeljaar één jaar ouder.',
    result: 'Na vijf jaar zitten de overgebleven inwoners in 15–19 jaar. Sterfte en vertrek maken het cohort kleiner. Nieuwe immigranten komen bij de balk, buiten de markering.',
    scenario: 0, year: 5, band: 2, track: true
  },
  {
    id: 'bv-prognose',
    title: 'Waarom zijn bevolkingsprognoses onzeker?',
    text: 'Een scenario laat zien wat er gebeurt onder gekozen aannames. We vergelijken twee mogelijkheden met dezelfde inwoners aan het begin.',
    result: 'Door alleen de emigratie te veranderen ontstaat een andere piramide. Toekomstige stromen kunnen in werkelijkheid veranderen. Beide vormen tonen mogelijke ontwikkelingen onder vaste aannames.',
    scenario: 0, year: 10, band: 6, change: { emigration: 3500 }
  }
];
