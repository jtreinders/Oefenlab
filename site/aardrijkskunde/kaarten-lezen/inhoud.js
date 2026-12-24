export const GEBIEDEN = {
  posbank: { naam: 'Posbank (Gelderland)', kort: 'de Posbank', t: 'Een stuwwal op de Veluwe. Landijs duwde de grond hier omhoog.', A: [1350, 2850], B: [2750, 500] },
  geuldal: { naam: 'Gulpen (Limburg)', kort: 'Gulpen', t: 'Beken sneden diepe dalen in het plateau van Zuid-Limburg.', A: [250, 700], B: [2850, 2100] },
  schoorl: { naam: 'Schoorl (Noord-Holland)', kort: 'Schoorl', t: 'Hoge duinen naast een vlakke polder.', A: [900, 2000], B: [2800, 900] }
};
export const ZOOM = [
  { km: 1, schaal: 10000, naam: 'het centrum van Amersfoort' },
  { km: 5, schaal: 50000, naam: 'de stad Amersfoort' },
  { km: 25, schaal: 250000, naam: 'Amersfoort en omgeving' },
  { km: 125, schaal: 1250000, naam: 'Midden-Nederland' }
];
export const UITLEG = [
  { t: 'Een kaart is plat, het land niet', p: 'Op deze kaart zie je bos, heide en wegen bij de Posbank. Je ziet nog niet waar het hoog is.', g: 'posbank', lijnen: 0 },
  { t: 'Hoogtelijnen laten hoogte zien', p: 'Een <b>hoogtelijn</b> verbindt plekken die even hoog liggen. Loop je precies over een hoogtelijn, dan ga je niet omhoog of omlaag. Het getal is de hoogte in meters boven <b>NAP</b>. NAP is het nulpunt voor hoogtes in Nederland.', g: 'posbank', lijnen: 10 },
  { t: 'Van lijn naar lijn', p: 'Hier zit tussen twee lijnen steeds 20 meter hoogteverschil. Ligt een plek tussen de lijnen van 60 en 80? Dan is de hoogte tussen 60 en 80 meter.', g: 'posbank', lijnen: 20 },
  { t: 'Dicht bij elkaar is steil', p: 'Bij Schoorl liggen de lijnen aan de rand van de duinen dicht op elkaar. Daar stijg je veel in een korte afstand: het is <b>steil</b>. In de polder rechtsboven zie je bijna geen lijnen. Daar is het vlak.', g: 'schoorl', lijnen: 10 },
  { t: 'Een lijn over de kaart', p: 'We trekken een rechte lijn van A naar B. Stel je voor dat je het land langs die lijn doorsnijdt en van opzij bekijkt. Dat zijaanzicht heet een <b>doorsnede</b>.', g: 'geuldal', lijnen: 10, AB: 1 },
  { t: 'De doorsnede tekenen', p: 'Kijk waar de lijn een hoogtelijn kruist. Zet op dezelfde afstand van A een punt op die hoogte. Doe dat bij elke hoogtelijn. Verbind daarna de punten.', g: 'geuldal', lijnen: 10, AB: 1, prof: 1 },
  { t: 'De hoogte is uitvergroot', p: 'In een doorsnede maken we de hoogte vaak groter dan in het echt. Anders zie je bijna geen verschil. Hellingen lijken daardoor steiler dan ze zijn.', g: 'geuldal', lijnen: 10, AB: 1, prof: 1 },
  { t: 'Schaal', p: 'Een schaal van 1 : 50 000 betekent: 1 centimeter op de kaart is 50 000 centimeter in het echt. Dat is 500 meter. Van centimeter naar kilometer deel je door 100 000.', zoom: 1 },
  { t: 'Uitzoomen', p: 'Zoom je uit, dan zie je een groter gebied met minder details. Het getal achter de dubbele punt wordt groter. Zo’n kaart heet een <b>kleinschalige</b> kaart. Een kaart met veel details van een klein gebied is <b>grootschalig</b>.', zoom: 3 }
];
export const ZOOMVRAGEN = [
  { z: 0, v: 'Je wilt lopend een straat in het centrum vinden. Is deze kaart geschikt?', g: 'Ja, je ziet losse straten', f: ['Nee, je ziet alleen steden', 'Nee, het gebied is te groot'], u: 'Deze kaart laat een klein gebied met veel details zien.' },
  { z: 3, v: 'Waarvoor is deze kaart het meest geschikt?', g: 'Zien welke steden bij elkaar in de buurt liggen', f: ['Een huisnummer zoeken', 'Een wandeling door het centrum maken'], u: 'Deze kaart laat een groot gebied met weinig details zien.' },
  { z: 1, v: 'Je zoomt uit vanaf deze kaart. Wat gebeurt er?', g: 'Je ziet een groter gebied met minder details', f: ['Je ziet een kleiner gebied met meer details', 'Alleen de kleuren veranderen'], u: 'Uitzoomen geeft overzicht. Details verdwijnen.' },
  { z: 2, v: 'Je zoomt in vanaf deze kaart. Wat gebeurt er met het getal achter de dubbele punt van de schaal?', g: 'Het wordt kleiner', f: ['Het wordt groter', 'Het blijft gelijk'], u: 'Bijvoorbeeld van 1 : 250 000 naar 1 : 50 000. Je kaart laat dan meer details zien.' },
  { z: 3, v: 'Welke schaal past bij deze kaart als je hem 10 centimeter breed afdrukt?', g: '1 : 1 250 000', f: ['1 : 10 000', '1 : 50 000'], u: 'Het gebied is 125 kilometer breed. 1 centimeter is dan 12,5 kilometer.' },
  { z: 0, v: 'Deze kaart is 10 centimeter breed afgedrukt en laat 1 kilometer zien. Welke schaal hoort erbij?', g: '1 : 10 000', f: ['1 : 250 000', '1 : 1 250 000'], u: '1 kilometer is 100 000 centimeter. Gedeeld door 10 is dat 10 000.' },
  { z: 2, v: 'Is deze kaart grootschaliger of kleinschaliger dan een stadsplattegrond?', g: 'Kleinschaliger: groter gebied, minder details', f: ['Grootschaliger: groter gebied, minder details', 'Even grootschalig'], u: 'Een plattegrond laat een klein gebied groot zien. Die is grootschalig.' },
  { z: 1, v: 'Op deze kaart zie je de naam van wijken, maar bijna geen losse huizen. Waarom?', g: 'De kaartmaker laat details weg die te klein worden', f: ['Er staan daar geen huizen', 'De kaart is te oud'], u: 'Weglaten en vereenvoudigen hoort bij kaarten maken. Dat heet generaliseren.' }
];
