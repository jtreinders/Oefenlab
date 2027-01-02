/* Presentatie Drijven en vloeistofdruk (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'drijvenlab') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
var KT = ['kb', 'gt'];
PRESENTATIELAB.add({
  id: 'drijven-en-vloeistofdruk', vak: 'natuurkunde', titel: 'Drijven en vloeistofdruk', jaren: [2, 3, 4], bank: 'drijven-en-vloeistofdruk', toets: 'drijven-en-vloeistofdruk',
  lab: ['../natuurkunde/drijvenlab/index.html?tab=oefen', 'Oefen bij Drijven en vloeistofdruk'],
  omschrijving: 'Dichtheid, drijven, zweven en zinken, hoe diep een schip ligt, de duikboot en de druk onder water. Met de bewegende beelden uit het lab.',
  niveaus: [['bb', 'vmbo basis', 'vmbo-bk'], ['kb', 'vmbo kader', 'vmbo-kgt'], ['gt', 'vmbo gl/tl', 'vmbo-gt']],
  leerdoelen: [{ id: 'dichtheid' }, { id: 'drijven' }, { id: 'diep' }, { id: 'duikboot' }, { id: 'druk' }, { id: 'kracht' }],
  dias: [
    { ld: 'dichtheid', titel: 'Dichtheid', stap: true, punten: ['Hoeveel gram weegt <b>1 cm³</b> van een stof?', '<b>ρ = m : V</b>', 'Water: <b>1,00 g/cm³</b>', 'IJzer: <b>7,87 g/cm³</b>'],
      beeld: b('dichtheid', 'Een kubusje water en een kubusje ijzer op een weegschaal. Het ijzer is veel zwaarder.', 'dv-wegen') },
    { ld: 'dichtheid', titel: 'Een steen in een maatglas', tekst: 'Een steen van 75 g. Het water stijgt van 60 naar 90 mL.', stap: true,
      som: [['V = 90 − 60 = 30 mL', '', '30 mL is 30 cm³.'], ['ρ = 75 : 30', '', 'Massa gedeeld door volume.'], ['ρ = 2,5 g/cm³', '', 'Meer dan water: hij zinkt.']] },
    { ld: 'dichtheid', bankvraag: 'dv02' },

    { ld: 'drijven', titel: 'Drijven, zweven of zinken', stap: true, punten: ['Dichtheid <b>kleiner</b> dan water: <b>drijven</b>.', '<b>Even groot</b>: <b>zweven</b>.', '<b>Groter</b>: <b>zinken</b>.'],
      beeld: b('drijven-zweven-zinken', 'Een blok in een bak water met de krachten erbij.') },
    { ld: 'drijven', titel: 'Twee krachten', stap: true, punten: ['De <b>zwaartekracht</b> trekt omlaag.', 'De <b>opwaartse kracht</b> duwt omhoog.', 'Ligt het blok stil in het water? Dan zijn ze <b>even groot</b>.'],
      beeld: b('drijven-zweven-zinken', 'Touwtrekken met even grote krachten, en een blok in water met een pijl omhoog en een pijl omlaag.', 'dv-touw') },
    { ld: 'drijven', bankvraag: 'dv09' },

    { ld: 'diep', titel: 'Hoe diep ligt het?', stap: true, punten: ['Dichtheid 0,50: de <b>helft</b> onder water.', 'Dichtheid 0,75: <b>driekwart</b> onder water.', 'IJs, 0,92: bijna <b>helemaal</b> onder water.'],
      beeld: b('hoe-diep', 'Een blok met dichtheid 0,50 ligt voor de helft onder water, met 0,75 voor driekwart.', 'dv-helft') },
    { ld: 'diep', titel: 'Drijven in de Dode Zee', stap: true, punten: ['Zout water heeft een <b>grotere</b> dichtheid.', 'Je ligt dan hoger in het water.', 'Ook een schip ligt op zee hoger dan op een rivier.'],
      beeld: b('zout-water', 'In gewoon water ligt iemand bijna helemaal onder. In de Dode Zee drijft hij hoog op het water.', 'dv-dodezee') },
    { ld: 'diep', bankvraag: 'bij4' },

    { ld: 'duikboot', titel: 'De duikboot', stap: true, punten: ['<b>Dalen</b>: water in de ballasttank.', 'De gemiddelde dichtheid wordt groter.', '<b>Stijgen</b>: lucht erin, water eruit.', '<b>Zweven</b>: even grote dichtheid als het water.'],
      beeld: b('duikboot', 'Een duikboot met een tank. De tank loopt vol water en de boot zakt. Met perslucht stijgt hij weer.', 'dv-tank') },
    { ld: 'duikboot', bankvraag: 'dv13' },

    { ld: 'druk', titel: 'Dieper is meer druk', stap: true, punten: ['Boven je ligt steeds <b>meer water</b>.', 'Het onderste gaatje spuit het <b>verst</b>.', 'Alleen de <b>diepte</b> telt, niet hoe groot het meer is.'],
      beeld: b('druk-diepte', 'Een bak water met drie gaatjes boven elkaar. Uit het onderste gaatje spuit het water het verst.') },
    { ld: 'druk', titel: 'Net een stapel boeken', stap: true, punten: ['Eén boek op je hand: weinig druk.', 'Tien boeken: <b>veel</b> druk.', 'Zo drukt ook al het water boven je.'],
      beeld: b('druk-diepte', 'Water in lagen, als een stapel boeken. Onderaan is de druk het grootst.', 'dv-boeken') },
    { ld: 'druk', lv: KT, titel: 'De druk berekenen', stap: true, punten: ['<b>p = ρ · g · h</b>', 'ρ in kg/m³, g = 10 m/s², h in m', '4 m diep: 1000 · 10 · 4 = <b>40 000 Pa</b>'],
      beeld: b('druk-berekenen', 'Een meetlat onder water. Per meter diepte komt er 10 000 pascal bij.', 'dv-diepte') },
    { ld: 'druk', bankvraag: 'dv18' },

    { ld: 'kracht', titel: 'Van druk naar kracht', stap: true, punten: ['Meer druk: <b>meer</b> kracht.', 'Groter oppervlak: <b>meer</b> kracht.', '<b>F = p · A</b>'],
      som: [['F = 3 · 400', '', '3 N op elke cm², luik van 400 cm².'], ['F = 1200 N', '', 'Alsof er 120 kg op ligt.']] },
    { ld: 'kracht', lv: KT, titel: 'De kracht op een luik', stap: true, punten: ['Druk: 20 000 Pa, dus 20 000 N op elke m².', 'Het luik is 0,5 m².', 'F = 20 000 · 0,5 = <b>10 000 N</b>'],
      beeld: b('kracht-druk', 'Op elke vierkante meter drukt 20 000 newton. Op een luik van een halve vierkante meter werkt 10 000 newton.', 'dv-luik') },
    { ld: 'kracht', bankvraag: 'bij10' }
  ]
});
})();
