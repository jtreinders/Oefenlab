# Vier voetbalstijlen, losse Rekenhuis-proef

De bestaande groen-witte voetbalstijl is als FC Groningen uitgewerkt; sc
Heerenveen, Ajax en Feyenoord zijn nieuwe varianten. Sport & Stadion blijft
een aparte generieke stijl. De stadionbeelden zijn fictief: geen sponsornamen, echte stadionreconstructies
of clubclaims. In de Groningen-proef is het echte embleem aanwezig als afzonderlijk
gekozen wanddecoratie; er is niets gepubliceerd.

- Elke stijl heeft een eigen 2:1-gekalibreerde kamer, kijkraam, vloer en
  afwerking, bed, clubmat, ingelijste clubdecoratie en uniek accessoire (sjaalstandaard,
  Friese kist, display met rode middenbaan of rood-witte bank). Sommige
  meubels delen vormen en functies uit de eerder geteste sportproef.
- Negen voorwerpen inclusief de koopbare wanddecoratie. Stijleigen vloer, wand,
  raam en wanddecoratie apart te koop met proefmunten; het raam en de wand blijven
  vast. Normale meubels blijven draai- en verplaatsbaar.
- Elke clubstijl heeft in deze sessie zijn eigen meubels en proefsaldo.
  Beginopstelling zet alleen de geselecteerde stijl terug.
- Afspelen via een lokale HTTP-server vanuit de checkout-root:
  bronnen/rekenhuis/voetbalclubs-proef/index.html.
- `node bronnen/rekenhuis/voetbalclubs-proef/controleer-clubs.mjs`: vier stijlen,
  96 koopvolgordes, vaste raam/wandposities, spritevalidatie en ankers.
- Chrome: elk afzonderlijk raam vóór wanden, aankopen, voorraad/saldo,
  bed en extra voorwerp in vier standen, terugschakelen en reset.
- Alleen een privéproef, niets onder site/ en geen echte economie of opslag.

Kleurreferenties: [FC Groningen](https://www.fcgroningen.nl/wp-content/uploads/sites/7/2022/11/SpreekbeurtpakketFCGroningen.pdf#page=7),
[sc Heerenveen](https://www.sc-heerenveen.nl/nieuws/sc-heerenveen-presenteert-thusshirt-20262027-traditie-en-innovatie-hand-in-hand),
[Ajax](https://www.ajax.nl/artikelen/historie-van-het-ajax-shirt-wereldberoemd-rood-en-wit),
[Feyenoord](https://www.feyenoord.com/en/our-club/organisation/history).

## Herziening op 5 december

- Groningen: de koopbare rechterwand krijgt links en rechts wit en in het
  midden een brede groene baan (zoals het ruimtelijke patroon in de Ajax-proef).
  Linkerwand, raam, vloer en meubels blijven ongewijzigd. Het werkelijke
  clubembleem van FC Groningen in de afzonderlijke portretlijst is gebaseerd
  op het bestand bij de [Eredivisie-clubpagina](https://eredivisie.nl/competitie/clubs/fc-groningen/).
- Heerenveen: zeven grotere, rode pompeblêden in de witte banen van het
  gedrapeerde dekbed, het ingelijste shirt en de mat. Voor vorm en kleuren
  zie de clubreferentie hierboven. Bed-ankers zijn ongewijzigd.
- In Chrome embleem gekocht en verplaatst langs de eigen wand, een foute
  wand geweigerd, groene middenbaan alleen in Groningen; voor Heerenveen
  vier draaihoeken van bed en mat herhaald. Ajax en Feyenoord niet gewijzigd.
