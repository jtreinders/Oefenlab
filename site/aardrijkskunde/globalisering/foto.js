// Beelden met maker, licentie en bronpagina. zie = beschrijving zonder het antwoord op een vraag te verklappen.
const F = (f, titel, zie, maker, lic, url, soort) => ({ f, titel, zie, maker, lic, url, ...(soort ? { soort } : {}) }), fl = p => 'https://www.flickr.com/photos/' + p + '/';
export const FOTO = {
  schip: F('schip.webp', 'Containerschip bij Felixstowe, Engeland', 'Vanuit de lucht: een lang zwart schip vol gekleurde containers op open water.', 'John Fielding', 'CC BY 2.0', fl('john_fielding/8658120615')),
  terminal: F('terminal.webp', 'Containerterminal in de haven van Rotterdam', 'Twee grote containerschepen liggen onder een rij hoge kranen.', 'Frans Berkelaar', 'CC BY 2.0', fl('28169156@N03/26075913423')),
  wachten: F('wachten.webp', 'Schepen voor het Suezkanaal, maart 2021', 'Satellietbeeld van een donkere baai tussen lichte woestijn, met tientallen kleine witte stipjes op het water.', 'NASA/METI/AIST/Japan Space Systems en het ASTER-team', 'publiek domein', 'https://photojournal.jpl.nasa.gov/catalog/PIA24553', 'Satellietbeeld'),
  shanghai: F('shanghai.webp', 'Shanghai, China', 'Skyline met hoge glazen torens en een televisietoren aan een rivier.', 'Gonzalo Pineda Zuniga', 'CC BY 2.0', fl('gonzo_pz/10273717635')),
  voc: F('voc.webp', 'Replica van het VOC-schip Amsterdam', 'Houten zeilschip met drie masten aan een steiger in een stad.', 'Jan-Willem Doornenbal', 'CC BY 2.0', fl('mededeler/52800175155')),
  rijk: F('rijk.webp', 'Kaart van het Britse Rijk uit 1886', 'Oude wereldkaart met roze gebieden op elk werelddeel. In de rand staan getekende mensen en dieren.', 'J.C.R. Colomb, via Norman B. Leventhal Map Center', 'CC BY 2.0', fl('normanbleventhalmapcenter/2710800068'), 'Kaart'),
  beurs: F('beurs.webp', 'Beursvloer in New York, Verenigde Staten', 'Hal vol beeldschermen met koersen en mensen in pak.', 'SY Kim', 'CC BY-SA 2.0', fl('166381747@N06/44207960191')),
  bangalore: F('bangalore.webp', 'Kantorenpark in Bangalore, India', 'Modern wit kantoorgebouw met gazon en wandelende mensen.', 'Steve Haslam', 'CC BY-SA 2.0', fl('araqnid/2946254977')),
  ruine: F('ruine.webp', 'Verlaten autofabriek in Detroit, Verenigde Staten', 'Half ingestort fabrieksgebouw met kapotte ramen achter kale bomen.', 'Amaury Laporte', 'CC BY 2.0', fl('alaporte/38147208104')),
  koffie: F('koffie.webp', 'Koffieboer in het zuiden van Ethiopië', 'Een oudere man bekijkt de vruchten aan een struik.', 'DFID', 'CC BY 2.0', fl('dfid/5984450578')),
  zakken: F('zakken.webp', 'Koffie keuren in een pakhuis in Ethiopië', 'Een man laat lichte bonen uit een jutezak in zijn hand lopen.', 'DFID', 'CC BY 2.0', fl('dfid/5984450616')),
  brexit: F('brexit.webp', 'Demonstranten in Londen', 'Mensen met Britse en Europese vlaggen voor het parlement.', 'Mark Ramsay', 'CC BY 2.0', fl('neutronboy/46153795792')),
  demo: F('demo.webp', 'Protest van Greenpeace in Madrid, Spanje', 'Mensen houden gele en groene borden omhoog in een straat.', 'Osvaldo Gago', 'CC BY-SA 2.0', fl('fotografar/10103584445')),
  hamburger: F('hamburger.webp', 'Hamburgerrestaurant op het vliegveld van Beijing, China', 'Balie van een snackketen met de naam in het Chinees en in het Engels.', 'Martin Lewison', 'CC BY-SA 2.0', fl('milst1/8005307728')),
  markt: F('markt.webp', 'Overdekte markt in Brixton, Londen', 'Winkelgalerij met vlaggen van verschillende landen aan het plafond.', 'Jon Evans', 'CC BY 2.0', fl('rezendi/29592633111')),
  kleding: F('kleding.webp', 'Kledingfabriek in Bangladesh', 'Een grote hal vol mensen die kleding naaien.', 'Fahad Faisal', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Garments_Factory_in_Bangladesh.JPG'),
  elektronica: F('elektronica.webp', 'Elektronicafabriek in Shenzhen, China', 'Een lange rij mensen in witte pakken met mondkapjes zit aan een werkbank.', 'Steve Jurvetson', 'CC BY 2.0', 'https://commons.wikimedia.org/wiki/File:Electronics_factory_in_Shenzhen.jpg')
};
