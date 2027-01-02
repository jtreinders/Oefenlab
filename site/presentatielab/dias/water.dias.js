/* Presentatie Water (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'waterlab') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'water', vak: 'natuurkunde', titel: 'Water', jaren: [1, 2], bank: 'water', toets: 'water',
  lab: ['../natuurkunde/waterlab/index.html?tab=oefen', 'Oefen bij Water'],
  omschrijving: 'IJs, water en waterdamp, neerslag, de thermometer, faseovergangen, koken, smeltpunt en kookpunt, en zout op de weg. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo', 'vmbo-kgt']],
  leerdoelen: [{ id: 'fasen' }, { id: 'kristal' }, { id: 'drijf' }, { id: 'neerslag' }, { id: 'thermo' }, { id: 'soorten' }, { id: 'ijken' }, { id: 'overgang' }, { id: 'koken' }, { id: 'punten' }, { id: 'zout' }, { id: 'diagram' }],
  dias: [
    { ld: 'fasen', titel: 'Drie fasen', stap: true, punten: ['<b>Vast</b>: ijs', '<b>Vloeibaar</b>: water', '<b>Gas</b>: waterdamp', 'Het blijven steeds dezelfde <b>watermoleculen</b>.'],
      beeld: b('fasen-drie', 'Een bekerglas met ijs en water. In het vergrootglas zie je de watermoleculen.') },
    { ld: 'fasen', titel: 'Wat zie je bij een fluitketel?', stap: true, punten: ['Vlak bij de tuit zie je <b>niets</b>: dat is waterdamp.', 'Verderop zie je een wit wolkje.', 'Dat zijn kleine <b>druppeltjes</b> water.'],
      beeld: b('fasen-damp', 'Een kokende fluitketel. Vlak bij de tuit zie je niets, verderop een wit wolkje van druppeltjes.', 'wt-fluitketel') },
    { ld: 'fasen', bankvraag: 'bij2' },

    { ld: 'kristal', titel: 'Een vast patroon', stap: true, punten: ['In ijs liggen de moleculen in een <b>regelmatig patroon</b>.', 'Dat heet een <b>kristalstructuur</b>.', 'Het heeft <b>zes hoeken</b>.', 'Ook een sneeuwkristal heeft er zes.'],
      beeld: b('fasen-kristal', 'IJs met in het vergrootglas watermoleculen in een patroon met zes hoeken.') },
    { ld: 'kristal', bankvraag: 'bij5' },

    { ld: 'drijf', titel: 'PLUS: waarom ijs drijft', stap: true, punten: ['Water wordt <b>groter</b> als het bevriest.', 'De dichtheid van ijs is dus <b>kleiner</b>: ijs drijft.', 'Een volle fles in de vriezer barst.', 'Vissen leven onder het ijs gewoon door.'],
      beeld: b('fasen-drijft', 'Water in een fles bevriest en de fles barst. Een sloot vriest van boven dicht.', 'wt-vriezer') },
    { ld: 'drijf', bankvraag: 'p1' },

    { ld: 'neerslag', titel: 'Vloeibaar of vast?', stap: true, punten: ['Vloeibaar: <b>regen</b> en <b>dauw</b>.', 'Vast: <b>sneeuw</b>, <b>hagel</b>, <b>rijp</b> en <b>ijzel</b>.'],
      beeld: b('neerslag-regen', 'Zes soorten neerslag: regen, dauw, sneeuw, hagel, rijp en ijzel.') },
    { ld: 'neerslag', titel: 'Hoe ontstaat dauw?', stap: true, punten: ['’s Nachts koelt het gras af.', 'Waterdamp uit de lucht wordt <b>vloeibaar</b> op het gras.', 'Het heeft dus niet geregend.'],
      beeld: b('neerslag-dauw', 'In een koude nacht ontstaan druppeltjes op het gras.', 'wt-dauw') },
    { ld: 'neerslag', titel: 'Hoe ontstaat hagel?', stap: true, punten: ['De wind blaast een druppel omhoog. Hij bevriest.', 'Hij valt en gaat weer omhoog.', 'Elke ronde komt er een <b>laagje ijs</b> bij.'],
      beeld: b('neerslag-hagel', 'Een hagelsteen wordt steeds omhoog geblazen en krijgt elke ronde een laagje ijs.', 'wt-hagel') },
    { ld: 'neerslag', titel: 'Rijp', punten: ['Waterdamp wordt <b>meteen ijs</b>.', 'Je ziet witte kristallen op de tak.'],
      foto: { src: '../natuurkunde/waterlab/beeld/rijp.webp', w: 1200, h: 800, alt: 'Een takje met dikke, witte ijskristallen.', bron: 'Foto: W.carter, <a href="https://commons.wikimedia.org/wiki/File:Hoar_frost_on_a_branch_in_Tuntorp_7.jpg">Wikimedia Commons</a>, CC BY-SA 4.0' } },
    { ld: 'neerslag', titel: 'IJzel', punten: ['Regen bevriest op de koude tak.', 'Je ziet een <b>glad, helder laagje</b> ijs.', 'Op de weg is ijzel spekglad.'],
      foto: { src: '../natuurkunde/waterlab/beeld/ijzel.webp', w: 1200, h: 900, alt: 'Takken met een glad, doorzichtig laagje ijs.', bron: 'Foto: Davepark, <a href="https://commons.wikimedia.org/wiki/File:Freezing_rain_branch.JPG">Wikimedia Commons</a>, CC BY-SA 3.0' } },
    { ld: 'neerslag', bankvraag: 'bij10' },

    { ld: 'thermo', titel: 'De vloeistofthermometer', stap: true, punten: ['<b>Reservoir</b>: de voorraad vloeistof.', '<b>Stijgbuis</b>: een heel smal buisje.', '<b>Schaalverdeling</b>: streepjes met getallen.'],
      beeld: b('thermo-reservoir', 'Een vloeistofthermometer met reservoir, stijgbuis en schaalverdeling.') },
    { ld: 'thermo', titel: 'Warm? Dan stijgt hij', stap: true, punten: ['De moleculen bewegen sneller.', 'Ze nemen samen meer ruimte in: <b>uitzetten</b>.', 'Het niveau in de buis stijgt.'],
      beeld: b('thermo-warmer', 'Dezelfde moleculen in een buisje. Warm nemen ze meer ruimte in en stijgt het niveau.', 'wt-uitzet') },
    { ld: 'thermo', titel: 'Waarom zo’n smal buisje?', stap: true, punten: ['Een theelepel water in een emmer: je ziet niets.', 'Dezelfde theelepel in een rietje: het stijgt <b>ver</b>.', 'Zo zie je kleine verschillen goed.'],
      beeld: b('thermo-stijgbuis', 'Een theelepel water in een emmer en in een rietje. In het rietje stijgt het water ver.', 'wt-rietje') },
    { ld: 'thermo', bankvraag: 'bij12' },

    { ld: 'soorten', titel: 'Andere thermometers', stap: true, punten: ['<b>Oventhermometer</b>: met een wijzer.', '<b>Koortsthermometer</b>: digitaal.', '<b>Infraroodthermometer</b>: zonder aanraken.'],
      beeld: b('thermo-andere', 'Een vloeistofthermometer naast een oventhermometer met een wijzer.') },
    { ld: 'soorten', titel: 'PLUS: het bimetaal', stap: true, punten: ['Twee metalen zitten aan elkaar vast.', 'Het ene zet <b>meer</b> uit dan het andere.', 'De strip wordt krom.'],
      beeld: b('thermo-bimetaal', 'Een strip van twee metalen buigt als hij warm wordt.') },
    { ld: 'soorten', bankvraag: 'bij13' },

    { ld: 'ijken', titel: 'Zelf een schaal maken', stap: true, genummerd: true, punten: ['Zet hem in <b>smeltend ijs</b>: streepje bij <b>0 °C</b>.', 'Zet hem in <b>kokend water</b>: streepje bij <b>100 °C</b>.', 'Verdeel de afstand in <b>tien</b> gelijke delen.'],
      beeld: b('schaal-tien-delen', 'Een thermometer met streepjes van 0 tot 100 graden Celsius.') },
    { ld: 'ijken', titel: 'Onder nul', stap: true, punten: ['Onder 0 °C tel je naar <b>beneden</b>.', '−12 °C staat lager dan −4 °C.', '−12 °C is dus <b>kouder</b>.'],
      beeld: b('schaal-aflezen', 'Twee thermometers onder nul. Min 12 staat lager dan min 4 en is dus kouder.', 'wt-onder') },
    { ld: 'ijken', bankvraag: 'i3' },

    { ld: 'overgang', titel: 'Zes faseovergangen', stap: true, punten: ['Warmte erbij: <b>smelten</b>, <b>verdampen</b>, <b>vervluchtigen</b>.', 'Warmte eraf: <b>stollen</b>, <b>condenseren</b>, <b>rijpen</b>.'],
      beeld: b('overgang-smelten', 'Een driehoek met vast, vloeibaar en gas. Pijlen tonen de zes faseovergangen.') },
    { ld: 'overgang', titel: 'Smelten kost warmte', stap: true, punten: ['Het ijs haalt warmte uit je hand.', 'Het ijs <b>smelt</b>.', 'Je hand wordt <b>koud</b>.'],
      beeld: b('overgang-smelten', 'Een ijsblokje op een hand haalt warmte uit de hand en smelt.', 'wt-hand') },
    { ld: 'overgang', titel: 'Waarom heb je het koud na het douchen?', stap: true, punten: ['Het water op je huid <b>verdampt</b>.', 'Daar is warmte voor nodig.', 'Die komt uit <b>jouw lijf</b>.'],
      beeld: b('overgang-verdampen', 'Water verdampt van een natte huid en neemt warmte mee.', 'wt-douche') },
    { ld: 'overgang', titel: 'PLUS: vriesdrogen', stap: true, punten: ['Bevries de aardbei.', 'Haal bijna alle lucht weg.', 'Het ijs wordt meteen <b>gas</b>.', 'Er blijven kleine gaatjes over.'],
      beeld: b('overgang-vriesdrogen', 'Een bevroren aardbei. Het ijs gaat als gas weg en er blijven gaatjes over.', 'wt-aardbei') },
    { ld: 'overgang', bankvraag: 'o2' },

    { ld: 'koken', titel: 'Eerst luchtbelletjes', stap: true, punten: ['Bij ongeveer 40 °C: kleine belletjes tegen het glas.', 'Dat is <b>lucht</b> die in het water zat.', 'Het water kookt nog <b>niet</b>.'],
      beeld: b('koken-luchtbelletjes', 'Water op een brander. In het glas ontstaan kleine luchtbelletjes.') },
    { ld: 'koken', titel: 'Het kookt', stap: true, punten: ['Overal in het water ontstaan <b>dampbellen</b>.', 'Ze komen boven en barsten open.', 'De temperatuur blijft <b>100 °C</b>.', 'De warmte gaat naar het <b>verdampen</b>.'],
      beeld: b('koken-blijft-100', 'Kokend water. De warmte maakt moleculen los. De thermometer blijft op 100 graden.', 'wt-los') },
    { ld: 'koken', bankvraag: 'c4' },

    { ld: 'punten', titel: 'Smeltpunt en kookpunt', stap: true, punten: ['Onder het <b>smeltpunt</b>: vast.', 'Ertussen: vloeibaar.', 'Boven het <b>kookpunt</b>: gas.', 'Elke stof heeft eigen punten: <b>stofeigenschap</b>.'],
      beeld: b('punten-fase', 'Een lijn van koud naar warm met een smeltpunt van 40 en een kookpunt van 120 graden.', 'wt-lijn') },
    { ld: 'punten', titel: 'Dezelfde deur', stap: true, punten: ['IJs <b>smelt</b> bij 0 °C.', 'Water <b>bevriest</b> bij 0 °C.', 'Warmte erbij of eraf bepaalt de richting.'],
      beeld: b('punten-smeltpunt', 'Smelten en bevriezen gaan door dezelfde deur bij 0 graden, maar in een andere richting.', 'wt-deur') },
    { ld: 'punten', bankvraag: 'k7' },

    { ld: 'zout', titel: 'Zout op de weg', stap: true, punten: ['Zout maakt het vriespunt <b>lager</b>.', 'Het water bevriest dan pas als het kouder is.', 'Vriest het heel hard, dan helpt zout niet meer.', '<b>Antivries</b> in de auto werkt net zo.'],
      beeld: b('punten-zout', 'Links zuiver water, rechts zout water. Het zoute water bevriest pas bij een lagere temperatuur.', 'wt-zout') },
    { ld: 'zout', bankvraag: 'bij18' },

    { ld: 'diagram', titel: 'PLUS: twee vlakke stukken', stap: true, punten: ['Eerste vlakke stuk, 0 °C: het ijs <b>smelt</b>.', 'Tweede vlakke stuk, 100 °C: het water <b>kookt</b>.', 'Schuin stuk: de stof wordt warmer.'],
      grafiek: { x: [0, 12], y: [-20, 120], dx: 2, dy: 20, xnaam: 'tijd (min)', ynaam: 'temperatuur (°C)', alt: 'Grafiek van ijs dat wordt verwarmd, met een vlak stuk bij 0 graden en een vlak stuk bij 100 graden.', lijnen: [{ punten: [[0, -20], [0.5, 0], [4.5, 0], [9.5, 100], [12, 100]] }] }, na: 'De tijden zijn een voorbeeld.' },
    { ld: 'diagram', bankvraag: 'bij20' }
  ]
});
})();
