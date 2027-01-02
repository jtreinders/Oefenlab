/* Presentatie Lenzen (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'lenzenlab') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
var KT = ['kb', 'gt'];
PRESENTATIELAB.add({
  id: 'lenzen', vak: 'natuurkunde', titel: 'Lenzen', jaren: [2, 3, 4], bank: 'lenzen', toets: 'lenzen',
  lab: ['../natuurkunde/lenzenlab/index.html?tab=oefen', 'Oefen bij Lenzen'],
  omschrijving: 'Bolle en holle lenzen, het beeld van camera, beamer en loep, stralen tekenen, vergroting, de lenzenformule, het oog en de bril. Met de bewegende beelden uit het lab.',
  niveaus: [['bb', 'vmbo basis', 'vmbo-bk'], ['kb', 'vmbo kader', 'vmbo-kgt'], ['gt', 'vmbo gl/tl', 'vmbo-gt']],
  leerdoelen: [{ id: 'bolhol' }, { id: 'beeld' }, { id: 'stralen' }, { id: 'vergroting' }, { id: 'formule' }, { id: 'oog' }],
  dias: [
    { ld: 'bolhol', titel: 'Licht breekt bij een lens', stap: true, punten: ['Een lens is een stuk glas met een <b>gebogen</b> kant.', 'Licht verandert erin van richting.', 'Dat heet <b>breken</b>.'],
      beeld: b('lz-breken', 'Lichtstralen veranderen van richting in een lens.') },
    { ld: 'bolhol', titel: 'De bolle lens', stap: true, punten: ['In het midden <b>dikker</b>.', 'Evenwijdige stralen komen samen in het <b>brandpunt F</b>.', 'De afstand van lens tot F is de <b>brandpuntsafstand f</b>.'],
      beeld: b('lz-bol', 'Evenwijdige stralen komen achter een bolle lens samen in het brandpunt.') },
    { ld: 'bolhol', titel: 'Een vergrootglas in de zon', stap: true, punten: ['Het zonlicht komt samen in één klein vlekje.', 'Daar wordt het <b>heel heet</b>.', 'De afstand tot het papier is dan f.'],
      beeld: b('lz-bol', 'Zonlicht valt door een vergrootglas op papier en komt samen in een klein vlekje.', 'lz-zon') },
    { ld: 'bolhol', titel: 'De holle lens', stap: true, punten: ['In het midden <b>dunner</b>.', 'Evenwijdige stralen gaan <b>uit elkaar</b>.', 'Ze lijken uit het brandpunt vóór de lens te komen.'],
      beeld: b('lz-hol', 'Evenwijdige stralen waaieren uit achter een holle lens.') },
    { ld: 'bolhol', bankvraag: 'bij1' },

    { ld: 'beeld', titel: 'Een beeld op het scherm', stap: true, punten: ['Licht uit één punt komt achter de lens weer samen.', 'Zet daar een scherm: het beeld is <b>scherp</b>.', 'Het staat <b>ondersteboven</b>.'],
      beeld: b('lz-scherm', 'Een lamp met een pijl, een lens en een scherm met een scherp, omgekeerd beeld.') },
    { ld: 'beeld', titel: 'De camera: kleiner', stap: true, punten: ['Het voorwerp staat <b>ver weg</b>: verder dan 2F.', 'Het beeld is <b>kleiner</b> en omgekeerd.'],
      beeld: b('lz-ver', 'Het voorwerp staat verder dan 2F. Het beeld is kleiner en omgekeerd.') },
    { ld: 'beeld', titel: 'De beamer: groter', stap: true, punten: ['Het voorwerp staat tussen <b>F en 2F</b>.', 'Het beeld is <b>groter</b> en omgekeerd.'],
      beeld: b('lz-tussen', 'Het voorwerp staat tussen F en 2F. Het beeld is groter en omgekeerd.') },
    { ld: 'beeld', titel: 'De loep', stap: true, punten: ['Het voorwerp staat <b>binnen F</b>.', 'Er komt geen beeld op een scherm.', 'Door de lens zie je het <b>groter en rechtop</b>.', 'Zo’n beeld heet <b>virtueel</b>.'],
      beeld: b('lz-loep', 'Het voorwerp staat binnen het brandpunt. Het virtuele beeld is groter en rechtop.') },
    { ld: 'beeld', bankvraag: 'lz04' },

    { ld: 'stralen', lv: KT, titel: 'Drie bijzondere stralen', stap: true, genummerd: true, punten: ['Door het <b>midden</b>: gaat rechtdoor.', '<b>Evenwijdig</b>: gaat door F.', 'Door <b>F</b>: gaat evenwijdig verder.', 'Op het snijpunt ligt het beeld. <b>Twee</b> stralen zijn genoeg.'],
      beeld: b('lz-stralen', 'De drie bijzondere stralen door een lens. Ze snijden elkaar in het beeldpunt.') },
    { ld: 'stralen', lv: KT, bankvraag: 'lz09' },

    { ld: 'vergroting', titel: 'Vergroting', stap: true, punten: ['<b>N = beeldgrootte : voorwerpsgrootte</b>', 'N groter dan 1: het beeld is groter.', 'N kleiner dan 1: het beeld is kleiner.'],
      beeld: b('lz-vergroting', 'Een pasfoto van 5 cm past vier keer op een poster van 20 cm.', 'lz-passen') },
    { ld: 'vergroting', titel: 'Een toren op een foto', tekst: 'Een toren van 24 m is op de foto 8 cm hoog.', stap: true,
      som: [['24 m = 2400 cm', '', 'Eerst dezelfde eenheid.'], ['N = 8 : 2400', '', 'Beeld gedeeld door voorwerp.'], ['N = 0,0033', '', 'Veel kleiner dan 1.']],
      beeld: b('lz-gebouw', 'Een toren van 24 meter en een foto waarop hij 8 centimeter hoog is.') },
    { ld: 'vergroting', bankvraag: 'lz10' },

    { ld: 'formule', lv: KT, titel: 'De lenzenformule', stap: true, punten: ['<b>1/f = 1/v + 1/b</b>', 'v = afstand van voorwerp tot lens', 'b = afstand van beeld tot lens'],
      beeld: b('lz-formule', 'Een lens met de voorwerpsafstand, de beeldafstand en de brandpuntsafstand.') },
    { ld: 'formule', lv: KT, titel: 'Voorbeeld: waar komt het scherm?', tekst: 'v = 30 cm en f = 20 cm.', stap: true,
      som: [['1/b = 1/f − 1/v', '', 'Zet de formule om.'], ['1/b = 1/20 − 1/30', '', 'Vul in.'], ['1/b = 0,01667', '', 'Nog niet klaar.'], ['b = 1 : 0,01667 = 60 cm', '', 'Draai de breuk om.']] },
    { ld: 'formule', lv: KT, bankvraag: 'lz14' },

    { ld: 'oog', titel: 'Het oog is een camera', stap: true, punten: ['De <b>ooglens</b> maakt een beeld op het <b>netvlies</b>.', 'De <b>iris</b> regelt hoeveel licht er binnenkomt.', 'Dichtbij kijken: de lens wordt <b>boller</b>.', 'Dat heet <b>accommoderen</b>.'],
      beeld: b('lz-oog', 'Een oog kijkt eerst ver weg en dan dichtbij. De ooglens wordt boller.', 'lz-oog') },
    { ld: 'oog', titel: 'Bijziend en verziend', stap: true, punten: ['<b>Bijziend</b>: ver weg is wazig.', 'Het beeld valt vóór het netvlies: bril met <b>holle</b> glazen.', '<b>Verziend</b>: dichtbij is wazig.', 'Het beeld valt erachter: <b>bolle</b> glazen.'],
      beeld: b('lz-bril', 'Een bijziend oog. Een holle bril schuift het beeld naar het netvlies.') },
    { ld: 'oog', bankvraag: 'lz17' }
  ]
});
})();
