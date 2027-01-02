/* Presentatie Technisch tekenen (techniek). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../techniek/technisch-tekenen/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'technisch-tekenen', vak: 'techniek', titel: 'Technisch tekenen', jaren: [1, 2], bank: 'technisch-tekenen', toets: 'technisch-tekenen',
  lab: ['../techniek/technisch-tekenen/index.html?tab=oefen', 'Oefen bij Technisch tekenen'],
  omschrijving: 'Aanzichten, maatlijnen, schaal en doorsneden: zo lees en maak je een werktekening.',
  niveaus: [['bb','vmbo bb/kb','vmbo-bk'], ['gt','vmbo gl/tl','vmbo-kgt'], ['hv','havo/vwo','havo']],
  leerdoelen: [{ id: 'aanzicht' }, { id: 'model' }, { id: 'maat' }, { id: 'binnen' }],
  dias: [
    { ld: 'aanzicht', titel: 'De schaduw op de muur', stap: true, punten: ['Je ziet alleen de <b>omtrek</b>.'],
      beeld: b('aanzicht', 'Een lamp schijnt op een bouwsel. De schaduw op de muur heeft dezelfde omtrek als het aanzicht.', 'tt-lamp') },
    { ld: 'aanzicht', titel: 'Wat is een aanzicht?', stap: true, punten: ['Je kijkt <b>recht</b> op één kant.', 'De diepte zie je niet.'],
      beeld: b('aanzicht', 'Een blokkenmodel draait tot je er recht van voren op kijkt.') },
    { ld: 'aanzicht', titel: 'Eén aanzicht is niet genoeg', stap: true, punten: ['Achter de hoge flat kan een <b>lage</b> staan.'],
      beeld: b('drie', 'Een rij flats van voren. Een lage flat achter een hoge flat zie je niet.', 'tt-flats') },
    { ld: 'aanzicht', titel: 'De doos klapt open', stap: true, punten: ['Zo krijgt elk aanzicht zijn <b>vaste plek</b>.'],
      beeld: b('plek', 'Een doos klapt open. De wanden met de aanzichten komen plat op het blad te liggen.', 'tt-doos') },
    { ld: 'aanzicht', titel: 'Vaste plek op het blad', stap: true, punten: ['Voor: linksboven', 'Links: <b>rechts</b> ernaast', 'Boven: <b>eronder</b>'],
      beeld: b('plek', 'Een blokkenmodel met het vooraanzicht, het linkerzijaanzicht en het bovenaanzicht.') },
    { ld: 'aanzicht', bankvraag: 'tt03' },
    { ld: 'model', titel: 'Van tekening naar model', stap: true, punten: ['Boven: <b>waar</b> staat iets?', 'Voor: hoe hoog is elke <b>kolom</b>?', 'Links: hoe hoog is elke <b>rij</b>?'],
      beeld: b('terug', 'Drie aanzichten met ernaast het model dat erbij hoort.') },
    { ld: 'model', titel: 'Kies de kleinste', stap: true, punten: ['Nooit hoger dan de kolom <b>en</b> de rij'],
      beeld: b('terug', 'Per plek kijk je naar de kolom en de rij. De kleinste van die twee is de hoogte die er hoogstens mag staan.', 'tt-toren') },
    { ld: 'model', bankvraag: 'bij2' },
    { ld: 'maat', titel: 'Van de rand naar de maatlijn', stap: true, punten: ['Hulplijnen wijzen <b>begin</b> en <b>eind</b> aan.'],
      beeld: b('maten', 'Een meetlat ligt onder een plank. De hulplijnen lopen van de randen van de plank naar de maatlijn.', 'tt-duim') },
    { ld: 'maat', titel: 'Maatlijnen', stap: true, punten: ['Buiten de tekening, met pijltjes', 'Altijd in <b>millimeter</b>'],
      beeld: b('maten', 'Een werktekening met maatlijnen en de middellijn van een gat.') },
    { ld: 'maat', titel: 'Krimpen tot het past', stap: true, punten: ['Tien stukken in het echt worden <b>één</b> op papier.'],
      beeld: b('schaal', 'Een echte kast krimpt tot hij op het papier past.', 'tt-kaart') },
    { ld: 'maat', titel: 'Schaal 1 : 10', stap: true, tekst: 'Op papier is een plank 14 cm.', som: [['14 × 10 = <b>140 cm</b> in het echt', '', 'Bij 2 : 1 is de tekening juist twee keer zo groot.']] },
    { ld: 'maat', bankvraag: 'tt15' },
    { ld: 'binnen', titel: 'Drie richtingen', stap: true, punten: ['Omhoog, schuin rechts, schuin links', 'Van <b>stip naar stip</b>'],
      beeld: b('iso', 'Een blokje op stippenpapier: eerst de voorste rand, dan de onderranden, dan de bovenkant.', 'tt-zeshoek') },
    { ld: 'binnen', titel: 'Snijd de taart door', stap: true, punten: ['Je ziet de lagen <b>binnenin</b>.'],
      beeld: b('doorsnede', 'Je snijdt een taart door. Op het snijvlak zie je de lagen en de vulling.', 'tt-taart') },
    { ld: 'binnen', titel: 'Een doorsnede', stap: true, punten: ['Doorgezaagd materiaal krijgt <b>schuine lijntjes</b>.', 'Een holte blijft <b>wit</b>.'],
      beeld: b('doorsnede', 'Een blok wordt doorgezaagd. Het snijvlak is gearceerd.') },
    { ld: 'binnen', bankvraag: 'tt17' },
  ]
});
})();
