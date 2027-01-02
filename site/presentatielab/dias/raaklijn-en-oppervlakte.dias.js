/* Presentatie Raaklijn en oppervlakte (natuurkunde, havo/vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/raaklijn-en-oppervlakte/index.html', stap: stap, alt: alt, hulp: hulp, niveau: 'havo' }; };
PRESENTATIELAB.add({
  id: 'raaklijn-en-oppervlakte', vak: 'natuurkunde', titel: 'Raaklijn en oppervlakte', jaren: [4, 5, 6], bank: 'raaklijn-en-oppervlakte', toets: 'raaklijn-en-oppervlakte',
  lab: ['../natuurkunde/raaklijn-en-oppervlakte/index.html?tab=oefen', 'Oefen bij Raaklijn en oppervlakte'],
  omschrijving: 'Snelheid, afstand en versnelling halen uit een (s,t)- en een (v,t)-diagram, rekenen met een constante versnelling en meten in een filmpje. Met de bewegende beelden uit het lab.',
  niveaus: [['havo', 'havo/vwo', 'havo']],
  leerdoelen: [{ id: 'gemiddeld' }, { id: 'raaklijn' }, { id: 'oppervlak' }, { id: 'versnelling' }, { id: 'vertalen' }, { id: 'versneld' }, { id: 'film' }],
  dias: [
    { ld: 'gemiddeld', titel: 'De steilheid is de snelheid', stap: true, punten: ['Een (s,t)-diagram laat zien <b>waar</b> iets is.', 'Steiler: <b>sneller</b>.', 'Vlak: het staat <b>stil</b>.'],
      beeld: b('steil', 'Een auto rijdt en het (s,t)-diagram loopt mee. Hoe sneller de auto, hoe steiler de lijn.') },
    { ld: 'gemiddeld', titel: 'De gemiddelde snelheid', stap: true, punten: ['Trek een lijn door twee punten: de <b>snijlijn</b>.', '<b>v<sub>gem</sub> = Δs/Δt</b>', 'Δ: eind min begin.'],
      beeld: b('gemiddeld', 'Een kromme lijn in een (s,t)-diagram met een rechte lijn door twee punten.') },
    { ld: 'gemiddeld', bankvraag: 'ro18' },

    { ld: 'raaklijn', titel: 'De snelheid op één moment', stap: true, punten: ['Schuif de twee punten steeds dichter bij elkaar.', 'De snijlijn wordt een <b>raaklijn</b>.', 'Zijn steilheid is de snelheid op dat moment.'],
      beeld: b('raaklijn', 'Twee punten op een kromme schuiven naar elkaar toe. De snijlijn wordt een raaklijn.') },
    { ld: 'raaklijn', titel: 'Een plank onder een karretje', stap: true, punten: ['De plank staat steeds zo schuin als de heuvel <b>op die plek</b>.', 'Zo ligt ook een raaklijn tegen de grafiek.'],
      beeld: b('raaklijn', 'Een karretje rijdt een heuvel op. De plank eronder staat steeds zo schuin als de heuvel.', 'ro-heuvel') },
    { ld: 'raaklijn', titel: 'Zo lees je af', stap: true, tekst: 'Een raaklijn gaat door (2,0 s; 5 m) en (7,0 s; 45 m).', som: [['Δs = 45 − 5 = 40 m', '', 'Kies punten ver uit elkaar.'], ['Δt = 7,0 − 2,0 = 5,0 s', '', ''], ['v = 40/5,0 = 8,0 m/s', '', 'v = Δs/Δt']] },
    { ld: 'raaklijn', bankvraag: 'bij15' },

    { ld: 'oppervlak', titel: 'De oppervlakte is de afstand', stap: true, punten: ['In een (v,t)-diagram is de hoogte de <b>snelheid</b>.', 'Afstand = snelheid × tijd = hoogte × breedte.', 'Verdeel in rechthoeken en driehoeken.'],
      beeld: b('oppervlakte', 'De oppervlakte onder de lijn in een (v,t)-diagram is ingekleurd.') },
    { ld: 'oppervlak', titel: 'Elke seconde een stapel tegels', stap: true, punten: ['Hoe sneller, hoe <b>hoger</b> de stapel.', 'Alle tegels samen: de <b>afstand</b>.'],
      beeld: b('oppervlakte', 'Een stapel tegels per seconde. Alle tegels samen zijn de afstand.', 'ro-tegels') },
    { ld: 'oppervlak', titel: 'Hokjes tellen', stap: true, punten: ['Hoeveel meter is <b>één hokje</b>? Breedte × hoogte.', 'Tel de hele hokjes en schat de rest.', 'Of trek een rechte lijn met boven en onder evenveel.'],
      beeld: b('hokjes', 'Onder een kromme lijn in een (v,t)-diagram worden hokjes geteld.') },
    { ld: 'oppervlak', bankvraag: 'bij16' },

    { ld: 'versnelling', titel: 'De versnelling', stap: true, punten: ['De steilheid van het <b>(v,t)-diagram</b>.', '<b>a = Δv/Δt</b>, in m/s²', 'Lijn omlaag: a is <b>negatief</b>.'],
      beeld: b('versnelling', 'Een (v,t)-diagram met een stijgende en een dalende lijn.') },
    { ld: 'versnelling', titel: 'Een parachutist', stap: true, punten: ['Eerst valt hij steeds sneller.', 'De luchtweerstand groeit mee.', 'De versnelling wordt <b>kleiner</b>, tot v constant is.'],
      beeld: b('lucht', 'Het (v,t)-diagram van een parachutist loopt steeds vlakker.') },
    { ld: 'versnelling', bankvraag: 'bij8' },

    { ld: 'vertalen', titel: 'Twee diagrammen, één verhaal', stap: true, punten: ['Steilheid van (s,t) = <b>hoogte</b> van (v,t).', 'Oppervlakte onder (v,t) = <b>toename</b> van s.', 'Zo maak je van de ene de andere.'],
      beeld: b('samen', 'Een (s,t)-diagram boven een (v,t)-diagram van dezelfde rit.') },
    { ld: 'vertalen', bankvraag: 'ro12' },

    { ld: 'versneld', titel: 'Constante versnelling', stap: true, punten: ['Vanuit stilstand is (v,t) een <b>driehoek</b>.', 'Hoogte: <b>v = a · t</b>', 'Oppervlakte: <b>s = ½ · a · t²</b>', 'Vrije val: a = g = 9,81 m/s²'],
      beeld: b('formules', 'Een driehoek onder de lijn in een (v,t)-diagram.') },
    { ld: 'versneld', titel: 'Zo reken je', stap: true, tekst: 'Een trein trekt vanuit stilstand op met 0,80 m/s². Hoe ver is hij als hij 20 m/s rijdt?', som: [['t = v/a = 20/0,80 = 25 s', '', 'Eerst de tijd.'], ['s = ½ · 0,80 · 25²', '', ''], ['s = 2,5 · 10² m', '', '250 meter']] },
    { ld: 'versneld', bankvraag: 'ro15' },

    { ld: 'film', titel: 'Meten in een filmpje', stap: true, punten: ['Zet een <b>bekende lengte</b> in beeld.', 'Hoeveel pixels is één meter?', 'Tijd: aantal beeldjes gedeeld door beeldjes per seconde.', 'Camera stil en recht van opzij.'],
      beeld: b('film', 'Beeldjes van een filmpje met een bewegend voorwerp en een maatlat.') },
    { ld: 'film', titel: 'Een stok als maat', stap: true, punten: ['De stok is 1 meter.', 'Hij past <b>drie keer</b> in de afstand.', 'De stok moet even ver van de camera staan als de beweging.'],
      beeld: b('film', 'Een stok van 1 meter past drie keer in de afstand tussen twee ballen.', 'ro-schaal') },
    { ld: 'film', bankvraag: 'ro17' },
  ]
});
})();
