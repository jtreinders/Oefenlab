/* Presentatie Natuurwetten en modellen (natuurkunde, vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/natuurwetten-modellen/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'natuurwetten-modellen', vak: 'natuurkunde', titel: 'Natuurwetten en modellen', jaren: [5, 6], bank: 'natuurwetten-modellen', toets: 'natuurwetten-modellen',
  lab: ['../natuurkunde/natuurwetten-modellen/index.html?tab=oefen', 'Oefen bij Natuurwetten en modellen'],
  omschrijving: 'Verbanden en schaalwetten, grafieken rechtmaken, raaklijn en afgeleide, behoudswetten en computermodellen. Met de bewegende beelden uit het lab.',
  niveaus: [['vwo', 'vwo', 'vwo']],
  leerdoelen: [{ id: 'verband' }, { id: 'vergelijking' }, { id: 'rechtmaken' }, { id: 'afgeleide' }, { id: 'behoud' }, { id: 'model' }, { id: 'grenzen' }],
  dias: [
    { ld: 'verband', titel: 'Maak x twee keer zo groot', stap: true, tabel: { kop: ['Verband', 'Formule', 'y wordt'], rijen: [['recht evenredig', 'y = c · x', '2 × zo groot'], ['kwadratisch', 'y = c · x²', '4 × zo groot'], ['omgekeerd evenredig', 'y = c / x', '2 × zo klein'], ['omgekeerd kwadratisch', 'y = c / x²', '4 × zo klein']] } },
    { ld: 'verband', titel: 'De kwadratenwet', stap: true, punten: ['Licht verspreidt zich over een steeds groter vlak.', '2 × zo ver: 4 × zo groot vlak.', 'De intensiteit is dus <b>4 × zo klein</b>.'],
      beeld: b('vs-drie-verbanden', 'Een kaart op afstand 1, 2 en 3 van een lamp. Steeds minder licht per vakje.', 'nw-lamp') },
    { ld: 'verband', titel: 'Schaalwetten', stap: true, punten: ['Alles <b>k</b> keer zo lang, breed en hoog:', 'oppervlakte <b>k²</b> keer zo groot,', 'volume en massa <b>k³</b> keer zo groot.'],
      beeld: b('vs-schaalwet', 'Eén blokje en een kubus van 4 bij 4 bij 4 blokjes.', 'nw-blokjes') },
    { ld: 'verband', bankvraag: 'bij13' },

    { ld: 'vergelijking', titel: 'Uitpakken van buiten naar binnen', stap: true, punten: ['Doe links en rechts <b>hetzelfde</b>.', 'Een kwadraat haal je weg met een <b>wortel</b>.', 'Een exponent haal je weg met de <b>log</b>.'],
      beeld: b('gr-oplossen', 'De onbekende zit in drie dozen. Je pakt ze van buiten naar binnen uit.', 'nw-uitpakken') },
    { ld: 'vergelijking', titel: 'Een eenheid afleiden', stap: true, tekst: 'F = ½ · ρ · C · A · v². Welke eenheid heeft C?', som: [['C = 2 · F / (ρ · A · v²)', '', 'Maak C vrij.'], ['F: kg m s⁻²', '', 'Want F = m · a.'], ['ρ · A · v²: kg m⁻³ · m² · m² s⁻² = kg m s⁻²', '', ''], ['C heeft geen eenheid', '', 'Boven en onder valt alles weg.']] },
    { ld: 'vergelijking', bankvraag: 'nw08' },

    { ld: 'rechtmaken', titel: 'Welke kromme is het?', stap: true, punten: ['Een kromme lijn lijkt al snel op een andere.', 'Met het oog zie je het verschil <b>niet</b>.', 'Een <b>rechte</b> lijn herken je wel.'],
      beeld: b('gr-kromme', 'Zes meetpunten. Drie verschillende krommen passen er bijna even goed bij.', 'nw-liniaal') },
    { ld: 'rechtmaken', titel: 'Kies andere assen', stap: true, punten: ['Slinger: T = 2π · √(l/g)', 'Dus <b>T² = (4π²/g) · l</b>.', 'Zet <b>T²</b> uit tegen l: een rechte door de oorsprong.'],
      beeld: b('gr-transformatie', 'Een grafiek van T kwadraat tegen de lengte. De punten liggen op een rechte lijn.') },
    { ld: 'rechtmaken', titel: 'Haal g uit de helling', stap: true, punten: ['Richtingscoëfficiënt = 4π²/g.', 'Kies een punt <b>ver</b> op de lijn.', 'Neem de lijn, niet een los meetpunt.'],
      beeld: b('gr-rc', 'Dezelfde kleine afleesfout bij een punt dichtbij en een punt ver weg. Dichtbij is de fout in de helling groter.', 'nw-ver') },
    { ld: 'rechtmaken', bankvraag: 'bij14' },

    { ld: 'afgeleide', titel: 'De raaklijn', stap: true, punten: ['Snelheid op één moment: <b>helling van de raaklijn</b>.', 'Kies twee punten op die lijn, ver uit elkaar.', 'v = Δx / Δt'],
      beeld: b('ra-raaklijn', 'Een grafiek met een lijn door twee punten. De punten schuiven naar elkaar toe tot de lijn een raaklijn is.', 'raaklijn-twee-punten') },
    { ld: 'afgeleide', titel: 'De afgeleide', stap: true, punten: ['De formule voor de helling.', 'x(t) = 0,75·t² geeft <b>v(t) = 1,5·t</b>.', 'Nog een keer: <b>a(t) = 1,5</b>.', 'Exponent naar voren, exponent min één.'],
      beeld: b('ra-optrekken', 'Links de plaats, een kromme. Rechts de snelheid, een rechte lijn.', 'nw-optrek') },
    { ld: 'afgeleide', titel: 'In de top', stap: true, punten: ['De raaklijn loopt <b>horizontaal</b>.', 'De afgeleide is nul: de snelheid is nul.', 'De versnelling is daar <b>niet</b> nul.'],
      beeld: b('ra-top', 'Een bal gaat omhoog en komt terug. Daarnaast de grafiek van de hoogte met een horizontale raaklijn in de top.', 'nw-top') },
    { ld: 'afgeleide', bankvraag: 'bij5' },

    { ld: 'behoud', titel: 'Wat kan er na een botsing?', stap: true, punten: ['Energiebehoud: een <b>cirkel</b> van mogelijkheden.', 'Impulsbehoud: een <b>rechte lijn</b>.', 'Alleen de <b>snijpunten</b> kunnen echt.'],
      beeld: b('bh-impuls', 'Een diagram met de snelheden van twee ballen. De lijn van impulsbehoud snijdt de cirkel van energiebehoud in twee punten.') },
    { ld: 'behoud', titel: 'Kies het systeem', stap: true, punten: ['Behoud geldt in een <b>gesloten</b> systeem.', 'Kijk je alleen naar beweging? Dan lijkt energie weg.', 'Tel hoogte en warmte mee: het <b>totaal</b> klopt.'],
      beeld: b('bh-systeem', 'Drie rekeningen voor energie: bewegen, hoogte en warmte. Het totaal blijft gelijk.', 'nw-rekening') },
    { ld: 'behoud', titel: 'Ook in een stroomkring', stap: true, punten: ['Knooppunt: wat erin gaat, komt eruit. Dat is behoud van <b>lading</b>.', 'Kring: de spanningen tellen op tot de bron. Dat is behoud van <b>energie</b>.'],
      beeld: b('bh-kring', 'Een buis splitst in twee buizen. Al het water dat erin gaat, komt er ook uit.', 'nw-water') },
    { ld: 'behoud', bankvraag: 'bij8' },

    { ld: 'model', titel: 'Rekenen in stapjes', stap: true, punten: ['Elke stap duurt <b>dt</b>.', 'x := x + v · dt', ':= betekent: <b>wordt</b>.', 'Kleine stapjes geven een goede lijn.'],
      beeld: b('cm-stapjes', 'Punten in een grafiek. Elke halve seconde komt er 2 meter bij.', 'nw-stapjes') },
    { ld: 'model', titel: 'Een model met krachten', stap: true, tabel: { kop: ['Modelregel', 'Wat gebeurt er?'], rijen: [['Fres := Fz − Fw', 'krachten optellen'], ['a := Fres / m', 'versnelling'], ['v := v + a · dt', 'nieuwe snelheid'], ['x := x + v · dt', 'nieuwe plaats'], ['t := t + dt', 'een stap verder']] } },
    { ld: 'model', titel: 'Een voorwaarde', stap: true, punten: ['<b>Als</b> h ≤ 0 <b>Dan</b> Stop EindAls', 'Gebruik ≤, want precies 0 haal je bijna nooit.', 'Luchtweerstand werkt altijd <b>tegen</b> v in.'],
      beeld: b('cm-teken-als', 'Een bal gaat omhoog en daarna omlaag. De luchtweerstand wijst steeds tegen de beweging in.', 'nw-teken') },
    { ld: 'model', bankvraag: 'bij15' },

    { ld: 'grenzen', titel: 'Aannamen', stap: true, punten: ['Een model laat dingen <b>weg</b>.', 'Vallend blad: constante snelheid, plat, geen wind.', 'Dwarrelt het blad? Dan klopt het model <b>niet</b> meer.'],
      beeld: b('mg-aannamen', 'Een vallend blad. Luchtweerstand en zwaartekracht zijn even groot.', 'nw-blad') },
    { ld: 'grenzen', titel: 'Atoommodellen', stap: true, punten: ['<b>Rutherford</b>: een kleine, zware kern.', '<b>Bohr</b>: vaste banen, verklaart de lijnen van waterstof.', '<b>Schrödinger</b>: het elektron als golf.', 'Ouder is niet fout, maar geldt minder ver.'],
      beeld: b('mg-atoommodellen', 'Het atoommodel van Bohr met een kern en vaste banen. Een tijdlijn laat de andere modellen zien.') },
    { ld: 'grenzen', titel: 'Veel deeltjes, veel rekenwerk', stap: true, punten: ['Elk deeltje voelt alle andere.', 'Bij N deeltjes: <b>N · (N − 1)</b> krachten per stap.', '10 × zoveel deeltjes: ongeveer <b>100 ×</b> zoveel werk.'],
      beeld: b('mg-veel-deeltjes', 'Drie sterren, dan zes, dan tien. Het aantal krachten groeit veel sneller dan het aantal sterren.', 'nw-krachten') },
    { ld: 'grenzen', bankvraag: 'bij16' },
  ]
});
})();
