// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Hulp bij Uitleg van Rekenen: één knop "Ik snap het nog niet" per vaardigheid (besluit JT 26-12-2026, LABSTIJL.md §7a).
// app.js zet de knop direct onder het uitgewerkte voorbeeld. Vaardigheden zonder tekst krijgen geen knop.
// Per vaardigheid: {snap: html} of {geen: 'reden'}. Ongeveer 50 woorden, één struikelpunt, eigen getallen,
// en een animatie met anim(...) (besluit JT 27-12-2026).
// Voorkennis mag alleen naar een vaardigheid uit hetzelfde rekenlab wijzen.
// Controle: node bronnen/uitleghulp/controle.js
/** Plek voor een animatie uit hulp-animaties.js. */
const anim = naam => `<div data-uh-anim="${naam}"></div>`;

export const HULP = {
 // ---- Hele getallen ----
 'rk.g.001': {
  snap:`<p>Raak je de tel kwijt? <b>Schuif opzij</b> wat je al geteld hebt. Kun je niets verschuiven? Zet dan een streepje bij wat je hebt geteld.</p>
${anim('rk-opzij')}
<p>Nul is ook een antwoord. Je schrijft dan geen streepje en niet <i>niks</i>, maar 0.</p>`
 },
 'rk.g.002': {
  snap:`<p>In het Nederlands hoor je de tientallen en de eenheden <b>andersom</b>. Daardoor wissel je ze snel om.</p>
${anim('rk-kruis')}
<p>Wacht met schrijven tot je het hele woord hebt gehoord. Schrijf eerst de tientallen en dan pas de eenheden.</p>`
 },
 'rk.g.003': {
  snap:`<p>Denk aan geld. Heb je veel briefjes van 10? Dan kun je ze <b>wisselen</b> voor een briefje van 100.</p>
${anim('rk-wisselen')}
<p>Er kwam niets bij en er ging niets af. Je hebt alleen gewisseld, tot er op elke plek één cijfer past.</p>`
 },
 'rk.g.004': {
  snap:`<p>Een 9 is niet altijd evenveel waard. Het hangt ervan af op welke <b>plek</b> hij staat.</p>
${anim('rk-laptops')}
<p>Begin daarom altijd links. Een cijfer op een plek verder naar links telt zwaarder dan alles wat erachter staat.</p>`
 },
 'rk.g.005': {
  snap:`<p>Tel de <b>sprongen</b>, niet de streepjes. Denk aan een hek: tussen 5 palen zitten maar 4 stukken.</p>
${anim('rk-sprongen')}
<p>Kom je bij het controleren niet precies op het laatste getal uit? Dan klopt je sprong niet.</p>`
 },
 'rk.g.006': {
  snap:`<p>Afronden is kijken waar het getal <b>het dichtst bij</b> ligt. Denk aan een bal op een heuvel. Naar welke kant rolt hij?</p>
${anim('rk-rollen')}
<p>De regel met het cijfer ernaast zegt hetzelfde: 0 tot en met 4 rolt terug, 5 tot en met 9 rolt vooruit.</p>`
 },
 // ---- Optellen en aftrekken ----
 'rk.g.007': {
  snap:`<p>Ken je de dubbele sommen al, zoals 6 + 6? Dan kun je die gebruiken voor sommen die er <b>vlakbij</b> liggen.</p>
${anim('rk-dubbel')}
<p>Kies zelf wat je handig vindt: via de 10 of via een dubbele. Het antwoord is hetzelfde.</p>`
 },
 'rk.g.008': {
  snap:`<p>Waarom moet je een 1 onthouden? Kijk wat er gebeurt met <b>geld</b>. Tien losse euro's zijn samen één tientje.</p>
${anim('rk-wissel-munten')}
<p>De 1 die je onthoudt, is dus geen 1 maar een <b>tientje</b>. Daarom hoort hij in de kolom ernaast.</p>`
 },
 'rk.g.009': {
  snap:`<p>Staat er bovenaan een nul? Dan kun je daar niets weghalen. Je moet eerst <b>wisselen</b>, net als met geld.</p>
${anim('rk-lenen')}
<p>Let op de tientjes. Je kreeg er 10, maar je wisselde er meteen weer 1. Daarom reken je met <b>9</b>.</p>`,
  voorkennis:[{stap:'rk.g.008', tekst:'Hele getallen optellen', waarom:'Daar wissel je de andere kant op.'}]
 },
 // ---- Rekenregels en volgorde ----
 'a.order': {
  snap:`<p>Waarom gaat keer voor plus? Kijk wat er <b>bij elkaar hoort</b>. In 5 + 3 × 2 hoort de 3 bij de 2.</p>
${anim('rk-winkel')}
<p>Zet in gedachten een kringetje om de keersom. Dat stuk reken je eerst uit.</p>`
 },
 'rk.g.018': {
  snap:`<p>Bij 4 × 19 denk je al snel: 4 × 20, en dan 1 eraf. Dat gaat mis. Kijk <b>hoe vaak</b> je iets terugkrijgt.</p>
${anim('rk-kassa')}
<p>Je deed bij elk kaartje 1 euro te veel. Dus haal je er bij elk kaartje ook weer 1 af.</p>`
 },
 'rk.g.019': {
  snap:`<p>Haakjes veranderen wat er bij elkaar hoort. Denk aan een <b>zak</b>. Alles tussen de haakjes zit in de zak.</p>
${anim('rk-zakken')}
<p>1 + 2 × 4 = 9, maar (1 + 2) × 4 = 12. Zonder haakjes geldt de 4 alleen voor de peren.</p>`,
  voorkennis:[{stap:'a.order', tekst:'Bewerkingsvolgorde', waarom:'Daar zie je waarom keer voor plus gaat.'}]
 },
 'a.context': {
  snap:`<p>Zie je veel getallen door elkaar? Reken nog niet. <b>Speel het verhaal na</b>, met fiches of een tekening.</p>
${anim('rk-verhaal')}
<p>Vraag je bij elke stap af: wat weet ik nu wat ik eerst nog niet wist? Schrijf dat getal op.</p>`
 },
 'rk.g.020': {
  snap:`<p>Kijk niet naar de getallen, maar naar wat er <b>gebeurt</b>. Met dezelfde getallen kun je vier verschillende verhalen maken.</p>
${anim('rk-kiezen')}
<p>Teken bij twijfel het verhaal met stippen. Dan zie je of er iets bij komt, af gaat, herhaald wordt of verdeeld wordt.</p>`
 },
 // ---- Delers en veelvouden ----
 'rk.g.022': {
  snap:`<p>Deelbaar betekent: het past <b>precies</b>. Leg tegels in rijen. Krijg je een rechthoek zonder gat?</p>
${anim('rk-tegels')}
<p>De tegels in een rij die niet vol is, zijn de rest. Is de rest 0? Dan is het getal deelbaar.</p>`
 },
 'rk.g.023': {
  snap:`<p>De ggd en het kgv lijken op elkaar, maar ze doen iets anders. Bij de ggd ga je iets <b>verdelen</b>. Bij het kgv <b>wacht</b> je tot twee dingen samenvallen.</p>
${anim('rk-samen')}
<p>De ggd is dus nooit groter dan het kleinste getal. Het kgv is nooit kleiner dan het grootste getal.</p>`,
  voorkennis:[{stap:'rk.g.022', tekst:'Deelbaarheid en veelvouden', waarom:'Daar zie je wat een deler en een veelvoud zijn.'}]
 },
 // ---- Breuken ----
 'b.recognize': {
  snap:`<p>Je eet 1 punt van een pizza. Er liggen er nog 3. Heb je dan 1/3 gegeten? Kijk mee.</p>
${anim('rk-opgegeten')}
<p>Onder de streep staat <b>de hele pizza</b>, dus ook het stuk dat jij hebt gepakt.</p>`
 },
 'rk.g.024': {
  snap:`<p>Twee leerlingen dragen een bril. Welk deel is dat? Dat hangt ervan af wie je meetelt.</p>
${anim('rk-bril')}
<p>De twee leerlingen bleven gelijk. Alleen <b>het geheel</b> veranderde. Vraag dus altijd eerst: een deel <b>waarvan</b>?</p>`
 },
 'rk.g.025': {
  snap:`<p>Zie de lijn van 0 tot 1 als een reep chocola. Je legt de stukken er één voor één op.</p>
${anim('rk-reep-op-lijn')}
<p>De breuk ligt waar het laatste stuk <b>eindigt</b>. Daarom tel je het streepje bij 0 niet mee.</p>`
 },
 'rk.g.054': {
  snap:`<p>Er zijn minder pizza's dan kinderen. Toch kun je eerlijk delen. Snijd <b>elke</b> pizza in evenveel punten als er kinderen zijn.</p>
${anim('rk-drie-kinderen')}
<p>Dus 2 : 3 = 2/3. De deelsom en de breuk zijn hetzelfde.</p>`
 },
 'b.equivalent': {
  snap:`<p>Wat gebeurt er met de breuk als je een stuk pizza verder doorsnijdt? Let op het gekleurde deel.</p>
${anim('rk-doorsnijden')}
<p>Er komen meer stukken, maar ze worden <b>kleiner</b>. Boven en onder de streep gebeurt steeds hetzelfde: allebei × 2.</p>`
 },
 'b.simplify': {
  snap:`<p>Vereenvoudigen is stukken <b>samenvoegen</b>. Je krijgt minder stukken, maar ze zijn groter.</p>
${anim('rk-plakken')}
<p>Zie je geen getal om door te delen? Probeer het op volgorde: eerst 2, dan 3, dan 5.</p>`,
  voorkennis:[{stap:'b.equivalent', tekst:'Gelijkwaardige breuken', waarom:'Daar zie je waarom de breuk even groot blijft.'}]
 },
 'b.compare': {
  snap:`<p>Wat is meer: 1/3 pizza of 1/6 pizza? De 6 is groter dan de 3. Maar kijk wat er met jouw stuk gebeurt.</p>
${anim('rk-meer-mensen')}
<p>Verschillen de tellers én de noemers? Maak dan eerst alle stukken even groot. Pas daarna kun je tellen.</p>`,
  voorkennis:[{stap:'b.equivalent', tekst:'Gelijkwaardige breuken', waarom:'Daar leer je hoe je breuken dezelfde noemer geeft.'}]
 },
 'b.order': {
  snap:`<p>Je hoeft niet altijd te rekenen. Schat eerst elke breuk: is hij bijna 0, ongeveer de helft of bijna 1?</p>
${anim('rk-schatten')}
<p>Liggen er twee dicht bij elkaar? Dan hoef je alleen die twee precies te vergelijken.</p>`,
  voorkennis:[{stap:'b.compare', tekst:'Breuken vergelijken', waarom:'Daar vergelijk je twee breuken precies.'}]
 },
 'rk.g.026': {
  snap:`<p>Je doet dit al met de klok. Een kwartier is een kwart van een uur. Hoeveel kwartier is 1 uur en 3 kwartier?</p>
${anim('rk-kwartier')}
<p>Terug gaat ook: 4 van de 7 kwartieren maken weer 1 uur. Er blijven 3 kwartieren over.</p>`
 },
 // ---- Procenten ----
 'rk.v.009': {
  snap:`<p>Procent zegt welk <b>deel</b> je neemt. Het zegt niet hoeveel stuks dat zijn.</p>
${anim('rk-helft')}
<p>Zie je een percentage? Vraag dan altijd eerst: procent <b>waarvan</b>? Pas dan weet je hoeveel het is.</p>`
 },
 'rk.v.010': {
  snap:`<p>Denk aan <b>geld</b>. Een euro is 100 cent. Daarmee zie je breuken, kommagetallen en procenten tegelijk.</p>
${anim('rk-euro')}
<p>Een kwart euro, 0,25 euro en 25% van een euro: het is steeds hetzelfde bedrag. Je schrijft het alleen anders op.</p>`
 },
 'rk.v.011': {
  snap:`<p>Is 1% lastig? Begin dan met <b>10%</b>. Dat is het hele bedrag gedeeld door 10. Hoeveel is 30% van 60 euro?</p>
${anim('rk-tien-procent')}
<p>Zo maak je ook andere percentages. 5% is de helft van 10%. En 35% is 30% en nog 5%.</p>`
 },
 'rk.v.012': {
  snap:`<p>Welk getal deel je door welk? Zoek het woordje <b>van</b>. Daarachter staat het geheel: 7 <b>van</b> de 20 stoelen.</p>
${anim('rk-bus')}
<p>Schat ook vooraf. 7 is minder dan de helft van 20. Er moet dus minder dan 50% uitkomen.</p>`
 },
 'rk.v.013': {
  snap:`<p>Je kent nu een <b>stuk</b> en je zoekt het geheel. Ga eerst terug naar een klein stukje en dan omhoog naar 100%.</p>
${anim('rk-hele-reep')}
<p>Is het stuk minder dan 100%? Dan moet het geheel <b>groter</b> zijn dan het stuk.</p>`,
  voorkennis:[{stap:'rk.v.011', tekst:'Percentage van een hoeveelheid berekenen', waarom:'Daar ga je de andere kant op: van het geheel naar het stuk.'}]
 },
 // ---- Rekenen met breuken ----
 'b.add': {
  snap:`<p>Is 1/2 + 1/5 gelijk aan 2/7? Kijk eens naar <b>geld</b>. Een munt van 50 cent is 1/2 euro. Een munt van 20 cent is 1/5 euro.</p>
${anim('rk-munten-wisselen')}
<p>Gelijknamig maken is <b>wisselen</b> voor kleinere munten die bij allebei passen. Daarna kun je gewoon tellen.</p>`
 },
 'b.subtract': {
  snap:`<p>Je moet 3/4 uur fietsen en je bent al 1/3 uur onderweg. Hoelang nog? Op de <b>klok</b> kun je dat zien.</p>
${anim('rk-klok-af')}
<p>Eerst snijd je alles in even grote stukjes. Pas daarna haal je er stukjes af. De noemer 12 blijft staan.</p>`,
  voorkennis:[{stap:'b.add', tekst:'Breuken optellen', waarom:'Daar maak je breuken op dezelfde manier gelijknamig.'}]
 },
 'rk.g.033': {
  snap:`<p>Waarom doe je alleen de teller keer? Kijk naar bekers met sap. In elke beker zit <b>2/3 liter</b>.</p>
${anim('rk-bekers')}
<p>De teller telt <b>hoeveel</b> lagen je hebt. De noemer zegt <b>hoe groot</b> een laag is. Die grootte verandert niet.</p>`
 },
 'rk.g.034': {
  snap:`<p>Bij breuken betekent keer: <b>een deel van een deel</b>. Pak een blad papier en vouw mee.</p>
${anim('rk-papier-vouwen')}
<p>Lees 1/3 × 1/2 dus als: een derde <b>van</b> een half. Dan snap je ook waarom de uitkomst kleiner is.</p>`
 },
 'rk.g.035': {
  snap:`<p>Waarom draai je de tweede breuk om? Kijk wat je doet als je repen verdeelt in <b>porties</b>.</p>
${anim('rk-porties')}
<p>De noemer 3 zegt: breek in 3 stukken, dus × 3. De teller 2 zegt: neem er steeds 2 samen, dus : 2.</p>`,
  voorkennis:[{stap:'rk.g.034', tekst:'Breuken vermenigvuldigen', waarom:'Na het omdraaien reken je zo verder.'}]
 },
 // ---- Rekenen met kommagetallen ----
 'rk.g.039': {
  snap:`<p>Waarom moeten de komma’s onder elkaar? Kijk naar <b>geld</b>. Dubbeltjes tel je bij dubbeltjes, niet bij centen.</p>
${anim('rk-soort-bij-soort')}
<p>Achter 2,4 mag je een nul zetten: 2,40. Dat betekent alleen: er zijn 0 losse centen bij.</p>`
 },
 'rk.g.040': {
  snap:`<p>Is 5 × 0,3 gelijk aan 15? Dat kan niet. Je neemt steeds <b>minder dan een hele</b>.</p>
${anim('rk-repen-tiende')}
<p>5 × 3 = 15 klopt wel, maar je telt <b>tienden</b>. De komma vertelt je hoe groot de stukjes zijn.</p>`
 },
 'rk.g.041': {
  snap:`<p>Delen door een kommagetal is lastig. Doe daarom alsof je het bedrag <b>wisselt</b> voor kleinere munten. Dan verdwijnt de komma.</p>
${anim('rk-pennen')}
<p>Wissel altijd <b>beide</b> bedragen. Dan past het nog steeds even vaak.</p>`,
  voorkennis:[{stap:'rk.g.040', tekst:'Kommagetallen vermenigvuldigen', waarom:'Daarmee controleer je je antwoord.'}]
 },
 // ---- Negatieve getallen ----
 'rk.g.044': {
  snap:`<p>7 is groter dan 3. Waarom is −7 dan <b>kleiner</b> dan −3? Denk aan duikers in zee.</p>
${anim('rk-duikers')}
<p>Zet de getallenlijn in gedachten rechtop. Wat <b>lager</b> ligt, is kleiner.</p>`
 },
 'rk.g.045': {
  snap:`<p>Waarom wordt min min plus? Denk aan een <b>schuld</b>. Wat gebeurt er als je een schuld weghaalt?</p>
${anim('rk-schuld-weg')}
<p>Iets naars dat weggaat, is een voordeel. Zo wordt − (−3) hetzelfde als + 3.</p>`
 },
 'rk.g.046': {
  snap:`<p>Min keer min is plus. Dat hoef je niet zomaar te geloven. Kijk naar het <b>patroon</b> in dit rijtje.</p>
${anim('rk-patroon-min')}
<p>Let op: deze regel geldt voor keer en delen. Bij −2 + −2 gebruik je hem niet. Dat is gewoon −4.</p>`
 },
 'rk.m.009': {
  snap:`<p>Reken je bij een verschil van −2 naar 5 snel 5 − 2 = 3? Denk aan een <b>lift</b>. Die moet eerst nog uit de kelder komen.</p>
${anim('rk-lift')}
<p>Liggen beide getallen aan <b>dezelfde</b> kant van nul? Dan ga je niet over nul heen en trek je ze van elkaar af.</p>`
 },
 // ---- Machten, wortels en grote getallen ----
 'rk.g.047': {
  snap:`<p>Is 2³ gelijk aan 2 × 3? Nee. Kijk naar een <b>bacterie</b> die zich steeds in tweeën deelt.</p>
${anim('rk-bacterie')}
<p>De exponent is dus geen getal waarmee je keer doet. Hij telt <b>hoe vaak</b> je het doet.</p>`
 },
 'rk.g.048': {
  snap:`<p>Een wortel is geen helft. Denk aan <b>tegels</b> die je in een vierkant legt. De wortel is hoeveel tegels er op één rij liggen.</p>
${anim('rk-vierkant')}
<p>Lukt het net niet met een vierkant? Dan ligt de wortel tussen twee hele getallen in.</p>`
 },
 'rk.g.049': {
  snap:`<p>Zet je bij 2,3 duizend drie nullen achter 23? Dan krijg je 23 000. Kijk of dat kan met <b>blokken</b>.</p>
${anim('rk-duizendblok')}
<p>Schat altijd even: 2,3 duizend moet tussen 2000 en 3000 liggen.</p>`
 },
 // ---- Schatten en rekenmachine ----
 'rk.g.050': {
  snap:`<p>Bij 20 × 30 raak je snel een nul kwijt. Denk aan <b>briefjes van 10</b>.</p>
${anim('rk-tientjes')}
<p>Tientallen keer tientallen worden dus <b>honderdtallen</b>: 2 × 3 = 6 honderdtallen.</p>`
 },
 'rk.g.051': {
  snap:`<p>Vraag je eerst af: wil ik het <b>ongeveer</b> weten of <b>precies</b>? Kijk naar je boodschappen.</p>
${anim('rk-genoeg-geld')}
<p>Dezelfde prijzen, maar een andere vraag. Daarom kies je ook een andere aanpak.</p>`
 },
 'rk.g.052': {
  snap:`<p>Waarom zijn die haakjes zo belangrijk? Kijk wat er gebeurt als vier vrienden de <b>rekening</b> delen.</p>
${anim('rk-rekening')}
<p>Een rekenmachine weet niet wat jij bedoelt. Met haakjes vertel je wat bij elkaar hoort.</p>`
 },
 'rk.g.053': {
  snap:`<p>Soms moet je juist naar <b>boven</b> afronden, ook als er ,25 staat. Kijk naar deze busjes.</p>
${anim('rk-busjes')}
<p>Vraag je steeds af: wat gaat er mis als ik te weinig heb? En wat als ik te veel heb?</p>`
 },
 // ---- Meten en eenheden ----
 'rk.m.001': {
  snap:`<p>Haal je grootheid en eenheid door elkaar? De <b>grootheid</b> is wat je meet. De <b>eenheid</b> staat achter het getal.</p>
${anim('rk-sporter')}
<p>Vraag je bij een getal steeds af: 48 <b>wat</b>? Zonder eenheid weet niemand wat je bedoelt.</p>`
 },
 'rk.m.002': {
  snap:`<p>Schatten is geen gokken. Je zoekt iets waarvan je de maat <b>al kent</b> en je kijkt hoe vaak dat past.</p>
${anim('rk-deuren')}
<p>Onthoud een paar maten van jezelf: je grote stap, de breedte van je hand, je eigen lengte.</p>`
 },
 'rk.m.008': {
  snap:`<p>Niet elk streepje is 1. Zie een schaal als een <b>trap</b>. Je telt hoe vaak je omhoog stapt.</p>
${anim('rk-trap')}
<p>Tel dus de stappen en niet de streepjes. Tel daarna altijd na of je op het volgende getal uitkomt.</p>`
 },
 'rk.m.010': {
  snap:`<p>Waarom reken je met een <b>halve</b> stap? Leg een potlood langs een liniaal.</p>
${anim('rk-potlood')}
<p>Is het verschil groter dan een halve stap? Dan ligt een ander streepje dichterbij en lees je iets anders af.</p>`
 },
 'rk.m.041': {
  snap:`<p>Waar komt dat rare getal <b>1024</b> vandaan? Kijk wat er gebeurt als je steeds verdubbelt.</p>
${anim('rk-1024')}
<p>1000 is handig voor mensen. 1024 past bij hoe een computer telt.</p>`
 },
 // ---- Formules en lineaire verbanden ----
 'c.formula': {
  snap:`<p>Zie een formule als een <b>machine</b>. Je stopt er een getal in en er komt een ander getal uit.</p>
${anim('rk-machine')}
<p>Doe voor elke x in de tabel precies hetzelfde. De volgorde verandert nooit: eerst keer, dan plus.</p>`
 },
 'c.graph': {
  snap:`<p>Bij een punt haal je snel de twee getallen door elkaar. Denk aan <b>lopen</b> en dan pas <b>klimmen</b>.</p>
${anim('rk-schat')}
<p>Het eerste getal is altijd opzij. Je loopt eerst naar de ladder en klimt daarna omhoog.</p>`
 },
 'rk.b.008': {
  snap:`<p>Bij 2 × 3² wil je misschien eerst 2 × 3 doen. Leg de som eens neer als <b>tegels</b>.</p>
${anim('rk-terrassen')}
<p>Het kleine tweetje hoort alleen bij wat er <b>direct</b> voor staat.</p>`
 },
 'rk.b.009': {
  snap:`<p>Je zoekt twee dingen: hoeveel komt er <b>steeds bij</b>, en waar <b>begon</b> het? Kijk naar een plant.</p>
${anim('rk-plant')}
<p>Kijk dus altijd naar het verschil tussen twee momenten. Eén moment vertelt je te weinig.</p>`
 },
 'rk.b.014': {
  snap:`<p>Een verhaal, een formule, een tabel en een grafiek lijken vier dingen. Het is steeds <b>hetzelfde</b>. Kijk naar een spaarpot.</p>
${anim('rk-spaarpot')}
<p>Zoek in elk van de vier naar twee dingen: het begin, en wat er steeds bij komt.</p>`
 },
 'rk.b.015': {
  snap:`<p>Wat betekent het als twee lijnen elkaar snijden? Denk aan <b>inhalen</b>.</p>
${anim('rk-inhalen')}
<p>Op het snijpunt is het gelijk. Vóór dat punt ligt de één hoger, erna de ander.</p>`,
  voorkennis:[{stap:'rk.b.014', tekst:'Tabel, grafiek, formule en verhaal koppelen', waarom:'Daar zie je hoe een verhaal een lijn wordt.'}]
 },
 // ---- Vergelijkingen en modellen ----
 'rk.b.035': {
  snap:`<p>Wat moet er eerst weg: de plus of de keer? Denk aan je <b>sokken en schoenen</b>.</p>
${anim('rk-sokken')}
<p>Ga dus van achter naar voren, en doe steeds het omgekeerde: min in plaats van plus, delen in plaats van keer.</p>`
 },
 'rk.b.036': {
  snap:`<p>Een vergelijking is een verhaal in het kort. Zie het als een <b>kassabon</b> waarop één getal ontbreekt.</p>
${anim('rk-bon')}
<p>Let op: x is een <b>aantal</b>, geen ding. Hier is x niet de topping, maar hoeveel toppings het zijn.</p>`
 },
 'rk.b.037': {
  snap:`<p>Een som kan goed zijn en toch onzin opleveren. Kijk naar een kind dat <b>elk jaar 6 cm</b> groeit.</p>
${anim('rk-reus')}
<p>Vraag je dus altijd af: kan dit echt? En tot wanneer blijft het zo doorgaan?</p>`
 },
 'rk.b.038': {
  snap:`<p>Bij 4(x + 1) vergeet je snel dat de 4 ook bij de 1 hoort. Teken het als een <b>tuin</b>.</p>
${anim('rk-tuin-haakjes')}
<p>Twijfel je of twee formules gelijk zijn? Vul een getal in. Verschilt de uitkomst, dan zijn ze niet gelijk.</p>`
 },
 // ---- Tafels en vermenigvuldigen ----
 'a.mul': {
  snap:`<p>Weet je een tafelsom niet? Begin bij een som die je <b>wel</b> weet en die er vlakbij ligt.</p>
${anim('rk-eierdozen')}
<p>Let op wat je eraf haalt: één hele groep. Bij de tafel van 6 is dat dus steeds 6.</p>`
 },
 'rk.g.010': {
  snap:`<p>Waarom is het keer en niet plus? Kijk naar een <b>raam</b> met ruitjes.</p>
${anim('rk-ruitjes')}
<p>De twee getallen zeggen hoeveel rijen er zijn en hoeveel er in één rij zitten. Je wilt alles tellen, niet alleen de rand.</p>`
 },
 'rk.g.012': {
  snap:`<p>Bij 23 × 14 reken je de 2 snel als 2. Maar het zijn er <b>20</b>. Zet de dozen eens op stapels.</p>
${anim('rk-stapels')}
<p>Schat ook even: 20 × 14 is al 280. Een antwoord onder de 280 kan dus niet.</p>`,
  voorkennis:[{stap:'rk.g.010', tekst:'Vermenigvuldigen met rijen en groepjes', waarom:'Daar zie je wat keer betekent.'}]
 },
 'a.missing': {
  snap:`<p>Er ontbreekt een getal in een keersom. Stel je voor dat de rijen achter een <b>gordijn</b> liggen.</p>
${anim('rk-gordijn')}
<p>Controleer altijd door je getal in te vullen: 6 × 4 = 24. Klopt het? Dan is het goed.</p>`
 },
 // ---- Delen en rest ----
 'a.divide': {
  snap:`<p>Vind je delen lastiger dan keer? Delen is dezelfde som, maar dan <b>terug</b>.</p>
${anim('rk-broodjes')}
<p>Bij 30 : 6 denk je dus: hoeveel keer 6 is 30? Zo gebruik je de tafel die je al kent.</p>`
 },
 'rk.g.013': {
  snap:`<p>Bij 12 : 3 kunnen twee heel verschillende verhalen horen. Kijk wat er met de <b>koekjes</b> gebeurt.</p>
${anim('rk-koekjes')}
<p>Vraag je af: weet ik al hoeveel groepen er zijn, of weet ik hoeveel er in één groep gaat?</p>`
 },
 'rk.g.014': {
  snap:`<p>Een groot getal deel je niet in één keer. Doe het zoals met <b>geld</b>: eerst de tientjes, dan de losse euro's.</p>
${anim('rk-samen-delen')}
<p>Wat je bij de tientjes overhoudt, gooi je niet weg. Je wisselt het en deelt het daarna uit.</p>`,
  voorkennis:[{stap:'rk.g.013', tekst:'Verdelen en groepjes maken', waarom:'Daar zie je wat verdelen betekent.'}]
 },
 'a.remainder': {
  snap:`<p>Hoe weet je of je rest klopt? Kijk of je er <b>nog een groepje</b> van kunt maken.</p>
${anim('rk-rest-te-groot')}
<p>De rest is altijd kleiner dan het getal waardoor je deelt. Is hij groter? Ga dan nog even door.</p>`
 },
 'rk.g.017': {
  snap:`<p>22 : 5 = 4 rest 2. Is het antwoord dan 4, 2 of 5? Dat hangt af van de <b>vraag</b>.</p>
${anim('rk-fotoalbum')}
<p>De som is steeds dezelfde. Lees daarom de vraag nog een keer als je klaar bent met rekenen.</p>`,
  voorkennis:[{stap:'a.remainder', tekst:'Delen met rest', waarom:'Daar reken je de rest uit.'}]
 },
 // ---- Kommagetallen ----
 'rk.g.036': {
  snap:`<p>3,05 en 3,5 lijken op elkaar. Toch is het verschil groot. Kijk naar het <b>geld</b>.</p>
${anim('rk-plek-vrij')}
<p>Een nul tussen de cijfers houdt een plek vrij. Die mag je dus nooit weglaten.</p>`
 },
 'rk.g.037': {
  snap:`<p>Meer cijfers achter de komma is niet altijd meer. Leg twee <b>linten</b> langs een liniaal.</p>
${anim('rk-linten')}
<p>Zet nullen achter het kortste getal, tot er evenveel cijfers achter de komma staan. Dan kun je eerlijk vergelijken.</p>`,
  voorkennis:[{stap:'rk.g.036', tekst:'Decimale plaatswaarde', waarom:'Daar zie je wat elk cijfer achter de komma waard is.'}]
 },
 'rk.g.038': {
  snap:`<p>Afronden doe je in <b>één keer</b>. Doe je het in stapjes, dan kun je aan de verkeerde kant uitkomen.</p>
${anim('rk-stapjes')}
<p>Kijk dus alleen naar het eerste cijfer dat je weglaat. Wat daarna komt, telt niet mee.</p>`
 },
 'rk.g.042': {
  snap:`<p>Bij keer 10 een nul erachter zetten werkt niet bij kommagetallen. Kijk wat er met de <b>munten</b> gebeurt.</p>
${anim('rk-keer-tien')}
<p>Elk cijfer schuift een plek op. Bij delen door 10 gaat het precies de andere kant op.</p>`
 },
 'rk.g.043': {
  snap:`<p>2/5 is niet 2,5. Een breuk is een <b>deel van 1</b>, dus er moet minder dan 1 uitkomen. Denk aan een euro.</p>
${anim('rk-twee-vijfde')}
<p>Een euro is 100 cent. Zo maak je van elke breuk vanzelf honderdsten.</p>`
 },
 // ---- Verhoudingen ----
 'rk.v.001': {
  snap:`<p>1 deel siroop op 4 delen water. Is de siroop dan een kwart? Kijk in het <b>glas</b>.</p>
${anim('rk-siroop')}
<p>Vraag je altijd af waarmee je vergelijkt: met het andere deel, of met alles samen.</p>`
 },
 'rk.v.002': {
  snap:`<p>Waarom mag je bij een verhouding wel keer doen, maar niet plus? Probeer eens een <b>foto</b> te vergroten.</p>
${anim('rk-foto-vergroten')}
<p>Zelfde verhouding betekent: het lijkt nog precies op elkaar.</p>`
 },
 'rk.v.003': {
  snap:`<p>Zie elke kolom als een aantal <b>tafels</b>. Komen er meer tafels, dan gaat alles op die tafels mee.</p>
${anim('rk-pizzatafels')}
<p>Zoek dus eerst hoeveel keer zoveel het is. Doe daarna in de andere rij precies hetzelfde.</p>`,
  voorkennis:[{stap:'rk.v.002', tekst:'Gelijkwaardige verhoudingen', waarom:'Daar zie je waarom je keer doet en geen plus.'}]
 },
 'rk.v.004': {
  snap:`<p>Is de sprong van 4 naar 7 lastig? Maak een <b>tussenstop bij 1</b>.</p>
${anim('rk-flesjes')}
<p>Per flesje betekent: voor één flesje. Deel dus door het aantal flesjes.</p>`
 },
 'rk.v.005': {
  snap:`<p>Niet alles wat samen groter wordt, is evenredig. Kijk naar twee <b>leeftijden</b>.</p>
${anim('rk-leeftijd')}
<p>De snelste test: verdubbel de een. Verdubbelt de ander dan ook? Alleen dan is het evenredig.</p>`
 },
 'rk.v.022': {
  snap:`<p>Bij 1 deel op 3 delen deel je snel door 3. Tel eerst hoeveel potjes er in <b>één setje</b> zitten.</p>
${anim('rk-verfpotjes')}
<p>Tel aan het eind altijd alles op. Kom je weer op het totaal uit? Dan klopt het.</p>`,
  voorkennis:[{stap:'rk.v.001', tekst:'Verhoudingstaal', waarom:'Daar zie je het verschil tussen een deel en het geheel.'}]
 },
 // ---- Breuk van een hoeveelheid ----
 'b.quantity': {
  snap:`<p>Wat moet je met de 3 in 1/3? Denk aan <b>kaarten uitdelen</b>.</p>
${anim('rk-kaarten-delen')}
<p>Het getal onder de streep zegt hoeveel stapels je maakt. Daarom deel je door dat getal.</p>`
 },
 'rk.v.006': {
  snap:`<p>Een breuk als 5/6 vraagt twee dingen na elkaar. Breek een <b>reep</b> eerst, en pak daarna.</p>
${anim('rk-reep-stroken')}
<p>Onder de streep: in hoeveel stukken breek je? Boven de streep: hoeveel stukken neem je?</p>`,
  voorkennis:[{stap:'b.quantity', tekst:'Breuk van een hoeveelheid', waarom:'Daar neem je steeds maar één deel.'}]
 },
 'rk.v.007': {
  snap:`<p>Nu weet je het stuk, maar niet het geheel. Denk aan een <b>film</b> die je nog niet hebt afgekeken.</p>
${anim('rk-film')}
<p>Schat vooraf: het geheel is altijd meer dan het stuk dat je al hebt.</p>`,
  voorkennis:[{stap:'rk.v.006', tekst:'Een breuk van een hoeveelheid', waarom:'Daar ga je de andere kant op.'}]
 },
 'rk.v.008': {
  snap:`<p>Hoe kom je na × 3/2 weer terug? Rek een <b>elastiek</b> uit en laat het los.</p>
${anim('rk-elastiek')}
<p>Een factor groter dan 1 maakt iets langer. Een factor kleiner dan 1 maakt het korter.</p>`
 },
 // ---- Procentuele verandering ----
 'rk.v.014': {
  snap:`<p>Bij korting reken je niet uit wat eraf gaat, maar wat <b>overblijft</b>. Dat scheelt een stap.</p>
${anim('rk-prijskaartje')}
<p>Komt er iets bij? Dan houd je meer dan 100% over. 20% erbij wordt 120%, dus × 1,2.</p>`
 },
 'rk.v.015': {
  snap:`<p>Eerst 10 erbij en dan 10 eraf. Toch zijn de percentages <b>niet gelijk</b>. Kijk maar.</p>
${anim('rk-heen-en-terug')}
<p>Deel altijd door het getal waar je <b>mee begon</b>. Dat is de 100%.</p>`
 },
 'rk.v.016': {
  snap:`<p>Na 25% erbij kost iets 75 euro. Haal je dan gewoon 25% van 75 af? Dan kom je verkeerd uit.</p>
${anim('rk-oude-prijs')}
<p>Je zoekt de 100%. Tel dus eerst hoeveel blokken de nieuwe prijs heeft.</p>`,
  voorkennis:[{stap:'rk.v.014', tekst:'Procentuele toename en afname', waarom:'Daar ga je van de oude naar de nieuwe prijs.'}]
 },
 'rk.v.017': {
  snap:`<p>Twee keer 50% erbij is geen 100% erbij. Rol maar eens een <b>sneeuwbal</b>.</p>
${anim('rk-sneeuwbal')}
<p>Elke stap begint bij wat er dan ligt. Daarom vermenigvuldig je de factoren.</p>`
 },
 'rk.v.018': {
  snap:`<p>“1 procentpunt erbij” en “100% meer” kunnen over <b>hetzelfde</b> gaan. Hoe kan dat?</p>
${anim('rk-robothond')}
<p>Procentpunt vergelijkt met alle mensen. Procent vergelijkt met de groep van eerst. Let daarop bij nieuws.</p>`
 },
 // ---- Snelheid en prijs ----
 'rk.v.024': {
  snap:`<p>80 km per uur, maar je rijdt geen heel uur. Wat dan? <b>Halveer</b> de tijd en kijk wat de weg doet.</p>
${anim('rk-halve-uren')}
<p>Zet minuten altijd eerst om naar een deel van een uur. 30 minuten is 1/2 uur, 15 minuten is 1/4 uur.</p>`
 },
 'rk.v.025': {
  snap:`<p>Het kaartje zegt “per kilo”. Jij koopt minder dan een kilo. Kijk naar deze <b>kaas</b>.</p>
${anim('rk-kaas')}
<p>Schat eerst: is het meer of minder dan een kilo? Dan weet je of je meer of minder betaalt.</p>`
 },
 'rk.v.023': {
  snap:`<p>De kleinste prijs is niet altijd het goedkoopst. Zet eerst <b>evenveel</b> naast elkaar.</p>
${anim('rk-shampoo')}
<p>In plaats van evenveel kopen kun je ook allebei per liter of per kilo uitrekenen. Dat is hetzelfde idee.</p>`,
  voorkennis:[{stap:'rk.v.025', tekst:'Prijzen per maat', waarom:'Daar reken je met een prijs per kilo.'}]
 },
 'rk.v.026': {
  snap:`<p>Wanneer doe je keer en wanneer delen? Bij <b>festivalmuntjes</b> zie je het verschil.</p>
${anim('rk-festivalmunten')}
<p>Schrijf eerst op: 1 van de ene munt is zoveel van de andere. Kijk dan welke kant je op gaat.</p>`
 },
 // ---- Geld en budget ----
 'rk.m.023': {
  snap:`<p>Aftrekken met centen gaat snel mis. Doe het zoals bij de <b>kassa</b>: tel door.</p>
${anim('rk-doortellen')}
<p>Eerst de centen tot een hele euro, daarna de hele euro’s.</p>`
 },
 'rk.m.024': {
  snap:`<p>Raak je de draad kwijt bij veel bedragen? Zie je geld als <b>water in een ton</b>.</p>
${anim('rk-geldton')}
<p>Schrijf na elke stap op hoeveel er in de ton zit. Zo vergeet je niets.</p>`
 },
 // ---- Schaal ----
 'rk.v.019': {
  snap:`<p>Wat zegt 1 : 50 eigenlijk? Zet 50 <b>speelgoedauto’s</b> achter elkaar.</p>
${anim('rk-speelgoedauto')}
<p>Bedenk altijd of je antwoord kan kloppen. Een auto is een paar meter, geen paar kilometer.</p>`
 },
 'rk.v.020': {
  snap:`<p>Zoom je in op een driehoek, dan groeien <b>alle zijden even hard</b>. Leg ze maar langs elkaar.</p>
${anim('rk-inzoomen')}
<p>Zoek dus twee zijden die bij elkaar horen en die je allebei kent. Daaruit haal je de factor.</p>`,
  voorkennis:[{stap:'rk.m.036', tekst:'Vergroten en verkleinen', waarom:'Daar zie je wanneer de vorm gelijk blijft.'}]
 },
 'rk.v.021': {
  snap:`<p>Zijden 4 keer zo lang. Waarom is het vierkant dan meer dan 4 keer zo groot? Leg <b>tegels</b>.</p>
${anim('rk-tegelfactor')}
<p>Tel de richtingen. Een lijn heeft er 1, een vlak 2 en een blok 3. Zo vaak gebruik je de factor.</p>`
 },
 'rk.m.036': {
  snap:`<p>Wanneer blijft de vorm gelijk? Rek een <b>foto van een bal</b> uit en kijk of het een bal blijft.</p>
${anim('rk-bal-of-ei')}
<p>Reken de factor voor de breedte en voor de hoogte apart uit. Zijn ze gelijk? Dan klopt de vorm.</p>`
 },
 // ---- Maten omrekenen ----
 'rk.m.003': {
  snap:`<p>Waarom wordt het getal groter als de maat kleiner wordt? Meet een <b>lint</b> met twee stokjes.</p>
${anim('rk-meetstokken')}
<p>Vraag je bij elke som af: heb ik er straks meer of minder nodig? Dan weet je of je keer of delen doet.</p>`
 },
 'rk.m.004': {
  snap:`<p>Bij gewicht is de stap 1000. Kijk naar <b>zakken meel</b> van 1 kilo.</p>
${anim('rk-meel')}
<p>Kilo betekent duizend, dus een kilogram is duizend gram. Milli betekent een duizendste.</p>`
 },
 'rk.m.005': {
  snap:`<p>Hoeveel is een deciliter? Vul een <b>pan van 1 liter</b> met een klein bekertje.</p>
${anim('rk-pannetje')}
<p>Deci betekent een tiende. Een deciliter is dus een tiende liter.</p>`
 },
 'rk.m.006': {
  snap:`<p>1 meter is 10 dm. Waarom is 1 m² dan geen 10 dm²? Leg het <b>vierkant vol tegels</b>.</p>
${anim('rk-plaatsje')}
<p>Het kleine tweetje bij m² herinnert je eraan: doe de stap twee keer, dus × 10 en nog eens × 10.</p>`,
  voorkennis:[{stap:'rk.m.003', tekst:'Lengtematen omrekenen', waarom:'Daar is één stap keer 10.'}]
 },
 'rk.m.007': {
  snap:`<p>Wat hebben blokjes met liters te maken? Bouw een <b>literpak</b> van blokjes van 1 cm.</p>
${anim('rk-literpak')}
<p>Onthoud de twee paren: klein bij klein (cm³ en ml), groot bij groot (dm³ en liter).</p>`,
  voorkennis:[{stap:'rk.m.005', tekst:'Litermaten omrekenen', waarom:'Daar zie je hoe liter en milliliter samenhangen.'}]
 },
 // ---- Tijd ----
 'rk.m.020': {
  snap:`<p>Waarom schrijf je 20 uur als de klok op 8 staat? De wijzers gaan <b>twee keer rond</b> op een dag.</p>
${anim('rk-rondjes')}
<p>Weet je het niet zeker? Bedenk wat je op dat moment doet: ontbijten of avondeten.</p>`
 },
 'rk.m.021': {
  snap:`<p>Met tijden kun je niet gewoon aftrekken zoals met kommagetallen. Loop mee met de <b>grote wijzer</b>.</p>
${anim('rk-lesuur')}
<p>Stop altijd even bij het hele uur. Dan hoef je nooit over de 60 heen te rekenen.</p>`
 },
 'rk.m.022': {
  snap:`<p>Weet je niet hoeveel dagen een maand heeft? Dat zit in je <b>vuist</b>.</p>
${anim('rk-knokkels')}
<p>Tel de dag van vandaag niet mee. Morgen is dag 1.</p>`
 },
 // ---- Omtrek en oppervlakte ----
 'rk.m.011': {
  snap:`<p>Lengte plus breedte is niet de hele rand. Loop mee met de <b>mier</b>.</p>
${anim('rk-mier-op-rand')}
<p>Omtrek is een lengte: je kunt hem uitrollen als een touw. Daarom staat er cm en geen cm².</p>`
 },
 'rk.m.012': {
  snap:`<p>Waarom doe je keer en geen plus? Leg een vloer vol met <b>matten</b>.</p>
${anim('rk-gymmatten')}
<p>Denk bij oppervlakte altijd aan rijen: hoeveel vakjes in één rij, en hoeveel rijen?</p>`
 },
 'rk.m.013': {
  snap:`<p>Waar komt die “gedeeld door 2” vandaan? Snijd een <b>boterham</b> schuin door.</p>
${anim('rk-boterham')}
<p>De hoogte is altijd de rechte lijn van de punt naar de onderkant, nooit de schuine zijde.</p>`,
  voorkennis:[{stap:'rk.m.012', tekst:'Oppervlakte van rechthoeken', waarom:'Een driehoek is de helft van zo’n rechthoek.'}]
 },
 'rk.m.014': {
  snap:`<p>Een rare vorm? Kijk of je er iets <b>bij kunt denken</b> of iets uit kunt halen. Zoals bij deze tuin.</p>
${anim('rk-zwembad')}
<p>Zoek eerst de grote rechthoek waar alles in past. Dat is vaak de kortste weg.</p>`,
  voorkennis:[{stap:'rk.m.012', tekst:'Oppervlakte van rechthoeken', waarom:'Daar reken je elk stuk mee uit.'}]
 },
 'rk.m.015': {
  snap:`<p>Soms weet je de oppervlakte al. Dan reken je <b>terug</b>. Leg een pad van losse tegels.</p>
${anim('rk-tegelpad')}
<p>Kijk goed wat er gegeven is. Een omtrek halveer je eerst. Een oppervlakte deel je door de zijde die je kent.</p>`,
  voorkennis:[{stap:'rk.m.011', tekst:'Omtrek berekenen', waarom:'Daar zie je waarom je de omtrek halveert.'}]
 },
 'rk.m.016': {
  snap:`<p>Is een langere rand ook een groter vlak? Zet met <b>hetzelfde hek</b> drie weitjes neer.</p>
${anim('rk-weitje')}
<p>Omtrek is het hek, oppervlakte is het gras. Vraag je bij elke som af welke van de twee je nodig hebt.</p>`
 },
 // ---- Cirkel ----
 'rk.m.029': {
  snap:`<p>Straal, diameter, boog: wat is wat? Kijk naar een <b>geit aan een touw</b>.</p>
${anim('rk-geit')}
<p>De straal is altijd de korte van de twee. De diameter gaat helemaal naar de overkant.</p>`
 },
 'rk.m.039': {
  snap:`<p>Haal je de formules voor omtrek en oppervlakte door elkaar? Leg een <b>pizza in een doos</b>.</p>
${anim('rk-pizzadoos')}
<p>Een rand meet je met een lengte: π keer de diameter. Een vlak meet je met vierkanten: π keer straal keer straal.</p>`,
  voorkennis:[{stap:'rk.m.029', tekst:'Straal en diameter', waarom:'Daar zie je hoe die twee bij elkaar horen.'}]
 },
 // ---- Inhoud en buitenoppervlak ----
 'rk.m.017': {
  snap:`<p>Waarom doe je drie keer keer? Vul een doosje met <b>suikerklontjes</b>.</p>
${anim('rk-suikerklontjes')}
<p>Mis je één maat? Dan weet je al hoeveel er in totaal in past. Deel dat door wat er in één laag gaat.</p>`
 },
 'rk.m.018': {
  snap:`<p>Een prisma is net een <b>brood</b>: snijd het in plakken en elke plak ziet er hetzelfde uit.</p>
${anim('rk-sneetjes')}
<p>Zoek dus eerst de kant die overal hetzelfde is. Dat is de doorsnede, ook als het een driehoek is.</p>`,
  voorkennis:[{stap:'rk.m.017', tekst:'Inhoud van balk en kubus', waarom:'Daar tel je laag voor laag.'}]
 },
 'rk.m.019': {
  snap:`<p>Buitenoppervlak is wat je zou <b>inpakken</b>. Vouw het doosje open en kijk hoeveel papier je hebt.</p>
${anim('rk-cadeau')}
<p>Inhoud is wat erin past, buitenoppervlak is wat eromheen zit. Daarom hier cm² en geen cm³.</p>`
 },
 'rk.m.040': {
  snap:`<p>Hoe onthoud je die formules? Zet een kegel, een bol en een cilinder <b>naast elkaar</b>.</p>
${anim('rk-een-twee-drie')}
<p>Dit klopt alleen als ze even breed en even hoog zijn. Reken dus altijd eerst de cilinder uit.</p>`,
  voorkennis:[{stap:'rk.m.018', tekst:'Inhoud van een prisma', waarom:'Een cilinder werkt hetzelfde: grondvlak keer hoogte.'}]
 },
 // ---- Ruimtefiguren ----
 'rk.m.030': {
  snap:`<p>Weet je de naam niet? Vraag je af: <b>rolt het</b>, of blijft het staan?</p>
${anim('rk-rolt-het')}
<p>Tel daarna de platte vlakken en kijk naar hun vorm. Komt het boven in een punt samen? Denk dan aan een piramide of kegel.</p>`
 },
 'rk.m.031': {
  snap:`<p>Waarom tel je stapels die achter elkaar staan niet op? Denk aan een <b>klassenfoto</b>.</p>
${anim('rk-klassenfoto')}
<p>Doe het per kolom: wat is hier het hoogste? Teken alleen dat.</p>`
 },
 'rk.m.032': {
  snap:`<p>Zes vierkanten zijn niet altijd genoeg. Kijk waar het bij het vouwen <b>misgaat</b>.</p>
${anim('rk-vouw-mislukt')}
<p>Kies altijd één vierkant als bodem en geef elk vierkant een plek: links, rechts, voor, achter of boven.</p>`
 },
 // ---- Hoeken en figuren ----
 'rk.m.025': {
  snap:`<p>Waarom heeft een vierkant zoveel namen? <b>Trek eraan</b> en kijk welke namen verdwijnen.</p>
${anim('rk-vierkant-trekken')}
<p>Een naam klopt zolang de figuur aan de regel van die naam voldoet. Meer mag altijd.</p>`
 },
 'rk.m.026': {
  snap:`<p>Scherp, recht, stomp, gestrekt. Je hebt ze alle vier als je een <b>laptop openklapt</b>.</p>
${anim('rk-laptop')}
<p>Zoek steeds eerst de rechte hoek. Zit je eronder, dan is het scherp. Zit je erboven, dan is het stomp.</p>`
 },
 'rk.m.027': {
  snap:`<p>Twee getallen bij één streep. Welke moet je hebben? Pak een <b>blaadje papier</b>.</p>
${anim('rk-blaadje')}
<p>Of begin bij het been dat langs de nul ligt en tel vanaf daar omhoog.</p>`,
  voorkennis:[{stap:'rk.m.026', tekst:'Lijnen en hoeken herkennen', waarom:'Daar zie je het verschil tussen scherp en stomp.'}]
 },
 'rk.m.028': {
  snap:`<p>Een hoek aanvullen is kijken wat er <b>overblijft</b>. Net als bij een taart.</p>
${anim('rk-taart-360')}
<p>Vraag je eerst af wat het geheel is: een volle draai is 360°, een rechte lijn of een driehoek is 180°.</p>`
 },
 'rk.m.042': {
  snap:`<p>Soms passen de maten niet bij elkaar. Probeer het met <b>drie latjes</b>.</p>
${anim('rk-latjes')}
<p>Bij tekenen begin je met de zijde waarvan je alles weet. De rest bouw je daaraan vast.</p>`
 },
 // ---- Plaats en symmetrie ----
 'rk.m.033': {
  snap:`<p>Kom je steeds één vak te hoog uit? Dan tel je misschien de tegels in plaats van de <b>stappen</b>.</p>
${anim('rk-stappen-tellen')}
<p>Onthoud ook: noord is boven, zuid is beneden, oost is rechts en west is links.</p>`
 },
 'rk.m.034': {
  snap:`<p>Spiegelen is <b>dubbelvouwen</b>. Kijk wat er met een paar inktvlekken gebeurt.</p>
${anim('rk-inktvlek')}
<p>Ligt een punt precies op de vouw? Dan blijft het op zijn plek.</p>`
 },
 'rk.m.035': {
  snap:`<p>Verschuiven of draaien? Kijk naar een <b>tram en een reuzenrad</b>.</p>
${anim('rk-reuzenrad')}
<p>Draai een punt altijd vanaf het draaipunt: hoeveel opzij en hoeveel omhoog? Draai die twee stukken apart.</p>`
 },
 // ---- Pythagoras ----
 'rk.m.037': {
  snap:`<p>Waarom kwadraten, en niet gewoon optellen? <b>Verhuis de tegels</b> maar eens.</p>
${anim('rk-tegels-verhuizen')}
<p>De schuine zijde is altijd de langste, maar korter dan de twee andere samen. Zo controleer je je antwoord.</p>`
 },
 'rk.m.038': {
  snap:`<p>Wat is een tangens eigenlijk? Een getal dat zegt hoe <b>steil</b> een helling is.</p>
${anim('rk-hellingen')}
<p>Sinus en cosinus werken net zo: ook een deling van twee zijden die bij elke hoek vastligt.</p>`,
  voorkennis:[{stap:'rk.m.037', tekst:'De stelling van Pythagoras', waarom:'Daar vind je de schuine zijde.'}]
 },
 // ---- Tabellen ----
 'c.read': {
  snap:`<p>Een tabel is een rij <b>kaartjes</b>. Wat onder elkaar staat, hoort bij elkaar. Kijk naar deze ijskaart.</p>
${anim('rk-ijskaart')}
<p>Vraag je eerst af: in welke rij moet ik zoeken, en in welke rij staat het antwoord?</p>`
 },
 'rk.b.001': {
  snap:`<p>Een grote tabel is net een <b>kast met vakken</b>. Je hebt twee dingen nodig om iets te vinden.</p>
${anim('rk-kast')}
<p>Leg een liniaal of je vinger onder de rij. Dan spring je niet per ongeluk een regel omhoog of omlaag.</p>`,
  voorkennis:[{stap:'c.read', tekst:'Een tabel aflezen', waarom:'Daar heeft de tabel maar twee rijen.'}]
 },
 'rk.b.002': {
  snap:`<p>Hoe vind je zeker de grootste? Ga <b>alle kaarten langs</b> en onthoud er steeds één.</p>
${anim('rk-hoogste-kaart')}
<p>Voor de kleinste doe je precies hetzelfde. Verschil is altijd: grootste min kleinste.</p>`,
  voorkennis:[{stap:'rk.b.001', tekst:'Een waarde uit een tabel lezen', waarom:'Eerst moet je de twee getallen goed aflezen.'}]
 },
 'rk.b.003': {
  snap:`<p>Gegevens ordenen is net als <b>sokken sorteren</b>. En dan natellen of je alles hebt.</p>
${anim('rk-sokken-tellen')}
<p>Streep elk antwoord weg zodra je het geturfd hebt. Dan tel je niets dubbel.</p>`
 },
 'c.fill': {
  snap:`<p>Een rij getallen met een regel is een <b>trap</b>. Elke trede is even hoog.</p>
${anim('rk-trap-omlaag')}
<p>Ga je omlaag, dan is de stap negatief. Gewoon doorgaan, ook onder de nul.</p>`
 },
 // ---- Groei, machten en omgekeerd evenredig ----
 'rk.b.016': {
  snap:`<p>Elke keer de helft eraf is iets anders dan elke keer evenveel eraf. Kijk naar een <b>stuiterbal</b>.</p>
${anim('rk-stuiterbal')}
<p>Reken steeds verder met de nieuwe hoeveelheid, niet met die van het begin.</p>`
 },
 'rk.b.017': {
  snap:`<p>Kwadraat en wortel horen bij elkaar. Kijk naar <b>vierkanten van tegels</b>: heen en terug.</p>
${anim('rk-kwadraten')}
<p>Staat er een getal voor, zoals in 5 × x²? Doe dan eerst het kwadraat en pas daarna keer 5.</p>`
 },
 'rk.b.018': {
  snap:`<p>Meer mensen, minder voor ieder. Verdeel <b>12 koekjes</b> en kijk wat gelijk blijft.</p>
${anim('rk-koekjes-delen')}
<p>Zoek dus eerst wat er in totaal is. Dat getal deel je daarna steeds opnieuw.</p>`
 },
 // ---- Patronen en stappenplannen ----
 'rk.b.033': {
  snap:`<p>Hoe vind je de regel van een patroon? Leg het eens met <b>lucifers</b>.</p>
${anim('rk-lucifers')}
<p>Kijk naar wat erbij komt, niet alleen naar hoeveel het er zijn. Controleer de regel bij minstens twee stappen.</p>`
 },
 'rk.b.034': {
  snap:`<p>“Zolang” betekent: eerst kijken, dan doen. Net als bij een <b>emmer</b> die je vult.</p>
${anim('rk-emmer')}
<p>Schrijf bij elke ronde op: wat heb ik nu, en mag ik nog door? Zo zie je precies waar het stopt.</p>`
 },
 'rk.b.040': {
  snap:`<p>De weg met de minste lijnen is niet altijd de kortste. Loop van <b>huis naar school</b>.</p>
${anim('rk-wandelroute')}
<p>Schrijf van elke route de som op. Vergelijk pas daarna.</p>`
 },
 // ---- Grafieken ----
 'rk.b.005': {
  snap:`<p>Meer streepjes is niet altijd hoger. Vergelijk <b>twee ladders</b>.</p>
${anim('rk-ladders')}
<p>Lees op een as altijd eerst twee getallen. Hoeveel zit ertussen, en in hoeveel stapjes?</p>`
 },
 'rk.b.006': {
  snap:`<p>Haal je x en y door elkaar? Denk aan een <b>hijskraan</b>: eerst rijden, dan hijsen.</p>
${anim('rk-hijskraan')}
<p>In het alfabet komt x ook vóór y. Eerst opzij, dan omhoog.</p>`
 },
 'c.point': {
  snap:`<p>En als er een min voor staat? Loop door de <b>gang</b> en neem de <b>lift</b>.</p>
${anim('rk-gang-en-lift')}
<p>Begin altijd in het midden, bij (0; 0). Ook als het vorige punt ergens anders lag.</p>`,
  voorkennis:[{stap:'rk.b.006', tekst:'Coördinaten aflezen', waarom:'Daar doe je hetzelfde, maar dan andersom.'}]
 },
 'c.interpret': {
  snap:`<p>Een grafiek lezen is als <b>wandelen op een berg</b>. Hoe ver ben je, en hoe hoog sta je?</p>
${anim('rk-bergtocht')}
<p>Gebruik een liniaal of de rand van een blaadje. Dan ga je echt recht omhoog en recht opzij.</p>`
 },
 'rk.b.011': {
  snap:`<p>De hoogste top telt niet altijd mee. Kijk eens <b>door een raam</b> naar een rij huizen.</p>
${anim('rk-door-het-raam')}
<p>Vergeet de randen niet: het hoogste punt kan ook precies aan de rand van het stuk liggen.</p>`,
  voorkennis:[{stap:'c.interpret', tekst:'Een grafiek aflezen', waarom:'Daar lees je de y bij een punt af.'}]
 },
 'rk.b.012': {
  snap:`<p>Stijgt hij of daalt hij? <b>Rijd over de grafiek</b>, van links naar rechts.</p>
${anim('rk-autorit')}
<p>Komt dezelfde vorm steeds terug? Meet dan van een punt tot precies hetzelfde punt in de volgende vorm.</p>`
 },
 'rk.b.013': {
  snap:`<p>Waarom staat er een min bij? Kijk naar een <b>bad dat leegloopt</b>.</p>
${anim('rk-bad-leeg')}
<p>Eerst wat het nu is, dan min wat het was. Is het minder geworden, dan komt er vanzelf een min.</p>`,
  voorkennis:[{stap:'c.interpret', tekst:'Een grafiek aflezen', waarom:'Eerst moet je begin en eind goed aflezen.'}]
 },
 'rk.b.019': {
  snap:`<p>Meet je de amplitude van top tot dal? Dan heb je het dubbele. Kijk naar een <b>boei op de golven</b>.</p>
${anim('rk-boei')}
<p>Periode lees je opzij af, amplitude omhoog. Zoek dus eerst de lijn in het midden.</p>`,
  voorkennis:[{stap:'rk.b.012', tekst:'Grafiekverloop en perioden', waarom:'Daar zoek je de periode voor het eerst.'}]
 },
 'rk.b.022': {
  snap:`<p>De lijn tussen twee punten is niet gemeten. Wat weet je dan echt? Kijk naar een <b>plant</b>.</p>
${anim('rk-plant-meten')}
<p>Een stip is een meting, een lijn is een hulpje. Schrijf bij een punt op de lijn dus “ongeveer”.</p>`
 },
 // ---- Kans ----
 'rk.b.030': {
  snap:`<p>Waar deel je door? Niet door de andere ballen, maar door <b>alle ballen</b>.</p>
${anim('rk-ballen-in-doos')}
<p>Een kans is nooit meer dan 1. Komt er toch meer uit, dan heb je de getallen omgedraaid.</p>`
 },
 'rk.b.031': {
  snap:`<p>Hoe weet je dat je alle mogelijkheden hebt? Maak ze <b>op volgorde</b>, zoals met kleren.</p>
${anim('rk-kledingsetjes')}
<p>Houd steeds één ding vast en wissel het andere. Zo sla je niets over.</p>`,
  voorkennis:[{stap:'rk.b.030', tekst:'Kans in woorden en getallen', waarom:'Daar zie je wat gunstig en mogelijk is.'}]
 },
 'rk.b.032': {
  snap:`<p>Gemiddeld winnen is iets anders dan echt winnen. Kijk naar <b>tien loten</b>.</p>
${anim('rk-loten')}
<p>Doe alsof elke uitkomst precies zo vaak komt als de kans zegt. Verdeel dan alles eerlijk.</p>`
 },
 // ---- Diagrammen ----
 'rk.b.020': {
  snap:`<p>Een plaatje is bijna nooit precies één. Kijk wat er gebeurt als de <b>legenda</b> verandert.</p>
${anim('rk-legenda')}
<p>Schrijf de waarde in elk plaatje. Dan tel je vanzelf goed, ook bij een half plaatje.</p>`
 },
 'rk.b.021': {
  snap:`<p>Waarom moet een as bij 0 beginnen? Kijk naar twee kinderen <b>achter een muur</b>.</p>
${anim('rk-muurtje')}
<p>Kijk daarom altijd eerst helemaal onderaan de as: staat daar een 0?</p>`
 },
 'rk.b.023': {
  snap:`<p>Een cirkeldiagram is een klas in een <b>kring</b>. Wie bij elkaar hoort, staat naast elkaar.</p>
${anim('rk-kring')}
<p>Hoek delen door 360 geeft het deel. Dat deel keer het totaal geeft het aantal.</p>`
 },
 'rk.b.024': {
  snap:`<p>Welk diagram je kiest, hangt af van je <b>vraag</b>. Dezelfde getallen, steeds een andere vraag.</p>
${anim('rk-drie-vragen')}
<p>Schrijf je vraag dus eerst op. Pas daarna kies je de tekening.</p>`
 },
 'rk.b.025': {
  snap:`<p>Twee staven gaan samen omhoog. Is het ene dan de <b>oorzaak</b> van het andere?</p>
${anim('rk-ijs-en-zon')}
<p>Let bij een diagram op twee dingen: waar begint de as, en wat staat er níét bij?</p>`,
  voorkennis:[{stap:'rk.b.021', tekst:'Een staafdiagram lezen', waarom:'Daar zie je wat er misgaat als de as niet bij 0 begint.'}]
 },
 // ---- Gemiddelde, mediaan en spreiding ----
 'rk.b.026': {
  snap:`<p>Gemiddeld is eigenlijk: <b>eerlijk verdelen</b>. Doe het met drie zakjes snoep.</p>
${anim('rk-snoepzakjes')}
<p>Ken je het gemiddelde al? Dan ga je terug: gemiddelde keer aantal geeft de hele hoop.</p>`
 },
 'rk.b.027': {
  snap:`<p>Het ene getal telt zwaarder dan het andere. Denk aan een toets die <b>2 keer telt</b>.</p>
${anim('rk-telt-dubbel')}
<p>Bij groepen is het hetzelfde. Een groep van 6 telt 6 keer mee, een groep van 4 maar 4 keer.</p>`,
  voorkennis:[{stap:'rk.b.026', tekst:'Gemiddelde berekenen', waarom:'Daar telt elk getal nog even zwaar.'}]
 },
 'rk.b.028': {
  snap:`<p>De mediaan is de middelste. Maar laat ze eerst <b>op lengte staan</b>.</p>
${anim('rk-giraffe')}
<p>Zijn het er een even aantal, dan is er geen middelste. Neem dan wat precies tussen de twee middelste ligt.</p>`
 },
 'rk.b.029': {
  snap:`<p>Twee bussen zijn in het midden even laat. Toch neem je liever de ene. Kijk naar de <b>spreiding</b>.</p>
${anim('rk-bussen-te-laat')}
<p>Voor de spreidingsbreedte heb je maar twee getallen nodig: de grootste en de kleinste.</p>`,
  voorkennis:[{stap:'rk.b.028', tekst:'Mediaan en modus', waarom:'Daar zoek je het midden van een reeks.'}]
 },
 'rk.b.039': {
  snap:`<p>Wanneer zegt een klein groepje iets over iedereen? Net als bij <b>soep proeven</b>.</p>
${anim('rk-soep')}
<p>Vraag je steeds af: wie zijn er gevraagd, en wie niet? Alleen over de eersten mag je iets zeggen.</p>`
 }
};
