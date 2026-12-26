// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Hulp bij Uitleg van Rekenen: één knop "Ik snap het nog niet" per vaardigheid (besluit JT 26-12-2026, LABSTIJL.md §7a).
// app.js zet de knop direct onder het uitgewerkte voorbeeld. Vaardigheden zonder tekst krijgen geen knop.
// Per vaardigheid: {snap: html} of {geen: 'reden'}. Ongeveer 50 woorden, één struikelpunt, eigen getallen,
// en liefst een beeld met plaat(...). Voorkennis mag alleen naar een vaardigheid uit hetzelfde rekenlab wijzen.
// Controle: node bronnen/uitleghulp/controle.js
import {tekenScene} from './beelden.js';

/** Stilstaand beeld uit de beeldbouwers. b en h zijn de maten van het doek; maak tekst minstens 26 groot. */
export const plaat = (alt, b, h, items) => `<svg class="hulp-plaat" viewBox="0 0 ${b} ${h}" role="img" aria-label="${alt}">${tekenScene({items})}</svg>`;
const taart = (cx, delen, gekleurd) => ({soort:'taart', cx, cy:75, straal:62, delen, gekleurd});
const strook = (y, b, delen, gekleurd) => ({soort:'strook', x:14, y, b, h:44, delen, gekleurd});
const tekst = (x, y, t) => ({soort:'tekst', x, y, t, grootte:26, vet:true});

export const HULP = {
 // ---- Hele getallen ----
 'rk.g.001': {
  snap:`<p>Raak je de tel kwijt? <b>Schuif opzij</b> wat je al geteld hebt. Of zet er een streepje bij. Dan tel je niets dubbel.</p>
<p>En nul is ook een antwoord. In een trommel zitten 2 koekjes. Je eet er 2 op. Hoeveel zitten er nog in? Je schrijft niet <i>niks</i>, maar 0.</p>`
 },
 'rk.g.002': {
  snap:`<p>In het Nederlands hoor je de cijfers <b>andersom</b>. Je zegt vier-en-zestig: eerst de 4, dan de 60. Maar je schrijft eerst de 6. Zo: 64.</p>
<p>Wacht daarom met schrijven tot je het hele woord hebt gehoord. Zet eerst de tientallen neer en dan pas de eenheden.</p>`
 },
 'rk.g.003': {
  snap:`<p>Denk aan geld. Je hebt 3 briefjes van 100 en 14 briefjes van 10. Tien briefjes van 10 kun je <b>wisselen</b> voor één briefje van 100.</p>
<ul><li>Je hebt dan 4 briefjes van 100.</li><li>Er blijven 4 briefjes van 10 over.</li></ul>
<p>Samen is dat 440 euro. Er kwam niets bij en er ging niets af.</p>`
 },
 'rk.g.004': {
  snap:`<p>Welke is duurder: een laptop van 890 euro of een van 908 euro? In 890 staat een 9, maar op de plek van de <b>tientallen</b>. Dat is maar 90 euro waard.</p>
<p>In 908 staat de 9 bij de <b>honderdtallen</b>. Die is 900 euro waard. Eén cijfer verder naar links telt dus altijd zwaarder.</p>`
 },
 'rk.g.005': {
  snap:`<p>Tel de <b>sprongen</b>, niet de streepjes. Van 200 naar 300 zijn het hier 4 sprongen.</p>
${plaat('Getallenlijn van 200 tot 300 met 4 even grote sprongen', 400, 150, [{soort:'getallenlijn', x:40, y:95, b:310, min:200, max:300, stappen:4, labels:[{v:200,t:'200'},{v:300,t:'300'}], sprong:{van:200,naar:300,aantal:4}}])}
<p>Samen is dat 100. Eén sprong is dus 100 : 4 = 25. Controleer het: 200, 225, 250, 275, 300. Kom je goed uit? Dan klopt je stap.</p>`
 },
 'rk.g.006': {
  snap:`<p>Afronden is kijken: <b>waar ligt het getal het dichtst bij?</b> Rond 4370 af op duizendtallen. Het ligt tussen 4000 en 5000.</p>
${plaat('Getallenlijn van 4000 tot 5000. Het punt 4370 ligt links van het midden 4500.', 400, 150, [{soort:'getallenlijn', x:40, y:85, b:310, min:4000, max:5000, stappen:2, labels:[{v:4000,t:'4000'},{v:4500,t:'4500'},{v:5000,t:'5000'}], punten:[{v:4370,t:'4370'}]}])}
<p>Het midden is 4500. 4370 ligt links van het midden. Dus wordt het 4000. De regel met het cijfer ernaast zegt precies hetzelfde.</p>`
 },
 // ---- Breuken ----
 'b.recognize': {
  snap:`<p>Een pizza is in 4 gelijke punten gesneden. Je eet er 1 op. Welk deel is dat?</p>
${plaat('Pizza in 4 gelijke punten. Eén punt is gekleurd.', 400, 150, [taart(200, 4, 1)])}
<p>Veel mensen denken: 1 op en 3 over, dus 1/3. Maar onder de streep staat <b>de hele pizza</b>. Dat zijn 4 punten, ook de punt die jij nam. Dus 1/4.</p>`
 },
 'rk.g.024': {
  snap:`<p>In een groepje van 4 leerlingen dragen er 2 een bril. Dat is 2/4 van het groepje. De klas heeft 24 leerlingen. Van de klas zijn dezelfde twee leerlingen maar 2/24.</p>
<p>De leerlingen zijn gelijk gebleven. Alleen <b>het geheel</b> is anders. Vraag dus altijd eerst: een deel <b>waarvan</b>?</p>`
 },
 'rk.g.025': {
  snap:`<p>Leg in gedachten een reep op de lijn. Hij begint bij 0 en eindigt bij 1. Breek hem in 5 gelijke stukken en neem er 2.</p>
${plaat('Een reep van 5 stukken boven een getallenlijn van 0 tot 1. Twee stukken zijn gekleurd en eindigen bij 2/5.', 400, 150, [{soort:'strook', x:40, y:20, b:310, h:40, delen:5, gekleurd:2}, {soort:'getallenlijn', x:40, y:95, b:310, min:0, max:1, stappen:5, labels:[{v:0,t:'0'},{v:.4,t:'2/5'},{v:1,t:'1'}]}])}
<p>Waar het tweede stuk <b>eindigt</b>, ligt 2/5. Bij 0 heb je nog niets. Daarom telt dat streepje niet mee.</p>`
 },
 'rk.g.054': {
  snap:`<p>Doe het echt, met 2 pizza's en 3 kinderen. Snijd <b>elke</b> pizza in 3 gelijke punten. Ieder kind pakt van elke pizza één punt.</p>
${plaat('Twee pizza’s, elk in 3 gelijke punten. Van elke pizza is één punt gekleurd.', 400, 150, [taart(115, 3, 1), taart(285, 3, 1)])}
<p>Ieder kind heeft dan 2 punten van 1/3. Dat is 2/3 pizza. En 2 : 3 is dus ook 2/3.</p>`
 },
 'b.equivalent': {
  snap:`<p>Je hebt een halve pizza. Snijd elke helft doormidden. Je hebt nu 2 stukken in plaats van 1. Heb je meer pizza? <b>Nee.</b> De stukken zijn kleiner.</p>
${plaat('Links een halve pizza. Rechts dezelfde hoeveelheid als 2 van de 4 punten.', 400, 185, [taart(115, 2, 1), taart(285, 4, 2), tekst(115, 172, '1/2'), tekst(285, 172, '2/4')])}
<p>Er zijn 2 keer zoveel stukken in de hele pizza, en jij hebt er ook 2 keer zoveel. Daarom doe je boven en onder hetzelfde.</p>`
 },
 'b.simplify': {
  snap:`<p>Vereenvoudigen is stukken <b>samenvoegen</b>. Neem 6/8. Plak steeds 2 stukken aan elkaar. Je krijgt 3 grote stukken van de 4.</p>
${plaat('Bovenaan een strook met 6 van de 8 stukken gekleurd. Eronder een even lange strook met 3 van de 4 stukken gekleurd.', 400, 135, [strook(12, 310, 8, 6), strook(76, 310, 4, 3), tekst(362, 43, '6/8'), tekst(362, 107, '3/4')])}
<p>Zie je geen getal om door te delen? Probeer het op volgorde: eerst 2, dan 3, dan 5.</p>`,
  voorkennis:[{stap:'b.equivalent', tekst:'Gelijkwaardige breuken', waarom:'Daar zie je waarom de breuk even groot blijft.'}]
 },
 'b.compare': {
  snap:`<p>Wat is meer: 1/3 pizza of 1/6 pizza? De 6 is groter, maar het stuk is <b>kleiner</b>. Je deelt de pizza dan met meer mensen.</p>
${plaat('Links een pizza met 1 van de 3 punten gekleurd. Rechts een pizza met 1 van de 6 punten gekleurd. Dat stuk is kleiner.', 400, 185, [taart(115, 3, 1), taart(285, 6, 1), tekst(115, 172, '1/3'), tekst(285, 172, '1/6')])}
<p>Verschillen de tellers én de noemers? Snijd dan eerst beide pizza's in even grote stukken. Pas dan kun je tellen wie er meer heeft.</p>`,
  voorkennis:[{stap:'b.equivalent', tekst:'Gelijkwaardige breuken', waarom:'Daar leer je hoe je breuken dezelfde noemer geeft.'}]
 },
 'b.order': {
  snap:`<p>Maak het jezelf makkelijk. Schat eerst elke breuk: is hij bijna 0, ongeveer de helft of bijna 1?</p>
<ul><li>1/9 is <b>bijna 0</b>.</li><li>4/7 is <b>ongeveer de helft</b>.</li><li>11/12 is <b>bijna 1</b>.</li></ul>
<p>De volgorde zie je nu meteen. Liggen er twee dicht bij elkaar? Dan hoef je alleen die twee precies te vergelijken.</p>`,
  voorkennis:[{stap:'b.compare', tekst:'Breuken vergelijken', waarom:'Daar vergelijk je twee breuken precies.'}]
 },
 'rk.g.026': {
  snap:`<p>Je hebt 1 hele pizza en nog 3/4 pizza. Hoeveel kwarten zijn dat? Snijd de hele pizza ook in kwarten. Dat zijn er 4.</p>
${plaat('Een hele pizza in 4 kwarten en een pizza waarvan 3 van de 4 kwarten gekleurd zijn.', 400, 150, [taart(115, 4, 4), taart(285, 4, 3)])}
<p>Samen heb je 4 + 3 = 7 kwarten. Dus 1&nbsp;3/4 = 7/4. Terug gaat ook: van 7 kwarten maak je weer 1 hele, en er blijven 3 kwarten over.</p>`
 },
 // ---- Procenten ----
 'rk.v.009': {
  snap:`<p>50% is niet altijd evenveel. Kijk naar deze twee repen. Van allebei is <b>de helft</b> gekleurd. Toch is het ene stuk veel groter.</p>
${plaat('Een korte en een lange reep. Van allebei is precies de helft gekleurd.', 400, 135, [strook(12, 140, 2, 1), strook(76, 340, 2, 1)])}
<p>Procent zegt dus welk deel het is, niet hoeveel stuks. 10% van 20 knikkers is 2 knikkers. 10% van 500 knikkers is 50 knikkers.</p>`
 },
 'rk.v.010': {
  snap:`<p>Gebruik <b>geld</b>. Een euro is 100 cent. Eén cent is dus 1% van een euro. Een kwart euro is:</p>
<ul><li>als breuk: 1/4 euro</li><li>als kommagetal: 0,25 euro</li><li>als procent: 25 cent van de 100, dus 25%</li></ul>
<p>Het is steeds hetzelfde bedrag. Je schrijft het alleen anders op.</p>`
 },
 'rk.v.011': {
  snap:`<p>Is 1% lastig? Begin dan met <b>10%</b>. Dat is het getal gedeeld door 10. Hoeveel is 30% van 60 euro?</p>
${plaat('Een strook van 10 gelijke stukken. Drie stukken zijn gekleurd: 30%.', 400, 70, [{soort:'strook', x:20, y:12, b:360, h:44, delen:10, gekleurd:3}])}
<ol><li>10% is 60 : 10 = 6 euro. Dat is één stuk.</li><li>30% is 3 stukken: 3 × 6 = 18 euro.</li></ol>
<p>Kijk of het kan: 30% is minder dan de helft, en 18 is minder dan 30. Dat klopt.</p>`
 },
 'rk.v.012': {
  snap:`<p>Welk getal deel je door welk? Zoek het woordje <b>van</b>. Achter <i>van</i> staat het geheel. In een bus zijn 7 <b>van</b> de 20 stoelen bezet.</p>
<ol><li>Het geheel is 20. Dus 7 : 20 = 0,35.</li><li>Dat is 35 honderdsten, dus 35%.</li></ol>
<p>Schat vooraf: 7 is minder dan de helft van 20. Er moet dus minder dan 50% uitkomen.</p>`
 },
 'rk.v.013': {
  snap:`<p>Je kent nu een <b>stuk</b> en zoekt de hele reep. Drie blokjes chocola zijn 30% van een reep.</p>
${plaat('Een reep van 10 blokjes. Drie blokjes zijn gekleurd.', 400, 70, [{soort:'strook', x:20, y:12, b:360, h:44, delen:10, gekleurd:3}])}
<p>Dan is 1 blokje 10%. De hele reep is 100%, dus 10 blokjes. Je gaat eerst terug naar een klein stukje en dan omhoog naar 100%. Is het stuk minder dan 100%? Dan is het geheel altijd <b>groter</b> dan het stuk.</p>`,
  voorkennis:[{stap:'rk.v.011', tekst:'Percentage van een hoeveelheid berekenen', waarom:'Daar ga je de andere kant op: van het geheel naar het stuk.'}]
 }
};
