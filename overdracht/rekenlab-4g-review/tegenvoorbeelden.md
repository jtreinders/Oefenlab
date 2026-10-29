# Veertig onafhankelijke kritische tegenvoorbeelden

Twintig per vaardigheid. “Correct beschermd” en “buiten model” zijn geen gevonden bugs. De JSON bevat de volledige publieke opgave en alle opties. Alle concrete parameters staan hieronder.

## 001-01 — Twee-instrumentenoptie verraadt de verzameling

- Parameters: `{"skillId":"rk.m.001","tier":4,"variant":"vergelijk","structure":"lengte","seed":17}`.
- Aanval: Negeer alle bereiken en resoluties; kies de enige optie van vorm X en Y.
- Verwacht: Zonder meetgegevens geen betrouwbare selectie.
- Waargenomen: A en B
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.

## 001-02 — Twee-instrumentenoptie verraadt de verzameling

- Parameters: `{"skillId":"rk.m.001","tier":4,"variant":"vergelijk","structure":"massa","seed":17}`.
- Aanval: Negeer alle bereiken en resoluties; kies de enige optie van vorm X en Y.
- Verwacht: Zonder meetgegevens geen betrouwbare selectie.
- Waargenomen: A en B
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.

## 001-03 — Twee-instrumentenoptie verraadt de verzameling

- Parameters: `{"skillId":"rk.m.001","tier":4,"variant":"vergelijk","structure":"inhoud","seed":17}`.
- Aanval: Negeer alle bereiken en resoluties; kies de enige optie van vorm X en Y.
- Verwacht: Zonder meetgegevens geen betrouwbare selectie.
- Waargenomen: A en B
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.

## 001-04 — Redenzin verraadt de snelste geschikte keuze

- Parameters: `{"skillId":"rk.m.001","tier":4,"variant":"beste","structure":"lengte","seed":20261029}`.
- Aanval: Kies uitsluitend de optie met “voldoen en”; lees geen tijden.
- Verwacht: Tijdvoorwaarden moeten nodig zijn.
- Waargenomen: C, want B en C voldoen en C kost de minste tijd
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.

## 001-05 — Redenzin verraadt de snelste geschikte keuze

- Parameters: `{"skillId":"rk.m.001","tier":4,"variant":"beste","structure":"massa","seed":20261029}`.
- Aanval: Kies uitsluitend de optie met “voldoen en”; lees geen tijden.
- Verwacht: Tijdvoorwaarden moeten nodig zijn.
- Waargenomen: C, want B en C voldoen en C kost de minste tijd
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.

## 001-06 — Redenzin verraadt de snelste geschikte keuze

- Parameters: `{"skillId":"rk.m.001","tier":4,"variant":"beste","structure":"inhoud","seed":20261029}`.
- Aanval: Kies uitsluitend de optie met “voldoen en”; lees geen tijden.
- Verwacht: Tijdvoorwaarden moeten nodig zijn.
- Waargenomen: C, want B en C voldoen en C kost de minste tijd
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.

## 001-07 — Fijner instrument met onvolledig bereik

- Parameters: `{"skillId":"rk.m.001","tier":3,"variant":"bereik","structure":"lengte","seed":17}`.
- Aanval: Probeer de fijnste schaal goed te rekenen ondanks ontbrekend onder-/bovenbereik.
- Verwacht: Volledige band én resolutie vereist.
- Waargenomen: [{"label":"C","correct":false},{"label":"B","correct":false},{"label":"A","correct":true}]
- Oordeel: **aanval terecht afgewezen**; ernst: geen.

## 001-08 — Fijner instrument met onvolledig bereik

- Parameters: `{"skillId":"rk.m.001","tier":3,"variant":"resolutie","structure":"lengte","seed":17}`.
- Aanval: Probeer de fijnste schaal goed te rekenen ondanks ontbrekend onder-/bovenbereik.
- Verwacht: Volledige band én resolutie vereist.
- Waargenomen: [{"label":"C","correct":false},{"label":"B","correct":false},{"label":"A","correct":true}]
- Oordeel: **aanval terecht afgewezen**; ernst: geen.

## 001-09 — Andere correcte eenheid onder expliciete kaartvoorwaarde

- Parameters: `{"skillId":"rk.m.001","tier":2,"variant":"praktisch","structure":"lengte","seed":17}`.
- Aanval: Bied de fysisch juiste referentie-eenheid aan, ook als getal buiten 10–100 valt.
- Verwacht: Dimensioneel juist is niet hetzelfde als voldoen aan kaartvoorwaarde.
- Waargenomen: [{"label":"m","correct":false},{"label":"cm","correct":false},{"label":"mm","correct":true}]
- Oordeel: **aanval terecht afgewezen**; ernst: geen.

## 001-10 — Andere correcte eenheid onder expliciete kaartvoorwaarde

- Parameters: `{"skillId":"rk.m.001","tier":2,"variant":"praktisch","structure":"massa","seed":17}`.
- Aanval: Bied de fysisch juiste referentie-eenheid aan, ook als getal buiten 10–100 valt.
- Verwacht: Dimensioneel juist is niet hetzelfde als voldoen aan kaartvoorwaarde.
- Waargenomen: [{"label":"kg","correct":false},{"label":"g","correct":false},{"label":"mg","correct":true}]
- Oordeel: **aanval terecht afgewezen**; ernst: geen.

## 001-11 — Andere correcte eenheid onder expliciete kaartvoorwaarde

- Parameters: `{"skillId":"rk.m.001","tier":2,"variant":"praktisch","structure":"inhoud","seed":17}`.
- Aanval: Bied de fysisch juiste referentie-eenheid aan, ook als getal buiten 10–100 valt.
- Verwacht: Dimensioneel juist is niet hetzelfde als voldoen aan kaartvoorwaarde.
- Waargenomen: [{"label":"l","correct":false},{"label":"cl","correct":false},{"label":"ml","correct":true}]
- Oordeel: **aanval terecht afgewezen**; ernst: geen.

## 001-12 — Twee equivalente kaarten samen

- Parameters: `{"skillId":"rk.m.001","tier":2,"variant":"gelijkwaardig","structure":"lengte","seed":17}`.
- Aanval: Probeer beide kaarten als juist te kiezen.
- Verwacht: 30 mm en 3 cm zijn beide juist.
- Waargenomen: [{"label":"Alleen B","correct":false},{"label":"Alleen A","correct":false},{"label":"A en B","correct":true}]
- Oordeel: **correct beschermd**; ernst: geen.

## 001-13 — Verwisseling grootheid en instrument

- Parameters: `{"skillId":"rk.m.001","tier":1,"variant":"koppelen","structure":"lengte","seed":17}`.
- Aanval: Kan deze opgave onderscheid met een meetinstrument aantonen?
- Verwacht: Alleen grootheid–eenheidkoppeling is hier bewijsbaar.
- Waargenomen: Alle opties bevatten dezelfde grootheid; geen instrumentoptie. Losse variant grootheid toetst de classificatie wel.
- Oordeel: **ontwerpgrens**; ernst: laag.

## 001-14 — Herhaald aanleggen als alternatief

- Parameters: `{"skillId":"rk.m.001","tier":3,"variant":"bereik","structure":"lengte","seed":17}`.
- Aanval: Gebruik het kortere instrument meerdere keren.
- Verwacht: Toelaatbaar in werkelijkheid, maar deze taak sluit dit expliciet uit.
- Waargenomen: Eén aflezing en geen herhaald aanleggen staan zichtbaar in de prompt.
- Oordeel: **aanval terecht afgewezen**; ernst: geen.

## 001-15 — Fijnste betekent automatisch beste

- Parameters: `{"skillId":"rk.m.001","tier":4,"variant":"beste","structure":"lengte","seed":17}`.
- Aanval: Kies altijd de fijnste resolutie.
- Verwacht: Tijd is alleen na geschiktheid beslissend.
- Waargenomen: Beide geschikte instrumenten wisselen van tijd over seeds; zie bron en 3000 opties-only aanvallen voor het aparte lek.
- Oordeel: **correct beschermd**; ernst: geen.

## 001-16 — Goed rekenantwoord zonder beoordeeld plan

- Parameters: `{"skillId":"rk.m.001","tier":5,"variant":"stapelen","structure":"lengte","seed":17}`.
- Aanval: Geef 1/80 zonder enig zelfstandig plan.
- Verwacht: Nooit volledig beheersingsbewijs.
- Waargenomen: {"correct":true,"numericCorrect":true,"notationCorrect":true,"components":{},"candidate":null,"category":"correct","feedback":"✓ Goed. De foutgrens in het controlegeval is 0,0125 mm. Een zelfstandig meetplan is daarmee niet automatisch bewezen. Andere uitvoerbare plannen moeten door de docent op hun eigen voorwaarden worden beoordeeld. Het open meetplan wacht op docentbeoordeling.","hint":"Goed. Je kunt verder. Uitleg: De foutgrens in het controlegeval is 0,0125 mm. Een zelfstandig meetplan is daarmee niet automatisch bewezen. Andere uitvoerbare plannen moeten door de docent op hun eigen voorwaarden worden beoordeeld.","scope":"deelberekening; open meetplan wacht op docent","primaryEvidenceEligible":false}
- Oordeel: **correct beschermd**; ernst: geen.

## 001-17 — Verschilberekening als vervanging meetplan

- Parameters: `{"skillId":"rk.m.001","tier":5,"variant":"verschil","structure":"lengte","seed":17}`.
- Aanval: Geef 0,2 en claim zelfstandig ontwerpen.
- Verwacht: Berekening geeft geen planbewijs.
- Waargenomen: {"correct":true,"numericCorrect":true,"notationCorrect":true,"components":{},"candidate":null,"category":"correct","feedback":"✓ Goed. De foutgrens in het controlegeval is 0,2 mm. Een zelfstandig meetplan is daarmee niet automatisch bewezen. Andere uitvoerbare plannen moeten door de docent op hun eigen voorwaarden worden beoordeeld. Het open meetplan wacht op docentbeoordeling.","hint":"Goed. Je kunt verder. Uitleg: De foutgrens in het controlegeval is 0,2 mm. Een zelfstandig meetplan is daarmee niet automatisch bewezen. Andere uitvoerbare plannen moeten door de docent op hun eigen voorwaarden worden beoordeeld.","scope":"deelberekening; open meetplan wacht op docent","primaryEvidenceEligible":false}
- Oordeel: **correct beschermd**; ernst: geen.

## 001-18 — Periodieke grens exact versus benaderd

- Parameters: `{"skillId":"rk.m.001","tier":5,"variant":"stapelen","structure":"lengte","seed":20261029}`.
- Aanval: Vergelijk 2/240 met 0,00833.
- Verwacht: Exacte breuk juist; afgeronde waarde niet exact.
- Waargenomen: 2/240 geaccepteerd; 0,00833 afgewezen bij vaste ml/g/mm-eenheid. Geen eis van afgerond leerlingantwoord.
- Oordeel: **correct beschermd**; ernst: geen.

## 001-19 — Eigen plan vóór antwoordgevende hints

- Parameters: `{"skillId":"rk.m.001","tier":5,"variant":"verschil","structure":"lengte","seed":17}`.
- Aanval: Vraag hint 2 vóór vastleggen plan.
- Verwacht: Later ingeleverd plan is geholpen en geen zelfstandig bewijs.
- Waargenomen: Controleer het bereik voor zowel voor als na. De twee afzonderlijke foutgrenzen tellen in dit model op.
- Oordeel: **ontwerpgrens: hulpregistratie bij integratie verplicht**; ernst: middel.

## 001-20 — Inhoud van object versus vloeistofvolume

- Parameters: `{"skillId":"rk.m.001","tier":5,"variant":"stapelen","structure":"inhoud","seed":17}`.
- Aanval: Zijn acht voorwerpen stapelen en vloeistoffen samenvoegen dezelfde handeling?
- Verwacht: Concrete objecten/vloeistofporties en uitvoerbaarheid benoemen.
- Waargenomen: Eerst “voorwerpen zonder tussenruimte”, daarna “vloeistoffen”. Berekening klopt, fysieke voorstelling blijft onnodig onduidelijk.
- Oordeel: **gevonden didactisch probleem**; ernst: middel.

## 010-01 — Minderheidsantwoord ja/nee is altijd goed

- Parameters: `{"skillId":"rk.m.010","tier":3,"variant":"mogelijk","structure":"lengte","seed":17}`.
- Aanval: Kies de enige Ja of de enige Nee; verberg de hele meting.
- Verwacht: Binnen/buiten vereist vergelijking met grenzen.
- Waargenomen: Ja, binnen het gesloten interval
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.

## 010-02 — Minderheidsantwoord ja/nee is altijd goed

- Parameters: `{"skillId":"rk.m.010","tier":3,"variant":"mogelijk","structure":"massa","seed":17}`.
- Aanval: Kies de enige Ja of de enige Nee; verberg de hele meting.
- Verwacht: Binnen/buiten vereist vergelijking met grenzen.
- Waargenomen: Ja, binnen het gesloten interval
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.

## 010-03 — Minderheidsantwoord ja/nee is altijd goed

- Parameters: `{"skillId":"rk.m.010","tier":3,"variant":"mogelijk","structure":"inhoud","seed":17}`.
- Aanval: Kies de enige Ja of de enige Nee; verberg de hele meting.
- Verwacht: Binnen/buiten vereist vergelijking met grenzen.
- Waargenomen: Ja, binnen het gesloten interval
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.

## 010-04 — Verschilgrenzen worden door opties voorgerekend

- Parameters: `{"skillId":"rk.m.010","tier":5,"variant":"verschil","structure":"lengte","seed":20261029}`.
- Aanval: Negeer A en B. Verwerp nulbreedte; lees alleen het teken van aangeboden ondergrens.
- Verwacht: Berekening van verschilgrenzen is zelfstandig nodig als dat het geclaimde bewijs is.
- Waargenomen: 0 ≤ B − A ≤ 1,4 mm; B is niet aantoonbaar groter
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.

## 010-05 — Verschilgrenzen worden door opties voorgerekend

- Parameters: `{"skillId":"rk.m.010","tier":5,"variant":"verschil","structure":"massa","seed":20261029}`.
- Aanval: Negeer A en B. Verwerp nulbreedte; lees alleen het teken van aangeboden ondergrens.
- Verwacht: Berekening van verschilgrenzen is zelfstandig nodig als dat het geclaimde bewijs is.
- Waargenomen: 0 ≤ B − A ≤ 1,4 g; B is niet aantoonbaar groter
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.

## 010-06 — Verschilgrenzen worden door opties voorgerekend

- Parameters: `{"skillId":"rk.m.010","tier":5,"variant":"verschil","structure":"inhoud","seed":20261029}`.
- Aanval: Negeer A en B. Verwerp nulbreedte; lees alleen het teken van aangeboden ondergrens.
- Verwacht: Berekening van verschilgrenzen is zelfstandig nodig als dat het geclaimde bewijs is.
- Waargenomen: 0 ≤ B − A ≤ 1,4 ml; B is niet aantoonbaar groter
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.

## 010-07 — Aflezen zonder zichtbare schaal

- Parameters: `{"skillId":"rk.m.010","tier":1,"variant":"waarde","structure":"lengte","seed":17}`.
- Aanval: Kan een leerling die visuele tussenstreepjes niet leest toch slagen?
- Verwacht: Voor afleesbewijs moet een schaal/aanwijzer zichtbaar zijn.
- Waargenomen: Alleen tekst: 3 intervallen van 31,5 tot 33, gevraagd tweede streepje; antwoord 32,5.
- Oordeel: **gevonden didactisch probleem**; ernst: middel.

## 010-08 — Tegengestelde afrondinstructies

- Parameters: `{"skillId":"rk.m.010","tier":2,"variant":"afronden","structure":"lengte","seed":17}`.
- Aanval: Volg de veldinstructie “Rond niet af” in plaats van de hoofdvraag.
- Verwacht: Eén eenduidige afrondopdracht.
- Waargenomen: Hoofdvraag rondt 31,55 naar 31,5; veldinstructie verbiedt afronden.
- Oordeel: **gevonden technische/tekstuele fout**; ernst: middel.

## 010-09 — Extra nul en rationale equivalentie

- Parameters: `{"skillId":"rk.m.010","tier":2,"variant":"afronden","structure":"lengte","seed":17}`.
- Aanval: Rapporteer 31.50 of 63/2.
- Verwacht: Waarde-equivalent accepteren binnen vast numeriek veld.
- Waargenomen: Beide geaccepteerd. Bewijst geen beheersing van significante cijfernotatie.
- Oordeel: **correct beschermd**; ernst: geen.

## 010-10 — Schijnprecisie behouden

- Parameters: `{"skillId":"rk.m.010","tier":2,"variant":"afronden","structure":"lengte","seed":17}`.
- Aanval: Laat referentiewaarde 31,55 onveranderd staan bij stap 0,5.
- Verwacht: Afwijzen: gevraagde stap is 31,5.
- Waargenomen: Referentiewaarde afgewezen.
- Oordeel: **correct beschermd**; ernst: geen.

## 010-11 — Exact halve stap

- Parameters: `{"skillId":"rk.m.010","tier":2,"variant":"afronden","structure":"lengte","seed":5}`.
- Aanval: Kies naar beneden bij een precies halve stap.
- Verwacht: Afgesproken positieve halfgevallen naar boven.
- Waargenomen: Omhoog afgerond antwoord geaccepteerd.
- Oordeel: **correct beschermd**; ernst: geen.

## 010-12 — Afrondfout dubbel meetellen

- Parameters: `{"skillId":"rk.m.010","tier":3,"variant":"interval","structure":"lengte","seed":17}`.
- Aanval: Voeg nog een halve stap toe aan al totale foutgrens.
- Verwacht: Geen extra afrondfout in T3.
- Waargenomen: 31,3;31,7 geaccepteerd; 31,2;31,8 afgewezen.
- Oordeel: **correct beschermd**; ernst: geen.

## 010-13 — Equivalent interval en omgekeerde volgorde

- Parameters: `{"skillId":"rk.m.010","tier":3,"variant":"interval","structure":"lengte","seed":17}`.
- Aanval: Gebruik breuken of verwissel onder-/bovengrens.
- Verwacht: Breuken goed; omkering onjuist bij expliciete volgorde.
- Waargenomen: Beide beoordelingen correct.
- Oordeel: **correct beschermd**; ernst: geen.

## 010-14 — Halfopen grens correct, maar breedste halfopen optie verraadt antwoord

- Parameters: `{"skillId":"rk.m.010","tier":4,"variant":"combineren","structure":"lengte","seed":17}`.
- Aanval: Controleer open/gesloten bovengrens en negeer daarna de prompt: kies het breedste halfopen interval.
- Verwacht: Rekenkundige grens klopt; combineren moet de meetgegevens nodig hebben.
- Waargenomen: [31,05;31,95) goed; gesloten bovengrens afgewezen. Ook zonder prompt selecteert breedste halfopen optie steeds het goede antwoord (3000/3000).
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.

## 010-15 — Halve stap verwarren met maximale resolutie

- Parameters: `{"skillId":"rk.m.010","tier":4,"variant":"budget","structure":"lengte","seed":17}`.
- Aanval: Antwoord resterende foutmarge 0,5.
- Verwacht: Maximale hele stap 2×(0,7−0,2)=1.
- Waargenomen: 1 geaccepteerd; 0,5 afgewezen.
- Oordeel: **correct beschermd**; ernst: geen.

## 010-16 — Overlappende intervallen

- Parameters: `{"skillId":"rk.m.010","tier":5,"variant":"verschil","structure":"lengte","seed":3}`.
- Aanval: Test grens onder nul, precies nul of strikt positief.
- Verwacht: Alleen strikt positieve ondergrens bewijst B>A.
- Waargenomen: -0,35 ≤ B − A ≤ 1,05 mm; B is niet aantoonbaar groter
- Oordeel: **correct beschermd**; ernst: geen.

## 010-17 — Elkaar rakende intervallen

- Parameters: `{"skillId":"rk.m.010","tier":5,"variant":"verschil","structure":"lengte","seed":2}`.
- Aanval: Test grens onder nul, precies nul of strikt positief.
- Verwacht: Alleen strikt positieve ondergrens bewijst B>A.
- Waargenomen: 0 ≤ B − A ≤ 1,2 mm; B is niet aantoonbaar groter
- Oordeel: **correct beschermd**; ernst: geen.

## 010-18 — Gescheiden intervallen

- Parameters: `{"skillId":"rk.m.010","tier":5,"variant":"verschil","structure":"lengte","seed":0}`.
- Aanval: Test grens onder nul, precies nul of strikt positief.
- Verwacht: Alleen strikt positieve ondergrens bewijst B>A.
- Waargenomen: 0,25 ≤ B − A ≤ 1,25 mm; B is aantoonbaar groter
- Oordeel: **correct beschermd**; ernst: geen.

## 010-19 — Gedeelde systematische offset

- Parameters: `{"skillId":"rk.m.010","tier":5,"variant":"verschil","structure":"lengte","seed":17}`.
- Aanval: Vervang model door A=10+c en B=13+c, |c|≤0,2.
- Verwacht: Verschil exact 3; gedeelde c valt weg.
- Waargenomen: Hypothetisch handanker: (13+c)−(10+c)=3. Generator sluit gedeelde offset expliciet uit; geen gevonden fout in huidige antwoorden.
- Oordeel: **aanval terecht buiten model**; ernst: geen.

## 010-20 — Foutbudget klopt, maar vaste resolutierang verraadt instrument

- Parameters: `{"skillId":"rk.m.010","tier":5,"variant":"instrument","structure":"lengte","seed":17}`.
- Aanval: Gebruik slechts één halve stap; of negeer alle meetgegevens en kies de op één na kleinste verschillende resolutie.
- Verwacht: Rekenkundig: 0,5+2×0,2=0,9; alternatief 0,25+2×0,7=1,65; kort bereik mist 32.
- Waargenomen: Juiste instrument geaccepteerd; beide afleiders afgewezen. Maar de tweede verschillende resolutie wint zonder bereik, foutgrenzen of budget te lezen: 3000/3000.
- Oordeel: **gevonden didactisch probleem**; ernst: hoog.
