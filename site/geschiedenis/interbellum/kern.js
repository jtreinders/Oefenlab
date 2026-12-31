/* Interbellum en nazi-Duitsland – feiten, cijfers en opgaven. Geen DOM; getest in bronnen/tests/geschiedenis-interbellum.test.mjs. */
import {uitRijen, v, orde, leg, wijs} from '../labbouw.js';
export {leesGetal} from '../../gedeeld/nakijken.js';
export {komma, kloptStap} from '../../gedeeld/vraagbouw.js';
export const NIVEAUS = [
  {id: 'basis', naam: 'basis'},
  {id: 'kader', naam: 'kader', extra: 'nieuwe staten, de Volkenbond, de inflatie van 1923, gelijkschakeling, rassenwetten en de Kristallnacht'},
  {id: 'gt', naam: 'gl/tl', extra: 'alles van kader, plus de dolkstootlegende, het Dawesplan, de buitenlandse politiek van Hitler, het fascisme en de Sovjet-Unie onder Stalin'}
];
export const vanaf = (niv, min) => NIVEAUS.findIndex(n => n.id === niv) >= NIVEAUS.findIndex(n => n.id === min);

/* ---------- kaart ---------- */
export const STATEN = {
  dr: {naam: 'Duitsland', n14: 'Het Duitse Keizerrijk, met Elzas-Lotharingen en een groot deel van het huidige Polen.', n23: 'Een republiek. Duitsland verloor ongeveer 13% van zijn gebied. Oost-Pruisen ligt nu los.'},
  pl: {naam: 'Polen', n14: 'Polen bestond niet. Het gebied was van Rusland, Duitsland en Oostenrijk-Hongarije.', n23: 'Een nieuwe staat, met een smalle weg naar zee door Duits gebied.'},
  oh: {naam: 'Oostenrijk-Hongarije', n14: 'Een groot rijk met meer dan tien volken.', n23: 'Dit rijk bestaat niet meer. Het viel in 1918 uit elkaar.'},
  at: {naam: 'Oostenrijk', n14: 'Hoorde bij Oostenrijk-Hongarije.', n23: 'Een kleine nieuwe republiek. Zij mocht zich niet aansluiten bij Duitsland.'},
  cs: {naam: 'Tsjecho-Slowakije', n14: 'Hoorde bij Oostenrijk-Hongarije.', n23: 'Een nieuwe staat. In het westen woonden ook ongeveer drie miljoen Duitstaligen.'},
  fr: {naam: 'Frankrijk', n14: 'Zonder Elzas-Lotharingen. Dat was sinds 1871 Duits.', n23: 'Frankrijk heeft Elzas-Lotharingen terug.'},
  ru: {naam: 'Rusland of Sovjet-Unie', n14: 'Het rijk van de tsaar.', n23: 'Sinds 1922 heet het de Sovjet-Unie. De communisten zijn er de baas.'}
};
export const NIEUW = ['pl', 'cs', 'at', 'hu', 'jo', 'lt', 'lv', 'ee', 'fi'];

/* ---------- Duitse cijfers ---------- */
/** Prijs van een brood in Berlijn, in mark (Duitse Bondsdag, dossier Hyperinflation). */
export const BROOD = [['december 1919', 0.8, '80 pfennig'], ['januari 1923', 250, '250 mark'], ['augustus 1923', 69e3, '69.000 mark'], ['september 1923', 1.5e6, '1,5 miljoen mark'], ['oktober 1923', 174e6, '174 miljoen mark'], ['november 1923', 201e9, '201 miljard mark']];
/** Werklozen in Duitsland, miljoenen, gemiddeld over het jaar, afgerond. */
export const WERKLOOS = {1928: 1.4, 1929: 1.9, 1930: 3.1, 1931: 4.5, 1932: 5.6, 1933: 4.8};
/** Rijksdagverkiezingen: [wanneer, plaats op de tijdas, NSDAP %, KPD %], afgerond op hele procenten. */
export const STEMMEN = [['mei 1928', 1928, 3, 11], ['september 1930', 1930, 18, 13], ['juli 1932', 1931.8, 37, 14], ['november 1932', 1932.3, 33, 17], ['maart 1933', 1933.1, 44, 12]];

/** De pijlers van de democratie en wanneer ze vallen (stap = nummer in STAP33). */
export const PIJLERS = [['grondrechten', 2], ['vrije pers', 2], ['parlement', 3], ['andere partijen', 4], ['president', 5]];
export const STAP33 = [
  {d: 'begin 1933', t: 'Duitsland is een democratie, maar het gaat slecht. Er is veel werkloosheid en ruzie.'},
  {d: '30 januari 1933', t: 'Hitler wordt regeringsleider. Hij is benoemd door president Hindenburg. Andere politici denken dat zij hem in de hand kunnen houden.'},
  {d: '28 februari 1933', t: 'De Rijksdag heeft gebrand. Hitler geeft de communisten de schuld. Vrijheid van meningsuiting en andere grondrechten verdwijnen.'},
  {d: '23 maart 1933', t: 'Met de Machtigingswet mag de regering zelf wetten maken. Het parlement is niet meer nodig.'},
  {d: '14 juli 1933', t: 'Alle andere partijen zijn verboden. De NSDAP is de enige partij.'},
  {d: '2 augustus 1934', t: 'President Hindenburg sterft. Hitler neemt ook zijn taak over. Hij heet nu Führer: leider. Duitsland is een dictatuur.'}
];
/** Wat elke pijler doet voor de burgers, in de volgorde van PIJLERS. */
export const PIJLERTEKST = ['Grondrechten beschermen jou tegen de staat. De politie mag je bijvoorbeeld niet zomaar opsluiten.', 'Een vrije pers mag schrijven wat de regering fout doet. Zo komen burgers dat te weten.', 'Het parlement is gekozen door de burgers. Het stemt over wetten en controleert de regering.', 'Met meer partijen valt er iets te kiezen. Een andere partij kan de macht overnemen.', 'De president stond naast de regeringsleider. Hij kon hem ook ontslaan.'];
/** Vrij proberen, 'Welke pijler valt om?': één gebeurtenis per pijler, in de volgorde van PIJLERS. */
export const OMVAL = [
  {d: '28 februari 1933', v: 'Na de brand in de Rijksdag mag de politie mensen opsluiten zonder rechter. Vergaderen mag bijna niet meer.', na: 'De grondrechten zijn weg. Duizenden communisten worden opgepakt.', hint: 'Het gaat om rechten van gewone burgers.'},
  {d: 'voorjaar 1933', v: 'Kranten van tegenstanders worden verboden. De andere kranten moeten schrijven wat de regering wil.', na: 'De vrije pers is weg. Mensen lezen alleen nog propaganda.', hint: 'Het gaat om kranten.'},
  {d: '23 maart 1933', v: 'Door de Machtigingswet maakt de regering voortaan zelf wetten. Er hoeft niet meer over gestemd te worden.', na: 'Het parlement heeft geen macht meer. SA-mannen stonden bij de stemming in de zaal.', hint: 'Wie stemt er in een democratie over wetten?'},
  {d: '14 juli 1933', v: 'Er mag nog maar één partij bestaan: de NSDAP.', na: 'De andere partijen zijn weg. Er valt niets meer te kiezen.', hint: 'Lees de namen onder de pijlers.'},
  {d: '2 augustus 1934', v: 'Hindenburg sterft. Hitler neemt zijn taak over en is nu ook de baas van het leger.', na: 'Er is geen president meer naast Hitler. Hij noemt zich Führer. Duitsland is een dictatuur.', hint: 'Welke taak had Hindenburg?'}
];
/** Uitbreiding van Duitsland, 1935-1939. */
export const UITBREIDING = [
  {d: '1935', t: 'Duitsland maakt openlijk een groot leger. Dat mocht niet volgens het Verdrag van Versailles.', bij: []},
  {d: 'maart 1936', t: 'Duitse soldaten trekken het Rijnland in. Dat gebied moest zonder leger blijven. Niemand houdt ze tegen.', bij: ['rijn']},
  {d: 'maart 1938', t: 'De Anschluss: Oostenrijk wordt een deel van Duitsland.', bij: ['rijn', 'at']},
  {d: 'september 1938', t: 'Conferentie van München. Groot-Brittannië en Frankrijk geven Hitler het Sudetenland. Tsjecho-Slowakije mocht niet meepraten.', bij: ['rijn', 'at', 'sudeten']},
  {d: 'maart 1939', t: 'Hitler breekt zijn belofte en bezet ook de rest van Tsjechië.', bij: ['rijn', 'at', 'cs']},
  {d: 'augustus 1939', t: 'Duitsland en de Sovjet-Unie sluiten een niet-aanvalsverdrag. In het geheim verdelen ze Polen.', bij: ['rijn', 'at', 'cs', 'verdrag']}
];
/** Vergelijking: [kenmerk, Duitsland, Sovjet-Unie, zelfde?] */
export const VERGELIJK = [
  ['leider', 'Hitler. Overal hangt zijn portret.', 'Stalin. Overal hangt zijn portret.', true],
  ['partijen', 'Alleen de NSDAP mag bestaan.', 'Alleen de communistische partij mag bestaan.', true],
  ['media', 'Propaganda en censuur.', 'Propaganda en censuur.', true],
  ['terreur', 'Geheime politie en concentratiekampen.', 'Geheime politie en strafkampen.', true],
  ['ideologie', 'Extreemrechts. Het eigen volk en ras staan boven alles.', 'Extreemlinks. Iedereen moet gelijk zijn, zonder rijke klasse.', false],
  ['bedrijven', 'Blijven van eigenaren, maar werken voor de staat.', 'Zijn van de staat. De staat maakt het plan.', false],
  ['vijand', 'Vooral Joden. Ook Roma en Sinti en politieke tegenstanders.', 'Rijkere boeren, tegenstanders en iedereen die Stalin niet vertrouwt.', false]
];

/* ---------- Nederland ---------- */
/** Zetels en percentages van de NSB. */
export const NSB = [['1935', 8, 'provincies'], ['1937', 4, 'Tweede Kamer'], ['1939', 4, 'provincies']];
/** Prijs van een kaas van 12 gulden voor een Britse klant. Een pond was ongeveer 12 gulden, vanaf 1932 ongeveer 8 en na 1936 ongeveer 9. */
export const GULDEN = {1930: {pond: 12, t: 'Het pond en de gulden zijn allebei gekoppeld aan goud.'}, 1933: {pond: 8, t: 'Het pond is minder waard geworden. De gulden niet. Nederlandse kaas is duur in Engeland.'}, 1937: {pond: 9, t: 'In 1936 laat ook Nederland het goud los. De gulden wordt goedkoper en de export groeit.'}};
export const pondPrijs = jaar => 12 / GULDEN[jaar].pond;

/* ---------- opgaven ---------- */
const kaart = (jaar, x = {}) => ({scene: 'kaart', jaar, ...x}), foto = f => ({scene: 'foto', f}), pijl = (n, x = {}) => ({scene: 'pijlers', n, ...x}), st = (n, x = {}) => ({scene: 'stemmen', n, ...x}), verg = (k, x = {}) => ({scene: 'vergelijk', k, ...x});
const K = {min: 'kader'}, T = {min: 'gt'}, straf = (n, x = {}) => ({scene: 'straf', n, ...x});
const SN = {...Object.fromEntries(Object.entries(STATEN).filter(([c]) => c !== 'ru').map(([c, s]) => [c, s.naam])), su: 'Sovjet-Unie', ru: 'Rusland'}, ZN = Object.fromEntries(PIJLERS.map(([t], i) => ['z' + i, t]));
export const RIJEN = {
  vrede: [
    leg('Stond dit in het Verdrag van Versailles?', ['ja', 'nee'], [['Duitsland krijgt de schuld van de oorlog.', 0], ['Duitsland moet veel geld betalen.', 0], ['Duitsland verliest gebied.', 0], ['Het leger blijft klein: 100.000 man.', 0], ['Duitsland mag zelf over de straf meepraten.', 1], ['Duitsland krijgt er koloniën bij.', 1], ['Duitsland krijgt geld voor nieuwe fabrieken.', 1]], 'De winnaars wilden Duitsland straffen en zwak houden.', straf(0), 'Schuld, betalen, gebied afstaan en een klein leger: dat stond erin. Meepraten mocht Duitsland niet.', {toon: {n: 5}}),
    wijs('Klik het land aan dat Elzas-Lotharingen terugkreeg.', 'fr', SN, 'Het ligt ten westen van Duitsland.', kaart(1923), 'Frankrijk kreeg Elzas-Lotharingen terug. Dat gebied was sinds 1871 Duits.', {toon: {kies: 'fr'}}),
    wijs('Klik de nieuwe staat aan die tussen Duitsland en de Sovjet-Unie ligt.', 'pl', SN, 'De nieuwe staten zijn geel. Deze ligt precies ertussen.', kaart(1923), 'Dat is Polen. In 1914 bestond Polen niet.', {...K, toon: {kies: 'pl'}}),
    v('Welk verdrag kreeg Duitsland na de Eerste Wereldoorlog opgelegd?', 'het Verdrag van Versailles', ['het Verdrag van München', 'het Dawesplan'], 'Het werd getekend in een paleis bij Parijs.', straf(0), 'In 1919 werd het Verdrag van Versailles getekend. Duitsland mocht niet meepraten.'),
    v('Wat zijn herstelbetalingen?', 'geld dat Duitsland moest betalen voor de schade', ['geld dat Duitsland van Frankrijk kreeg', 'geld voor Duitse werklozen'], 'Wie moest de schade herstellen?', straf(1, {alleen: 1}), 'Duitsland kreeg de schuld van de oorlog en moest daarom heel veel geld betalen.'),
    v('Wat gebeurde er met het grondgebied van Duitsland?', 'Duitsland moest stukken land afstaan.', ['Duitsland kreeg er stukken land bij.', 'Er veranderde niets.'], 'Vergelijk de kaart van 1914 met die van 1923.', kaart(1914, {kies: 'dr'}), 'Duitsland verloor ongeveer 13% van zijn gebied, onder andere aan Frankrijk en Polen.', {toon: {jaar: 1923}}),
    v('Wat mocht Duitsland volgens het verdrag nog hebben?', 'een klein leger van 100.000 soldaten', ['een leger zo groot als het wilde', 'een grote luchtmacht'], 'De winnaars waren bang voor een nieuwe oorlog.', straf(3, {alleen: 3}), 'Het Duitse leger mocht niet groter zijn dan 100.000 man. Tanks en vliegtuigen waren verboden.'),
    v('Hoe dachten veel Duitsers over het Verdrag van Versailles?', 'Ze vonden het oneerlijk en vernederend.', ['Ze vonden de straf te licht.', 'Ze waren er trots op.'], 'Duitsland mocht niet meepraten.', straf(4), 'Veel Duitsers waren boos. Hitler gebruikte die boosheid later om stemmen te winnen.'),
    v('Welk land kreeg Elzas-Lotharingen terug van Duitsland?', 'Frankrijk', ['Nederland', 'Rusland'], 'Dit gebied ligt aan de westgrens van Duitsland.', kaart(1923, {kies: 'dr'}), 'Elzas-Lotharingen was sinds 1871 Duits. In 1919 ging het terug naar Frankrijk.'),
    v('Wat betekent het woord interbellum?', 'de tijd tussen de twee wereldoorlogen', ['de tijd voor de Eerste Wereldoorlog', 'de tijd na de Tweede Wereldoorlog'], 'Inter betekent tussen. Bellum betekent oorlog.', kaart(1923), 'Het interbellum duurde van 1918 tot 1939.'),
    v('Welk land bestond in 1914 niet, maar in 1923 wel?', 'Polen', ['Frankrijk', 'Italië'], 'Het gebied hoorde eerst bij drie grote rijken.', kaart(1914), 'Polen werd na de Eerste Wereldoorlog een nieuwe staat.', {...K, toon: {jaar: 1923, kies: 'pl'}}),
    v('Uit welk rijk ontstond Tsjecho-Slowakije?', 'Oostenrijk-Hongarije', ['Frankrijk', 'het Turkse Rijk'], 'Bekijk het midden van de kaart van 1914.', kaart(1914), 'Oostenrijk-Hongarije viel in 1918 uit elkaar. Daaruit ontstonden nieuwe staten.', {...K, toon: {jaar: 1923, kies: 'cs'}}),
    v('Wat was het doel van de Volkenbond?', 'nieuwe oorlogen voorkomen door te overleggen', ['Duitsland samen besturen', 'samen koloniën veroveren'], 'Denk aan de Verenigde Naties van nu.', {scene: 'bond'}, 'De Volkenbond moest ruzies tussen landen oplossen. Hij had geen eigen leger.', K),
    v('Wat betekent het dat het Rijnland gedemilitariseerd was?', 'Er mochten geen Duitse soldaten zijn.', ['Er mochten geen Duitsers wonen.', 'Er mochten alleen Duitse soldaten zijn.'], 'Militair betekent: van het leger.', straf(4, {alleen: 4}), 'In het Rijnland, langs de grens met Frankrijk, mocht geen Duits leger zijn.', K)
  ],
  weimar: [
    leg('Hoort dit bij een democratie of bij een dictatuur?', ['democratie', 'dictatuur'], [['Er zijn meer partijen om uit te kiezen.', 0], ['Kranten mogen kritiek geven.', 0], ['Het parlement controleert de regering.', 0], ['Een rechter is onafhankelijk.', 0], ['Eén leider beslist alles.', 1], ['Tegenstanders worden opgesloten.', 1], ['De regering bepaalt wat kranten schrijven.', 1]], 'In een democratie kunnen burgers kiezen en kritiek geven.', {scene: 'democratie'}, 'In een democratie is de macht verdeeld en mag je kritiek hebben. In een dictatuur heeft één persoon of groep alle macht.'),
    v('Wat was de Republiek van Weimar?', 'Duitsland als democratie, van 1919 tot 1933', ['het Duitsland van de keizer', 'een provincie van Oostenrijk'], 'In een republiek is er geen keizer of koning.', {scene: 'democratie'}, 'In 1918 vluchtte de keizer. Duitsland werd een republiek met een gekozen parlement.'),
    v('Wat is een parlementaire democratie?', 'Burgers kiezen een parlement dat de regering controleert.', ['Eén leider beslist alles.', 'Het leger kiest de regering.'], 'Volg de pijlen in het schema.', {scene: 'democratie'}, 'Burgers kiezen het parlement. De regering kan niet zonder de steun van dat parlement.'),
    v('Wat gebeurde er in oktober 1929 in New York?', 'De beurs stortte in.', ['Hitler kwam aan de macht.', 'De Volkenbond werd opgericht.'], 'Aandelen waren opeens bijna niets meer waard.', foto('beurs'), 'De beurskrach op Wall Street was het begin van een economische crisis in de hele wereld.'),
    v('Waarom werd Duitsland extra hard geraakt door de crisis?', 'Duitsland had veel geld geleend van de Verenigde Staten.', ['Duitsland had de grootste beurs.', 'Duitsland had geen fabrieken.'], 'Amerikaanse banken wilden hun geld terug.', foto('werkloos'), 'Amerikaanse banken vroegen hun leningen terug. Duitse bedrijven gingen failliet.'),
    v('Wat gebeurde er tussen 1929 en 1932 met de werkloosheid in Duitsland?', 'Die werd ongeveer drie keer zo groot.', ['Die bleef gelijk.', 'Die werd de helft kleiner.'], 'Vergelijk de staven van 1929 en 1932.', st(3), 'Er waren 1,9 miljoen werklozen in 1929 en 5,6 miljoen in 1932.'),
    v('Wat zie je als je de werkloosheid en de NSDAP vergelijkt?', 'Ze stegen allebei tussen 1929 en 1932.', ['De ene steeg en de andere daalde.', 'Ze bleven allebei gelijk.'], 'Kijk eerst naar de bovenste en dan naar de onderste staven.', st(2), 'Door de crisis verloren mensen het vertrouwen in de democratie. Meer mensen stemden op Hitler.'),
    v('In welk jaar was de beurskrach?', '1929', ['1919', '1933'], 'Het was tien jaar na het Verdrag van Versailles.', foto('beurs'), 'De beurskrach was in oktober 1929.'),
    orde('Zet de gebeurtenissen in de goede volgorde.', ['Verdrag van Versailles', 'beurskrach in New York', 'Hitler aan de macht'], 'De jaren zijn 1919, 1929 en 1933.', st(1), 'Eerst Versailles in 1919, dan de beurskrach in 1929 en dan Hitler in 1933.'),
    v('Wat is inflatie?', 'Geld wordt steeds minder waard.', ['Geld wordt steeds meer waard.', 'Er is te weinig geld gedrukt.'], 'Wat gebeurt er met de prijs van een brood?', {scene: 'brood', n: 3}, 'Bij inflatie stijgen de prijzen. Voor hetzelfde geld krijg je dus minder.', K),
    v('Een brood kostte in januari 1923 nog 250 mark en in november 201 miljard mark. Wie werd het hardst getroffen?', 'mensen met spaargeld', ['mensen met schulden', 'mensen met een boerderij'], 'Wat kon je nog kopen met 1000 gespaarde marken?', {scene: 'brood', n: 5}, 'Spaargeld was opeens niets meer waard. Wie een schuld had, kon die juist makkelijk terugbetalen.', K),
    v('Wat beweerde de dolkstootlegende?', 'Het leger was verraden door politici in eigen land.', ['Het leger was te klein.', 'De keizer wilde zelf vrede.'], 'Een dolkstoot krijg je van achteren.', {scene: 'legende', geheim: true}, 'De legende klopt niet. De legerleiding vroeg in 1918 zelf om een wapenstilstand.', {...T, toon: {geheim: false}}),
    v('Waarom bezetten Frankrijk en België in 1923 het Ruhrgebied?', 'Duitsland betaalde de herstelbetalingen niet op tijd.', ['Duitsland had België aangevallen.', 'Hitler was aan de macht gekomen.'], 'In het Ruhrgebied zijn veel mijnen en fabrieken.', foto('geld'), 'Frankrijk en België wilden steenkool halen. De arbeiders staakten en de regering drukte geld om hen te betalen.', T),
    v('Wat deed het Dawesplan van 1924?', 'Duitsland mocht langzamer betalen en kreeg Amerikaanse leningen.', ['Duitsland kreeg zijn gebied terug.', 'Duitsland mocht een groot leger maken.'], 'Daarna ging het een paar jaar beter.', foto('geld'), 'Door het Dawesplan groeide de economie weer. Maar Duitsland werd wel afhankelijk van Amerikaans geld.', T),
    orde('Zet deze gebeurtenissen in de goede volgorde.', ['mislukte staatsgreep van Hitler', 'Dawesplan', 'Duitsland in de Volkenbond', 'beurskrach'], 'De jaren zijn 1923, 1924, 1926 en 1929.', {scene: 'brood', n: 5}, '1923 staatsgreep, 1924 Dawesplan, 1926 Volkenbond, 1929 beurskrach.', T)
  ],
  macht: [
    wijs('De regering mag voortaan zelf wetten maken. Klik de pijler aan die hierdoor omvalt.', 'z2', ZN, 'Wie stemt normaal over wetten?', pijl(2, {om: 2, kop: '23 maart 1933'}), 'Door de Machtigingswet had het parlement geen macht meer.', {toon: {om: 3}}),
    wijs('De politie mag mensen opsluiten zonder rechter. Klik de pijler aan die hierdoor omvalt.', 'z0', ZN, 'Het gaat om rechten van gewone burgers.', pijl(1, {om: 0, kop: '28 februari 1933'}), 'Na de Rijksdagbrand verdwenen de grondrechten.', {toon: {om: 1}}),
    wijs('Alleen de NSDAP mag nog bestaan. Klik de pijler aan die hierdoor omvalt.', 'z3', ZN, 'Wat waren de andere mogelijkheden bij verkiezingen?', pijl(3, {om: 3, kop: '14 juli 1933'}), 'In juli 1933 werden alle andere partijen verboden.', {toon: {om: 4}}),
    v('Wanneer kwam Hitler aan de macht?', 'in 1933', ['in 1919', 'in 1929'], 'Het was vier jaar na de beurskrach.', pijl(1), 'Op 30 januari 1933 werd Hitler regeringsleider.'),
    v('Hoe werd Hitler in januari 1933 regeringsleider?', 'De president benoemde hem.', ['Hij won een oorlog.', 'Alle Duitsers stemden op hem.'], 'Bij de verkiezingen had hij geen meerderheid.', st(3), 'President Hindenburg benoemde hem. De NSDAP was de grootste partij, met ongeveer 33% van de stemmen.'),
    v('Had de NSDAP ooit meer dan de helft van de stemmen bij vrije verkiezingen?', 'nee, hoogstens ongeveer 37%', ['ja, ongeveer 60%', 'ja, ongeveer 90%'], 'Bekijk de staaf van juli 1932.', st(2), 'In juli 1932 kreeg de NSDAP 37%. In maart 1933 was het 44%, maar toen waren er al geweld en verboden.'),
    v('Wat is een dictatuur?', 'Eén persoon of groep heeft alle macht.', ['Het volk kiest elke vier jaar.', 'De koning heeft een gekozen parlement.'], 'Kijk wat er met de pijlers gebeurt.', pijl(0), 'In een dictatuur kan niemand de leider controleren of wegsturen.', {toon: {n: 5}}),
    v('Wat gebruikte Hitler als reden om grondrechten af te schaffen?', 'de brand in de Rijksdag', ['de beurskrach', 'het Verdrag van Versailles'], 'Hij gaf de communisten de schuld.', foto('rijksdag'), 'Een dag na de brand verdwenen onder andere de vrijheid van meningsuiting en van vergaderen.'),
    v('Wat mocht de regering door de Machtigingswet?', 'zelf wetten maken, zonder het parlement', ['alleen nog wetten voorstellen', 'de president kiezen'], 'Welke pijler valt bij 23 maart 1933?', pijl(2), 'Met deze wet zette het parlement zichzelf buitenspel. Alleen de sociaaldemocraten stemden tegen.', {toon: {n: 3}}),
    orde('Hoe werd Duitsland een dictatuur?', ['Hitler wordt regeringsleider', 'brand in de Rijksdag', 'Machtigingswet', 'alle andere partijen verboden'], 'Het gebeurde allemaal in 1933, binnen een half jaar.', pijl(0), 'Januari, februari, maart en juli 1933. In een half jaar was de democratie weg.', {toon: {n: 4}}),
    v('Wat betekent gelijkschakeling?', 'Alle organisaties moeten doen wat de nazi’s willen.', ['Alle mensen krijgen gelijke rechten.', 'Alle partijen krijgen evenveel zetels.'], 'Denk aan vakbonden, scholen, kranten en sportclubs.', pijl(4), 'De nazi’s namen vakbonden, kranten, scholen en verenigingen over of verboden ze.', K),
    v('Waarom noemen we nazi-Duitsland een totalitaire staat?', 'De staat wilde het hele leven van mensen bepalen.', ['Alle landen hoorden erbij.', 'Iedereen mocht meebeslissen.'], 'Totaal betekent: alles.', foto('radio'), 'In een totalitaire staat bemoeit de overheid zich met school, werk, vrije tijd en gedachten.', K),
    v('Hoeveel procent stemde in november 1932 op de NSDAP, vergeleken met juli?', 'minder: van 37% naar 33%', ['meer: van 33% naar 37%', 'evenveel'], 'Vergelijk de staven.', st(3), 'De partij verloor stemmen. Toch werd Hitler twee maanden later benoemd. Dat was dus een keuze van politici.', T)
  ],
  nazi: [
    leg('Propaganda of terreur? Propaganda stuurt wat je denkt. Terreur maakt je bang.', ['propaganda', 'terreur'], [['toespraken van Hitler op de radio', 0], ['affiches en films', 0], ['grote optochten met vlaggen', 0], ['de geheime politie pakt tegenstanders op', 1], ['gevangenen in een concentratiekamp', 1], ['de SA slaat mensen op straat', 1]], 'Vraag je af: moet je hierdoor iets geloven, of moet je bang worden?', foto('radio'), 'Met propaganda stuurden de nazi’s de mening van mensen. Met terreur maakten ze tegenstanders bang.'),
    wijs('Klik het land aan dat Duitsland in maart 1938 inlijfde. Dat heet de Anschluss.', 'at', SN, 'Ze spreken er ook Duits. Wenen is de hoofdstad.', kaart(1923), 'Met de Anschluss werd Oostenrijk een deel van Duitsland.', {...T, toon: {kies: 'at'}}),
    v('Wat is antisemitisme?', 'haat tegen Joden', ['haat tegen communisten', 'liefde voor het eigen land'], 'De nazi’s gebruikten een haat die al eeuwen bestond.', foto('boycot'), 'Antisemitisme is haat tegen Joden. Die bestond al lang. De nazi’s maakten er beleid van.'),
    v('Wat wilden de nazi’s met deze actie op 1 april 1933 bereiken?', 'dat niemand meer kocht bij Joodse winkeliers', ['dat winkels goedkoper werden', 'dat iedereen meer ging kopen'], 'Er staat iemand bij de winkel om klanten weg te houden.', foto('boycot'), 'Het was een boycot. Vanaf 1933 werden Joden stap voor stap buitengesloten.'),
    v('Wat beweerde de rassenleer van de nazi’s?', 'dat het ene volk meer waard is dan het andere', ['dat alle mensen gelijk zijn', 'dat iedereen moet leren lezen'], 'Wetenschappers hebben laten zien dat dit niet klopt.', foto('boycot'), 'De rassenleer is onzin. Menselijke rassen met een hogere of lagere waarde bestaan niet.'),
    v('Wie werden er in 1933 als eersten in concentratiekampen opgesloten?', 'vooral politieke tegenstanders', ['vooral Duitse soldaten', 'vooral rijke fabrikanten'], 'Op de foto staan onder anderen politici.', foto('kamp'), 'In 1933 waren het vooral communisten en sociaaldemocraten. Later kwamen er steeds meer groepen bij.'),
    v('Wat was het doel van de terreur?', 'mensen bang maken, zodat niemand protesteerde', ['mensen werk geven', 'de grenzen bewaken'], 'Terreur betekent: angst zaaien met geweld.', foto('kamp'), 'Door geweld, arrestaties en kampen durfden veel mensen niets meer te zeggen.'),
    v('Waarom was de radio belangrijk voor de nazi’s?', 'Zo hoorde iedereen dezelfde propaganda.', ['Zo konden burgers hun mening geven.', 'Zo hoorden mensen buitenlands nieuws.'], 'Wie bepaalde wat er werd uitgezonden?', foto('radio'), 'De nazi’s bepaalden wat er op de radio kwam. Een goedkope radio bracht hun boodschap in elk huis.'),
    v('Boeken van Joodse en kritische schrijvers werden verbrand en verboden. Hoe heet het als een staat zulke ideeën tegenhoudt?', 'censuur', ['verkiezingen', 'inflatie'], 'De staat bepaalt wat jij mag lezen.', foto('boeken'), 'Bij censuur beslist de staat wat mensen mogen lezen, horen en zien.'),
    v('Hitler werd in posters en films getoond als een held zonder fouten. Hoe heet dat?', 'persoonsverheerlijking', ['neutraliteit', 'democratie'], 'Eén persoon wordt verheerlijkt.', foto('radio'), 'Bij persoonsverheerlijking wordt een leider neergezet als een soort held.'),
    v('Waarom was herbewapening verboden voor Duitsland?', 'Het Verdrag van Versailles stond maar een klein leger toe.', ['Duitsland had geen fabrieken.', 'De Volkenbond had alle wapens.'], 'Denk aan de straffen van 1919.', straf(3, {alleen: 3}), 'Vanaf 1935 bouwde Hitler openlijk een groot leger. Zo brak hij het verdrag.'),
    v('Wat bepaalden de rassenwetten van 1935?', 'Joden waren geen staatsburgers meer en mochten niet met niet-Joden trouwen.', ['Alle Duitsers kregen dezelfde rechten.', 'Joden kregen een eigen parlement.'], 'Er werd in de wet onderscheid gemaakt.', foto('boycot'), 'De Neurenberger wetten namen Joden hun rechten af. De discriminatie stond nu in de wet.', K),
    v('Wat gebeurde er in de Kristallnacht, in november 1938?', 'Nazi’s vernielden synagogen en winkels en pakten Joodse mannen op.', ['Er was een brand in de Rijksdag.', 'Er was een feest voor Hitler.'], 'Kijk naar de ruiten.', foto('winkel'), 'Nazi’s staken synagogen in brand, vernielden winkels en vermoordden mensen. Ongeveer 30.000 Joodse mannen gingen naar een kamp.', K),
    v('Een schoolboek uit 1936 leert kinderen dat zij hun leider altijd moeten gehoorzamen. Hoe heet dat?', 'indoctrinatie', ['censuur', 'inflatie'], 'Kinderen horen steeds dezelfde ideeën, tot ze die normaal vinden.', foto('boeken'), 'Indoctrinatie is mensen zo vaak dezelfde ideeën leren dat ze niet meer zelf nadenken.', K),
    v('Welke organisatie was de geheime politie?', 'de Gestapo', ['de Hitlerjugend', 'de NSDAP'], 'De naam is een afkorting van Geheime Staatspolizei.', foto('kamp'), 'De Gestapo spoorde tegenstanders op. De SS bewaakte de kampen. De Hitlerjugend was voor jongens.', T),
    v('Wat was de appeasementpolitiek?', 'toegeven aan Hitler om oorlog te voorkomen', ['Duitsland meteen aanvallen', 'alle handel met Duitsland stoppen'], 'Denk aan München, 1938.', {scene: 'expansie', n: 3}, 'Groot-Brittannië en Frankrijk gaven Hitler het Sudetenland. Een half jaar later bezette hij toch ook de rest van Tsjechië.', T),
    orde('Hoe breidde Duitsland uit?', ['soldaten in het Rijnland', 'Anschluss van Oostenrijk', 'conferentie van München', 'niet-aanvalsverdrag met de Sovjet-Unie'], 'De jaren zijn 1936, maart 1938, september 1938 en 1939.', {scene: 'expansie', n: 0}, '1936 Rijnland, maart 1938 Oostenrijk, september 1938 München, augustus 1939 het verdrag met Stalin.', {...T, toon: {n: 5}}),
    v('Wat betekent Lebensraum in de plannen van Hitler?', 'nieuw land voor Duitsers in Oost-Europa', ['grotere huizen in Berlijn', 'meer parken in de stad'], 'Letterlijk betekent het leefruimte.', {scene: 'expansie', n: 5}, 'Hitler wilde land veroveren in het oosten. De mensen die daar woonden, moesten weg.', T),
    v('Een nazileider vertelt hoe je mensen overtuigt. Waarom is dit geen eerlijke voorlichting?', 'Hij wil mensen sturen door weinig en steeds hetzelfde te zeggen.', ['Hij laat alle kanten zien.', 'Hij vraagt mensen zelf na te denken.'], 'Let op de woorden “weinig punten” en “herhalen”.', foto('radio'), 'Propaganda houdt het simpel en herhaalt het steeds. Tegenargumenten horen er niet bij.', {...T, bron: {tekst: '“Goede propaganda moet zich beperken tot weinig punten en die als leuzen blijven herhalen, tot ook de laatste het begrijpt.”', van: 'Adolf Hitler, Mein Kampf, 1925 (vertaald en ingekort). Hij schrijft hier zelf op hoe hij mensen wil beïnvloeden.'}})
  ],
  su: [
    leg('Hoort dit bij nazi-Duitsland, bij de Sovjet-Unie of bij allebei?', ['nazi-Duitsland', 'Sovjet-Unie', 'allebei'], [['rassenleer', 0], ['bedrijven blijven van eigenaren', 0], ['planeconomie', 1], ['boerderijen worden samengevoegd', 1], ['maar één partij', 2], ['geheime politie', 2], ['propaganda en censuur', 2]], 'Wat hoort bij elke dictatuur, en wat bij één ideologie?', verg(1), 'Eén partij, geheime politie en propaganda had je in allebei. De ideologie verschilde.'),
    v('Wat wilden de communisten in de Sovjet-Unie?', 'dat fabrieken en grond van iedereen samen waren', ['dat elke fabriek een rijke eigenaar had', 'dat de tsaar terugkwam'], 'Communistisch lijkt op het woord gemeenschappelijk.', verg(5), 'In het communisme zijn fabrieken en grond van de gemeenschap. In de praktijk besliste de staat alles.'),
    v('Wie leidde de communisten in de revolutie van 1917?', 'Lenin', ['Stalin', 'Mussolini'], 'Hij stierf in 1924. Daarna kwam Stalin.', verg(0), 'Lenin leidde de communisten. Na zijn dood in 1924 greep Stalin stap voor stap de macht.'),
    v('Wat is een planeconomie?', 'De staat bepaalt wat en hoeveel er wordt gemaakt.', ['Winkels bepalen zelf de prijs.', 'Bedrijven maken wat klanten vragen.'], 'Er was een plan voor vijf jaar.', foto('plan'), 'In een vijfjarenplan stond hoeveel staal, kolen en graan er moest komen.'),
    v('Dit affiche uit 1931 zegt: 2 + 2 + het enthousiasme van de arbeiders = 5. Wat betekent dat?', 'Haal het vijfjarenplan in vier jaar.', ['Leer beter rekenen op school.', 'Werk vijf dagen en rust twee dagen.'], 'Het gaat over het vijfjarenplan.', foto('plan'), 'Met extra hard werken moest het plan een jaar eerder klaar zijn. Het affiche is propaganda.'),
    v('Wat was collectivisatie?', 'Boeren moesten hun land en vee afstaan aan grote gezamenlijke boerderijen.', ['Boeren kregen allemaal een eigen boerderij.', 'Boeren gingen in Duitsland werken.'], 'Collectief betekent: gezamenlijk.', verg(5), 'Boeren verloren hun land en graan. In 1932 en 1933 stierven miljoenen mensen van de honger, vooral in Oekraïne.'),
    v('Wat waren de zuiveringen onder Stalin?', 'Echte en vermeende tegenstanders werden opgepakt of gedood.', ['Steden kregen schoon water.', 'Boeren kregen nieuwe tractoren.'], 'De partij en het leger moesten van iedereen af die Stalin niet vertrouwde.', foto('kanaal'), 'In 1937 en 1938 werden honderdduizenden mensen gedood. Miljoenen mensen kwamen in strafkampen terecht.'),
    v('Wat was een showproces?', 'een rechtszaak waarbij de uitkomst al vaststond', ['een toneelstuk over de revolutie', 'een eerlijke rechtszaak met publiek'], 'Een show is voor het publiek.', foto('kanaal'), 'Beroemde communisten moesten misdaden bekennen die ze niet hadden gedaan. Vaak waren ze gemarteld.'),
    v('Wie groeven dit kanaal?', 'gevangenen uit strafkampen', ['vrijwilligers uit Europa', 'soldaten in hun vrije tijd'], 'Kijk naar het gereedschap. Er zijn geen machines.', foto('kanaal'), 'Meer dan 100.000 gevangenen werkten aan het Witte Zeekanaal. Duizenden stierven door kou, honger en uitputting.'),
    v('Wat was hetzelfde in nazi-Duitsland en in de Sovjet-Unie van Stalin?', 'Er was één partij en een geheime politie.', ['De fabrieken waren van de staat.', 'De rassenleer stond centraal.'], 'Allebei waren het totalitaire staten.', verg(3), 'Allebei hadden ze één partij, één leider, propaganda en terreur.'),
    v('Wat was een belangrijk verschil tussen nazi-Duitsland en de Sovjet-Unie?', 'In de Sovjet-Unie waren de bedrijven van de staat.', ['Alleen in Duitsland was er censuur.', 'Alleen in de Sovjet-Unie waren er kampen.'], 'Vergelijk de economie.', verg(5), 'In Duitsland bleven bedrijven van eigenaren. In de Sovjet-Unie was bijna alles van de staat.'),
    v('Hoe noem je de Sovjet-Unie en nazi-Duitsland, politiek gezien?', 'extreemlinks en extreemrechts', ['allebei democratisch', 'extreemrechts en extreemlinks'], 'De Sovjet-Unie staat in de vraag als eerste.', verg(4), 'De Sovjet-Unie was extreemlinks, nazi-Duitsland extreemrechts. Allebei waren ze totalitair.')
  ],
  nederland: [
    leg('Is dit een gevolg van de crisis of een maatregel van de regering?', ['gevolg', 'maatregel'], [['veel mensen zonder werk', 0], ['bedrijven gaan failliet', 0], ['minder export', 0], ['lagere lonen voor ambtenaren', 1], ['werkverschaffing', 1], ['elke dag stempelen voor steun', 1]], 'Een maatregel is iets wat de regering besluit.', foto('stempel'), 'Werkloosheid en minder export waren gevolgen. Bezuinigen, stempelen en werkverschaffing waren maatregelen.'),
    v('Wat moest een werkloze doen om steun te krijgen?', 'elke dag een stempel halen', ['elke dag een brief schrijven', 'elke week verhuizen'], 'Kijk naar de rij mensen.', foto('stempel'), 'Wie steun kreeg, moest één of twee keer per dag stempelen. Zo kon hij niet stiekem ergens werken.'),
    v('Wat was werkverschaffing?', 'Werklozen deden zwaar werk voor een laag loon, zoals graven.', ['Werklozen kregen een baan in Engeland.', 'Werklozen mochten gratis studeren.'], 'Kijk wat de mannen op de foto doen.', foto('werk'), 'Bij de werkverschaffing groeven werklozen kanalen en legden ze parken aan. Wie weigerde, kreeg geen steun.'),
    v('Wat was de aanpassingspolitiek van Colijn?', 'De regering bezuinigde en verlaagde lonen en steun.', ['De regering gaf iedereen extra geld.', 'De regering sloot alle fabrieken.'], 'Nederland moest zich aanpassen aan de lagere prijzen.', foto('colijn'), 'Colijn wilde niet meer uitgeven dan er binnenkwam. Hij hield ook de gulden duur.'),
    v('Wie was Anton Mussert?', 'de leider van de NSB', ['de minister-president', 'de leider van de Volkenbond'], 'Zijn partij leek op de partij van Hitler.', {scene: 'nsb'}, 'Mussert richtte in 1931 de NSB op, de Nationaal-Socialistische Beweging.'),
    v('Waarom kreeg de NSB in 1935 stemmen?', 'Mensen waren boos over de crisis.', ['Nederland was bezet door Duitsland.', 'Er waren geen andere partijen.'], 'Het was een tijd van grote werkloosheid.', {scene: 'nsb'}, 'Sommige mensen verloren het vertrouwen in de democratie. Ze wilden één sterke leider.'),
    v('Wat gebeurde er na 1935 met de NSB?', 'De partij werd kleiner.', ['De partij kreeg de meerderheid.', 'De partij werd verboden.'], 'Vergelijk de staven.', {scene: 'nsb'}, 'De NSB ging van 8% in 1935 naar 4% in 1937. De meeste Nederlanders bleven kiezen voor de democratie.'),
    v('Wat kregen Nederlandse vrouwen in 1919?', 'het recht om te stemmen', ['het recht om te werken', 'het recht om te trouwen'], 'Mannen hadden dit recht al sinds 1917.', {scene: 'democratie', nl: true}, 'Sinds 1919 hebben vrouwen in Nederland actief kiesrecht. In 1922 stemden ze voor het eerst voor de Tweede Kamer.'),
    v('Wat wilde de Nederlandse regering als er weer oorlog kwam?', 'neutraal blijven, net als in 1914', ['meevechten met Duitsland', 'meevechten met Frankrijk'], 'Dat was in de vorige oorlog gelukt.', kaart(1923, {kies: 'nl'}), 'Nederland wilde weer neutraal zijn. In mei 1940 lukte dat niet meer.'),
    v('Een kaas kost 12 gulden. In 1930 is dat 1 pond, in 1933 1,5 pond. Wat doet een Britse klant?', 'Hij koopt liever kaas uit een ander land.', ['Hij koopt twee keer zoveel kaas.', 'Hij betaalt in guldens minder.'], 'Voor hem is de kaas duurder geworden.', {scene: 'gulden', jaar: 1933}, 'Door de dure gulden verkocht Nederland minder aan het buitenland. Dat kostte banen.', K),
    v('Waarom ging het na 1936 iets beter met de export?', 'De gulden werd minder waard, dus Nederlandse producten werden goedkoper.', ['De gulden werd duurder.', 'Nederland stopte met handel.'], 'Nederland liet de gouden standaard los.', {scene: 'gulden', jaar: 1937}, 'In 1936 liet Nederland als een van de laatste landen het goud los. Daarna groeide de export.', T)
  ]
};

export const LEVELS = [
  {id: 'vrede', titel: 'De Vrede van Versailles', ex: 'welke straf krijgt Duitsland?', desc: 'Leg uit wat er in 1919 werd afgesproken.'},
  {id: 'weimar', titel: 'Van democratie naar crisis', ex: '1919, 1929 of 1933?', desc: 'Leg uit waarom mensen het vertrouwen verloren.'},
  {id: 'macht', titel: 'Hitler aan de macht', ex: 'welke pijler valt om?', desc: 'Leg uit hoe een democratie in een half jaar verdween.'},
  {id: 'nazi', titel: 'Leven onder de nazi’s', ex: 'propaganda, terreur, vervolging', desc: 'Herken hoe een dictatuur werkt.'},
  {id: 'su', titel: 'De Sovjet-Unie onder Stalin', ex: 'planeconomie en zuiveringen', desc: 'Vergelijk twee totalitaire staten.', min: 'gt'},
  {id: 'nederland', titel: 'Nederland in de crisis', ex: 'stempelen en werkverschaffing', desc: 'Leg uit wat Nederlanders van de crisis merkten.'}
];
export const levelsVoor = niv => LEVELS.filter(l => !l.min || vanaf(niv, l.min));
const TAG = {vrede: 'Versailles', weimar: 'Weimar en de crisis', macht: 'machtsovername', nazi: 'nazi-Duitsland', su: 'Sovjet-Unie', nederland: 'Nederland'};
export const magOp = niv => q => (!q.min || vanaf(niv, q.min)) && (!q.tot || q.tot === niv);
export const maakVraag = (level, niv, r = Math.random) => uitRijen(TAG[level], RIJEN[level], r, magOp(niv));
