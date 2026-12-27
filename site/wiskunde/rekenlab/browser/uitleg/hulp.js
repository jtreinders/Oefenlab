// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
// Hulp bij Uitleg van Rekenen: één knop "Ik snap het nog niet" per vaardigheid (besluit JT 26-12-2026, LABSTIJL.md §7a).
// app.js zet de knop direct onder het uitgewerkte voorbeeld. Vaardigheden zonder tekst krijgen geen knop.
// Per vaardigheid: {snap: html} of {geen: 'reden'}. Ongeveer 50 woorden, één struikelpunt, eigen getallen,
// en een animatie met anim(...) (besluit JT 27-12-2026). Een stilstaand beeld met plaat(...) is de tweede keus. Voorkennis mag alleen naar een vaardigheid uit hetzelfde rekenlab wijzen.
// Controle: node bronnen/uitleghulp/controle.js
import {tekenScene} from './beelden.js';

/** Stilstaand beeld uit de beeldbouwers. b en h zijn de maten van het doek; maak tekst minstens 26 groot. */
export const plaat = (alt, b, h, items) => `<svg class="hulp-plaat" viewBox="0 0 ${b} ${h}" role="img" aria-label="${alt}">${tekenScene({items})}</svg>`;
const strook = (y, b, delen, gekleurd) => ({soort:'strook', x:14, y, b, h:44, delen, gekleurd});
/** Plek voor een animatie uit hulp-animaties.js. */
const anim = naam => `<div data-uh-anim="${naam}"></div>`;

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
 // ---- Breuken: elke tekst heeft een animatie uit hulp-animaties.js ----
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
