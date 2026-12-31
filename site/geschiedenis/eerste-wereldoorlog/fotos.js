/* Foto's en affiches van het lab Eerste Wereldoorlog. Maker, licentie en bronpagina staan in img/bronnen.csv. */
const f = (bestand, breed, hoog, alt, bron) => ({bestand: `img/${bestand}`, breed, hoog, alt, bron});
export const FOTO = {
  sarajevo: f('sarajevo.jpg', 960, 535, 'Frans Ferdinand en Sophie lopen naar een open auto in Sarajevo, 28 juni 1914', 'Sarajevo, 28 juni 1914. Foto: onbekend (CC0)'),
  trein: f('soldatentrein.jpg', 800, 517, 'Duitse soldaten hangen lachend uit een trein met opschriften, augustus 1914', 'Duitse soldaten, augustus 1914. Foto: Oscar Tellgmann'),
  affiche: f('kitchener.jpg', 300, 446, 'Brits affiche: een man met een snor wijst naar de kijker. Er staat: Britten, hij heeft jou nodig, ga bij het leger', 'Brits affiche, 1914. Tekening: Alfred Leete'),
  loopgraaf: f('loopgraaf.jpg', 960, 733, 'Britse soldaten rusten in een smalle loopgraaf, één soldaat houdt de wacht', 'Frankrijk, juli 1916. Foto: John Warwick Brooke'),
  gas: f('mitrailleur-gasmasker.jpg', 960, 747, 'Twee soldaten met gasmaskers achter een mitrailleur', 'Frankrijk, juli 1916. Foto: John Warwick Brooke'),
  tank: f('tank.jpg', 960, 680, 'Een Britse tank van staal met rupsbanden, met soldaten erbij', 'Frankrijk, september 1916. Foto: Ernest Brooks'),
  duikboot: f('duikboten.jpg', 921, 564, 'Duitse duikboten liggen naast elkaar in de haven', 'Duitse duikboten in Kiel, 1914. Foto: onbekend'),
  fabriek: f('munitiefabriek.jpg', 960, 722, 'Vrouwen in een fabriek tussen duizenden granaten', 'Engeland, juli 1917. Foto: Horace Nicholls'),
  vlucht: f('vluchtelingen.jpg', 817, 820, 'Een vrouw, een kind en een oude man zitten op een wagen vol spullen, 1914', 'Belgische vluchtelingen, 1914. Foto: onbekend'),
  kamp: f('tentenkamp.jpg', 893, 611, 'Belgische vluchtelingen doen de was in een tentenkamp in Nederland', 'Tentenkamp in Nederland, 1914. Foto: Nationaal Archief'),
  draad: f('dodendraad.jpg', 960, 552, 'Een Duitse soldaat achter gaas en een bord. Daarop staat in het Duits en Nederlands: hoogspanning, doodsgevaar', 'Bij Sluis, 1915. Foto: onbekend'),
  grens: f('grenswacht.jpg', 960, 702, 'Nederlandse soldaten bij een versperring op de grens met België, 1914', 'Grens met België, 1914. Foto: Bain News Service'),
  bon: f('distributie.jpg', 960, 746, 'Mensen van de distributiedienst voor hun kantoortje, 1918', 'Bloemendaal, ca. 1918. Noord-Hollands Archief (CC0)')
};

/* Aan te klikken punten: [x, y, naam, tekst]; x en y zijn delen van de foto. */
export const PUNT = {
  gas: {samen: 'Nieuwe wapens kwamen uit fabrieken. Daardoor kon één klein groepje soldaten een hele aanval stoppen.', punten: [
    [.52, .43, 'Gasmasker', 'Gifgas tast de ogen en de longen aan. Met dit masker konden soldaten blijven ademen en schieten.'],
    [.25, .58, 'Mitrailleur', 'Dit machinegeweer schiet honderden kogels per minuut. Aanvallers in niemandsland hadden bijna geen kans.'],
    [.41, .70, 'Band met kogels', 'De kogels zitten naast elkaar in een lange band. Zo hoeft de soldaat bijna niet te stoppen om te laden.'],
    [.76, .58, 'Tweede soldaat', 'Een mitrailleur bedien je niet alleen. De ene soldaat schiet, de andere zorgt voor de kogels.']]},
  tank: {samen: 'De tank moest een oplossing zijn voor prikkeldraad en loopgraven. De eerste tanks gingen nog vaak stuk.', punten: [
    [.36, .34, 'Rupsband', 'De band loopt om de hele tank heen. Zo zakt hij minder snel weg in de modder en kan hij over een loopgraaf.'],
    [.50, .44, 'Stalen platen', 'Kogels van een geweer of mitrailleur kwamen niet door het staal heen.'],
    [.66, .40, 'Uitbouw met wapens', 'Aan beide kanten zit een uitbouw met een kanon en mitrailleurs.'],
    [.15, .42, 'Wielen achteraan', 'Deze wielen hielpen bij het sturen. Bij latere tanks liet men ze weg.'],
    [.37, .62, 'Soldaten', 'De tank reed samen met soldaten te voet naar voren. Binnen in de tank was het heet en vol rook.']]},
  loopgraaf: {samen: 'Een loopgraaf beschermde tegen kogels. Wachten, waken en slapen hoorden er net zo goed bij als vechten.', punten: [
    [.73, .25, 'De wacht', 'Eén soldaat let op de vijand. Zijn hoofd komt bijna boven de rand uit. Dat was gevaarlijk.'],
    [.55, .80, 'Slapende soldaten', 'De anderen rusten op de grond. In de nacht was er vaak veel werk: graven, dragen en waken.'],
    [.40, .55, 'Smalle gang', 'Een smalle gang geeft minder kans dat er een granaat in valt.'],
    [.17, .40, 'De wand', 'Takken en planken houden de aarde tegen. Bij regen zakten de wanden anders in.']]},
  affiche: {samen: 'Het affiche spreekt jou aan en vraagt één ding: word soldaat. Over de gevaren lees je niets. Dat is propaganda.', punten: [
    [.50, .40, 'De ogen', 'De man kijkt jou recht aan. Waar je ook staat, hij lijkt naar jou te kijken.'],
    [.34, .53, 'De vinger', 'Hij wijst naar de kijker. Het gaat dus niet over anderen, maar over jou.'],
    [.50, .24, 'De bekende man', 'Dit is Lord Kitchener. Hij was minister van Oorlog. Bijna iedere Brit kende zijn gezicht.'],
    [.90, .70, 'Het woord YOU', '“Wants you” betekent: hij wil jou hebben. Het woord YOU staat het grootst op het affiche.'],
    [.06, .84, 'De opdracht', '“Join your country’s army!” Dat betekent: ga bij het leger van je land.']]},
  fabriek: {samen: 'Ook burgers werkten voor de oorlog. Zonder deze fabrieken konden de kanonnen niet schieten.', punten: [
    [.12, .30, 'Vrouwen aan het werk', 'Veel mannen waren soldaat. Vrouwen namen hun werk over, ook in wapenfabrieken.'],
    [.36, .10, 'Granaten aan een rail', 'De granaten zijn zwaar. Ze hangen aan een rail, zodat je ze kunt verplaatsen.'],
    [.62, .80, 'Duizenden granaten', 'De hele vloer staat vol. In één grote veldslag schoten de legers meer dan een miljoen granaten af.']]},
  draad: {samen: 'De draad moest vluchten, smokkelen en spioneren onmogelijk maken. Honderden mensen kwamen er om het leven.', punten: [
    [.45, .72, 'Het bord', 'Er staat in het Duits en het Nederlands: hoogspanning, doodsgevaar. Veel mensen kenden elektriciteit nog niet.'],
    [.12, .66, 'De draad', 'Op de draden stond 2000 volt. Wie ze aanraakte, was meestal meteen dood.'],
    [.63, .42, 'Duitse soldaat', 'Duitse soldaten bewaakten het hek. België was bezet gebied, Nederland was neutraal.'],
    [.80, .72, 'De weg loopt door', 'Vroeger liep je hier gewoon de grens over. Families aan twee kanten konden elkaar nu niet meer bezoeken.']]}
};
