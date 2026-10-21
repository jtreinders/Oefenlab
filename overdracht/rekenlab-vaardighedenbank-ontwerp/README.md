# Niet-actieve ontwerpcatalogus van Rekenlab

Status: **voorstel ter beoordeling**. Lees eerst [het analyse- en opleveringsverslag](../rekenlab-herbouw-vaardighedenbank.md). Deze map staat buiten `site/` en wordt nergens door de app geïmporteerd. Een record `rk.*` is een centrale **ontwerp-ID**, geen geactiveerde runtime-skillId. Alle huidige `a.*`, `b.*` en `c.*`-IDs blijven behouden.

## Bestanden en gegevensmodel

| Bestand | Betekenis en bron van waarheid |
|---|---|
| [vaardigheden.json](vaardigheden.json) | Handmatig ontworpen 162 records; canonieke inhoud van deze nieuwe inventarisatie |
| [vaardigheden.schema.json](vaardigheden.schema.json) | Voorgestelde Draft-2020-12-structuur van uitsluitend die ontwerpdata; geen productie- of resultaatcontract |
| [plaatsingsprofielen.json](plaatsingsprofielen.json) | Acht eigen profielen met introductie, consolidatie, herhaling en kandidaatleerwegen; geen officiële jaarlijkse doelen |
| [bronnen.json](bronnen.json) | Negen bronnen en 52 versie-/sectiegebonden ankers; bronsoort apart van status van eigen koppelingen |
| [generatorfamilies.json](generatorfamilies.json) | 44 eigen kandidaatfamilies: modelcluster, structuurvarianten, beoogde antwoordtypen en gedeeltelijk hergebruik |
| [bestaande-koppelingen.json](bestaande-koppelingen.json) | Alle twintig lokale code-identiteiten met versies/varianten en voorlopige gedeeltelijke centrale relaties; `evidenceTransferPolicy=none` |
| [dekking.json](dekking.json) | Reviewmatrix van officiële ankers en elf domeinoverstijgende facetten; onder meer proces- en schoolbewijs |
| [manifest.json](manifest.json) | Broncommit, historische tellingen, nieuwe tellingen en SHA-256-controlehashes van ontwerp-JSON, genormaliseerd naar UTF-8/LF |
| [matrix.md](matrix.md), [vaardigheden.csv](vaardigheden.csv), [families.md](families.md), [bronnen.md](bronnen.md), [dekking.md](dekking.md) | Afgeleide leesweergaven. CSV bevat alle 162 rijen en de jaarcodes expliciet; JSON bevat ook voorwaarden per voorkennis-edge |
| [maak_overzichten.py](maak_overzichten.py) | Reproduceert alleen de leesweergaven en hashes uit bestaande JSON; bedenkt geen vaardigheidsdefinities of IDs |
| [controleer_ontwerp.py](controleer_ontwerp.py) | Zelfstandige controle van relaties, cycli, CSV, tellers, hashes en bestaande lokale IDs; optioneel standaard-JSON-schemavalidatie |
| [test_ontwerp.py](test_ontwerp.py) | Twaalf foutinjecties: onder meer dubbele IDs, onbekende bronnen/relaties, cycli, activatie, bewijsoverdracht en achterhaalde leesweergaven |
| [verschillen.md](verschillen.md), [controles.md](controles.md) | Historische vergelijking en daadwerkelijk uitgevoerde controles/beperkingen |

## Per vaardigheid vastgelegd

`id` is stabiel; `label` en `description` leggen de handeling en inhoudelijke grens vast. `domain` is het primaire projectdomein. Een factorvraag in een geometrische context hoeft geen tweede vaardigheid te worden: ondersteunende domeinrelaties kunnen later worden toegevoegd zonder de primaire handeling te verdubbelen.

`placementProfile` verwijst naar expliciete jaarcodes en rollen. De CSV vouwt ze uit. `placementStatus=provisional` voorkomt dat een eigen planning ongemerkt een officiële jaarverplichting lijkt. Een profiel begrenst geen leerlingtoegang. Jaarplaatsing, taakmoeilijkheid en beheersingsbewijs blijven aparte gegevens.

`prerequisites` bevat per relatie `skillId`, `kind`, een taakvoorwaarde en een voorlopige status. Een noodzakelijke edge geldt alleen waar de taak die kennis vereist. Ondersteunende en diagnostische edges worden niet tot harde voorwaarden gepromoveerd. Deze tekstvoorwaarden zijn geen uitvoerbare routeringsconfiguratie; de G1-regels blijven intact.

`sourceLinks` noemt de externe doel-/sectieankers en `relation=partial_elaboration`. De bronlocatie zelf is gecontroleerd, de didactische verkaveling is eigen ontwerp. De officiële doelteksten worden niet als nieuwe Oefenlab-doelen overgeschreven of vervangen. `taskTypes` en het eigen voorbeeld tonen mogelijke opgaven. `proposedFamilyIds` en `answerKinds` zijn kandidaten, geen lijst van reeds geïmplementeerde mogelijkheden per nieuwe vaardigheid. Een `choice` kan bijvoorbeeld een goede redenering laten herkennen maar bewijst nog niet dat de leerling die zelfstandig formuleert.

`difficultyDimensions` gebruikt dezelfde begrippen als het bestaande features-contract. `evidence` zegt expliciet wat nog niet is gevalideerd en wat een eindantwoord niet bewijst. Er worden nu geen nieuwe beheersingsdrempels vastgesteld. `legacySkillIds` zijn wederkerige verwijzingen naar de voorlopige crosswalk; zij zijn geen aliases of voortgangsmigratie.

## ID- en versiebeleid

De nieuwe ontwerpnamespace is `rk.g.001` enzovoort; families gebruiken `gf.g.01` enzovoort. De lettergroepen helpen bij het lezen van de eerste inventarisatie, maar een latere domeinherindeling hernoemt een bestaande ID niet. IDs bevatten geen tier, leerjaar of bewerkelijk label. Een eenmaal uitgegeven ID wordt niet opnieuw gebruikt of stilzwijgend hernummerd; een vervallen record moet bij een latere schema-uitbreiding als vervallen met reden en eventuele opvolgrelaties bewaard blijven.

Dit ontwerp is versie `0.1.0` / `design-2026-10-21`. Inhoudelijke wijzigingen vragen een nieuwe bankversie, wijzigingsnotitie met betrokken IDs en een reviewbesluit. Bij splitsen of samenvoegen zijn relaties nooit automatisch bewijs voor overdraagbare historische beheersing. De huidige twintig IDs houden hun bestaande generatorversies en vraag-/eventidentiteiten. Een latere implementatie moet ook herstel-whitelists, sessies, G1/G2/G3 en het Rekenhuis-contract toetsen.

## Wijzigen en controleren

Wijzig eerst de canonieke JSON, bespreek inhoudelijke veranderingen per ID en pas zo nodig het versieveld/schema aan. Voeg bronankers toe met documentversie en exacte sectie. Houd de tellers in `manifest.json` in overeenstemming met de werkelijke inhoud; de historische aantallen blijven uitsluitend herkomstgegevens.

Vanuit de repositoryroot:

```sh
python overdracht/rekenlab-vaardighedenbank-ontwerp/maak_overzichten.py
python overdracht/rekenlab-vaardighedenbank-ontwerp/controleer_ontwerp.py
python overdracht/rekenlab-vaardighedenbank-ontwerp/test_ontwerp.py
```

De validator werkt zonder extra pakket voor alle eigen datacontroles en meldt apart of een volledige JSON-schema-check is uitgevoerd. Met `jsonschema` geïnstalleerd wordt ook Draft 2020-12 getoetst; tijdens deze oplevering is dat daadwerkelijk gedaan met versie 4.23.0 buiten de repository. De hashes normaliseren regeleinden zodat Windows-CRLF en Git-LF geen valse inhoudswijziging veroorzaken. De productcode en haar afhankelijkheden worden niet aangepast.

Leesweergaven en hashes opnieuw maken is geen inhoudelijke beoordeling. De datacontrole kan een cyclus of onbekende verwijzing vinden, maar geen verkeerde onderwijskeuze, ongeschikte jaarplaatsing of ontbrekende praktijkvalidatie bewijzen. Bronpagina’s kunnen veranderen; controleer bij een nieuwe versie opnieuw de versie/sectie en behoud eerdere besluiten in Git.
