/* Presentatie Wolken en onweer (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/wolken-en-onweer/index.html', stap: stap, alt: alt, hulp: hulp, niveau: 'vmbo' }; };
PRESENTATIELAB.add({
  id: 'wolken-en-onweer', vak: 'natuurkunde', titel: 'Wolken en onweer', jaren: [3, 4], bank: 'wolken-en-onweer', toets: 'wolken-en-onweer',
  lab: ['../natuurkunde/wolken-en-onweer/index.html?tab=oefen', 'Oefen bij Wolken en onweer'],
  omschrijving: 'Luchtvochtigheid en dauwpunt, dauw en mist, stapelwolken, bliksem en donder, en de gevoelstemperatuur. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo', 'vmbo-kgt']],
  leerdoelen: [{ id: 'vocht' }, { id: 'dauwpunt' }, { id: 'condens' }, { id: 'wolk' }, { id: 'onweer' }, { id: 'donder' }, { id: 'veilig' }, { id: 'gevoel' }],
  dias: [
    { ld: 'vocht', titel: 'Waterdamp in de lucht', stap: true, punten: ['Waterdamp is water als <b>gas</b>. Je ziet het niet.', 'In warme lucht past <b>meer</b> waterdamp.', '20 °C: 17,2 gram per m³.', '5 °C: 6,8 gram per m³.'],
      beeld: b('grens', 'Een grafiek: hoe warmer de lucht, hoe meer waterdamp erin past.') },
    { ld: 'vocht', titel: 'Een grote en een kleine emmer', stap: true, punten: ['Er zit evenveel water in.', 'De kleine emmer is bijna <b>vol</b>.', 'Koude lucht is als de kleine emmer.'],
      beeld: b('grens', 'Een grote en een kleine emmer met evenveel water. De kleine is bijna vol.', 'wo-emmer') },
    { ld: 'vocht', titel: 'Hoe vol is de lucht?', stap: true, punten: ['<b>Luchtvochtigheid</b> = wat erin zit : wat erin past × 100 %.', '8,6 : 17,2 × 100 % = 50 %', '100 %: de lucht is vol.'],
      beeld: b('procent', 'Een grafiek met de hoeveelheid waterdamp die in de lucht zit en de hoeveelheid die erin past.') },
    { ld: 'vocht', bankvraag: 'wo05' },

    { ld: 'dauwpunt', titel: 'Het dauwpunt', stap: true, punten: ['Lucht koelt af: er past minder waterdamp in.', 'Bij één temperatuur is de lucht precies <b>vol</b>.', 'Dat is het <b>dauwpunt</b>.'],
      beeld: b('dauwpunt', 'Een grafiek. Ga van de hoeveelheid waterdamp naar de lijn en dan omlaag: daar lees je het dauwpunt af.') },
    { ld: 'dauwpunt', titel: 'Een koud glas', stap: true, punten: ['Het glas is kouder dan het dauwpunt.', 'Waterdamp wordt water op het glas.', 'Het water komt <b>uit de lucht</b>.'],
      beeld: b('dauwpunt', 'Een glas met een koud drankje wordt aan de buitenkant nat.', 'wo-glas') },
    { ld: 'dauwpunt', bankvraag: 'wo12' },

    { ld: 'condens', titel: 'Kouder dan het dauwpunt', stap: true, punten: ['Er past minder in dan er zit.', 'De rest wordt water: <b>condenseren</b>.', '12,8 − 6,8 = 6,0 gram water.'],
      beeld: b('druppels', 'Lucht koelt verder af. Een deel van de waterdamp wordt druppels.') },
    { ld: 'condens', titel: 'De emmer loopt over', stap: true, punten: ['De lucht koelt af: de emmer <b>krimpt</b>.', 'Wat er niet meer in past, loopt eruit.'],
      beeld: b('druppels', 'Een emmer krimpt en loopt over.', 'wo-over') },
    { ld: 'condens', titel: 'Dauw en mist', stap: true, punten: ['<b>Dauw</b>: druppels op koud gras.', '<b>Mist</b>: druppels in de lucht zelf.', 'Een koud raam beslaat om dezelfde reden.'],
      beeld: b('dauw', 'Een heldere nacht. Het gras koelt af tot onder het dauwpunt en er komen druppels op.') },
    { ld: 'condens', bankvraag: 'wo16' },

    { ld: 'wolk', titel: 'Lucht stijgt en koelt af', stap: true, punten: ['De zon warmt de grond op, de grond de lucht.', 'Warme lucht <b>stijgt</b>.', 'Hoger zet de lucht uit en koelt af.', 'Ongeveer 1 °C per 100 meter.'],
      beeld: b('stijgt', 'Een bel warme lucht stijgt op, wordt groter en koelt af.') },
    { ld: 'wolk', titel: 'Hier begint de wolk', stap: true, punten: ['Bij het <b>dauwpunt</b> ontstaan druppels.', 'Elke graad verschil: 125 meter.', '24 − 12 = 12 graden', '12 × 125 = <b>1500 m</b>'],
      beeld: b('basis', 'Stijgende lucht bereikt het dauwpunt. Op die hoogte begint de wolk.') },
    { ld: 'wolk', titel: 'Een buienwolk', stap: true, punten: ['Bij condenseren komt <b>warmte</b> vrij.', 'De lucht blijft stijgen.', 'De wolk wordt soms meer dan 10 km hoog.', 'Bovenin zitten ijs en hagel.'],
      beeld: b('bui', 'Een stapelwolk groeit door tot een hoge buienwolk met ijs bovenin.') },
    { ld: 'wolk', bankvraag: 'wo23' },

    { ld: 'onweer', titel: 'Botsend ijs', stap: true, punten: ['IJsdeeltjes en hagelkorrels <b>botsen</b>.', 'Er gaat lading over.', 'IJsdeeltje: <b>plus</b>. Hagelkorrel: <b>min</b>.'],
      beeld: b('botsing', 'Lichte ijsdeeltjes botsen tegen zware hagelkorrels. Er gaat lading over.') },
    { ld: 'onweer', titel: 'Boven plus, onder min', stap: true, punten: ['Lichte ijsdeeltjes gaan omhoog.', 'Zware hagelkorrels blijven laag.', 'De grond onder de wolk wordt <b>positief</b>.'],
      beeld: b('lading', 'Een buienwolk met plus bovenin en min onderin. De grond eronder is positief.') },
    { ld: 'onweer', titel: 'Bliksem: een reuzenvonk', stap: true, punten: ['Lucht geleidt normaal geen stroom.', 'Bij een heel groot verschil in lading lukt het toch.', 'De lading springt over: <b>bliksem</b>.'],
      beeld: b('bliksem', 'Een zwak spoor gaat met sprongen omlaag. Daarna volgt de felle bliksem.') },
    { ld: 'onweer', titel: 'Net als een vonkje', stap: true, punten: ['Je loopt over tapijt en krijgt lading.', 'Bij de deurklink springt een <b>vonkje</b> over.', 'Bliksem is hetzelfde, maar veel groter.'],
      beeld: b('bliksem', 'Een hand komt bij een deurklink. Er springt een vonkje over.', 'wo-vonk') },
    { ld: 'onweer', bankvraag: 'wo28' },

    { ld: 'donder', titel: 'Hoe ver weg is het?', stap: true, punten: ['De lucht wordt heel heet en zet snel uit: <b>donder</b>.', 'Geluid doet <b>3 seconden</b> over 1 km.', '9 seconden tellen: 9 : 3 = 3 km.'],
      beeld: b('donder', 'Bliksem in de verte. Het geluid van de donder komt later aan dan het licht.') },
    { ld: 'donder', titel: 'Licht wint altijd', stap: true, punten: ['Het licht is er <b>meteen</b>.', 'Het geluid komt later.', 'Steeds minder seconden? Het onweer komt dichterbij.'],
      beeld: b('donder', 'Licht en geluid leggen dezelfde weg af. Het licht is er meteen.', 'wo-tellen') },
    { ld: 'donder', bankvraag: 'wo32' },

    { ld: 'veilig', titel: 'Hier ben je veilig', stap: true, punten: ['In een <b>huis</b>.', 'In een <b>auto</b> met een metalen dak.', 'Niet onder een losse boom, niet in het water.', 'Open veld: hurk, met je voeten tegen elkaar.'],
      beeld: b('veilig', 'Een huis en een auto zijn veilige plekken bij onweer. Een losse boom en water niet.') },
    { ld: 'veilig', titel: 'Waarom is een auto veilig?', stap: true, punten: ['De lading gaat door het <b>metaal</b>.', 'Ze gaat om je heen naar de grond.', 'Dat heet een <b>kooi van Faraday</b>.'],
      beeld: b('veilig', 'Iemand staat in een metalen kooi. De lading loopt langs de buitenkant naar de grond.', 'wo-kooi') },
    { ld: 'veilig', bankvraag: 'wo38' },

    { ld: 'gevoel', titel: 'Wind blaast je warmte weg', stap: true, punten: ['Om je huid zit een laagje <b>warme lucht</b>.', 'Wind blaast dat weg.', 'Het voelt kouder: de <b>gevoelstemperatuur</b>.'],
      beeld: b('wind', 'Wind blaast het laagje warme lucht bij de huid weg.') },
    { ld: 'gevoel', titel: 'Soep blazen', stap: true, punten: ['Je blaast de warme lucht boven de soep weg.', 'De soep koelt <b>sneller</b> af.', 'Hij wordt niet kouder dan de kamer.'],
      beeld: b('wind', 'Een kom soep dampt. Dan blaast iemand de warme lucht weg.', 'wo-soep') },
    { ld: 'gevoel', titel: 'Warm en vochtig', stap: true, punten: ['Zweet verdampt en neemt <b>warmte</b> mee.', 'In vochtige lucht verdampt zweet slecht.', 'Je koelt slecht af: het voelt benauwd.'],
      beeld: b('zweet', 'Zweet verdampt goed in droge lucht en slecht in vochtige lucht.') },
    { ld: 'gevoel', bankvraag: 'wo43' },
  ]
});
})();
