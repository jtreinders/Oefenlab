# Rekenlab — bouwronde 1b: getalnamen en getallenlijn

Werkkaart: **Ter controle**. Basis: main `3b287c21f8219b7a3c37a6ab66ef6dcee032b7d1`, inclusief gemergde PR #69. De actuele instructies, ontwikkelafspraken, Rekenlab-bronnen, [1a-overdracht](rekenlab-bouwronde1a.md), [getalbegripontwerpen](rekenlab-getalbegrip-generatoren.md) en [fase-38-beoordeling](rekenlab-fase38-beoordeling.md) met specificatie zijn gecontroleerd. De bestaande 26 runtimevaardigheden blijven bestaan; deze ronde activeert uitsluitend **rk.g.002** en **rk.g.005**, samen 28. Geen wijziging aan Rekenhuis, de centrale ontwerpmatrix, andere apps of resultaatcontract 1.0. Merge en publicatie vragen afzonderlijke beoordeling.

## Afbakening en hergebruik

De ontwerpgeneratoren uit PR #65 waren aanwezig, maar nog niet op de runtime aangesloten. Hun ruwe uitvoer is ongeschikt om rechtstreeks naar de interface te sturen: getalnamen bevatten daarin ook de verborgen cijferwaarde; getallenlijnen bevatten beginwaarde en stapgrootte. De nieuwe adapter houdt deze gegevens binnen de worker.

| ID | Actieve varianten | Hergebruik uit PR #65 | Bewijsstructuren |
|---|---|---|---|
| rk.g.002 | `word-to-number`, `number-to-name-choice` | Getalnamenformatter, opgaveconstructie, afleiders, foutpatronen, hints en uitleg; expliciete getalconstructie binnen de goedgekeurde tiergrenzen. | small-name, reversed-tens, hundreds-or-more |
| rk.g.005 | `read-mark`, `missing-label` | Constructie op een expliciete schaal, schaal-/telfouten, hints en uitleg. Vanaf tier 3 kan missing-label ook de stapgrootte vragen. | read-mark, missing-label, infer-step |

De productie-adapter volgt de twee varianten per vaardigheid uit de goedgekeurde fase-38-specificatie. De losse ontwerpen bevatten daarnaast bijvoorbeeld getalnamencontexten, middenvragen en letterplaatsen. Die blijven als ontwerp met hun bestaande tests beschikbaar, maar worden niet als extra runtimevarianten geactiveerd. De ruimere oorspronkelijke ontwerpgrenzen, tot miljoenen, worden evenmin stilzwijgend overgenomen.

`makeForNumber` en `makeForLine` maken de bestaande constructie herbruikbaar op expliciete waarden. De oorspronkelijke `make` blijft dezelfde seedstappen en inhoud gebruiken; de zelfstandige PR-65-testset blijft aanwezig. Er is één gedeelde antwoordcontrole, geen tweede corrector.

## Vijf voorlopige tiers

Een tier geldt per vaardigheid; het is geen leerjaar of officieel referentieniveau. Eenvoudiger ankers blijven op hogere tiers terugkomen. De descriptoren in de runtime zijn gelijk aan de fase-38-specificatie.

| Vaardigheid | Tier | Uitwerking |
|---|---|---|
| rk.g.002 | 1 | 0–20, eigen namen herkennen; naam naar cijfers of de passende naam kiezen. Ook nul. |
| rk.g.002 | 2 | 21–99, samengestelde namen en omgekeerde volgorde eenheden/tientallen; kleine ankers blijven mogelijk. |
| rk.g.002 | 3 | Tot 999, honderden met nulposities; alle drie bewijsstructuren bereikbaar. |
| rk.g.002 | 4 | Tot 9999, duizend/honderd onderscheiden en niet uitgesproken plaatsen met nul vullen. |
| rk.g.002 | 5 | Tot 999999, grotere groepen met nulvakken, wisselende woordstructuur en nabije afleiders. |
| rk.g.005 | 1 | Binnen 0–20, eenheidsstappen; begin- en eindlabel plus een middenreferentie. Een ontbrekend label is een tussenwaarde. |
| rk.g.005 | 2 | Binnen 0–100, stap 2, 5 of 10; begin- en eindwaarde zichtbaar, ook bij een ontbrekend tussenlabel. |
| rk.g.005 | 3 | Binnen 0–1000, begin groter dan nul, niet-aangrenzende gegeven labels; stap bepalen wordt bereikbaar. |
| rk.g.005 | 4 | Binnen 0–10000, spaarzame labels, gehele stap afleiden uit verschil en aantal intervallen; onder meer 25, 250 en 500 als mogelijke stap. |
| rk.g.005 | 5 | Korte lijnuitsneden binnen 0–1000000 met grotere waarden en stappen; onderscheid tussen streepjespositie en getalwaarde. Geen negatieve of decimale coördinaten. |

De getallenlijn is uniform verdeeld en alle gevraagde waarden liggen op een streepje. Er zijn vier, acht of tien intervallen. Geen schatopgaven tussen streepjes, sleepconstructies met vrije coördinaten of nieuwe grafiekfamilie.

## Bediening en taal

Getalnamen worden in cijfers beantwoord of met herkenbare knoppen gekozen. Geen vrije spellingcorrectie of dictee: een goede rekenaar wordt niet op spelling afgerekend. De knoppen hebben zichtbare selectie, toetsenbordfocus, native Enter/spatiebediening en ten minste 44 px hoogte. Een lege keuze verstuurt geen eerste antwoord.

De formatter gebruikt één canonieke getalnaam per waarde. Andere taalkundig geldige schrijfwijzen worden niet als foute afleiders gebruikt. De taalkeuzes zijn gecontroleerd met Taalunie/Taaladvies:

- [Aaneenschrijven van telwoorden](https://taaladvies.net/aaneenschrijven-van-telwoorden-algemeen/): delen tot en met duizend worden aaneengeschreven; na duizend volgt een spatie.
- [Tweeduizend zes / tweeduizend en zes](https://taaladvies.net/tweeduizend-zes-of-tweeduizend-en-zes/): de variant met en kan eveneens correct zijn. De app toont de canonieke variant zonder en en beoordeelt geen vrije woordspelling.
- [Groepering van grote getallen](https://taaladvies.net/10000000-of-10-000-000/): spaties kunnen groepen van drie cijfers scheiden.

De gedeelde getalinvoer accepteert bijvoorbeeld `12 006`, gewone spaties, niet-afbrekende spaties en smalle niet-afbrekende spaties. Groepen na de eerste groep bevatten precies drie cijfers. `12 34`, tabs en dubbele spaties worden geweigerd. De nieuwe invoervelden vragen een numeriek mobiel toetsenbord; invoer zonder scheiding blijft mogelijk. Numerieke keuzeantwoorden uit bestaande vaardigheden accepteren ook correcte groepnotatie.

Bestaande punt-/komma-decimalen en gemengde breuken houden hun betekenis: `12.006` is een decimale waarde, `1 1/2` is anderhalf. Een punt wordt niet stilzwijgend uit een getal verwijderd. Een herkenbaar verkeerd gebruikt duizendtalspunt kan als kandidaat-notatiefout worden geregistreerd. Er is geen nieuwe correctieregel die een verkeerd antwoord toch juist verklaart.

De getallenlijn wordt op de werkelijke containerbreedte getekend met leesbare labels, afwisselende labelhoogtes en verbindingen naar de juiste streepjes. De tekstversie beschrijft uitsluitend zichtbare labels, hun index en een eventuele pijl. De leerling kan de lijn lezen en het antwoord typen zonder hulpmiddel.

De optionele **telhulp** werkt met tikken/klikken, pijltjestoetsen, Home/End en twee gewone knoppen. Zij toont alleen de index van een streepje, geen verborgen getalwaarde. Gebruik markeert de actieve opgave als geholpen; openen van de tekstbeschrijving of focus alleen doet dat niet. Opnieuw zet de aanwijzer terug, maar wist geen hulpgebruik. De schaal van de lijn verandert niet door bediening of vensterverkleining. Er is geen wijziging van de bestaande grafiektolerantie.

## Hints, diagnose en beheersing

Drie hintlagen bouwen op van lezen/tellen naar plaatswaarde of schaal berekenen. Het hintniveau wordt bij een actieve opgave opgeslagen en overleeft herladen. Het volledige hintpakket en de uitgewerkte oplossing blijven in het interne antwoordmodel; de interface ontvangt de opgevraagde hint. Uitleg verschijnt pas na beoordeling, ook na een fout eerste antwoord. Verbeteringen veranderen het eerste antwoord niet.

Voorbeelden van kandidaatfouten: eenheden/tientallen omwisselen, een nulpositie vergeten, waarde één plaats verschuiven, streepjes met intervallen verwarren, een stap van één of tien aannemen en het hele verschil als één stap gebruiken. Een kandidaat is geen zekere diagnose; de bestaande herhaalde-evidentieregel blijft gelden. Getallenlijnfouten leiden niet automatisch naar rk.g.004: een verkeerde schaal bewijst geen sorteertekort. Die vaardigheid blijft ondersteunende voorkennis in de metadata. Onbeschikbare g.001 wordt niet geactiveerd en vormt geen blokkade.

Per nieuwe vaardigheid zijn minimaal zes zelfstandig juiste inhoudsgevallen en alle drie bovengenoemde structuren nodig, naast de bestaande numerieke criteria, minimaal twee varianten en tier minstens 3. De gesloten sleutels staan in het bestaande `coveragePolicies`/`features`-contract en zijn configureerbaar. Voor getalnamen telt dezelfde waarde in een andere presentatie niet als nieuwe inhoud. Bij de lijn veranderen andere labels of een andere formulering de inhoudssleutel niet zolang schaal en gevraagde positie/taak gelijk blijven. Een stapvraag is inhoudelijk onderscheiden van een positievraag.

Elke opgave registreert bewijs voor precies één skillId. Geen automatische beheersing van plaatswaarde, vergelijken of rekenen uit een getalnaam-/lijnantwoord. Bestaande G1-routering, G2-dekking en G3-herhaling blijven behouden. Hulp is geen zelfstandig bewijs. De eerste-beheersingsledger blijft bestaan bij verlies/herwinnen en geeft geen tweede eerste gebeurtenis.

Deze minima en tiers zijn experimenteel. Drie grove structuren en zes gevallen bewijzen geen volledige of duurzame beheersing, geen spreekvaardigheid en geen werkelijk gebruikte strategie.

## Versies, opslag en resultaatcontract

Nieuwe sessies gebruiken generator **2.2.0**. Actieve sessies met 1.0.0, 2.0.0 of 2.1.0 worden op hun eigen versie afgemaakt; na afsluiten begint een nieuwe sessie op 2.2.0. De bestaande 26 skillIds en hun variantvolgorde blijven behouden. `v21Variants` legt de oude cohort afzonderlijk vast, zodat oude versies de nieuwe twee IDs niet alsnog kunnen genereren.

Voorafgaand aan de wijziging is op basiscommit 3b287c2 een SHA-256 met representatieve vragen en vijf actieve sessies vastgelegd in `tests/fixtures/v21-compat.json`. De regressie vergelijkt alle **55.000** historische 2.1-parametersets exact, inclusief prompt, antwoordmodel, metadata en ID. Bestaande v1/v2-fixtures blijven ongewijzigd. Daarnaast vergelijkt de nieuwe test 13.750 oude vragen tussen 2.1 en 2.2, met uitsluitend het bedoelde verschil in versie/vraag-ID.

Schema 1 en opslagnaam `rekenlab_v1` blijven gelijk. De optionele velden hintniveau en hulpvlag passen in de bestaande pending-opgave; onbekende oude inhoudsdekking wordt niet verzonnen. Historische antwoorden worden niet opnieuw gegradeerd. De bestaande herstelvalidatie en herstelkopie blijven beschikbaar. Nieuwe sessies hervatten dezelfde vraag en keuzeopties; een ingediend antwoord wordt niet opnieuw geteld.

Resultaatcontract **1.0**, gebeurtenisidentiteiten en Rekenhuis-code blijven ongewijzigd. Gemengde afgeronde uitvoer met nieuwe en bestaande IDs wordt daadwerkelijk door de bestaande Rekenhuis-validator gecontroleerd. Eerste antwoorden, verbeterlog, actieve exports, herhaalde exports en moeilijkheidsrelatie vóór beantwoording behouden de bestaande regels.

De worker verstuurt bij nieuwe opgaven geen verborgen cijferwaarde, schaalbegin/-stap, antwoordmodel, foutpatronen, volledig hintpakket of uitgewerkte oplossing. De previewcontrole weigert de eigen actieve vraag; een hint via die route markeert alsnog ondersteuning. Dit is een softwaregrens voor oefengebruik: bij een statische app blijven broncode en seed inspecteerbaar. Geen beveiligde toetsomgeving of servergeheimen geclaimd.

## Gewijzigde onderdelen

- `bronnen/rekenlab/bouwronde1b/generators.mjs`: versievaste adapter, begrensde opgaveconstructie, gesloten bewijsstructuren en scheiding van publieke/privégegevens.
- PR-65-bronbestanden g.002/g.005: bestaande constructie als herbruikbare functie; geen vervanging van de losse ontwerpindex.
- `bouwronde1a/bouw.py`: bestaande bouwopdracht behouden, uitgebreid van zes naar tien deterministische distributiebestanden. `site/.../getallen/` blijft gegenereerde code; wijzigingen horen in de bron.
- `skills`, `versions`, `generators`, `session`: twee registraties, 2.2-dispatch, behoud van historische cohort, opgeslagen hintniveau en markering van telhulp.
- `rational` en `check`: gedeelde groepnotatie, feedbackcodes en uitleg na beoordeling.
- `worker`, `app`, `integer-line`, HTML/CSS: gerichte nieuwe bediening en gegevensgrens; bestaande grafiek-/breukcomponenten blijven werken.
- Tests: nieuwe onafhankelijke orakels, compatibiliteitsfixture, acht modelgroepen en aanvullende browserproeven. Bestaande 1a-asserties onderscheiden nu de historische 26 van de actuele 28; geen rekenverwachting uitgeschakeld.

## Uitgevoerde controles

Uitgevoerd op 22 oktober 2026. Testopdrachten vanuit de repositoryroot:

```sh
python bronnen/rekenlab/bouwronde1a/bouw.py --check
node --test bronnen/rekenlab/tests/model.test.mjs
node bronnen/rekenlab/tests/browser.cjs
python tools/controleer.py
python tools/browsertest.py
```

- Model: 107 testgroepen, inclusief alle G1/G2/G3/1a-regressies en de zelfstandige ontwerpgeneratorproeven. De nieuwe matrix bevat **10.000 parametersets**: twee vaardigheden × vijf tiers × twee varianten × 500 seeds. Het woordorakel ontleedt namen onafhankelijk; het lijnorakel berekent start en stap uit uitsluitend zichtbare labels. Vaste taalreferenties, nul, interne nullen, begrensde afleiders, onderscheid streepjes/intervallen, bereik, expliciete begin-/eindlabels op tier 1/2, groepnotatie, correcte en foute antwoorden worden gecontroleerd.
- Behoud: de oorspronkelijke 20.000 v1-orakelgevallen, 43.000 G2-gevallen en 12.000 1a-gevallen blijven in de suite. Replay/hashvergelijkingen worden niet als extra unieke opgaven bij deze matrices opgeteld.
- Nieuwe toestandproeven: geholpen antwoorden, herhaalde identieke inhoud, drie langdurige seedstromen met verlies/herwinnen en G3-herhaling, alle 28 IDs in gemengde reeksen met sterk verschillende tiers, onderbreken/hervatten, dubbele indiening, tien-opgaven-voltooiing, stabiele export en Rekenhuis-validatie.
- Browser: de reguliere matrix bevat 407 vaardigheid/tier/variant/schermcombinaties. Aanvullend 60 nieuwe combinaties: beide IDs × vijf tiers × twee varianten × drie breedtes (390, 768, 1280). Deze controleren echte workers, touch/muis/toetsenbord, labelgrenzen/overlap, tekstalternatieven, groepnotatie, keuzeknoppen en markering van hulp. Verder: drie hintlagen na herstel, eerste fout gevolgd door verbetering, preview-afscherming, geblokkeerde opslag en vijf actieve 2.1-sessies. De bestaande G1/G2/G3/1a-browserproeven blijven draaien.
- De nieuwe lange getalnamen en een lijn met grote labels zijn daarnaast visueel bekeken op alle drie breedtes. Geen horizontale scroll of overlappende labels in deze beelden.
- Algemene repositorycontrole en ongewijzigde algemene browsertool: geslaagd, zie hieronder. De tijdelijke runner buiten de repository kiest de geïnstalleerde Edge-browser; de site en algemene tools bevatten geen runtime-afhankelijkheden.

### Definitieve testuitslagen

| Controle | Werkelijke uitslag |
|---|---|
| Volledige modelverzamelaar | **107/107 geslaagd**, geen overgeslagen groepen; na de laatste labelaanpassing opnieuw volledig uitgevoerd. |
| Nieuwe orakelmatrix | **10.000 parametersets**; tiers/varianten, grenzen, zichtbare labels, foutpatronen en reproduceerbaarheid geslaagd. |
| Historische 2.1-replay | **55.000 exacte vergelijkingen** met de vooraf vastgelegde fixture; v1/v2-regressies eveneens geslaagd. |
| Volledige Rekenlab-browserrun | **407 reguliere + 60 aanvullende 1b-combinaties geslaagd**, plus alle gerichte G1/G2/G3/1a/1b-proeven; geen consolefouten, 404 of externe verzoeken. |
| Bron/distributie | **10/10 bestanden in orde** met de bestaande bouwopdracht en nieuwe adapter. |
| Repositorycontrole | **77 HTML-bestanden, 36 onderdelen in 8 vakken**, alles in orde; aanvullende controleregel-audit geslaagd. |
| Algemene browsertest | **62 pagina's op 1280/390 px in orde**; alleen de twee reeds vastgelegde Schakelingenlab-scrollwaarschuwingen. |
| Bestaande Rekenhuis-modelsuite, alleen uitgevoerd | **49/49 geslaagd**; geen Rekenhuis-bestand aangepast. De nieuwe Rekenlab-suite controleert ook gemengde 1b-uitvoer met de bestaande validator. |
| Visuele controle | Zes schermbeelden bekeken: lange getalnamen en grote lijnlabels op **390/768/1280 px**. |

Eerst slaagde de gerichte browserrun. Tijdens de eerste volledige run is de begin-/eindlabelgarantie voor tier 1/2 nog aangescherpt; daardoor gebruikte het al geladen Node-orakel oude vraaginhoud naast een opnieuw geladen worker. Die run is niet als geslaagd geteld. De volledige run is daarna zonder verdere inhoudswijzigingen opnieuw gestart en geheel geslaagd. Geen verwachting is afgezwakt om deze tijdelijke versieongelijkheid te verbergen.

Lokale uitvoering: gebundelde Node/Playwright voor de Rekenlab-run; Python 3.13 met beschikbare Playwright-afhankelijkheden en een externe runner voor de algemene test; geïnstalleerde Microsoft Edge/Chromium. De tijdelijke runners, afhankelijkheden, logbestanden en schermbeelden staan buiten de repository. GitHub voert de bestaande workflow na het openen van de PR afzonderlijk uit; de definitieve CI-status staat bij die PR.

## Didactische beperkingen en resterende bètarisico's

- Getalnaamkeuze meet herkennen, niet zelfstandig in woorden schrijven of hardop uitspreken. Lange namen kunnen veel leesbelasting geven; geen audio toegevoegd.
- De lijn vraagt een getalwaarde of stap. Direct een opgegeven waarde zelfstandig plaatsen op een vrije lijn is geen nieuwe actieve variant; de cursor is expliciet een telhulp.
- Schaalreferenties en tekstbeschrijving bieden dezelfde inhoud in andere vorm. Een volledige schermlezerproef is nog nodig; geautomatiseerde ARIA-/toetsenbordchecks bewijzen geen volledige WCAG-conformiteit.
- Touch is met browseremulatie getest. Geen fysieke telefoon/tablet, Safari, Firefox of klassentest uitgevoerd.
- Hulpgebruik, lokale opslag en voortgang zijn geen fraudebestendige meting. Opslag wissen/rollback en gelijktijdige tabbladen blijven bestaande grenzen.
- Een hogere tier kan bewust een klein anker bevatten. De grove dekkingssets vragen didactische validatie; zij meten geen volledige centrale bank.
- Geen negatieve gehele getallen, decimalen, miljardnamen, schatten tussen streepjes, nieuwe leerjaarclaims of g.001-activatie.

Voor de eerste kleine klassentest: laat leerlingen beide antwoordrichtingen en een lijn op tier 1–3 proberen, observeer verwarring tussen positie en waarde en tussen streepjes en intervallen, en controleer of telhulp/hints herkenbaar als ondersteuning worden ervaren. Test één herlaadmoment en een gemengde reeks op de gebruikte schoolapparaten. Bespreek daarna pas een aparte uitbreiding met vrije plaatsing, audio of rijkere bewijsstructuren.

Na deze afzonderlijke pullrequest volgt beoordeling door de eigenaar. Geen automatische merge of publicatie.
