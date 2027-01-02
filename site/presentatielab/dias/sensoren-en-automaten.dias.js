/* Presentatie Sensoren en automaten (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'sensoren-en-automaten') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
var foto = function (naam, w, h, alt, bron) { return { src: '../natuurkunde/sensoren-en-automaten/foto/' + naam + '.webp', w: w, h: h, alt: alt, bron: bron }; };
PRESENTATIELAB.add({
  id: 'sensoren-en-automaten', vak: 'natuurkunde', titel: 'Sensoren en automaten', jaren: [3, 4], bank: 'sensoren-en-automaten', toets: 'sensoren-en-automaten',
  lab: ['../natuurkunde/sensoren-en-automaten/index.html?tab=oefen', 'Oefen bij Sensoren en automaten'],
  omschrijving: 'Hoe een automaat meet, beslist en doet: sensoren kiezen, meten, sturen en regelen, LDR en NTC, de transistor, ijken en testen. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo', 'vmbo-gt']],
  leerdoelen: [{ id: 'onderdelen' }, { id: 'kiezen' }, { id: 'soorten' }, { id: 'grens' }, { id: 'dimmen' }, { id: 'signaal' }, { id: 'transistor' }, { id: 'ijken' }, { id: 'testen' }],
  dias: [
    { ld: 'onderdelen', titel: 'Meten, beslissen, doen', stap: true, punten: ['De <b>sensor</b> meet iets.', 'De <b>verwerker</b> beslist.', 'De <b>actuator</b> doet iets: licht geven, draaien, verwarmen.'],
      beeld: b('automaat', 'Een sensor, een verwerker en een lamp op een rij. De sensor meet dat het donker wordt en de lamp gaat aan.') },
    { ld: 'onderdelen', titel: 'Jij kunt het ook', stap: true, punten: ['Je <b>ogen</b> zien de bal: sensor.', 'Je <b>hersenen</b> beslissen: verwerker.', 'Je <b>arm</b> vangt: actuator.'],
      beeld: b('automaat', 'Iemand ziet een bal aankomen, beslist en vangt hem.', 'sa-vangen') },
    { ld: 'onderdelen', bankvraag: 'se02' },

    { ld: 'kiezen', titel: 'Wat doet een sensor?', stap: true, punten: ['Een sensor zet iets uit de omgeving om in een <b>elektrisch signaal</b>.', 'Meer licht geeft bijvoorbeeld een groter signaal.'],
      beeld: b('sensor', 'Zwak en fel licht gaan een sensor in. Er komt een klein of groot signaal uit.', 'sa-vertaler') },
    { ld: 'kiezen', titel: 'De LDR: voelt licht', punten: ['<b>Veel licht</b>: kleine weerstand.', '<b>Donker</b>: grote weerstand.', 'In een lantaarn en een nachtlampje.'],
      foto: foto('ldr', 560, 390, 'Een LDR: een rond plaatje met een kronkelende baan en twee draden.', 'Foto: Suyash Dwivedi, <a href="https://commons.wikimedia.org/wiki/File:25mm_light-dependent_resistor_(LDR)_(2).jpg">Wikimedia Commons</a>, CC BY-SA 4.0') },
    { ld: 'kiezen', titel: 'De NTC: voelt temperatuur', punten: ['<b>Warm</b>: kleine weerstand.', '<b>Koud</b>: grote weerstand.', 'In een thermostaat en een koelkast.'],
      foto: foto('ntc', 640, 577, 'Een NTC: een klein bolletje aan twee dunne draden.', 'Foto: Ansgar Hellwig, <a href="https://commons.wikimedia.org/wiki/File:NTC_bead.jpg">Wikimedia Commons</a>, CC BY-SA 2.0 DE') },
    { ld: 'kiezen', titel: 'De bewegingssensor', punten: ['Merkt <b>warme</b> mensen en dieren op die bewegen.', 'In een buitenlamp, een alarm of een toilet.', 'Let op: een kat telt ook mee.'],
      foto: foto('pir', 382, 640, 'Een lichtschakelaar met een bolle witte bewegingssensor.', 'Foto: Z22, <a href="https://commons.wikimedia.org/wiki/File:Light_switch_with_passive_infrared_sensor.jpg">Wikimedia Commons</a>, CC BY-SA 4.0') },
    { ld: 'kiezen', bankvraag: 'se05' },
    { ld: 'kiezen', bankvraag: 'se06' },

    { ld: 'soorten', titel: 'Meten, sturen of regelen?', stap: true, tabel: { kop: ['', 'Wat doet het?', 'Voorbeeld'], rijen: [['<b>Meetsysteem</b>', 'laat alleen een waarde zien', 'thermometer'], ['<b>Stuursysteem</b>', 'doet iets, maar meet het resultaat niet', 'broodrooster'], ['<b>Regelsysteem</b>', 'meet het resultaat steeds opnieuw', 'thermostaat']] } },
    { ld: 'soorten', titel: 'Terugkoppeling', stap: true, punten: ['De verwarming gaat aan.', 'De kamer wordt warmer.', 'De sensor meet dat <b>weer</b>.', 'Dat heet <b>terugkoppeling</b>.'],
      beeld: b('soorten', 'Een temperatuursensor, een verwerker en een verwarming. Een pijl loopt van de verwarming terug naar de sensor.') },
    { ld: 'soorten', titel: 'Ogen dicht of open', stap: true, punten: ['Ogen <b>dicht</b> naar de deur lopen: sturen.', 'Ogen <b>open</b>: je ziet steeds waar je bent en past je aan. Regelen.'],
      beeld: b('soorten', 'Iemand loopt met de ogen dicht en daarna met de ogen open naar een deur.', 'sa-lopen') },
    { ld: 'soorten', bankvraag: 'bij6' },

    { ld: 'grens', titel: 'Eén of twee grenzen', stap: true, punten: ['Met <b>één</b> grens gaat de verwarming steeds aan en uit.', 'Met <b>twee</b> grenzen niet.', 'Aan onder 19 °C, uit boven 21 °C.', 'Daartussen blijft het zoals het was.'],
      beeld: b('grenzen', 'Een balk met de temperatuur. Links aan, rechts uit, in het midden blijft de verwarming zoals hij was.') },
    { ld: 'grens', titel: 'Net als de vaatwasser', stap: true, punten: ['Aanzetten bij elk bord? Dan is hij steeds aan en uit.', 'Wachten tot hij vol is? Dan draait hij maar één keer.'],
      beeld: b('grenzen', 'Een vaatwasser draait eerst bij elk bord en daarna pas als hij vol is.', 'sa-vaat') },
    { ld: 'grens', bankvraag: 'bij7' },

    { ld: 'dimmen', titel: 'Een lamp dimmen', stap: true, punten: ['In een eenvoudige dimmer zit een <b>regelbare weerstand</b>.', 'Die staat in <b>serie</b> met de lamp.', 'Meer weerstand: minder stroom.', 'De lamp brandt <b>zwakker</b>.'],
      beeld: b('dimmer', 'Een kring met een batterij van 12 volt, een dimmer en een lamp. Je ziet de stroom kleiner worden.') },
    { ld: 'dimmen', titel: 'Rekenen aan een dimmer', stap: true, tekst: 'Een lamp van 24 Ω en een dimmer van 24 Ω staan in serie op 12 V.', som: [['24 + 24 = 48 Ω', '', 'totale weerstand'], ['12 : 48 = 0,25 A', '', 'I = U : R']],
      beeld: b('dimmer', 'Een fietser rijdt snel over de weg en langzaam door mul zand.', 'sa-zand') },
    { ld: 'dimmen', bankvraag: 'bij9' },

    { ld: 'signaal', titel: 'Van weerstand naar spanning', stap: true, punten: ['Zet de LDR in <b>serie</b> met een vaste weerstand.', 'Samen verdelen ze de 5 V.', 'Meer licht: de LDR krijgt <b>minder</b> spanning.', 'De vaste weerstand krijgt dan <b>meer</b>.'],
      beeld: b('weerstand', 'Een LDR en een vaste weerstand in serie op 5 volt. Een balk laat zien hoe ze de spanning verdelen.') },
    { ld: 'signaal', titel: 'Denk aan een kraan', stap: true, punten: ['Meer licht: de kraan gaat verder open.', 'De weerstand is dan kleiner.', 'Er loopt <b>meer stroom</b>.'],
      beeld: b('weerstand', 'Een kraan gaat verder open als er meer licht is.', 'sa-kraan') },
    { ld: 'signaal', bankvraag: 'se14' },

    { ld: 'transistor', titel: 'De transistor', stap: true, punten: ['Drie aansluitingen: <b>basis</b>, <b>collector</b>, <b>emitter</b>.', 'Een <b>kleine</b> stroom gaat door de basis.', 'Die zet een <b>grote</b> stroom aan, van collector naar emitter.'],
      beeld: b('transistor', 'Een kleine hand draait een grote kraan open.', 'sa-hand') },
    { ld: 'transistor', titel: 'De schemerschakeling', stap: true, punten: ['Overdag is de LDR klein: er gaat geen stroom door de basis.', 'In het donker wordt de LDR <b>groot</b>.', 'Dan gaat er wel stroom door de basis.', 'De lamp gaat <b>aan</b>.'],
      beeld: b('transistor', 'Een schakeling met een LDR, een weerstand, een transistor en een lamp. In het donker gaat de lamp branden.') },
    { ld: 'transistor', bankvraag: 'se18' },

    { ld: 'ijken', titel: 'IJken', stap: true, punten: ['Een sensor geeft <b>volt</b>, geen graden.', 'Meet de spanning bij temperaturen die je al <b>kent</b>.', 'Smeltend ijs is 0 °C, kokend water is 100 °C.'],
      beeld: b('ijken', 'Een thermometer en een sensor staan samen in ijswater, lauw water en heet water.', 'sa-water') },
    { ld: 'ijken', titel: 'De ijklijn aflezen', stap: true, punten: ['Zet de metingen in een grafiek en trek een lijn.', 'Zoek de spanning op de <b>verticale</b> as.', 'Ga naar de lijn en dan naar <b>beneden</b>.'],
      beeld: b('ijken', 'Een grafiek van de spanning tegen de temperatuur met een rechte ijklijn. Bij 0,85 volt hoort 35 graden.') },
    { ld: 'ijken', titel: 'Het meetbereik', stap: true, punten: ['Elke sensor werkt goed tussen twee grenzen.', 'Dat heet het <b>meetbereik</b>.', 'Daarbuiten kun je de meting <b>niet vertrouwen</b>.'],
      beeld: b('bereik', 'Een brief, een mens en een auto staan op dezelfde weegschaal. De auto is te zwaar.', 'sa-weeg') },
    { ld: 'ijken', bankvraag: 'se21' },

    { ld: 'testen', titel: 'Ontwerpen in stappen', stap: true, genummerd: true, punten: ['Schrijf <b>eisen</b> op die je kunt meten.', '<b>Maak</b> je ontwerp.', '<b>Test</b> of het aan de eisen voldoet.', '<b>Verbeter</b> één ding en test opnieuw.'],
      beeld: b('ontwerpen', 'Een kok proeft de soep, doet er zout bij en proeft opnieuw.', 'sa-soep') },
    { ld: 'testen', titel: 'Haalt de thermostaat de eisen?', stap: true, punten: ['De kamer blijft boven 18 °C.', 'De kamer blijft onder 22 °C.', 'De verwarming gaat niet te vaak aan en uit.', 'Lukt er één niet? Verander <b>één ding</b>.'],
      beeld: b('ontwerpen', 'Een huis met een grafiek van de temperatuur en drie eisen. Achter elke eis staat of hij is gehaald.') },
    { ld: 'testen', bankvraag: 'bij18' }
  ]
});
})();
