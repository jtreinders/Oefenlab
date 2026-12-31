/* Ontdekkers, Opstand en Republiek – stap voor stap, in vijf delen. In bronnen, kaarten en de kerk kan de leerling dingen aanklikken. */
import {KERKWEG} from './kern.js';
export const DEEL = [{id: 'reis', naam: 'De wereld over'}, {id: 'kerk', naam: 'De kerk valt uiteen'}, {id: 'opstand', naam: 'In opstand'}, {id: 'republiek', naam: 'De Republiek'}, {id: 'bron', naam: 'Kijken als een historicus'}];
const H = {min: 'hv'}, foto = f => ({scene: 'foto', f, klik: true, vrij: true}), kaart = jaar => ({scene: 'kaart', jaar, klik: true}), PUNT = 'Klik een geel punt aan.', STAD = 'Klik een stad aan.';
const alles = {aardappel: 'am', mais: 'am', tomaat: 'am', cacao: 'am', paard: 'oud', tarwe: 'oud', suikerriet: 'oud', pokken: 'oud'};
export const WALK = [
  {id: 'peper', deel: 'reis', t: 'Op zoek naar peper', p: 'Rond 1500 was peper uit Azië duur. Hij ging door de handen van veel handelaren. Elke handelaar wilde winst maken. Portugezen zochten daarom een eigen <b>zeeweg</b>. In 1498 kwam <b>Vasco da Gama</b> aan in India. Hij voer om Afrika heen. Een stuurman uit het gebied hielp hem.',
    b: {scene: 'reis', id: 'gama', d: 100, klik: true}, zie: 'Klik een plaats op de route aan.'},
  {id: 'columbus', deel: 'reis', t: 'Columbus vergist zich', p: 'Columbus wilde ook naar Azië, maar dan naar het westen. Geleerden wisten al dat de aarde <b>rond</b> is. Columbus maakte een andere fout. Hij dacht dat de aarde veel <b>kleiner</b> was. In 1492 vond hij land. Hij dacht dat het Azië was. Het was <b>Amerika</b>.',
    b: {scene: 'ver', dagen: 37, kaart: 'echt', amerika: true}, zie: 'Zonder Amerika had Columbus het nooit gehaald.'},
  {id: 'bewoners', deel: 'reis', t: 'Er woonden al mensen', p: 'Vaak hoor je: Columbus ontdekte Amerika. Maar daar woonden al <b>miljoenen mensen</b>. Zij hadden dorpen, steden en grote rijken, zoals dat van de Azteken. Zij schreven het verhaal van 1492 bijna niet op. Wij kennen vooral de verhalen en prenten van <b>Europeanen</b>.',
    b: foto('columbus'), zie: PUNT},
  {id: 'uitruil', deel: 'reis', t: 'De wereld wordt één', p: 'Na 1492 gingen planten, dieren en ziekten de oceaan over. Europa kreeg de aardappel en de tomaat. Amerika kreeg het paard, maar ook de <b>pokken</b>. Daar stierven miljoenen mensen aan. Spanje veroverde grote gebieden. Eigenaren van plantages lieten mensen uit Afrika halen om als <b>slaaf</b> te werken.',
    b: {scene: 'ruil', leg: alles}, zie: 'Kijk wat welke kant op gaat.'},
  {id: 'renaissance', deel: 'reis', ...H, t: 'Terug naar de bron', p: 'In dezelfde tijd keken geleerden en kunstenaars anders naar de wereld. Ze bewonderden de Grieken en de Romeinen. Dat heet de <b>renaissance</b>: wedergeboorte. <b>Humanisten</b>, zoals Erasmus, lazen oude teksten in de eerste taal. Ze namen niet alles zomaar aan. Zo ontstond ook kritiek op de kerk.',
    b: {scene: 'druk', hoe: 'pers', dagen: 9}, zie: 'Drukkers verspreidden de boeken van Erasmus door heel Europa.'},

  {id: 'luther', deel: 'kerk', t: 'Een monnik heeft kritiek', p: 'Bijna iedereen in West-Europa was katholiek. De kerk was rijk en verkocht <b>aflaten</b>: briefjes voor minder straf na je dood. In 1517 schreef de Duitse monnik <b>Maarten Luther</b> daar 95 stellingen tegen. Alleen geloven in God helpt, vond hij. De Bijbel is belangrijker dan de paus.',
    b: {scene: 'kerk', weg: [], klik: true}, zie: 'Klik iets aan in deze katholieke kerk.'},
  {id: 'pers', deel: 'kerk', t: 'De drukpers helpt mee', p: 'Kritiek op de kerk was er al eerder. Toch werd juist Luther beroemd. Dat kwam ook door de <b>drukpers</b>. Overschrijven met de hand duurde dagen. Een drukker maakte in korte tijd honderden boekjes. Die waren goedkoop en in gewone taal. De paus kon ze niet meer tegenhouden.',
    b: {scene: 'druk', hoe: 'pers', dagen: 12}, zie: 'In het voorbeeld duurt letters zetten drie dagen. Daarna gaat het snel.'},
  {id: 'kerken', deel: 'kerk', t: 'Katholiek en protestant', p: 'Luther wilde de kerk <b>hervormen</b>: verbeteren. Dat lukte niet. Er kwamen nieuwe, <b>protestantse</b> kerken. We noemen dit de <b>Reformatie</b>. In de Nederlanden kreeg vooral <b>Calvijn</b> veel volgelingen. Calvinisten wilden een sobere kerk. Zonder heiligenbeelden en met de Bijbel in het midden.',
    b: {scene: 'kerk', weg: KERKWEG, klik: true}, zie: 'Dit is dezelfde kerk, nu protestants. Klik aan wat bleef.'},
  {id: 'beelden', deel: 'kerk', t: 'De Beeldenstorm', p: 'Protestanten werden vervolgd. Zij luisterden buiten de stad naar een preek: de <b>hagenpreek</b>. In 1566 was brood duur en waren veel mensen boos. In augustus trokken groepen de kerken in. Ze sloegen beelden en altaren kapot. Dat heet de <b>Beeldenstorm</b>.',
    b: foto('hogenberg'), zie: PUNT},

  {id: 'boos', deel: 'opstand', t: 'Waarom waren mensen boos?', p: 'De Nederlanden waren van koning <b>Filips II</b> van Spanje. Hij wilde drie dingen. Eén bestuur, dus minder macht voor edelen en steden. Eén geloof, dus straf voor protestanten. En meer <b>belasting</b>. Zo kreeg hij bijna iedereen tegen zich, ook veel katholieken.',
    b: kaart(1566), zie: 'Alle steden horen nog bij de koning.'},
  {id: 'alva', deel: 'opstand', t: 'Alva grijpt in', p: 'Na de Beeldenstorm stuurde de koning de hertog van <b>Alva</b> met een leger. Alva maakte een rechtbank. Die liet ruim duizend mensen doden. Het volk noemde haar de <b>Bloedraad</b>. Edelman <b>Willem van Oranje</b> vluchtte. In 1568 viel hij binnen met een eigen leger. De Opstand begon.',
    b: {scene: 'foto', f: 'willem'}, zie: 'Willem van Oranje. Hij wilde dat verschillende gelovigen samen konden leven.'},
  {id: 'geuzen', deel: 'opstand', t: 'De Geuzen in Den Briel', p: 'Willem had weinig geluk, tot 1 april <b>1572</b>. Toen veroverden de <b>Watergeuzen</b> het stadje Den Briel. Dat waren opstandelingen met schepen. Daarna kozen veel steden in Holland en Zeeland voor Oranje. Soms uit vrije wil, soms uit angst. Amsterdam bleef trouw aan de koning.',
    b: kaart(1572), zie: 'Rondjes horen bij de Opstand. Vierkanten horen bij de koning.'},
  {id: 'beleg', deel: 'opstand', t: 'Water als wapen', p: 'Het leger van de koning belegerde steden. Niemand kon erin of eruit. In <b>Leiden</b> was in 1574 bijna geen eten meer. Toen staken de Geuzen <b>dijken</b> door. Een storm joeg het water verder op. Op 3 oktober voeren de schepen naar de stad. Leiden was vrij.',
    b: {scene: 'leiden', dijken: [1, 1, 1, 1], storm: true}, zie: 'Zonder de storm lag het schip vast.'},
  {id: 'plakkaat', deel: 'opstand', t: 'Weg met de koning', p: 'In 1579 sloten gewesten in het noorden de <b>Unie van Utrecht</b>. Ze zouden elkaar helpen in de oorlog. In 1581 zetten de opstandige gewesten Filips II af. Dat deden ze met het <b>Plakkaat van Verlatinghe</b>. Ze vonden geen nieuwe vorst. Vanaf 1588 bestuurden ze zichzelf: de <b>Republiek</b>.',
    b: kaart(1581), zie: 'In 1581 doen ook Gent en Antwerpen nog mee.'},
  {id: 'vrede', deel: 'opstand', t: 'Vrede in Münster', p: 'De oorlog ging nog lang door, met een rust van 1609 tot 1621. In <b>1648</b> kwam er vrede in de Duitse stad <b>Münster</b>. Spanje erkende de Republiek als eigen land. Het zuiden bleef bij Spanje. Dat is nu ongeveer België. De oorlog heet de <b>Tachtigjarige Oorlog</b>.',
    b: foto('munster'), zie: PUNT},

  {id: 'bestuur', deel: 'republiek', t: 'Een land zonder koning', p: 'De Republiek had zeven <b>gewesten</b>. Elk gewest had één stem in de <b>Staten-Generaal</b>. Bij oorlog en belasting moest iedereen het eens zijn. De <b>stadhouder</b> leidde het leger. In de steden bestuurden <b>regenten</b>: rijke burgers uit een kleine groep families. Gewone mensen konden hen niet kiezen.',
    b: {scene: 'stem', zaak: 'oorlog', voor: [1, 1, 1, 1, 0, 1, 1]}, zie: 'Eén gewest is tegen. Dan gaat het niet door.'},
  {id: 'vorst', deel: 'republiek', ...H, t: 'De Republiek en Frankrijk', p: 'In Frankrijk regeerde <b>Lodewijk XIV</b>. Hij zei dat God hem de macht had gegeven. Hij hoefde die niet te delen. Dat heet <b>absolutisme</b>. Beslissen ging snel. In de Republiek duurde overleg vaak lang, maar niemand had alle macht. In allebei besliste een <b>kleine groep</b> over de rest.',
    b: {scene: 'stem', land: 'vorst', zaak: 'oorlog', ja: true, voor: []}, zie: 'Hier telt maar één stem.'},
  {id: 'handel', deel: 'republiek', t: 'Rijk door handel', p: 'Na 1585 vluchtten veel kooplieden uit Antwerpen naar <b>Amsterdam</b>. Zij namen geld en kennis mee. Een schip kon vergaan. Daarom kochten mensen een klein deel in veel schepen. In 1602 kwam er één groot bedrijf voor Azië: de <b>VOC</b>. Je kon er een <b>aandeel</b> in kopen.',
    b: {scene: 'voc', n: 10, uit: [true, true, false, true, true, true, true, false, true, true]}, zie: 'Twee schepen vergaan. Toch krijg je meer terug dan je betaalde.'},
  {id: 'geweld', deel: 'republiek', t: 'De andere kant van de rijkdom', p: 'De VOC mocht oorlog voeren. In 1619 verwoestte zij Jayakarta en bouwde daar <b>Batavia</b>, nu Jakarta. In 1621 vermoordden of verdreven soldaten bijna alle bewoners van de <b>Banda-eilanden</b>. De VOC wilde als enige nootmuskaat verkopen. De <b>WIC</b> verkocht mensen uit Afrika als slaaf.',
    b: foto('batavia'), zie: PUNT},
  {id: 'arm', deel: 'republiek', t: 'Rijk en arm in één straat', p: 'Kooplieden woonden in mooie huizen aan de gracht. Ook gewone burgers kochten schilderijen. Toch waren veel mensen <b>arm</b>. Zij kregen hulp van de kerk of de stad. Van ver kwamen mensen om hier te werken. Veel zeelui op de schepen van de VOC kwamen nooit terug.',
    b: foto('burgemeester'), zie: PUNT},
  {id: 'geloof', deel: 'republiek', t: 'Vrij om te geloven?', p: 'De calvinistische kerk was de baas in de Republiek. Andere mensen mochten <b>geloven</b> wat ze wilden. Maar katholieken mochten geen openbare mis vieren. Zij kwamen bij elkaar in een <b>schuilkerk</b>, achter een gewone gevel. Joden bouwden wel synagogen. Toch mochten ze veel beroepen niet doen.',
    b: foto('zielen'), zie: 'Een schilderij over de strijd om gelovigen. Klik een geel punt aan.'},

  {id: 'maker', deel: 'bron', t: 'Wie maakte het, en wanneer?', p: 'Dit schilderij van de Beeldenstorm is van <b>1630</b>. Dat is 64 jaar later. De schilder heeft het dus <b>niet zelf gezien</b>. Vraag bij elke bron: wie maakte dit, wanneer, en voor wie? Een bron uit de tijd zelf vertelt vaak meer dan een bron van later.',
    b: foto('delen'), zie: PUNT},
  {id: 'partij', deel: 'bron', t: 'Een bron kiest partij', p: 'Bekijk dit schilderij nog eens. Links staan protestanten, bij een groene boom. Rechts staan katholieken, bij een kale boom. De schilder kiest dus <b>partij</b>. Is de bron dan waardeloos? Nee. Je leert ervan hoe een protestant toen <b>dacht</b>. Het hangt af van je vraag.',
    b: foto('zielen'), zie: 'Klik de twee bomen aan.'},
  {id: 'stelling', deel: 'bron', ...H, t: 'Een stelling wegen', p: 'Iemand zegt: de Opstand ging alleen om geloof. Zoek eerst feiten die dit <b>steunen</b>. Zoek daarna feiten die het <b>tegenspreken</b>, zoals katholieken die boos waren om de belasting. Kijk of er een te sterk woord staat, zoals alleen of altijd. Geef pas daarna je <b>oordeel</b>.',
    b: foto('vergadering'), zie: PUNT}
];
