/* Presentatie Broeikaseffect (scheikunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../scheikunde/broeikaseffect/index.html', stap: stap, alt: alt, hulp: hulp, niveau: 'vmbo' }; };
PRESENTATIELAB.add({
  id: 'broeikaseffect', vak: 'scheikunde', titel: 'Broeikaseffect', jaren: [3], bank: 'broeikaseffect', toets: 'broeikaseffect',
  lab: ['../scheikunde/broeikaseffect/index.html?tab=oefen', 'Oefen bij Broeikaseffect'],
  omschrijving: 'Broeikasgassen, hoe het versterkte broeikaseffect ontstaat, gevolgen, maatregelen en rekenen aan CO₂. Met de bewegende beelden uit het lab.',
  niveaus: [['gt', 'vmbo gl/tl', 'vmbo-gt']],
  leerdoelen: [{ id: 'gassen' }, { id: 'werking' }, { id: 'gevolgen' }, { id: 'maatregelen' }, { id: 'uitstoot' }, { id: 'straling' }],
  dias: [
    { ld: 'gassen', titel: 'Drie broeikasgassen', stap: true, punten: ['<b>Koolstofdioxide</b>: verbranden van olie, gas en steenkool', '<b>Methaan</b>: vooral van koeien', '<b>Lachgas</b>: vooral van mest', 'Waterdamp is ook een broeikasgas.'],
      beeld: b('bk-gassen', 'De aarde met een dampkring. Broeikasgassen houden een deel van de warmtestraling tegen.') },
    { ld: 'gassen', titel: 'Uit de uitlaat', stap: true, punten: ['Benzine verbranden geeft CO₂.', 'CO₂ kun je <b>niet zien</b>.', 'De witte wolk is water: druppeltjes.'],
      foto: { src: '../img/verschijnselen/auto-uitlaatgas.webp', w: 1536, h: 1024, alt: 'De uitlaat van een auto met een witte wolk erachter.', bron: 'Beeld: afbeeldingenbank van Oefenlab' } },
    { ld: 'gassen', bankvraag: 'br03' },
    { ld: 'werking', titel: 'Licht erin, warmte eruit', stap: true, punten: ['Zonlicht gaat <b>door</b> de dampkring heen.', 'De grond wordt warm.', 'De aarde straalt <b>warmte</b> uit: infrarood.'],
      beeld: b('bk-aarde', 'De zon straalt licht naar de aarde. De aarde straalt warmte uit.') },
    { ld: 'werking', titel: 'Een deken om de aarde', stap: true, punten: ['Broeikasgassen houden een deel van de warmte <b>vast</b>.', 'Zonder: −18 °C', 'Met: gemiddeld 15 °C'],
      beeld: b('bk-gassen', 'Warmte verlaat de aarde. Met broeikasgassen gaat een deel van de warmte terug.', 'bk-deken') },
    { ld: 'werking', titel: 'Het versterkte broeikaseffect', stap: true, punten: ['Door de mens komt er <b>meer</b> CO₂ in de lucht.', 'Er gaat meer warmte terug naar de aarde.', 'De aarde warmt op.'],
      beeld: b('bk-versterkt', 'Een bad met een kraan en een afvoer. De afvoer wordt nauwer en het peil stijgt.', 'bk-bad') },
    { ld: 'werking', bankvraag: 'br06' },
    { ld: 'gevolgen', titel: 'IJs smelt', stap: true, punten: ['Wit ijs <b>weerkaatst</b> zonlicht.', 'Donker water neemt het licht op.', 'Het water wordt warmer: er smelt nog meer ijs.'],
      beeld: b('bk-ijs', 'Zonlicht valt op wit ijs en op donker water. Het water neemt het licht op en het ijs smelt.') },
    { ld: 'gevolgen', titel: 'Het versterkt zichzelf', stap: true, punten: ['De microfoon hoort de box.', 'Elke ronde wordt het geluid <b>harder</b>.', 'Zo gaat het ook met smeltend ijs.'],
      beeld: b('bk-ijs', 'Een microfoon staat te dicht bij de box. Het geluid gaat rond en wordt elke keer harder.', 'bk-piep') },
    { ld: 'gevolgen', titel: 'Meer gevolgen', stap: true, punten: ['De <b>zeespiegel</b> stijgt: warm water zet uit en landijs smelt.', 'Op sommige plekken is het vaker lang droog.', 'Oogsten mislukken vaker.'] },
    { ld: 'gevolgen', bankvraag: 'bij8' },
    { ld: 'maatregelen', titel: 'Wat kun je doen?', stap: true, punten: ['Minder verbranden: isoleren en de verwarming lager', 'Minder elektriciteit gebruiken', '<b>Fietsen</b> of met het openbaar vervoer', 'Minder rundvlees en kaas'],
      beeld: b('bk-maatregelen', 'De aarde met minder broeikasgassen in de dampkring.') },
    { ld: 'maatregelen', bankvraag: 'br15' },
    { ld: 'uitstoot', titel: 'Waarom is CO₂ zo zwaar?', stap: true, punten: ['Eén koolstofatoom: 12 u', 'Er komen <b>twee</b> zuurstofatomen bij: 2 × 16 u', 'Samen 44 u'],
      beeld: b('bk-uitstoot', 'Een koolstofatoom van 12 krijgt twee zuurstofatomen van 16 uit de lucht. Samen is dat 44.', 'bk-zwaar') },
    { ld: 'uitstoot', titel: 'Zo reken je', stap: true, tekst: 'Een auto verbrandt 28 kg benzine (C₈H₁₈). Hoeveel CO₂ komt er vrij?', som: [['2 C₈H₁₈ : 16 CO₂ = 228 : 704', '', 'Massaverhouding uit de reactievergelijking.'], ['28 : 228 = 0,1228', '', 'Van 228 naar 28.'], ['0,1228 × 704 = 86,5 kg CO₂', '', 'Keer het getal van CO₂.']] },
    { ld: 'uitstoot', bankvraag: 'br20' },
    { ld: 'straling', titel: 'Welke moleculen nemen warmte op?', stap: true, punten: ['N₂ en O₂ laten infrarood <b>door</b>.', 'CO₂ neemt het op en gaat even <b>trillen</b>.', 'Daarna zendt het weer straling uit, in een willekeurige richting.'],
      beeld: b('bk-moleculen', 'Een golfje infrarood raakt een CO₂-molecuul. Het molecuul trilt en zendt een nieuw golfje uit.') },
    { ld: 'straling', titel: 'Het juiste ritme', stap: true, punten: ['Duw je een schommel in het juiste <b>ritme</b>, dan gaat hij hoog.', 'Infrarood heeft het ritme van CO₂.', 'Zichtbaar licht trilt veel te snel.'],
      beeld: b('bk-moleculen', 'Een schommel. Duwtjes in het juiste ritme laten hem hoog gaan. Te snelle duwtjes doen niets.', 'bk-schommel') },
    { ld: 'straling', bankvraag: 'br24' },
  ]
});
})();
