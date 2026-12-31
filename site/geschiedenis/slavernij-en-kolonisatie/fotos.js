/* Bronnen van het lab Slavernij en kolonisatie. Maker, licentie en bronpagina staan in img/bronnen.csv. */
const f = (bestand, breed, hoog, alt, bron) => ({bestand: `img/${bestand}`, breed, hoog, alt, bron});
export const FOTO = {
  valkenburg: f('valkenburg.jpg', 900, 669, 'Een landschap met palmen en een hut. Enkele mensen zitten op de grond. In de verte staat klein een groot huis', 'Dirk Valkenburg, Plantage in Suriname, 1707 (deel). Rijksmuseum'),
  palmeneribo: f('palmeneribo.jpg', 900, 508, 'Een tekening van een groot bakstenen huis met twee verdiepingen, een schuur en rijen fruitbomen', 'Dirk Valkenburg, huis op plantage Palmeneribo, 1708. Rijksmuseum'),
  cnoll: f('cnoll.jpg', 900, 612, 'Een rijke man, zijn vrouw en twee dochters in dure kleren. Rechts achter hen staan een man en een vrouw in de schaduw met een mand fruit', 'Jacob Coeman, de familie Cnoll in Batavia, 1665. Rijksmuseum'),
  kaart: f('kaart-suriname.jpg', 900, 608, 'Een oude kaart van Suriname. Langs de rivieren liggen honderden witte vakjes: de plantages', 'Alexander de Lavaux, kaart van Suriname, 1737–1757. Rijksmuseum'),
  dansfeest: f('dansfeest.jpg', 900, 750, 'Een kijkkast met poppetjes van zwarte mannen en vrouwen. Zij dansen en maken muziek onder een groot afdak van palmbladeren', 'Gerrit Schouten, een du-feest op de plantage, 1830. Rijksmuseum'),
  waterkant: f('waterkant.jpg', 900, 630, 'Een kijkkast met een rij houten huizen langs het water in Paramaribo. Er varen boten en er lopen mensen op de kade', 'Gerrit Schouten, de Waterkant in Paramaribo, 1820. Rijksmuseum'),
  wissel: f('wissel.jpg', 900, 476, 'Een oud betaalpapier met het woord Suriname, een bedrag van 1366 gulden en 66 cent en het stempel Betaald', 'Betaling aan een slaveneigenaar, 1865. Rijksmuseum'),
  capitein: f('capitein.jpg', 758, 900, 'De titelbladzijde van een boek over slavernij. Eronder staat een prent van een fort, een schip en mannen met lading', 'Titelblad van het boek van Jacobus Capitein, 1742. Rijksmuseum'),
  toussaint: f('toussaint.jpg', 698, 900, 'Een portret van een zwarte generaal in uniform, met een grote hoed vol veren', 'Govert Kitsen, Toussaint Louverture, 1802–1810. Rijksmuseum'),
  elmina: f('elmina.jpg', 900, 669, 'Een groot wit fort op een landpunt aan zee, met struiken en hutten op de voorgrond', 'Willem Troost, het fort van Elmina, rond 1870. Rijksmuseum'),
  suikerfabriek: f('suikerfabriek.jpg', 900, 700, 'Een fabriek met witte muren op Java. Een man draagt een zware last. Rechts wappert de Nederlandse vlag', 'H.Th. Hesselaar, suikerfabriek op Java, 1849. Rijksmuseum'),
  batavia: f('batavia.jpg', 900, 643, 'Een drukke markt onder hoge palmen, met mensen uit allerlei landen. Op de achtergrond ligt een fort', 'Andries Beeckman, de markt van Batavia, rond 1662. Rijksmuseum')
};
