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
 }
};
