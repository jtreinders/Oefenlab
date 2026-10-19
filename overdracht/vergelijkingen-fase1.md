# Vergelijkingen oplossen — fase 1: betrouwbaarheid

Werkkaart: **Ter controle**. Branch: `codex/vergelijkingen-fase1-betrouwbaarheid`. Basis: actuele `origin/main` opgehaald op 19 oktober 2026, commit `8f99864` (inclusief de wijzigingen van andere ontwikkelaars in PR #29 en #30). Niet gemergd of gepubliceerd. Fase 2 niet gestart. De opdracht en aanvullende toestemming van de eigenaar autoriseren de onderstaande beperkte correcties.

## Scope, bronnen en afhankelijkheden

Gecontroleerd: alle twaalf HTML-bestanden onder `site/wiskunde/vergelijkingen/`, de bijbehorende bouwbronnen, paginabestanden p1–p7/pg/pk/pl, beide build-scripts, site-integratie, bestaande tests en overdracht. De actuele bronnen zijn leidend; de site is opnieuw gebouwd met `build2.py`. De uitvoer is bytegelijk aan de opgeleverde HTML. Geen wijzigingen in andere labs, gedeelde componenten, navigatie, vormgeving of niveau-indeling.

De site heeft geen runtime-build of externe services. Afhankelijkheden: `gedeeld/oefenlab.css`, `lettertypen.css` en lokale fonts, `gedeeld/uitleg-animatie.js`, `terug.js`. Lessen 2–4 laden de balansapp in een iframe. `build2.py` leest de lesbeschrijvingen uit `build.py`, voegt lib/graph/gen en het paginascript samen, en past `site_integratie.py` toe. `balansmethode.html` is een handgeschreven bron. De oude overdracht noemt enkele site-integratieproblemen die op deze basis al opgelost zijn.

## Volledige generatorinventaris

Alle onderstaande namen hebben prefix `G.`. De functies staan als losse bron in de genoemde bestanden en ingebouwd in iedere les die ze bevat. K = kader/TL, T = TL, H = havo. Niet ieder rechtstreeks getest niveau is via de lesnavigatie toegankelijk: de UI-filters blijven behouden. `S2` bewaart een lineaire kant als coëfficiënt en constante; Q als vereenvoudigde teller/noemer.

| Bron / generator | Oefening, niveau en getallen | Antwoordreferentie |
|---|---|---|
| gen.js / klopt | KTH; substitutie; K positief a=2..9, x=1..10, elders ook negatieve a/x | a·proefwaarde+b; ja/nee op gelijkheid |
| gen.js / bedek | KTH; a=2..9, x=1..12, b=1..30 | c−b, daarna (c−b)/a |
| gen.js / zoek | KTH; drie vormen ax=c, b+ax=c, ax−b=c; K positief, elders deels negatief | vooraf gekozen gehele x |
| gen.js / l2 | KTH; a=2..9, b=1..20, x=1..12 | twee balansstappen; exacte Q-deling |
| gen.js / l3 | KTH; K positieve coëfficiënt, negatieve constante of beperkte decimale a; TH negatieve gehele a en vaste breukcoëfficiënten | twoStep; gehele oplossing, exacte tussenstappen |
| gen.js / l4 | TH; a=−4..9, c≠0 in −6..8; verschil minstens 2, constanten begrensd | (d−b)/(a−c); geheel, helft of kwart |
| gen.js / over | TH; niet-nul a=−6..14, c=−9..9, b=−20..20; verschil 2..14 | termen verplaatsen, herleiden, Q-deling |
| gen.js / breuk | TH verdieping; over(true), vereenvoudigde noemer ≤12, niet-eindige decimaal | exacte niet-gehele breuk, eventueel gemengd |
| gen.js / teken | TH; genEq(false) | één correcte tekenwissel in meerkeuze |
| gen.js / weg | H; k in {−5..−1,2..6}, a=1..6, niet-nul b=−9..9 | k·a en k·b |
| gen.js / som | H; k=2..6, a=1..5, b=−7..7 exclusief 0; rechter lineaire kant | haakjes uitwerken; geheel of helft |
| gen.js / min | H; som(true), negatieve factoren en haakjes aan beide kanten | exacte uitwerking; eindige noemer ≤4 |
| gen.js / verhaal2 | KTH; stijgende contextformules | y=b+a·x, gekozen gehele x |
| gen.js / verhaal3 | KTH; geselecteerde decimale contexten, TH ook raadsels | contextparameters of raadselvergelijking |
| gen.js / evenduur | TH; positieve tarieven in stappen van €0,05, vaste kosten, hele aantallen | gelijke kosten, x vooraf gekozen |
| gen.js / verhaal4 | TH; raadsel met/zonder x aan beide kanten of evenduur | gekozen gehele x |
| gen.js / klemverg | KTH; stijgende/dalende contexten met positieve doelwaarde | alleen juiste vergelijking |
| gen.js / klem | KTH; dezelfde contexten | exact evalueren proefwaarden; gekozen x |
| gen.js / klemkaal | KTH; a=−6..−1,2 of 1,2..7 in tienden; x=3..40; y>0 | b+a·x |
| gen.js / klemgraf | KTH; context, schatting en inklemmen | grafiekschatting met expliciete tolerantie; vervolgens exact |
| pg.js / gLezen | KT; stijgende/dalende lijnen, snijpunt geheel of half | genPair; tS en yS; hoogste grafiek bij q |
| pg.js / gTeken | KT; dezelfde paren, tabellen met drie punten | beide formules, plaatsen punten, snijpunt |
| pg.js / gKaart | KT; losse prijs 3..6, korting 1..2,5, vast 10..30 | vast/(los−kort), eerstvolgende gehele bezoek |
| pg.js / gBereken | T; a₁/a₂ niet-nul −4..4 en verschillend, x=−4..6 exclusief 0 | gelijke formules, x, daarna y; begrensd assenstelsel |
| pl.js / lGrafiek | K; genLine-contexten stijgend/dalend met niet-negatief eindpunt | begingetal, richting, absolute verandering, formule |
| pl.js / lTabel | K; dezelfde contexten, tabelstap 1 of 2 | a per eenheid, b bij nul |
| pl.js / lStijg | K; twee punten op contextlijn | verschil y / verschil x |
| pl.js / lTeken | TH; a uit {±0,5; ±1; ±1,5; ±2; ±3}, b=−5..5 | twee tabelpunten binnen x=−5..5, y=−10..10 |
| pl.js / lPunt | TH; a geheel ±1..3; niet-nul x=−20..30 | a·x+b; ja/nee bij eventueel verschoven y |
| pl.js / lMissend | TH; genAB, halve a alleen met even x | a·x+b |
| pl.js / lRc | H; gehele a ±1..3, b=−5..5 | a, b en lineaire kant |
| pl.js / lOpstellen | H; twee gehele punten; abstract of kostencontext met o.a. 2,5 en 7,5 | helling, intercept en formule |
| pl.js / lEven | H; vier formules met precies één paar gelijke hellingen en verschillende intercepten | juiste paar in meerkeuze |

Hulpgeneratoren: `twoStep`, `genEq`, `verhaal` (negen CTX-contexten: werk, poster, zegel, huis, pup, haar, zwembad, brok, kaars), `raadsel(false/true)` in gen.js; `mixPart` selecteert een niveaugeschikte generator en vermijdt directe herhaling. `genPair` in pg.js en `genLine`/`genAB` in pl.js leveren parameters aan bovenstaande typen. `tableStep`, `plotStep`, `klemStep` in graph.js genereren interactieve stappen en geen zelfstandig lesonderdeel. `balansPage` in balpage.js stelt iframe-/verhaal-/mixonderdelen samen. p1–p7/pk bevatten configuratie, voorbeelden en mixpools; geen verborgen extra willekeurige generator.

De losse balansapp bevat `genOnce(mode,lv)` en `gen(mode,lv)` voor **tien combinaties**: balans 1 één zakje, 2 meerdere zakjes, 3 zakjes plus gewichten, 4 beide kanten, 5 negatieve gewichten; notatie 1 positief, 2 negatieve getallen (KGT beperkt), 3 decimale coëfficiënten, 4 beide kanten, 5 niet-eindige breukoplossingen. Balans gebruikt kleine gehele aantallen en positieve gehele x; notatie gebruikt exacte Q-waarden. `gen` probeert maximaal 500 keer en heeft een vaste terugvalsom; generiek `tryGen` maximaal 4000 pogingen. Recursieve helpers hebben geen aparte limiet (risico hieronder).

## Beoordeling, hulp en voortgang

`mountStep` controleert num met `parseNum`/`eq`, side met `parseSide`/`sideEq`, eq per kant (soms verwisselen toegestaan), mc met precies één `ok`-optie. Wiskundig gelijke numerieke notaties werken, bijvoorbeeld 0,5/0.5/1/2. Een onvereenvoudigde breuk krijgt een expliciet verzoek tot vereenvoudigen en telt nog niet als afgerond; dit is bestaand didactisch gedrag. Een mathematisch equivalente volledige vergelijking kan bij een gevraagde specifieke tussenstap bewust geweigerd worden, met aanvullende feedback. Getoonde antwoorden tellen niet mee. Na twee fouten verschijnt een hint, na drie de antwoordknop. Een nieuwe som wordt niet automatisch toegekend door alleen fout te klikken. Het wisselen van onderdeel of opnieuw starten rondt de verlaten som niet af. De hoofdles heeft geen aparte overslaanknop; de balansapp heeft Nieuwe som en Terug. Bestaande opgeslagen resultaten blijven daarbij staan.

`tableStep`: alle open cellen exact vergelijken, lege en foute cellen blokkeren. `plotStep`: x binnen 6% van asbreedte en y binnen 0,6 verticale schaalstap; snap naar exact punt. Lijn wordt automatisch getrokken. `klemStep`: exacte substitutie voor goedkeuring, hoog/laag afhankelijk van functiewaarde, grenzen draaien correct om bij negatieve helling. Grafiekschatting heeft bewust ruime tolerantie; dat is niet de eindoplossing.

`stepDone` bewaart één actieve stap en verhoogt via `bump` uitsluitend na de laatste stap zonder getoond antwoord. Oude callbacks worden nu genegeerd. `getCount/loadP/saveP` bewaren bestaande resultaten via `vergelijkingen-voortgang`; niveau via `vergelijkingen-niveau`. Opslagtoegang heeft try/catch. Iframes tellen via berichten uit het bijbehorende contentWindow. De balansapp beschermt normaal dubbel tellen met `S.counted`; een getoonde regel blokkeert nu score/voortgang voor die som. Terug behoudt deze uitsluiting, opnieuw starten begint een nieuwe poging. De losse sessiescore is geen permanente voortgangsteller.

Duplicatie: Q/gcd/add/sub/mul/div/eq/isZ/isOne/num/fmt/exact/unmix/parseNum/parseSide/sideEq/evalSide/ri/pick/esc/still bestaan in lib.js en de balansbron (soms verschillende mogelijkheden). Startpagina heeft eigen loadP en niveaulezen. Iedere gebouwde les bevat een kopie van lib/graph/gen. Niet gecentraliseerd. Testhelper `__solve` bestaat al in productie; uitsluitend aanvullend gebruikt, geen onafhankelijke wiskundige referentie.

## Vastgestelde fouten en minimale reparaties

Iedere correctie heeft eerst een falende regressietest gekregen. De eerste grote generatorrun liep vast; tijdelijke foutmeldingen door een ongeschikte testrepresentatie van breuken zijn in de test opgelost, niet als productiefout geteld.

| Ernst | Bestand / functie | Oorzaak en reproduceerbaar geval | Correctie |
|---|---|---|---|
| Hoog | pg.js / genPair | Dalende lijnen y=15−6t en y=18−8t, tS=1,5, X=2: q kan alleen 1 of 2 zijn, beide verboden door afstand <0,6; eindeloze do/while | Eindige lijst toegestane q; onmogelijk paar afwijzen |
| Hoog | lib.js en balansmethode.html / fmt | `(n*p)%d` blijft door floating-point-afronding niet-nul bij Q(10000000001,10000000000); UI blokkeert | Aantal decimalen uit factoren 2 en 5 van de noemer bepalen |
| Middel | dezelfde / parseNum | `9007199254740993` wordt stil 9007199254740992 | Onveilige gehele teller/noemer afwijzen vóór Q |
| Middel | balansmethode.html / parseSide | alle * en · werden verwijderd: `2*3` werd 23 | Alleen expliciete vermenigvuldiging direct vóór x verwijderen; andere producten veilig afwijzen |
| Hoog | lib.js / stepDone | dezelfde oude callback tweemaal uitvoeren telde twee resultaten | Alleen de werkelijk actieve stap accepteren |
| Middel | graph.js / klemStep | `1.0000000001` werd bij x=1 goedgekeurd door tolerantie 1e−9 | Exacte breukgelijkheid gebruiken voor afgeronde oplossing |
| Hoog | balansmethode.html / showFill/checkSolved | getoonde eind-/tussenregel kon toch score en iframevoortgang opleveren | Onthouden dat een regel getoond is; die poging telt niet |

## Grensgevallen en balansbewerkingen

Gerichte tests controleren positieve/negatieve gehele waarden, nul, positieve/negatieve halve waarden, punt/komma/breuknotatie, onvereenvoudigde breuken, lege tekst, letters, 1/0, te grote getallen en nabije foute oplossingen. Gegenereerde vergelijkingen controleren negatieve coëfficiënten, haakjes en de onbekende aan beide kanten. Balans `parseEq` sluit gelijke coëfficiënten expliciet uit: `x=x` en `x=x+1` worden geweigerd met één-oplossingmelding. De invulmachine evalueert beide kanten ook bij zulke bijzondere vergelijkingen en voegt ze niet aan de lesstof toe.

Browsercontrole gebruikt bestaande doOp/undo voor optellen, aftrekken, vermenigvuldigen/delen met negatieve getallen en breuken; nul bij delen en vermenigvuldigen moet de vergelijking ongewijzigd laten. `checkFill` vergelijkt de zelf ingevulde tussenregel exact per kant. `change` legt bewerkingen aan de fysieke balans vast zodra beide kanten dezelfde wijziging hebben; `divide` vereist eerst gelijke uitgevoerde stappen en gehele verdeling. De gegenereerde eindoplossingen zijn onafhankelijk doorgerekend. Geen nieuwe visualisatie toegevoegd; bestaande ballonnen behouden.

## Grafieken en voorbereiding fase 2

Bestaande herbruikbare functies: `tableStep` voor controle van tabelwaarden, `Graph` met X/Y en inverse iX/iY voor schermcoördinaten, `dot` voor punten, `line` voor automatisch geknipte lijnen, `onPick` voor klikken/tikken, `plotStep` voor puntvolgorde/tolerantie/terugnemen, `rangeFor/niceStep` voor schaalkeuze. `genPair`, `genLine`, `genAB`, `fy` en `evalSide` leveren formules en waarden. Fase 2 kan hierop voortbouwen voor zelfstandig tabellen maken, punten plaatsen en lijncontrole. iX/iY zijn nu intern; lijntekenen is nog geen leerlinghandeling. Geen lijntekenfunctie of nieuwe intervalprocescontrole toegevoegd.

De generatortest controleert beide grafiekwaarden en snijpunten, stijgend/dalend, halve snijpunten, plotpunten binnen het bedoelde kader en geldige schaalbereiken. De browser controleert de huidige UI op 1280/390 px. Bestaande tabellen kunnen negatieve waarden bevatten; decimalen worden exact in Q gecontroleerd.

## Resterende risico's en afbakening

**Bewezen beperkingen (laag):** `Graph.dot` clipt punten niet en `Graph.line` clipt een horizontale lijn buiten het y-bereik niet expliciet. Vrij proberen kan daardoor markeringen buiten het plotkader laten zien. Reproduceerbaar: `Graph.dot(0,20)` of `Graph.line(0,20)` bij y-bereik −10..10. Gegenereerde vereiste plotpunten blijven binnen het kader. Geen reparatie: geen foutieve eindbeoordeling aangetoond en bestaand vrij grafiekgedrag behouden; clipping verdient een afzonderlijk afgebakende wijziging. De puntentolerantie is schaalafhankelijk en soms breed. De balansparser ondersteunt geen haakjes; die worden expliciet afgewezen, terwijl de lesparser ze wel ondersteunt.

**Vermoedelijke risico's / nog niet bewezen veilig:** Q rekent met JavaScript Number, niet BigInt; herhaald zeer grote geldige bewerkingen kunnen tussenproducten buiten het veilige gehele bereik brengen. Rechtstreekse Q(n,0)/div met nul is intern niet beschermd; leerlinginvoer 1/0 en de reguliere nulbewerkingen worden wel afgewezen. Corrupt opgeslagen JSON met verkeerde objecttypen is minder beschermd dan ontbrekende/geblokkeerde opslag. Iframeberichten hebben broncontrole maar geen unieke poging-ID; de normale balansapp verzendt één keer, kunstmatig herhaalde berichten uit dat frame zijn niet gededupliceerd. Recursieve selecties hebben geen harde dieptelimiet. De 10.000 gevallen bewijzen geen veiligheid voor iedere denkbare randombron of zelf ingevoerde uitdrukking.

**Testgrenzen:** onafhankelijke substitutie is volledig voor de centrale oplosgeneratoren en balans, maar geen onafhankelijke taalinterpretatie van elke verhaalzin en niet elke meerkeuze-afleider. Custom-stappen zijn op grote schaal via parameters en aanvullend via DOM/browser getest; niet 10.000 volledige interacties per customtype. Geen echte iPhone/iPad/Chromebook, Safari of Firefox getest. De touchrun is Chromium-emulatie, geen praktijkonderzoek met leerlingen. Geen uitspraak over handschrift-/pentoetsing. Deze grenzen maken een alomvattende betrouwbaarheidsclaim onjuist.

**Gewenste uitbreidingen:** leerlinglijnen tekenen, intervalverkleining afdwingen en eventuele algemene rekenkerncentralisatie horen bij een afzonderlijke fase. Ze zijn niet uitgevoerd.

## Werkelijk uitgevoerde generatortests

Vaste seed: `0x19761983`; 47 rijen, **470.000 gevallen**, **470.000 geslaagd**, **0 mislukt**, geen gemelde uitzonderingen. Deze telling betreft de controles zoals afgebakend in de test-LEESMIJ. De maxima hieronder omvatten generatie én controles, onder machinebelasting.

| Generator / modus | Aantal | Geslaagd | Mislukt | Tijd (ms) | Max. per geval (ms) |
|---|---:|---:|---:|---:|---:|
| klopt | 10000 | 10000 | 0 | 2417 | 51.04 |
| bedek | 10000 | 10000 | 0 | 2086 | 40.46 |
| zoek | 10000 | 10000 | 0 | 1338 | 54.92 |
| l2 | 10000 | 10000 | 0 | 2867 | 62.58 |
| l3 | 10000 | 10000 | 0 | 3598 | 52.34 |
| l4 | 10000 | 10000 | 0 | 6004 | 44.67 |
| over | 10000 | 10000 | 0 | 4212 | 52.65 |
| breuk | 10000 | 10000 | 0 | 4417 | 81.16 |
| teken | 10000 | 10000 | 0 | 3573 | 56.62 |
| weg | 10000 | 10000 | 0 | 2307 | 56.54 |
| som | 10000 | 10000 | 0 | 5126 | 62.91 |
| min | 10000 | 10000 | 0 | 4998 | 55.13 |
| verhaal2 | 10000 | 10000 | 0 | 2772 | 45.81 |
| verhaal3 | 10000 | 10000 | 0 | 1797 | 44.42 |
| evenduur | 10000 | 10000 | 0 | 1706 | 54.13 |
| verhaal4 | 10000 | 10000 | 0 | 2575 | 53.38 |
| klemverg | 10000 | 10000 | 0 | 1128 | 47.15 |
| klem | 10000 | 10000 | 0 | 1070 | 55.15 |
| klemkaal | 10000 | 10000 | 0 | 210 | 48.03 |
| klemgraf | 10000 | 10000 | 0 | 1110 | 38.24 |
| gLezen | 10000 | 10000 | 0 | 1185 | 54.12 |
| gTeken | 10000 | 10000 | 0 | 994 | 61.91 |
| gKaart | 10000 | 10000 | 0 | 520 | 56.89 |
| gBereken | 10000 | 10000 | 0 | 1798 | 55.27 |
| lGrafiek | 10000 | 10000 | 0 | 1202 | 62.43 |
| lTabel | 10000 | 10000 | 0 | 1390 | 51.7 |
| lStijg | 10000 | 10000 | 0 | 1139 | 38.24 |
| lTeken | 10000 | 10000 | 0 | 401 | 36.11 |
| lPunt | 10000 | 10000 | 0 | 850 | 64.38 |
| lMissend | 10000 | 10000 | 0 | 535 | 53.71 |
| lRc | 10000 | 10000 | 0 | 965 | 38.44 |
| lOpstellen | 10000 | 10000 | 0 | 1312 | 40.48 |
| lEven | 10000 | 10000 | 0 | 848 | 37.27 |
| raadsel:false | 10000 | 10000 | 0 | 1541 | 55.89 |
| raadsel:true | 10000 | 10000 | 0 | 2725 | 64.6 |
| verhaal:dal | 10000 | 10000 | 0 | 2315 | 48.91 |
| mixPart | 10000 | 10000 | 0 | 1511 | 57.54 |
| balans:balans:1 | 10000 | 10000 | 0 | 201 | niet afzonderlijk gemeten |
| balans:balans:2 | 10000 | 10000 | 0 | 261 | niet afzonderlijk gemeten |
| balans:balans:3 | 10000 | 10000 | 0 | 206 | niet afzonderlijk gemeten |
| balans:balans:4 | 10000 | 10000 | 0 | 225 | niet afzonderlijk gemeten |
| balans:balans:5 | 10000 | 10000 | 0 | 186 | niet afzonderlijk gemeten |
| balans:notatie:1 | 10000 | 10000 | 0 | 132 | niet afzonderlijk gemeten |
| balans:notatie:2 | 10000 | 10000 | 0 | 177 | niet afzonderlijk gemeten |
| balans:notatie:3 | 10000 | 10000 | 0 | 205 | niet afzonderlijk gemeten |
| balans:notatie:4 | 10000 | 10000 | 0 | 187 | niet afzonderlijk gemeten |
| balans:notatie:5 | 10000 | 10000 | 0 | 285 | niet afzonderlijk gemeten |

Geen generatorprestatieprobleem in deze eindrun. De vastlopers vóór de reparaties staan afzonderlijk hierboven. `genPair`, `genLine` en `genAB` draaien bovendien via hun hoofdgeneratoren; de expliciete helperrijen testen raadsels, dalende verhalen en mixselectie.

## Gewijzigde bestanden

- `bronnen/vergelijkingen/lib.js`: veilige invoer, decimaalweergave en eenmalige stapafronding.
- `bronnen/vergelijkingen/graph.js`: exacte eindcontrole bij inklemmen.
- `bronnen/vergelijkingen/pg.js`: begrensde selectie bij dalende grafieken.
- `bronnen/vergelijkingen/balansmethode.html`: dezelfde reken-/parsercorrecties en uitsluiten van score na getoonde regel.
- Elf bijbehorende HTML-bestanden in `site/wiskunde/vergelijkingen/`: uitsluitend herbouwde correcties; `index.html` blijft bytegelijk.
- `bronnen/vergelijkingen/tests/fase1-generatoren.cjs`, `fase1-regressie.cjs`, `fase1-browser.py`: reproduceerbare controles.
- `fase1-resultaten.json`, `fase1-browser-resultaten.json`, `fase1-browser-grenzen.json` en `FASE1-LEESMIJ.md` in die testmap: meetresultaten en gebruik.
- `overdracht/vergelijkingen.md` en dit rapport: overdracht en werkkaart.

## Algemene regressiecontrole

- `node .../fase1-regressie.cjs`: 15 gerichte controles geslaagd (inclusief beide parser-/formattervarianten).
- Bestaande `zonder-browser.cjs`: **888 opgaven, 100 onderdelen, 26 iframe-koppelingen**, drie niveaus, navigatie, tabs, voortgang en geblokkeerde opslag; geslaagd. Dit is DOM-simulatie, geen layoutbewijs.
- `python3 tools/controleer.py`: **72 HTML-bestanden**, alles in orde.
- `python3 tools/browsertest.py`: eerste poging kon niet starten door ontbrekende Playwright-browsercache. Daarna hetzelfde script ongewijzigd uitgevoerd met een tijdelijke launch-wrapper die `/usr/bin/chromium` kiest: **57 pagina’s in orde**, twee bestaande breedtewaarschuwingen in Schakelingenlab (567 en 615 px op 390 px). Geen bestanden daar gewijzigd.
- Herbouw: alle twaalf HTML-bestanden bytegelijk aan de bouwuitvoer; `git diff --check` en syntaxcontroles geslaagd.
- Visueel bekeken: bestaande grafiek- en overbrengpagina op 390 px en screenshots gemaakt op 1280 px; geen nieuwe vormgeving toegepast.

De afzonderlijke vaste browsergrensgevallen zijn met `BOUNDARIES_ONLY=1` op desktop en touch geslaagd, zonder JavaScript- of netwerkfouten. De volledige resultaatmeting wordt afzonderlijk bewaard. Eerdere browserpogingen met fouten in de testharnas zijn niet als geslaagd geteld (tabbladselectie, private balansfuncties en scrollpositie bij touch).

## Definitieve browserresultaten

`fase1-browser.py` is volledig geslaagd: **444 opgaven, 200 onderdeelcontroles, 50 pagina/niveau/apparaatcombinaties**, nul JavaScript-, externe-netwerk- of ontbrekende-bestandsfouten. Chromium 154 op 1280 px met muis/toetsenbord en 390 px met touch-emulatie. De 200 onderdelen omvatten ook iframe-selecties; de 444 opgaven zijn de reguliere lesopgaven, geen claim dat alle iframe-oefeningen automatisch zijn opgelost. De balans is aanvullend met vaste bewerkingen en Terug getest. Voortgang na herladen, foutieve/lege invoer, equivalente getalnotaties, antwoord tonen, exacte eindcontrole bij stijgend/dalend inklemmen en daadwerkelijk punten plaatsen met touch zijn gecontroleerd. Geen horizontale overflow aangetroffen in de gecontroleerde oefenonderdelen.

## Laatste GitHub-status

Vóór oplevering opnieuw opgehaald: `main` is inmiddels `b4b9ed6` (PR #31 Krachten tekenen en PR #32 Toetslab-analyse). Deze wijzigingen raken geen bestanden of afhankelijkheden van Vergelijkingen. De branch is op deze actuele main gebaseerd; de hierboven beschreven tests blijven dezelfde Vergelijkingen-code testen. De algemene sitebrowsertest is uitgevoerd vóór deze laatste wijzigingen in de andere app.
