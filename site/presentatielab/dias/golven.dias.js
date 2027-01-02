/* Presentatie Golven (natuurkunde, havo/vwo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../natuurkunde/golven/index.html', stap: stap, alt: alt, hulp: hulp }; };
var V = ['vwo'];
PRESENTATIELAB.add({
  id: 'golven', vak: 'natuurkunde', titel: 'Golven', jaren: [4, 5, 6], bank: 'golven', toets: 'golven',
  lab: ['../natuurkunde/golven/index.html?tab=oefen', 'Oefen bij Golven'],
  omschrijving: 'Lopende golven, golflengte en golfsnelheid, staande golven in een snaar en een buis. Voor vwo ook faseverschil, interferentie, het tralie en het dopplereffect. Met de bewegende beelden uit het lab.',
  niveaus: [['havo', 'havo', 'havo'], ['vwo', 'vwo', 'vwo']],
  leerdoelen: [{ id: 'deeltjes' }, { id: 'lopend' }, { id: 'snaar' }, { id: 'buis' }, { id: 'fase' }, { id: 'interferentie' }, { id: 'tralie' }, { id: 'doppler' }],
  dias: [
    { ld: 'deeltjes', titel: 'Wat is een golf?', stap: true, punten: ['Elk stukje touw neemt de trilling over van zijn buur.', 'De golf gaat vooruit, het touw <b>niet</b>.', 'Een golf brengt <b>energie</b> over, geen stof.'],
      beeld: b('golf', 'Een golf loopt door een touw. Elk stukje touw gaat alleen op en neer.') },
    { ld: 'deeltjes', titel: 'Een wave in het stadion', stap: true, punten: ['Iedereen gaat staan en zitten.', 'Niemand loopt opzij.', 'Toch gaat de wave het hele stadion <b>rond</b>.'],
      beeld: b('golf', 'Een wave in een stadion. Iedereen gaat staan en zitten, maar niemand loopt opzij.', 'go-wave') },
    { ld: 'deeltjes', titel: 'Dwars of in de lengte', stap: true, punten: ['<b>Transversaal</b>: de deeltjes trillen dwars op de golf.', '<b>Longitudinaal</b>: ze trillen in de richting van de golf.', 'Geluid in lucht is <b>longitudinaal</b>.'],
      beeld: b('longitudinaal', 'Deeltjes gaan heen en weer in de richting van de golf. Er ontstaan dichte en minder dichte plekken.') },
    { ld: 'deeltjes', titel: 'Een duwtje doorgeven', stap: true, punten: ['Iedereen gaat even naar voren en terug.', 'Het <b>duwtje</b> loopt door de rij.', 'Zo gaat geluid door de lucht.'],
      beeld: b('longitudinaal', 'Mensen in een rij geven een duwtje door. Iedereen gaat heen en weer.', 'go-duw') },
    { ld: 'deeltjes', titel: 'Omhoog of omlaag?', stap: true, punten: ['Schuif de golf een klein stukje op.', 'Ligt hij bij P nu hoger? Dan gaat P <b>omhoog</b>.', 'Ligt hij lager? Dan gaat P <b>omlaag</b>.'],
      beeld: b('deeltje', 'Een golf en dezelfde golf een stukje verder. Bij punt P zie je of het touw omhoog of omlaag gaat.') },
    { ld: 'deeltjes', bankvraag: 'bij3' },

    { ld: 'lopend', titel: 'Golflengte en snelheid', stap: true, punten: ['Golflengte <b>λ</b>: van top tot top.', 'In één trillingstijd schuift de golf één λ op.', '<b>v = λ/T = f · λ</b>'],
      beeld: b('snelheid', 'Een golf schuift in één trillingstijd precies één golflengte op.') },
    { ld: 'lopend', titel: 'Lange en korte wagons', stap: true, punten: ['De treinen rijden even snel.', 'Korte wagons: er komen er <b>meer per seconde</b> langs.', 'Kleinere λ, dus grotere f.'],
      beeld: b('snelheid', 'Twee treinen rijden even snel. Van de trein met korte wagons komen er meer per seconde langs.', 'go-trein') },
    { ld: 'lopend', titel: 'Zo reken je', stap: true, tekst: 'Een toon van 440 Hz klinkt in lucht (v = 343 m/s). Bereken de golflengte.', som: [['v = f · λ', '', 'Schrijf de formule op.'], ['λ = v/f = 343/440', '', 'Maak λ vrij en vul in.'], ['λ = 0,780 m', '', 'Bijna 80 cm.']] },
    { ld: 'lopend', bankvraag: 'go03' },

    { ld: 'snaar', titel: 'Een staande golf', stap: true, punten: ['Een golf kaatst terug aan het eind van de snaar.', 'De twee golven tel je bij elkaar op.', '<b>Knoop</b>: staat altijd stil.', '<b>Buik</b>: de grootste uitwijking.'],
      beeld: b('staand', 'Twee golven lopen door elkaar. Samen vormen ze een staande golf met knopen en buiken.') },
    { ld: 'snaar', titel: 'De grondtoon', stap: true, punten: ['Aan de vaste uiteinden zit een <b>knoop</b>.', 'Er past een halve golflengte op: <b>ℓ = ½λ</b>.', 'Dus λ = 2ℓ en f = v/λ.'],
      beeld: b('snaar', 'Een snaar trilt met één buik. Aan beide uiteinden zit een knoop.') },
    { ld: 'snaar', titel: 'Boventonen', stap: true, punten: ['Ook 2, 3 of meer buiken passen.', '<b>ℓ = n · ½λ</b>, met n = 1, 2, 3 …', 'n = 2: de frequentie is <b>twee keer</b> zo groot.'],
      beeld: b('boventoon', 'Een snaar trilt met meer buiken. Elke boventoon heeft een buik meer.') },
    { ld: 'snaar', titel: 'Met een springtouw', stap: true, punten: ['Rustig draaien: één boog.', 'Sneller draaien: twee bogen.', 'In het midden ontstaat een <b>knoop</b>.'],
      beeld: b('boventoon', 'Een springtouw met één boog en daarna met twee bogen. In het midden ontstaat een knoop.', 'go-touw') },
    { ld: 'snaar', bankvraag: 'go08' },

    { ld: 'buis', titel: 'Lucht in een buis', stap: true, punten: ['Dicht uiteinde: <b>knoop</b>.', 'Open uiteinde: <b>buik</b>.', 'Van knoop tot buik is <b>¼λ</b>.'],
      beeld: b('buis', 'Lucht trilt in een buis. Bij het dichte uiteinde zit een knoop, bij het open uiteinde een buik.') },
    { ld: 'buis', titel: 'Open of halfopen?', stap: true, tabel: { kop: ['Buis', 'Lengte', 'Tonen'], rijen: [['twee kanten open', 'ℓ = n · ½λ', '1 : 2 : 3'], ['één kant dicht', 'ℓ = (2n − 1) · ¼λ', '1 : 3 : 5']] }, na: 'Bij één dichte kant ontbreken de even veelvouden.' },
    { ld: 'buis', titel: 'Zo reken je', stap: true, tekst: 'Een buis van 0,40 m is aan één kant dicht. v = 343 m/s. Bereken de grondtoon.', som: [['ℓ = ¼λ', '', 'Knoop en buik: een kwart golf.'], ['λ = 4 · 0,40 = 1,60 m', '', ''], ['f = 343/1,60 = 2,1 · 10² Hz', '', 'f = v/λ']] },
    { ld: 'buis', bankvraag: 'bij7' },

    { ld: 'fase', lv: V, titel: 'Faseverschil in een golf', stap: true, punten: ['<b>Δφ = Δx/λ</b>', 'Heel getal: <b>in fase</b>.', 'Een half erbij: <b>in tegenfase</b>.', 'Het verschil blijft steeds gelijk.'],
      beeld: b('fase', 'Twee punten in een golf. De afstand ertussen bepaalt of ze gelijk bewegen.') },
    { ld: 'fase', lv: V, bankvraag: 'go15' },

    { ld: 'interferentie', lv: V, titel: 'Interferentie', stap: true, punten: ['Twee golven komen samen in P.', 'Kijk naar het <b>wegverschil</b>.', 'Heel aantal λ: <b>versterken</b>, een maximum.', 'Een half erbij: <b>uitdoven</b>, een minimum.'],
      beeld: b('interferentie', 'Twee bronnen zenden dezelfde golf uit. In punt P komt de ene golf hoog aan en de andere laag.') },
    { ld: 'interferentie', lv: V, titel: 'Samen golven maken', stap: true, punten: ['Gelijk op en neer: een <b>grote</b> beweging.', 'Om de beurt: er blijft <b>niets</b> over.'],
      beeld: b('interferentie', 'Twee mensen maken golven. Gelijk op en neer geeft samen een grote beweging, om de beurt geeft niets.', 'go-samen') },
    { ld: 'interferentie', lv: V, bankvraag: 'go16' },

    { ld: 'tralie', lv: V, titel: 'Het tralie', stap: true, punten: ['Honderden spleten per millimeter.', 'Afstand tussen twee spleten: <b>d</b>.', '<b>d · sin α = n · λ</b>', 'n is de <b>orde</b>.'],
      beeld: b('tralie', 'Licht gaat door een tralie. Het wegverschil tussen twee spleten is één golflengte.') },
    { ld: 'tralie', lv: V, titel: 'Zo reken je', stap: true, tekst: 'Een tralie heeft 500 lijnen per mm. Groen licht van 532 nm valt erop. Bereken de hoek van de eerste orde.', som: [['d = 1/500 mm = 2,00 · 10⁻⁶ m', '', 'Eerst de tralieconstante.'], ['sin α = n·λ/d = 532 · 10⁻⁹/(2,00 · 10⁻⁶)', '', 'n = 1'], ['sin α = 0,266 → α = 15,4°', '', '']] },
    { ld: 'tralie', lv: V, bankvraag: 'go20' },

    { ld: 'doppler', lv: V, titel: 'Het dopplereffect', stap: true, punten: ['Vóór de bron zitten de golven <b>dichter op elkaar</b>.', 'Achter de bron zijn ze uitgerekt.', 'Komt hij naar je toe: <b>hogere</b> toon.', 'Gaat hij weg: <b>lagere</b> toon.'],
      beeld: b('doppler', 'Een ambulance rijdt langs. Voor de auto zitten de geluidsgolven dichter op elkaar dan erachter.') },
    { ld: 'doppler', lv: V, titel: 'Een eend in het water', stap: true, punten: ['Zwemt de eend, dan haalt hij zijn eigen golven in.', 'Voor hem is λ <b>korter</b>, achter hem langer.'],
      beeld: b('doppler', 'Een eend zwemt en maakt golven. Voor hem liggen ze dichter op elkaar.', 'go-eend') },
    { ld: 'doppler', lv: V, titel: 'Hoe snel gaat een ster?', stap: true, punten: ['Gaat de ster weg: <b>roodverschuiving</b>.', 'Komt hij naar ons toe: blauwverschuiving.', '<b>Δλ/λ = v/c</b>, als v veel kleiner is dan c.'],
      beeld: b('ster', 'Lijnen in het spectrum van een ster zijn verschoven ten opzichte van lijnen op aarde.') },
    { ld: 'doppler', lv: V, bankvraag: 'bij15' },
  ]
});
})();
