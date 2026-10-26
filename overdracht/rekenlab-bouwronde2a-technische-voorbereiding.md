# Rekenlab bouwronde 2a — technische voorbereiding decimalen

Status: **Voorstel klaar, ter beoordeling**. Datum: 23 oktober 2026. Alleen deze overdracht wordt toegevoegd. Geen productiecode, generator, bankrecord, leerlingopslag, workflow of Rekenhuis-bestand gewijzigd. Eigen branch: `codex/rekenlab-bouwronde-2a`. Deze PR geeft geen opdracht tot implementeren, mergen of publiceren.

## Basis en geraadpleegde overdrachten

GitHub-main gecontroleerd op **ed464013c5c2061b6c11b518e9c668fc92ebf1ec** (PR #94). De shell kon de ingestelde proxy niet bereiken; GitHub is via de gekoppelde API gelezen. De vergelijking vanaf lokale checkout `55368e710d7682785eda18cc4b7eb42c82ea790e` toont geen wijzigingen aan Rekenlab, zijn overdrachten, tests of Rekenhuis. De gewijzigde AGENTS-instructies zijn meegenomen: eerst concept-PR, lokaal controleren, pas daarna gereed voor review; geen workflowwijzigingen. De remote voorbereidingsbranch vertrekt van de gecontroleerde actuele main. Lokale tests betreffen de genoemde checkout met dezelfde Rekenlab-code; algemene sitecontroles daarvan zijn geen bewijs voor alle recentere main-wijzigingen.

Leesbasis: [ontwikkelafspraken](ONTWIKKELAFSPRAKEN.md), [prototype/G1](rekenlab-prototype.md), [G2](../bronnen/rekenlab/g2-kalibratie.md), [G3](../bronnen/rekenlab/g3-herhaling-resultaten.md), [fase 37](rekenlab-fase37-datastructuur.md), [herbouw](rekenlab-herbouw-vaardighedenbank.md), [ontwerpbank](rekenlab-vaardighedenbank-ontwerp/vaardigheden.json), [fase 38](rekenlab-fase38-beoordeling.md) met individuele beoordelingen/inpassing, [getalbegrip](rekenlab-getalbegrip-generatoren.md), [plus/min](rekenlab-optellen-aftrekken-generatoren.md), [1a](rekenlab-bouwronde1a.md), [1b](rekenlab-bouwronde1b.md), [startblokkade](rekenlab-startblokkade.md), [feedback](rekenlab-feedback/overdracht.md), [taal/antwoordvormen](rekenlab-taal-antwoordvormen/overdracht.md) en [actuele broninstructies](../bronnen/rekenlab/LEESMIJ.md). De actuele overdrachtmap bevat nog geen decimale generatoroverdracht; Claudes code/API en definitieve tiers zijn dus nog geen geverifieerde afhankelijkheid. Open PR's bij controle: #95/#96, beide andere labs.

## 1. Bestaande exacte rekenkunde en correctie

`site/wiskunde/rekenlab/rational.mjs` maakt uit cijferstrings gereduceerde BigInt-breuken. `0,10`, `0.1` en `0,100` worden exact 1/10; `0,1 + 0,2` wordt exact 3/10 via `add`. Vergelijken gebruikt kruisproducten. Geen epsilon of binaire floatingpointberekening nodig voor rekenantwoorden.

De parser accepteert maximaal 15 gehele cijfers en 12 decimalen, ook negatieve waarden, gemengde breuken en correcte groepen van drie cijfers met gewone/NBSP/smalle NBSP-spatie. `1 234,50` is 1234,5. `12.006` blijft 12,006, nooit 12006. `.5`, `,5`, wetenschappelijke notatie, meerdere decimaaltekens en 13 decimalen worden geweigerd. Houd deze grenzen; maak nieuwe generatorwaarden uit gehele geschaalde waarden of exacte strings, nooit uit `0.1 + 0.2`. BigInt zelf mag niet in de JSON-opslag of publieke payload terechtkomen.

`check.mjs` is de enige corrector. `number`, `sequence` en `table` vergelijken exacte waarden: bij 0,5 zijn `0,50`, `0.5` en `1/2` gelijk. Reeksen gebruiken **puntkomma**, zodat de decimale komma intact blijft. `choice` vergelijkt tekst, afgezien van de bestaande uitzondering voor gegroepeerde gehele getallen: optie `0.5` accepteert niet automatisch `0,50`. Gebruik bij keuzes een stabiele optiewaarde met een zichtbaar Nederlands label en dezelfde waarde bij bediening; wijzig niet stilzwijgend alle historische choices.

De huidige `number`-correctie toetst geen verplicht aantal decimalen. Voorstel: in deze beperkte ronde waarde juist beoordelen; een afgerond antwoord `4,50` mag ook `4,5` zijn. Precisie in de vraag hoort bij de rekenhandeling, zichtbare eindnullen bij de presentatie. Als zelfstandige decimale schrijfwijze of het exact aantal geschreven decimalen moet worden gemeten, is een expliciete aanvullende notatieregel met aparte feedback nodig. Niet doen alsof het huidige waardeantwoord dat al bewijst. Ook g.036-equivalentie vraagt een echte taak/keuze: alleen een waarde invullen bewijst geen herkennen van beide schrijfwijzen.

## 2. Komma, afronding en mobiele invoer

`language.mjs` vervangt punten tussen cijfers in de prompt door komma's; `app.mjs` doet dit voor tabellen, assen en coördinaten. Hints, antwoorduitleg en keuzeopties gaan niet allemaal door dezelfde formatter. Een nieuw `number`-antwoord krijgt buiten bestaande uitzonderingen de onjuiste instructie **“Schrijf een heel getal.”** Het gewone antwoordveld heeft geen decimaal inputmode; alleen g.002/g.005 krijgen `numeric`. Nieuwe IDs alleen registreren is daarom onvoldoende.

Noodzakelijk bij latere integratie: een gerichte decimale antwoordinstructie, `inputmode="decimal"` voor één decimaal antwoord, Nederlands geformatteerde zichtbare waarden in prompt/opties/hints/uitleg/lijn/tekstalternatief en geen `type=number`-afhankelijkheid voor komma-invoer. Houd interne canonieke waarden gescheiden van labels. Bewaar gewenste weergaveprecisie apart, want de rationale kern reduceert eindnullen. Geen globale tekstvervanging die versie-IDs of technische metadata verandert.

Een reeksveld heeft ook `;` nodig; een mobiel decimaaltoetsenbord biedt dat niet noodzakelijk. Gebruik voor de eerste integratie liever vergelijken met teken/keuze en één numeriek antwoord. Als ordenen wordt opgenomen: behoud een bruikbaar teksttoetsenbord of ontwerp afzonderlijke velden, en test Tab/Enter, komma en puntkomma op echte apparaten. Geen nieuwe algemene invoercomponent nodig voor de overige taken.

Afronden: implementeer in Claudes maker of een gedeelde exacte helper op geschaalde gehele waarden; geen `Math.round(Number(x)*100)/100`, `toFixed` als rekenorakel of achtereenvolgens afronden. Voorlopige scope: niet-negatieve eindige decimalen, positieve halve gevallen naar boven. Grenzen: 1,004→1,00; 1,005→1,01; 2,675→2,68; 9,995→10,00 op twee decimalen; 1,449→1,4 op één decimaal (geen 1,5 via tussenafronding). Negatieve afronding vraagt eerst een expliciete conventie; parserondersteuning is geen goedgekeurde generatorscope.

## 3. Hergebruik getallenlijn

De interactieve `integer-line.mjs` uit 1b is de beste basis: plaatsing gebeurt met **streepjesindices**, niet met numerieke waarde. Gelijke intervallen, responsieve SVG, pijl, tekstalternatief, toetsenbord/touch, reset en hulpregistratie zijn bruikbaar voor decimalen. Geen tweede lijnengine bouwen. De oude breuklijn (`numberline` in app) is een ander model, vanaf nul en met teller/noemer; niet ombouwen voor deze scope.

De huidige integerformatter groepeert cijfers in `String(n)` zonder onderscheid tussen geheel en fractiedeel en zet geen decimale komma. Gebruik hem niet rechtstreeks voor decimalen. Voeg later een expliciete formatter/adapter toe met gelijkblijvende gehele weergave. Publieke labels zijn uitsluitend zichtbare, veilig geformatteerde waarden; `description` noemt dezelfde informatie. Schaalbegin, stap en antwoord blijven intern. Bereken labels exact uit geschaalde waarden; nooit herhaald floatingpoint optellen.

Voorstel eerste lijnscope: aflezen op streepjes, ontbrekend label of stap, met herkenbare ankers zoals 0,4 en 0,6 en een pijl bij 0,5. Geen schatten tussen streepjes of nieuwe sleepconstructie. Let op: **aflezen bewijst niet zelfstandig plaatsen**. g.037 heet vergelijken en plaatsen; bij alleen aflezen blijft de claim expliciet gedeeltelijk. Voor volledige plaatsingsdekking is later een afzonderlijke antwoordhandeling nodig: leerling kiest een streepjesindex bij gegeven waarde, met exact discrete correctie. De bestaande telhulp is daarvoor ongeschikt als antwoord: zij markeert ondersteuning. Activeer geen volledige bundelbeheersing voordat dit inhoudelijk is besloten en beide onderdelen aantoonbaar zijn gedekt. De XY-tolerantie 0,12 is geen decimale antwoordmarge.

## 4. Inpassing van de vijf IDs en versies

Behoud alle 28 bestaande IDs, hun varianten en historie. Voeg alleen `rk.g.036`, `.037`, `.038`, `.039`, `.042` toe; geen aliases vanuit b.* of bestaande gehele IDs. De ontwerpfamilie gf.g.13 wordt niet vanzelf een runtimegenerator. Elke vraag heeft één primaire skillId; gedeelde helpers of geldcontext leveren geen dubbele credit. g.042 met een numeriek eindantwoord bewijst uitvoeren, niet de in de ontwerpbank genoemde verklaring van het plaatswaarde-effect.

Voorstel nieuwe generatorversie **2.3.0**, uitsluitend na acceptatie. Cruciaal: de façade ondersteunt nu 2.2.0 via de variabele `generatorVersion`. Die verhogen zonder aanvullende dispatch zou 2.2.0 verwijderen. Leg daarom eerst een historische `v22Variants`-cohort van de bestaande 28 vast, voeg expliciete 2.2-dispatch toe en gebruik die ook in `session.mjs` bij variantselectie. Historische versies moeten de vijf nieuwe IDs weigeren. Behoud seedmenging, variantvolgorde, vraag-ID's en gerichte tafelparameters.

Werk bij implementatie samenhangend bij: `versions.mjs` (ondersteuning/kalibratie), `skills.mjs` (registratie, tiers, gesloten coverage en gerichte voorkennis), `generators.mjs` (dispatch/adapter), `session.mjs` (historische cohort), `language.mjs`, `app.mjs`, lijnadapter en zo nodig gerichte feedback in `check.mjs`. Geen brede refactor. Canonieke nieuwe makers blijven onder `bronnen/rekenlab/`; spreek met Claude af welke exports, varianten, hints, privédata, coverageKeys en schaalgrenzen de adapter ontvangt. De bestaande bouwroute moet die bronnen deterministisch spiegelen; daarna `bouw-browser.py` voor de feitelijk geladen `.js`-modules. Alleen `.mjs` aanpassen herintroduceert de productie-MIME-valkuil.

Actieve sessies 1.0.0/2.0.0/2.1.0/**2.2.0** blijven op hun eigen versie, selectie, seed en pending vraag; pas een nieuwe sessie gebruikt 2.3.0. Schema 1, `rekenlab_v1`, evidenceVersion 2 en resultaatcontract 1.0 blijven gelijk zolang geen nieuw verplicht veld nodig is. Oude bewijzen worden niet opnieuw beoordeeld, gekopieerd of met nieuwe dekking aangevuld. Nieuwe IDs beginnen zonder bewijs. Een onbekende versie blijft een fout; geen algemene toestemming voor alle 2.x-versies.

## 5. Voorvaardigheden: geen algemene toegangspoort

De ontwerpbank noemt voorwaardelijke relaties, geen uitvoerbare toelatingsregels. De bestaande `prerequisiteFor()` kiest bij veel rk.-IDs eenvoudig de eerste voorvaardigheid. Daarom niet blind de centrale lijsten importeren: ondersteunende metadata kan anders onbedoeld G1-routering worden. Eerste voorstel voor nieuwe IDs: geen externe fallback zonder specifiek herhaald foutvermoeden; eigen hints/eenvoudiger taak blijven bereikbaar.

| Doel | Werkelijk taakgebonden basis en mogelijke hulp | Geen algemene blokkade |
|---|---|---|
| g.036 | Plaatswaarden lezen; g.003 alleen bij aantoonbaar geheel plaatswaardeprobleem. Tienden/honderdsten kunnen via geld/maat of uitleg worden opgebouwd. | g.024 is niet actief; volledige breukbank is niet vereist. |
| g.037 | Decimale waarde vergelijken; lijnintervallen alleen bij lijnvragen. Bij plaatswaardefout eventueel g.036, bij intervallen eerst eigen lijnhulp. | Geen g.005-poort voor tekstvergelijking; tekenverwarring bewijst geen plaatswaardetekort. |
| g.038 | Doelplaats, buren en halve grens; eventueel g.036 bij herhaald positietekort. | g.006 niet eerst volledig beheersen; afrondingsrichting binnen eigen taak helpen. |
| g.039 | Plaatswaarden uitlijnen; plus/min afhankelijk van werkelijk gevraagde bewerking. | Geen gelijktijdige g.008 én g.009-poort; centen/aanvullen blijven geldig. |
| g.042 | Waarde-effect van factor 10/100/1000; g.036 alleen bij decimale gevallen. | Niet-actieve g.010/g.013 blokkeren niets; geen hele tafelbank als toegangseis. |

Houd G1-hulp begrensd en terugkeer naar doelvragen intact. Geen recursieve ketens, geen hulp bij één ambigu foutantwoord, geen automatische credit voor de geholpen basisvaardigheid uit het oorspronkelijke antwoord. Tiers blijven per vaardigheid en zijn geen leerjaar- of 1F/2F-slot.

## 6. Ontworpen regressies en acceptatiecriteria

Onderstaande proeven zijn **ontwerp voor de integratieronde**, geen reeds geslaagde decimale tests. Voeg ze toe aan de bestaande modelverzamelaar en gerichte browserproeven; geen nieuwe workflow.

| Regressie | Concrete proef en vereiste uitkomst |
|---|---|
| Historische reproductie | Vóór codewijziging een 2.2-fixture vastleggen met alle bestaande skill/tier/variant-combinaties, minimaal 500 seeds, plus actieve saves met keuze, lijn/hulp, breuk, grafiek en gemengde reeks. Exacte replay van volledige interne vraag inclusief features/antwoord/ID. Bestaande v1/v2/v21-fixtures blijven ongewijzigd; oude versies weigeren nieuwe IDs. |
| Voortgang/herstel | Herladen vóór antwoord, na hint, na eerste fout en verbetering, na vijf en na tien antwoorden. Pending inhoud/uitgiftetijd, opties, geholpen-vlag, tiers, historie, planner en eerste-feitenledger blijven behouden. Geen dubbele telling. Geblokkeerde opslag blijft oefenen toelaten; beschadiging bewaart herstelkopie en geldige onderdelen. |
| Exactheid/notatie | Onafhankelijk geschaald-geheel/BigInt-orakel voor plus, min, vergelijken, afronden en machten van tien. Komma/punt, eindnullen, spaties, nul, ongelijke decimalenlengte, overgangen en ongeldige invoer. `0,7 > 0,65`, `0,40 = 0,4`, `2,5+0,37=2,87`, `1-0,01=0,99`, `0,37×100=37`, `37:1000=0,037`. Choice-label/waarde apart controleren. |
| Nieuwe makercontracten | Alle vijf IDs × vijf tiers × iedere afgesproken variant × minimaal 500 seeds; nul/grenzen/halven bewust construeren. Determinisme, begrensde constructietijd, unieke afleiders, geen correct foutpatroon en geen verborgen antwoord/scaal in workerpayload. Aantallen uit definitieve variantlijsten afleiden. |
| G1 | Gemengde oude/nieuwe doelen met sterk ongelijke tiers; herhaald foutvermoeden, begrensde hulp en terugkeer, alle gekozen doelen bereikbaar. Niet-actieve voorwaarden en ontbrekende beheersing blokkeren starten niet. Teken-/notatiefout leidt niet automatisch naar rekentekort. |
| G2 | Gesloten, per skill beoordeelde coverageKeys; minStructures gelijk aan vereiste set. Voorlopig zes inhoudsgevallen, minimaal twee varianten en tier >=3 naast bestaande criteria, pas vastzetten na bereikbaarheidstest. g.039 vereist plus én min; g.037 vereist afgesproken vergelijk-/lijnhandeling; g.042 beide richtingen. Eindnullen, context of verwisselde addenden maken geen nieuw inhoudsgeval. Canonieke numerieke waarden in contentKey, betekenisvolle doelprecisie/handeling wel onderscheiden. Hints/verbeteringen tellen niet als zelfstandig nieuw bewijs. |
| G3 | Gesimuleerde tijd vóór/op/na herhaaldatum; pending controle, gedeeltelijk bewijs, fout/hint, lager niveau, herstel en meerdere cycli. Alleen nieuwe zelfstandige uitgiften na controlestart tellen. Verlies/herwinnen bewaart hetzelfde eerste feit. Nieuwe skills krijgen geen oud afgeleid bewijs. |
| Contract 1.0 | Gemengde afgeronde, actieve en afgebroken exports door bestaand schema én ongewijzigde Rekenhuis-validator. Tien eerste antwoorden bepalen completedTen/allTenCorrect; verbetering verandert eerste fout niet. Herhaalde ongewijzigde export stabiel, veranderde actieve export andere identiteit; geen dubbele eerste-beheersingsgebeurtenis. difficultyRelation blijft die vóór beantwoording. |
| Browser/mobiel | Werkelijke bootstrap/browser-.js en worker, inclusief foute .mjs-MIME-test. Chromium/WebKit op 375/390/430/768/1280 px; komma typen/plakken, keuze, focus, Tab/Enter, lijn/telhulp/reset/herladen, tekstalternatief en geen labeloverlap/overloop. Geen consolefouten, 404 of externe requests. Fysieke iPhone/Android-toetsenbordproef apart: emulatie bewijst de aangeboden toetsen niet. |

Acceptatie vóór activering: makerscope en vijf tiers per ID beschreven; meetclaims passen bij de werkelijk uitgevoerde handelingen; alle voorgeschreven structuren zijn bereikbaar in lange seedstromen; oude sessies en fixtures gelijk; geen onnodige voorkennisblokkade; exacte randgevallen goed; oude model-/browserregressies groen; beide distributiecontroles groen; gemengde uitvoer geaccepteerd door Rekenhuis zonder wijziging daar. Een onopgeloste plaatsingsclaim of notatieclaim mag niet stilzwijgend volledige beheersing opleveren.

## 7. Beperkte integratievolgorde en risico's

1. **Contract met Claude vastleggen.** Makerexports, varianten, niet-negatieve eindige scope, tiergrenzen, afrondconventie, canonieke strings, hints, coverage en publieke/privédata beoordelen. Geen parallelle tweede maker schrijven. Beslis expliciet over plaatsen versus aflezen en numerieke uitvoering versus verklaren.
2. **Compatibiliteitsbasis vastzetten.** 2.2-fixtures en actieve saves vóór wijziging; historische cohort en 2.3-dispatch ontwerpen. Nog geen nieuwe vaardigheid activeren.
3. **Kleine verticale koppeling g.036.** Exact antwoord, juiste komma/instructie, mobiel, voortgang en export door de echte worker. Daarna g.042 met dezelfde helpers, vervolgens g.038 met exacte grensgevallen.
4. **g.039 en g.037 toevoegen.** Beide rekenbewerkingen afzonderlijk dekken; g.037 eerst vergelijken, daarna de afgesproken lijnhandeling. Lijnwijzigingen bewijzen tegelijk dat g.005 identiek blijft. Een tussenstap mag geen volledige bundelclaim geven.
5. **Gezamenlijke acceptatie.** Alle vijf pas op de nieuwe defaultversie aanbieden na de volledige regressie, bron/browserbouw en review. Geen tussentijdse productiepublicatie; latere code-PR afzonderlijk beoordelen.

| Risico | Prioriteit en beheersing |
|---|---|
| Oude 2.2-sessie valt uit door versiebump | Hoog: expliciete 2.2-dispatch/cohort en vooraf opgeslagen replay. |
| Floatingpoint-afrondfout of foutlabel | Hoog: geschaalde gehele constructie en onafhankelijk orakel, formatter los van rekenwaarde. |
| Aflezen/uitkomst wordt te brede beheersingsclaim | Hoog: g.037/g.042-meetgrens en gesloten bewijssets vooraf besluiten. |
| Nieuwe metadata wordt onbedoelde G1-poort | Hoog: specifieke foutgestuurde routes, geen centrale graph importeren. |
| Browserkopie verouderd of MIME-blokkade terug | Hoog: beide deterministische bouwcontroles en echte productie-entry testen. |
| Decimalen goed gerekend maar invoer/tekst verkeerd | Middel: decimale instructie, labels/hints/uitleg en fysieke toetsenbordproef. |
| Cosmetische variatie levert schijnbare G2-dekking | Middel: numeriek canonieke contentKeys, gebalanceerde constructies en lange gemengde reeksen. |
| Nieuwe regel verandert oude correctie | Hoog: geen globale choice-/notatiewijziging; historische scoring en feedback regressief toetsen. |

## 8. Werkelijk uitgevoerd in deze voorbereiding

Exacte parser-/correctorprobes op de ongewijzigde code bevestigen de voorbeelden hierboven, inclusief het verschil tussen `number` en `choice`. Bron-/distributiecontrole: **10 bestanden in orde**; browserdistributie: **26 modules in orde**. Algemene lokale repositorycontrole: **83 HTML-bestanden gecontroleerd, alles in orde**. Deze aantallen zijn waarnemingen, geen vaste testnormen.

`node --test bronnen/rekenlab/tests/model.test.mjs` is geslaagd (exitcode 0; runner rapporteert één verzamelbestand, geen fouten of overgeslagen bestanden). `python3 tools/browsertest.py` is geprobeerd maar stopte vóór browserstart: de sandbox weigert het openen van de lokale serversocket (`PermissionError: Operation not permitted`). Daarom geen nieuwe browser- of visuele acceptatie geclaimd. De bestaande browserbewijzen uit eerdere overdrachten zijn geen nieuwe testuitslag voor decimalen. Nieuwe decimale generatoren, echte mobiele toetsenborden en een nieuwe geïntegreerde resultaatreeks zijn in deze voorbereidingsronde niet getest. Er is geen productiecode aangepast en geen merge/publicatie gestart.
