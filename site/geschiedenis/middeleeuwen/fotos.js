/* Bronnen van het lab Middeleeuwen. Maker, licentie en bronpagina staan in img/bronnen.csv. */
const f = (bestand, breed, hoog, alt, bron) => ({bestand: `img/${bestand}.jpg`, breed, hoog, alt, bron});
export const FOTO = {
  oogst: f('oogst', 769, 680, 'Een vrouw met een witte hoofddoek en een man met een strohoed snijden graan met een sikkel. Achter hen staat een kasteel', 'Juli, uit een gebedenboek, rond 1500. Cleveland Museum of Art'),
  schrijver: f('schrijver', 503, 624, 'Een beeldje van een monnik die schrijft. Hij zit op een draak', 'Monnik op een draak, 1100–1200. Metropolitan Museum'),
  sporen: f('sporen', 820, 653, 'Twee ijzeren sporen met een scherpe punt', 'Sporen uit Spanje, 1200–1300. Cleveland Museum of Art'),
  toernooi: f('toernooi', 820, 453, 'Een deksel van ivoor. Twee ridders te paard rijden op elkaar af. Op een balkon kijken mensen toe', 'Deksel van een kistje, rond 1330–1350. Cleveland Museum of Art'),
  goudsmid: f('goudsmid', 542, 625, 'Een goudsmid in rode kleren weegt een ring in zijn winkel. Achter hem staat een rijk gekleed paar', 'Petrus Christus, Goudsmid, 1449. Metropolitan Museum'),
  handwerk: f('handwerk', 608, 820, 'Een prent van een man die aan een tafel in zijn werkplaats werkt. Achter hem kijkt een jongere man toe', 'Handwerksman, Italië, vóór 1467. Cleveland Museum of Art'),
  astrolabium: f('astrolabium', 467, 624, 'Een rond instrument van messing met fijne lijnen en Arabische letters', 'Astrolabium uit Jemen, 1291. Metropolitan Museum'),
  schaakspel: f('schaakspel', 599, 456, 'Kleine groene en bruine schaakstukken zonder gezichten', 'Schaakspel uit Iran, 1100–1200. Metropolitan Museum'),
  pelgrimsfles: f('pelgrimsfles', 675, 820, 'Een klein loden flesje met twee oren en afbeeldingen erop', 'Flesje uit Jeruzalem, 1099–1200. Cleveland Museum of Art'),
  scherf: f('scherf', 600, 497, 'Een scherf van een groene kom. Erop staat een ruiter met een schild', 'Scherf met ruiter, 1200–1268. Metropolitan Museum'),
  insigne: f('insigne', 581, 625, 'Een klein metalen speldje van een heilige met een staf en een ketting', 'Speldje van een pelgrim, 1400–1500. Metropolitan Museum'),
  dood: f('dood', 591, 500, 'Een geschilderde letter met daarin een geraamte dat een steel vasthoudt', 'De dood, uit een kerkboek, Italië, 1469. Cleveland Museum of Art')
};
