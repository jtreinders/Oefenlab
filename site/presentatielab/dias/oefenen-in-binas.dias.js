/* Presentatie Oefenen in Binas (natuurkunde, vmbo en havo/vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/oefenen-in-binas/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'oefenen-in-binas', vak: 'natuurkunde', titel: 'Oefenen in Binas', jaren: [3, 4], bank: 'oefenen-in-binas', toets: 'oefenen-in-binas',
  lab: ['../natuurkunde/oefenen-in-binas/index.html?tab=oefen', 'Oefen met je eigen Binas'],
  omschrijving: 'Snel zoeken in Binas: grootheden, voorvoegsels, stoffen, constanten en formules. Leerlingen hebben hun eigen Binas erbij. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo-basis', 'vmbo basis', 'vmbo-bk'], ['vmbo-kgt', 'vmbo kader en gl/tl', 'vmbo-kgt'], ['havo', 'havo/vwo', 'havo']],
  leerdoelen: [{ id: 'eenheden' }, { id: 'voorvoegsels' }, { id: 'stoffen' }, { id: 'constanten' }, { id: 'formules' }],
  dias: [
    { ld: 'eenheden', titel: 'Wat zoek je?', stap: true, punten: ['Bedenk eerst <b>twee zoekwoorden</b>.', 'Welke <b>stof</b> of welk voorwerp?', 'Welke <b>grootheid</b>: kookpunt, dichtheid, kracht?'],
      beeld: b('bi-zoekwoord', 'Uit een vraag worden twee zoekwoorden gehaald: de stof en de grootheid.', 'bi-woorden') },
    { ld: 'eenheden', titel: 'Grootheid, symbool, eenheid', stap: true, tabel: { kop: ['Grootheid', 'Symbool', 'Eenheid'], rijen: [['kracht', 'F', 'newton (N)'], ['energie', 'E', 'joule (J)'], ['vermogen', 'P', 'watt (W)'], ['snelheid', 'v', 'meter per seconde (m/s)']] }, na: 'Let op: W is een <b>eenheid</b> (watt), maar ook het <b>symbool</b> voor arbeid.' },
    { ld: 'eenheden', bankvraag: 'bi05' },

    { ld: 'voorvoegsels', titel: 'Kilo, milli, mega', stap: true, tabel: { kop: ['Voorvoegsel', 'Betekent', 'Voorbeeld'], rijen: [['mega (M)', '× 1 000 000', '2 MW = 2 000 000 W'], ['kilo (k)', '× 1000', '3 kg = 3000 g'], ['milli (m)', ': 1000', '40 mA = 0,040 A']] } },
    { ld: 'voorvoegsels', titel: 'Let op de hoofdletter', stap: true, punten: ['<b>M</b> is mega: een miljoen keer.', '<b>m</b> is milli: een duizendste.', '5 MW is dus een miljard keer zoveel als 5 mW.', 'Twijfel je? Zoek de tabel op in Binas.'] },
    { ld: 'voorvoegsels', bankvraag: 'bi10' },

    { ld: 'stoffen', titel: 'De goede tabel', stap: true, punten: ['Voorin: de <b>inhoudsopgave</b>.', 'Achterin: het <b>register</b>, op alfabet.', 'Bij het woord staat het nummer van de tabel.'],
      beeld: b('bi-tabel', 'Een vinger loopt langs de woorden in het register en stopt bij kookpunt.', 'bi-register') },
    { ld: 'stoffen', titel: 'Lezen als zeeslag', stap: true, punten: ['Zoek de <b>rij</b> van de stof.', 'Zoek de <b>kolom</b> van de grootheid.', 'Waar ze kruisen, staat het antwoord.'],
      beeld: b('bi-regel', 'Zeeslag: ga langs rij 3 en omlaag langs kolom C. Waar ze kruisen, staat het antwoord.', 'bi-zeeslag') },
    { ld: 'stoffen', titel: 'Kijk in de kolomkop', stap: true, punten: ['Daar staat de <b>eenheid</b>.', 'Soms ook een factor, zoals 10³.', 'Vermenigvuldig het getal dan met die factor.'],
      beeld: b('bi-antwoord', 'Een prijslijst waarin duizend euro in de kop staat. Van 300 wordt 300 000 euro.', 'bi-factor') },
    { ld: 'stoffen', bankvraag: 'bi15' },

    { ld: 'constanten', titel: 'Getallen die vastliggen', stap: true, tabel: { kop: ['Constante', 'Symbool', 'Ongeveer'], rijen: [['valversnelling in Nederland', 'g', '9,81 m/s²'], ['lichtsnelheid', 'c', '300 000 000 m/s'], ['geluid in lucht (20 °C)', 'v', '343 m/s']] } },
    { ld: 'constanten', titel: 'Hoe ver weg is het onweer?', stap: true, punten: ['Het <b>licht</b> zie je meteen.', 'Het <b>geluid</b> doet 343 m per seconde.', '3 seconden tussen flits en donder?', 'Dan is het ongeveer <b>1 km</b> ver.'],
      foto: { src: '../natuurkunde/wolken-en-onweer/foto/bliksem.webp', w: 960, h: 646, alt: 'Een vertakte bliksemflits boven een stad in de nacht.', bron: 'Foto: C. Clark, NOAA, <a href="https://commons.wikimedia.org/wiki/File:Lightning_NOAA.jpg">Wikimedia Commons</a>, publiek domein' } },
    { ld: 'constanten', bankvraag: 'bij3' },

    { ld: 'formules', titel: 'Een formule zoeken', stap: true, punten: ['Welke grootheden <b>ken</b> je?', 'Welke grootheid <b>zoek</b> je?', 'Kies de formule met precies die letters.', 'Weet je een letter niet? Zoek hem bij de grootheden.'] },
    { ld: 'formules', titel: 'Controleer met de eenheden', stap: true, tekst: 'Je kent de afstand en de tijd. Je zoekt de snelheid in m/s.', som: [['v = s · t', '', 'Dat geeft m · s. Dat klopt niet.'], ['v = s : t', '', 'Dat geeft m/s. Dat klopt.']] },
    { ld: 'formules', bankvraag: 'bi26' },
  ]
});
})();
