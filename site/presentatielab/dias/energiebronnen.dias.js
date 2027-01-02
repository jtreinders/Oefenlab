/* Presentatie Energiebronnen en opslag (natuurkunde, vmbo). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, lab) { return { lab: '../natuurkunde/' + (lab || 'energiebronnen') + '/index.html', stap: stap, alt: alt, hulp: hulp }; };
var foto = function (naam, w, h, alt, bron) { return { src: '../natuurkunde/energiebronnen/foto/' + naam + '.webp', w: w, h: h, alt: alt, bron: bron }; };
PRESENTATIELAB.add({
  id: 'energiebronnen', vak: 'natuurkunde', titel: 'Energiebronnen en opslag', jaren: [3, 4], bank: 'energiebronnen', toets: 'energiebronnen',
  lab: ['../natuurkunde/energiebronnen/index.html?tab=oefen', 'Oefen bij Energiebronnen en opslag'],
  omschrijving: 'Fossiel of hernieuwbaar, van bron naar stroom, verbrandingswarmte, accu’s, waterstof, energiedichtheid en het milieu. Met de bewegende beelden uit het lab.',
  niveaus: [['vmbo', 'vmbo', 'vmbo-gt']],
  leerdoelen: [{ id: 'soort' }, { id: 'keten' }, { id: 'brandstof' }, { id: 'capaciteit' }, { id: 'wattuur' }, { id: 'dichtheid' }, { id: 'opslag' }, { id: 'kiezen' }, { id: 'milieu' }],
  dias: [
    { ld: 'soort', titel: 'Raakt het op?', stap: true, punten: ['<b>Fossiel</b>: aardgas, olie en steenkool. Ze zitten in de grond en raken op.', '<b>Uraan</b> raakt ook op, maar is niet fossiel.', '<b>Hernieuwbaar</b>: zon, wind en water. Die worden steeds aangevuld.'],
      beeld: b('bronnen', 'Een pot met snoep raakt leeg. Uit een kraan komt steeds nieuw water.', 'eb-pot') },
    { ld: 'soort', titel: 'Bronnen vergelijken', stap: true, punten: ['Raakt de bron op?', 'Levert hij op <b>elk moment</b>?', 'Komt er weinig <b>CO₂</b> vrij?'],
      beeld: b('bronnen', 'Tabel met kolen, aardgas, kernenergie, waterkracht, wind en zon. Per bron staat er of hij opraakt, altijd levert en weinig CO₂ geeft.') },
    { ld: 'soort', bankvraag: 'eb03' },

    { ld: 'keten', titel: 'Van steenkool naar stroom', stap: true, genummerd: true, punten: ['<b>Vuur</b> maakt water heet: stoom.', 'Stoom laat de <b>turbine</b> draaien.', 'De turbine draait de <b>generator</b>.', 'De generator maakt elektrische energie.'],
      beeld: b('centrale', 'Kolencentrale: vuur, ketel, turbine, generator en een huis, met onder elk deel de energiesoort.') },
    { ld: 'keten', titel: 'Een echte turbine', punten: ['Stoom blaast tegen de <b>schoepen</b>.', 'Kijk naar de man ernaast: zo groot is hij.', 'De turbine draait vaak 50 keer per seconde rond.'],
      foto: foto('turbine', 536, 640, 'Een monteur bij een enorme stoomturbine met rijen schoepen.', 'Foto: Siemens Pressebild, <a href="https://commons.wikimedia.org/wiki/File:Dampfturbine_Montage01.jpg">Wikimedia Commons</a>, CC BY-SA 3.0') },
    { ld: 'keten', titel: 'Kerncentrale', stap: true, punten: ['Hier is geen vuur.', 'Zware atoomkernen worden <b>gespleten</b>. Dat geeft warmte.', 'Daarna is alles <b>hetzelfde</b>: stoom, turbine, generator.'],
      beeld: b('kern', 'Kerncentrale: reactor, ketel, turbine, generator en een huis. Alleen het eerste deel is anders dan bij kolen.') },
    { ld: 'keten', titel: 'Wind en water', punten: ['Hier is geen warmte nodig.', 'Wind of vallend water draait de turbine <b>direct</b>.', 'De generator doet de rest.'],
      foto: foto('wind', 640, 466, 'Een rij windturbines in zee.', 'Foto: Kim Hansen, bewerkt door Richard Bartz en Slaunger, <a href="https://commons.wikimedia.org/wiki/File:Middelgrunden_wind_farm_2009-07-01_edit_filtered.jpg">Wikimedia Commons</a>, CC BY-SA 3.0') },
    { ld: 'keten', titel: 'Een zonnecel heeft geen generator', stap: true, punten: ['Er draait <b>niets</b>.', 'Licht brengt lading in beweging.', 'Ongeveer <b>een vijfde</b> van het licht wordt stroom. De rest wordt vooral warmte.'],
      beeld: b('zon', 'De zon schijnt op een zonnepaneel. De stroom gaat naar een huis.') },
    { ld: 'keten', bankvraag: 'eb06' },

    { ld: 'brandstof', titel: 'Verbrandingswarmte', stap: true, punten: ['Hoeveel energie komt vrij bij <b>1 kg, 1 liter of 1 m³</b>?', 'Dat heet de <b>verbrandingswarmte</b>.', 'Aardgas: 32 MJ per m³.', '3 m³ gas: 3 · 32 = <b>96 MJ</b>.'],
      beeld: b('brandstof', 'Drie blokken van 1 kubieke meter aardgas verbranden. Dat geeft 96 megajoule warmte.') },
    { ld: 'brandstof', titel: 'Met rendement', stap: true, tekst: 'Een cv-ketel verbrandt 2 m³ gas. Het rendement is 90%.', som: [['2 · 32 = 64 MJ', '', 'alle warmte'], ['0,90 · 64 = 57,6 MJ', '', 'nuttige warmte']],
      beeld: b('brandstof', 'Eén blok hout maakt één pan warm, drie blokken maken drie pannen warm.', 'eb-hout') },
    { ld: 'brandstof', bankvraag: 'eb08' },

    { ld: 'capaciteit', titel: 'Hoe lang doet een accu het?', stap: true, punten: ['Op een accu staat de <b>capaciteit</b> in Ah of mAh.', '<b>C = I · t</b>', '12 Ah bij 3 A: 12 : 3 = <b>4 uur</b>.', '1000 mAh = 1 Ah.'],
      beeld: b('capaciteit', 'Een accu van 12 ampère-uur en een lamp die 3 ampère trekt. De accu is na 4 uur leeg.') },
    { ld: 'capaciteit', bankvraag: 'eb12' },

    { ld: 'wattuur', titel: 'Hoeveel energie zit erin?', stap: true, punten: ['De spanning telt ook mee.', '<b>E = U · C</b>, in wattuur (Wh)', 'Fietsaccu: 36 V en 14 Ah.', '36 · 14 = <b>504 Wh</b>, ongeveer 0,5 kWh.'],
      beeld: b('wattuur', 'Ballen vallen van een lage en van een hoge plank. De hoge plank geeft een hardere klap.', 'eb-plank') },
    { ld: 'wattuur', bankvraag: 'eb15' },

    { ld: 'dichtheid', titel: 'Energiedichtheid', stap: true, punten: ['Hoeveel energie zit er in <b>1 kg</b>?', 'Benzine: 44 MJ per kg.', 'Een accu: nog geen 1 MJ per kg.', 'Daarom is een accu <b>zwaar</b>.'],
      beeld: b('dichtheid', 'Een kleine koffer met benzine van 1 kilogram is licht. Een accu met evenveel energie weegt ruim 60 kilogram.', 'eb-koffer') },
    { ld: 'dichtheid', titel: 'Per kilogram of per liter?', stap: true, punten: ['Waterstof wint per <b>kilogram</b>.', 'Maar het is een heel licht gas.', 'Per <b>liter</b> zit er weinig in: je hebt een grote tank nodig.'],
      beeld: b('liter', 'Staafdiagram van de energie per liter. Benzine heeft de langste staaf, waterstof een korte.') },
    { ld: 'dichtheid', bankvraag: 'eb17' },

    { ld: 'opslag', titel: 'Waarom opslaan?', stap: true, punten: ['De zon geeft <b>’s middags</b> de meeste stroom.', 'Je gebruikt <b>’s avonds</b> de meeste stroom.', 'Met een accu bewaar je een deel.'],
      beeld: b('dag', 'Grafiek van een dag: de zonnepanelen leveren rond het middaguur het meest, het huis gebruikt ’s avonds veel.') },
    { ld: 'opslag', titel: 'Waterstof', punten: ['Met stroom splits je water in waterstof en zuurstof: <b>elektrolyse</b>.', 'Een <b>brandstofcel</b> maakt er later weer stroom van.', 'Dit is een brandstofcel van NASA.'],
      foto: foto('brandstofcel', 563, 640, 'Een brandstofcel van NASA: een blok met slangen en aansluitingen.', 'Foto: NASA, <a href="https://commons.wikimedia.org/wiki/File:Fuel_cell_NASA_p48600ac.jpg">Wikimedia Commons</a>, publiek domein') },
    { ld: 'opslag', titel: 'Opslaan kost energie', stap: true, punten: ['Bij elke omzetting wordt een deel warmte.', 'Waterstof: van 10 kWh krijg je <b>ongeveer 3,5</b> terug.', 'Accu: van 10 kWh krijg je <b>ongeveer 8</b> terug.'],
      beeld: b('waterstof', 'Tien blokjes stroom gaan erin. Via waterstof komen er ongeveer drie en een half terug. De rest is warmte.') },
    { ld: 'opslag', titel: 'Opslag in een stuwmeer', punten: ['Te veel stroom? <b>Pomp</b> water omhoog.', 'Stroom nodig? Laat het water weer <b>omlaag</b> door een turbine.'],
      foto: foto('stuwmeer', 640, 416, 'Een stuwdam met een meer hoog in de bergen.', 'Foto: Adrian Pingstone, <a href="https://commons.wikimedia.org/wiki/File:Stwlan.dam.jpg">Wikimedia Commons</a>, publiek domein') },
    { ld: 'opslag', bankvraag: 'eb20' },

    { ld: 'kiezen', titel: 'Geen bron zonder nadeel', stap: true, punten: ['<b>Kolen en gas</b>: veel CO₂.', '<b>Kernenergie</b>: radioactief afval.', '<b>Zon en wind</b>: niet altijd stroom.', 'Daarom gebruiken landen een <b>mix</b>, met opslag erbij.'],
      beeld: b('kiezen', 'Een team met zon, wind, water en opslag. Samen zijn ze compleet.', 'eb-team') },
    { ld: 'kiezen', titel: 'CO₂ eerlijk vergelijken', stap: true, punten: ['Tel ook het <b>bouwen</b> mee.', 'Deel door alle stroom die de bron maakt.', 'Kolen: 820 g per kWh.', 'Wind: 11 g per kWh.'],
      beeld: b('co2', 'Staafdiagram met de CO₂ per kilowattuur. Kolen hebben verreweg de langste staaf.') },
    { ld: 'kiezen', bankvraag: 'eb24' },

    { ld: 'milieu', titel: 'Warm koelwater', stap: true, punten: ['Een centrale koelt met water uit de rivier.', 'Dat komt <b>warmer</b> terug.', 'In warm water zit <b>minder zuurstof</b>. Slecht voor vissen.', 'Dit heet <b>thermische verontreiniging</b>.'],
      beeld: b('koelwater', 'Een centrale aan een rivier. Het water is na de centrale warmer dan ervoor.') },
    { ld: 'milieu', titel: 'Denk aan een fles prik', stap: true, punten: ['Koude prik houdt zijn <b>gas</b> vast.', 'Uit warme prik ontsnapt het.', 'Met zuurstof in een rivier gaat het net zo.'],
      beeld: b('koelwater', 'Uit een koude fles prik komen weinig belletjes, uit een warme fles veel.', 'eb-prik') },
    { ld: 'milieu', bankvraag: 'eb30' }
  ]
});
})();
