/* Presentatie Hoeken bij lijnen (wiskunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, deel) { return { lab: '../wiskunde/vlakke-figuren/hoeken-lijnen.html', stap: stap, alt: alt, hulp: hulp, deel: deel || (hulp ? undefined : '.sc-stage svg') }; };
PRESENTATIELAB.add({
  id: 'hoeken-bij-lijnen', vak: 'wiskunde', titel: 'Hoeken bij lijnen', jaren: [1, 2, 3], bank: 'hoeken-bij-lijnen', toets: 'hoeken-bij-lijnen',
  lab: ['../wiskunde/vlakke-figuren/hoeken-lijnen.html?tab=oefen', 'Oefen bij Hoeken bij lijnen'],
  omschrijving: 'Overstaande hoeken, F-hoeken en Z-hoeken: weet je één hoek, dan vind je de rest.',
  niveaus: [['gt','vmbo gl/tl','vmbo-gt'], ['hv','havo/vwo','havo']],
  leerdoelen: [{ id: 'snijden' }, { id: 'lijnen' }, { id: 'combineren' }],
  dias: [
    { ld: 'snijden', titel: 'Een schaar', stap: true, punten: ['Verder open? Dan gaan de handvatten <b>net zo ver</b> open.'],
      beeld: b('vf-snij-overstaand', 'Een schaar gaat open en dicht.', 'vf-schaar') },
    { ld: 'snijden', titel: 'Overstaande hoeken', stap: true, punten: ['Tegenover elkaar bij één snijpunt', 'Ze zijn <b>even groot</b>.'],
      beeld: b('vf-snij-overstaand', 'Twee snijdende lijnen met twee overstaande hoeken van 65 graden.') },
    { ld: 'snijden', titel: 'Een gestrekte hoek', stap: true, punten: ['Naast elkaar op een rechte lijn', 'Samen <b>180°</b>'],
      beeld: b('vf-snij-gestrekt', 'Hoeken van 65 en 115 graden naast elkaar op een rechte lijn.') },
    { ld: 'snijden', titel: 'Eén hoek weten is genoeg', stap: true, tekst: 'Eén hoek is 65°.', som: [['Overstaand: 65°', '', ''], ['Ernaast: 180° − 65° = 115°', '', ''], ['Overstaand daarvan: <b>115°</b>', '', '']] },
    { ld: 'snijden', bankvraag: 'bij5' },
    { ld: 'lijnen', titel: 'Schuif langs de snijlijn', stap: true, punten: ['Past de hoek precies?', 'Dan zijn het <b>F-hoeken</b>.'],
      beeld: b('vf-snij-f', 'Een hoek schuift langs de snijlijn naar de andere evenwijdige lijn.', 'vf-fschuif') },
    { ld: 'lijnen', titel: 'F-hoeken', stap: true, punten: ['Op dezelfde plek bij elk snijpunt', 'Ze zijn <b>even groot</b>.'],
      beeld: b('vf-snij-f', 'Twee evenwijdige lijnen met een snijlijn en twee F-hoeken van 115 graden.') },
    { ld: 'lijnen', titel: 'Draai een halve slag', stap: true, punten: ['De hoek past op de andere hoek: <b>Z-hoeken</b>.'],
      beeld: b('vf-snij-z', 'Een hoek draait een halve slag om het midden van de snijlijn.', 'vf-zdraai') },
    { ld: 'lijnen', titel: 'Z-hoeken', stap: true, punten: ['Tussen de lijnen, elk aan een andere kant', 'Ze zijn <b>even groot</b>.'],
      beeld: b('vf-snij-z', 'Twee evenwijdige lijnen met een snijlijn en twee Z-hoeken van 65 graden.') },
    { ld: 'lijnen', titel: 'Let op de pijltjes', stap: true, punten: ['Niet evenwijdig? Dan zijn de hoeken <b>niet</b> gelijk.'],
      beeld: b('vf-snij-f', 'Eén van de twee lijnen kantelt. De hoeken zijn dan niet meer gelijk.', 'vf-scheef') },
    { ld: 'lijnen', bankvraag: 'hoe4' },
    { ld: 'combineren', titel: 'Een lijn door C', stap: true, punten: ['Evenwijdig aan AB', 'Twee keer <b>Z-hoeken</b>'],
      beeld: b('vf-snij-combi', 'Driehoek ABC met een lijn door C evenwijdig aan AB. De hoeken bij C zijn samen 180 graden.') },
    { ld: 'combineren', titel: 'Waarom 180°?', stap: true, punten: ['Bij C liggen alle <b>drie</b> de hoeken naast elkaar.', '60° + 70° + 50° = 180°'] },
    { ld: 'combineren', titel: 'Zo zoek je een hoek', stap: true, tabel: { kop: ['Wat zie je?', 'Gebruik'], rijen: [['hetzelfde snijpunt', 'overstaande of gestrekte hoek'], ['evenwijdige lijnen', 'F-hoeken of Z-hoeken'], ['driehoek met twee bekende hoeken', 'hoekensom 180°']] } },
    { ld: 'combineren', titel: 'Combineren', stap: true, tekst: 'AB en de lijn door C zijn evenwijdig, ∠A = 50° en ∠B = 60°.', som: [['Links bij C: 50°', '', 'Z-hoeken.'], ['Rechts bij C: 60°', '', 'Z-hoeken.'], ['∠C = 180° − 50° − 60° = <b>70°</b>', '', 'Samen een gestrekte hoek.']] },
    { ld: 'combineren', bankvraag: 'bij9' },
  ]
});
})();
