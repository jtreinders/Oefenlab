# Vergelijkingen oplossen — fase 2

Werkkaart: **Ter controle**. Opdracht: ‘Start fase 2’, met de eerder gegeven toestemming voor bewerkingen. Basis: actuele `origin/main` op 19 oktober 2026 (`3910102`), inclusief de door de eigenaar gemergde fase-1-PR #35. Branch: `codex/vergelijkingen-fase2-grafieken`.

## Afgebakende uitvoering

- Nieuwe oefening **Zelf tekenen** binnen de bestaande grafiekenles (K/T) en de formules-en-lijnenles (T/H). Bestaande onderdelen, niveaus, doelen en voortgang blijven behouden; nieuwe voortgang krijgt een eigen onderdeel-ID.
- Leerling kiest zelf twee verschillende horizontale waarden en berekent de tabelwaarden. Exacte getalcontrole, inclusief negatieve waarden, komma, punt en breuk.
- Leerling plaatst zelf punten. Controle pas na Controleer, met gerichte feedback en de mogelijkheid tot terugnemen/opnieuw proberen.
- Leerling tekent de rechte lijn door twee posities te kiezen. Geen automatische juiste lijn vooraf. Muis en touch gebruiken dezelfde schermcoördinaten; invoervelden bieden een gelijkwaardige toetsenbordroute.
- Na correcte lijnen volgen in de grafiekenles de bestaande snijpuntvragen. Alleen een terecht afgeronde volledige oefening telt mee; getoonde antwoorden tellen niet.

Betrokken bronnen: `lib.js` (voorbeeldantwoord voorbereiden), `graph.js` (stappen en geometrische beoordeling), `pg.js`/`pl.js` (nieuwe generatoren/onderdelen), `extra.css` (aansluiting op bestaande stijl), `build2.py` (overzicht en uitleg), tests en overdracht. Bouwuitvoer blijft binnen `site/wiskunde/vergelijkingen/`.

Risico: omzetting van scherm- naar grafiekcoördinaten en schaalafhankelijke tolerantie, met name bij dalende/steile lijnen en mobiele schermen. Daarom aparte onafhankelijke geometrische tests, foutieve tekeningen en echte browser-events voor muis, touch en toetsenbord. Geen verandering aan inklemprocescontrole, balansvisualisatie, gedeelde componenten of andere labs. Niet mergen of publiceren zonder expliciet releaseakkoord.

## Uitvoering en gedrag

Toegevoegd: `G.gZelf` in pg.js en `G.lZelf` in pl.js. Beide gebruiken dezelfde parameterfamilies en niveaukeuzes als de bestaande begeleide tekenopgaven. `ownTableStep` controleert twee zelfgekozen, verschillende x-waarden en hun exacte formulewaarden; beide punten moeten binnen het zichtbare assenstelsel vallen. `drawLineStep` laat eerst de punten plaatsen en controleren, daarna kiest de leerling zelf twee lijnposities. Een lijn verschijnt pas na twee gekozen lijnposities. Hij wordt pas goedgekeurd na Controleer.

`checkDrawnLine` vergelijkt de getekende lijn op beide uiteinden van het hele zichtbare doellijnstuk. Voor twee rechte lijnen is de maximale afwijking op dat interval aan een uiteinde te vinden. Daardoor voldoet een verkeerd gedraaid lijntje rond één toevallig goed punt niet. Daarnaast moet de lijn bij de geplaatste punten passen. Een verticale lijn, samenvallende lijnpunten, te dicht bij elkaar liggende ankers, ongeldige waarden en punten buiten het kader leveren feedback op.

De eigen getekende lijnen worden bewaard voor de snijpuntvragen en eindweergave; er wordt geen exacte doellijn voor in de plaats gezet. De twee grafieken worden achtereenvolgens getekend. Terugnemen werkt voor de actieve punten of lijnankers; Opnieuw begint de actieve grafiek opnieuw en behoudt al gecontroleerde eerdere lijnen binnen die opgave. Punten aanpassen gaat terug naar de puntstap.

De tolerantie voor punten is 2,5% van de horizontale/verticale aslengte; voor lijnen 2,5% van de verticale aslengte. Lijnankers moeten horizontaal minstens 8% van de asbreedte uiteen liggen. `Graph.onPick` heeft een optionele marge gekregen: uitsluitend de nieuwe tekenstap gebruikt 8 SVG-pixels tikmarge en begrenst randtikken tot de assenrand. Andere afnemers gebruiken de oorspronkelijke standaard zonder marge. Dit is geen verruiming van de numerieke tabelcontrole; handmatig ingevoerde punten moeten binnen het kader liggen.

`stepAnswer` ondersteunt één optionele `reveal`-functie. Daarmee krijgt een getoonde tabel bruikbare voorbeeldpunten voor de volgende stap. De bestaande `ST.shown`-uitsluiting blijft gelden voor de hele poging. Nieuwe voortgang wordt opgeslagen onder `pg.zelf` (doel 2) en `pl.zelf` (doel 3), in de bestaande opslagstructuur. Oude resultaten worden niet gewist. De overzichtskaart bevat nu een extra onderdeel; een eerder volledig voltooide kaart kan daardoor weer een nog te doen onderdeel tonen, terwijl de oude aantallen behouden blijven.

## Tijdens de controle gevonden en hersteld

| Ernst | Geval | Oorzaak | Test en correctie |
|---|---|---|---|
| Laag | Coördinaatvelden ongeveer 220 px hoog | Bestaande `.row input[type=text]` heeft `flex-basis:220px`; in de nieuwe verticale labels werd dat de hoogte | Eerst falende browserassertie op 44..60 px hoogte; alleen nieuwe velden krijgen `flex:0 0 auto` en 46 px hoogte |
| Middel | Twee dicht bij elkaar gekozen tabelpunten worden in een bepaalde plaatsingsvolgorde afgewezen | De puntcontrole koppelde eerst het eerste passende punt, waardoor de tweede koppeling kon mislukken hoewel de omgekeerde koppeling geldig was | Eerst falende DOM-regressie met tabelpunten (0; 0) en (0,2; 0,2); beide één-op-één-koppelingen worden nu gecontroleerd |
| Middel | Correcte tik op de onderste asrand wordt soms geweigerd | Omrekening van schermcoördinaten gaf bijvoorbeeld −10,006 in plaats van −10; een tik precies op de rand kon ook net naast de tiklaag vallen | Eerst falende DOM-regressie met een klik 0,1 pixel over de rand; optionele tikmarge en begrenzen uitsluitend bij nieuwe tekenstappen; volledige browsercontrole herhaald |

## Werkelijk uitgevoerde tests

- Grote generatortest: **490.000 gevallen**, 49 rijen van 10.000, nul fouten en geen gemelde uitzonderingen; vaste seed uit fase 1. Dit is de hele generatorregressie, inclusief de twee nieuwe typen.
- Aanvullende fase-2-geometrie: **20.000 gevallen**, 10.000 per nieuw type, nul fouten; seed `0x20261019`. Beide testreeksen zijn afzonderlijke runs.
- Bestaande gerichte fase-1-regressies: **15 controles geslaagd**.
- Algemene DOM-test: **936 opgaven, 104 onderdelen, 26 iframe-koppelingen**, geslaagd; drie niveaus, navigatie, tabs, voortgang en geblokkeerde opslag. Geometrie en klok worden hier gesimuleerd.
- Gerichte echte Chromium-bediening: **12 combinaties**, allemaal geslaagd: muis, toetsenbord, touch × grafieken K/T en lijnen T/H. Per combinatie een normale afronding plus een getoond-antwoordpoging. Geen JavaScript-, externe-netwerk- of ontbrekende-bestandsfouten. Geen horizontale overflow in de gecontroleerde eindweergaven; invoervelden hebben de gecontroleerde hoogte. Oude opgeslagen resultaten bleven behouden.
- Visueel bekeken: mobiele tekenstap, lijnstap en resultaatgrafiek; bestaande vormgeving behouden.
- Bouwcontrole: alle twaalf HTML-bestanden bytegelijk aan de uitvoer van `build2.py`. De balanspagina is bytegelijk gebleven aan de oorspronkelijke siteversie.
- `tools/controleer.py`: 72 HTML-bestanden, alles in orde. Syntax- en diffcontroles geslaagd.

De gerichte browser- en DOM-controles zijn opnieuw uitgevoerd na de drie genoemde correcties. Een omgevingsherstart verwijderde tijdelijke logs; opgeslagen JSON-resultaten bleven behouden. De relevante DOM-, geometrie-, browser- en sitecontroles zijn daarna opnieuw uitgevoerd. Er worden geen onderbroken runs als volledig geslaagd geteld.

## Beperkingen en vervolg

Geen echte apparaten, Safari of Firefox getest. Praktische tolerantie op verschillende touchscreens moet nog met leerlingen beoordeeld worden. De bestaande Number-breukenrekenkern en de overige resterende risico’s uit fase 1 zijn niet herontworpen. De nieuwe lijn is een rechte lijn door twee gekozen posities; vrije handschriftlijnen en slepen van ankers zijn geen onderdeel van deze uitvoering. Coördinaten invoeren is een volledige toetsenbordroute.

Nieuwe intervalprocescontrole bij inklemmen, uitbreidingen aan de balansmethode, centralisatie van rekenfuncties en aanpassingen aan andere labs zijn niet uitgevoerd. Een volgende fase wordt niet zelfstandig gestart. Niet gemergd of gepubliceerd.

## Gewijzigde bestanden

- Bronnen: `build2.py`, `extra.css`, `graph.js`, `lib.js`, `pg.js`, `pl.js`. De bestaande opbouw en statische bouw blijven behouden.
- Elf HTML-bestanden van deze app zijn opnieuw gebouwd, inclusief het overzicht met de nieuwe onderdelen. De gedeelde motor/CSS staat volgens de bestaande architectuur ingebouwd in alle lessen; daardoor veranderen ook lessen die zelf geen nieuw onderdeel krijgen.
- Tests: twee nieuwe testscripts, drie resultaatbestanden, `FASE2-LEESMIJ.md`; de bestaande generatortest krijgt alleen een optioneel uitvoerpad en de bestaande DOM-test verwacht het extra onderdeel.
- Overdracht en bron-LEESMIJ verwijzen naar deze uitvoering en de reproduceerbare commando’s.

## Resultaten per generator

De volledige telling, uitzonderingen en tijden van alle 49 regressierijen staan in [fase2-regressie-resultaten.json](../bronnen/vergelijkingen/tests/fase2-regressie-resultaten.json). De nieuwe typen zijn daarnaast met een andere vaste seed geometrisch getest:

| Nieuw type | Generatorregressie | Extra geometrie | Mislukt |
|---|---:|---:|---:|
| lZelf | 10000 | 10000 | 0 |
| gZelf | 10000 | 10000 | 0 |

Geen prestatieproblemen in deze generatorruns vastgesteld. Dit zijn gegenereerde gevallen en controles, geen claim van 510.000 volledige browser- of touchsessies. Browserresultaten staan apart in [fase2-browser-resultaten.json](../bronnen/vergelijkingen/tests/fase2-browser-resultaten.json).

## Actuele GitHub-basis

Voor oplevering opnieuw opgehaald: `main` ging van `3910102` naar `f93de79` door PR #36 (Toetslab Vlakke figuren). Deze wijzigingen raken geen Vergelijkingen-bestanden of gedeelde afhankelijkheden. De fase-2-branch is zonder conflicten op die actuele main gezet; andere labs zijn niet onderdeel van de wijziging.

## Algemene sitecontrole

`tools/browsertest.py` is ongewijzigd uitgevoerd via een tijdelijke launch-wrapper die het aanwezige `/usr/bin/chromium` kiest: **57 pagina’s in orde**, met alleen de twee bekende breedtewaarschuwingen in Schakelingenlab (567 en 615 px op een scherm van 390 px). Die bestanden zijn niet aangepast. Deze algemene controle liep vóór de laatste correctie aan de puntkoppeling; de nieuwe tekenstap is daarna opnieuw volledig getest in de twaalf gerichte browsercombinaties en de DOM-regressie.

## Vervolg: fase 3

De afzonderlijk gevraagde volgende fase voegt procescontrole bij inklemmen toe. Zie [vergelijkingen-fase3.md](vergelijkingen-fase3.md). Zelf tekenen en de bestaande grafiekbeoordeling blijven behouden; de fase-2-controles zijn als regressie opnieuw uitgevoerd.
