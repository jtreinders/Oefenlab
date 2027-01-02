/* Presentatie Schaal van het heelal (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'schaal-universum') + '/index.html', stap: stap, alt: alt, hulp: hulp, wacht: 3000 }; };   /* wacht: de 3D-beelden hebben tijd nodig voor het plaatje in PowerPoint */
PRESENTATIELAB.add({
  id: 'schaal-van-het-heelal', vak: 'natuurkunde', titel: 'Schaal van het heelal', jaren: [1, 2, 3, 4], bank: 'schaal-van-het-heelal', toets: 'schaal-van-het-heelal',
  lab: ['../natuurkunde/schaal-universum/index.html?tab=oefen', 'Oefen bij Schaal van het heelal'],
  omschrijving: 'Van de aarde tot de rand van het waarneembare heelal: volgorde van groot naar klein, het lichtjaar en rekenen met schaal.',
  niveaus: [['vmbo', 'vmbo', 'vmbo-kgt']],
  leerdoelen: [{ id: 'volgorde' }, { id: 'licht' }, { id: 'schaal' }],
  dias: [
    { ld: 'volgorde', titel: 'Steeds groter', stap: true, genummerd: true, punten: ['Aarde', 'Zon', 'Zonnestelsel', 'Melkweg', 'Het waarneembare heelal'],
      beeld: b('st-volgorde', 'Het zonnestelsel in 3D, met de banen van de planeten om de zon.', '', 'heelallab') },
    { ld: 'volgorde', titel: 'Hoe groot is de zon?', stap: true, punten: ['De zon is <b>109 keer</b> zo breed als de aarde.', 'Is de zon een voetbal?', 'Dan is de aarde een peperkorrel.'],
      beeld: b('su-zon', 'De zon is een voetbal. De aarde is dan een peperkorrel van 2 millimeter.', 'su-voetbal') },
    { ld: 'volgorde', titel: 'De Melkweg', stap: true, punten: ['Ons <b>sterrenstelsel</b>, met 100 tot 400 miljard sterren.', 'Ongeveer <b>100 000 lichtjaar</b> breed.', 'Wij wonen in een spiraalarm.'],
      beeld: b('ba-stelsel', 'De Melkweg van boven, een spiraal. Een gele stip laat zien waar de zon staat.', '', 'heelallab') },
    { ld: 'volgorde', titel: 'Een munt en een land', stap: true, punten: ['Is het zonnestelsel zo groot als een <b>munt</b>?', 'Dan is de Melkweg zo breed als van <b>Nederland naar Zuid-Spanje</b>.'],
      beeld: b('su-melkweg', 'Een munt is het zonnestelsel. De Melkweg is dan enorm veel groter.', 'su-munt') },
    { ld: 'volgorde', titel: 'De buren van de Melkweg', stap: true, punten: ['<b>Andromeda</b> staat op 2,5 miljoen lichtjaar.', 'Samen met kleinere stelsels: de <b>Lokale Groep</b>.', 'Daarbuiten zijn nog honderden miljarden stelsels.'],
      beeld: b('ba-andere', 'De Melkweg met zijn buren: de Magelhaense Wolken, Andromeda en de Driehoeknevel.', '', 'heelallab') },
    { ld: 'volgorde', bankvraag: 'su05' },

    { ld: 'licht', titel: 'Licht heeft tijd nodig', stap: true, punten: ['Licht legt <b>300 000 km per seconde</b> af.', 'Van de maan: 1,3 seconde.', 'Van de zon: <b>8 minuten</b>.'],
      beeld: b('su-rand', 'Een radiobericht reist van de aarde naar een ruimtesonde. Dat duurt bijna een dag.', 'su-bericht') },
    { ld: 'licht', titel: 'Het lichtjaar', stap: true, punten: ['De <b>afstand</b> die licht in één jaar aflegt.', 'Ruim 9 biljoen km.', 'De naaste ster staat op <b>4,2 lichtjaar</b>.'],
      beeld: b('su-ster', 'Twee voetballen op een wereldbol, 6300 kilometer uit elkaar.', 'su-oceaan') },
    { ld: 'licht', titel: 'Ver kijken is terugkijken', stap: true, punten: ['Een ansichtkaart is drie weken onderweg: je leest <b>oud nieuws</b>.', 'Licht van een ster op 100 lichtjaar is 100 jaar oud.', 'Je ziet de ster dus zoals hij <b>toen</b> was.'],
      beeld: b('su-heelal', 'Een ansichtkaart is drie weken onderweg. Wat je leest is oud nieuws.', 'su-kaart') },
    { ld: 'licht', bankvraag: 'su09' },

    { ld: 'schaal', titel: 'Een schaalmodel', stap: true, punten: ['Maak alles <b>even veel keer</b> kleiner.', 'Ook de <b>afstanden</b>.', 'Zon: een voetbal. Aarde: een peperkorrel, 24 meter verderop.'],
      beeld: b('su-stelsel', 'De voetbal ligt op straat. De peperkorrel ligt 24 meter verderop.', 'su-straat') },
    { ld: 'schaal', titel: 'Rekenen met een model', stap: true, tekst: 'De aarde is een knikker van 1 cm. De afstand tot de zon is ongeveer 11 700 keer de breedte van de aarde.', som: [['11 700 · 1 cm', '', 'Maal de breedte van de knikker.'], ['= 11 700 cm', '', 'Zo ver ligt de zon in het model.'], ['= 117 m', '', 'Deel door 100.']] },
    { ld: 'schaal', titel: 'Steeds tien keer groter', stap: true, punten: ['Bij elke stap zoom je <b>10 keer</b> verder uit.', '1 m → 10 m → 100 m → 1000 m', 'Na 27 stappen zie je bijna het hele heelal.'],
      beeld: b('su-aarde', 'Een vliegtuig vliegt om de aarde heen. Na 40 uur is het rond.', 'su-vlucht') },
    { ld: 'schaal', bankvraag: 'su12' },
  ]
});
})();
