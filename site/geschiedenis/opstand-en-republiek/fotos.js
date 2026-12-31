/* Bronnen van het lab Ontdekkers, Opstand en Republiek. Maker, licentie en bronpagina staan in img/bronnen.csv.
   plek: [naam, x, y, kop, tekst]; x en y als deel van de breedte en hoogte van het beeld. */
const f = (naam, breed, hoog, alt, bron, plek = []) => ({bestand: `img/${naam}.jpg`, breed, hoog, alt, bron, plek});
export const FOTO = {
  columbus: f('columbus', 840, 723, 'Een prent. Links staan mannen met helmen en speren aan land. Rechts bieden bijna blote mensen sieraden en vazen aan. Op zee liggen drie schepen', 'Theodor de Bry, 1594. Rijksmuseum', [
    ['columbus', .46, .66, 'Columbus', 'Hij staat rechtop, in rijke kleren en met een speer. De tekenaar maakt hem groot en belangrijk.'],
    ['kruis', .12, .47, 'Een kruis', 'De mannen zetten een kruis neer. Zo laten ze zien: dit land is nu christelijk en van ons. Niemand vroeg de bewoners iets.'],
    ['bewoners', .84, .64, 'De bewoners', 'Ze geven kostbare geschenken. In het echt hadden zij niet zulke Europese vazen. De tekenaar verzon dit.'],
    ['vlucht', .89, .38, 'Vluchtende mensen', 'Achterin rennen mensen weg. Ook op deze prent is dus niet iedereen blij met het bezoek.'],
    ['schip', .5, .3, 'De schepen', 'Columbus kwam met drie schepen. Het grootste heette de Santa María.']]),
  hogenberg: f('hogenberg', 1000, 633, 'Een prent van een kerk van binnen. Mannen trekken met touwen beelden omlaag en slaan met bijlen', 'Frans Hogenberg, tussen 1566 en 1570. Rijksmuseum', [
    ['touw', .27, .73, 'Trekken aan een touw', 'Een hele rij mannen trekt samen een beeld omlaag. Dit was dus geen werk van één boze man.'],
    ['ladder', .73, .4, 'Man op een ladder', 'Hij hakt met een bijl op de muur en de ramen in.'],
    ['zak', .87, .43, 'Man met een zak', 'Hij loopt weg met een volle zak. Er werd ook gestolen.'],
    ['kijkers', .07, .78, 'Toeschouwers', 'Twee mensen kijken toe en wijzen. Lang niet iedereen deed mee.']]),
  delen: f('delen', 960, 708, 'Een schilderij van een hoge kerk. Een man op een ladder maakt een beeld los. Twee mannen trekken aan een touw', 'Dirck van Delen, 1630. Rijksmuseum', [
    ['ladder', .75, .4, 'Man op een ladder', 'Hij maakt het beeld van een heilige los van de zuil.'],
    ['touw', .56, .82, 'Mannen met een touw', 'Zij trekken het beeld omlaag. Het touw loopt schuin omhoog.'],
    ['kijkers', .31, .82, 'Toeschouwers', 'Zij kijken rustig toe. Kijk naar hun kleren: die passen meer bij 1630 dan bij 1566.'],
    ['altaar', .36, .52, 'Het altaar', 'Hier vierden katholieken de mis. Ook altaren gingen kapot.']]),
  zielen: f('zielen', 1100, 571, 'Een schilderij van een brede rivier. Links en rechts staan honderden mensen. In boten vissen mannen mensen uit het water', 'Adriaen van de Venne, De zielenvisserij, 1614. Rijksmuseum', [
    ['protestant', .45, .74, 'De boot van de protestanten', 'Dominees in sobere zwarte kleren vissen mensen uit het water. Dat betekent: ze proberen mensen voor hun kerk te winnen.'],
    ['katholiek', .66, .6, 'De boot van de katholieken', 'Hier zitten een bisschop en priesters in mooie kleren. Ook zij vissen naar zielen.'],
    ['groen', .37, .26, 'Een groene boom', 'Bij de protestanten zijn de bomen groen en vol blad.'],
    ['kaal', .81, .28, 'Een kale boom', 'Bij de katholieken staat een bijna dode boom. Zo laat de schilder zien voor wie hij is.'],
    ['links', .07, .66, 'De linkeroever', 'Hier staan de protestanten, met prins Maurits vooraan.'],
    ['rechts', .94, .66, 'De rechteroever', 'Hier staan de katholieken, met de paus en de vorsten van de Zuidelijke Nederlanden.']]),
  munster: f('munster', 960, 739, 'Een schilderij van een volle zaal. Mannen in het zwart staan rond een tafel. Sommigen steken twee vingers op', 'Gerard ter Borch, de Vrede van Münster, 1648. Rijksmuseum', [
    ['vingers', .33, .5, 'Twee vingers omhoog', 'De mannen van de Republiek zweren met twee vingers in de lucht. Zo beloven ze de vrede te bewaren.'],
    ['spanje', .6, .6, 'De Spanjaarden', 'Zij zweren op hun eigen manier: met de hand op de Bijbel en een kruis.'],
    ['schilder', .055, .5, 'De schilder zelf', 'Men denkt dat deze man de schilder is. Gerard ter Borch was toen in Münster. Dat maakt deze bron extra bijzonder.']]),
  vergadering: f('vergadering', 960, 752, 'Een schilderij van een hoge zaal vol vlaggen. Achterin zitten mannen met zwarte hoeden op banken', 'Bartholomeus van Bassen, de Grote Vergadering, rond 1651. Rijksmuseum', [
    ['vlaggen', .52, .13, 'Vlaggen aan het plafond', 'Dit zijn veroverde vlaggen van de vijand. Iedereen kon zien: wij hebben van Spanje gewonnen.'],
    ['heren', .34, .73, 'De heren op de banken', 'Hier zitten afgevaardigden van de gewesten. Het zijn allemaal rijke mannen. Vrouwen en arme mensen mochten niet meepraten.'],
    ['leeuw', .52, .9, 'De leeuw op het tafelkleed', 'De leeuw is het teken van de Republiek. In het wapen houdt hij pijlen vast: samen sta je sterk.'],
    ['gewoon', .91, .81, 'Gewone mensen', 'Zij staan aan de kant. Ze mogen kijken, maar niet beslissen.']]),
  burgemeester: f('burgemeester', 720, 858, 'Een schilderij. Een rijke man zit voor zijn huis aan de gracht. Naast hem staat zijn dochter. Een arme vrouw met een kind vraagt om geld', 'Jan Steen, 1655. Rijksmuseum', [
    ['man', .5, .47, 'De rijke man', 'Dit is Adolf Croeser, een graanhandelaar uit Delft. Lang dachten mensen dat hij burgemeester was.'],
    ['dochter', .28, .74, 'Zijn dochter Catharina', 'Haar jurk is van dure stof. Zo laat de familie zien dat ze rijk is.'],
    ['arm', .78, .62, 'Een arme vrouw', 'Zij vraagt om een aalmoes, met een kind naast zich. Het rijke gewest Holland had ook veel arme mensen.'],
    ['bloemen', .05, .46, 'Een vaas met bloemen', 'Bloemen in een vaas waren toen een teken van rijkdom.']]),
  batavia: f('batavia', 960, 686, 'Een schilderij van een drukke markt onder palmbomen. Op de achtergrond ligt een lang, laag fort', 'Andries Beeckman, het kasteel van Batavia, rond 1662. Rijksmuseum', [
    ['kasteel', .76, .71, 'Het kasteel van de VOC', 'Vanuit dit fort bestuurde de VOC haar handel in Azië. In 1619 verwoestte de VOC hier de stad Jayakarta en bouwde Batavia.'],
    ['markt', .56, .86, 'De markt', 'Hier zie je mensen uit veel delen van Azië en uit Europa.'],
    ['parasol', .33, .87, 'Een parasol', 'Iemand houdt een parasol op voor een rijke wandelaar. Zulk werk deden in Batavia vaak tot slaaf gemaakte mensen.'],
    ['boten', .91, .9, 'De boten', 'Via het water kwamen vis, fruit en rijst naar de markt. De VOC had de stad om de handel gekozen.']]),
  willem: f('willem', 560, 763, 'Een portret van een man met een kort baardje, een zwart kapje en een witte geplooide kraag', 'Adriaen Thomasz. Key, Willem van Oranje, rond 1579. Rijksmuseum')
};
