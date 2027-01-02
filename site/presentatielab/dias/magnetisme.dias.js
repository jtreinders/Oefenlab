/* Presentatie Magnetisme (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'magnetismelab') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
var KT = ['kb', 'gt'];
PRESENTATIELAB.add({
  id: 'magnetisme', vak: 'natuurkunde', titel: 'Magnetisme', jaren: [3], bank: 'magnetisme', toets: 'magnetisme',
  lab: ['../natuurkunde/magnetismelab/index.html?tab=oefen', 'Oefen bij Magnetisme'],
  omschrijving: 'Magneten en hun veld, elektromagneten, relais en reedcontact, de luidspreker, de dynamo en de transformator. Met de bewegende beelden uit het lab.',
  niveaus: [['bb', 'vmbo basis', 'vmbo-bk'], ['kb', 'vmbo kader', 'vmbo-kgt'], ['gt', 'vmbo gl/tl', 'vmbo-gt']],
  leerdoelen: [{ id: 'eig' }, { id: 'veld' }, { id: 'toep' }, { id: 'em' }, { id: 'sterkte' }, { id: 'stroom' }, { id: 'opwek' }, { id: 'freq' }, { id: 'dynamo' }, { id: 'trafo' }, { id: 'trafoeig' }, { id: 'traforeken' }, { id: 'relais' }, { id: 'reed' }],
  dias: [
    { ld: 'eig', titel: 'Magneten', stap: true, punten: ['Een magneet heeft een <b>noordpool (N)</b> en een <b>zuidpool (Z)</b>.', 'Gelijke polen stoten elkaar <b>af</b>.', 'Ongelijke polen trekken elkaar <b>aan</b>.', 'Hij trekt alleen <b>ijzer</b> (en staal), nikkel en kobalt aan.'],
      beeld: b('magneten', 'Twee magneten bij elkaar. Gelijke polen stoten af, ongelijke polen trekken aan.') },
    { ld: 'eig', titel: 'Breek een magneet doormidden', stap: true, punten: ['In een magneet zitten heel veel kleine magneetjes.', 'Ze wijzen allemaal dezelfde kant op.', 'Na het breken heeft elk stuk weer een <b>N en een Z</b>.'],
      beeld: b('magneten', 'Een magneet met kleine magneetjes erin. Na het breken heeft elk stuk weer een noordpool en een zuidpool.', 'ma-breken') },
    { ld: 'eig', bankvraag: 'e5' },

    { ld: 'veld', titel: 'Het magnetisch veld', stap: true, punten: ['Rond een magneet zit een <b>magnetisch veld</b>.', 'Je ziet het met <b>ijzervijlsel</b>.', 'Buiten de magneet lopen de veldlijnen van N naar Z.', 'Bij de polen is het veld het <b>sterkst</b>.'],
      beeld: b('veld', 'Een staafmagneet met ijzervijlsel en veldlijnen.') },
    { ld: 'veld', titel: 'Het kompas', stap: true, punten: ['Een kompasnaald is een klein magneetje.', 'De noordpool van de naald wijst <b>langs de veldlijn</b>.', 'Ver van een magneet wijst hij naar het noorden.'],
      beeld: b('kompas', 'Een staafmagneet met kompasjes eromheen. Elke naald wijst langs de veldlijn.') },
    { ld: 'veld', titel: 'De aarde is een magneet', stap: true, punten: ['In het noorden zit een magnetische <b>zuidpool</b>.', 'Die trekt de noordpool van de kompasnaald aan.', 'Daarom wijst een kompas naar het noorden.'],
      beeld: b('kompas', 'De aarde met een grote magneet erin. In het noorden zit de magnetische zuidpool.', 'mg-aarde') },
    { ld: 'veld', bankvraag: 'v5' },

    { ld: 'toep', titel: 'De luidspreker', stap: true, punten: ['Er zit een <b>spoel</b> bij een vaste <b>magneet</b>.', 'Door de spoel loopt wisselstroom: de polen wisselen steeds.', 'De conus laat de lucht trillen: je hoort geluid.'],
      beeld: b('luidspreker', 'Een luidspreker met een vaste magneet, een spoel en een conus. De conus trilt.') },
    { ld: 'toep', titel: 'Andersom: de microfoon', stap: true, punten: ['Je stem laat de conus trillen.', 'De spoel beweegt bij de magneet.', 'Er ontstaat een <b>spanning</b>.'],
      beeld: b('luidspreker', 'Iemand praat tegen een luidspreker. De conus trilt en de meter slaat uit.', 'mg-micro') },
    { ld: 'toep', bankvraag: 't3' },

    { ld: 'em', titel: 'De elektromagneet', stap: true, punten: ['Stroom door een draad maakt een magnetisch veld.', 'Wikkel de draad tot een <b>spoel</b>: het veld wordt sterker.', 'Met een kern van <b>weekijzer</b> heb je een elektromagneet.'],
      beeld: b('elektromagneet', 'Een spoel met een weekijzeren kern, aangesloten op een batterij. Je ziet de veldlijnen.') },
    { ld: 'em', titel: 'Een echte spoel', punten: ['Koperdraad, vele malen gewikkeld.', 'Aan de zijkanten sluit je de snoeren aan.', 'In het midden past een <b>kern</b>.'],
      foto: { src: '../natuurkunde/magnetismelab/beelden/laborspoel.webp', w: 500, h: 720, alt: 'Een practicumspoel met koperdraad rond een houder van kunststof.', bron: 'Foto: Christiankral, <a href="https://commons.wikimedia.org/wiki/File:Laborspule.jpg">Wikimedia Commons</a>, CC BY 4.0' } },
    { ld: 'em', titel: 'Aan en uit', stap: true, punten: ['Stroom aan: magneet <b>aan</b>.', 'Stroom uit: magneet <b>uit</b>.', 'Weekijzer verliest zijn magnetisme meteen.', 'Handig op de schroothoop.'],
      beeld: b('elektromagneet', 'Een hijskraan met een elektromagneet tilt een auto op, brengt hem weg en laat hem los.', 'ma-kraan') },
    { ld: 'em', bankvraag: 'bij4' },

    { ld: 'sterkte', titel: 'Een sterkere elektromagneet', stap: true, punten: ['meer <b>windingen</b>', 'een grotere <b>stroom</b>', 'een <b>kern van weekijzer</b>'],
      beeld: b('sterker', 'Een elektromagneet die meer paperclips optilt als de stroom groter wordt.') },
    { ld: 'sterkte', bankvraag: 's2' },

    { ld: 'stroom', titel: 'Gelijkstroom en wisselstroom', stap: true, punten: ['<b>Gelijkstroom</b>: de polen hebben een vaste plaats.', 'Draai je de stroom om, dan wisselen N en Z.', '<b>Wisselstroom</b>: de polen wisselen steeds.'],
      beeld: b('stroomsoort', 'Een elektromagneet op wisselstroom. De noordpool en de zuidpool wisselen steeds van plaats.') },
    { ld: 'stroom', titel: 'Trekt hij dan nog ijzer aan?', stap: true, punten: ['De polen wisselen wel.', 'IJzer wordt door <b>allebei</b> de polen aangetrokken.', 'De spijker blijft dus hangen. Hij bromt wel.'],
      beeld: b('stroomsoort', 'Een elektromagneet op wisselstroom. De polen wisselen, maar de spijker blijft hangen en trilt.', 'mg-wissel') },
    { ld: 'stroom', bankvraag: 'g1' },

    { ld: 'opwek', titel: 'Stroom opwekken', stap: true, punten: ['<b>Beweeg</b> een magneet in een spoel: er ontstaat spanning.', 'Ligt de magneet stil, dan gebeurt er <b>niets</b>.', 'Beweeg je terug, dan keert de spanning om.'],
      beeld: b('opwekken', 'Een magneet beweegt in een spoel. De meter slaat eerst de ene en dan de andere kant uit.') },
    { ld: 'opwek', titel: 'Meer spanning', stap: true, punten: ['sneller bewegen', 'meer windingen', 'een sterkere magneet'],
      beeld: b('opwekken', 'Een magneet stil in een spoel geeft geen spanning. Beweegt de magneet, dan slaat de meter uit.', 'mg-opwekken') },
    { ld: 'opwek', bankvraag: 'bij8' },

    { ld: 'freq', titel: 'Frequentie', stap: true, punten: ['De <b>frequentie</b> is het aantal trillingen per seconde.', 'De eenheid is <b>hertz (Hz)</b>.', 'Het stopcontact: <b>50 Hz</b>. De spanning gaat 50 keer per seconde heen en terug.'],
      grafiek: { x: [0, 0.04], y: [-400, 400], dx: 0.01, dy: 200, xnaam: 'tijd (s)', ynaam: 'spanning (V)', alt: 'Grafiek van de wisselspanning uit het stopcontact. In 0,04 seconde zijn er twee hele trillingen.',
        lijnen: [{ punten: Array.from({ length: 81 }, function (_, i) { return [i * 0.0005, 325 * Math.sin(2 * Math.PI * 50 * i * 0.0005)]; }) }] } },
    { ld: 'freq', bankvraag: 'bij9' },

    { ld: 'dynamo', titel: 'De dynamo', stap: true, punten: ['Een <b>magneet</b> draait bij een <b>spoel</b> met een kern.', 'De noordpool en de zuidpool komen om de beurt langs.', 'De dynamo levert <b>wisselspanning</b>.'],
      beeld: b('dynamo', 'Een draaiende magneet bij een spoel. De grafiek laat een wisselspanning zien en het lampje brandt.') },
    { ld: 'dynamo', titel: 'Op de fiets', punten: ['Het wiel laat de magneet in de dynamo draaien.', 'Fiets je harder, dan brandt de lamp <b>feller</b>.', 'Bewegingsenergie wordt elektrische energie.'],
      foto: { src: '../techniek/instap-elektriciteit/foto/fietsdynamo.webp', w: 960, h: 720, alt: 'Koplamp en dynamo aan de voorvork van een oude fiets.', bron: 'Foto: Santeri Viinamäki, <a href="https://commons.wikimedia.org/wiki/File:Bicycle_dynamo_and_light.jpg">Wikimedia Commons</a>, CC BY-SA 4.0' } },
    { ld: 'dynamo', bankvraag: 'd4' },

    { ld: 'trafo', titel: 'De transformator', stap: true, punten: ['Twee spoelen om één kern van weekijzer.', 'Ingang: <b>primaire spoel</b>.', 'Uitgang: <b>secundaire spoel</b>.', 'De spoel met de <b>meeste windingen</b> heeft de hoogste spanning.'],
      beeld: b('transformator', 'Een transformator met een primaire en een secundaire spoel om een weekijzeren kern.') },
    { ld: 'trafo', titel: 'Waarom wisselspanning?', stap: true, punten: ['Er ontstaat alleen spanning als het veld <b>verandert</b>.', 'Wisselspanning verandert steeds.', 'Op een batterij werkt een transformator <b>niet</b>.'],
      beeld: b('transformator', 'Een telefoon op een draadloze oplader. In allebei zit een spoel.', 'mg-laden') },
    { ld: 'trafo', bankvraag: 'r3' },

    { ld: 'trafoeig', titel: 'Energie over grote afstand', stap: true, punten: ['Elektriciteit gaat met <b>hoge spanning</b> door het land.', 'De stroom is dan klein.', 'Er gaat minder energie verloren als <b>warmte</b>.', 'In de wijk gaat de spanning weer omlaag.'],
      beeld: b('hoogspanning', 'Drie keer 100 watt door een kabel. Bij een hogere spanning is de stroom kleiner.', 'mg-kabel') },
    { ld: 'trafoeig', bankvraag: 'bij13' },

    { ld: 'traforeken', lv: KT, titel: 'Rekenen aan een transformator', stap: true, tekst: 'Links 300 windingen, rechts 1200. Links staat 24 V.', som: [['U<sub>p</sub> : U<sub>s</sub> = N<sub>p</sub> : N<sub>s</sub>', '', 'de formule'], ['1200 : 300 = 4', '', '4 keer zoveel windingen'], ['4 · 24 = 96 V', '', '4 keer zoveel spanning']],
      beeld: b('transformator', 'Een transformator met links 300 en rechts 1200 windingen. Rechts is de spanning 4 keer zo groot.', 'mg-trafo') },
    { ld: 'traforeken', lv: ['bb'], titel: 'Meer windingen, meer spanning', stap: true, punten: ['4 keer zoveel windingen: 4 keer zoveel <b>spanning</b>.', '4 keer zo weinig windingen: 4 keer zo weinig spanning.'],
      beeld: b('transformator', 'Een transformator met links 300 en rechts 1200 windingen. Rechts is de spanning 4 keer zo groot.', 'mg-trafo') },
    { ld: 'traforeken', lv: KT, titel: 'De ideale transformator', stap: true, punten: ['Er gaat geen energie verloren: <b>P<sub>p</sub> = P<sub>s</sub></b>', 'Dus U<sub>p</sub> · I<sub>p</sub> = U<sub>s</sub> · I<sub>s</sub>', 'Spanning <b>omhoog</b>, stroom <b>omlaag</b>.'],
      beeld: b('hoogspanning', 'Een transformator met bij beide spoelen de spanning en de stroom.') },
    { ld: 'traforeken', lv: KT, bankvraag: 'bij15' },

    { ld: 'relais', titel: 'Het relais', stap: true, punten: ['Een <b>kleine stroom</b> gaat door een elektromagneet.', 'Die trekt een ijzeren <b>anker</b> aan.', 'Daardoor sluit een tweede kring met een <b>grote stroom</b>.'],
      beeld: b('relais', 'Een relais met twee stroomkringen. De elektromagneet trekt het anker aan en de lamp gaat branden.') },
    { ld: 'relais', titel: 'Twee losse kringen', stap: true, punten: ['Kring 1: batterij, schakelaar en elektromagneet.', 'Kring 2: het contact en het apparaat.', 'De kringen raken elkaar <b>niet</b>. Dat is veilig.'],
      beeld: b('relais', 'Twee losse kringen. Een elektromagneet in kring 1 trekt het contact van kring 2 dicht.', 'mg-relais') },
    { ld: 'relais', bankvraag: 'bij17' },

    { ld: 'reed', titel: 'Het reedcontact', punten: ['Twee <b>ijzeren tongetjes</b> in een glazen buisje.', 'Magneet dichtbij: ze trekken elkaar aan. Contact <b>dicht</b>.', 'Magneet weg: ze veren terug. Contact <b>open</b>.'],
      foto: { src: '../natuurkunde/sensoren-en-automaten/foto/reed.webp', w: 640, h: 149, alt: 'Een reedcontact: twee metalen tongetjes in een glazen buisje.', bron: 'Foto: André Karwath, <a href="https://commons.wikimedia.org/wiki/File:Reed_switch_(aka).jpg">Wikimedia Commons</a>, CC BY-SA 2.5' } },
    { ld: 'reed', titel: 'Waar zit een reedcontact?', stap: true, punten: ['<b>Inbraakalarm</b>: magneet in de deur, reedcontact in de deurpost.', '<b>Fietscomputer</b>: een magneetje aan een spaak telt de rondjes.', '<b>Laptop</b>: het scherm gaat uit als je hem dichtklapt.'] },
    { ld: 'reed', bankvraag: 'c2' }
  ]
});
})();
