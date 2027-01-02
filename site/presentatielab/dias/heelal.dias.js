/* Presentatie Het heelal (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'heelallab') + '/index.html', stap: stap, alt: alt, hulp: hulp, wacht: 3000 }; };   /* wacht: de 3D-beelden hebben tijd nodig voor het plaatje in PowerPoint */
PRESENTATIELAB.add({
  id: 'heelal', vak: 'natuurkunde', titel: 'Het heelal', jaren: [1, 2], bank: 'heelal', toets: 'heelal',
  lab: ['../natuurkunde/heelallab/index.html?tab=oefen', 'Oefen bij Het heelal'],
  omschrijving: 'De zon, dag en nacht, seizoenen, de maan, planeten, sterren en de Melkweg. Met de 3D-beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo', 'vmbo-kgt']],
  leerdoelen: [{ id: 'zon' }, { id: 'dagnacht' }, { id: 'seizoen' }, { id: 'fasen' }, { id: 'verduister' }, { id: 'hemel' }, { id: 'planeet' }, { id: 'stelsel' }, { id: 'ae' }, { id: 'omloop' }, { id: 'soorten' }, { id: 'onderzoek' }, { id: 'ster' }, { id: 'beeld' }, { id: 'melkweg' }, { id: 'komeet' }, { id: 'satelliet' }, { id: 'exo' }],
  dias: [
    { ld: 'zon', titel: 'De zon is een ster', stap: true, punten: ['Een grote, hete bol <b>gas</b>.', 'Buitenkant: ongeveer <b>5500 °C</b>.', 'Binnenin: ongeveer <b>15 miljoen °C</b>.'],
      beeld: b('zon-ster', 'De zon in 3D, met een gloeiend oppervlak. De aarde is veel kleiner.') },
    { ld: 'zon', titel: 'Hoe groot is de zon?', stap: true, punten: ['Is de zon een voetbal?', 'Dan is de aarde een <b>peperkorrel</b>.', 'De zon is ruim <b>100 keer</b> zo breed als de aarde.'],
      beeld: b('zon-ster', 'De zon is een voetbal. De aarde is dan een peperkorrel van 2 millimeter.', 'su-voetbal') },
    { ld: 'zon', bankvraag: 'bij1' },

    { ld: 'dagnacht', titel: 'Dag en nacht', stap: true, punten: ['De aarde draait in <b>24 uur</b> om haar <b>aardas</b>.', 'De kant naar de zon heeft <b>dag</b>.', 'De andere kant heeft <b>nacht</b>.'],
      beeld: b('zon-dagnacht', 'De draaiende aarde met Nederland als gele stip. De ene kant is licht, de andere donker.') },
    { ld: 'dagnacht', titel: 'Een rondje om de zon', stap: true, punten: ['De weg om de zon heet de <b>baan</b>.', 'Eén rondje duurt <b>1 jaar</b>: de omlooptijd.', 'De afstand is 150 miljoen km.'],
      beeld: b('zon-jaar', 'De aarde maakt een baan om de zon.') },
    { ld: 'dagnacht', bankvraag: 'bij4' },

    { ld: 'seizoen', titel: 'Waarom is het zomer?', stap: true, punten: ['De aardas staat <b>scheef</b>.', 'In juni is ons halfrond naar de zon gekeerd: <b>zomer</b>.', 'In december is het van de zon af gekeerd: <b>winter</b>.'],
      beeld: b('zon-seizoen', 'De aarde op 21 juni, gezien boven de noordpool. Nederland is een groot deel van de dag in het licht.') },
    { ld: 'seizoen', titel: 'Recht of schuin licht', stap: true, punten: ['Recht licht valt op een <b>klein</b> stuk grond: warm.', 'Schuin licht valt op een <b>groot</b> stuk grond: minder warm.', 'In de winter staat de zon laag.'],
      beeld: b('zon-seizoen', 'Een zaklamp schijnt recht en daarna schuin op de grond. Schuin wordt de vlek groter en zwakker.', 'ze-zaklamp') },
    { ld: 'seizoen', bankvraag: 's3' },

    { ld: 'fasen', titel: 'De maan verandert niet echt', stap: true, punten: ['De maan geeft zelf geen licht.', 'De zon verlicht steeds <b>de helft</b>.', 'Van de aarde zie je een deel daarvan: de <b>schijngestalte</b>.'],
      beeld: b('zon-schijn', 'De maan draait om de aarde. Linksonder zie je hoe de maan er vanaf de aarde uitziet.') },
    { ld: 'fasen', titel: 'Probeer het met een bal', stap: true, punten: ['Houd een bal voor je bij één lamp.', 'Draai langzaam rond.', 'Je ziet steeds een ander stuk licht.'],
      beeld: b('zon-schijn', 'Je houdt een bal in een donkere kamer met één lamp en draait rond.', 'ze-bal') },
    { ld: 'fasen', bankvraag: 'f3' },

    { ld: 'verduister', titel: 'PLUS: zonsverduistering', stap: true, punten: ['De maan schuift <b>voor de zon</b>.', 'Dat kan alleen bij <b>nieuwe maan</b>.', 'In de <b>kernschaduw</b> is de zon helemaal bedekt.'],
      beeld: b('zon-zonsver', 'Een kleine duim dicht bij je oog bedekt een grote lamp ver weg.', 'ze-duim') },
    { ld: 'verduister', titel: 'PLUS: maansverduistering', stap: true, punten: ['De maan gaat door de <b>schaduw van de aarde</b>.', 'Dat kan alleen bij <b>volle maan</b>.', 'De maan wordt donkerrood.'],
      beeld: b('zon-maansver', 'De maan schuift door de schaduw van de aarde en kleurt rood.') },
    { ld: 'verduister', titel: 'PLUS: niet elke maand', stap: true, punten: ['De baan van de maan ligt een beetje <b>schuin</b>.', 'Meestal gaat de maan net boven of onder de zon langs.'],
      beeld: b('zon-schuin', 'De maan gaat meestal net boven of onder de lijn tussen zon en aarde langs.', 'ze-boven') },
    { ld: 'verduister', bankvraag: 'v4' },

    { ld: 'hemel', titel: 'De sterren bewegen', stap: true, punten: ['Ze komen op in het <b>oosten</b>.', 'Ze gaan onder in het <b>westen</b>.', 'Dat komt doordat de <b>aarde draait</b>.'],
      beeld: b('st-hemel', 'De sterrenhemel in het zuiden. Lijntjes laten zien hoe de sterren in de nacht bewegen.') },
    { ld: 'hemel', titel: 'Net als in een draaimolen', stap: true, punten: ['Jij draait, de bomen staan stil.', 'Toch lijken de bomen te bewegen.', 'Zo is het ook met de sterren.'],
      beeld: b('st-hemel', 'Je zit op een draaimolen. De bomen staan stil, maar voor jou lijken ze voorbij te gaan.', 'st-molen') },
    { ld: 'hemel', titel: 'De Poolster', stap: true, punten: ['De sterren in het noorden draaien om één punt.', 'Dat punt heet de <b>noordelijke hemelpool</b>.', 'Daar staat de <b>Poolster</b>.'],
      beeld: b('st-pool', 'De sterrenhemel in het noorden. Alle sterren draaien om de Poolster.') },
    { ld: 'hemel', bankvraag: 'bij8' },

    { ld: 'planeet', titel: 'Ster of planeet?', stap: true, punten: ['Een planeet <b>verschuift</b> elke nacht een beetje.', 'Een planeet <b>weerkaatst</b> licht van de zon.', 'Door een telescoop zie je een schijfje.'],
      beeld: b('st-planeet', 'Drie nachten achter elkaar. De sterren blijven op hun plek, één lichtpuntje verschuift.', 'st-dwaal') },
    { ld: 'planeet', bankvraag: 'p2' },

    { ld: 'stelsel', titel: 'Acht planeten', stap: true, punten: ['Mercurius, Venus, aarde, Mars', 'Jupiter, Saturnus, Uranus, Neptunus', 'Samen met de zon: het <b>zonnestelsel</b>.'],
      beeld: b('st-volgorde', 'Het zonnestelsel in 3D, met de banen van de planeten om de zon.') },
    { ld: 'stelsel', titel: 'Kleiner dan een planeet', stap: true, punten: ['Een <b>maan</b> draait om een planeet.', 'Een <b>dwergplaneet</b> is rond, maar klein. Zoals Pluto.', '<b>Planetoïden</b> zijn rotsblokken. De meeste draaien tussen Mars en Jupiter.'],
      beeld: b('st-dwerg', 'Drie dingen in de ruimte: een maan, een dwergplaneet en een planetoïde.', 'st-soorten') },
    { ld: 'stelsel', bankvraag: 'bij12' },

    { ld: 'ae', titel: 'De astronomische eenheid', stap: true, punten: ['<b>1 AE</b> is de afstand van de aarde tot de zon.', '1 AE = <b>150 miljoen km</b>', 'Zo houd je de getallen klein.'],
      beeld: b('st-ae', 'Het zonnestelsel met cirkels op 1, 5, 10 en 30 AE van de zon.') },
    { ld: 'ae', titel: 'Rekenen met AE', stap: true, tekst: 'Saturnus staat 1434 miljoen km van de zon.', som: [['1434 : 150', '', 'Deel door 150 miljoen km.'], ['= 9,6 AE', '', 'Bijna 10 keer zo ver als de aarde.']] },
    { ld: 'ae', bankvraag: 'a3' },

    { ld: 'omloop', titel: 'Ver weg is langzaam', stap: true, punten: ['Ver van de zon is de baan <b>langer</b>.', 'En de planeet beweegt <b>langzamer</b>.', 'Mercurius: 88 dagen. Neptunus: 164 jaar.'],
      beeld: b('st-omloop', 'De planeten draaien om de zon. Mercurius gaat snel rond, Jupiter langzaam.') },
    { ld: 'omloop', bankvraag: 'bij14' },

    { ld: 'soorten', titel: 'Aardse planeten', stap: true, punten: ['Mercurius, Venus, aarde en Mars.', 'Ze hebben een <b>harde bodem</b>.', 'Om veel planeten zit een laag gas: de <b>atmosfeer</b>.', 'Daarbuiten is het bijna leeg: een <b>vacuüm</b>.'],
      beeld: b('st-aards', 'De planeet Mars in 3D, met een rode, rotsachtige bodem.') },
    { ld: 'soorten', titel: 'Reuzenplaneten', stap: true, punten: ['Jupiter, Saturnus, Uranus en Neptunus.', 'Ze zijn heel groot en bestaan vooral uit gas.', 'Je kunt er <b>niet landen</b>.'],
      beeld: b('st-reus', 'De reuzenplaneet Jupiter in 3D.') },
    { ld: 'soorten', bankvraag: 'r4' },

    { ld: 'onderzoek', titel: 'Planeten onderzoeken', stap: true, punten: ['<b>Flyby</b>: één keer erlangs.', '<b>Orbiter</b>: lang eromheen.', '<b>Lander</b>: op de bodem, op één plek.'],
      beeld: b('st-sonde', 'Drie manieren om een planeet te bekijken: erlangs vliegen, eromheen draaien of landen.', 'st-sonde') },
    { ld: 'onderzoek', bankvraag: 'k2' },

    { ld: 'ster', titel: 'Groot en klein', stap: true, punten: ['Er zijn sterren die kleiner zijn dan de zon.', 'Er zijn ook <b>reuzen</b>.', 'Betelgeuze is ongeveer 750 keer zo breed als de zon.'],
      beeld: b('ba-groot', 'Sterren naast elkaar op schaal. De zon wordt heel klein naast de reuzen.') },
    { ld: 'ster', titel: 'Kleur en temperatuur', stap: true, punten: ['<b>Rood</b>: minder heet, ongeveer 3300 °C.', '<b>Geel</b>: zoals de zon, ongeveer 5500 °C.', '<b>Blauwwit</b>: heel heet, meer dan 10 000 °C.'],
      beeld: b('ba-kleur', 'Sterren met verschillende kleuren. Rood is koeler, blauwwit is heter.') },
    { ld: 'ster', titel: 'Het lichtjaar', stap: true, punten: ['Een lichtjaar is een <b>afstand</b>, geen tijd.', 'Zo ver komt licht in <b>één jaar</b>.', 'Proxima Centauri staat op 4,2 lichtjaar.'],
      beeld: b('ba-ster', 'Een afstand uitgedrukt in tijd: tien minuten fietsen. Een lichtjaar werkt ook zo.', 'ba-fiets') },
    { ld: 'ster', bankvraag: 'bij20' },

    { ld: 'beeld', titel: 'Sterrenbeelden', stap: true, punten: ['Groepjes sterren die een <b>figuur</b> vormen.', 'Orion herken je aan de drie sterren van zijn riem.', 'De sterren staan <b>niet</b> even ver weg.'],
      beeld: b('ba-ver', 'Het sterrenbeeld Orion in 3D. Van opzij zie je dat de sterren heel verschillend ver weg staan.') },
    { ld: 'beeld', titel: 'De sterrenkaart', stap: true, punten: ['Een groter rondje is een <b>helderdere</b> ster.', 'Hij klopt voor één plek en één moment.', 'Een uur later zijn alle sterren verschoven.'],
      beeld: b('ba-kaart', 'Een ronde sterrenkaart met noord boven, oost links en west rechts.') },
    { ld: 'beeld', bankvraag: 'bij22' },

    { ld: 'melkweg', titel: 'De Melkweg', stap: true, punten: ['Een <b>sterrenstelsel</b> met 100 tot 400 miljard sterren.', 'Het heeft de vorm van een <b>spiraal</b>.', 'De zon staat in een arm, ver van het midden.'],
      beeld: b('ba-stelsel', 'De Melkweg van boven, een spiraal. Een gele stip laat zien waar de zon staat.') },
    { ld: 'melkweg', titel: 'Een band aan de hemel', stap: true, punten: ['Van opzij is de Melkweg <b>plat</b>.', 'Wij zitten er zelf in.', 'Daarom zie je een <b>band</b> van licht.'],
      beeld: b('ba-band', 'De Melkweg vanaf de zon gezien: een lichte band van heel veel sterren.') },
    { ld: 'melkweg', titel: 'Andere sterrenstelsels', stap: true, punten: ['Onze grote buur is <b>Andromeda</b>.', 'Die staat op 2,5 miljoen lichtjaar.', 'Er zijn honderden miljarden sterrenstelsels.'],
      beeld: b('ba-andere', 'Je kijkt door een rietje naar een donker stukje hemel. Daar blijken duizenden sterrenstelsels te staan.', 'ba-rietje') },
    { ld: 'melkweg', bankvraag: 'bij23' },

    { ld: 'komeet', titel: 'PLUS: kometen', stap: true, punten: ['Een brok <b>ijs</b> met stof en gruis.', 'Dicht bij de zon verdampt er ijs: je ziet een <b>staart</b>.', 'De staart wijst van de zon <b>af</b>.'],
      beeld: b('ex-komeet', 'Een komeet gaat om de zon. Dichtbij krijgt hij een staart, en die wijst steeds van de zon af.', 'ex-staart') },
    { ld: 'komeet', titel: 'PLUS: één steen, drie namen', stap: true, punten: ['In de ruimte: <b>meteoroïde</b>.', 'Gloeiend in de lucht: <b>meteoor</b>.', 'Op de grond: <b>meteoriet</b>.'],
      beeld: b('ex-meteoor', 'Hetzelfde steentje heeft drie namen: in de ruimte, in de lucht en op de grond.', 'ex-steen') },
    { ld: 'komeet', bankvraag: 'bij25' },

    { ld: 'satelliet', titel: 'PLUS: waarom valt hij niet?', stap: true, punten: ['De zwaartekracht trekt steeds aan de satelliet.', 'Hij gaat zo snel dat hij <b>om de aarde heen</b> valt.', 'Er is bijna geen lucht die hem afremt.'],
      beeld: b('ex-satelliet', 'Een kogel wordt van een hoge berg geschoten. Hoe sneller, hoe verder hij valt, tot hij rond blijft gaan.', 'ex-kanon') },
    { ld: 'satelliet', titel: 'PLUS: terugvallen', stap: true, punten: ['Lager is er nog een klein beetje lucht.', 'Die <b>remt</b> de satelliet langzaam af.', 'Hij zakt en verbrandt.'],
      beeld: b('ex-terugval', 'Een satelliet draait om de aarde. Door een beetje lucht wordt zijn baan steeds lager.', 'ex-zakken') },
    { ld: 'satelliet', bankvraag: 'bij27' },

    { ld: 'exo', titel: 'PLUS: exoplaneten', stap: true, punten: ['Een planeet bij een <b>andere ster</b>.', 'Je ziet hem bijna nooit zelf.', 'Schuift hij voor de ster langs? Dan is de ster even <b>minder helder</b>.'],
      beeld: b('ex-planeet', 'Een planeet schuift voor een ster langs. In de grafiek zakt de helderheid van de ster.') },
    { ld: 'exo', bankvraag: 'e2' },
  ]
});
})();
