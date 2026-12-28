// Franse literatuur: perioden, stromingen, gebeurtenissen, schrijvers en werken.
// Eigen teksten voor Oefenlab (2026). Jaartallen van schrijvers en werken nagekeken in Wikidata (24-12-2026), zie bronnen/frans-literatuur/README.md.
// thema: 1 ik en de ander, 2 man-vrouwrollen, 3 kolonialisme en migratie, 4 sociale ongelijkheid.
export const THEMAS = { 1: 'Ik en de ander', 2: 'Man-vrouwrollen', 3: 'Kolonialisme en migratie', 4: 'Sociale ongelijkheid' };

// niet: stromingen waar het kenmerk ook bij kan passen; die komen niet als fout antwoord in een vraag.
export const STROMINGEN = [
  { id: 'me', naam: 'Middeleeuwen', fr: 'Le Moyen Âge', van: 500, tot: 1500, kern: 'Verhalen en liederen worden vooral voorgedragen. Ridders, hoofse liefde en slimme dieren spelen de hoofdrol.',
    kenmerken: [['Verhalen worden mondeling voorgedragen en met de hand overgeschreven.', []], ['Helden zijn trouwe ridders die voor hun koning en hun geloof vechten.', []], ['Een ridder vereert een vrouw die hij niet kan krijgen: hoofse liefde.', ['ro']]] },
  { id: 're', naam: 'Renaissance', fr: 'La Renaissance', van: 1500, tot: 1600, kern: 'Schrijvers bewonderen de Grieken en Romeinen. De mens staat centraal en het Frans wordt een volwaardige taal.',
    kenmerken: [['Humanisme: de mens staat centraal en kan zich ontwikkelen door studie.', ['lu']], ['Dichters schrijven sonnetten naar Italiaans voorbeeld.', []], ['Schrijvers willen laten zien dat het Frans net zo mooi is als het Latijn.', ['cl']]] },
  { id: 'cl', naam: 'Classicisme', fr: 'Le classicisme', van: 1600, tot: 1715, kern: 'Kunst volgt strenge regels en dient ook de roem van de koning. Een tekst moet vermaken én iets leren.',
    kenmerken: [['Toneel houdt zich aan eenheid van tijd, plaats en handeling.', []], ['Een tekst moet het publiek vermaken en tegelijk iets leren.', ['lu', 'me']], ['Schrijvers verpakken kritiek op het hof in fabels en komedies.', ['lu', 'me']]] },
  { id: 'lu', naam: 'Verlichting', fr: 'Les Lumières', van: 1715, tot: 1800, kern: 'Het verstand is de gids. Schrijvers verzetten zich tegen onrecht, bijgeloof en onbeperkte macht.',
    kenmerken: [['Het verstand en de wetenschap zijn belangrijker dan traditie en geloof.', ['re']], ['Schrijvers pleiten voor tolerantie, vrijheid en gelijke rechten.', ['mo', 'he', 'ex', 'ro']], ['Een buitenstaander beschrijft Frankrijk, zodat de schrijver kritiek kan geven.', ['he']]] },
  { id: 'ro', naam: 'Romantiek', fr: 'Le romantisme', van: 1800, tot: 1850, kern: 'Gevoel gaat boven verstand. De hoofdpersoon verlangt naar liefde, natuur, verre landen of een betere wereld.',
    kenmerken: [['Gevoel en verbeelding zijn belangrijker dan het verstand.', ['da', 'sy']], ['De natuur weerspiegelt de stemming van de ik-figuur.', ['sy']], ['Personages vluchten in dromen, reizen of het verleden.', ['da', 'sy']]] },
  { id: 'ra', naam: 'Realisme en naturalisme', fr: 'Le réalisme et le naturalisme', van: 1850, tot: 1900, kern: 'Romans laten het gewone leven zien zoals het is. Het naturalisme onderzoekt hoe afkomst en omgeving iemand vormen.',
    kenmerken: [['De schrijver beschrijft het dagelijks leven nauwkeurig en zonder te oordelen.', []], ['Afkomst en omgeving bepalen hoe het met een personage afloopt.', ['he']], ['De roman lijkt op een onderzoek: de schrijver verzamelt eerst feiten.', ['lu', 'pm', 'he']]] },
  { id: 'sy', naam: 'Symbolisme', fr: 'Le symbolisme', van: 1870, tot: 1900, kern: 'Dichters noemen een gevoel niet, maar roepen het op met klanken en beelden.',
    kenmerken: [['Een gedicht roept een stemming op met klank en beelden, zonder die uit te leggen.', ['da', 'ro']], ['Dichters zoeken nieuwe vormen, zoals het vrije vers.', ['da', 'mo']], ['De dichter voelt zich een buitenstaander in de burgerlijke wereld.', ['ro', 'da']]] },
  { id: 'da', naam: 'Dada en surrealisme', fr: 'Dada et le surréalisme', van: 1916, tot: 1940, kern: 'Na de Eerste Wereldoorlog vertrouwen kunstenaars het verstand niet meer. Droom en toeval nemen het over.',
    kenmerken: [['Schrijvers noteren zonder nadenken wat er in hen opkomt: automatisch schrijven.', []], ['Dromen en het onderbewuste zijn de bron van kunst.', ['mo', 'sy', 'ro']], ['Toeval en onzin vervangen de logica.', ['nr', 'ex']]] },
  { id: 'mo', naam: 'Modernisme en négritude', fr: 'Le modernisme et la négritude', van: 1900, tot: 1940, kern: 'Het modernisme volgt iemands gedachten en herinneringen. De négritude is trots op de eigen zwarte cultuur en keert zich tegen het kolonialisme.',
    kenmerken: [['De tekst volgt de gedachten en herinneringen van een personage.', ['pm', 'nr', 'he', 'da']], ['Zwarte schrijvers zijn trots op hun cultuur en keren zich tegen kolonialisme.', ['he']], ['Een geur of smaak brengt een heel verleden terug.', ['pm', 'sy']]] },
  { id: 'ex', naam: 'Existentialisme en absurdisme', fr: 'L’existentialisme et l’absurde', van: 1940, tot: 1970, kern: 'Het leven heeft geen vaste zin. Ieder mens is vrij en moet zelf kiezen.',
    kenmerken: [['De mens is vrij en is zelf verantwoordelijk voor zijn keuzes.', ['lu']], ['Het leven heeft uit zichzelf geen zin; je moet daarmee leren leven.', ['pm', 'da']], ['Schrijvers mengen zich als denker in de politiek van hun tijd.', ['lu', 'ro', 'he', 'mo', 'ra']]] },
  { id: 'nr', naam: 'Nouveau roman en OuLiPo', fr: 'Le nouveau roman et l’OuLiPo', van: 1950, tot: 1980, kern: 'Schrijvers experimenteren met de vorm. Een plot of een held is niet meer nodig.',
    kenmerken: [['Schrijvers leggen zichzelf een regel op, bijvoorbeeld een letter niet gebruiken.', []], ['Een roman kan zonder duidelijke plot of held.', ['pm', 'mo', 'da']], ['Taalspel is belangrijker dan het verhaal.', ['da', 'pm']]] },
  { id: 'pm', naam: 'Postmodernisme', fr: 'Le postmodernisme', van: 1980, tot: 2000, kern: 'Er is niet één waarheid. Schrijvers spelen met feit en fictie en met het vertellen zelf.',
    kenmerken: [['Feit en fictie lopen door elkaar en er is niet één waarheid.', ['he', 'nr']], ['De verteller praat over het schrijven van het verhaal zelf: metafictie.', ['nr', 'he']], ['Een speurtocht naar het verleden blijft vol gaten.', ['he', 'mo']]] },
  { id: 'he', naam: 'Hedendaagse literatuur', fr: 'L’extrême contemporain', van: 2000, tot: 2026, kern: 'Veel boeken gaan over de echte wereld: afkomst, gender, migratie en armoede. Vaak gebruikt de schrijver het eigen leven.',
    kenmerken: [['Autofictie: de schrijver maakt literatuur van het eigen leven.', ['pm', 'mo']], ['Schrijvers geven een stem aan mensen die eerder weinig gehoord werden.', ['ra', 'mo', 'ro']], ['Oude verhalen worden opnieuw verteld vanuit een ander personage.', ['pm', 'nr']]] }
];

// Gebeurtenissen: [jaar, tekst op de tijdlijn, tekst in de vraag, stroming, ook passend bij]
export const GEBEURTENISSEN = [
  [800, '800', 'Karel de Grote wordt keizer', 'me', []],
  [1337, '1337–1453', 'Honderdjarige Oorlog', 'me', []],
  [1539, '1539', 'Frans wordt de taal van het bestuur', 're', []],
  [1598, '1598', 'Edict van Nantes', 're', []],
  [1635, '1635', 'Oprichting van de Académie française', 'cl', []],
  [1682, '1682', 'Lodewijk XIV verhuist zijn hof naar Versailles', 'cl', []],
  [1751, '1751', 'Eerste deel van de Encyclopédie', 'lu', []],
  [1789, '1789', 'Franse Revolutie', 'lu', []],
  [1804, '1804', 'Napoleon wordt keizer', 'ro', []],
  [1830, '1830', 'Julirevolutie', 'ro', []],
  [1871, '1871', 'Commune van Parijs', 'ra', ['sy']],
  [1914, '1914–1918', 'Eerste Wereldoorlog', 'da', ['mo']],
  [1931, '1931', 'Koloniale tentoonstelling in Parijs', 'mo', ['da']],
  [1940, '1940–1944', 'Duitse bezetting van Frankrijk', 'ex', ['da', 'mo']],
  [1954, '1954–1962', 'Algerijnse Oorlog', 'ex', ['nr']],
  [1968, '1968', 'Studenten en arbeiders in opstand: mei ’68', 'nr', ['ex']],
  [1989, '1989', 'Val van de Berlijnse Muur', 'pm', []],
  [2017, '2017', 'Begin van #MeToo', 'he', []]
];

// Schrijvers: [naam, leven, werk, jaar, soort tekst, eigen omschrijving, themas, stroming, ook passend bij]
const W = (naam, leven, werk, jaar, soort, over, thema, s, ook = []) => ({ naam, leven, werk, jaar, soort, over, thema, s, ook });
export const WERKEN = [
  W('onbekend', '', 'La Chanson de Roland', 'rond 1100', 'ridderepos', 'Ridder Roland verdedigt het leger van Karel de Grote en blaast te laat op zijn hoorn.', [], 'me'),
  W('Marie de France', '12e eeuw', 'Lais', '12e eeuw', 'korte verhalen op rijm', 'Verhalen over liefde die niet mag, onder andere over Tristan en Isolde.', [1], 'me'),
  W('onbekend', '', 'Le Roman de Renart', '12e–13e eeuw', 'dierensatire', 'De sluwe vos Renart is iedereen te slim af. Zo lacht het publiek om machtige mensen.', [4], 'me'),
  W('Christine de Pizan', '1364–ca. 1430', 'La Cité des dames', '1405', 'betoog in verhaalvorm', 'Een stad vol bijzondere vrouwen als antwoord op mannen die slecht over vrouwen schrijven.', [2], 'me'),
  W('François Rabelais', 'ca. 1494–1553', 'Gargantua', '1534', 'satirische roman', 'Het leven van een reus. Met grove humor lacht Rabelais om domme leraren en oorlog.', [], 're'),
  W('Louise Labé', 'ca. 1524–1566', 'Sonnets', '1555', 'sonnetten', 'Een vrouw schrijft openlijk over haar eigen verlangen. Dat was toen ongewoon.', [1, 2], 're'),
  W('Joachim du Bellay', 'ca. 1522–1560', 'Les Regrets', '1558', 'sonnetten', 'In Rome heeft de dichter heimwee naar zijn geboortestreek.', [1], 're'),
  W('Michel de Montaigne', '1533–1592', 'Les Essais', '1580', 'essays', 'Montaigne onderzoekt zijn eigen gedachten en vraagt zich af wie hier de barbaren zijn.', [3], 're'),
  W('Molière', '1622–1673', 'Le Malade imaginaire', '1673', 'komedie', 'Een man denkt dat hij ziek is en wil zijn dochter laten trouwen met een arts.', [1], 'cl'),
  W('Jean Racine', '1639–1699', 'Phèdre', '1677', 'tragedie', 'Een koningin wordt verliefd op haar stiefzoon. Dat loopt slecht af.', [1], 'cl'),
  W('Jean de La Fontaine', '1621–1695', 'Fables', '1668', 'fabels', 'Korte verhalen op rijm waarin dieren zich als mensen gedragen, met een les.', [4], 'cl'),
  W('Madame de La Fayette', '1634–1693', 'La Princesse de Clèves', '1678', 'psychologische roman', 'Een getrouwde vrouw wordt verliefd op een ander en strijdt met zichzelf.', [1, 2], 'cl'),
  W('Charles Perrault', '1628–1703', 'Contes', '1697', 'sprookjes', 'Bekende sprookjes zoals Roodkapje en Assepoester, met een moraal aan het eind.', [], 'cl'),
  W('Montesquieu', '1689–1755', 'Lettres persanes', '1721', 'briefroman', 'Twee reizigers uit Perzië verbazen zich in hun brieven over Frankrijk.', [3], 'lu'),
  W('Voltaire', '1694–1778', 'Candide', '1759', 'filosofisch verhaal', 'De goedgelovige Candide reist de wereld rond en ziet overal onrecht.', [3, 4], 'lu'),
  W('Jean-Jacques Rousseau', '1712–1778', 'Émile', '1762', 'boek over opvoeding', 'Een kind leert het best door zelf te ontdekken, dicht bij de natuur.', [], 'lu', ['ro']),
  W('Olympe de Gouges', '1748–1793', 'Déclaration des droits de la femme et de la citoyenne', '1791', 'pamflet', 'De rechten van de mens moeten ook voor vrouwen gelden.', [2], 'lu'),
  W('Alfred de Musset', '1810–1857', 'La Confession d’un enfant du siècle', '1836', 'autobiografische roman', 'Een jonge man vertelt over zijn liefdesverdriet en zijn sombere generatie.', [1], 'ro'),
  W('George Sand', '1804–1876', 'Indiana', '1832', 'roman', 'Een ongelukkig getrouwde vrouw zoekt vrijheid en echte liefde.', [1, 2], 'ro'),
  W('Gérard de Nerval', '1808–1855', 'Voyage en Orient', '1851', 'reisverhaal', 'Een reis door onder andere Egypte en Turkije, half verslag en half droom.', [3], 'ro'),
  W('Victor Hugo', '1802–1885', 'Les Misérables', '1862', 'sociale roman', 'Jean Valjean steelt een brood en blijft daar zijn leven lang voor boeten. Het boek verscheen laat, maar Hugo hoort bij de romantiek.', [4], 'ro', ['ra']),
  W('Gustave Flaubert', '1821–1880', 'Madame Bovary', '1857', 'roman', 'Emma verveelt zich in haar huwelijk en droomt van een leven zoals in romans.', [1, 2], 'ra'),
  W('Émile Zola', '1840–1902', 'Germinal', '1885', 'naturalistische roman', 'Mijnwerkers staken voor een beter loon en een menselijk bestaan.', [4], 'ra'),
  W('Guy de Maupassant', '1850–1893', 'Une vie', '1883', 'roman', 'Jeanne begint vol hoop aan haar huwelijk en raakt haar illusies één voor één kwijt.', [1, 2], 'ra'),
  W('Louise Michel', '1830–1905', 'Mémoires', '1886', 'autobiografie', 'Een lerares vertelt over haar strijd voor arme mensen en voor vrouwen.', [2, 4], 'ra'),
  W('Charles Baudelaire', '1821–1867', 'Les Fleurs du mal', '1857', 'gedichten', 'Gedichten over schoonheid, verveling en de grote stad. Baudelaire staat tussen de romantiek en het symbolisme in.', [1], 'sy', ['ro', 'ra']),
  W('Paul Verlaine', '1844–1896', 'Romances sans paroles', '1874', 'gedichten', 'Zachte, muzikale gedichten die een stemming oproepen.', [1], 'sy'),
  W('Arthur Rimbaud', '1854–1891', 'Une saison en enfer', '1873', 'prozagedichten', 'Een heel jonge dichter breekt met alles wat gewoon is.', [1], 'sy'),
  W('Guillaume Apollinaire', '1880–1918', 'Calligrammes', '1918', 'beeldgedichten', 'De woorden vormen samen een tekening. Apollinaire bedacht ook het woord surrealisme.', [1], 'da', ['mo']),
  W('André Breton', '1896–1966', 'Manifeste du surréalisme', '1924', 'manifest', 'Breton legt uit wat het surrealisme is en hoe je automatisch schrijft.', [], 'da', ['mo']),
  W('Paul Éluard', '1895–1952', 'Capitale de la douleur', '1926', 'gedichten', 'Liefdesgedichten met onverwachte beelden, alsof je droomt.', [1], 'da', ['mo']),
  W('Marcel Proust', '1871–1922', 'À la recherche du temps perdu', '1913–1927', 'romancyclus', 'De smaak van een koekje brengt de jeugd van de verteller terug.', [1], 'mo'),
  W('Aimé Césaire', '1913–2008', 'Cahier d’un retour au pays natal', '1939', 'lang gedicht', 'De dichter keert in gedachten terug naar Martinique en is trots op zijn zwarte identiteit.', [3], 'mo', ['da']),
  W('Jean-Paul Sartre', '1905–1980', 'Huis clos', '1944', 'toneelstuk', 'Drie doden zitten samen in één kamer en maken het elkaar onmogelijk.', [1], 'ex'),
  W('Albert Camus', '1913–1960', 'L’Étranger', '1942', 'roman', 'Meursault schiet in Algerije een man dood en voelt daar weinig bij.', [3], 'ex'),
  W('Simone de Beauvoir', '1908–1986', 'Le Deuxième Sexe', '1949', 'essay', 'Beauvoir onderzoekt hoe de samenleving bepaalt wat een vrouw moet zijn.', [2], 'ex'),
  W('Raymond Queneau', '1903–1976', 'Exercices de style', '1947', 'stijloefeningen', 'Hetzelfde kleine voorval in de bus, 99 keer anders verteld. Queneau richtte later mee de OuLiPo op.', [], 'nr', ['ex']),
  W('Alain Robbe-Grillet', '1922–2008', 'La Jalousie', '1957', 'nouveau roman', 'Een jaloerse man kijkt en telt alles precies, maar zegt nooit wat hij voelt.', [1], 'nr', ['ex']),
  W('Georges Perec', '1936–1982', 'La Disparition', '1969', 'roman met een spelregel', 'Een hele roman zonder de letter e.', [], 'nr', ['ex']),
  W('Patrick Modiano', '1945', 'Dora Bruder', '1997', 'zoektocht naar een echt meisje', 'De verteller zoekt sporen van een Joods meisje dat in de oorlog verdween.', [1], 'pm', ['he']),
  W('Jean Echenoz', '1947', 'Je m’en vais', '1999', 'roman', 'Een kunsthandelaar vertrekt naar de Noordpool. De roman speelt met het avonturen- en detectiveverhaal.', [], 'pm', ['he']),
  W('Delphine de Vigan', '1966', 'No et moi', '2007', 'roman', 'Een slim meisje van dertien helpt een dakloze jonge vrouw.', [4], 'he', ['pm']),
  W('Kamel Daoud', '1970', 'Meursault, contre-enquête', '2013', 'roman', 'De broer van de vermoorde man uit L’Étranger vertelt nu zijn kant.', [3], 'he', ['pm']),
  W('Édouard Louis', '1992', 'En finir avec Eddy Bellegueule', '2014', 'autobiografische roman', 'Een jongen groeit op in een arm dorp waar hij niet zichzelf mag zijn.', [1, 4], 'he'),
  W('Annie Ernaux', '1940', 'Mémoire de fille', '2016', 'autobiografisch boek', 'De schrijfster kijkt terug op het meisje van achttien dat zij was. Ze kreeg in 2022 de Nobelprijs.', [1, 2], 'he'),
  W('David Diop', '1966', 'Frère d’âme', '2018', 'roman', 'Een Senegalese soldaat vecht voor Frankrijk in de Eerste Wereldoorlog en verliest zijn beste vriend.', [3], 'he'),
  W('Nicolas Mathieu', '1978', 'Leurs enfants après eux', '2018', 'roman', 'Jongeren worden volwassen in een streek waar de fabrieken dicht zijn.', [4], 'he'),
  W('Leïla Slimani', '1981', 'Le Pays des autres', '2020', 'roman', 'Een Franse vrouw en een Marokkaanse man beginnen een leven in Marokko, vlak voor de onafhankelijkheid.', [2, 3], 'he')
];

// Uitleg: [titel, tekst, gemarkeerde stromingen]
export const VERHAAL = [
  ['Van voordragen naar lezen', 'In de <b>middeleeuwen</b> kunnen weinig mensen lezen. Verhalen worden voorgedragen. Ze gaan over ridders, liefde en slimme dieren.', ['me'], 'fl-voordragen'],
  ['De mens centraal', 'In de <b>renaissance</b> maakt de boekdrukkunst boeken goedkoper. Schrijvers kijken naar de oude Grieken en Romeinen, en naar zichzelf. Het Frans krijgt aanzien.', ['re'], 'fl-mens'],
  ['Regels en de koning', 'Lodewijk XIV wil orde, ook in de kunst. Het <b>classicisme</b> heeft strenge regels. Kritiek mag alleen verpakt, bijvoorbeeld in een fabel.', ['cl'], 'fl-regels'],
  ['Eerst het verstand, dan het gevoel', 'De <b>verlichting</b> vertrouwt op het verstand en vecht tegen onrecht. De <b>romantiek</b> reageert daarop: nu gaat het gevoel voor.', ['lu', 'ro'], 'fl-gevoel'],
  ['De werkelijkheid of de droom', 'Na 1850 kiest het <b>realisme</b> juist weer voor de echte wereld. Het <b>symbolisme</b> vindt dat te plat en zoekt sfeer en klank. Ze bestaan naast elkaar.', ['ra', 'sy'], 'fl-werkelijkheid'],
  ['Oorlog verandert alles', 'De Eerste Wereldoorlog laat zien wat “verstandige” landen kunnen aanrichten. <b>Dada en surrealisme</b> kiezen droom en toeval. Het <b>modernisme</b> duikt in iemands herinnering. De <b>négritude</b> keert zich tegen het kolonialisme.', ['da', 'mo'], 'fl-oorlog'],
  ['Vrij, maar waarvoor?', 'Na de Duitse bezetting vraagt het <b>existentialisme</b>: wat doe je met je vrijheid? Tegelijk vraagt de <b>nouveau roman</b>: heeft een roman wel een verhaal nodig?', ['ex', 'nr'], 'fl-vrij'],
  ['Veel waarheden, veel stemmen', 'Het <b>postmodernisme</b> gelooft niet in één waarheid. De <b>hedendaagse literatuur</b> gaat vaak over echte levens, met stemmen die eerder weinig gehoord werden.', ['pm', 'he'], 'fl-stemmen']
];
