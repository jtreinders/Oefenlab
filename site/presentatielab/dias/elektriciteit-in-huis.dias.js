/* Presentatie Elektriciteit in huis (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'elektriciteit-in-huis') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'elektriciteit-in-huis', vak: 'natuurkunde', titel: 'Elektriciteit in huis', jaren: [2, 3, 4], bank: 'elektriciteit-in-huis', toets: 'elektriciteit-in-huis',
  lab: ['../natuurkunde/elektriciteit-in-huis/index.html?tab=oefen', 'Oefen bij Elektriciteit in huis'],
  omschrijving: 'Van de meterkast naar het stopcontact: groepen, overbelasting, kortsluiting, de aardlekschakelaar en veilige snoeren. Met de bewegende beelden uit het lab.',
  niveaus: [['bb', 'vmbo basis', 'vmbo-bk'], ['kb', 'vmbo kader', 'vmbo-kgt'], ['gt', 'vmbo gl/tl', 'vmbo-gt']],
  leerdoelen: [{ id: 'groepen' }, { id: 'overbelasting' }, { id: 'kortsluiting' }, { id: 'aardlek' }, { id: 'veilig' }],
  dias: [
    { ld: 'groepen', titel: 'Van meterkast naar stopcontact', stap: true, punten: ['De stroom komt binnen in de <b>meterkast</b>.', 'Daar wordt hij verdeeld over <b>groepen</b>.', 'Elke groep heeft een eigen beveiliging: de <b>automaat</b>.'],
      beeld: b('groepen', 'Meterkast met drie groepen: keuken, woonkamer en badkamer. Elke groep heeft een eigen automaat.') },
    { ld: 'groepen', titel: 'Waarom groepen?', stap: true, punten: ['Denk aan een school met drie gangen.', 'Is er iets mis in één gang, dan gaat alleen die deur dicht.', 'In huis werkt de rest dan ook <b>gewoon door</b>.'],
      beeld: b('groepen', 'Een school met drie gangen. Alleen de deur van de gang met een probleem gaat dicht.', 'eh-gangen') },
    { ld: 'groepen', titel: 'Alles staat parallel', stap: true, punten: ['Elk stopcontact geeft <b>230 V</b>.', 'Ieder apparaat heeft zijn <b>eigen weg</b>.', 'Zet je de tv uit, dan blijft de lamp branden.', 'In de draad naar de meterkast komen alle stromen samen.'],
      beeld: b('parallel', 'Een groep met een kachel, een tv en een lamp naast elkaar. Alle stromen komen samen bij de automaat.') },
    { ld: 'groepen', bankvraag: 'eh03' },

    { ld: 'overbelasting', titel: 'Te veel tegelijk', stap: true, punten: ['Veel sterke apparaten aan: de stroom in de groep wordt <b>te groot</b>.', 'Dat heet <b>overbelasting</b>.', 'De automaat schakelt uit bij meer dan <b>16 A</b>.'],
      beeld: b('overbelasting', 'In de keuken staan de waterkoker en de oven samen aan. De automaat van die groep schakelt uit.') },
    { ld: 'overbelasting', titel: 'Waarom is dat gevaarlijk?', stap: true, punten: ['De draden zitten in de muur.', 'Bij te veel stroom worden ze <b>heet</b>.', 'Zonder automaat kan er <b>brand</b> ontstaan.'],
      beeld: b('overbelasting', 'Een draad in de muur wordt heet door te veel stroom. Dan zet de automaat de groep uit.', 'eh-heet') },
    { ld: 'overbelasting', titel: 'Hoeveel past er op een groep?', stap: true, som: [['P = U · I', '', 'vermogen = spanning × stroomsterkte'], ['230 · 16 = 3680 W', '', 'Meer mag er niet aan staan.']],
      beeld: b('rekenen', 'Een emmer waar 3680 watt in past. De oven en de waterkoker samen passen er niet in.', 'eh-emmer') },
    { ld: 'overbelasting', titel: 'Past dit?', stap: true, tekst: 'Een oven van 2500 W en een broodrooster van 900 W staan samen aan.', som: [['2500 + 900 = 3400 W', '', 'Minder dan 3680 W: het past.'], ['3400 : 230 = 14,8 A', '', 'Minder dan 16 A: het klopt.']],
      beeld: b('rekenen', 'Een balk met het vermogen van de oven en het broodrooster samen. De balk blijft onder de grens van de groep.') },
    { ld: 'overbelasting', bankvraag: 'eh09' },
    { ld: 'overbelasting', bankvraag: 'eh10' },

    { ld: 'kortsluiting', titel: 'Kortsluiting', stap: true, punten: ['Twee draden raken elkaar.', 'De stroom gaat terug <b>zonder door een apparaat</b> te gaan.', 'Er is bijna geen weerstand: de stroom wordt in één klap heel groot.'],
      beeld: b('kortsluiting', 'De stroom gaat door een lamp. Dan raken de draden elkaar en neemt bijna alle stroom de korte weg.', 'eh-kort') },
    { ld: 'kortsluiting', titel: 'De automaat grijpt in', stap: true, punten: ['De automaat merkt de grote stroom.', 'Hij schakelt de groep <b>meteen</b> uit.', 'In oude huizen zit een <b>zekering</b>: daarin smelt een dun draadje door.'],
      beeld: b('kortsluiting', 'Kortsluiting in de keuken. De automaat van de keuken schakelt uit en de woonkamer werkt door.') },
    { ld: 'kortsluiting', bankvraag: 'eh15' },

    { ld: 'aardlek', titel: 'Niet alles komt terug', stap: true, punten: ['Normaal gaat er <b>evenveel stroom heen als terug</b>.', 'Lekt er stroom weg, dan komt er minder terug.', 'Dat kan via een mens naar de grond.'],
      beeld: b('aardlek', 'Een wasmachine met een fout. Een deel van de stroom gaat door een persoon naar de grond.') },
    { ld: 'aardlek', titel: 'De aardlekschakelaar telt', stap: true, punten: ['Hij vergelijkt de stroom <b>heen</b> en <b>terug</b>.', 'Is het verschil meer dan <b>30 mA</b>, dan schakelt hij heel snel uit.'],
      beeld: b('aardlek', 'Bij een poort gaan vijf poppetjes heen en komen er vier terug. Dan klopt het niet.', 'huis-poort') },
    { ld: 'aardlek', titel: 'Zo ziet hij eruit', punten: ['Hij zit in de meterkast.', 'Met de <b>testknop</b> controleer je of hij nog werkt.'],
      foto: { src: '../natuurkunde/elektriciteit-in-huis/foto/aardlekschakelaar.webp', w: 697, h: 822, alt: 'Een aardlekschakelaar met een hendel en een testknop.', bron: 'Foto: Kirschblut, <a href="https://commons.wikimedia.org/wiki/File:FI-Schutzschalter.jpg">Wikimedia Commons</a>, publiek domein' } },
    { ld: 'aardlek', titel: 'Waarom heb je er twee?', stap: true, punten: ['Een stroom van <b>0,1 A</b> door je lichaam kan al dodelijk zijn.', 'De automaat merkt dat niet: die wacht tot 16 A.', 'De <b>automaat</b> beschermt de draden.', 'De <b>aardlekschakelaar</b> beschermt mensen.'],
      beeld: b('waarom-twee', 'Drie balken: aardlekschakelaar 30 milliampère, gevaarlijk 100 milliampère, automaat 16 000 milliampère.', 'eh-grens') },
    { ld: 'aardlek', bankvraag: 'eh20' },

    { ld: 'veilig', titel: 'Drie draden in een snoer', stap: true, punten: ['<b>Bruin</b>: fasedraad. Hier staat spanning op.', '<b>Blauw</b>: nuldraad. Hier gaat de stroom terug.', '<b>Geelgroen</b>: aarddraad. Die is voor de veiligheid.'],
      beeld: b('aarddraad', 'Een stekker en een apparaat met drie draden ertussen: bruin, blauw en geelgroen.') },
    { ld: 'veilig', titel: 'Wat doet de aarddraad?', stap: true, punten: ['Hij zit vast aan de metalen kast.', 'Komt er spanning op de kast, dan loopt de stroom weg door de <b>aarddraad</b>.', 'De aardlekschakelaar schakelt dan uit.'],
      beeld: b('aarddraad', 'Een wasmachine met een fout. De stroom gaat door de aarddraad naar de grond en niet door de persoon.', 'eh-nood') },
    { ld: 'veilig', titel: 'Dubbel geïsoleerd', stap: true, punten: ['Een föhn of oplader heeft geen aarddraad.', 'De draden zijn geïsoleerd én de buitenkant is van kunststof.', 'Je herkent het aan het <b>vierkant in een vierkant</b>.'],
      beeld: b('isolatie', 'Het teken voor dubbele isolatie: een vierkant in een vierkant.') },
    { ld: 'veilig', titel: 'De stroom valt uit. Wat nu?', stap: true, genummerd: true, punten: ['Kijk welke schakelaar uit staat.', 'Zet alle groepen uit en de aardlekschakelaar aan.', 'Zet de groepen <b>één voor één</b> weer aan.', 'Gaat het mis? Dan zit de fout in die groep.'],
      beeld: b('storing', 'Groepen worden één voor één aangezet. Bij groep 2 gaat het mis.', 'eh-zoek') },
    { ld: 'veilig', bankvraag: 'eh26' }
  ]
});
})();
