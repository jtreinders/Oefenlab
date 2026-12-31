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
