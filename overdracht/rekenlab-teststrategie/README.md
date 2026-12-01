# Rekenlab – zuinige test- en ontwikkelstrategie

**Besluit: 26 november 2026.** Van toepassing op Rekenlab-bronontwikkeling, integratie, herstelwerk en volgende bouwrondes. Lees samen met `AGENTS.md`; deze afspraken veranderen geen verplichte kwaliteits- of mergevoorwaarden.

## Besluit 1 december 2026: lichtere tests

Dit besluit van JT gaat vóór alles hieronder in dit document. Aanleiding: de drie browsersuites duren elk 13 à 16 minuten. Per run valt een willekeurige suite om op de limiet van 15 minuten. Zo blokkeerde de hele integratieketen (#893 t/m #903) zonder dat er een fout in de code was. Dat past niet bij de lichtere definitie van "af" (#886).

**Taakverdeling van de tests**
- **Modeltests (Node)** bewijzen dat opgaven, antwoorden, feedback, munten en opslag kloppen. Hier hoort de grote matrix (alle vaardigheden × tiers × varianten).
- **Browsertests** bewijzen alleen dat de bediening werkt: pagina laadt zonder fouten, invoer, Controleer, Hint, Volgende, tabbladen, herladen, toetsenbord en geen horizontaal scrollen.

**Mergevoorwaarde Rekenlab-PR**
1. `sh bronnen/rekenlab/tests/snel.sh`, de bouwcontroles met `--check` en `python3 tools/controleer.py` zijn groen.
2. Verandert de leerlingroute of de weergave? Dan ook één korte browserrooktest: **Chromium**, **390 en 1280 px**, per gewijzigde vaardigheid **één** opgave doorlopen.
3. De volledige browsermatrix is **geen** mergevoorwaarde. Die draait handmatig of na merge. Een fout daarin wordt een issue met een gerichte herstel-PR; de merge wordt niet teruggedraaid tenzij leerlingen er last van hebben.

**Inkorten mag (en is gewenst)**
- Combinatiematrices in de browser (zoals "basisscherm 140/155 combinaties", "50 vaardigheid/tier/variantgevallen" per breedte) worden een steekproef: per vaardigheid één tier en één variant, wisselend per run via het seed.
- Schermbreedtes in de browser: 390 en 1280 px. 375, 430 en 768 px alleen in een aparte, handmatige controle.
- WebKit: één rondgang per suite (starten, één opgave, hint, controleren, herladen). De rest alleen in Chromium.
- Lange wachttijden (vaste `waitForTimeout`) vervangen door wachten op een element.
- Doel: elke browsersuite **onder 5 minuten**. De limiet van 15 minuten blijft staan.

Regel 5 onder *Fouten en testruns* ("zonder cases, assertions, browserengines … weg te nemen") en de zin "deze afspraken veranderen geen verplichte kwaliteits- of mergevoorwaarden" gelden niet meer voor de browsersuites. Workflowwijzigingen (`.github/`) vragen nog steeds akkoord van JT.

## Doel

Beperk Codex-context, agentwerk en GitHub Actions-minuten zonder beheersingsbewijs, historische compatibiliteit of browseracceptatie te verzwakken. GitHub Actions-minuten en Codex-verbruik zijn verschillende grootheden: rapporteer ze afzonderlijk en claim geen exacte tokenbesparing zonder gegevens.

## Testniveaus en startmomenten

| Fase | Standaard uitvoeren | Niet standaard uitvoeren |
| --- | --- | --- |
| Bronontwikkeling en kleine correctie | Gerichte model-/orakeltests op gewijzigde vaardigheden, relevante statische bouwcontroles (`--check`) en verplichte snelle appcontroles volgens `AGENTS.md` | Alle historische modellen, volledige browserverzamelingen en alle andere labs |
| Bron-PR | Onafhankelijke inhoudelijke acceptatiematrix, snelle modellen en statische/reproduceerbaarheidschecks; één gerichte browserproef **alleen wanneer interactie/visualisatie is gewijzigd en daarmee nodig is** | Generieke volledige regressie of alle oude browsersuites |
| Integratie-PR | Snelle tests, gewijzigde leerlingroutes, referentiecohort vastleggen en diff/afhankelijkheden controleren; **één geplande volledige vrijgavecontrole** met historische modellen/sessies en relevante Chromium- en WebKit-suites volgens repositorybeleid | Volledige suite na iedere kleine commit |
| Na merge op `main` | Bestaande vereiste controles en relevante productie-/main-regressies volgens `AGENTS.md` | Opnieuw dezelfde zware suite draaien zonder aantoonbare reden als het bestaande beleid die niet vereist |

Een onafhankelijke gerichte browserproef bewijst niet dat de volledige regressie geslaagd is. Overgeslagen vereiste tests tellen niet als GO. De vrijgavecontrole moet op de actuele te mergen commit (of op een geldig, identiek bewijsbaar testcohort) plaatsvinden; oude groene runs op gewijzigde code gelden niet zomaar opnieuw. Relevante bestaande controles blijven verplicht. Wijzigingen in `.github/` vallen buiten deze opdracht en vereisen apart toestemming.

## Fouten en testruns

1. **Eerste falende volledige run:** lees de precieze job en fout, classificeer als inhoudelijke regressie, UI-fout, infrastructuurstoring, time-out of onbekend. Noteer commit, run-ID, falende test, en laatst geslaagde stap.
2. **Gerichte diagnose:** reproduceer alleen de falende stap/suite lokaal of via bestaande toegestane workflow. Doe minimaal de relevante assertions; gebruik geen `force`-click, skips of versoepelde verwachtingen.
3. **Herstel en één volgende volledige run:** herhaal de volledige suite pas nadat een concrete wijziging de foutgericht uitgevoerde proef laat slagen.
4. **Na twee mislukte volledige vrijgaveruns voor dezelfde integratie zonder duidelijke voortgang:** geen automatische derde volledige run; registreer een GitHub-issue met oorzaak, loglink, reproduceerstappen en een afgebakend herstelplan. Werk gerichte diagnose en onafhankelijke bronpakketten wel verder af. Een volgende volledige run mag pas met een onderbouwde gerichte correctie of expliciet nieuw besluit.
5. Als de suite tegen een tijdslimiet loopt: identificeer de duurste teststap en optimaliseer fixturehergebruik, testisolatie of planning **zonder** cases, assertions, browserengines of bestaande limieten weg te nemen. Test-/workflowwijzigingen vragen de bestaande toestemming van JT.

Herhaal geen volledige historische modelmatrix bij elke kleine bronwijziging. Gebruik daarvoor gerichte regressies op de gewijzigde generatoren; controleer de volledige geschiedenis bij de integrale vrijgave zoals afgesproken.

## Grootte en overdracht van Codex-werk

- Ontwikkel bronpakketten van circa **4–8 gerelateerde ontwerpdoelen**; een grotere ronde mag in zulke pakketten worden opgesplitst. Elke run heeft één concreet opleverbaar resultaat, bijvoorbeeld bronpakket, integratie of herstel.
- **Scheid bronontwikkeling, integratie en testherstel** als zelfstandige taken/PR's. Laat één integratie-agent tegelijk centrale runtime, `versions.mjs`, corrector en dekkingsmatrix wijzigen.
- Begin met actuele `main`, de relevante overdracht en de concrete gewijzigde bestanden. Lees geen volledige repository of historische logs wanneer een gerichte selectie volstaat.
- Na elk pakket: commit en PR veiligstellen; noteer gewijzigde bestanden, tests, inhoudelijke GO/NO-GO, afhankelijkheden en eerstvolgende handeling. Maak geen onnodige samenvattingen van ongewijzigde bestanden.
- Voorkom opnieuw starten van reeds geslaagde tests op **dezelfde code en dezelfde omstandigheden**. Verifieer de geldigheid van eerder bewijs in plaats van het kritiekloos over te nemen.
- Bij parallel werk (Codex/Claude): herbaseer op actuele `main` bij integratie en voer gewijzigde of verplicht relevante tests opnieuw uit.

## Rapportage en meetbaarheid

Houd per integratie-PR kort bij:

- nieuwe/gerealiseerde ontwerpdoelen en werkelijk aantal actieve vaardigheden;
- gerichte modeltests en gerichte browserproeven;
- volledige vrijgaverun(s), status per vereiste suite, aantal pogingen en globale duur;
- diagnose van regressies/time-outs, aantal herstelcommits en resterende blokkades;
- of er daadwerkelijk nieuwe tests of functionaliteit zijn toegevoegd;
- Codex-verbruik **alleen indien zichtbaar uit externe verbruiksgegevens**, nooit schatten uit Actions-minuten.

Geen nieuwe standaard CI-workflows of workflowtijdslimieten aanpassen zonder afzonderlijk akkoord. Er wordt niet automatisch of handmatig gepubliceerd zonder expliciete opdracht.
