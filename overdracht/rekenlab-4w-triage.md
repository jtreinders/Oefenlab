# Rekenlab – triage van de 88 nog niet volledig gedekte ontwerpdoelen

**Bronmoment:** 29 november 2026; generator 2.20.0 op `main`. **Bronnen:** `bronnen/rekenlab/inventarisatie/backlog.json` (88 open doelen), `dekking.json` (162 catalogusregels) en `LEESMIJ.md`. **Aanleiding:** issue #815.

## Wat de cijfers wel en niet zeggen

- **74/162** ontwerpdoelen zijn `actief_binnen_broncontract`; **88/162** nog niet volledig: **21** gedeeltelijk actief, **20** gedeeltelijke runtimeoverlap, **3** bronprototypes en **44** ontbreken. Er zijn **115** actieve runtimevaardigheden; dat is geen alternatief telcriterium voor curriculumdekking.
- Scores en afhankelijke doelen hieronder zijn **bestaande backlogvelden**, geen ontwikkeluren. Inspanning **S/M/L** is een **voorlopige triage-inschatting van deze audit**, gebaseerd op bestaand bronhergebruik, nieuwe presentatie, proces-/bewijsrisico en noodzaak van een nieuwe generator. Nader brononderzoek kan die veranderen. Een `M/L` is uitdrukkelijk **niet** een bewezen snelle reparatie.
- Bij ontbrekende doelen zegt de bestaande backlog vaak slechts *geen zelfstandige generator*: de kolom ontbrekend bewijs is dan géén volledige didactische specificatie. Lees eerst `learningGoal`, `requiredTaskTypes`, `teacherReview` en referentieankers uit de catalogus voordat je code bouwt.
- **Nooit** status naar volledig veranderen op basis van uitsluitend een bestaand eindantwoord, overlap of bronprototype. Alle 162 catalogus-ID's blijven zelfstandig verifieerbaar; een gedeelde UI of generator mag meerdere doelen bedienen als het bewijs per doel gescheiden is.

## Voorstel bouwvolgorde

**4W: vier bestaande makers gericht versterken**, bij voorkeur twee kleine bronpakketten gevolgd door één integratie-PR. De catalogus bevestigt dat de doelen al gedeeltelijk actief zijn. Deze keuze optimaliseert hergebruik en afhankelijkheden, maar vergt zelfstandige bewijsstappen: `rk.g.012` (11 afhankelijke doelen), `rk.g.013` (8), `rk.g.008` (14) en `rk.g.039` (3). Samen **36 afhankelijkheidsverwijzingen**, *niet* 36 unieke leerdoelen en *geen* gegarandeerde winst van vier volledig afgedekte doelen.

**4X: voorlopig te heroverwegen**, geen impliciete GO: `rk.g.027`, `rk.g.016`, `rk.b.002`, `rk.b.004`. Eerst onafhankelijk bewijs en aansluiting bij bestaande makers beoordelen. **`rk.m.001` apart via #584**, omdat keuze van grootheid/eindantwoord én versiegekoppelde docentbeoordeling niet mogen worden omzeild.

**Daarna:** prioriteren per domein en onderwijsplaatsing; niet mechanisch hoogste score kiezen. De 44 ontbrekende doelen vragen eerst inhoudelijke specificatie, omdat het backlogveld `needed` daar weinig detail geeft. Afzonderlijke producten voor po/vo niet dubbel tellen. Geen nieuwe versie vóór inhoudelijke vrijgave.

## Alle 88 open doelen

Volgorde is de bestaande backlogvolgorde (aflopend op vooraf berekende score, met overige broncriteria). *Afh.* is het aantal afhankelijke doelen volgens de backlog; *UI* betreft de bestaande indicator `newPresentation` en sluit andere UI-werkzaamheden niet uit.

| ID | Ontwerpdoel | Huidige status | Score | Afh. | Nieuwe presentatie | Inspanning (schatting) | Route | Open bewijs / beperking volgens backlog |
| --- | --- | --- | ---: | ---: | :---: | --- | --- | --- |
| `rk.g.012` | Producten met gehele getallen berekenen | Actief, gedeeltelijk | 74 | 11 | nee | M/L – zelfstandig procesbewijs | 4W kandidaat | Plaatswaardedelen en product; zelfstandig kiezen en verantwoorden van een strategie ontbreekt. |
| `rk.g.013` | Delen als verdelen en groeperen | Actief, gedeeltelijk | 74 | 8 | nee | M/L – zelfstandig procesbewijs | 4W kandidaat | Groepsgrootte en aantal groepen afzonderlijk, steeds met uitkomst én betekenis; geen bewijs voor vrije modelkeuze of delen met rest. |
| `rk.g.027` | Gelijkwaardige breuken bepalen | Overlap, gedeeltelijk | 74 | 3 | nee | M – contract/overlap | 4X heroverwegen | Componenten en voorgeschreven noemer beschikbaar, zonder volledige curriculumclaim. |
| `rk.g.047` | Machten met gehele exponenten gebruiken | Ontbreekt | 74 | 6 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.g.016` | Quotiënt en rest berekenen | Overlap, gedeeltelijk | 70 | 2 | nee | M – contract/overlap | 4X heroverwegen | Exact q/r-contract beschikbaar voor positieve gehele delers; geen brede contextclaim. |
| `rk.g.021` | Een rekenprobleem in stappen oplossen | Overlap, gedeeltelijk | 66 | 4 | nee | L – bewijsafbakening | Backlog | Enkelvoudige a.context-uitkomst bewijst geen zelfgekozen meerstappenplan. |
| `rk.g.029` | Breuken vergelijken | Overlap, gedeeltelijk | 66 | 1 | nee | M/L – zelfstandig procesbewijs | Backlog | Vier vergelijkingsstructuren; geen strategieclaim uit eindantwoord. |
| `rk.g.031` | Gelijknamige breuken optellen en aftrekken | Overlap, gedeeltelijk | 66 | 1 | nee | M – contract/overlap | Backlog | Optellen/aftrekken beschikbaar met niet-negatieve uitkomsten; geen waargenomen eenheidsbegrip. |
| `rk.g.008` | Optellen van gehele getallen | Actief, gedeeltelijk | 62 | 14 | nee | M/L – zelfstandig procesbewijs | 4W kandidaat | Eindantwoord observeert geen gekozen optelstrategie. |
| `rk.g.011` | Tafelverbanden beschikbaar hebben | Overlap, gedeeltelijk | 62 | 0 | nee | M – contract/overlap | Backlog | Correctheid van tafelantwoord meet geen memoriseren of automatiseringssnelheid. |
| `rk.g.015` | Ontbrekende factor vinden | Overlap, gedeeltelijk | 62 | 0 | nee | M/L – zelfstandig procesbewijs | Backlog | Beide factorposities beschikbaar; geen strategie- of procedurebewijs. |
| `rk.g.017` | Een rest in een situatie interpreteren | Overlap, gedeeltelijk | 62 | 0 | nee | M – contract/overlap | Backlog | Contexten rest/capaciteit beschikbaar; volledige variatie van restbetekenissen niet bewezen. |
| `rk.g.028` | Breuken volledig vereenvoudigen | Overlap, gedeeltelijk | 62 | 0 | nee | M/L – zelfstandig procesbewijs | Backlog | Waarde en irreducibele notatie gecontroleerd; geen waargenomen factorstrategie. |
| `rk.g.030` | Breuken ordenen | Overlap, gedeeltelijk | 62 | 0 | nee | M – contract/overlap | Backlog | Ordening beschikbaar; expliciete gelijke-waardencontracten vragen aanvulling. |
| `rk.g.032` | Ongelijknamige breuken optellen en aftrekken | Overlap, gedeeltelijk | 62 | 0 | nee | M – contract/overlap | Backlog | Begrensde positieve breukbewerkingen; geen algemene getekende breukalgebra. |
| `rk.g.052` | Rekenmachine-invoer en uitkomst controleren | Ontbreekt | 62 | 3 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.008` | Een formule invullen | Overlap, gedeeltelijk | 60 | 6 | ja | M/L – aanvullende interactie | Backlog | Alleen lineaire formules; catalogus beschrijft ruimer gegeven formules. |
| `rk.g.048` | Vierkantswortels berekenen en schatten | Ontbreekt | 58 | 2 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.011` | Grafiekwaarden en extrema lezen | Overlap, gedeeltelijk | 52 | 4 | ja | M/L – aanvullende interactie | Backlog | Alleen lineaire grafiek; extrema bij niet-lineaire vormen ontbreken. |
| `rk.m.001` | Grootheid en eenheid kiezen | Bronprototype | 52 | 8 | nee | L – gekoppelde docentbeoordeling | Apart #584 | 4G T1–T3 en 4I T4/T5. Vrijgave vraagt zelfstandig leerlingbewijs voor de keuze van grootheid en eenheid en gekoppelde docentbeoordeling van het open meetplan. Zie #584. |
| `rk.g.044` | Negatieve getallen interpreteren en ordenen | Actief, gedeeltelijk | 50 | 5 | nee | M – makeruitbreiding | Backlog | Positie, ordening, tegengetal en afstand; tekstalternatief bewijst tellen vanaf een ijkpunt maar geen visueel aflezen. |
| `rk.g.049` | Grote en kleine getalnotaties interpreteren | Ontbreekt | 50 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.g.053` | Contextueel afronden en nauwkeurigheid kiezen | Ontbreekt | 50 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.002` | Tabelgegevens vergelijken | Overlap, gedeeltelijk | 48 | 1 | nee | M – contract/overlap | 4X heroverwegen | Verschil/extremum beschikbaar; conclusiebereik vraagt aanvullende vormen. |
| `rk.b.004` | Ontbrekende tabelwaarden met regel | Overlap, gedeeltelijk | 48 | 1 | nee | M/L – zelfstandig procesbewijs | 4X heroverwegen | Lineaire regelmatige tabellen; regelrechtvaardiging niet zelfstandig geobserveerd. |
| `rk.g.045` | Optellen en aftrekken met negatieve getallen | Actief, gedeeltelijk | 46 | 4 | nee | M/L – zelfstandig procesbewijs | Backlog | Getekende sommen, temperatuurverandering en ontbrekend getal; een uitkomst toont geen gekozen strategie. |
| `rk.m.008` | Een meetschaal aflezen | Bronprototype | 44 | 3 | nee | L – prototype/contract | Backlog | T1-overlap uit .010; afzonderlijke .008-generator ontbreekt, geen dubbele credit. |
| `rk.v.001` | Verhoudingstaal en referentiegrootheid | Actief, gedeeltelijk | 44 | 5 | nee | M – makeruitbreiding | Backlog | Begrensde verhoudingsinterpretatie; vrije toelichting vraagt docent. |
| `rk.v.021` | Lengte oppervlakte en inhoud bij schalen | Ontbreekt | 44 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.v.026` | Wisselkoersen en tarieven toepassen | Ontbreekt | 44 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.g.002` | Gehele getallen lezen en schrijven | Actief, gedeeltelijk | 42 | 3 | nee | M – makeruitbreiding | Backlog | Getalnaam kiezen is geen vrije spellingproductie. |
| `rk.g.005` | Gehele getallen op een getallenlijn | Actief, gedeeltelijk | 42 | 5 | ja | M/L – aanvullende interactie | Backlog | Aflezen en ontbrekend label; niet iedere vorm vraagt zelfstandig plaatsen. |
| `rk.g.026` | Gemengde en onechte breuken omzetten | Actief, gedeeltelijk | 42 | 0 | nee | M – makeruitbreiding | Backlog | Breuk en gemengd getal in beide richtingen, met vereiste notatie; geen vrije modeltoelichting. |
| `rk.g.039` | Decimale getallen optellen en aftrekken | Actief, gedeeltelijk | 42 | 3 | nee | M – makeruitbreiding | 4W kandidaat | Exacte som/verschil; uitlijnen van plaatswaarden niet waarneembaar uit eindantwoord. |
| `rk.g.040` | Decimale getallen vermenigvuldigen | Actief, gedeeltelijk | 42 | 3 | nee | M – makeruitbreiding | Backlog | Exact product; orde-van-groottecontrole niet altijd zelfstandig bevraagd. |
| `rk.b.007` | Coördinaten plaatsen | Overlap, gedeeltelijk | 40 | 1 | ja | M/L – aanvullende interactie | Backlog | Punten plaatsen beschikbaar; grafiekbewijs wordt niet naar dit ID overgedragen. |
| `rk.b.012` | Grafiekverloop beschrijven | Overlap, gedeeltelijk | 40 | 1 | ja | M/L – aanvullende interactie | Backlog | Alleen lineair; periodiek gedrag ontbreekt (eerder fase38 F02). |
| `rk.g.022` | Deelbaarheid en veelvouden herkennen | Actief, gedeeltelijk | 38 | 2 | nee | M/L – zelfstandig procesbewijs | Backlog | Delers en veelvouden binnen afgebakende vormen; geen vrije redenering over deelbaarheid. |
| `rk.g.042` | Schalen met machten van tien | Actief, gedeeltelijk | 38 | 5 | nee | L – bewijsafbakening | Backlog | Schalen numeriek getoetst; zelf plaatswaarde-effect verklaren niet automatisch beoordeeld. |
| `rk.g.051` | Rekenwijze en hulpmiddel kiezen | Ontbreekt | 38 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.009` | Een lineaire regel opstellen | Overlap, gedeeltelijk | 36 | 0 | ja | M/L – aanvullende interactie | Backlog | c.fill vult tabel aan maar vraagt geen zelfstandige formuleproductie. |
| `rk.b.013` | Verandering over een interval | Overlap, gedeeltelijk | 36 | 0 | ja | M/L – aanvullende interactie | Backlog | Lineaire waarde/verandering; geen volledige algemene intervalinterpretatie. |
| `rk.m.029` | Cirkeldelen en eigenschappen | Ontbreekt | 36 | 1 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.039` | Omtrek en oppervlakte van cirkel | Ontbreekt | 36 | 1 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.g.033` | Breuk vermenigvuldigen met geheel getal | Actief, gedeeltelijk | 34 | 1 | nee | M – makeruitbreiding | Backlog | Breuk maal geheel als herhaald nemen; geen zelfstandig gekozen herhaalmodel of schaalfactor. |
| `rk.g.034` | Breuken vermenigvuldigen | Actief, gedeeltelijk | 34 | 1 | nee | M/L – zelfstandig procesbewijs | Backlog | Exact breukproduct en expliciet gevraagde onderdelen; geen vrije uitleg van de vermenigvuldiging. |
| `rk.g.046` | Vermenigvuldigen en delen met negatieve getallen | Actief, gedeeltelijk | 34 | 1 | nee | M/L – zelfstandig procesbewijs | Backlog | Exacte producten en quotiënten met tekens en nul; geen afzonderlijk bewijs voor een gekozen tekenredenering. |
| `rk.b.014` | Representaties van een verband verbinden | Ontbreekt | 32 | 2 | ja | L – nieuwe maker + beeld | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.016` | Exponentiële groei en afname | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.017` | Machts- en wortelverbanden | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.018` | Omgekeerd evenredige verbanden | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.019` | Periodieke verbanden interpreteren | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.024` | Een passende gegevensweergave kiezen | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.025` | Misleidende datavoorstellingen beoordelen | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.027` | Gewogen gemiddelde berekenen | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.029` | Spreidingsbreedte en samenvatting beoordelen | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.035` | Lineaire vergelijkingen oplossen | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.036` | Een vergelijking bij een situatie opstellen | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.037` | Een model of conclusie controleren | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.038` | Gelijkwaardigheid van formules onderzoeken | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.009` | Temperatuur en temperatuurverschil | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.015` | Afmetingen uit oppervlakte of omtrek | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.019` | Buitenoppervlak van een lichaam | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.024` | Budget inkomsten en uitgaven | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.037` | Pythagoras toepassen | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.038` | Goniometrische verhoudingen gebruiken | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.040` | Inhoud van ronde en puntige lichamen | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.041` | Digitale opslagmaten interpreteren | Ontbreekt | 32 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.g.023` | Gemeenschappelijke delers en veelvouden bepalen | Actief, gedeeltelijk | 30 | 0 | nee | M/L – zelfstandig procesbewijs | Backlog | Ggd en kgv, ook bij onderling prieme getallen; geen bewijs voor de gebruikte methode. |
| `rk.g.035` | Breuken delen | Actief, gedeeltelijk | 30 | 0 | nee | M – makeruitbreiding | Backlog | Exact breukquotiënt en omkeerfactor; geen zelfstandig gekozen model voor breukdeling. |
| `rk.b.022` | Een lijndiagram met meetgegevens | Ontbreekt | 28 | 1 | ja | L – nieuwe maker + beeld | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.023` | Een cirkeldiagram interpreteren | Ontbreekt | 28 | 1 | ja | L – nieuwe maker + beeld | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.027` | Hoeken meten en construeren | Ontbreekt | 28 | 1 | ja | L – nieuwe maker + beeld | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.010` | Een lineaire grafiek construeren | Overlap, gedeeltelijk | 24 | 0 | ja | M/L – aanvullende interactie | Backlog | Lineaire grafiekcomponenten beschikbaar; geen automatische centrale-ID-credit. |
| `rk.b.015` | Twee verbanden vergelijken | Ontbreekt | 24 | 0 | ja | L – nieuwe maker + beeld | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.040` | Een graaf of netwerk gebruiken | Ontbreekt | 24 | 0 | ja | L – nieuwe maker + beeld | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.028` | Hoekrelaties gebruiken | Ontbreekt | 24 | 0 | ja | L – nieuwe maker + beeld | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.035` | Verschuiven en draaien | Ontbreekt | 24 | 0 | ja | L – nieuwe maker + beeld | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.036` | Gelijkvormig vergroten of verkleinen | Ontbreekt | 24 | 0 | ja | L – nieuwe maker + beeld | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.v.025` | Andere samengestelde grootheden gebruiken | Actief, gedeeltelijk | 24 | 0 | nee | M – makeruitbreiding | Backlog | Prijs/tariefvormen; overige samengestelde grootheden niet uitputtend. |
| `rk.b.034` | Een algoritme volgen en beoordelen | Ontbreekt | 20 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.002` | Met referentiematen schatten | Bronprototype | 20 | 0 | nee | L – gekoppelde docentbeoordeling | Backlog | Open schattingen vereisen docentbeoordeling; geen automatische schattingsbeheersing. |
| `rk.m.016` | Oppervlakte en omtrek vergelijken | Ontbreekt | 20 | 0 | nee | M/L – nieuwe maker | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.b.033` | Getal- en figuurpatronen voortzetten | Ontbreekt | 12 | 0 | ja | L – nieuwe maker + beeld | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.010` | Meetnauwkeurigheid beoordelen | Actief, gedeeltelijk | 12 | 0 | nee | M/L – zelfstandig procesbewijs | Backlog | Instrumentprecisie en afrondintervallen in de vrijgegeven schaalvormen; open schattingen en vrije rechtvaardiging blijven buiten het bewijs. |
| `rk.m.034` | Spiegelingen en symmetrie | Ontbreekt | 12 | 0 | ja | L – nieuwe maker + beeld | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.m.042` | Een figuur uit meetvoorwaarden construeren | Ontbreekt | 12 | 0 | ja | L – nieuwe maker + beeld | Backlog | Geen zelfstandige generator voor dit ontwerpdoel aangetroffen. |
| `rk.v.005` | Evenredig of niet-evenredig onderscheiden | Actief, gedeeltelijk | 12 | 0 | nee | L – bewijsafbakening | Backlog | Getalscriteria; vrije contextrechtvaardiging niet automatisch beoordeeld. |

## Uitvoering en bewijsgrenzen

1. Controleer vóór elke implementatie de actuele `main`, een eventueel nieuwere dekkingsmatrix en parallelle Codex/Claude-branches. De rijlabels zijn **niet** een nieuwe bron van waarheid: alleen `dekking.json` en de reproduceerbare generator bepalen officiële dekking.
2. Start bronpakket A voor `rk.g.012` en `rk.g.013`, pakket B voor `rk.g.008` en `rk.g.039`. Accepteer ze alleen indien een docent en tests het vereiste leerlingbewijs kunnen onderscheiden van een goed eindantwoord. Zo niet, status gedeeltelijk handhaven en ontbrekend contract expliciet noteren.
3. Bestaande historische versies, resultaatcontract, geholpen/zelfstandig onderscheid, browseraccessibility en alle bestaande cases behouden. Ontwikkeltesten gericht; één geplande volledige parallelle browser- en historieregressie bij integratie. Geen `.github/`-wijzigingen of publicatie.
4. Rapporteer per release **werkelijk** aantal actieve runtimevaardigheden en volledig gedekte ontwerpdoelen, inclusief nul winst wanneer de bewijsgrens niet is gehaald.

## Reproduceerbaarheidscontrole van deze audit

- `backlog.json.items`: **88** unieke open ID's (broncontroles geverifieerd bij opstelling).
- `dekking.json.rows`: **162** ID's; elk open ID/status gematcht met een matrixrij.
- Open categorieën: actief gedeeltelijk 21; overlap 20; prototype 3; ontbreekt 44.
- Auditbestand is **alleen documentatie**. Geen runtime- of dekkingsstatus gewijzigd.
