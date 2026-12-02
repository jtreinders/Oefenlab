// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
const tafels = {
 titel: 'Tafels en omgekeerde tafelsommen',
 voorkennis: 'Tel vanaf 0 met sprongen van 5. Na zes sprongen ben je bij 30.',
 uitleg: 'Een tafel bestaat uit gelijke sprongen. Ken je één uitkomst al? Zet één sprong erbij of haal er één weg. Bij delen zoek je hoeveel sprongen je nodig hebt.',
 voorbeeld: 'Bereken 7 × 8. Gebruik 5 × 8 = 40.',
 stappen: [
  'Splits 7 in 5 en 2. Je hebt vijf sprongen van 8 en daarna nog twee.',
  'Twee sprongen van 8 zijn samen 16. Dus 7 × 8 = 40 + 16 = 56.',
  'Draai de som om om te delen. 56 : 8 = 7, want 7 sprongen van 8 geven 56.'
 ],
 valkuil: 'Krijg je 48? Dat is 6 × 8. Vanaf 40 heb je twee sprongen van 8 nodig. Eén sprong brengt je op 48 en de volgende op 56.',
 oefenen: 'Begin met de tafels van 1, 2, 5 en 10. Daarna krijg je ook andere tafels. Bij grotere getallen kun je splitsen in tientallen en eenheden. Kies Vermenigvuldigen met tafels voor producten of Exact delen voor de omgekeerde som.',
 toepassen: 'Gebruik de som voor 7 groepjes van 8. Als je 56 spullen verdeelt over 8 bakjes, komen er 7 in elk bakje.',
 herhalen: 'Oefen morgen dezelfde tafel door elkaar. Zeg bij elk product ook een deelsom.'
};

export default {
 'rk.g.003': {
  titel: 'Plaatswaarde van hele getallen',
  voorkennis: 'Tien losse eenheden vormen één tiental. Tien tientallen vormen één honderdtal.',
  uitleg: 'De plek van een cijfer bepaalt hoeveel het waard is. Begin rechts bij de eenheden en ga dan naar de tientallen, honderdtallen en duizendtallen. Een lege plek krijgt een 0.',
  voorbeeld: 'Welk getal vormen 3 duizendtallen, 12 tientallen en 6 eenheden?',
  stappen: [
   'Wissel 10 van de 12 tientallen in voor 1 honderdtal. Je houdt 2 tientallen over.',
   'Lees de plaatsen van links naar rechts. Je hebt 3 duizendtallen, 1 honderdtal, 2 tientallen en 6 eenheden.',
   'Tel de waarden op. 3000 + 100 + 20 + 6 = 3126. Het cijfer 2 is hier 20 waard.'
  ],
  valkuil: 'Schrijf 12 niet als twee cijfers op de plek van de tientallen. Wissel eerst 10 tientallen om voor 1 honderdtal. Dan past op elke plek één cijfer.',
  oefenen: 'Begin met de waarde van cijfers in getallen met twee cijfers. Oefen daarna met samenstellen en splitsen. Geef losse waarden in de gevraagde volgorde. Op hogere niveaus wissel je ook plaatsen om bij grotere getallen.',
  toepassen: 'Denk aan dozen met 100, pakjes met 10 en losse stuks. Hoe noteer je een voorraad met 4 dozen, geen pakjes en 3 losse stuks? Schrijf 403.',
  herhalen: 'Splits morgen een getal met een nul in de waarden van de cijfers. Bouw daarna hetzelfde getal weer op.'
 },
 'rk.g.006': {
  titel: 'Hele getallen afronden',
  voorkennis: 'In 372 staat de 3 bij de honderdtallen. De 7 staat direct rechts ervan, bij de tientallen.',
  uitleg: 'Zoek de gevraagde afrondplek. Kijk naar het cijfer direct rechts ervan. Bij 0 tot en met 4 blijft het cijfer op de afrondplek gelijk. Bij 5 tot en met 9 verhoog je het met 1. Maak de cijfers rechts van de afrondplek nul.',
  voorbeeld: 'Rond 2648 af op honderdtallen.',
  stappen: [
   'Zoek de honderdtallen. Het cijfer op die plek is 6.',
   'Kijk één plek naar rechts. De 4 zegt dat je naar beneden afrondt, dus de 6 blijft staan.',
   'Vervang de 4 en de 8 door nullen. Afgerond wordt het 2600. Dat ligt 48 van 2648 af. Naar 2700 is het 52.'
  ],
  valkuil: 'Wie eerst afrondt op tientallen, krijgt 2650 en daarna ten onrechte 2700. Kijk meteen in 2648 naar de 4 naast de honderdtallen. Precies halverwege, bij 2650 zelf, zou je wel naar boven afronden.',
  oefenen: 'Begin met tientallen en probeer daarna ook honderdtallen en grotere plaatsen. Typ de uitkomst of kies hem uit de opties. Wordt een 9 groter? Schrijf op die plek 0 en schuif 1 door naar links.',
  toepassen: 'Gebruik afronden als iemand ongeveer wil weten hoeveel meter een route lang is. Kijk welke plek in de vraag staat.',
  herhalen: 'Kies morgen twee getallen net onder en boven het midden tussen twee honderdtallen. Rond beide af.'
 },
 'rk.g.008': {
  titel: 'Hele getallen optellen',
  voorkennis: 'In 47 zitten 4 tientallen en 7 eenheden. Als je 10 eenheden hebt, kun je die wisselen voor 1 tiental.',
  uitleg: 'Bij optellen voeg je aantallen samen. Reken je onder elkaar op papier? Zet eenheden onder eenheden, tientallen onder tientallen en begin rechts. Onthoud telkens wat je naar de volgende kolom doorschuift.',
  voorbeeld: 'Bereken 286 + 47.',
  stappen: [
   'Zet de 7 onder de 6 en de 4 onder de 8. Bij de eenheden is 6 + 7 = 13. Schrijf 3 op en onthoud 1 tiental.',
   'Bij de tientallen is 8 + 4 + 1 = 13. Schrijf 3 op en onthoud 1 honderdtal.',
   'Bij de honderdtallen is 2 + 1 = 3. Je leest de cijfers van links naar rechts. De som is 333.'
  ],
  valkuil: 'Krijg je 223? Dan ben je beide overdrachten vergeten. Zet het kleine cijfer 1 boven de volgende kolom en tel het daar mee.',
  oefenen: 'Begin met sommen zonder overdracht. Daarna volgen sommen met één of meer overdrachten. Bij een ontbrekend getal, zoals 286 + ? = 333, reken je terug met 333 − 286. Vul in het lab je antwoord in.',
  toepassen: 'Bij een buurtactie zijn al 286 kaartjes opgehaald. Er komen 47 bij. Samen zijn dat 333 kaartjes. Op een hoger niveau krijg je ook korte verhalen.',
  herhalen: 'Oefen later een som met een ander aantal cijfers en controleer met aftrekken.'
 },
 'rk.g.009': {
  titel: 'Hele getallen aftrekken',
  voorkennis: 'Je kunt 1 tiental inwisselen voor 10 eenheden. De waarde van het hele getal blijft gelijk.',
  uitleg: 'Bij aftrekken haal je iets weg of zoek je het verschil. Zet op papier dezelfde plaatsen onder elkaar en begin rechts. Kom je bovenaan tekort? Wissel één groep van de plek links in. Dat heet lenen.',
  voorbeeld: 'Bereken 500 − 68.',
  stappen: [
   'Zet de 8 onder de eenheden en de 6 onder de tientallen. Er zijn bovenaan geen eenheden en geen tientallen. Wissel 1 van de 5 honderdtallen in voor 10 tientallen.',
   'Wissel 1 van die 10 tientallen in voor 10 eenheden. Bovenaan heb je nu 4 honderdtallen, 9 tientallen en 10 eenheden.',
   'Reken van rechts naar links. 10 − 8 = 2, 9 − 6 = 3 en er blijven 4 honderdtallen. Het verschil is 432.'
  ],
  valkuil: 'Laat na de tweede wissel geen 10 tientallen staan. Eén tiental is naar de eenheden gegaan, dus bij de tientallen reken je met 9. Controleer met 432 + 68 = 500.',
  oefenen: 'Begin met sommen zonder lenen. Oefen daarna met één wissel en met lenen over een nul. Bij een ontbrekend getal helpt de controlesom. Vul in het lab het gevraagde getal in.',
  toepassen: 'Van 500 lege flesjes zijn er 68 ingeleverd. Er moeten nog 432 flesjes worden ingeleverd om bij 500 te komen.',
  herhalen: 'Probeer later een aftrekking met andere nullen. Leg bij elke wissel uit wat er links afgaat en wat er rechts bijkomt.'
 },
 'rk.g.010': {
  titel: 'Vermenigvuldigen met rijen en groepjes',
  voorkennis: 'Tel 4 + 4 + 4. Je telt drie keer hetzelfde aantal en komt op 12.',
  uitleg: 'Bij vermenigvuldigen neem je even grote groepjes. In een rechthoek kun je tellen hoeveel rijen er zijn en hoeveel vakjes er in één rij zitten. Het product is het totale aantal.',
  voorbeeld: 'Een rek heeft 5 rijen met 4 vakjes per rij. Hoeveel vakjes heeft het rek?',
  stappen: [
   'Tel de rijen. Dat zijn 5 groepen.',
   'Tel in één rij. Er zijn 4 vakjes per groep, dus schrijf 5 × 4.',
   'Reken 4 + 4 + 4 + 4 + 4 = 20. Het rek heeft 20 vakjes.'
  ],
  valkuil: 'Bij 5 + 4 = 9 tel je de twee maten één keer op. Neem 4 precies 5 keer om alle vakjes te tellen. Draai je het rek, dan wisselen de maten maar blijft het totaal gelijk.',
  oefenen: 'Lees eerst een klein rooster af. Bouw daarna zelf een rechthoek of gelijke groepjes met de gevraagde maten. Op hogere niveaus draai je een rooster, vul je het aan of werk je met grotere groepjes.',
  toepassen: 'Teken een chocoladereep als rechthoek. Gebruik rijen maal stukjes per rij om het aantal stukjes te bepalen.',
  herhalen: 'Teken later twee verschillende rechthoeken van 20 vakjes en schrijf de sommen erbij.'
 },
 'a.mul': tafels,
 'a.divide': tafels,
 'rk.g.012': {
  titel: 'Grotere producten berekenen',
  voorkennis: 'Als 4 × 3 = 12, dan is 40 × 3 gelijk aan 12 tientallen, dus 120.',
  uitleg: 'Splits één factor, dus één van de getallen die je vermenigvuldigt. Vermenigvuldig elk deel met de hele andere factor. Tel die uitkomsten, de deelproducten, op.',
  voorbeeld: 'Bereken 34 × 26 door het eerste getal te splitsen.',
  stappen: [
   'Splits 34 in 30 en 4. Houd 26 heel.',
   'Bereken 30 × 26 = 780. Drie keer 26 is 78. Dertig keer 26 is tien keer zoveel.',
   'Bereken 4 × 26 = 104. Tel de deelproducten op. 780 + 104 = 884, dus 34 × 26 = 884.'
  ],
  valkuil: 'Tel je 78 + 104 op? Dan heb je met 3 gerekend in plaats van 30. De 3 in 34 staat voor 3 tientallen. Schrijf daarom 780 als eerste deelproduct.',
  oefenen: 'Begin met ronde tientallen maal één cijfer. Daarna krijg je twee grotere factoren, soms met een nul ertussen. Bij Deelproducten krijg je de splitsing en vul je elk product en het totaal in.',
  toepassen: 'Bij 34 pakken van 26 schriften kun je eerst 30 pakken tellen en daarna de laatste 4 erbij nemen.',
  herhalen: 'Probeer later een getal met drie cijfers te splitsen. Controleer met een schatting of het totaal ongeveer klopt.'
 },
 'rk.g.013': {
  titel: 'Verdelen en groepjes maken',
  voorkennis: 'Bij 4 × 6 = 24 heb je 4 groepjes van 6. Bij delen zoek je één van die twee getallen terug.',
  uitleg: 'Bij verdelen weet je hoeveel groepen er zijn en zoek je hoeveel er in elke groep komt. Bij groeperen weet je hoeveel er in één groep gaat en zoek je hoeveel groepen je kunt maken.',
  voorbeeld: 'Je hebt 28 stiften. Wat betekent 28 : 4 bij 4 bakjes? En bij 4 stiften per bakje?',
  stappen: [
   'Zoek een tafelverband. 4 × 7 = 28, dus 28 : 4 = 7.',
   'Bij 4 bakjes verdeel je de stiften over die bakjes. Er komen 7 stiften in elk bakje.',
   'Bij 4 stiften per bakje maak je groepjes van 4. Je vult 7 bakjes.'
  ],
  valkuil: 'Zeg bij 4 stiften per bakje niet dat er 7 stiften in elk bakje gaan. De groepsgrootte is al gegeven. De 7 is het aantal bakjes.',
  oefenen: 'Oefen beide soorten vragen. Vul het getal in en geef aan wat het antwoord betekent. Later verandert het totaal. Reken uit wat dat doet met de verdeling of reken terug naar het begin.',
  toepassen: 'Kies bij een verhaal eerst wat je zoekt. Zeg bijvoorbeeld hardop: hoeveel per groep, of hoeveel groepen?',
  herhalen: 'Bedenk morgen twee korte verhalen bij dezelfde deelsom. Laat het antwoord in het ene verhaal een groepsgrootte zijn en in het andere een aantal groepen.'
 },
 'rk.g.014': {
  titel: 'Exact delen buiten de tafels',
  voorkennis: 'Je weet dat 3 × 7 = 21. Dus 210 is ook een veelvoud van 7, want 30 × 7 = 210.',
  uitleg: 'Exact delen betekent hier dat er niets overblijft. Splits een groot deeltal, het getal dat je deelt, in stukken die je door de deler kunt delen. Tel de aantallen groepen bij elkaar op.',
  voorbeeld: 'Bereken 238 : 7 met twee deelstappen.',
  stappen: [
   'Kies een groot veelvoud van 7 dat past. 30 × 7 = 210. Na 30 groepen blijft 238 − 210 = 28 over.',
   'In 28 passen nog 4 groepen van 7. Tel de groepen op. 30 + 4 = 34, dus 238 : 7 = 34.',
   'Controleer door terug te vermenigvuldigen. 34 × 7 = 238. Er is geen rest.'
  ],
  valkuil: 'Tel niet 210 + 28 op als antwoord. Dat zijn de aantallen voorwerpen. Je zoekt het aantal groepen, dus tel 30 + 4 op.',
  oefenen: 'Begin met ronde getallen. Probeer Splitsen om aantallen per deelstap te oefenen, of Deelstap om een passend veelvoud en het restant te oefenen. Bij Controle vermenigvuldig je terug. Later krijg je ook een grotere deler of een nul in de uitkomst.',
  toepassen: 'Voor 238 kralen en 7 kralen per zakje kun je eerst 30 zakjes vullen. Met de rest vul je nog 4 zakjes.',
  herhalen: 'Los later dezelfde deling met twee andere passende stukken op. Controleer of je evenveel groepen krijgt.'
 },
 'rk.g.050': {
  titel: 'Een berekening schatten',
  voorkennis: 'Rond 173 af op tientallen. De 3 bij de eenheden ligt onder de 5, dus het wordt 170.',
  uitleg: 'Een schatting zegt ongeveer hoe groot de uitkomst is. Rond de getallen vóór het rekenen af volgens de stappen in de vraag. Reken dan met die ronde getallen. De bewerking blijft dezelfde.',
  voorbeeld: 'Schat 287 × 41. Rond het eerste getal af op honderdtallen en het tweede op tientallen.',
  stappen: [
   'Rond 287 af naar 300. Rond 41 af naar 40.',
   'Vermenigvuldig 300 × 40. Gebruik 3 × 4 = 12 en vermenigvuldig ook met 100 en met 10. Je schatting is 12 000.',
   'Als je later exact rekent, kun je de grootte vergelijken. 287 × 41 = 11 767. Dat ligt in de buurt van 12 000.'
  ],
  valkuil: 'Een schatting van 1200 mist een factor 10. Denk aan 3 honderdtallen maal 4 tientallen. Dat zijn 12 duizendtallen.',
  oefenen: 'Begin met optellen met afgeronde tientallen. Op hogere niveaus schat je producten met grotere afrondstappen. Vul afgeronde getallen en een schatting in of kies de passende berekening en grootte.',
  toepassen: 'Schat eerst het totaal bij 287 stapels van 41 kaartjes. Met ongeveer 12 000 kun je straks zien of je exacte antwoord een nul te veel heeft.',
  herhalen: 'Maak later een nieuwe schatting en bespreek welke cijfers bepaalden of je naar boven of beneden afrondde.'
 },
 'rk.g.025': {
  titel: 'Breuken op een getallenlijn',
  uitleg: 'De noemer zegt in hoeveel gelijke stukken je de afstand van 0 tot 1 verdeelt. De teller zegt hoeveel van die stukken je vanaf 0 naar rechts gaat.',
  voorbeeld: 'Zet 3/4 op de getallenlijn. Verdeel de afstand van 0 tot 1 in vier gelijke stukken. Tel vanaf 0 drie stukken naar rechts. Daar ligt 3/4.',
  valkuil: 'Tel de stukjes tussen de streepjes. Het streepje bij 0 is je startpunt.'
 }
};
