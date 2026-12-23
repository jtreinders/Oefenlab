# Ontwikkelafspraken Oefenlab — referentielabs en goedkeuring

Vastgelegd op 18 oktober 2026. Deze afspraken gelden voor alle toekomstige analyses, Codex-opdrachten en wijzigingen aan de website.

## 1. Referentielabs: behouden en als voorbeeld gebruiken

**De geldende lijst staat in [AGENTS.md](../AGENTS.md) §6** (bijgewerkt 16 december 2026). Daar staat per lab waarvoor het een voorbeeld is. Houd hier geen tweede lijst bij.

In december 2026 heeft JT de bescherming tijdelijk losgelaten om deze labs aan alle afspraken aan te passen. Dat is klaar; de bescherming geldt weer. De animatie Straling is beschermd, maar geen stijlvoorbeeld.

De referentielabs zijn niet de eerste kandidaten voor herontwerp. Gebruik hun sterke punten als voorbeeld voor andere labs: didactische presentatie, interactie, uitstraling en bruikbaarheid. Kopieer niet blindelings vakspecifieke inhoud of bediening; beoordeel per lab welke patronen geschikt zijn.

**Niet zonder afzonderlijke, expliciete toestemming de referentielabs ingrijpend wijzigen, vereenvoudigen, restylen of vervangen.** Inhoudelijke fouten, toegankelijkheidsproblemen en beveiligingsproblemen mogen wel worden gemeld en als afzonderlijk voorstel voorgelegd, maar niet stilzwijgend aangepast.

Eerdere algemene aanbevelingen om deze labs te 'updaten' zijn **geen opdracht tot uitvoering** en hebben een lagere prioriteit dan verbetering van andere labs.

## 2. Toetslab: afbeeldingen lage prioriteit

De bestaande afbeeldingen in Toetslab hebben **geen prioriteit** voor verbetering of vervanging. Geen beeldredesign of beeldmigratie opnemen in de eerste ontwikkelrondes. Eventuele aantoonbare inhoudelijke fouten kunnen apart worden gemeld en voorgelegd, maar zijn geen automatische toestemming tot wijziging.

## 3. Verplicht goedkeuringsproces — per afzonderlijk lab

1. **Analyse:** lees de actuele bestanden op GitHub, bijbehorende overdracht en relevante leerdoelen. Geen codewijzigingen.
2. **Voorstel:** presenteer concrete, afgebakende werkpunten met reden, effect, risico en betrokken bestanden. Scheid noodzakelijk van optioneel.
3. **Akkoord 1 (scope):** de eigenaar keurt per lab en per wijzigingsgroep expliciet goed wat uitgevoerd mag worden. Geen akkoord = niet uitvoeren.
4. **Implementatie:** werk uitsluitend binnen de goedgekeurde scope, op een afzonderlijke branch. Behoud bestaande functionaliteit.
5. **Controle:** voer tests uit en lever een overzicht van gewijzigde bestanden en aantoonbare resultaten; maak een pull request. Start als concept (draft), en zet pas op klaar voor beoordeling wanneer de wijziging en controles compleet zijn.
6. **Gecontroleerde autonome merge:** na voorafgaand scope-akkoord mag een agent de PR zonder extra toestemming van de eigenaar naar `main` mergen zodra alle vereiste checks slagen, de actuele diff en afhankelijkheden zijn gecontroleerd en er geen openstaande inhoudelijke beslissingen of regressies zijn. Dit geldt ook voor regulier onderhoud en documentatie binnen bestaande afspraken. De agent bepaalt en bewaakt zelf de juiste mergevolgorde bij parallel werk van Codex en Claude. Conflicten alleen oplossen met behoud van functionaliteit en opnieuw testen; bij twijfel of ontbrekende controles niet mergen maar rapporteren. Een merge publiceert vanzelf; mergen en publiceren vragen geen afzonderlijke toestemming (besluit 23-12-2026, zie `AGENTS.md`). Hosting-/workflow-/secretwijzigingen en nieuwe scope blijven apart akkoordplichtig.
7. **Afronden:** verifieer de merge en relevante controles op `main`, werk overdrachtsdocument en werkpuntstatus bij en meld wat is gemerged en wat nog blokkeert; ga pas dan naar het volgende lab.

Dit geldt ook voor AI-assistenten, waaronder ChatGPT, Codex en Claude. Het nieuwe mergebeleid vervangt uitsluitend de afzonderlijke mergegoedkeuring, niet het voorafgaande scope-akkoord. Geen brede sitebrede refactor of autonome aanpassing van meerdere labs tegelijk zonder aparte toestemming.

## 3b. Zelfstandig uitvoeren (besluit 14 november 2026)

De stappen 1–3 hierboven gelden volledig voor de referentielabs en voor wijzigingen die een expliciet voorbehouden besluit vragen. Voor reguliere technische wijzigingen, onderhoud, bouw- en testcontroles en documentatie geldt: de opdracht van JT is het scope-akkoord, agents voeren uit, mergen zelfstandig wanneer de vereiste controles slagen en vragen niet om afzonderlijke goedkeuring. De volledige lijst van zelfstandige handelingen, de gevallen waarin toestemming van JT nodig blijft (workflows, beveiliging en instellingen, grote ontwerpwijzigingen, voorbehouden goedkeuringen), de veiligheidsvoorwaarden en de route bij geblokkeerde workflowruns staan in `AGENTS.md` (*Werkafspraken 14-11-2026*).

## 3a. Praktijkvalidatie na publicatie (besluit 14 november 2026)

Een praktijk- of leerlingtest is **geen verplichte voorwaarde** voor merge of publicatie. Juist de online proef- of bètaversie kan worden gebruikt om met leerlingen en docenten te testen. Agents ronden een PR af op basis van de toepasselijke technische, inhoudelijke en regressiecontroles en de bestaande scope-/mergeafspraken; ze laten een PR niet openstaan uitsluitend omdat praktijkfeedback ontbreekt.

Leg nog uit te voeren praktijkvalidatie vast als niet-blokkerend vervolgwerk. Verwerk bevindingen na publicatie via issues en afzonderlijke PR's. Bekende kritieke inhoudelijke fouten, ernstige regressies en veiligheids- of beveiligingsproblemen blijven blokkades. Deze afspraak vervangt geen expliciet voorbehouden inhoudelijke of visuele goedkeuring.

**Actualisatie publicatiebeleid:** sinds 6 december 2026 publiceert elke merge naar `main` vanzelf, en is er elke nacht een grondige upload. Zie het publicatiebesluit in `AGENTS.md`. Zie voor opnieuw starten het besluit van 23-12-2026 in `AGENTS.md`.

## Overdracht van simulaties

Gebruik bij iedere nieuwe overdracht voor een nieuwe of gewijzigde simulatie het [overdrachtsblok uit de simulatiestandaard](../docs/SIMULATIESTANDAARD.md#11-overdrachtsblok-voor-elke-simulatie-pr).

## Ontwikkellogboek

Beoordeel bij iedere PR of de wijziging voor leerlingen of docenten merkbaar is. Volg voor het bericht, de review en de registratie na succesvolle publicatie de regels in [AGENTS.md](../AGENTS.md) en de [werkwijze ontwikkellogboek](ontwikkellogboek.md). Dit geldt voor alle ontwikkelaars en agents.

## 4. Werkvoorraad en volgorde

- **Eerst:** NaSk Startlab; eerst analyse en voorstel, niet implementeren.
- **Daarna:** overige labs één voor één, in overleg met de eigenaar.
- **Referentielabs** (lijst in AGENTS.md §6) **en Straling** behouden; alleen gericht aanpassen na afzonderlijke goedkeuring.
- **Toetslab-afbeeldingen:** uitstellen; lage prioriteit.

Gebruik per lab een afzonderlijke GitHub Issue of vergelijkbare werkkaart met status: `Nog te beoordelen → Voorstel klaar → Goedgekeurd → In uitvoering → Ter controle → Afgerond`.

## 5. Reikwijdte van deze afspraak

Dit document is een **beleids- en procesafspraak**, geen opdracht om de websitecode te wijzigen. Voorstellen uit eerdere analyses zijn niet automatisch goedgekeurd.
