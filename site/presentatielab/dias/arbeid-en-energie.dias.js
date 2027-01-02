/* Presentatie Arbeid en energie (natuurkunde, havo/vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/arbeid-en-energie/index.html', stap: stap, alt: alt, hulp: hulp }; };
var V = ['vwo'];
PRESENTATIELAB.add({
  id: 'arbeid-en-energie', vak: 'natuurkunde', titel: 'Arbeid en energie', jaren: [4, 5, 6], bank: 'arbeid-en-energie', toets: 'arbeid-en-energie',
  lab: ['../natuurkunde/arbeid-en-energie/index.html?tab=oefen', 'Oefen bij Arbeid en energie'],
  omschrijving: 'Arbeid, bewegingsenergie, behoud van energie, veerenergie en vermogen. Voor vwo ook de horizontale worp en de kogelbaan. Met de bewegende beelden uit het lab.',
  niveaus: [['havo', 'havo', 'havo'], ['vwo', 'vwo', 'vwo']],
  leerdoelen: [{ id: 'arbeid' }, { id: 'bewegingsenergie' }, { id: 'behoud' }, { id: 'veer' }, { id: 'vermogen' }, { id: 'worp' }],
  dias: [
    { ld: 'arbeid', titel: 'Wat is arbeid?', stap: true, punten: ['Een kracht verplaatst iets: hij verricht <b>arbeid</b>.', '<b>W = F · s · cos α</b>, in joule.', 'α zit tussen de kracht en de verplaatsing.'],
      beeld: b('arbeid', 'Een slee wordt met een schuine kracht getrokken. Het deel van de kracht langs de beweging is aangegeven.') },
    { ld: 'arbeid', titel: 'Een koffer op wieltjes', stap: true, punten: ['Recht omhoog trekken helpt niet <b>vooruit</b>.', 'Schuin trekken helpt voor een deel.', 'Alleen F · cos α telt mee.'],
      beeld: b('arbeid', 'Een koffer op wieltjes. Schuin trekken helpt vooruit, recht omhoog trekken niet.', 'ae-koffer') },
    { ld: 'arbeid', titel: 'Plus, min of nul', stap: true, punten: ['Met de beweging mee: <b>positief</b>.', 'Tegen de beweging in: <b>negatief</b>, zoals wrijving.', 'Loodrecht op de beweging: <b>nul</b>.'],
      beeld: b('teken', 'Een slee met een trekkracht naar voren en een weerstand naar achter. De staven tonen de arbeid en de warmte.') },
    { ld: 'arbeid', titel: 'Zo reken je', stap: true, tekst: 'Je trekt een slee 50 m met 30 N. Het touw maakt een hoek van 25° met de grond.', som: [['W = F · s · cos α', '', 'Schrijf de formule op.'], ['W = 30 · 50 · cos 25°', '', 'Rekenmachine op graden.'], ['W = 1,4 · 10³ J', '', 'Twee significante cijfers.']] },
    { ld: 'arbeid', bankvraag: 'bij1' },

    { ld: 'bewegingsenergie', titel: 'Arbeid verandert de snelheid', stap: true, punten: ['<b>E<sub>k</sub> = ½ · m · v²</b>', 'Totale arbeid = <b>verandering</b> van E<sub>k</sub>.', 'Remmen: F · s = ½ · m · v²', '2 × zo snel: remweg <b>4 ×</b> zo lang.'],
      beeld: b('beweging', 'Een auto remt. De remkracht zet de bewegingsenergie om in warmte.') },
    { ld: 'bewegingsenergie', titel: 'Zo reken je', stap: true, tekst: 'Een scooter (150 kg met rijder) rijdt 12 m/s. De remkracht is 900 N. Hoe lang is de remweg?', som: [['F · s = ½ · m · v²', '', 'Alle bewegingsenergie moet weg.'], ['900 · s = ½ · 150 · 12² = 10800 J', '', ''], ['s = 10800/900 = 12 m', '', '']] },
    { ld: 'bewegingsenergie', bankvraag: 'ae05' },

    { ld: 'behoud', titel: 'Energie gaat niet verloren', stap: true, punten: ['Boven: zwaarte-energie <b>E<sub>z</sub> = m·g·h</b>.', 'Beneden: bewegingsenergie.', 'Zonder wrijving blijft de <b>som</b> gelijk.', 'Dan is v = √(2·g·h): de massa valt weg.'],
      beeld: b('behoud', 'Een karretje rijdt van een heuvel. De staaf van de zwaarte-energie daalt, die van de bewegingsenergie stijgt.') },
    { ld: 'behoud', titel: 'Munten in potjes', stap: true, punten: ['De munten verhuizen van <b>hoogte</b> naar <b>snelheid</b>.', 'Met wrijving gaan er ook munten naar <b>warmte</b>.', 'Het totaal blijft gelijk.'],
      beeld: b('behoud', 'Acht munten verhuizen van het potje hoogte naar het potje snelheid.', 'ae-potjes') },
    { ld: 'behoud', titel: 'Met wrijving', stap: true, punten: ['Een deel wordt warmte: <b>Q = F<sub>w</sub> · s</b>.', 'E<sub>z</sub> + E<sub>k</sub> + Q blijft gelijk.', 'Het karretje komt nooit hoger dan het begin.'],
      beeld: b('warmte', 'Een karretje rijdt met wrijving over heuvels. Er komt steeds meer warmte bij.') },
    { ld: 'behoud', bankvraag: 'ae09' },

    { ld: 'veer', titel: 'Energie in een veer', stap: true, punten: ['<b>F = C · u</b>, met C in N/m en u in m.', 'De arbeid is de oppervlakte onder de lijn.', '<b>E<sub>v</sub> = ½ · C · u²</b>'],
      beeld: b('veer', 'Een veer wordt ingedrukt. In het diagram van kracht en indrukking ontstaat een driehoek.') },
    { ld: 'veer', titel: 'Elke centimeter kost meer', stap: true, punten: ['De eerste centimeter gaat makkelijk.', 'Elke volgende kost <b>meer kracht</b>.', '2 × zo ver: 4 × zoveel energie.'],
      beeld: b('veer', 'Elke centimeter verder kost meer kracht. De staven samen vormen een driehoek.', 'ae-veer') },
    { ld: 'veer', bankvraag: 'ae12' },

    { ld: 'vermogen', titel: 'Vermogen', stap: true, punten: ['Arbeid <b>per seconde</b>: P = W/t, in watt.', 'Bij een vaste snelheid: <b>P = F · v</b>.', 'Motorkracht en weerstand zijn dan even groot.'],
      beeld: b('vermogen', 'Een auto rijdt met een constante snelheid. De kracht vooruit is even groot als de weerstand.') },
    { ld: 'vermogen', titel: 'Twee liften', stap: true, punten: ['Dezelfde doos, even hoog: <b>dezelfde arbeid</b>.', 'De snelle lift heeft een groter vermogen.'],
      beeld: b('vermogen', 'Twee liften tillen dezelfde doos even hoog. De ene is sneller boven dan de andere.', 'ae-dozen') },
    { ld: 'vermogen', titel: 'De topsnelheid', stap: true, punten: ['Harder rijden: veel meer luchtweerstand.', 'Het nodige vermogen stijgt nog sneller.', 'Topsnelheid: de motor geeft <b>alles</b> om de weerstand te overwinnen.'],
      beeld: b('top', 'Een grafiek van het nodige vermogen bij steeds grotere snelheid. De lijn loopt steeds steiler.') },
    { ld: 'vermogen', bankvraag: 'bij10' },

    { ld: 'worp', lv: V, titel: 'De horizontale worp', stap: true, punten: ['Horizontaal geen kracht: <b>x = v · t</b>.', 'Verticaal een vrije val: <b>h = ½ · g · t²</b>.', 'De valtijd hangt alleen af van de <b>hoogte</b>.'],
      beeld: b('worp', 'Een bal vliegt van een tafel. De horizontale snelheid blijft gelijk, de verticale wordt steeds groter.') },
    { ld: 'worp', lv: V, titel: 'Steeds even hoog', stap: true, punten: ['De ene bal valt recht omlaag.', 'De andere gaat ook <b>opzij</b>.', 'Ze komen tegelijk op de grond.'],
      beeld: b('worp', 'Een bal valt en een bal gaat ook opzij. Ze zijn steeds even hoog.', 'ae-samen') },
    { ld: 'worp', lv: V, titel: 'De kogelbaan', stap: true, punten: ['Splits de snelheid:', '<b>v<sub>x</sub> = v · cos α</b> en <b>v<sub>y</sub> = v · sin α</b>', 'In de top is v<sub>y</sub> nul, maar v<sub>x</sub> niet.', 'Hoogte: v<sub>y</sub>² = 2·g·h'],
      beeld: b('kogel', 'Een bal wordt schuin omhoog gegooid. In het hoogste punt is de verticale snelheid nul.') },
    { ld: 'worp', lv: V, bankvraag: 'ae16' },
  ]
});
})();
