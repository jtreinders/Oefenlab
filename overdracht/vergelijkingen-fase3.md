# Vergelijkingen oplossen — fase 3: inklemmen als proces

Werkkaart: **Ter controle**. Opdracht: ‘Ga verder met de volgende fase’, met toestemming voor de bewerkingen. Scope: de expliciet uitgestelde procescontrole bij inklemmen uit fase 1 en 2. Branch: `codex/vergelijkingen-fase3-inklemmen`. Geen merge of publicatie uitgevoerd.

## Resultaat en afbakening

Een nieuw, afzonderlijk onderdeel **Stap voor stap inklemmen** op K/T/H, met drie opgaven als doel. De leerling maakt eerst de vergelijking bij een bestaand verhaal. Daarna berekent de app een gekozen proefwaarde; de leerling beoordeelt de **uitkomst** als te laag, te hoog of precies goed. Hij vindt een onder- en bovengrens, maakt het interval minstens twee keer kleiner en controleert dan de exacte oplossing. De opdracht vermeldt deze procesvoorwaarde vooraf. Een juiste gok wordt erkend, maar voltooit alleen deze specifieke procesoefening nog niet.

Bestaande inklemoefeningen, grafieken, balansvisualisatie, navigatie, vormgeving en niveau-indeling blijven beschikbaar. Het nieuwe onderdeel gebruikt dezelfde verhaalgegevens als het bestaande inklemmen, inclusief dalende formules, en krijgt eigen voortgangs-ID `pk.proces`. Oude tellingen blijven behouden. Een eerder voltooide les kan door het extra onderdeel weer oefenwerk hebben; de behaalde tellingen worden niet gewist. Geen nieuwe tekenfunctionaliteit of andere fase toegevoegd.

## Procesregels en exacte berekening

- De twee grenzen zijn grenzen voor de **onbekende**, niet voor de uitkomst. Bij een negatieve richtingscoëfficiënt betekent een te hoge uitkomst dus een ondergrens.
- Pas na de juiste beoordeling verandert een grens. Fout beoordelen laat de proefwaarde openstaan en verandert het interval niet.
- Met één grens mag die alleen naar binnen opschuiven. Met twee grenzen mag alleen een strikt tussenliggende nieuwe proefwaarde verder. Herhaalde of ruimere grenzen leveren geen voortgang op.
- Het vinden van de tweede grens telt nog niet als verkleining. Elke volgende correct beoordeelde, niet-exacte proefwaarde binnen het interval levert één verkleining op.
- Exact goed vóór twee verkleiningen wordt als juist erkend, zonder af te ronden of verkleiningen te verdienen. Na twee verkleiningen is nog een exacte controle nodig.
- **Andere proefwaarde** annuleert alleen de openstaande berekening. **Stap terug** herstelt de vorige grenzen, teller en tabel; met een openstaande berekening annuleert hij die eerst. **Opnieuw** wist alleen het nog lopende proces. Reeds behaalde resultaten blijven bestaan.
- Alleen een voltooide processtap roept de bestaande voortgangsmotor aan. De nieuwe stap vergrendelt na afronding; de bestaande stap-identiteitscontrole blijft ook actief. Na drie foute beoordelingen kan de leerling het antwoord laten zien; zoals elders telt die opgave dan niet mee.

`klemproces.js` bevat het nieuwe model `makeKlemProcess` en de gebruikersstap `processKlemStep`. Alle procesvergelijkingen en formulewaarden worden met gehele BigInt-kruisproducten berekend. Alleen een exact gereduceerde, veilig representeerbare breuk keert terug naar de bestaande Q-weergave. Te grote of te precieze proefwaarden worden met uitleg afgewezen. Er is geen afrondingstolerantie. Nulcoëfficiënten (geen of oneindig veel oplossingen) worden expliciet uitgesloten. De bestaande parser blijft leidend voor komma, punt, breuk en gemengde breuk; ook niet-vereenvoudigde equivalente invoer is als proefwaarde toegestaan. Gedeelde rekenfuncties zijn niet gewijzigd of gecentraliseerd.

## Daadwerkelijk uitgevoerde controles

| Controle | Aantal | Geslaagd | Mislukt |
|---|---:|---:|---:|
| Nieuwe generator `G.klemProces`, exact proces en onafhankelijke referentie | 10.000 | 10.000 | 0 |
| Aanvullende exacte procesgevallen, positieve/negatieve/nul-/breukoplossingen | 10.000 | 10.000 | 0 |
| Brede generatorregressie, 50 typen/modi/niveaurijen | 500.000 | 500.000 | 0 |
| Zelf tekenen uit fase 2, aanvullende geometrieproeven | 20.000 | 20.000 | 0 |
| Volledig doorlopen DOM-opgaven | 972 | 972 | 0 |
| Gerichte browsercombinaties muis/toetsenbord/touch × K/T/H × stijgend/dalend | 18 | 18 | 0 |
| Algemene sitebrowsercontrole | 57 pagina’s | 57 | 0 fouten |

De DOM-regressie omvat 107 onderdelen en 26 iframe-koppelingen. De vijftien gerichte fase-1-regressies slagen eveneens. Vaste DOM-/grensgevallen in `fase3.cjs` slagen: onder meer foute beoordelingen, nog maar één grens, vroeg raden, herhaling en buitenintervalwaarden, negatieve breuk- en kommainvoer, exacte bijna-gelijkheid, snapshot-isolatie, undo/reset, ongeldige tekst, `1/0`, onveilige getallen en nulcoëfficiënten.

De nieuwe generatorrun bevat 6.712 stijgende en 3.288 dalende gevallen. De aanvullende 10.000 gevallen wisselen beide richtingen af. Wiskundige referenties gebruiken rechtstreeks opgebouwde BigInt-kruisproducten, onafhankelijk van de productie-evaluatie en productie-vergelijker. De browserreferentie gebruikt Python `Fraction`. Seeds: `0x20261020` voor de nieuwe procesproef, `0x19761983` voor de brede corpusproef, `0x20261019` voor de herhaalde tekenproef. De 10.000 nieuwe generatorgevallen in de brede corpusproef overlappen als type met de aparte procesproef; aantallen zijn uitgevoerde gevallen, geen claim van evenveel unieke oefentypen of browsersessies.

De brede corpusrun duurde ongeveer 45 seconden; de grootste gemeten controle van één opgave was circa 104 ms, inclusief onafhankelijke beoordeling en machinebelasting. Geen generatoruitzonderingen of vastlopers vastgesteld. De extra 20.000 procesgevallen duurden samen ongeveer 9,4 seconden. Exacte machineafhankelijke timings en resultaten per generator staan in de JSON-bestanden.

De browser controleert negatieve/decimale/breukinvoer, correcte richting, fout oordeel zonder grenswijziging, herhaling, grenzen, twee verkleiningen, annuleren, terugnemen, opnieuw, vroeg raden, getoond antwoord zonder score, dubbele callback, behoud van oude tellingen, herladen, invoerhoogte en geen horizontale overflow. Schermafbeeldingen van de mobiele werkbladen zijn bekeken: knoppen, tabel, breuken en invoer passen op 390 px. Geen JavaScript-fouten, externe verzoeken of 404’s in de gerichte proef.

Met geblokkeerde `localStorage` blijft de oefening volledig uitvoerbaar; resultaten worden dan niet bewaard en de telling blijft nul. Dit is het bestaande opslaggedrag. De aparte browserproef controleert voltooiing zonder fout, geen fictieve opgeslagen score.

`python3 tools/controleer.py`: **72 HTML-bestanden, alles in orde**. `tools/browsertest.py`: **57 pagina’s in orde**, uitgevoerd via een tijdelijke wrapper voor systeem-Chromium. Alleen twee bekende breedtewaarschuwingen in Schakelingenlab (567 en 615 px op 390 px), buiten deze scope; die bestanden zijn niet aangepast. De bronbuild is byte voor byte vergeleken met alle twaalf toepassingspagina’s. De balanspagina is ongewijzigd.

## Aangetroffen fouten en risico’s

Er is in deze fase geen nieuwe bewezen fout in de bestaande oefeningen vastgesteld of gerepareerd. De beschreven procesvoorwaarden zijn de gevraagde uitbreiding; de bestaande vrije inklemoefening blijft bewust vrij. De tests vonden tijdens hun opbouw drie onjuiste testaannames: na een foute beoordeling opnieuw een uitgeschakeld veld vullen, dezelfde voltooide URL als nieuwe navigatie behandelen, en opslag verwachten terwijl die geblokkeerd was. Deze testbediening/verwachtingen zijn gecorrigeerd. De definitieve browserrun is volledig opnieuw uitgevoerd en slaagt.

Bewezen blokkades: geen voor de nieuwe oefening. Tijdens de oplevering bleek de shell-GitHub-token ongeldig. De bestaande GitHub-connector had wel toegang; die is gebruikt voor actuele status en oplevering. Er zijn geen tokens in bestanden of rapporten gezet.

Resterende risico’s en grenzen:

- Touch is Chromium-emulatie, geen echte telefoon/tablet. Safari, Firefox en praktijkproeven met leerlingen zijn niet uitgevoerd.
- BigInt vraagt een moderne browser. De nieuwe procesroute is in Chromium getest; er is geen nieuwe browserondersteuningsmatrix opgesteld.
- Exacte maar te grote of te precieze breukuitkomsten worden bewust afgewezen met uitleg. Gewone leswaarden, negatieve waarden en breuken zijn getest.
- Voortgang bewaart alleen afgeronde opgaven, zoals voorheen. Een nog lopend interval gaat bij herladen of onderdeelwissel verloren.
- De didactische keuze is minstens twee **strikte** verkleiningen. Er is geen minimumbreedte of verplichte halvering, en geen claim dat de leerling de snelste strategie volgt.
- De eigenlijke berekening van de gekozen proefwaarde blijft zichtbaar door de app uitgevoerd; de leerling oefent hier vooral richting en intervalkeuze. Een extra eigen rekeninvoerstap is geen onderdeel van deze fase.
- Nieuwe procesvoorwaarden gelden alleen voor `proces`; bestaande vrije inklemroutes en de afzonderlijke Toetslab-bank zijn niet veranderd.

Gewenste uitbreidingen, niet uitgevoerd: feedback uit leerlinggebruik, aanvullende browsers en fysieke touchapparaten. Er is geen volgende fase zelfstandig gestart.

## Actuele GitHub-basis en afbakening

Gestart op `16226f2` (inclusief gemergde fase-2-PR #37 en Toetslab-PR #38). Vóór oplevering opnieuw gecontroleerd: `main` is `d72dc217c6b4545b4d35b7a7fea1bd8e70f8ccd3`, door PR #39 voor Toetslab Krachten. De GitHub-vergelijking toont uitsluitend zestien Toetslab-/bijbehorende overdrachtsbestanden; geen Vergelijkingen-bronnen, gegenereerde lespagina’s, ontwikkelafspraken of gedeelde componenten gewijzigd. De geteste relevante code is dus actueel. De op te leveren branch bouwt op deze nieuwste main en behoudt alle andere wijzigingen. De algemene sitebrowserrun hierboven betreft de lokale basis met de Vergelijkingen-wijzigingen; zij wordt niet als hercontrole van de nieuwe Krachten-bank geclaimd.

## Gewijzigde bestanden

- `bronnen/vergelijkingen/klemproces.js`: nieuw exact procesmodel en de bestaande-stijl invoerstap, inclusief undo/reset/annuleren.
- `gen.js`: `G.klemProces`, hergebruik van bestaande verhaalgegevens; `pk.js`: apart onderdeel op alle drie niveaus.
- `build2.py`: nieuwe procesbron in de build, voortgangsmetadata en korte uitleg; `extra.css`: beperkte invoer-/knopregels voor dit onderdeel.
- `site/wiskunde/vergelijkingen/`: elf opnieuw gebouwde HTML-bestanden. Tien lespagina’s bevatten de nieuwe gemeenschappelijke bron; de index bevat de extra voortgangsmetadata/CSS. `balansmethode.html` blijft identiek.
- `tests/fase1-generatoren.cjs`: nieuwe procesbron laden zodat de bestaande inventaris alle generatoren blijft uitvoeren.
- `tests/fase3.cjs`, `fase3-browser.py`, `FASE3-LEESMIJ.md`: reproduceerbare controles en uitvoerinstructies.
- `tests/fase3-resultaten.json`, `fase3-regressie-resultaten.json`, `fase3-browser-resultaten.json`, `fase3-zelf-tekenen-resultaten.json`: actuele resultaten; historische fase-1/2-resultaten behouden.
- `bronnen/vergelijkingen/LEESMIJ.md`, `overdracht/vergelijkingen-fase2.md` en dit rapport: bouwoverdracht en verwijzing naar het vervolg.

Geen wijzigingen aan andere labs, `tools/`, gedeelde sitebestanden of balansvisualisatie.

## Brede generatorresultaten

De volledige grote corpusproef hieronder test 10.000 gevallen per rij. Dit zijn directe generator-/antwoordcontroles, geen volledige browsersessies. Nieuwe custom procesbediening staat aanvullend hierboven.

| Generator / modus | Aantal | Geslaagd | Mislukt | Uitzonderingen |
|---|---:|---:|---:|---:|
| klopt | 10000 | 10000 | 0 | 0 |
| bedek | 10000 | 10000 | 0 | 0 |
| zoek | 10000 | 10000 | 0 | 0 |
| l2 | 10000 | 10000 | 0 | 0 |
| l3 | 10000 | 10000 | 0 | 0 |
| l4 | 10000 | 10000 | 0 | 0 |
| over | 10000 | 10000 | 0 | 0 |
| breuk | 10000 | 10000 | 0 | 0 |
| teken | 10000 | 10000 | 0 | 0 |
| weg | 10000 | 10000 | 0 | 0 |
| som | 10000 | 10000 | 0 | 0 |
| min | 10000 | 10000 | 0 | 0 |
| verhaal2 | 10000 | 10000 | 0 | 0 |
| verhaal3 | 10000 | 10000 | 0 | 0 |
| evenduur | 10000 | 10000 | 0 | 0 |
| verhaal4 | 10000 | 10000 | 0 | 0 |
| klemverg | 10000 | 10000 | 0 | 0 |
| klem | 10000 | 10000 | 0 | 0 |
| klemProces | 10000 | 10000 | 0 | 0 |
| klemkaal | 10000 | 10000 | 0 | 0 |
| klemgraf | 10000 | 10000 | 0 | 0 |
| gLezen | 10000 | 10000 | 0 | 0 |
| gTeken | 10000 | 10000 | 0 | 0 |
| gKaart | 10000 | 10000 | 0 | 0 |
| gBereken | 10000 | 10000 | 0 | 0 |
| gZelf | 10000 | 10000 | 0 | 0 |
| lGrafiek | 10000 | 10000 | 0 | 0 |
| lTabel | 10000 | 10000 | 0 | 0 |
| lStijg | 10000 | 10000 | 0 | 0 |
| lTeken | 10000 | 10000 | 0 | 0 |
| lPunt | 10000 | 10000 | 0 | 0 |
| lMissend | 10000 | 10000 | 0 | 0 |
| lRc | 10000 | 10000 | 0 | 0 |
| lOpstellen | 10000 | 10000 | 0 | 0 |
| lEven | 10000 | 10000 | 0 | 0 |
| lZelf | 10000 | 10000 | 0 | 0 |
| raadsel:false | 10000 | 10000 | 0 | 0 |
| raadsel:true | 10000 | 10000 | 0 | 0 |
| verhaal:dal | 10000 | 10000 | 0 | 0 |
| mixPart | 10000 | 10000 | 0 | 0 |
| balans:balans:1 | 10000 | 10000 | 0 | 0 |
| balans:balans:2 | 10000 | 10000 | 0 | 0 |
| balans:balans:3 | 10000 | 10000 | 0 | 0 |
| balans:balans:4 | 10000 | 10000 | 0 | 0 |
| balans:balans:5 | 10000 | 10000 | 0 | 0 |
| balans:notatie:1 | 10000 | 10000 | 0 | 0 |
| balans:notatie:2 | 10000 | 10000 | 0 | 0 |
| balans:notatie:3 | 10000 | 10000 | 0 | 0 |
| balans:notatie:4 | 10000 | 10000 | 0 | 0 |
| balans:notatie:5 | 10000 | 10000 | 0 | 0 |

## Pullrequest en automatische GitHub-controles

Oplevering: [PR #40 — Vergelijkingen fase 3: stap voor stap inklemmen](https://github.com/jtreinders/Oefenlab/pull/40), open ter beoordeling. De branch staat op actuele main `d72dc21`; de vergelijking bevat precies de 27 hierboven afgebakende bestanden en geen wijzigingen aan andere labs. De lokale branch is gelijkgemaakt aan de GitHub-commit met SHA-gecontroleerde Git-objecten via de connector, omdat de shell-token niet werkte.

GitHub-run op implementatiecommit `75bd18a`: **regressies geslaagd**, maar de algemene job **controle mislukt**. Exacte melding: `bronnen/tests/ruimte-browser.py:92`, vergelijking van het aangrijpingspunt met de diepgang bij een bootopgave in `site/natuurkunde/krachten/krachten-tekenen.html`. De eerdere ruimtelijke bootcontroles en andere controles in die job slagen. [Mislukte job en log](https://github.com/jtreinders/Oefenlab/actions/runs/39418793979/job/118614293640).

Deze Krachten-pagina, de bijbehorende bron en de ruimtelijke browsertest zijn niet veranderd door deze PR. De oorzaak binnen Krachten is in deze opdracht niet verder vastgesteld; er wordt dus geen willekeurige of reeds bewezen bekende storing geclaimd. **De algemene CI is hiermee een expliciete blokkade voor een volledig groene repositorycontrole.** Die valt buiten de afgebakende Vergelijkingen-opdracht en is niet stilzwijgend gerepareerd of uitgezet. De gerichte Vergelijkingen-resultaten hierboven blijven geldig. Geen merge of publicatie uitgevoerd.
