/* Presentatie Quantummechanica (natuurkunde, vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/quantummechanicalab.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'quantummechanica', vak: 'natuurkunde', titel: 'Quantummechanica', jaren: [6], bank: 'quantummechanica', toets: 'quantummechanica',
  lab: ['../natuurkunde/quantummechanicalab.html?tab=oefen', 'Oefen bij Quantummechanica'],
  omschrijving: 'Foto-elektrisch effect, materiegolven, twee spleten, onbepaaldheid, tunnelen, een deeltje in een put en orbitalen. Kies de leerdoelen die je nodig hebt. Met de bewegende beelden uit het lab.',
  niveaus: [['vwo', 'vwo', 'vwo']],
  leerdoelen: [{ id: 'fotoelektrisch' }, { id: 'materiegolf' }, { id: 'spleten' }, { id: 'onbepaaldheid' }, { id: 'golfpakket' }, { id: 'tunneling' }, { id: 'put' }, { id: 'orbitalen' }, { id: 'quantumgetallen' }],
  dias: [
    { ld: 'fotoelektrisch', titel: 'Licht maakt elektronen los', stap: true, punten: ['Eén <b>foton</b> geeft al zijn energie aan één elektron.', 'E = h · f', 'Loskomen kost minstens de <b>uittree-energie</b> W.'],
      beeld: b('fe-los', 'Een bal in een kuil. Een kleine schop is niet genoeg, een harde schop wel.', 'qu-kuil') },
    { ld: 'fotoelektrisch', titel: 'Feller helpt niet', stap: true, punten: ['Te lage frequentie: <b>niets</b>, hoe fel ook.', 'Net als een automaat die geen munten van 50 cent neemt.', 'Hoog genoeg? Dan geeft feller licht <b>meer</b> elektronen.'],
      beeld: b('fe-drempel', 'Munten van 50 cent rollen terug uit een automaat. Een munt van 2 euro past wel.', 'qu-automaat') },
    { ld: 'fotoelektrisch', titel: 'Wat blijft er over?', stap: true, punten: ['<b>E<sub>k</sub> = h · f − W</b>', 'Dit is de grootste bewegingsenergie.', 'In de grafiek: een rechte lijn met helling <b>h</b>.'],
      beeld: b('fe-rest', 'Licht valt op een metalen plaat en maakt elektronen los. In de grafiek staat de energie tegen de frequentie.') },
    { ld: 'fotoelektrisch', bankvraag: 'bij12' },

    { ld: 'materiegolf', titel: 'Een deeltje is ook een golf', stap: true, punten: ['<b>λ = h / p = h / (m · v)</b>', 'Meer impuls: een <b>kortere</b> golf.', 'Dit heet de golflengte van De Broglie.'],
      beeld: b('mg-golf', 'Een elektron met weinig impuls heeft een lange golf. Met veel impuls een korte golf.', 'qu-impulsgolf') },
    { ld: 'materiegolf', titel: 'Het bewijs: ringen', stap: true, punten: ['Schiet elektronen door grafiet.', 'Op het scherm ontstaan <b>ringen</b>.', 'Dat is interferentie: dat doen alleen <b>golven</b>.'],
      beeld: b('mg-ring', 'Elektronen gaan door grafiet. Op het scherm verschijnen twee ringen.') },
    { ld: 'materiegolf', titel: 'Waarom zie je het niet bij een bal?', stap: true, punten: ['Grote massa: veel impuls.', 'De golflengte is dan <b>onmeetbaar klein</b>.', 'Je ziet golfgedrag als λ ongeveer zo groot is als de opening.'],
      beeld: b('mg-zwaar', 'Met zwaardere deeltjes wordt de golflengte zo klein dat de ringen verdwijnen in een stip.') },
    { ld: 'materiegolf', bankvraag: 'bij13' },

    { ld: 'spleten', titel: 'Stip voor stip', stap: true, punten: ['Eén elektron tegelijk geeft <b>één stip</b>.', 'Waar? Dat is toeval.', 'Na heel veel stippen zie je <b>strepen</b>.'],
      beeld: b('sp-stip', 'Elektronen gaan één voor één door twee spleten. Uit de stippen ontstaan langzaam strepen.', 'qu-een') },
    { ld: 'spleten', titel: 'Waarom strepen?', stap: true, punten: ['De golf gaat door <b>beide</b> spleten.', 'Berg op berg: grote kans.', 'Berg op dal: kans nul.'],
      beeld: b('sp-twee', 'Twee golven en hun som. Bij geen verschil versterken ze elkaar, bij een halve golf doven ze uit.', 'twee-golven') },
    { ld: 'spleten', titel: 'De afstand tussen de strepen', stap: true, punten: ['<b>Δy ≈ λ · L / d</b>', 'L: afstand tot het scherm, d: afstand tussen de spleten.', 'Spleten dichter bij elkaar: strepen <b>verder</b> uit elkaar.'],
      beeld: b('sp-breedte', 'Twee spleten en een scherm. De afstand tussen de spleten heet d.', 'qu-afstand') },
    { ld: 'spleten', titel: 'Kijken verandert het', stap: true, punten: ['Meet je door welke spleet het elektron gaat?', 'Dan <b>verdwijnen</b> de strepen.', 'Zonder padinformatie komen ze terug.'],
      beeld: b('sp-pad', 'Is het pad onbekend, dan staan er smalle strepen. Is het pad bekend, dan blijft er een brede vlek over.', 'qu-pad') },
    { ld: 'spleten', bankvraag: 'bij1' },

    { ld: 'onbepaaldheid', titel: 'Een klap heeft geen toonhoogte', stap: true, punten: ['Lange toon: je kunt de trillingen tellen.', 'Korte klap: bevat <b>veel</b> frequenties.', 'Kort in tijd betekent breed in frequentie.'],
      beeld: b('ob-klap', 'Een lange toon heeft veel trillingen om te tellen. Een klap is daarvoor te kort.', 'qu-klap') },
    { ld: 'onbepaaldheid', titel: 'Een smalle piek bouwen', stap: true, punten: ['Eén golflengte is overal even sterk.', 'Voor een smalle piek heb je <b>veel</b> golflengtes nodig.', 'Veel golflengtes betekent veel <b>verschillende impulsen</b>.'],
      beeld: b('ob-piek', 'Voor een brede golf is één golflengte genoeg. Voor een smalle piek heb je veel golflengtes nodig.', 'qu-piek') },
    { ld: 'onbepaaldheid', titel: 'De ondergrens', stap: true, punten: ['<b>Δx · Δp ≥ h / (4π)</b>', 'Plaats scherper? Dan is de impuls <b>meer</b> gespreid.', 'Het ligt niet aan slechte meters.'],
      beeld: b('ob-meetfout', 'Duizend gelijke elektronen. Bij de ene helft is de plaats gemeten, bij de andere helft de impuls.', 'qu-tweegroepen') },
    { ld: 'onbepaaldheid', bankvraag: 'qm25' },

    { ld: 'golfpakket', titel: 'Wat betekent |Ψ|²?', stap: true, punten: ['Ψ is de <b>golffunctie</b>.', '<b>|Ψ|²</b> is de kansdichtheid.', 'De oppervlakte van een strook is de <b>kans</b> daar.'],
      beeld: b('gp-vorm', 'Een grafiek van de kans. De oppervlakte van een strook onder de grafiek is de kans om het deeltje daar te vinden.', 'qu-oppervlak') },
    { ld: 'golfpakket', titel: 'Het pakket wordt breder', stap: true, punten: ['Golven met verschillende impuls, net als snelle en langzame hardlopers.', 'De groep valt uit elkaar.', 'Smal begin: sneller <b>breed</b>.'],
      beeld: b('gp-breder', 'Negen hardlopers met verschillende snelheden boven een golfpakket. De groep wordt steeds breder.', 'hardlopers') },
    { ld: 'golfpakket', bankvraag: 'qm06' },

    { ld: 'tunneling', titel: 'Klassiek: terug', stap: true, punten: ['Een bal met te weinig energie rolt terug.', 'De heuvel is een <b>barrière</b>.', 'Klassiek komt hij er nooit overheen.'],
      beeld: b('tu-klassiek', 'Een bal rolt tegen een heuvel op en rolt terug. Met meer vaart komt hij eroverheen.', 'qu-heuvel') },
    { ld: 'tunneling', titel: 'Quantum: soms erdoor', stap: true, punten: ['De golf dringt de barrière in en wordt <b>zwakker</b>.', 'Is er aan de andere kant nog iets over?', 'Dan is er een kans dat het deeltje daar is: <b>tunnelen</b>.'],
      beeld: b('tu-golf', 'Een zaklamp schijnt door blaadjes papier. Elk blaadje laat minder licht door.', 'qu-papier') },
    { ld: 'tunneling', titel: 'Kaatsen of doorlaten', stap: true, punten: ['R is de kans op reflectie, T op transmissie.', '<b>R + T = 1</b>', 'Breder of hoger: T wordt <b>kleiner</b>.'],
      beeld: b('tu-rt', 'Van tien deeltjes komt er één door de barrière. Negen kaatsen terug.', 'qu-duizend') },
    { ld: 'tunneling', bankvraag: 'bij15' },

    { ld: 'put', titel: 'Opgesloten golf', stap: true, punten: ['Op beide wanden is Ψ <b>nul</b>.', 'Er past alleen een heel aantal halve golven.', 'Net als bij een gitaarsnaar.'],
      beeld: b('put-wanden', 'Een gitaarsnaar zit aan twee kanten vast. Er passen één, twee of drie bogen in.', 'qu-snaar') },
    { ld: 'put', titel: 'Alleen vaste energieën', stap: true, punten: ['<b>E<sub>n</sub> = n² · h² / (8 · m · L²)</b>', 'De treden liggen steeds <b>verder</b> uit elkaar.', 'Breder (grotere L): alle niveaus <b>lager</b>.'],
      beeld: b('put-niveaus', 'Een trap met treden die steeds verder uit elkaar liggen.', 'qu-trap') },
    { ld: 'put', titel: 'Knopen tellen', stap: true, punten: ['Een <b>knoop</b>: een plek waar Ψ nul is.', 'Toestand n heeft <b>n − 1</b> knopen in de put.', 'Meer knopen: kortere golf, meer energie.'],
      beeld: b('put-knopen', 'Vier bogen in een put. Tussen de bogen liggen drie knopen.', 'qu-knopen') },
    { ld: 'put', bankvraag: 'bij14' },

    { ld: 'orbitalen', titel: 'Een wolk van kansen', stap: true, punten: ['Een elektron draait niet in een baan.', 'Een <b>orbitaal</b> laat zien waar je het kunt vinden.', 'Veel stippen bij elkaar: <b>grote</b> kans.'],
      beeld: b('orb-wolk', 'Een dartbord na een avond gooien. Rond de roos zitten de meeste gaatjes.', 'qu-dart') },
    { ld: 'orbitalen', titel: 'Twee soorten knopen', stap: true, punten: ['<b>Hoekknoop</b>: een vlak waar Ψ nul is, zoals bij 2p.', '<b>Radiale knoop</b>: een bolschil waar Ψ nul is, zoals bij 2s.', 'Samen zijn het er <b>n − 1</b>.'],
      beeld: b('orb-radiaal', 'Een 2s-orbitaal als een ui: een kleine bol, een lege laag en een dikke schil.', 'qu-ui') },
    { ld: 'orbitalen', titel: 'Hoe ver van de kern?', stap: true, punten: ['Dicht bij de kern is |Ψ|² het grootst.', 'Maar daar is weinig <b>ruimte</b>.', 'Verder weg is de bolschil groter.', 'De top ligt dus op een <b>afstand</b>.'],
      beeld: b('orb-afstand', 'Een atoom met een dunne bolschil die groter wordt.', 'bolschil') },
    { ld: 'orbitalen', bankvraag: 'qm19' },

    { ld: 'quantumgetallen', titel: 'Het adres van een elektron', stap: true, tabel: { kop: ['Getal', 'Zegt iets over', 'Mag zijn'], rijen: [['n', 'energie en grootte', '1, 2, 3, …'], ['l', 'vorm (s, p, d)', '0 tot en met n − 1'], ['mₗ', 'richting', '−l tot en met +l'], ['mₛ', 'spin', '+½ of −½']] } },
    { ld: 'quantumgetallen', titel: 'Een flat met kamers', stap: true, punten: ['n is de verdieping, l het soort kamer.', 'p-kamers zijn er <b>drie</b>: mₗ = −1, 0, +1.', 'In elke kamer passen <b>twee</b> elektronen.'],
      beeld: b('qg-richting', 'Drie p-kamers naast elkaar. In elke kamer passen twee elektronen.', 'qu-kamers') },
    { ld: 'quantumgetallen', titel: 'Energie bij één elektron', stap: true, punten: ['<b>E<sub>n</sub> ≈ −13,6 · Z² / n²</b>, in eV', 'De niveaus kruipen naar nul.', 'Meer elektronen? Dan klopt deze formule <b>niet</b>.'],
      beeld: b('qg-een', 'Energieniveaus van waterstof bij −13,6, −3,4, −1,5 en −0,85 elektronvolt.', 'qu-kruipen') },
    { ld: 'quantumgetallen', bankvraag: 'bij11' },
  ]
});
})();
