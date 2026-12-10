// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Gegenereerd door bronnen/rekenlab/bouwronde1a/bouw.py; wijzig de bron.
import { kandidaat, getal, keuze } from '../../opgaven4s/a/opgave.js';
import { table, shuffle } from '../../gegevens4q/gegevens.js';

const toon = n => String(n).replace('.', ',');
const getalVeld = (label, hint) => getal('waarde', label, hint);
const keuzeVeld = (label, opties, hint) => keuze('waarde', label, hint, opties);
const kies = (trek, opties) => opties[trek(0, opties.length - 1)];
const tabellen = (...tafels) => ({ soort: 'tabellen', tafels });
const antwoord = (variant, prompt, veld, waarde, hint, uitleg, visual) => ({
  prompt, velden: [veld], oplossingen: { waarde }, signalen: [variant],
  hints: [hint], uitleg, visual,
});

const lijnmetingen = kandidaat('rk.b.022', ['meting', 'verloop', 'tussenwaarden'], (tier, variant, trek) => {
  const datasets = [
    ['Waterstand', 'Waterhoogte (cm)', 30],
    ['Watertemperatuur', 'Temperatuur (°C)', 12],
    ['Lichtmeting', 'Lichtsterkte (lux)', 42],
  ];
  const [naam, yLabel, basis] = kies(trek, datasets);
  const x = [0, 5, 10, 15, 20].map(t => t * (tier > 2 ? 2 : 1));
  const y = [basis, basis + trek(2, 5 + tier), basis + trek(7, 11 + tier), basis + trek(2, 5), basis + trek(-2, 4)]
    .map(n => n + trek(-1, 1));
  const visual = {
    soort: 'reeksgrafiek', xLabel: 'Tijd (min)', yLabel,
    reeksen: [{ naam, punten: x.map((t, i) => ({ x: t, y: y[i] })) }],
  };
  if (variant === 'meting') {
    const i = trek(0, x.length - 1);
    const hint = `Ga bij ${x[i]} minuten omhoog naar een gemarkeerd meetpunt en lees de hoogte daarvan af.`;
    return antwoord(variant, `Lees de meting na ${x[i]} minuten af.`, getalVeld(yLabel, hint), y[i], hint,
      `Het meetpunt bij ${x[i]} minuten ligt bij ${y[i]} op de verticale as.`, visual);
  }
  if (variant === 'verloop') {
    const i = trek(0, 1);
    const j = trek(2, 4);
    const uitkomst = y[j] - y[i];
    const hint = 'Lees de twee meetpunten af en trek de beginwaarde af van de eindwaarde.';
    return antwoord(variant, `Bereken de verandering vanaf minuut ${x[i]} tot minuut ${x[j]}. Gebruik een minteken als de waarde lager wordt.`,
      getalVeld('Verandering (' + yLabel + ')', hint), uitkomst, hint, `${y[j]} − ${y[i]} = ${uitkomst}.`, visual);
  }
  const i = trek(0, 3);
  const midden = (x[i] + x[i + 1]) / 2;
  const bewering = trek(0, 1) === 0;
  const hint = 'De markeringen zijn echte metingen. De verbindingslijn geeft alleen een schatting tussen twee meetpunten.';
  const opties = [
    'De lijn geeft daar een schatting.',
    'Er is daar precies gemeten.',
    'De meetwaarde is daar altijd de hoogste van de twee.',
  ];
  return antwoord(variant, bewering ? `Wat betekent de verbindingslijn bij ${toon(midden)} minuten?`
    : `Welke conclusie mag je trekken over ${toon(midden)} minuten?`,
    keuzeVeld('Conclusie', shuffle(opties, trek), hint), opties[0], hint,
    `Er is gemeten bij ${x[i]} en ${x[i + 1]} minuten. Het punt ertussen is alleen af te schatten.`, visual);
});

const cirkeldiagram = kandidaat('rk.b.023', ['aandeel', 'aantal', 'sectorhoek'], (tier, variant, trek, herzien) => {
  const delen = shuffle([5 * trek(3, 5), 5 * trek(3, 6), 5 * trek(3, 5)], trek);
  delen.push(100 - delen.reduce((som, n) => som + n));
  const categorieën = kies(trek, [['Appel', 'Peer', 'Banaan', 'Druif'], ['Trein', 'Fiets', 'Bus', 'Lopen'], ['Koor', 'Toneel', 'Dans', 'Muziek']]);
  const index = trek(0, 3);
  const categorie = categorieën[index];
  const aandeel = delen[index];
  const totaal = 20 * trek(5, 10 + tier * 4);
  const ontbreekt = herzien && tier >= 4;
  const visual = {
    soort: 'cirkeldiagram',
    sectoren: categorieën.map((label, i) => ({ label, aandeel: delen[i], ...(ontbreekt && i === index ? {maatOnbekend: true} : {}) })),
    maat: variant === 'aandeel' ? 'graden' : 'procent',
  };
  const hints = {
    aandeel: 'Een hele cirkel is 360 graden en stelt 100% voor. Deel de sectorhoek door 360 en vermenigvuldig met 100.',
    aantal: 'Deel het percentage door 100 en vermenigvuldig met het totaal.',
    sectorhoek: 'Een hele cirkel is 360 graden. Vermenigvuldig 360 met het aandeel als breuk van 100.',
  };
  const hoek = aandeel * 36 / 10;
  const [prompt, label, waarde, uitleg] = {
    aandeel: [`Hoeveel procent van de cirkel hoort bij ${categorie}?`, 'Aandeel in procent', aandeel,
      `${herzien ? toon(hoek) : aandeel * 3.6} ÷ 360 × 100 = ${aandeel}%.`],
    aantal: [`Er zijn in totaal ${totaal} keuzes geteld. Hoe vaak is ${categorie} gekozen?`, 'Aantal',
      totaal * aandeel / 100, `${totaal} × ${aandeel}/100 = ${totaal * aandeel / 100}.`],
    sectorhoek: [`Hoeveel graden is de sector bij ${categorie}?`, 'Sectorhoek in graden', aandeel * 36 / 10,
      `360 × ${aandeel}/100 = ${aandeel * 36 / 10}°.`],
  }[variant];
  const hint = ontbreekt
    ? `Tel de drie getoonde maten op. Trek die som af van ${variant === 'aandeel' ? '360 graden' : '100%'}. ${hints[variant]}`
    : hints[variant];
  const tussenstap = variant === 'aandeel'
    ? `De ontbrekende hoek is 360° − ${toon(360 - hoek)}° = ${toon(hoek)}°. `
    : `Het ontbrekende aandeel is 100% − ${100 - aandeel}% = ${aandeel}%. `;
  return antwoord(variant, prompt, getalVeld(label, hint), waarde, hint, ontbreekt ? tussenstap + uitleg : uitleg, visual);
});

const gegevensweergave = kandidaat('rk.b.024', ['passend', 'ongeschikt'], (tier, variant, trek, herzien) => {
  const voorbeelden = [
    ['De technicus wil de temperatuur per minuut volgen.', 'Lijndiagram', 'Gebruik een lijn om veranderingen door de tijd te volgen.'],
    ['De club wil aantallen leden per team vergelijken.', 'Staafdiagram', 'Elke staaf geeft de grootte van één categorie.'],
    ['De redactie wil het aandeel van vier rubrieken in één krant tonen.', 'Cirkeldiagram', 'De delen vormen samen de hele krant.'],
    ['De trainer wil voor iedere speler de exacte tijden op verschillende datums opzoeken.', 'Tabel', 'Rijen en kolommen maken het makkelijker om een afzonderlijke meting terug te vinden.'],
    ['De school wil de aantallen fietsen per fietsenrek vergelijken.', 'Staafdiagram', 'De rekken zijn losse categorieën.'],
    ['De bakker wil tonen welk deel van alle verkochte broden bruin, wit of volkoren was.', 'Cirkeldiagram', 'Alle soorten samen vormen het totaal.'],
    ['Een leerling wil zien hoe de waterhoogte elk uur verandert.', 'Lijndiagram', 'De volgorde van de tijdstippen maakt de verandering zichtbaar.'],
  ];
  const lijst = ['Tabel', 'Staafdiagram', 'Lijndiagram', 'Cirkeldiagram'];
  if (herzien && tier >= 4 && variant === 'passend') {
    const paren = [
      ['Een club telt het aantal leden per team.', 'aantallen tussen teams vergelijken', 'Staafdiagram', 'het aandeel van ieder team van alle leden tonen', 'Cirkeldiagram'],
      ['Een lab noteert de temperatuur elke minuut.', 'de verandering door de tijd volgen', 'Lijndiagram', 'de exacte temperatuur per minuut terugvinden', 'Tabel'],
      ['Een enquête heeft per leerling precies één gekozen vervoermiddel.', 'het aandeel van elk vervoermiddel van alle antwoorden tonen', 'Cirkeldiagram', 'de aantallen per vervoermiddel naast elkaar vergelijken', 'Staafdiagram'],
      ['Een winkel noteert verkochte fietsen per maand.', 'de exacte verkoop in elke maand opzoeken', 'Tabel', 'de verandering van de verkoop door het jaar volgen', 'Lijndiagram'],
    ];
    const [context, taakA, vormA, taakB, vormB] = kies(trek, paren);
    const hint = 'Kijk per doel wat het belangrijkst is. Wil je iets opzoeken, vergelijken, een verloop zien of een deel van het geheel tonen?';
    return {
      prompt: `${context} Welke weergave past het best bij elk doel? Kies apart voor beide doelen.`,
      velden: [keuze('eerste', taakA, hint, shuffle(lijst, trek)), keuze('tweede', taakB, hint, shuffle(lijst, trek))],
      oplossingen: {eerste: vormA, tweede: vormB}, hints: [hint], signalen: [variant],
      uitleg: `Gebruik een ${vormA.toLowerCase()} om ${taakA} en een ${vormB.toLowerCase()} om ${taakB}.`,
    };
  }
  if (variant === 'passend') {
    const [context, ideaal, reden] = voorbeelden[trek(0, Math.min(voorbeelden.length - 1, 3 + tier))];
    const hint = 'Bedenk of het om precieze opzoekwaarden, categorieën, tijd of delen van een totaal gaat.';
    return antwoord(variant, `${context} Welke weergave past het best bij dit doel?`,
      keuzeVeld('Gegevensweergave', shuffle(lijst, trek), hint), ideaal, hint, reden);
  }
  const gevallen = [
    ['Een dagboek bevat voor elk uur de gemeten temperatuur.', 'Cirkeldiagram', 'De temperaturen zijn geen delen van één totaal.'],
    ['De cijfers van een klas zijn aantallen per cijfer, zonder tijdsvolgorde.', 'Lijndiagram', 'Een lijn zou tussen twee cijfercategorieën ook waarden lijken te geven.'],
    ['Enkele deelnemers kozen meer dan één favoriete sport. Het doel is om het aandeel van alle deelnemers per sport te tonen.',
      'Cirkeldiagram', 'De aandelen per sport kunnen samen meer dan 100% zijn.'],
    ['De uitleentijden per boek moeten op naam terug te vinden zijn.', 'Cirkeldiagram', 'Afzonderlijke tijden zijn moeilijk uit sectoren af te lezen.'],
    ['Van twee apparaten staan het gewicht en het vermogen naast elkaar.', 'Cirkeldiagram', 'De twee grootheden hebben verschillende eenheden en vormen geen totaal.'],
    ['Een inventaris koppelt plantnamen aan de kas waarin ze staan.', 'Lijndiagram', 'Namen en locaties vormen geen volgorde op een meetschaal.'],
  ];
  const [context, verkeerd, uitleg] = kies(trek, gevallen);
  const hint = 'Kijk eerst of de vorm elke meting duidelijk kan tonen en of de gegevens samen één geheel vormen.';
  const opties = [verkeerd, 'Tabel'];
  return antwoord(variant, `${context} Welke weergave is hiervoor het minst geschikt?`,
    keuzeVeld('Minst geschikte weergave', herzien ? shuffle(opties, trek) : opties, hint), verkeerd, hint, uitleg);
});

const misleiding = kandidaat('rk.b.025', ['asafsnijding', 'verschillende-basissen', 'causaliteit'], (tier, variant, trek) => {
  if (variant === 'asafsnijding') {
    const a = 10 * trek(3, 9 + tier * 4);
    const verschil = trek(2, 5 + tier);
    const b = a + verschil;
    const hint = 'Controleer waar de verticale as begint en vergelijk de werkelijke waarden.';
    return antwoord(variant, 'De tweede staaf lijkt veel hoger. Hoe groot is het werkelijke verschil?',
      getalVeld('Verschil in aantallen', hint), verschil, hint, `De as begint bij ${a - 2}. Het werkelijke verschil is ${b} − ${a} = ${verschil}.`,
      { soort: 'staven', yLabel: 'Aantal', min: a - 2, waarden: [['Week 1', a], ['Week 2', b]] });
  }
  if (variant === 'verschillende-basissen') {
    const klein = trek(2, tier + 6);
    const groot = klein + trek(1, tier + 3);
    const aandeelA = 5 * trek(9, 14);
    const aandeelB = aandeelA - 5 * trek(1, 3);
    const a = klein * aandeelA / 5;
    const b = groot * aandeelB / 5;
    const keuzeBasis = trek(0, 1) === 1;
    const hint = 'Een percentage hangt af van de groepsgrootte. Reken eerst beide aantallen om.';
    const opties = ['Groep A', 'Groep B', 'Evenveel'];
    return antwoord(variant, keuzeBasis ? 'In welke groep ligt het percentage hoger?' : 'In welke groep is het werkelijke aantal deelnemers groter?',
      keuzeVeld('Groep', opties, keuzeBasis ? 'Vergelijk de percentages.' : hint),
      keuzeBasis || a > b ? opties[0] : a < b ? opties[1] : opties[2],
      keuzeBasis ? 'Lees de percentages af zonder de groepsgrootte te verwisselen met het aandeel.' : hint,
      keuzeBasis ? `${aandeelA}% is hoger dan ${aandeelB}%.` : `Groep A heeft ${a} deelnemers en groep B heeft ${b} deelnemers.`,
      tabellen(table('Deelname bij twee scholen', ['Groep', 'Aantal leerlingen', 'Deed mee'],
        [['A', klein * 20, aandeelA + '%'], ['B', groot * 20, aandeelB + '%']])));
  }
  const a = trek(14, 26 + tier * 3);
  const b = a + trek(2, 13);
  const [onderwerp, verandering] = kies(trek, [
    ['bezoekers van een leeshoek', 'nieuwe kussens'], ['fietsers in een straat', 'nieuwe belijning'],
    ['bezoekers van een galerie', 'langere openingstijden'],
  ]);
  const hint = 'Vraag welke andere omstandigheden veranderd kunnen zijn en wat er werkelijk is gemeten.';
  const opties = [
    'Het tweede aantal is hoger. De oorzaak volgt niet uit deze gegevens.',
    'De verandering is zeker de oorzaak van het hogere aantal.',
    'Het hogere aantal bewijst dat alle bezoekers de verandering goed vinden.',
  ];
  return antwoord(variant, `Er is geteld vóór en na ${verandering}. Welke conclusie past bij de metingen?`,
    keuzeVeld('Verantwoorde conclusie', shuffle(opties, trek), hint), opties[0], hint,
    'De tabel laat alleen de twee aantallen zien. Andere omstandigheden kunnen ook invloed hebben.',
    tabellen(table('Aantal ' + onderwerp, ['Moment', 'Aantal'], [['Vóór', a], ['Na', b]])));
});

const gewogen = kandidaat('rk.b.027', ['frequenties', 'groepen'], (tier, variant, trek, herzien) => {
  const a = trek(2, 4 + tier * 2);
  const b = a + trek(2, 5 + tier);
  const n = trek(2, 6 + tier * 2);
  const m = n + trek(1, 4 + tier);
  const derde = herzien && tier >= 4 ? [b + trek(2, 6), trek(1, m)] : null;
  const rijen = [[a, n], [b, m], ...(derde ? [derde] : [])];
  const teller = rijen.reduce((som, [waarde, gewicht]) => som + waarde * gewicht, 0);
  const noemer = rijen.reduce((som, [, gewicht]) => som + gewicht, 0);
  const gewogen = Math.round(100 * teller / noemer) / 100;
  const hint = 'Vermenigvuldig elke waarde met het aantal dat erbij hoort. Deel de som door het totale aantal.';
  const frequenties = variant === 'frequenties';
  const datasets = frequenties ? [
    ['Doelpunten per wedstrijd', 'Doelpunten', 'Wedstrijden'],
    ['Boeken per maand', 'Gelezen boeken', 'Leerlingen'],
  ] : [
    ['Twee groepen deelnemers', 'Gemiddelde tijd (min)', 'Deelnemers'],
    ['Twee groepen fietsers', 'Gemiddelde afstand (km)', 'Fietsers'],
  ];
  const [naam, soort, mensen] = kies(trek, datasets);
  const visual = tabellen(table(naam, frequenties ? [soort, mensen] : ['Groep', soort, mensen],
    frequenties ? rijen : rijen.map((rij, i) => ['ABC'[i], ...rij])));
  return antwoord(variant, 'Bereken het gemiddelde over alle waarnemingen. Rond af op twee decimalen als dat nodig is.',
    getalVeld('Gewogen gemiddelde', 'Deel door het totale aantal waarnemingen. De grootste groep weegt het zwaarst.'),
    gewogen, hint, `(${rijen.map(([waarde, gewicht]) => gewicht + ' × ' + waarde).join(' + ')}) ÷ (${rijen.map(([, gewicht]) => gewicht).join(' + ')}) ≈ ${toon(gewogen)}.`, visual);
});

const spreiding = kandidaat('rk.b.029', ['spreidingsbreedte', 'samenvatting'], (tier, variant, trek, herzien) => {
  const basis = trek(8, 24 + tier * 5);
  const uitbijter = basis + trek(14, 20 + tier * 6);
  const breed = shuffle([basis - 3, basis - 1, basis, basis + 1, uitbijter], trek);
  const smal = shuffle([basis - 2, basis - 1, basis, basis + 1, basis + 2], trek);
  const omgekeerd = herzien && trek(0, 1) === 1;
  const [a, b] = omgekeerd ? [smal, breed] : [breed, smal];
  if (herzien && tier >= 4 && trek(0, 1) === 1) {
    const verschil = trek(1, 5);
    for (let i = 0; i < b.length; i++) b[i] += verschil;
  }
  const [naam, eenheid] = kies(trek, [['Wachttijd', 'min'], ['Dagelijkse opbrengst', 'euro'], ['Afstand per rit', 'km']]);
  const visual = tabellen(table(naam, ['Meting', 'Reeks A (' + eenheid + ')', 'Reeks B (' + eenheid + ')'],
    a.map((waarde, i) => [i + 1, waarde, b[i]])));
  if (variant === 'spreidingsbreedte') {
    const eerste = trek(0, 1) === 1;
    const reeks = eerste ? a : b;
    const hint = 'Zoek de grootste en de kleinste meting in de gevraagde reeks.';
    return antwoord(variant, `Wat is de spreidingsbreedte van reeks ${eerste ? 'A' : 'B'}?`,
      getalVeld('Spreidingsbreedte in ' + eenheid, 'Trek het kleinste getal af van het grootste.'),
      Math.max(...reeks) - Math.min(...reeks), hint,
      `${Math.max(...reeks)} − ${Math.min(...reeks)} = ${Math.max(...reeks) - Math.min(...reeks)} ${eenheid}.`, visual);
  }
  if (herzien) {
    const mediaan = reeks => [...reeks].sort((x, y) => x - y)[2];
    const breedte = reeks => Math.max(...reeks) - Math.min(...reeks);
    const mediaanA = mediaan(a), mediaanB = mediaan(b);
    const breedteA = breedte(a), breedteB = breedte(b);
    const opties = [
      'De medianen zijn gelijk.','De mediaan van B is hoger.',
    ];
    const spreidingOpties = ['A heeft de grootste spreidingsbreedte.', 'B heeft de grootste spreidingsbreedte.'];
    const hint = 'Sorteer beide reeksen om de middelste waarden te vinden. Trek per reeks ook het minimum af van het maximum.';
    return {
      prompt: 'Welke samenvatting past bij de twee reeksen?',
      velden: [
        keuze('mediaan', 'Mediaan vergelijken', hint, shuffle(opties, trek)),
        keuze('spreiding', 'Spreidingsbreedte vergelijken', hint, shuffle(spreidingOpties, trek)),
      ],
      oplossingen: {mediaan: opties[Number(mediaanA !== mediaanB)], spreiding: spreidingOpties[Number(breedteA < breedteB)]},
      hints: [hint], signalen: [variant],
      uitleg: `De medianen zijn ${mediaanA} en ${mediaanB} ${eenheid}. De spreidingsbreedten zijn ${breedteA} en ${breedteB} ${eenheid}.`,
      visual,
    };
  }
  const opties = [
    'Dezelfde mediaan, maar A heeft een grotere spreidingsbreedte.',
    'Dezelfde mediaan betekent dat de reeksen evenveel spreiding hebben.',
    'Reeks B heeft de grootste spreidingsbreedte.',
  ];
  const hint = 'Zoek per reeks de middelste waarde en het verschil tussen de grootste en kleinste waarde.';
  return antwoord(variant, 'Welke samenvatting past bij de twee reeksen?',
    keuzeVeld('Samenvatting', shuffle(opties, trek), hint), opties[0], hint,
    `Beide medianen zijn ${basis}. De hoogste meting in A vergroot de spreidingsbreedte van A.`, visual);
});

export const grafiekKandidaten = [lijnmetingen, cirkeldiagram, gegevensweergave];
export const statistiekKandidaten = [misleiding, gewogen, spreiding];
