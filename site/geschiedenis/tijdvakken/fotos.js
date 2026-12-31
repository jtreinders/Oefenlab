/* Bronnen van het lab De tien tijdvakken. Maker, licentie en bronpagina staan in img/bronnen.csv. */
const f = (bestand, breed, hoog, alt, bron) => ({bestand: `img/${bestand}`, breed, hoog, alt, bron});
export const FOTO = {
  vuistbijl: f('vuistbijl.jpg', 416, 624, 'Een bruine vuistbijl van steen, met scherpe randen', 'Vuistbijl, 400.000–240.000 v.Chr. Metropolitan Museum'),
  pijlpunt: f('pijlpunt.jpg', 506, 625, 'Een donkere pijlpunt van steen met een holle onderkant', 'Pijlpunt, 7000–4500 v.Chr. Metropolitan Museum'),
  nijlpaard: f('nijlpaard.jpg', 468, 625, 'Een klein blauw beeldje van een nijlpaard met getekende waterplanten op zijn lijf', 'Nijlpaard uit Egypte, rond 1900 v.Chr. Metropolitan Museum'),
  amfoor: f('amfoor.jpg', 467, 624, 'Een zwarte vaas met een oranje strook. Daarop staan strijders met helmen en speren', 'Griekse vaas, rond 540 v.Chr. Metropolitan Museum'),
  zwaard: f('zwaard.jpg', 623, 236, 'Een lang ijzeren zwaard met een versierd handvat', 'Vikingzwaard, 900–1000. Metropolitan Museum'),
  ivoor: f('ivoor.jpg', 431, 624, 'Een plaatje van ivoor. Een vrouw met een lichtkrans zit op een stoel en houdt een kruis vast', 'Ivoren plaatje, rond 800–825. Metropolitan Museum'),
  ridder: f('ridder.jpg', 600, 600, 'Een schenkkan van koper in de vorm van een ridder te paard met een gesloten helm', 'Schenkkan, rond 1250. Metropolitan Museum'),
  getijdenboek: f('getijdenboek.jpg', 435, 591, 'Een bladzijde met een schildering van een engel en Maria. Eromheen staat een rand vol bloemen en figuren', 'Gebroeders Van Limburg, rond 1405. Metropolitan Museum'),
  luther: f('luther.jpg', 577, 820, 'Een gedrukt portret van een monnik met een kale kruin. Onderaan staat in Romeinse cijfers 1520', 'Lucas Cranach, Maarten Luther, 1520. Rijksmuseum'),
  staalmeesters: f('staalmeesters.jpg', 960, 650, 'Zes mannen aan een tafel met een rood kleed. Ze dragen zwarte kleren, witte kragen en vijf van hen een grote zwarte hoed', 'Rembrandt, De Staalmeesters, 1662. Rijksmuseum'),
  ballon: f('ballon.jpg', 960, 761, 'Een gestreepte luchtballon staat klaar in een park. Eromheen staan mensen te kijken', 'G. Carbentus, Den Haag, 1785. Rijksmuseum'),
  vrijheidsboom: f('vrijheidsboom.jpg', 912, 643, 'Een grote menigte op de Dam in Amsterdam, rond een hoge paal', 'Vinkeles en Vrijdag, de Dam in 1795. Rijksmuseum'),
  stoommachine: f('stoommachine.jpg', 660, 547, 'Een machine met een groot vliegwiel op een stenen voet', 'Stoommachine, tussen 1850 en 1915. Rijksmuseum'),
  trein: f('trein.jpg', 960, 754, 'Een trein met een wolk stoom rijdt langs de zee', 'Jean Gilletta, Monaco, 1896. Rijksmuseum'),
  auto1914: f('auto1914.jpg', 819, 820, 'Een open auto vol soldaten staat voor een windmolen', 'Alphen aan den Rijn, 1914–1918. Foto: onbekend, Rijksmuseum'),
  tv: f('tv.jpg', 960, 620, 'Een man en een vrouw kijken in hun huiskamer naar een grote televisie. Op het scherm zijn soldaten te zien', 'Verenigde Staten, 1968. Foto: Warren Leffler, Library of Congress')
};
