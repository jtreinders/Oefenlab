/* Presentatie Papieren brug: ontwerpen en testen (techniek). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp) { return { lab: '../techniek/papieren-brug/index.html', stap: stap, alt: alt, hulp: hulp }; };
PRESENTATIELAB.add({
  id: 'papieren-brug', vak: 'techniek', titel: 'Papieren brug: ontwerpen en testen', jaren: [1, 2], bank: 'papieren-brug', toets: 'papieren-brug',
  lab: ['../techniek/papieren-brug/index.html?tab=oefen', 'Oefen bij Papieren brug: ontwerpen en testen'],
  omschrijving: 'Ontwerp, bouw, test en verbeter een brug van papier.',
  niveaus: [['bb','vmbo bb/kb','vmbo-bk'], ['gt','vmbo gl/tl','vmbo-kgt'], ['hv','havo/vwo','havo']],
  leerdoelen: [{ id: 'ontwerp' }, { id: 'krachten' }, { id: 'vorm' }, { id: 'testen' }],
  dias: [
    { ld: 'ontwerp', titel: 'Proeven en opnieuw bakken', stap: true, punten: ['Steeds een beetje <b>beter</b>'],
      beeld: b('cyclus', 'Iemand bakt een taart, proeft, past het recept aan en bakt opnieuw.', 'pb-taart') },
    { ld: 'ontwerp', titel: 'De ontwerpcyclus', stap: true, punten: ['Uitzoeken, bedenken, maken, testen, <b>verbeteren</b>', 'En dan weer opnieuw'],
      beeld: b('cyclus', 'De stappen van de ontwerpcyclus in een rondje.') },
    { ld: 'ontwerp', titel: 'Gelukt of niet?', stap: true, punten: ['Met een lat zie je het <b>meteen</b>.'],
      beeld: b('eisen', 'Een lat ligt op een hoogte. Je ziet meteen of een sprong gelukt is.', 'pb-lat') },
    { ld: 'ontwerp', titel: 'Een goede eis kun je meten', stap: true, punten: ['Vaag: de brug is sterk', 'Goed: de brug draagt <b>200 gram</b>'],
      beeld: b('eisen', 'Een papieren brug met een last van 200 gram en een gat van 20 centimeter.') },
    { ld: 'ontwerp', bankvraag: 'pb03' },
    { ld: 'krachten', titel: 'Buig een gum', stap: true, punten: ['Boven: streepjes <b>dichter</b> bij elkaar', 'Onder: verder <b>uit</b> elkaar'],
      beeld: b('krachten', 'Een gum met streepjes wordt gebogen. Boven komen de streepjes dichter bij elkaar, onder verder uit elkaar.', 'pb-gum') },
    { ld: 'krachten', titel: 'Boven druk, onder trek', stap: true, punten: ['De brug buigt door.', 'Bovenkant korter: <b>druk</b>', 'Onderkant langer: <b>trek</b>'],
      beeld: b('krachten', 'Een papieren brug buigt door. Boven staan pijlen voor druk, onder voor trek.') },
    { ld: 'krachten', titel: 'Knikken', stap: true, punten: ['Duw op een strook papier: hij klapt <b>opzij</b>.'],
      beeld: b('krachten', 'Een strook papier klapt opzij als je duwt. Trek je eraan, dan blijft hij recht.', 'pb-strook') },
    { ld: 'krachten', bankvraag: 'pb06' },
    { ld: 'vorm', titel: 'Plat of op zijn kant?', stap: true, punten: ['Meer <b>hoogte</b>: veel stijver'],
      beeld: b('profiel', 'Een liniaal die plat ligt buigt ver door. Op zijn kant buigt dezelfde liniaal bijna niet.', 'pb-liniaal') },
    { ld: 'vorm', titel: 'Het profiel', stap: true, punten: ['De vorm van de <b>doorsnede</b>', 'Koker en buis zijn het sterkst.'],
      beeld: b('profiel', 'Drie vormen van papier met een balk voor hoeveel ze dragen.') },
    { ld: 'vorm', titel: 'Golfkarton', stap: true, punten: ['Een <b>gegolfd</b> vel houdt de vlakke vellen uit elkaar.'],
      foto: { src: '../techniek/papieren-brug/foto/golfkarton.webp', w: 951, h: 310, alt: 'Golfkarton van opzij, met gegolfd papier tussen vlakke vellen.', bron: 'Beeld: Pjetter (CC BY-SA 3.0)' } },
    { ld: 'vorm', bankvraag: 'pb12' },
    { ld: 'testen', titel: 'Een eerlijke race?', stap: true, punten: ['Eén loper draagt een zware <b>rugzak</b>.'],
      beeld: b('testen', 'Twee hardlopers. De ene rent met een zware rugzak. Zo weet je niet wie het snelst is.', 'pb-race') },
    { ld: 'testen', titel: 'Test eerlijk', stap: true, punten: ['Houd al het andere <b>gelijk</b>.', 'Meet elk ontwerp <b>drie keer</b>.'],
      beeld: b('testen', 'Een staafdiagram met drie metingen en het gemiddelde.') },
    { ld: 'testen', titel: 'Het gemiddelde', stap: true, tekst: 'Metingen: 180, 210 en 195 gram', som: [['180 + 210 + 195 = 585', '', ''], ['585 : 3 = <b>195 gram</b>', '', '']] },
    { ld: 'testen', titel: 'De zwakste schakel', stap: true, punten: ['Alleen een nieuwe schakel op <b>die</b> plek helpt.'],
      beeld: b('verbeteren', 'Je trekt aan een ketting. De dunne schakel breekt.', 'pb-ketting') },
    { ld: 'testen', titel: 'Verbeter de zwakste plek', stap: true, punten: ['Verander <b>één ding</b> tegelijk.', 'Test opnieuw en schrijf het op.'],
      beeld: b('verbeteren', 'Een papieren brug waarvan de bovenkant in het midden knikt.') },
    { ld: 'testen', bankvraag: 'pb16' },
  ]
});
})();
