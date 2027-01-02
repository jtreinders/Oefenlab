/* Presentatie Kaarten lezen (aardrijkskunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, deel) { return { lab: '../aardrijkskunde/kaarten-lezen/index.html', stap: stap, alt: alt, hulp: hulp, deel: deel, bron: hulp ? undefined : 'Kaart: Kadaster, BRT Achtergrondkaart (CC BY 4.0)' }; };
PRESENTATIELAB.add({
  id: 'kaarten-lezen', vak: 'aardrijkskunde', titel: 'Kaarten lezen', jaren: [1, 2, 3], bank: 'kaarten-lezen', toets: 'kaarten-lezen',
  lab: ['../aardrijkskunde/kaarten-lezen/index.html?tab=oefen', 'Oefen bij Kaarten lezen'],
  omschrijving: 'Hoogtelijnen, doorsnedes en schaal. Met echte kaarten van de Posbank, Schoorl en Gulpen.',
  niveaus: [['gt','vmbo gl/tl','vmbo-gt'],['hv','havo/vwo','havo']],
  leerdoelen: [{ id: 'hoogte' }, { id: 'doorsnede' }, { id: 'schaal' }, { id: 'kiezen' }],
  dias: [
    { ld: 'hoogte', titel: 'Een kaart is plat', stap: true, punten: ['Je ziet bos, heide en wegen bij de Posbank.', 'Je ziet nog <b>niet</b> waar het hoog is.', 'De legenda vertelt wat kleuren betekenen.'],
      beeld: b('plat', 'Kaart van de Posbank met bos, heide en wegen, zonder hoogtelijnen.', '', '#doek') },
    { ld: 'hoogte', titel: 'Hoogtelijnen', stap: true, punten: ['Een lijn door plekken die <b>even hoog</b> liggen', 'Het getal is de hoogte in meters boven NAP.'],
      beeld: b('hoogtelijn', 'Dezelfde kaart van de Posbank, nu met hoogtelijnen en getallen.', '', '#doek') },
    { ld: 'hoogte', titel: 'Van berg naar kaart', stap: true, punten: ['Snijd een berg in gelijke plakken.', 'Bekijk hem van <b>boven</b>.'],
      beeld: b('hoogtelijn', 'Een berg van opzij met lijnen op gelijke hoogte, en dezelfde lijnen van boven gezien.', 'kaart-heuvel') },
    { ld: 'hoogte', titel: 'Van lijn naar lijn', stap: true, punten: ['Hier steeds <b>20 meter</b> verschil', 'Tussen de lijnen van 20 en 40?', 'Dan ben je tussen 20 en 40 meter hoog.'],
      beeld: b('stap', 'Een poppetje klimt over treden van 20 meter.', 'kaart-trap') },
    { ld: 'hoogte', titel: 'Reken de hoogte uit', stap: true, tekst: 'Steeds 5 meter tussen twee lijnen. Je start op 20 m en gaat 6 lijnen omhoog.', som: [['6 × 5 m = 30 m', '', ''], ['20 m + 30 m = <b>50 m</b>', '', '']] },
    { ld: 'hoogte', titel: 'Dicht bij elkaar is steil', stap: true, punten: ['Veel lijnen op een kort stuk: <b>steil</b>', 'Lijnen ver uit elkaar: <b>vlak</b>'],
      beeld: b('steil', 'Een steile en een flauwe helling met evenveel hoogtelijnen.', 'kaart-klim') },
    { ld: 'hoogte', titel: 'De duinen bij Schoorl', stap: true, punten: ['Aan de rand van de duinen: steil', 'In de polder rechtsboven: vlak'],
      beeld: b('steil', 'Kaart van Schoorl met veel hoogtelijnen in de duinen en bijna geen in de polder.', '', '#doek') },
    { ld: 'hoogte', bankvraag: 'bij5' },
    { ld: 'doorsnede', titel: 'Een lijn over de kaart', stap: true, punten: ['Snijd het land door langs de lijn <b>A–B</b>.', 'Bekijk het van opzij.'],
      beeld: b('doorsnede', 'Een taart wordt doorgesneden en van opzij bekeken.', 'kaart-taart') },
    { ld: 'doorsnede', titel: 'Gulpen, Limburg', stap: true, punten: ['De lijn gaat door een <b>dal</b>.', 'Beken sneden dit dal uit.'],
      beeld: b('doorsnede', 'Kaart van Gulpen met hoogtelijnen en een rechte lijn van A naar B.', '', '#doek') },
    { ld: 'doorsnede', titel: 'Zo teken je hem', stap: true, punten: ['Leg een strook papier langs de lijn.', 'Zet een streepje bij elke hoogtelijn.', 'Zet elk punt op de goede <b>hoogte</b>.', 'Verbind de punten.'],
      beeld: b('tekenen', 'Kruisingen met hoogtelijnen worden punten in een grafiek.', 'kaart-punt') },
    { ld: 'doorsnede', titel: 'Let op de assen', stap: true, punten: ['De hoogte is vaak <b>uitvergroot</b>.', 'Hellingen lijken dan steiler dan ze zijn.'],
      beeld: b('uitvergroot', 'Kaart van Gulpen met daaronder de doorsnede van A naar B.', '', '#doek,#profiel') },
    { ld: 'doorsnede', bankvraag: 'kl07' },
    { ld: 'schaal', titel: 'Wat is schaal?', stap: true, punten: ['<b>1 : 50 000</b>', '1 cm op de kaart is 50 000 cm in het echt.'],
      beeld: b('schaal', 'Kaart van de stad Amersfoort op schaal 1 op 50 000.', '', '#doek') },
    { ld: 'schaal', titel: 'Van kaart naar echt', stap: true, tekst: 'Schaal 1 : 50 000, op de kaart 3 cm', som: [['3 × 50 000 = 150 000 cm', '', ''], ['150 000 : 100 000 = <b>1,5 km</b>', '', 'Van centimeter naar kilometer: deel door 100 000.']] },
    { ld: 'schaal', titel: 'De schaal zoeken', stap: true, tekst: 'Op de kaart 4 cm, in het echt 8 km', som: [['8 km = 800 000 cm', '', ''], ['800 000 : 4 = 200 000', '', ''], ['schaal <b>1 : 200 000</b>', '', '']] },
    { ld: 'schaal', bankvraag: 'kl12' },
    { ld: 'kiezen', titel: 'Uitzoomen', stap: true, punten: ['Groter gebied, <b>minder details</b>', 'Het getal achter de dubbele punt wordt groter.'],
      beeld: b('uitzoomen', 'Uitzoomen: het gebied wordt groter en het huis wordt steeds kleiner getekend.', 'kaart-zoom') },
    { ld: 'kiezen', titel: 'Grootschalig of kleinschalig?', stap: true, tabel: { kop: ['', 'Grootschalig', 'Kleinschalig'], rijen: [['Gebied', 'klein', 'groot'], ['Details', 'veel', 'weinig'], ['Voorbeeld', 'plattegrond van een wijk', 'kaart van Europa'], ['Schaal', '1 : 10 000', '1 : 10 000 000']] } },
    { ld: 'kiezen', titel: 'Midden-Nederland', stap: true, punten: ['Kleine straten zijn <b>weg</b>.', 'Wegen zijn dikker getekend dan ze zijn.', 'De kaartmaker kiest wat blijft staan.'],
      beeld: b('uitzoomen', 'Kaart van Midden-Nederland met steden en snelwegen.', '', '#doek') },
    { ld: 'kiezen', bankvraag: 'kl15' },
  ]
});
})();
