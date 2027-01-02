/* Presentatie Zeestromen (aardrijkskunde). Leerdoelen en vragen komen uit de vragenbank, de bewegende beelden uit het lab.
   Hier staat alleen de korte tekst voor op het bord. Uitleg over de opbouw: LEESMIJ.txt, onder "Uit het lab en de vragenbank". */
(function () {
var b = function (stap, alt, hulp, deel) { return { lab: '../aardrijkskunde/zeestromen/index.html', stap: stap, alt: alt, hulp: hulp, deel: deel }; };
PRESENTATIELAB.add({
  id: 'zeestromen', vak: 'aardrijkskunde', titel: 'Zeestromen', jaren: [2, 3, 4], bank: 'zeestromen', toets: 'zeestromen',
  lab: ['../aardrijkskunde/zeestromen/index.html?tab=oefen', 'Oefen bij Zeestromen'],
  omschrijving: 'Waarom Noorwegen mild is en Peru droog: wind, warme en koude stromen en de diepe zee. Met kaarten van NASA en het lab.',
  niveaus: [['gt','vmbo gl/tl','vmbo-gt'],['hv','havo/vwo','havo']],
  leerdoelen: [{ id: 'soorten' }, { id: 'klimaat' }, { id: 'diepte' }],
  dias: [
    { ld: 'soorten', titel: 'De zee staat nooit stil', stap: true, punten: ['Een <b>zeestroom</b> verplaatst water over duizenden kilometers.', 'Golven gaan vooral op en neer.'],
      foto: { src: '../aardrijkskunde/zeestromen/foto/zee-jan.webp', w: 1920, h: 800, alt: 'Wereldkaart met de temperatuur van het zeewater op 15 januari 2025. Rood is warm, groen is ongeveer 18 tot 20 graden, blauw en paars zijn koud. Bij de evenaar is de zee het warmst.', bron: 'Beeld: NASA, GHRSST MUR (vrij te gebruiken)' } },
    { ld: 'soorten', titel: 'Wind duwt het water', stap: true, punten: ['De draaiing van de aarde <b>buigt</b> de stroom af.', 'Kusten sturen hem bij.'],
      beeld: b('wind', 'Iemand blaast over een kop koffie. Het schuim botst tegen de rand en draait mee.', 'zee-thee') },
    { ld: 'soorten', titel: 'Grote kringen', stap: true, punten: ['Noordelijk halfrond: met de klok <b>mee</b>', 'Zuidelijk halfrond: tegen de klok in', 'In het midden verzamelt zich plastic.'] },
    { ld: 'soorten', titel: 'Warm of koud?', stap: true, punten: ['Vergelijk met de <b>omgeving</b>.'],
      beeld: b('warm-koud', 'Een kamer van 18 graden voelt warm na de sneeuw en fris na het strand.', 'zee-kamer') },
    { ld: 'soorten', titel: 'Zo lastig kan het zijn', stap: true, tabel: { kop: ['Plek', 'Water', 'Soort stroom'], rijen: [['Noorwegen', '8 °C', 'warm, want de omgeving is kouder'], ['Peru', '16 °C', 'koud, want de omgeving is warmer']] } },
    { ld: 'soorten', titel: 'Kijk zelf', stap: true, punten: ['Zoek een plek waar <b>koud</b> water langs de kust loopt.'],
      foto: { src: '../aardrijkskunde/zeestromen/foto/zee-jul.webp', w: 1920, h: 800, alt: 'Wereldkaart met de temperatuur van het zeewater op 15 juli 2025. Rood is warm, groen is ongeveer 18 tot 20 graden, blauw en paars zijn koud. Bij de evenaar is de zee het warmst.', bron: 'Beeld: NASA, GHRSST MUR (vrij te gebruiken)' } },
    { ld: 'soorten', bankvraag: 'zs02' },
    { ld: 'klimaat', titel: 'Warmte op reis', stap: true, punten: ['Water houdt veel <b>warmte</b> vast.', 'Aan zee: koele zomers en zachte winters'],
      beeld: b('warmte', 'Warm water reist van de evenaar naar Noordwest-Europa, als een kruik.', 'zee-kruik') },
    { ld: 'klimaat', titel: 'De zee als kachel', stap: true, punten: ['De <b>wind</b> moet de warmte naar het land brengen.'],
      beeld: b('noorwegen', 'Een kachel in zee. De wind blaast de warmte naar iemand op het land.', 'zee-kachel') },
    { ld: 'klimaat', titel: 'Zelfde breedte, andere winter', stap: true, punten: ['Trondheim is in januari ongeveer <b>23 graden</b> warmer dan Iqaluit.'],
      beeld: b('noorwegen', 'Lijngrafiek: Trondheim is het hele jaar warmer dan Iqaluit, het meest in de winter.', '', '#grafiek') },
    { ld: 'klimaat', titel: 'Koud water, droge kust', stap: true, punten: ['Koude lucht blijft <b>laag</b> hangen.', 'Geen stijgende lucht, dus bijna geen regen'],
      beeld: b('droog', 'Boven warme zee stijgt lucht op en ontstaan buien. Boven koude zee niet.', 'zee-lucht') },
    { ld: 'klimaat', titel: 'Woestijn naast de zee', stap: true, punten: ['De kust van <b>Peru</b>', 'Wel mist, geen regen'],
      foto: { src: '../aardrijkskunde/zuid-amerika/foto/kust.webp', w: 960, h: 640, alt: 'Kleine, lage huizen op een kale, grijsbruine zandvlakte.', bron: 'Beeld: ryan.dowd (CC BY-SA 2.0)' } },
    { ld: 'klimaat', titel: 'Koud water, veel vis', stap: true, punten: ['Water uit de diepte brengt <b>voedsel</b> omhoog.', 'Dat heet opwelling.'],
      beeld: b('vis', 'Voedingsstoffen komen omhoog. Algen, kleine dieren en vissen leven daarvan.', 'zee-keten') },
    { ld: 'klimaat', titel: 'Vissen bij Chili', stap: true, punten: ['El Niño: warm water, veel <b>minder</b> vis'],
      foto: { src: '../aardrijkskunde/voetafdruk/foto/foto-10.webp', w: 960, h: 647, alt: 'Een groot net in zee, helemaal vol met vis.', bron: 'Beeld: C. Ortiz Rojas (publiek domein)' } },
    { ld: 'klimaat', bankvraag: 'zs07' },
    { ld: 'diepte', titel: 'Wat zinkt?', stap: true, punten: ['<b>Koud</b> en <b>zout</b> water is zwaarder.'],
      beeld: b('zinken', 'Een laagje zoet water drijft op het zoute water van de zee.', 'zee-zinken') },
    { ld: 'diepte', titel: 'Zinken in het noorden', stap: true, punten: ['Bij Groenland koelt het water sterk af.', 'Het zakt en stroomt <b>diep</b> terug naar het zuiden.'],
      foto: { src: '../aardrijkskunde/weerlab/beeld/assets/impressie-groenland.webp', w: 763, h: 508, alt: 'Een eindeloze vlakte van sneeuw en ijs.', bron: 'Beeld: afbeeldingenbank van Oefenlab (gemaakt met AI)' } },
    { ld: 'diepte', titel: 'Eén grote kringloop', stap: true, punten: ['Eén ronde: ongeveer <b>duizend jaar</b>', 'Neemt zuurstof mee naar de diepzee'],
      beeld: b('klimaat', 'Water gaat bovenin warm naar het noorden en diep en koud weer terug.', 'zee-band') },
    { ld: 'diepte', titel: 'En als het ijs smelt?', stap: true, punten: ['Zoet water is <b>lichter</b> en zakt minder snel.', 'De stroming wordt waarschijnlijk zwakker. Hoeveel is onzeker.'],
      foto: { src: '../aardrijkskunde/zeestromen/foto/zee-okt.webp', w: 1920, h: 800, alt: 'Wereldkaart met de temperatuur van het zeewater op 15 oktober 2025. Rood is warm, groen is ongeveer 18 tot 20 graden, blauw en paars zijn koud. Bij de evenaar is de zee het warmst.', bron: 'Beeld: NASA, GHRSST MUR (vrij te gebruiken)' } },
    { ld: 'diepte', bankvraag: 'zs11' },
  ]
});
})();
