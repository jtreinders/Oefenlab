/* Presentatie Luchtdruk (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'luchtdruk') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'luchtdruk', vak: 'natuurkunde', titel: 'Luchtdruk', jaren: [2, 3], bank: 'luchtdruk', toets: 'luchtdruk',
  lab: ['../natuurkunde/luchtdruk/index.html?tab=oefen', 'Oefen bij Luchtdruk'],
  omschrijving: 'Waarom lucht drukt, luchtdruk en hoogte, de barometer, overdruk en onderdruk, de zuignap en het weer. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo', 'vmbo-kgt']],
  leerdoelen: [{ id: 'overal' }, { id: 'hoogte' }, { id: 'barometer' }, { id: 'eenheid' }, { id: 'over' }, { id: 'kracht' }, { id: 'weer' }],
  dias: [
    { ld: 'overal', titel: 'Lucht drukt van alle kanten', stap: true, punten: ['Luchtdeeltjes <b>botsen</b> steeds overal tegenaan.', 'Samen geeft dat <b>luchtdruk</b>.', 'Ongeveer <b>10 N op elke cm²</b>.', 'Binnen en buiten even groot: je merkt er niets van.'],
      beeld: b('overal', 'Een blikje met luchtdeeltjes die binnen en buiten tegen de wand botsen.') },
    { ld: 'overal', titel: 'Haal de lucht eruit', stap: true, punten: ['Binnen botst er niets meer tegen de wand.', 'De <b>buitenlucht</b> drukt het blikje in elkaar.', 'Een vacuüm trekt dus <b>niet</b>.'],
      beeld: b('leeg', 'Uit een blikje is de lucht weg. De buitenlucht drukt het in elkaar.') },
    { ld: 'overal', titel: 'Duwen tegen een deur', stap: true, punten: ['Twee mensen duwen even hard: de deur staat stil.', 'Eén loopt weg: de deur vliegt open.', 'Zo gaat het ook met het blikje.'],
      beeld: b('leeg', 'Twee mensen duwen tegen een deur. Een van de twee loopt weg en de deur vliegt open.', 'ld-weg') },
    { ld: 'overal', titel: 'De bollen van Maagdenburg', punten: ['Twee halve bollen tegen elkaar, lucht eruit.', 'Twee groepen paarden trekken.', 'Waardoor blijven de bollen dicht?'],
      foto: { src: '../natuurkunde/luchtdruk/foto/bollen.webp', w: 640, h: 463, alt: 'Oude prent met twee groepen paarden die aan een bol trekken.', bron: 'Prent: Gaspar Schott, 17e eeuw, <a href="https://commons.wikimedia.org/wiki/File:Magdeburger-Halbkugeln.jpg">Wikimedia Commons</a>, publiek domein' } },
    { ld: 'overal', titel: 'Drinken met een rietje', stap: true, punten: ['In je mond maak je de druk <b>lager</b>.', 'De lucht drukt op het drinken in het glas.', 'Die <b>duwt</b> het drinken omhoog.'],
      beeld: b('rietje', 'Drinken met een rietje. De luchtdruk op het glas duwt het drinken omhoog.') },
    { ld: 'overal', bankvraag: 'bij2' },

    { ld: 'hoogte', titel: 'Hoger is de druk lager', stap: true, punten: ['Op een berg zit er <b>minder lucht</b> boven je.', 'De druk is daar <b>lager</b>.', 'Een dichte zak chips wordt <b>bol</b>.'],
      beeld: b('hoogte', 'Een berg met lucht die naar boven toe dunner wordt, naast een grafiek van de luchtdruk.') },
    { ld: 'hoogte', titel: 'Een stapel kussens', stap: true, punten: ['Het onderste kussen is plat: alles ligt erop.', 'Het bovenste kussen is bol.', 'De lucht bij zee is het onderste kussen.'],
      beeld: b('hoogte', 'Een stapel van zeven kussens. Onderaan zijn ze plat.', 'ld-kussens') },
    { ld: 'hoogte', bankvraag: 'bij4' },

    { ld: 'barometer', titel: 'De kwikbarometer', stap: true, punten: ['Met een <b>barometer</b> meet je de luchtdruk.', 'De lucht drukt op het kwik in de bak.', 'Het kwik in de buis blijft ongeveer <b>760 mm</b> hoog staan.'],
      beeld: b('kwik', 'Een kwikbarometer. De lucht drukt op het kwik in de bak.') },
    { ld: 'barometer', titel: 'De doosbarometer', stap: true, punten: ['Een metalen doosje, <b>bijna zonder lucht</b>.', 'Hogere luchtdruk: het doosje wordt verder ingedrukt.', 'Een hefboom draait de <b>wijzer</b>.'],
      beeld: b('doos', 'Een doosbarometer met het bijna lege doosje dat wordt ingedrukt.') },
    { ld: 'barometer', titel: 'Zo ziet het er vanbinnen uit', punten: ['Zoek het <b>ribbeldoosje</b>.', 'Zoek de <b>hefboom</b> en het draadje.', 'Het draadje draait de as van de wijzer.'],
      foto: { src: '../natuurkunde/luchtdruk/foto/doosje.webp', w: 640, h: 480, alt: 'Een rond, geribbeld metalen doosje met een hefboompje en een draadje.', bron: 'Foto: FranzKK, <a href="https://commons.wikimedia.org/wiki/File:Design_of_aneroid_barometer_aneroid_cell.JPG">Wikimedia Commons</a>, CC BY-SA 3.0' } },
    { ld: 'barometer', bankvraag: 'lu08' },

    { ld: 'eenheid', titel: 'Eenheden van druk', stap: true, tabel: { kop: ['1 bar is', ''], rijen: [['1000', 'hPa'], ['100 000', 'Pa'], ['10', 'N/cm²']] },
      na: 'Gewone luchtdruk is ongeveer 1 bar.' },
    { ld: 'eenheid', bankvraag: 'lu12' },

    { ld: 'over', titel: 'Overdruk en onderdruk', stap: true, punten: ['Binnen <b>meer</b> dan buiten: <b>overdruk</b>.', 'Binnen <b>minder</b> dan buiten: <b>onderdruk</b>.', 'Het is steeds het <b>verschil</b>.'],
      beeld: b('over', 'Twee staven met de druk binnen en buiten. Het verschil is aangegeven.') },
    { ld: 'over', titel: 'Een berg en een kuil', stap: true, punten: ['Buiten is het gewone peil.', 'Een <b>berg</b>: overdruk.', 'Een <b>kuil</b>: onderdruk.'],
      beeld: b('over', 'Een waterpeil met een berg en daarna met een kuil.', 'ld-peil') },
    { ld: 'over', bankvraag: 'bij10' },

    { ld: 'kracht', titel: 'De zuignap', stap: true, punten: ['Je duwt de lucht eronder weg.', 'De buitenlucht <b>drukt</b> hem vast.', '<b>F = p · A</b>, met p het drukverschil', '8,0 N/cm² · 20 cm² = <b>160 N</b>'],
      beeld: b('zuignap', 'Een zuignap aan het plafond met een gewicht eraan. De lucht drukt hem vast.') },
    { ld: 'kracht', bankvraag: 'lu17' },

    { ld: 'weer', titel: 'Hoge en lage druk', stap: true, punten: ['<b>Laag (L)</b>: lucht stijgt en koelt af. Wolken en regen.', '<b>Hoog (H)</b>: lucht daalt. Meestal droog.'],
      beeld: b('hooglaag', 'Lucht die daalt bij hoge druk en stijgt bij lage druk, met wolken en regen.') },
    { ld: 'weer', titel: 'Een lagedrukgebied uit de ruimte', punten: ['Dit is bij IJsland.', 'De wolken draaien naar het <b>midden</b>.', 'Daar is de druk het <b>laagst</b>.'],
      foto: { src: '../natuurkunde/luchtdruk/foto/laag.webp', w: 640, h: 555, alt: 'Een grote spiraal van witte wolken boven zee, gezien vanuit de ruimte.', bron: 'Foto: NASA/GSFC, MODIS, Jacques Descloitres, <a href="https://commons.wikimedia.org/wiki/File:Low_pressure_system_over_Iceland.jpg">Wikimedia Commons</a>, publiek domein' } },
    { ld: 'weer', titel: 'Wind', stap: true, punten: ['Lucht stroomt van <b>hoog naar laag</b>.', 'Een <b>isobaar</b> verbindt plaatsen met dezelfde druk.', 'Isobaren dicht bij elkaar: <b>harde wind</b>.'],
      beeld: b('wind', 'Een weerkaart met isobaren rond H en L. De wind waait van H naar L.') },
    { ld: 'weer', bankvraag: 'lu20' }
  ]
});
})();
