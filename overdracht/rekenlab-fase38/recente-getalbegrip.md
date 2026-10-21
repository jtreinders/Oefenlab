# PR #65 — recente losse getalbegripgeneratoren

De laatste main is `2fdbe4bb8aa4eb73a9f81e9e2907780a70c2902a` (merge PR #65). De eerdere beoordeling begon op `1e25875`. De tussenliggende wijzigingen laten de 162 centrale definities, 44 families, twintig productievaardigheden en Rekenlab-app ongewijzigd. Rekenhuis-wijzigingen zijn alleen als gelijktijdig werk vastgesteld. Deze fase wijzigt die niet.

## Aanwezig versus nog te bouwen

[De overdracht van Claude](../rekenlab-getalbegrip-generatoren.md) en alle vijf modules, gedeelde helpers, index en tests zijn betrokken. `bronnen/rekenlab/getalbegrip/` levert `ontwerp.getalbegrip` versie `0.1.0`, niet geactiveerd. Het is bestaande broncode en geen nieuwe productiefunctionaliteit. De versie is niet automatisch een door de app ondersteunde reproductieversie.

| ID | Bestaand uit PR #65 | Verschil met fase-38-voorstel / vervolg |
|---|---|---|
| rk.g.002 | Getalnamen, cijfers, context; gecontroleerde naamfunctie en eigen teruglees-orakel | Hergebruiken in 1b; taalbron onafhankelijk redactioneel nalopen. De testtitel noemt Taalunie, maar het overdrachtsdocument zegt dat de primaire Taaluniepagina niet is nagelezen. Dus geen onafhankelijke spellingcertificering claimen. Geen vrije-woordcorrector toevoegen |
| rk.g.003 | Cijferwaarde, plaatsnaam, samenstellen, ontbrekende term/totaal eenheden | Hergebruiken in 1a. Voorstel beperkt bereik tot 999999 en laat hergroepering vanaf tier 3 toe; bestaande module tot zeven cijfers en hergroepering pas tier 5. Nul als doelcijfer en expliciete volledige ontbinding missen in bestaande keuze. Pas generator en bewijs aan; niet slechts metadata |
| rk.g.004 | Vergelijken, ordenen, grootste/kleinste, context | Hergebruiken in 1a. Bestaande verzameling bevat unieke waarden, dus geen `=`-antwoord. Voeg gelijkheidsgevallen toe. Bestaande coverageKey meet getalvalkuil, niet alle vijf voorgestelde deelhandelingen. Hogere bereiken lopen nu tot miljard in plaats van het beperktere voorstel |
| rk.g.005 | Lijngegevens, positie, ontbrekend label, midden, letterkeuze | Hergebruiken in 1b; bestaande breukrenderer ondersteunt de nieuwe datavorm niet. Nieuwe toegankelijke 1D-adapter blijft nodig, geen noodzaak voor een nieuwe sleepinvoer |
| rk.g.006 | Direct/contextafronden, inversegrenzen, keuze; halve grens en kettingvalkuil | Hergebruiken in 1a. Voorgestelde gesloten lager/hoger/precies-half-set en cumulatieve tiers vereisen aanpassing: bestaande directe structuren op tier 4/5 hebben geen `five` en sluiten exacte veelvouden uit. Inversegrenzen zijn waardevol later, maar niet stilzwijgend vereist als basisbewijs op tier 1. Miljardbereik begrenzen volgens het goedgekeurde voorstel |
| rk.g.001/.007/.008/.009 | Geen van deze modules in PR #65 | Werkelijk nieuwe generatorcode; g.001 pas 1b, de drie plus/min-records in 1a. Hergebruik random/format/getalhelpers waar passend |

## Grenzen voor hergebruik

- De 19 bestaande varianten worden niet klakkeloos omgezet naar de achttien voorgestelde varianten van negen records. De twee varianten per 1a-skill zijn een samenhangend nieuw voorstel; een adapter mag bestaande makers benutten. Varianten, tierbereik en bewijsverzameling moeten samen worden getest. Als behoud van vier varianten beter blijkt, moet eerst de specificatie en bijbehorende testtelling expliciet worden herzien.
- `contentKey` bevat bij g.004 ordenen nu richting en bij context een contextmarker; g.003 bevat soms structuur/taaknaam. Voor profiel H moet de voorgestelde canonieke wiskundige inhoud gelden. Geen extra inhoudscredit alleen voor een ander verhaaltje of dezelfde verzameling aflopend ordenen. De dekking van essentiële deelhandelingen hoort in coverageKey.
- De huidige losse dekkingstest verlangt minstens twee structuren en twintig inhouden in veertig seeds. Dat bewijst niet dat elke gesloten fase-38-set bereikbaar is binnen actuele gemengde sessies. Ook een hypothese uit een foutpatroon blijft onzeker; de eerste kandidaat in een botsing is niet automatisch de oorzaak.
- Letterkeuzes in `data.options` vragen een zichtbare optiesweergave. De huidige app heeft vrije tekstinvoer, geen universele meerkeuzeknoppen. Voor 1a kan keuze expliciet als tekst met zichtbare opties/tekens en bestaande invoer worden aangeboden; alleen een A–D-sleutel zonder labels is ongeldig. Een wezenlijk nieuwe invoercomponent moet eerst afzonderlijk worden besproken. De losse modules zijn dus geen drop-in app-uitbreiding.
- Gelaagde hints/uitleg, spaties als duizendtalscheiding en patroonherkenning bij sequences zijn losse voorstellen van Claude, geen reeds goedgekeurde fase-38-productiewijzigingen. Voor 1a kan één bestaande hintvorm gebruikt worden; de huidige invoergrenzen en feedback moeten helder blijven. Geen tweede corrector.
- De ontwerp-prerequisites verwijzen onder meer naar nog niet actieve IDs. Neem deze lijst niet rechtstreeks over in G1-routering. Gebruik alleen de begrensde, beschikbare hulp uit het inpassingsvoorstel.
- Geen volledige bronmodule kopiëren naar een tweede concurrerende generator. Kies bij implementatie één canonieke maker met versievaste dispatch/adapter. V1/v2-vragen en oude sessies blijven reproduceerbaar; de losse 0.1.0-uitvoer wordt niet stilzwijgend onder 2.1.0 herlabeld zonder geteste beslissingen.

## Werkelijk uitgevoerd

De bestaande `getalbegrip.test.mjs` is ongewijzigd uitgevoerd: **8/8 geslaagd**. De hoofdloop test negentien varianten (opgeteld over vijf vaardigheden) × vijf tiers × 250 seeds = **23.750 generatorgevallen** (95 parametercombinaties). Per geval worden orakel, gedeelde antwoordcontrole, reproduceerbaarheid en metadata gecontroleerd. Extra tier-/spreidingschecks genereren daarnaast meer vragen; die zijn niet bij de 23.750 opgeteld. De woordtest leest 0–200000 plus 50000 steekproeven terug; dit is interne onafhankelijke implementatiecontrole, geen volledige externe spellingvalidatie.

De suite bevestigt ook dat de vijf IDs niet actief zijn en de app de bronmodules niet laadt. De toekomstige geïntegreerde 12.000-matrix uit het fase-38-testplan is hiermee **niet** uitgevoerd. Er is geen nieuwe runtime-integratie, browsercomponent of beheersingsregistratie getest voor deze vijf IDs.
