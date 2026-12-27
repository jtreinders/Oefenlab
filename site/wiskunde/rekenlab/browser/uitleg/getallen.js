// Gegenereerd door bronnen/rekenlab/bouw-browser.py; wijzig de .mjs-bron.
const tafels = {
 titel: 'Tafels en omgekeerde tafelsommen',
 voorkennis: 'Tel vanaf 0 met sprongen van 5. Na zes sprongen ben je bij 30.',
 uitleg: 'Een tafel bestaat uit gelijke sprongen. Ken je één uitkomst al? Zet één sprong erbij of haal er één weg. Bij delen zoek je hoeveel sprongen je nodig hebt.',
 voorbeeld: 'Bereken 7 × 8. Gebruik 5 × 8 = 40.',
 stappen: [
  'Splits 7 in 5 en 2. Je hebt vijf rijen van 8 en dan nog twee.',
  'De vijf rijen ken je al: 5 × 8 = 40.',
  'Twee rijen van 8 zijn samen 16.',
  'Tel ze op: 40 + 16 = 56. Dus 7 × 8 = 56.',
  'Draai de som om om te delen. In 56 zitten 7 rijen van 8, dus 56 : 8 = 7.'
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
   'Op elke plek past één cijfer. Je hebt 12 tientallen. Dat zijn er te veel.',
   'Schuif 10 tientallen tegen elkaar. Samen zijn ze even groot als 1 honderdtal.',
   'Wissel ze in: 1 honderdtal erbij. Je houdt 2 tientallen over.',
   'Lees van links naar rechts: 3, 1, 2, 6. Het getal is 3126.',
   'Controle: 3000 + 100 + 20 + 6 = 3126. Het cijfer 2 is hier 20 waard.'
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
   'Zoek de honderdtallen. Daar staat een 6. Het wordt dus 2600 of 2700.',
   'Kijk één plek naar rechts. Daar staat een 4.',
   'Een 4 betekent: je bent nog niet op de helft. Het midden is 2650.',
   'Naar 2600 is het 48. Naar 2700 is het 52. Dus 2600 is dichterbij.',
   'De 6 blijft staan. De 4 en de 8 worden 0. Afgerond is het 2600.'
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
   'Begin rechts, bij de eenheden: 6 + 7 = 13.',
   'Dat is te veel voor één plek. Wissel 10 eenheden voor 1 tiental. Schrijf 3 op en onthoud 1.',
   'Ga naar de tientallen. Vergeet de 1 niet: 8 + 4 + 1 = 13.',
   'Wissel 10 tientallen voor 1 honderdtal. Schrijf 3 op en onthoud 1.',
   'Bij de honderdtallen is 2 + 1 = 3. De som is 333.'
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
   'Begin rechts. Je hebt 0 eenheden en je moet er 8 weghalen. Er zijn ook geen tientallen.',
   'Wissel 1 honderdtal voor 10 tientallen. Er blijven 4 honderdtallen over.',
   'Wissel 1 tiental voor 10 eenheden. Er blijven 9 tientallen over.',
   'Nu kan het. Haal 8 eenheden weg: 10 − 8 = 2.',
   'Haal 6 tientallen weg: 9 − 6 = 3.',
   'Er blijven 4 honderdtallen staan. Het verschil is 432. Controle: 432 + 68 = 500.'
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
   'Neem 4 vijf keer: 4 + 4 + 4 + 4 + 4 = 20. Het rek heeft 20 vakjes.',
   'Draai het rek een kwartslag. Nu zijn het 4 rijen van 5. Het blijven 20 vakjes.'
  ],
  valkuil: 'Bij 5 + 4 = 9 tel je de twee maten één keer op. Neem 4 precies 5 keer om alle vakjes te tellen. Draai je het rek, dan wisselen de maten maar blijft het totaal gelijk.',
  oefenen: 'Lees eerst een klein rooster af. Bouw daarna zelf een rechthoek of gelijke groepjes met de gevraagde maten. Op hogere niveaus draai je een rooster, vul je het aan of werk je met grotere groepjes.',
  toepassen: 'Teken een chocoladereep als rechthoek. Gebruik rijen maal stukjes per rij om het aantal stukjes te bepalen.',
  herhalen: 'Teken later twee verschillende rechthoeken van 20 vakjes en schrijf de sommen erbij.'
 },
 'a.mul': tafels,
 'a.divide': {...tafels, stappen: [
  'Spring met sprongen van 8. Na vijf sprongen ben je bij 5 × 8 = 40.',
  'Doe er een zesde sprong bij: 40 + 8 = 48.',
  'En nog een zevende: 48 + 8 = 56. Dus 7 × 8 = 56.',
  'Draai de som om. Bij 56 : 8 vraag je: hoeveel sprongen van 8 heb ik nodig om bij 56 te komen?',
  'Tel de sprongen. Het zijn er 7, dus 56 : 8 = 7.'
 ]},
 'rk.g.012': {
  titel: 'Grotere producten berekenen',
  voorkennis: 'Als 4 × 3 = 12, dan is 40 × 3 gelijk aan 12 tientallen, dus 120.',
  uitleg: 'Splits één factor, dus één van de getallen die je vermenigvuldigt. Vermenigvuldig elk deel met de hele andere factor. Tel die uitkomsten, de deelproducten, op.',
  voorbeeld: 'Bereken 34 × 26 door het eerste getal te splitsen.',
  stappen: [
   'Splits 34 in 30 en 4. Houd 26 heel.',
   'Begin met 10 × 26 = 260.',
   '30 × 26 is 3 keer zoveel: 3 × 260 = 780.',
   'Dan de 4 die over was: 4 × 26 = 104.',
   'Tel de deelproducten op: 780 + 104 = 884. Dus 34 × 26 = 884.'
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
   'Zoek een tafelsom die past. 4 × 7 = 28, dus 28 : 4 = 7.',
   'Je hebt 4 bakjes. Verdeel de stiften eerlijk: steeds één in elk bakje.',
   'Er komen 7 stiften in elk bakje. Hier is 7 het aantal per bakje.',
   'Nu gaan er 4 stiften in een bakje. Vul bakje na bakje, tot de stiften op zijn.',
   'Je vult 7 bakjes. Hier is 7 het aantal bakjes.'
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
   'Kies een groot veelvoud van 7 dat past: 30 × 7 = 210. Dat zijn 30 groepen.',
   'Er blijft 238 − 210 = 28 over.',
   'In 28 passen nog 4 groepen van 7.',
   'Tel de groepen op: 30 + 4 = 34. Dus 238 : 7 = 34.',
   'Controleer door terug te vermenigvuldigen: 34 × 7 = 238. Er is geen rest.'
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
   'Rond 287 af naar 300. Dat is een beetje meer.',
   'Rond 41 af naar 40. Dat is een beetje minder.',
   'Verdeel het vlak in honderdtallen en tientallen. Eén vakje is 100 × 10 = 1000.',
   'Er zijn 3 × 4 = 12 vakjes van 1000. Je schatting is 300 × 40 = 12 000.',
   'Exact is het 11 767. Dat ligt dicht bij 12 000. Zo weet je dat je geen nul te veel of te weinig hebt.'
  ],
  valkuil: 'Een schatting van 1200 mist een factor 10. Denk aan 3 honderdtallen maal 4 tientallen. Dat zijn 12 duizendtallen.',
  oefenen: 'Begin met optellen met afgeronde tientallen. Op hogere niveaus schat je producten met grotere afrondstappen. Vul afgeronde getallen en een schatting in of kies de passende berekening en grootte.',
  toepassen: 'Schat eerst het totaal bij 287 stapels van 41 kaartjes. Met ongeveer 12 000 kun je straks zien of je exacte antwoord een nul te veel heeft.',
  herhalen: 'Maak later een nieuwe schatting en bespreek welke cijfers bepaalden of je naar boven of beneden afrondde.'
 },
 'rk.g.025': {
  titel: 'Breuken op een getallenlijn',
  uitleg: 'De noemer zegt in hoeveel gelijke stukken je de afstand van 0 tot 1 verdeelt. De teller zegt hoeveel van die stukken je vanaf 0 naar rechts gaat.',
  voorbeeld: 'Zet 3/4 op de getallenlijn. Verdeel de afstand van 0 tot 1 in vier gelijke stukken. Tel vanaf 0 drie stukken naar rechts. Daar ligt 3/4.',
  stappen: [
   'Verdeel de afstand van 0 tot 1 in 4 gelijke stukken. De noemer is 4.',
   'Zet je vinger op 0. Dat is de start. Je hebt nog geen stuk gehad.',
   'Spring 3 stukken naar rechts: 1, 2, 3. De teller is 3.',
   'Hier ligt 3/4.',
   'Controleer het: 3/4 is meer dan 1/2 en minder dan 1. Dat klopt.'
  ],
  valkuil: 'Tel de stukjes tussen de streepjes. Het streepje bij 0 is je startpunt.'
 },
 'a.order': {
  titel: 'Bewerkingsvolgorde',
  voorkennis: 'Je kent de tafels en kunt optellen en aftrekken.',
  uitleg: 'In een som met meer bewerkingen reken je in een vaste volgorde. Eerst wat tussen haakjes staat. Dan keer en delen. Daarna plus en min, van links naar rechts.',
  voorbeeld: 'Bereken 15 + 6 × 2 − 2.',
  stappen: [
   'Zoek keer en delen. Hier staat 6 × 2. Dat zijn 6 groepjes van 2, dus 12.',
   'Schrijf de som opnieuw op: 15 + 12 − 2.',
   'Reken nu van links naar rechts: 15 + 12 = 27.',
   'Haal er 2 af: 27 − 2 = 25.'
  ],
  valkuil: 'Reken niet zomaar van links naar rechts. 15 + 6 = 21 en 21 × 2 = 42 is fout. Keer gaat voor plus.',
  oefenen: 'Je rekent sommen met plus, min en keer uit. Soms staan er haakjes. Die reken je dan als eerste uit.',
  toepassen: 'Een kaartje van 5 euro plus 3 drankjes van 2 euro: 5 + 3 × 2 = 11 euro.',
  herhalen: 'Bereken morgen 4 + 3 × 5 en (4 + 3) × 5. Leg uit waarom ze verschillen.'
 },
 'b.recognize': {
  titel: 'Breuken herkennen',
  voorkennis: 'Een geheel kun je in gelijke delen verdelen, zoals een reep chocola in blokjes.',
  uitleg: 'Een breuk zegt welk deel van het geheel je hebt. Het getal onder de streep heet de noemer: zoveel gelijke delen heeft het geheel. Het getal boven de streep heet de teller: zoveel delen neem je.',
  voorbeeld: 'Een strook is verdeeld in 5 gelijke delen. Er zijn 3 delen gekleurd. Welke breuk hoort erbij?',
  stappen: [
   'Schuif de delen even los. Ze zijn allemaal even groot.',
   'Tel alle delen: 1, 2, 3, 4, 5. De noemer is 5.',
   'Tel de gekleurde delen: 1, 2, 3. De teller is 3.',
   'De breuk is 3/5: drie van de vijf delen.'
  ],
  valkuil: 'Zet de gekleurde delen niet tegenover de witte delen. 3/2 is fout. De noemer telt álle delen.',
  oefenen: 'Je leest een breuk af bij een strook of op een getallenlijn.',
  toepassen: 'Een pizza in 8 stukken, waarvan er 3 op zijn: je hebt 3/8 deel gegeten.',
  herhalen: 'Teken morgen een strook van 6 delen en kleur er 4. Schrijf de breuk erbij.'
 },
 'rk.g.001': {
  titel: 'Aantallen en nul begrijpen',
  voorkennis: 'Elk ding tel je één keer. Het laatste getal dat je zegt, is het aantal.',
  uitleg: 'Tel elk fiche precies één keer. Wijs aan of zet een streepje bij wat je al geteld hebt. Het laatste getal is het aantal. Is er niets? Dan is het aantal nul.',
  voorbeeld: 'In een rij liggen fiches: drie rondjes en twee vierkantjes. Hoeveel rondjes zie je?',
  stappen: [
   'Kijk alleen naar de rondjes. De vierkantjes tel je niet mee.',
   'Schuif elk rondje één keer opzij en tel: 1, 2, 3.',
   'Het laatste getal is 3. Er zijn 3 rondjes.',
   'Haal je alle rondjes weg? Dan is er niets meer. Het aantal is 0.'
  ],
  valkuil: 'Tel geen fiche twee keer en sla er geen over. Werk van links naar rechts en houd bij waar je bent.',
  oefenen: 'Je telt fiches, of je maakt zelf een verzameling met het gevraagde aantal. Op hogere niveaus tel je alleen één soort fiche.',
  toepassen: 'Bij een tafel horen 4 stoelen. Staan er geen stoelen? Dan zijn er 0 stoelen.',
  herhalen: 'Tel morgen de pennen in je etui. Leg er eerst één neer voor elke pen die je telt.'
 },
 'rk.g.002': {
  titel: 'Gehele getallen lezen en schrijven',
  voorkennis: 'Een getal bestaat uit cijfers. Elk cijfer staat op een plaats: eenheden, tientallen, honderdtallen, duizendtallen.',
  uitleg: 'Een getalnaam lees je van groot naar klein. Bij getallen onder de honderd zeg je eerst de eenheden en daarna de tientallen: zevenentwintig is 7 en 20. Ontbreekt een plaats? Schrijf daar een 0.',
  voorbeeld: 'Schrijf in cijfers: tweeduizend vierhonderdvijf.',
  stappen: [
   'Tweeduizend: zet een 2 bij de duizendtallen (D).',
   'Vierhonderd: zet een 4 bij de honderdtallen (H).',
   'Vijf: zet een 5 bij de eenheden (E).',
   'Je hoort geen tientallen (T). Die plek blijft niet leeg: zet daar een 0.',
   'Het getal is 2405. Controle: 2000 + 400 + 0 + 5.'
  ],
  valkuil: 'Schrijf niet 200045 of 20004005. Elke plaats krijgt één cijfer. Een lege plaats wordt 0.',
  oefenen: 'Je schrijft een getalnaam in cijfers, of je kiest de juiste getalnaam bij een getal. Op hogere niveaus zijn de getallen groter.',
  toepassen: 'Op een cheque of bij een bankoverschrijving schrijf je een bedrag soms in woorden en in cijfers.',
  herhalen: 'Schrijf morgen je huisnummer en je geboortejaar in woorden.'
 },
 'rk.g.004': {
  titel: 'Gehele getallen vergelijken en ordenen',
  voorkennis: '< betekent "is kleiner dan" en > betekent "is groter dan". De punt wijst naar het kleinste getal.',
  uitleg: 'Heeft een getal meer cijfers? Dan is het groter. Hebben de getallen evenveel cijfers? Vergelijk dan van links naar rechts. Het eerste cijfer dat verschilt, beslist.',
  voorbeeld: 'Vergelijk 5104 en 5041.',
  stappen: [
   'Tel de cijfers. Beide getallen hebben er vier.',
   'Begin links. De duizendtallen zijn gelijk: 5 en 5.',
   'Ga één plek naar rechts. Bij de honderdtallen staat 1 tegenover 0. Dit cijfer beslist.',
   'De 4 tientallen van 5041 maken dat niet goed. 1 honderdtal is meer dan 4 tientallen.',
   'Dus 5104 > 5041.'
  ],
  valkuil: 'Kijk niet naar het laatste cijfer. In 5041 staat een 4 achteraan, maar de honderdtallen beslissen eerder.',
  oefenen: 'Je vult <, > of = in, of je zet getallen van klein naar groot. Op hogere niveaus lijken de getallen veel op elkaar.',
  toepassen: 'Een fiets kost 1250 euro en een andere 1205 euro. Bij de honderdtallen is het gelijk. Bij de tientallen is 5 groter dan 0, dus de eerste fiets is duurder.',
  herhalen: 'Zet morgen vijf jaartallen in de goede volgorde.'
 },
 'rk.g.005': {
  titel: 'Gehele getallen op een getallenlijn',
  voorkennis: 'Op een getallenlijn liggen de streepjes op gelijke afstand. Naar rechts worden de getallen groter.',
  uitleg: 'Zoek twee streepjes met een getal erbij. Tel hoeveel stappen ertussen zitten. Deel het verschil door het aantal stappen. Dan weet je hoe groot één stap is. Tel daarna vanaf een bekend getal door.',
  voorbeeld: 'Bij twee streepjes staan 6000 en 7000. Daartussen zitten 10 stappen. De pijl staat 9 stappen na 6000. Welk getal is dat?',
  stappen: [
   'Het verschil is 7000 − 6000 = 1000.',
   'Tel de stappen tussen 6000 en 7000. Het zijn er 10.',
   'Eén stap is 1000 : 10 = 100.',
   'Spring vanaf 6000 steeds 100 verder, tot de pijl. Dat zijn 9 stappen.',
   '9 stappen is 900. De pijl staat bij 6000 + 900 = 6900.'
  ],
  valkuil: 'Een stap is niet altijd 1. Reken eerst uit hoe groot één stap is.',
  oefenen: 'Je leest af welk getal bij een pijl hoort, of je vult een ontbrekend getal in. Op hogere niveaus is de stap 10, 100 of meer.',
  toepassen: 'Een thermometer of een liniaal is ook een getallenlijn. Kijk eerst hoe groot één streepje is.',
  herhalen: 'Teken morgen een getallenlijn van 0 tot 500 met stappen van 50.'
 },
 'rk.g.007': {
  titel: 'Optel- en aftrekfeiten tot 20',
  voorkennis: 'Je kent de splitsingen van 10: 1 + 9, 2 + 8, 3 + 7, 4 + 6 en 5 + 5.',
  uitleg: 'Ga bij sommen over de 10 eerst naar 10. Daarna tel je de rest erbij of haal je de rest eraf. Bij een ontbrekend getal draai je de som om.',
  voorbeeld: 'Bereken 8 + 7. Bereken ook 15 − 7.',
  stappen: [
   'Splits 7 in 2 en 5. Je hebt er 2 nodig om van 8 naar 10 te gaan.',
   'Leg die 2 bij de 8. Het vak is vol: 8 + 2 = 10.',
   'Leg de andere 5 erbij: 10 + 5 = 15. Dus 8 + 7 = 15.',
   'Nu 15 − 7. Haal er eerst 5 weg. Dan zit je op 10.',
   'Je moet er nog 2 weghalen: 10 − 2 = 8. Dus 15 − 7 = 8.'
  ],
  valkuil: 'Bij 11 − ? = 6 is het antwoord niet 6. Vraag je af: wat haal je van 11 af om op 6 te komen? Dat is 5.',
  oefenen: 'Je rekent een som uit, of je vult een ontbrekend getal in. Probeer snel te antwoorden zonder op je vingers te tellen.',
  toepassen: 'Je hebt 8 euro en krijgt er 7 bij. Je hebt nu 15 euro.',
  herhalen: 'Oefen morgen de sommen met 9: 9 + 3, 9 + 6, 9 + 8. Ga steeds eerst naar 10.'
 },
 'a.missing': {
  titel: 'Ontbrekende factor',
  voorkennis: 'Vermenigvuldigen en delen horen bij elkaar. 6 × 21 = 126, dus 126 : 6 = 21.',
  uitleg: 'Zoek je een getal in een vermenigvuldiging? Deel de uitkomst door het getal dat je wel kent. Controleer daarna met vermenigvuldigen.',
  voorbeeld: '? × 6 = 126. Welk getal ontbreekt?',
  stappen: [
   'Je kent de uitkomst 126 en de factor 6. Draai de som om: 126 : 6.',
   'Splits 126 in stukken die je makkelijk door 6 deelt: 120 en 6.',
   '120 : 6 = 20. Dat zijn 20 groepjes van 6.',
   '6 : 6 = 1. Samen 20 + 1 = 21 groepjes.',
   'Controleer: 21 × 6 = 126. Het ontbrekende getal is 21.'
  ],
  valkuil: 'Trek niet 6 af van 126. Het is een keersom, dus je deelt.',
  oefenen: 'De ontbrekende factor staat links of rechts. Op hogere niveaus is de uitkomst groter dan 100.',
  toepassen: 'Er zijn 126 stoelen in rijen van 6. Hoeveel rijen? 126 : 6 = 21 rijen.',
  herhalen: 'Bedenk morgen drie keersommen met een vraagteken. Controleer je antwoord steeds met de keersom.'
 },
 'a.remainder': {
  titel: 'Delen met rest',
  voorkennis: 'Bij delen maak je gelijke groepjes. Soms blijft er iets over. Dat heet de rest.',
  uitleg: 'Zoek hoeveel volle groepjes je kunt maken. Gebruik daarvoor de tafel. De rest is wat er dan nog over is. De rest is altijd kleiner dan de grootte van één groepje.',
  voorbeeld: 'Verpak 80 kaarten in pakjes van 6. Hoeveel volle pakjes? Hoeveel kaarten blijven over?',
  stappen: [
   'Begin met een makkelijke tafelsom: 10 × 6 = 60. Er zijn nog 20 kaarten over.',
   'Er kunnen nog 3 pakjes bij: 13 × 6 = 78. Je maakt 13 volle pakjes.',
   'Past er nog een pakje? 14 × 6 = 84. Dat is meer dan 80, dus nee.',
   'Wat over is, is de rest: 80 − 78 = 2 kaarten.',
   'Controleer: 13 × 6 + 2 = 80. De rest 2 is kleiner dan 6, dus het klopt.'
  ],
  valkuil: 'Een rest van 6 of meer kan niet. Daar kun je nog een pakje van maken. Kijk dan of je één groepje meer kunt vullen.',
  oefenen: 'Je geeft het aantal volle groepjes en de rest. Soms staat de som in een verhaal. Op hogere niveaus zijn de getallen groter.',
  toepassen: 'Je hebt 50 snoepjes voor 8 kinderen. Ieder krijgt er 6, want 6 × 8 = 48. Er blijven 2 over.',
  herhalen: 'Deel morgen 100 door 3, 7 en 9. Schrijf steeds de rest op.'
 },
 'rk.g.017': {
  titel: 'Een rest in een situatie gebruiken',
  voorkennis: '65 : 14 = 4 rest 9, want 4 × 14 = 56 en 65 − 56 = 9.',
  uitleg: 'Na een deling met rest moet je kijken wat de vraag is. Gaat het om de rest? Om het aantal volle groepen? Of moet iedereen mee? Dan heb je één groep extra nodig voor de rest.',
  voorbeeld: '65 mensen gaan mee. In een busje passen 14 mensen. Hoeveel busjes zijn nodig?',
  stappen: [
   'Vul de busjes. 4 × 14 = 56, dus vier busjes zijn vol.',
   '65 : 14 = 4 rest 9. Er zijn nog 9 mensen over. Die moeten ook mee.',
   'Voor die 9 mensen heb je nog een busje nodig: 4 + 1 = 5 busjes.'
  ],
  valkuil: 'Bij "hoeveel busjes nodig" is 4 te weinig, want 9 mensen blijven achter. Bij "hoeveel volle zakjes" is 4 wel goed. Lees de vraag goed.',
  oefenen: 'Je krijgt drie soorten vragen: hoeveel blijft er over, hoeveel volle groepen zijn er, en hoeveel groepen heb je minimaal nodig.',
  toepassen: 'Een klas van 29 leerlingen gaat in auto\'s met 4 plekken voor kinderen. 29 : 4 = 7 rest 1. Je hebt 8 auto\'s nodig.',
  herhalen: 'Bedenk morgen bij 30 : 4 drie vragen: een met de rest, een met volle groepen en een met groepen nodig.'
 },
 'rk.g.018': {
  titel: 'Eigenschappen van bewerkingen gebruiken',
  voorkennis: '3 + 5 = 5 + 3 en 3 × 5 = 5 × 3. Maar 5 − 3 is niet 3 − 5.',
  uitleg: 'Bij optellen en vermenigvuldigen mag je de getallen verwisselen. Bij aftrekken en delen niet. Je mag een vermenigvuldiging ook splitsen: 7 × 38 = 7 × 40 − 7 × 2. Dat heet de verdeeleigenschap.',
  voorbeeld: 'Bereken 7 × 38 handig.',
  stappen: [
   '38 ligt dicht bij 40. Maak elke rij 2 langer. Dan heb je 7 rijen van 40.',
   '7 × 40 = 280. Dat reken je makkelijk uit.',
   'Maar je hebt er te veel bij gedaan. In elke rij 2, dus 7 × 2 = 14.',
   'Haal die 14 eraf: 280 − 14 = 266. Dus 7 × 38 = 266.'
  ],
  valkuil: 'Vergeet niet ook de 2 met 7 te vermenigvuldigen. 7 × 40 − 2 = 278 is fout.',
  oefenen: 'Je vult een leeg vak in zodat twee sommen gelijk zijn, en je kiest de rekenregel. Of je beoordeelt of verwisselen mag.',
  toepassen: '4 pakken van 2,99 euro: 4 × 3 − 4 × 0,01 = 12 − 0,04 = 11,96 euro.',
  herhalen: 'Reken morgen 6 × 49 en 9 × 21 handig uit met splitsen.'
 },
 'rk.g.019': {
  titel: 'Bewerkingsvolgorde toepassen',
  voorkennis: 'Een som met meer bewerkingen reken je in een vaste volgorde uit.',
  uitleg: 'De volgorde is: 1. haakjes, 2. machten en wortels, 3. keer en delen van links naar rechts, 4. plus en min van links naar rechts.',
  voorbeeld: 'Bereken 3 + 4 × 5. Bereken ook (3 + 4) × 5.',
  stappen: [
   'In 3 + 4 × 5 gaat keer voor plus. Eerst 4 × 5 = 20.',
   'Tel dan de 3 erbij: 3 + 20 = 23.',
   'In (3 + 4) × 5 gaan de haakjes voor. Eerst 3 + 4 = 7.',
   'Nu krijgen alle 7 rijen er 5: 7 × 5 = 35. Dezelfde getallen, een ander antwoord.'
  ],
  valkuil: 'Reken niet zomaar van links naar rechts. 3 + 4 × 5 is niet 35.',
  oefenen: 'Je kiest welke bewerking eerst gaat en rekent de uitkomst uit. Of je vergelijkt twee sommen met en zonder haakjes.',
  toepassen: 'Je koopt 3 broodjes van 2 euro en een drankje van 1 euro: 3 × 2 + 1 = 7 euro.',
  herhalen: 'Zet morgen haakjes in 2 + 6 × 3 zodat de uitkomst 24 wordt.'
 },
 'rk.g.020': {
  titel: 'Een bewerking bij een situatie kiezen',
  voorkennis: 'Er zijn vier bewerkingen: plus, min, keer en delen.',
  uitleg: 'Lees het verhaal en vraag je af wat er gebeurt. Komt er iets bij? Plus. Gaat er iets af, of zoek je het verschil? Min. Zijn er meer gelijke groepen? Keer. Verdeel je of maak je groepen? Delen.',
  voorbeeld: 'Er zijn 63 kaartjes. In een doos passen 9 kaartjes. Hoeveel volle dozen kun je maken?',
  stappen: [
   'Wat gebeurt er? Je maakt groepjes van 9. In de eerste doos gaan 9 kaartjes.',
   'Gelijke groepjes maken is delen. De som is 63 : 9.',
   'Vul steeds een nieuwe doos tot alle kaartjes op zijn.',
   'Tel de dozen: 63 : 9 = 7 dozen.'
  ],
  valkuil: 'Kies niet de bewerking alleen om de getallen. Het woord "samen" kan bij plus horen, maar ook bij keer. Kijk wat er in het verhaal gebeurt.',
  oefenen: 'Je kiest de bewerking bij een verhaal, of je kiest een verhaal bij een som.',
  toepassen: 'Je spaart 5 euro per week, 8 weken lang. Dat zijn gelijke groepen: 8 × 5 = 40 euro.',
  herhalen: 'Bedenk morgen bij 24 : 4 en bij 24 − 4 een eigen verhaal.'
 },
 'a.context': {
  titel: 'Een rekenprobleem in stappen oplossen',
  voorkennis: 'Een verhaal kan meer dan één bewerking nodig hebben.',
  uitleg: 'Lees wat er gevraagd wordt. Zoek welke stappen je nodig hebt. Reken elke stap apart uit en schrijf de tussenuitkomst op. Controleer of je antwoord past bij de vraag.',
  voorbeeld: 'Er zijn 6 dozen met elk 2 boeken. Er worden 6 boeken uitgedeeld. Hoeveel boeken blijven over?',
  stappen: [
   'Stap 1: hoeveel boeken zijn er? 6 dozen met elk 2 boeken: 6 × 2 = 12.',
   'Haal de boeken uit de dozen. Je hebt 12 boeken.',
   'Stap 2: er worden er 6 uitgedeeld. Er gaan er dus 6 af.',
   '12 − 6 = 6. Er blijven 6 boeken over.'
  ],
  valkuil: 'Gebruik niet alleen de getallen die je ziet. Bij 6 − 2 vergeet je dat er 6 dozen zijn met elk 2 boeken.',
  oefenen: 'Je rekent eerst een keer- of deelsom uit. Op hogere niveaus komt er een tweede stap bij, zoals iets weghalen of eerst apart leggen.',
  toepassen: 'Je hebt 20 euro. Je koopt 3 tijdschriften van 4 euro. Je houdt 20 − 12 = 8 euro over.',
  herhalen: 'Schrijf morgen een verhaal dat twee stappen nodig heeft. Laat iemand anders het oplossen.'
 },
 'rk.g.022': {
  titel: 'Deelbaarheid en veelvouden',
  voorkennis: 'Een veelvoud van 4 zit in de tafel van 4: 4, 8, 12, 16, …',
  uitleg: 'Een getal is deelbaar door een ander getal als de deling geen rest heeft. Snelle kenmerken: door 2 als het getal even is, door 5 als het eindigt op 0 of 5, door 10 als het eindigt op 0, door 3 als de som van de cijfers deelbaar is door 3.',
  voorbeeld: 'Is 44 deelbaar door 12? Wat is het eerstvolgende veelvoud van 12?',
  stappen: [
   'Leg rijen van 12. Je krijgt 3 volle rijen: 3 × 12 = 36.',
   'De laatste rij is niet vol. 44 − 36 = 8. Er is een rest, dus 44 is niet deelbaar door 12.',
   'Vul de rij aan. Met 4 erbij heb je 4 × 12 = 48. Dat is het eerstvolgende veelvoud.'
  ],
  valkuil: 'Een even getal is niet altijd deelbaar door 4 of 12. Reken de rest echt uit.',
  oefenen: 'Je onderzoekt of een getal deelbaar is, met de rest erbij. Of je zoekt het kleinste veelvoud dat even groot is als het getal of groter.',
  toepassen: 'Bekers worden verkocht per 6. Je hebt 44 bekers nodig. Je koopt er 48, want 44 is geen veelvoud van 6.',
  herhalen: 'Zoek morgen alle getallen tot 50 die deelbaar zijn door 3 én door 4.'
 },
 'rk.g.023': {
  titel: 'Gemeenschappelijke delers en veelvouden',
  voorkennis: 'Delers van 12 zijn 1, 2, 3, 4, 6 en 12.',
  uitleg: 'De grootste gemeenschappelijke deler (ggd) is het grootste getal waar alle getallen door deelbaar zijn. Het kleinste gemeenschappelijke veelvoud (kgv) is het kleinste getal dat in alle tafels voorkomt.',
  voorbeeld: 'Bepaal de ggd van 12 en 18. Bepaal ook het kgv van 4 en 6.',
  stappen: [
   'Een deler past er precies in. Knip 12 en 18 in stukken van 2. Dat past allebei.',
   'Stukken van 3 passen ook allebei.',
   'Stukken van 6 passen ook. Een groter stuk past niet in allebei. De ggd van 12 en 18 is 6.',
   'Nu het kgv van 4 en 6. Spring met de tafel van 4: 4, 8, 12.',
   'Spring ook met de tafel van 6: 6, 12. Bij 12 komen ze voor het eerst samen. Het kgv is 12.'
  ],
  valkuil: 'Het kgv is niet altijd de getallen keer elkaar. 4 × 6 = 24 is een veelvoud, maar 12 is kleiner.',
  oefenen: 'Je bepaalt de ggd of het kgv van twee of drie getallen. Op hogere niveaus zijn de getallen groter.',
  toepassen: 'De ene bus komt elke 4 minuten, de andere elke 6 minuten. Na 12 minuten komen ze weer tegelijk.',
  herhalen: 'Zoek morgen de ggd en het kgv van 8 en 12.'
 },
 'rk.g.024': {
  titel: 'Het geheel kiezen en de breuk bepalen',
  voorkennis: 'Een breuk zegt welk deel je hebt van een geheel. De noemer is het aantal gelijke stukken van het geheel.',
  uitleg: 'Bepaal eerst wat het geheel is. Tel hoeveel even grote stukken in dat geheel passen. Dat is de noemer. Tel de gekleurde stukken. Dat is de teller. Kies je een ander geheel? Dan verandert de breuk.',
  voorbeeld: 'Een strook heeft 5 even grote stukken. Er zijn 2 stukken gekleurd. Welke breuk is gekleurd? En als het geheel een strook van 4 van die stukken is?',
  stappen: [
   'Het geheel is alles bij elkaar. Dat zijn 5 stukken. De noemer is 5.',
   'Tel de gekleurde stukken: 2. De breuk is 2/5.',
   'Kies nu een ander geheel: 4 stukken. Eén stuk hoort er niet meer bij.',
   'Dezelfde 2 gekleurde stukken zijn nu 2 van de 4. De breuk is 2/4.'
  ],
  valkuil: 'Tel alleen even grote stukken. Zijn de stukken niet even groot? Dan kun je de breuk niet zomaar aflezen.',
  oefenen: 'Je kiest welk kader het geheel is en leest de breuk af. Op hogere niveaus wissel je van geheel.',
  toepassen: 'Een pizza in 8 stukken: 3 stukken zijn 3/8. Twee pizza\'s als geheel? Dan zijn 3 stukken 3/16.',
  herhalen: 'Teken morgen een strook van 6 stukken en kleur 2 stukken. Welke breuk is dat? Welke breuk als het geheel 3 stukken is?'
 },
 'rk.g.026': {
  titel: 'Gemengde en onechte breuken omzetten',
  voorkennis: 'Een onechte breuk is groter dan 1, zoals 13/5. Een gemengd getal is gehelen plus een breuk, zoals 2 3/5.',
  uitleg: 'Van gemengd naar breuk: vermenigvuldig de gehelen met de noemer en tel de teller erbij. Van breuk naar gemengd: deel de teller door de noemer. Het aantal keer is het aantal gehelen. De rest wordt de nieuwe teller.',
  voorbeeld: 'Schrijf 2 3/5 als één breuk. Schrijf 17/5 als gemengd getal.',
  stappen: [
   'Snijd de 2 gehelen in vijfden: 2 × 5 = 10 vijfden.',
   'Tel alles op: 5 + 5 + 3 = 13 vijfden. Dus 2 3/5 = 13/5.',
   'Nu andersom. Je hebt 17 losse vijfden: 17/5.',
   'Maak steeds een geheel van 5 stukken. 17 : 5 = 3 rest 2.',
   'Je hebt 3 gehelen en 2 vijfden over. Dus 17/5 = 3 2/5.'
  ],
  valkuil: 'Schrijf 2 3/5 niet als 23/5 of 5/5. Je rekent 2 × 5 + 3 = 13.',
  oefenen: 'Je zet een gemengd getal om naar een breuk of andersom. Op hogere niveaus zijn de getallen ook negatief. Het minteken geldt dan voor het hele getal.',
  toepassen: 'Je hebt 2 1/2 pizza. Elk halfje is één stuk. Dat zijn 5/2, dus 5 halve pizza\'s.',
  herhalen: 'Zet morgen 1 3/4, 3 1/3 en 11/4 om.'
 },
 'b.equivalent': {
  titel: 'Gelijkwaardige breuken',
  voorkennis: '1/2 en 2/4 zijn even groot. Het zijn gelijkwaardige breuken.',
  uitleg: 'Een breuk blijft even groot als je teller en noemer met hetzelfde getal vermenigvuldigt of door hetzelfde getal deelt. Zoek het getal waarmee de noemer verandert. Doe hetzelfde met de teller.',
  voorbeeld: '1/4 = ?/12. Welke teller ontbreekt?',
  stappen: [
   'Van 4 stukken naar 12 stukken: snijd elk stuk in 3.',
   'De noemer gaat dus × 3: 4 × 3 = 12.',
   'Het gekleurde stuk is ook in 3 gesneden. De teller gaat ook × 3: 1 × 3 = 3.',
   'Er is niets bij gekomen en niets weg. Dus 1/4 = 3/12.'
  ],
  valkuil: 'Tel niet op. 1/4 is niet 9/12, omdat 4 + 8 = 12. Gebruik dezelfde keer- of deelstap.',
  oefenen: 'Je vult de ontbrekende teller of noemer in. Op hogere niveaus vereenvoudig je eerst, zoals 6/48 = 1/8 = 5/40.',
  toepassen: 'Een halve liter is 5/10 liter. Twee kwartjes zijn een halve euro.',
  herhalen: 'Schrijf morgen bij 2/3 drie gelijkwaardige breuken.'
 },
 'b.simplify': {
  titel: 'Breuken vereenvoudigen',
  voorkennis: 'Vereenvoudigen is teller en noemer door hetzelfde getal delen.',
  uitleg: 'Zoek het grootste getal waar teller en noemer allebei door deelbaar zijn. Deel allebei door dat getal. Lukt dat in één keer niet? Deel dan een paar keer na elkaar.',
  voorbeeld: 'Vereenvoudig 36/32 zo ver mogelijk.',
  stappen: [
   '36 en 32 zijn allebei deelbaar door 4. Maak groepjes van 4 stukken.',
   'Plak elk groepje aan elkaar. Je krijgt grotere stukken.',
   'Tel de grote stukken: 36 : 4 = 9 gekleurd, en 32 : 4 = 8 in één hele.',
   '9 en 8 kun je niet meer door hetzelfde getal delen. Je bent klaar: 36/32 = 9/8.'
  ],
  valkuil: 'Stop niet te vroeg. 36/32 → 18/16 is goed, maar nog niet zo ver mogelijk. Deel nog eens door 2.',
  oefenen: 'Je vereenvoudigt echte breuken en breuken groter dan 1. Bij een voorgestelde breuk controleer je twee dingen. Heeft die dezelfde waarde? En hebben teller en noemer nog een gemeenschappelijke deler groter dan 1?',
  toepassen: '12 van de 16 leerlingen komen op de fiets. 12/16 = 3/4 van de klas.',
  herhalen: 'Vereenvoudig morgen 15/25, 24/36 en 18/12.'
 },
 'b.compare': {
  titel: 'Breuken vergelijken',
  voorkennis: 'Bij dezelfde noemer is de breuk met de grootste teller het grootst.',
  uitleg: 'Zijn de noemers gelijk? Vergelijk de tellers. Zijn de tellers gelijk? Dan is de breuk met de kleinste noemer het grootst, want de stukken zijn groter. Anders maak je de noemers gelijk, of vergelijk je met 1/2 of 1.',
  voorbeeld: 'Vul <, = of > in: 3/4 … 5/8.',
  stappen: [
   'De noemers zijn verschillend. Eén stuk is dus niet even groot. Je kunt nog niet tellen.',
   'Snijd elk stuk van 3/4 doormidden. Je krijgt achtsten: 3/4 = 6/8.',
   'Nu zijn alle stukken even groot. Tel ze: 6 stukken en 5 stukken.',
   '6/8 heeft één stuk meer dan 5/8.',
   'Dus 3/4 > 5/8.'
  ],
  valkuil: 'Een grotere noemer betekent niet een grotere breuk. 9/10 is kleiner dan 9/8, want tienden zijn kleiner dan achtsten.',
  oefenen: 'Je vergelijkt breuken met dezelfde noemer, dezelfde teller of allebei verschillend. Soms vergelijk je met 1.',
  toepassen: 'Wat is meer pizza: 2/3 of 3/4? 8/12 tegen 9/12. Dus 3/4 is meer.',
  herhalen: 'Vergelijk morgen 2/5 en 3/8. Doe het met gelijke noemers.'
 },
 'b.order': {
  titel: 'Breuken ordenen',
  voorkennis: 'Met gelijke noemers zie je meteen welke breuk het grootst is.',
  uitleg: 'Maak alle breuken gelijknamig, of vergelijk ze twee aan twee. Hebben ze dezelfde teller? Dan hoort de grootste noemer bij de kleinste breuk.',
  voorbeeld: 'Zet 7/6, 7/8 en 7/5 van klein naar groot.',
  stappen: [
   'Kijk eerst naar één stuk. Achtsten zijn het kleinst, dan zesden, dan vijfden.',
   'De tellers zijn gelijk. Leg van elke breuk 7 stukken achter elkaar.',
   'Zet de kortste rij bovenaan. Van klein naar groot: 7/8 ; 7/6 ; 7/5.',
   'Controle: 7/8 is minder dan 1. 7/6 en 7/5 zijn meer dan 1. Dat klopt.'
  ],
  valkuil: 'Lees goed of je van klein naar groot of van groot naar klein moet ordenen.',
  oefenen: 'Je ordent drie breuken van klein naar groot of van groot naar klein. Scheid de breuken met een puntkomma.',
  toepassen: 'Drie flessen zijn 1/2, 2/3 en 3/4 vol. Gelijknamig: 6/12, 8/12 en 9/12. De laatste fles is het volst.',
  herhalen: 'Orden morgen 1/3, 2/5 en 3/10.'
 },
 'b.add': {
  titel: 'Breuken optellen',
  voorkennis: 'Breuken met dezelfde noemer heten gelijknamig.',
  uitleg: 'Je kunt alleen gelijke stukken optellen. Zijn de noemers gelijk? Tel de tellers op en houd de noemer. Zijn ze niet gelijk? Maak ze eerst gelijknamig. Vereenvoudig daarna als dat kan.',
  voorbeeld: 'Bereken 1/4 + 1/6.',
  stappen: [
   'Leg de stukken bij elkaar. Je ziet hoe groot het samen is, maar de stukken zijn niet even groot. Hoe heet dit deel?',
   'Snijd alles in even grote stukken. Een noemer die bij 4 en 6 past, is 12.',
   'Tel de stukken: 1/4 = 3/12 en 1/6 = 2/12.',
   'Nu zijn alle stukken even groot. Je mag ze samen tellen: 3 + 2 = 5 stukken.',
   '3/12 + 2/12 = 5/12. De noemer blijft 12, want de stukken worden niet kleiner.'
  ],
  valkuil: 'Tel de noemers niet op. 1/4 + 1/6 is niet 2/10. Dan krijg je een kleinere breuk dan 1/4, en dat kan niet.',
  oefenen: 'Je telt breuken op met gelijke en ongelijke noemers. Op hogere niveaus is de uitkomst groter dan 1.',
  toepassen: 'Je drinkt 1/4 liter en daarna 1/2 liter. Samen 1/4 + 2/4 = 3/4 liter.',
  herhalen: 'Bereken morgen 1/3 + 1/4 en 2/5 + 1/2.'
 },
 'b.subtract': {
  titel: 'Breuken aftrekken',
  voorkennis: 'Gelijknamige breuken hebben dezelfde noemer.',
  uitleg: 'Maak de breuken gelijknamig. Trek de tellers van elkaar af en houd de noemer. Vereenvoudig daarna als dat kan.',
  voorbeeld: 'Bereken 3/4 − 1/6.',
  stappen: [
   'Maak de stukken even groot. Een noemer die bij 4 en 6 past, is 12.',
   'Tel de stukken: 3/4 = 9/12 en 1/6 = 2/12.',
   'Van de 9 stukken moeten er 2 af.',
   'Haal die 2 stukken weg. Ze zijn samen precies 1/6.',
   'Er blijven 7 stukken over: 9/12 − 2/12 = 7/12. De noemer blijft 12.'
  ],
  valkuil: 'Trek de noemers niet van elkaar af. Alleen de tellers. De noemer zegt hoe groot de stukken zijn.',
  oefenen: 'Je trekt breuken af met gelijke en ongelijke noemers. Op hogere niveaus is de eerste breuk groter dan 1.',
  toepassen: 'Er is 3/4 taart. Jij eet 1/8 taart. Er blijft 6/8 − 1/8 = 5/8 taart over.',
  herhalen: 'Bereken morgen 5/6 − 1/3 en 1 − 3/8.'
 },
 'rk.g.033': {
  titel: 'Een breuk herhaald nemen',
  voorkennis: '3 × 2/5 is 2/5 + 2/5 + 2/5.',
  uitleg: 'Vermenigvuldig je een breuk met een heel getal? Vermenigvuldig dan alleen de teller. De noemer blijft gelijk. Vereenvoudig daarna, of schrijf als gemengd getal. Bij een gemengd getal maak je eerst één breuk.',
  voorbeeld: 'Je neemt 4 keer 2 3/5 liter. Hoeveel liter is dat?',
  stappen: [
   'Maak van 2 3/5 één breuk. Snijd daarvoor de hele liters in vijfden.',
   '2 × 5 + 3 = 13 stukken van 1/5. Dus 2 3/5 = 13/5.',
   'Neem dat 4 keer: 4 × 13 = 52 stukken. Dus 4 × 13/5 = 52/5. De stukken blijven vijfden.',
   'Maak weer hele liters: leg steeds 5 stukken bij elkaar.',
   'Je krijgt 10 hele liters en 2 stukken over. 52/5 = 10 2/5 liter.'
  ],
  valkuil: 'Vermenigvuldig de noemer niet ook. 2/5 × 3 is niet 6/15. Dat is gewoon 2/5.',
  oefenen: 'Je rekent een product uit of een verhaal met herhalen. Op hogere niveaus staat er een gemengd getal in.',
  toepassen: 'Je gebruikt 3/4 kopje melk per pannenkoek. Voor 6 pannenkoeken is dat 18/4 = 4 1/2 kopje.',
  herhalen: 'Bereken morgen 5 × 3/8 en 3 × 1 1/2.'
 },
 'rk.g.034': {
  titel: 'Breuken vermenigvuldigen',
  voorkennis: '2/3 × 3/4 betekent: 2/3 deel van 3/4.',
  uitleg: 'Vermenigvuldig teller met teller en noemer met noemer. Vereenvoudig daarna. Staat er een gemengd getal? Maak er eerst één breuk van.',
  voorbeeld: 'Bereken 2/3 × 3/4. Bereken ook 1 1/2 × 2/3.',
  stappen: [
   'Begin met 3/4. Verdeel het vak in 4 kolommen en kleur er 3.',
   'Neem daar 2/3 van. Snijd het vak in 3 rijen en neem er 2.',
   'Tel de oranje stukken: 2 × 3 = 6. Het hele vak heeft 3 × 4 = 12 stukken. Je krijgt 6/12.',
   'Schuif de stukken bij elkaar. Ze vullen precies de helft: 6/12 = 1/2.',
   'Nu 1 1/2 × 2/3. Maak van 1 1/2 eerst één breuk: 3/2.',
   'Snijd in 3 rijen en neem er 2. Dat zijn 3 × 2 = 6 stukken. In één hele passen 2 × 3 = 6 stukken, dus elk stuk is 1/6.',
   'Schuif de 6 stukken bij elkaar: 3/2 × 2/3 = 6/6 = 1.'
  ],
  valkuil: 'Bij een gemengd getal mag je niet alleen de breukdelen vermenigvuldigen. 1 1/2 × 2/3 is niet 1 + 1/2 × 2/3. Maak eerst een onechte breuk.',
  oefenen: 'Je rekent een product uit, soms met teller en noemer apart. Op hogere niveaus zijn het gemengde getallen.',
  toepassen: 'Een recept vraagt 3/4 kilo bloem. Je maakt 2/3 deel van het recept. Dat is 2/3 × 3/4 = 1/2 kilo.',
  herhalen: 'Bereken morgen 3/5 × 5/6 en 2 1/2 × 2/5.'
 },
 'rk.g.035': {
  titel: 'Breuken delen',
  voorkennis: 'Het omgekeerde van 1/8 is 8/1 = 8.',
  uitleg: 'Delen door een breuk is hetzelfde als vermenigvuldigen met het omgekeerde van die breuk. Draai dus de deler om. Bij gemengde getallen maak je eerst gewone breuken.',
  voorbeeld: 'Bereken 3/4 : 1/8.',
  stappen: [
   'Kijk eerst naar 1 hele. Daar past 1/8 precies 8 keer in. Het omgekeerde van 1/8 is 8.',
   'Je hebt geen hele, maar 3/4. Dan past het ook maar 3/4 deel van 8 keer. Dus 3/4 : 1/8 = 3/4 × 8.',
   '3/4 × 8 = 24/4 = 6. Tel maar na: 1/8 past 6 keer.',
   'Controle: leg de 6 stukken op 3/4. 6 × 1/8 = 6/8 = 3/4.'
  ],
  valkuil: 'Draai niet de eerste breuk om, maar de tweede. En vergeet niet van delen keer te maken.',
  oefenen: 'Je rekent een deling uit. Soms vul je eerst de omkeerfactor in. Op hogere niveaus staan er gemengde getallen.',
  toepassen: 'Hoeveel glazen van 1/4 liter vul je met 3 liter? 3 : 1/4 = 3 × 4 = 12 glazen.',
  herhalen: 'Bereken morgen 2 : 1/3 en 5/6 : 1/2.'
 },
 'rk.g.036': {
  titel: 'Decimale plaatswaarde',
  voorkennis: 'Rechts van de komma staan tienden, honderdsten en duizendsten.',
  uitleg: 'De plaats van een cijfer bepaalt de waarde. Het eerste cijfer na de komma zijn tienden, het tweede honderdsten, het derde duizendsten. Nullen achteraan veranderen de waarde niet: 7,5 = 7,50.',
  voorbeeld: 'Welke waarde heeft de 4 in 57,004?',
  stappen: [
   'Verdeel 1 hele in 10 stukken. Dat zijn tienden. Het eerste cijfer na de komma telt tienden: 0.',
   'Zoom in op één tiende en verdeel die weer in 10. Dat zijn honderdsten. Het tweede cijfer is ook 0.',
   'Zoom nog een keer in. Nu heb je duizendsten. De 4 staat op de derde plaats, dus hij telt duizendsten.',
   'De 4 is 4 duizendsten waard. Dat schrijf je als 0,004.'
  ],
  valkuil: 'Lees 57,004 niet als "57 komma 4". De nullen zijn belangrijk. Zonder nullen staat de 4 op een andere plaats.',
  oefenen: 'Je geeft de waarde van een cijfer, je maakt een getal uit delen, of je kiest een getal dat even groot is.',
  toepassen: 'Een sprong van 4,05 meter is 4 meter en 5 centimeter. De 5 staat bij de honderdsten van een meter.',
  herhalen: 'Schrijf morgen 3 eenheden, 0 tienden en 7 honderdsten als kommagetal.'
 },
 'rk.g.037': {
  titel: 'Kommagetallen vergelijken en plaatsen',
  voorkennis: '0,5 = 0,50 = 0,500. Je mag nullen achteraan toevoegen.',
  uitleg: 'Vergelijk eerst de gehelen. Zijn die gelijk? Maak dan evenveel cijfers achter de komma en vergelijk van links naar rechts. Op een getallenlijn bereken je eerst hoe groot één stap is.',
  voorbeeld: 'Vul <, = of > in: 18,007 … 18,07.',
  stappen: [
   'Vergelijk eerst de helen. Die zijn gelijk: 18.',
   'Maak evenveel cijfers achter de komma. 18,07 is even groot als 18,070.',
   'Achter de komma staan nu duizendsten. Het zijn er 7 en 70.',
   '7 duizendsten is minder dan 70 duizendsten. Dus 18,007 < 18,07.'
  ],
  valkuil: 'Meer cijfers achter de komma betekent niet een groter getal. 18,007 is kleiner dan 18,07.',
  oefenen: 'Je vergelijkt getallen, kiest het grootste, leest een getallenlijn af, bepaalt de stap of plaatst een getal. Op hogere niveaus is de stap 0,025 of kleiner.',
  toepassen: 'Bij een sportwedstrijd wint 9,58 seconden van 9,6 seconden, want 9,58 < 9,60.',
  herhalen: 'Zet morgen 0,4 ; 0,35 ; 0,405 van klein naar groot.'
 },
 'rk.g.038': {
  titel: 'Kommagetallen afronden',
  voorkennis: 'Bij afronden kijk je naar het cijfer direct rechts van de afrondplek.',
  uitleg: 'Zoek de plaats waarop je afrondt. Kijk naar het cijfer rechts ervan. Is dat 0 tot en met 4? Dan blijft het cijfer gelijk. Is het 5 tot en met 9? Dan gaat het cijfer 1 omhoog. Laat de cijfers daarna weg.',
  voorbeeld: 'Rond 48,9823 af op één decimaal.',
  stappen: [
   'Eén decimaal betekent: afronden op tienden. Daar staat een 9.',
   '48,98… ligt tussen 48,9 en 49,0. Naar welke kant ga je?',
   'Kijk naar het cijfer rechts van de 9. Dat is een 8. Je bent dus voorbij het midden en gaat omhoog.',
   'De 9 gaat 1 omhoog. 9 + 1 = 10 tienden, en dat is 1 hele erbij.',
   '48,9823 wordt 49,0. Laat de 0 staan, want er is om één decimaal gevraagd.'
  ],
  valkuil: 'Rond niet in stapjes af van achteren naar voren. Kijk alleen naar het cijfer direct rechts van de afrondplek.',
  oefenen: 'Je rondt af, je beoordeelt of iemand goed afrondde, of je zoekt het kleinste of grootste getal dat nog op een bepaalde uitkomst uitkomt. Bijvoorbeeld: het kleinste getal met twee decimalen dat 7,3 wordt is 7,25.',
  toepassen: 'Een tijd van 12,46 seconden rond je af op 12,5 seconden.',
  herhalen: 'Rond morgen 3,449 af op één en op twee decimalen. Waarom verschillen de uitkomsten?'
 },
 'rk.g.039': {
  titel: 'Kommagetallen optellen en aftrekken',
  voorkennis: 'Bij kommagetallen zet je de komma\'s onder elkaar.',
  uitleg: 'Zet komma onder komma. Vul lege plaatsen aan met nullen. Reken dan zoals met gehele getallen en zet de komma op dezelfde plek in het antwoord.',
  voorbeeld: 'Bereken 4,09 + 7,898.',
  stappen: [
   'Zet de getallen onder elkaar. Schuif tot de komma’s onder elkaar staan. Dan staan tienden onder tienden en honderdsten onder honderdsten.',
   '4,09 heeft geen duizendsten. Zet daar een nul: 4,090. Het getal blijft even groot.',
   'Tel op van rechts naar links. Duizendsten: 0 + 8 = 8.',
   'Honderdsten: 9 + 9 = 18.',
   'Tien honderdsten zijn samen 1 tiende. Schrijf 8 op en onthoud 1 bij de tienden.',
   'Tienden: 0 + 8 + 1 = 9.',
   'Eenheden: 4 + 7 = 11.',
   'Zet de komma op dezelfde plek. Het antwoord is 11,988.'
  ],
  valkuil: 'Zet de getallen niet rechts tegen elkaar. Dan staan tienden onder honderdsten.',
  oefenen: 'Je telt op, trekt af, zoekt een ontbrekend getal of rekent handig, zoals 6,999 + 4,348 = 7 + 4,348 − 0,001. Soms staat de som in een verhaal.',
  toepassen: 'Je koopt iets van 3,95 euro en iets van 2,50 euro. Samen 6,45 euro.',
  herhalen: 'Bereken morgen 10 − 3,45. Schrijf 10 eerst als 10,00.'
 },
 'rk.g.040': {
  titel: 'Kommagetallen vermenigvuldigen',
  voorkennis: '0,4 is 4 tienden. 8 × 4 tienden = 32 tienden = 3,2.',
  uitleg: 'Reken eerst zonder komma\'s. Tel daarna hoeveel cijfers er samen achter de komma staan in de getallen van de som. Zoveel cijfers zet je ook achter de komma in het antwoord. Schat altijd even of het antwoord past.',
  voorbeeld: 'Bereken 2,5 × 0,3.',
  stappen: [
   'Verdeel elke hele in 10 bij 10 hokjes. Eén hokje is dan een honderdste: 0,1 × 0,1 = 0,01.',
   '2,5 is 25 hokjes breed. 0,3 is 3 hokjes hoog.',
   'Reken zonder komma’s, in hokjes: 25 × 3 = 75 hokjes.',
   'Honderd hokjes zijn samen 1 hele. Je hebt 75 honderdsten, dus 0,75.',
   'Snelle regel: in de som staan samen 2 cijfers achter de komma, één in 2,5 en één in 0,3. In het antwoord dus ook 2.',
   'Controleer met een schatting. 0,3 is ongeveer een derde, en een derde van 2,5 is iets minder dan 1. 0,75 klopt.'
  ],
  valkuil: 'Keer een getal kleiner dan 1 maakt het kleiner. 8 × 0,4 is minder dan 8. Het antwoord is 3,2, niet 32.',
  oefenen: 'Je rekent een product uit, zoekt een ontbrekende factor, schat, of rekent in een verhaal. Geef de exacte uitkomst.',
  toepassen: 'Je koopt 1,5 kilo kaas van 12 euro per kilo. Dat is 18 euro.',
  herhalen: 'Bereken morgen 0,6 × 0,6 en 1,2 × 0,5. Schat eerst.'
 },
 'rk.g.041': {
  titel: 'Kommagetallen delen',
  voorkennis: 'Als je beide getallen van een deling met hetzelfde getal vermenigvuldigt, blijft de uitkomst gelijk.',
  uitleg: 'Maak de deler een heel getal. Schuif daarvoor de komma bij beide getallen evenveel plaatsen naar rechts. Deel daarna. Moet je afronden? Reken eerst één cijfer verder en rond dan pas af.',
  voorbeeld: 'Bereken 0,594 : 0,54.',
  stappen: [
   'Je deelt het makkelijkst door een heel getal. Schuif de komma van 0,54 twee plaatsen naar rechts. Dat is × 100. Je krijgt 54.',
   'Doe bij 0,594 precies hetzelfde: 59,4. Beide getallen zijn nu 100 keer zo groot, dus de uitkomst blijft gelijk.',
   'Kijk hoe vaak 54 in 59,4 past. Dat is 1 keer.',
   'Er blijft 59,4 − 54 = 5,4 over.',
   'Verdeel 54 in 10 stukken. Eén stuk is 5,4. Dat past precies in het gat: 0,1 keer.',
   'Samen 1 + 0,1 = 1,1. Dus 0,594 : 0,54 = 1,1. Controle: 1,1 × 0,54 = 0,594.'
  ],
  valkuil: 'Schuif de komma niet bij maar één van de getallen. Dan verandert de uitkomst.',
  oefenen: 'Je deelt exact, of je rondt af op een gevraagd aantal decimalen. Soms staat de deling in een verhaal.',
  toepassen: '26,4 liter sap verdeel je in porties van 8 liter: 26,4 : 8 = 3,3 porties.',
  herhalen: 'Bereken morgen 7,5 : 0,5 en 1,2 : 0,04.'
 },
 'rk.g.042': {
  titel: 'Vermenigvuldigen en delen door 10, 100 en 1000',
  voorkennis: 'Bij × 10 wordt elk cijfer tien keer zoveel waard. Het schuift één plaats naar links.',
  uitleg: 'Bij × 10, × 100 of × 1000 schuiven de cijfers 1, 2 of 3 plaatsen naar links. De komma lijkt naar rechts te gaan. Bij delen schuiven de cijfers naar rechts. Vul zo nodig nullen aan.',
  voorbeeld: 'Bereken 72,5 : 1000.',
  stappen: [
   'Delen door 1000 is drie keer delen door 10. Dat zijn drie plaatsen.',
   'Deel door 10. Elk cijfer schuift 1 plaats naar rechts: 7,25.',
   'Nog een keer door 10: 0,725. Vóór de komma zet je een nul.',
   'En nog een keer: 0,0725. De lege plek bij de tienden krijgt ook een nul.',
   'Controle: bij × 1000 schuiven de cijfers drie plaatsen terug. 0,0725 × 1000 = 72,5.'
  ],
  valkuil: 'Bij delen door 1000 zet je geen nullen achter het getal. 72,5 : 1000 is niet 72 500. Dat wordt kleiner, niet groter.',
  oefenen: 'Je vermenigvuldigt, deelt, zoekt de ontbrekende factor, of je zegt naar welke plaats een cijfer schuift.',
  toepassen: '1 liter = 1000 ml. 0,75 liter is dus 750 ml.',
  herhalen: 'Reken morgen 3,6 om naar honderdvoud en naar een duizendste deel.'
 },
 'rk.g.043': {
  titel: 'Breuk en kommagetal verbinden',
  voorkennis: '0,3 is 3 tienden: 3/10. 0,12 is 12 honderdsten: 12/100.',
  uitleg: 'Van breuk naar kommagetal: maak een noemer van 10, 100 of 1000, of deel de teller door de noemer. Van kommagetal naar breuk: schrijf het als tienden of honderdsten en vereenvoudig.',
  voorbeeld: 'Zet 3/25 om naar een kommagetal. Schrijf 0,12 als eenvoudige breuk.',
  stappen: [
   '3/25 betekent: 3 van de 25 vakjes.',
   'Voor een kommagetal wil je honderdsten. Verdeel elk vakje in 4. Dan zijn het 25 × 4 = 100 hokjes.',
   'Van de 3 gekleurde vakjes krijg je 3 × 4 = 12 hokjes. Dus 3/25 = 12/100.',
   '12 honderdsten schrijf je als 0,12.',
   'Andersom: 0,12 = 12/100. Voeg steeds 4 hokjes samen, dus deel door 4: 3/25.'
  ],
  valkuil: '3/25 is niet 3,25 of 0,325. Een breuk is een deling: 3 : 25.',
  oefenen: 'Je zet om in beide richtingen, vult een ontbrekende teller in, of je benadert een breuk zoals 1/6 ≈ 0,17.',
  toepassen: 'Een kwart van de prijs is 1/4 = 0,25 = 25%.',
  herhalen: 'Zet morgen 1/8, 3/5 en 7/20 om naar kommagetallen.'
 },
 'rk.g.044': {
  titel: 'Negatieve getallen vergelijken',
  voorkennis: 'Getallen onder nul hebben een minteken: −5 is 5 onder nul.',
  uitleg: 'Op een getallenlijn liggen negatieve getallen links van 0. Hoe verder naar links, hoe kleiner. −6 is dus kleiner dan −5. De afstand tot nul is het getal zonder minteken.',
  voorbeeld: 'Zet −6, 6, 4 en −5 van klein naar groot.',
  stappen: [
   'Kijk eerst naar nul. Negatieve getallen liggen links van 0, positieve getallen rechts.',
   '−6 is 6 stappen naar links.',
   '−5 is maar 5 stappen naar links. −6 ligt dus verder links en is kleiner.',
   '4 en 6 liggen rechts van nul. 6 ligt het verst naar rechts.',
   'Lees de lijn van links naar rechts. Van klein naar groot: −6, −5, 4, 6.'
  ],
  valkuil: '−6 is niet groter dan −5, ook al is 6 groter dan 5. Onder nul draait het om.',
  oefenen: 'Je leest een getal af op een getallenlijn, je ordent getallen, of je geeft de afstand tot nul.',
  toepassen: 'Bij −6 °C is het kouder dan bij −5 °C.',
  herhalen: 'Zet morgen vijf temperaturen van een winterweek in volgorde.'
 },
 'rk.g.045': {
  titel: 'Optellen en aftrekken met negatieve getallen',
  voorkennis: 'Optellen is naar rechts op de getallenlijn. Aftrekken is naar links.',
  uitleg: 'Plus een negatief getal is hetzelfde als min: −6 + (−2) = −6 − 2. Min een negatief getal is hetzelfde als plus: −6 − (−2) = −6 + 2. Gebruik daarna de getallenlijn.',
  voorbeeld: 'Bereken −6 − (−2).',
  stappen: [
   'Leg −6 neer als 6 fiches van −1.',
   '− (−2) betekent: haal twee fiches van −1 weg.',
   'Er blijven 4 fiches van −1 over. Dat is −4. Dat is meer dan −6, want er ging iets negatiefs weg.',
   'Iets negatiefs weghalen is hetzelfde als erbij doen. Dus min een negatief getal wordt plus: −6 + 2.',
   'Controleer op de getallenlijn. Begin bij −6 en ga 2 stappen naar rechts.',
   'Je komt uit bij −4. Dus −6 − (−2) = −6 + 2 = −4.'
  ],
  valkuil: '−6 − (−2) is niet −8. Twee mintekens achter elkaar worden plus.',
  oefenen: 'Je telt op en trekt af met negatieve getallen. Op hogere niveaus zijn beide getallen negatief.',
  toepassen: 'Het is −3 °C en het wordt 5 graden warmer: −3 + 5 = 2 °C.',
  herhalen: 'Bereken morgen 4 − 9, −4 − 9 en −4 − (−9).'
 },
 'rk.g.046': {
  titel: 'Vermenigvuldigen en delen met negatieve getallen',
  voorkennis: '3 × 4 = 12. Bij negatieve getallen reken je hetzelfde, maar je let op het teken.',
  uitleg: 'Reken eerst zonder mintekens. Bepaal dan het teken. Zijn de tekens gelijk? Dan is de uitkomst positief. Zijn ze verschillend? Dan is de uitkomst negatief. Keer 0 of 0 delen geeft 0.',
  voorbeeld: 'Bereken −8 × 4 en −32 ÷ (−4).',
  stappen: [
   '−8 is een sprong van 8 naar links.',
   'Doe die sprong 4 keer. 8 × 4 = 32, en je gaat steeds naar links.',
   'Je komt uit op −32. De tekens zijn verschillend (één minteken), dus de uitkomst is negatief: −8 × 4 = −32.',
   'Nu −32 ÷ (−4). Dat betekent: hoeveel sprongen van −4 heb je nodig om bij −32 te komen?',
   'Tel de sprongen. 32 ÷ 4 = 8.',
   'Je telt 8 sprongen. Een aantal is gewoon positief. De tekens zijn gelijk (twee mintekens), dus −32 ÷ (−4) = 8.'
  ],
  valkuil: 'Het teken van het grootste getal beslist niet. Kijk alleen of de tekens gelijk of verschillend zijn.',
  oefenen: 'Je vermenigvuldigt en deelt met negatieve getallen. Op hogere niveaus reken je twee sommen, ook met 0.',
  toepassen: 'Je rekening gaat 4 keer 8 euro omlaag: 4 × −8 = −32 euro.',
  herhalen: 'Bereken morgen −5 × −5, 5 × −5 en −25 ÷ 5.'
 },
 'rk.g.047': {
  titel: 'Machten met gehele exponenten',
  voorkennis: '5² betekent 5 × 5. De 2 heet de exponent. In het lab staat 5^(2) voor 5².',
  uitleg: 'De exponent zegt hoe vaak je het grondtal met zichzelf vermenigvuldigt. 2⁵ = 2 × 2 × 2 × 2 × 2. Bij een grondtal ongelijk aan nul geeft exponent 0 de waarde 1. Een negatieve exponent keert de macht om: 2⁻³ = 1/2³ = 1/8. Bij een negatief grondtal telt het aantal mintekens. (−2)³ = −8 en (−2)⁴ = 16.',
  voorbeeld: 'Bereken 3⁴. Welke exponent hoort bij 6^? = 36?',
  stappen: [
   'De exponent is 4. Schrijf dus vier keer een 3 op: 3⁴ = 3 × 3 × 3 × 3.',
   'Begin met de eerste 3.',
   'Keer 3: je neemt alles 3 keer. 3 × 3 = 9.',
   'Weer keer 3: 9 × 3 = 27.',
   'En nog een keer: 27 × 3 = 81. Dus 3⁴ = 81. Het groeit steeds sneller.',
   'Nu 6 met een onbekende exponent. Met één 6 heb je nog maar 6, geen 36.',
   'Neem 6 rijen van 6: 6 × 6 = 36. Je gebruikt twee keer een 6, dus de exponent is 2.'
  ],
  valkuil: '3⁴ is niet 3 × 4 = 12. Het is 3 vier keer met zichzelf vermenigvuldigd.',
  oefenen: 'Je berekent een macht of zoekt de ontbrekende exponent. Een breuk mag als antwoord.',
  toepassen: 'Een kubus met ribben van 4 cm heeft een inhoud van 4³ = 64 cm³.',
  herhalen: 'Schrijf morgen de machten van 2 op tot 2¹⁰.'
 },
 'rk.g.048': {
  titel: 'Wortels berekenen en schatten',
  voorkennis: 'Een kwadraat is een getal keer zichzelf: 5² = 25. De wortel draait dat om: √25 = 5.',
  uitleg: 'Zoek welk getal keer zichzelf het getal onder het wortelteken geeft. Is het geen kwadraat? Zoek dan de kwadraten er net onder en net boven. De wortel ligt daartussen.',
  voorbeeld: 'Tussen welke twee hele getallen ligt √29?',
  stappen: [
   '√29 is de zijde van een vierkant van 29 hokjes. Probeer het met 5 rijen van 5.',
   '5² = 25. Er blijven 4 hokjes over. De zijde moet dus langer zijn dan 5.',
   'Probeer 6 rijen van 6. 6² = 36, dus je komt 7 hokjes te kort. De zijde is korter dan 6.',
   '29 ligt tussen 25 en 36. Dus √29 ligt tussen 5 en 6.'
  ],
  valkuil: '√29 is niet 29 : 2. Een wortel is geen helft.',
  oefenen: 'Je berekent de wortel van een kwadraat, zoals √289 = 17, of je geeft twee hele getallen waar de wortel tussen ligt.',
  toepassen: 'Een vierkant tegelvloer is 49 m². Elke zijde is √49 = 7 m.',
  herhalen: 'Leer morgen de kwadraten van 11 tot en met 20 uit je hoofd.'
 },
 'rk.g.049': {
  titel: 'Grote en kleine getallen noteren',
  voorkennis: '1 miljoen = 1 000 000 (zes nullen). 1 miljard = 1 000 000 000 (negen nullen). In het lab staat 10^(5) voor 10⁵.',
  uitleg: 'Bij × 10⁵ schuif je de komma 5 plaatsen naar rechts. Bij × 10⁻⁵ schuif je de komma 5 plaatsen naar links. Vul de lege plaatsen met nullen.',
  voorbeeld: 'Schrijf 1,89 miljoen en 1,89 × 10⁻⁵ als gewoon getal.',
  stappen: [
   'Een miljoen is een 1 met 6 nullen. De komma gaat dus 6 plaatsen naar rechts.',
   'De eerste 2 sprongen gaan over de 8 en de 9.',
   'Nog 4 sprongen. Daar staan geen cijfers. Vul die plekken met nullen.',
   '1,89 miljoen = 1 890 000. Er kwamen maar 4 nullen bij.',
   'Nu 1,89 × 10⁻⁵. De exponent is negatief, dus de komma gaat naar links: 5 plaatsen.',
   'De eerste sprong gaat over de 1. Vul de lege plekken met nullen, ook vóór de komma.',
   '1,89 × 10⁻⁵ = 0,0000189. Het is een heel klein getal.'
  ],
  valkuil: 'Tel niet alleen nullen achter 189. Bij 1,89 miljoen staan er al twee cijfers achter de komma. Daarom komen er nog maar 4 nullen bij.',
  oefenen: 'Je schrijft miljoenen en miljarden als gewoon getal, of getallen met een macht van tien.',
  toepassen: 'Nederland heeft ongeveer 18 miljoen inwoners: 18 000 000.',
  herhalen: 'Schrijf morgen 2,5 miljard en 4 × 10⁻³ als gewoon getal.'
 },
 'rk.g.051': {
  titel: 'Rekenwijze en hulpmiddel kiezen',
  voorkennis: 'Je kunt uit je hoofd rekenen, op papier, met een rekenmachine of door te schatten.',
  uitleg: 'Kies de aanpak die past bij de getallen en de vraag. Zijn de getallen handig? Reken dan uit je hoofd. Moet iemand je stappen nakijken? Gebruik papier. Heb je alleen ongeveer een antwoord nodig? Schat.',
  voorbeeld: 'Bereken 202 × 25. Welke aanpak past?',
  stappen: [
   'Kijk eerst naar de getallen. 202 ligt vlak bij 200. Splits er 2 af.',
   '100 × 25 = 2500. Dat neem je twee keer: 200 × 25 = 5000.',
   'Dan nog de 2 die je had afgesplitst: 2 × 25 = 50.',
   'Samen 5000 + 50 = 5050.',
   'Dat ging in een paar stappen, en het is exact. Uit je hoofd past hier dus het best.'
  ],
  valkuil: 'De rekenmachine is niet altijd het beste. Bij handige getallen ben je uit je hoofd vaak sneller. Als je stappen nodig hebt op papier, helpt de rekenmachine ook niet.',
  oefenen: 'Je kiest een passende aanpak bij een situatie, soms met de exacte uitkomst erbij.',
  toepassen: 'Bij de kassa wil je weten of 20 euro genoeg is. Een schatting is dan genoeg.',
  herhalen: 'Bedenk morgen bij 99 × 6, 347 × 28 en 1000 − 1 welke aanpak het snelst is.'
 },
 'rk.g.052': {
  titel: 'Rekenmachine-invoer en uitkomst controleren',
  voorkennis: 'Een rekenmachine volgt de bewerkingsvolgorde: eerst keer en delen, dan plus en min.',
  uitleg: 'Staat er een breukstreep met een som erboven of eronder? Zet die som dan tussen haakjes. Controleer de uitkomst altijd met een schatting.',
  voorbeeld: 'Bereken (29 + 7) gedeeld door 3 met de rekenmachine. De rekenmachine geeft 13. Klopt dat?',
  stappen: [
   'De breukstreep deelt alles wat erboven staat. Zet dat tussen haakjes: ( 29 + 7 ) ÷ 3.',
   'Controleer het zelf. Eerst wat tussen haakjes staat: 29 + 7 = 36.',
   'Verdeel de 36 in 3 gelijke groepen: 36 ÷ 3 = 12.',
   'De rekenmachine gaf 13. Maar 3 × 13 = 39. Je hebt er 36, dus 13 klopt niet. Misschien is er een toets verkeerd ingedrukt.',
   'Vergeet je de haakjes? Dan deelt de machine alleen de 7: 29 + 7 ÷ 3 is ongeveer 31,3.'
  ],
  valkuil: 'Vergeet de haakjes niet bij een breukstreep. Anders deelt de rekenmachine alleen het laatste getal.',
  oefenen: 'Je kiest de juiste invoer bij een breuk, of je controleert een uitkomst van de rekenmachine en geeft de goede uitkomst.',
  toepassen: 'Het gemiddelde van 7, 8 en 9 tik je in als (7 + 8 + 9) ÷ 3 = 8.',
  herhalen: 'Bedenk morgen een som waarbij je zonder haakjes een ander antwoord krijgt. Probeer het met je rekenmachine.'
 },
 'rk.g.053': {
  titel: 'Afronden in een situatie',
  voorkennis: 'Afronden op centen is twee decimalen. Op decimeters is één decimaal bij meters.',
  uitleg: 'De situatie bepaalt hoe je afrondt. Bij geld rond je af op centen. Bij een meting noteer je zo nauwkeurig als gevraagd. Bij een veilige grens rond je altijd naar de veilige kant af, ook als je normaal naar boven zou afronden.',
  voorbeeld: 'Op een plank mag maximaal 20,8 kg. Op het bord mag alleen een heel aantal kg. Wat zet je op het bord?',
  stappen: [
   'Gewoon afronden geeft 21, want 20,8 ligt het dichtst bij 21.',
   'Maar 21 kg is meer dan 20,8 kg. Dan is de plank te zwaar beladen.',
   'Ga naar de veilige kant: naar beneden. 20 kg mag wel.',
   'Zet dus 20 kg op het bord. Bij een grens kiest de situatie hoe je afrondt.'
  ],
  valkuil: 'Rond bij een grens niet zomaar af volgens de regel. Kijk welke kant veilig is.',
  oefenen: 'Je rondt af bij geld, bij metingen of bij een veiligheidsgrens.',
  toepassen: 'Een prijsberekening van 20,883 euro komt op de bon als 20,88 euro.',
  herhalen: 'Bedenk morgen een situatie waarin je altijd naar boven moet afronden, zoals het aantal tafels voor een feest.'
 },
 'rk.g.054': {
  titel: 'Eerlijk verdelen met een breuk als uitkomst',
  voorkennis: 'Een breukstreep kun je lezen als delen: 3/8 = 3 : 8.',
  uitleg: 'Verdeel je hele dingen eerlijk over een groep? Dan krijgt iedereen aantal dingen / aantal personen. Is het aantal dingen groter dan het aantal personen? Dan krijgt ieder meer dan één heel.',
  voorbeeld: 'Verdeel 3 repen eerlijk over 8 leerlingen. Hoeveel reep krijgt ieder?',
  stappen: [
   'Snijd elke reep in 8 gelijke stukken. Er zijn 8 leerlingen.',
   'Verdeel de eerste reep. Iedereen krijgt 1 stuk.',
   'Verdeel de tweede reep. Iedereen heeft nu 2 stukken.',
   'Verdeel de derde reep. Iedereen heeft nu 3 stukken.',
   'Leg de 3 stukken van één leerling in een hele reep. Dat is 3/8 reep.',
   'Controle: 8 leerlingen × 3/8 = 24/8 = 3 repen.'
  ],
  valkuil: 'Draai de breuk niet om. 8/3 zou betekenen dat ieder meer dan twee repen krijgt, en dat kan niet met 3 repen voor 8 leerlingen.',
  oefenen: 'Je verdeelt repen eerlijk en schrijft de breuk op. Op hogere niveaus verandert het aantal repen en verdeel je opnieuw.',
  toepassen: '10 pizza\'s voor 7 kinderen: ieder krijgt 10/7 = 1 3/7 pizza.',
  herhalen: 'Verdeel morgen 5 koeken eerlijk over 4 mensen. Schrijf het antwoord als breuk en als gemengd getal.'
 }
};
