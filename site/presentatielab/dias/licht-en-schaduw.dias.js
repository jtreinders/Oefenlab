/* Presentatie Licht en schaduw (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'licht-en-schaduw') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'licht-en-schaduw', vak: 'natuurkunde', titel: 'Licht en schaduw', jaren: [1, 2, 3], bank: 'licht-en-schaduw', toets: 'licht-en-schaduw',
  lab: ['../natuurkunde/licht-en-schaduw/index.html?tab=oefen', 'Oefen bij Licht en schaduw'],
  omschrijving: 'Hoe je iets ziet, hoe een schaduw ontstaat en verandert, kernschaduw en halfschaduw, de spiegelwet en het spiegelbeeld. Met de bewegende beelden uit het lab.',
  niveaus: [['bb', 'vmbo basis', 'vmbo-bk'], ['kb', 'vmbo kader', 'vmbo-kgt'], ['gt', 'vmbo gl/tl', 'vmbo-gt']],
  leerdoelen: [{ id: 'bron' }, { id: 'schaduw' }, { id: 'half' }, { id: 'spiegelwet' }, { id: 'beeld' }],
  dias: [
    { ld: 'bron', titel: 'Hoe zie je iets?', stap: true, punten: ['Een <b>lichtbron</b> maakt zelf licht: de zon, een vlam, een lamp.', 'Een boek maakt geen licht. Het <b>kaatst</b> licht terug.', 'Er moet licht <b>in je oog</b> komen.'],
      beeld: b('zien', 'Licht gaat van een lamp naar een boek en dan naar een oog.') },
    { ld: 'bron', titel: 'In het donker', stap: true, punten: ['Geen lamp: er komt geen licht in je oog.', 'Je ziet dan <b>niets</b>, ook geen wit papier.', 'Lamp aan: je ziet alles weer.'],
      beeld: b('zien', 'Een donkere kamer. Met een lamp aan komt er licht in het oog.', 'ls-kamer') },
    { ld: 'bron', bankvraag: 'bij2' },

    { ld: 'schaduw', titel: 'Licht gaat rechtdoor', stap: true, punten: ['Een <b>lichtstraal</b> teken je als een rechte lijn.', 'Een voorwerp houdt licht tegen.', 'Erachter is het donker: de <b>schaduw</b>.', 'Teken de twee stralen die er <b>net langs</b> gaan.'],
      beeld: b('rechtdoor', 'Een lampje, een voorwerp en een scherm. Twee stralen langs het voorwerp geven de rand van de schaduw.') },
    { ld: 'schaduw', titel: 'Net als onder een paraplu', stap: true, punten: ['Regen valt recht naar beneden.', 'Onder de paraplu blijft het <b>droog</b>.', 'Achter een voorwerp blijft het <b>donker</b>.'],
      beeld: b('rechtdoor', 'Regen valt op een paraplu. Eronder blijft het droog.', 'ls-paraplu') },
    { ld: 'schaduw', titel: 'Grote en kleine schaduw', stap: true, punten: ['Dicht bij de <b>lamp</b>: grote schaduw.', 'Dicht bij het <b>scherm</b>: bijna even groot als het voorwerp.'],
      beeld: b('groter', 'Een voorwerp schuift naar de lamp toe. De schaduw wordt groter.') },
    { ld: 'schaduw', titel: 'Een reuzenhand', stap: true, punten: ['Houd je hand vlak voor een lampje.', 'Loop daarna naar de muur.', 'Wat doet de schaduw?'],
      beeld: b('groter', 'Een hand vlak voor een lampje geeft een enorme schaduw. Bij de muur is de schaduw klein.', 'ls-hand') },
    { ld: 'schaduw', lv: ['kb', 'gt'], titel: 'De schaduw berekenen', tekst: 'Een poppetje van 6 cm staat 25 cm van het lampje. De muur staat op 100 cm.', stap: true,
      som: [['100 : 25 = 4', '', 'De muur is 4 keer zo ver weg.'], ['4 · 6 = 24 cm', '', 'De schaduw is 4 keer zo hoog.']],
      beeld: b('berekenen', 'De stralen vormen een driehoek. Twee keer zo ver weg is hij twee keer zo hoog.', 'ls-driehoek') },
    { ld: 'schaduw', bankvraag: 'bij3' },

    { ld: 'half', titel: 'Twee lampen', stap: true, punten: ['<b>Kernschaduw</b>: van geen enkele lamp komt licht.', '<b>Halfschaduw</b>: van één lamp komt nog licht.'],
      beeld: b('halfschaduw', 'Twee lampen schijnen op een voorwerp. Op het scherm zie je kernschaduw en halfschaduw.') },
    { ld: 'half', titel: 'De mier op het scherm', stap: true, punten: ['Kijk terug naar de lampen.', 'Zie je er <b>geen</b>? Kernschaduw.', 'Zie je er <b>één</b>? Halfschaduw.', 'Zie je er <b>twee</b>? Geen schaduw.'],
      beeld: b('halfschaduw', 'Een mier loopt over het scherm. Ze ziet twee lampen, één lamp of geen lamp.', 'ls-mier') },
    { ld: 'half', titel: 'Een grote lamp', stap: true, punten: ['Een grote lamp is net als heel veel kleine lampjes.', 'De schaduw krijgt een <b>wazige rand</b>.', 'Ook de zon is een grote lamp.'],
      beeld: b('grote-lamp', 'Een grote lamp geeft een schaduw met een wazige rand.') },
    { ld: 'half', titel: 'De grootste schaduw: een zonsverduistering', stap: true, punten: ['De maan staat tussen de zon en de aarde.', 'In de <b>kernschaduw</b> is de zon helemaal weg.', 'In de <b>halfschaduw</b> mist er een hap.'],
      beeld: b('grote-lamp', 'De maan staat tussen zon en aarde. Op de aarde valt een kernschaduw met een halfschaduw eromheen.', 'ls-eclips') },
    { ld: 'half', bankvraag: 'ls08' },

    { ld: 'spiegelwet', titel: 'De spiegelwet', stap: true, punten: ['Teken eerst de <b>normaal</b>: loodrecht op de spiegel.', 'Meet de hoeken <b>vanaf de normaal</b>.', 'hoek van inval = hoek van terugkaatsing: <b>i = t</b>'],
      beeld: b('spiegelwet', 'Een lichtstraal kaatst op een spiegel. De hoeken met de normaal zijn gelijk.') },
    { ld: 'spiegelwet', titel: 'Net als een bal tegen de band', stap: true, punten: ['Een bal stuit even schuin weg als hij aankomt.', 'Licht op een spiegel doet dat ook.'],
      beeld: b('spiegelwet', 'Een bal stuit tegen de band en gaat onder dezelfde hoek weer weg.', 'licht-stuiterbal') },
    { ld: 'spiegelwet', bankvraag: 'ls11' },

    { ld: 'beeld', titel: 'Het spiegelbeeld', stap: true, punten: ['Het licht lijkt van <b>achter</b> de spiegel te komen.', 'Het beeld is <b>even groot</b>.', 'Het ligt <b>even ver</b> achter de spiegel.', 'Achter de spiegel teken je <b>stippellijnen</b>.'],
      beeld: b('spiegelbeeld', 'Een voorwerp voor een spiegel en het spiegelbeeld even ver erachter.') },
    { ld: 'beeld', titel: 'Je hersenen worden gefopt', stap: true, punten: ['Het licht kaatst in de spiegel naar je oog.', 'Je hersenen trekken de straal <b>rechtdoor</b>.', 'Daar lijkt de vlag te staan.'],
      beeld: b('spiegelbeeld', 'Licht van een vlag kaatst in de spiegel naar je oog. De verlenging wijst naar het spiegelbeeld.', 'ls-vlag') },
    { ld: 'beeld', lv: ['kb', 'gt'], titel: 'Wat zie je in de spiegel?', stap: true, punten: ['Het <b>gezichtsveld</b> is alles wat je via de spiegel ziet.', 'Het werkt als een raam.', 'Dichterbij zie je <b>meer</b>.'],
      beeld: b('gezichtsveld', 'Iemand voor een raam. Dichtbij ziet hij een groot stuk van de straat, verder weg een klein stuk.', 'ls-raam') },
    { ld: 'beeld', bankvraag: 'bij10' }
  ]
});
})();
