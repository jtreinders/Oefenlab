# Toetslab uitbreiden — fase 1: analyse en ontwerp

Status: **Voorstel klaar — wacht op expliciet scopeakkoord voor fase 2.**

Dit rapport bevat geen implementatie. Alleen dit document wordt toegevoegd. De
drie bestaande vragenbanken, leerlingpagina's, generatoren en gedeelde bestanden
blijven ongewijzigd. De PR is de werkkaart voor deze fase; samenvoegen en
publiceren vergen afzonderlijk releaseakkoord.

## Onderzoeksbasis

Onderzocht op 19 oktober 2026: GitHub `jtreinders/Oefenlab`, `main` op
`8f99864635dba56582d690d7158fbc37bcace6c7`. De GitHub-API bevestigde deze SHA;
de schone lokale checkout had dezelfde SHA. Daardoor zijn de lokale, bijgehouden
bestanden actuele GitHub-bronnen. Losse ZIP's en historische werkmappen zijn niet
als actuele appversie gebruikt. Een gewone `git fetch` mislukte door een
onbereikbare omgevingsproxy; verificatie via de GitHub-koppeling lukte wel.

Deze basis bevat PR #29 (hefbomen/katrollen, `421b4c7`) en PR #30
(krachten tekenen/touch, `8f99864`). De oude status ‘niet samengevoegd’ in hun
overdrachtsdocumenten is inmiddels achterhaald; de gemergede code is leidend.

Gelezen: `AGENTS.md`, `overdracht/ONTWIKKELAFSPRAKEN.md`, de overdrachten
`toetslab.md`, `vlakke-figuren.md`, `vergelijkingen.md`, `krachten.md`,
`hefbomen.md` en `druk.md`; de bijbehorende bouwinstructies, actuele bronnen,
leerlingpagina's en relevante tests. Bij krachten tekenen en samenstellen is de
HTML onder `site/natuurkunde/krachten/` de bron. De kopieën in
`bronnen/hefbomen/krachten-review/` en `*-syntax.js` zijn historisch.

De referentielabs blijven behouden. Bestaande Toetslab-afbeeldingen worden niet
herontworpen of gemigreerd. Nieuwe, opgavegebonden SVG-tekeningen vallen wel
binnen het voorgestelde nieuwe vraagmateriaal.

## 1. Huidige structuur van de Toetsenbank

De Toetsenbank heet in de repository **Toetslab**. Uitbreiden kan binnen die
bestaande app, zonder nieuw toetssysteem, accounts, database of runtimeframework.

| Bestand | Functie |
|---|---|
| `bronnen/toetslab/src/engine.js` | Registratie, selectie, vraagweergave, beoordeling, resultaat, foutanalyse en geschiedenis |
| `bronnen/toetslab/src/shell.html` | HTML-geraamte |
| `bronnen/toetslab/src/style.css` | Appspecifieke opmaak |
| `bronnen/toetslab/src/banken/*.vragen.js` | De drie inhoudelijke banken, aangemeld via `TOETSLAB.add()` |
| `bronnen/toetslab/src/banken/_beelden.js` | Bestaande gedeelde vraagafbeeldingen |
| `bronnen/toetslab/src/banken/LEESMIJ.txt` | Vraagformaat en labels |
| `bronnen/toetslab/build.py` | Bouwt de siteversie en een afzonderlijke losse versie |
| `site/toetslab/toetslab.html` | Gebouwde motor/opmaak; laadt banken met relatieve scriptpaden |
| `site/toetslab/banken/` | Gebouwde kopieën van de banken |
| `bronnen/toetslab/tests/tl1.js`, `tl4.js`–`tl8.js` | Bestaande Playwright-tests |

De site is statisch. Bouwen gebeurt vooraf, niet op de hostingserver. De
siteversie gebruikt lokale CSS/lettertypen. De losse build bevat nog een
Google-Fonts-link; die is geen geschikte basis voor de nieuwe sitecontroles.
Bron en site-uitvoer van het huidige Toetslab zijn tijdens dit onderzoek
bytegelijk bevonden, zonder de build te schrijven.

### Vragen, samenstelling en resultaten

Een bank heeft onder andere `id`, `vak`, `jaren`, `niveaus`, `leerdoelen` en
`vragen`. Een vraag heeft `id`, `ld`, `type`, `q`, punten `p` en een typeafhankelijk
antwoordmodel. Optioneel zijn `niv`, `ctx`, `fig`, `hint`, `uitleg`, `groep`,
`rtti`, `vaard` en `ftag`. Moeilijkheid en een leerjaar per vraag hebben nu geen
eigen selectiegedrag. Een leerjaarfilter op het startscherm filtert banken,
niet afzonderlijke vragen binnen een bank.

De leerling kiest niveau, leerdoelen, 10/15/25/alle vragen, open/gesloten/gemengd,
en oefenmodus of toetsmodus. `pickQuestions()` selecteert vaste vragen,
verdeelt de resterende selectie over leerdoelen en reserveert ongeveer 20%
berekenvragen, minstens twee **voor zover de gefilterde pool die bevat**.
Vervolgens sorteert hij op leerdoel en zet geselecteerde vragen uit dezelfde
`groep` bij elkaar. Een groep wordt niet automatisch volledig geselecteerd.
Een vervolgvraag moet dus zelfstandig voldoende gegevens bevatten.

`prepare()` kopieert de vraag oppervlakkig en husselt keuzes of volgorde.
Er bestaat nog geen algemeen contract voor opgaven met willekeurige parameters,
seeds of een onafhankelijk gevalideerde momentopname. Figuurfuncties mogen bij
weergave opnieuw worden aangeroepen; toeval daarin zou een tekening bij het
nakijken kunnen veranderen.

In oefenmodus volgt nakijken per vraag; toetsmodus bewaart antwoorden in de
lopende sessie en kijkt na bij inleveren. Open antwoorden worden door de leerling
zelf per criterium beoordeeld. De score is punten/maximaal, met cijfer
`1 + 9 × punten/maximaal`. Resultaten tonen leerdoelen, oefenlinks, RTTI,
vaardigheden en maximaal drie adviezen. Gericht oefenen hergebruikt dezelfde
bank en telt niet mee in de geschiedenis.

Keuzes, voorkeuren en maximaal dertig scorepogingen per bank blijven lokaal onder
`toetslab-*`; opslag is afgeschermd met `try/catch`. De volledige lopende toets
wordt niet duurzaam opgeslagen. Er is geen ingebouwde toets-/antwoordexport,
PDF-generator of printwerkbladfunctie. Browserafdrukken is geen uitgewerkte
exportvoorziening. Antwoorden staan in de browserbron: deze app is geschikt voor
zelfstandig oefenen en zelftoetsing, niet voor beveiligde examinering.

## 2. Bestaande en ontbrekende vraagtypen

| Bestaand type | Huidige controle | Bruikbaar voor |
|---|---|---|
| `mc` | Eén correct keuze-index | Begrippen, figuren, een juiste vervolgstap |
| `mm` | Goede selecties minus foute, deelpunten afgerond op halve punten | Eigenschappen en krachtsoorten |
| `jo` | Correcte beweringen, deelpunten | Redeneringen en misconcepties |
| `koppel` | Selectielijsten per paar | Symbolen, eenheden, figuren en eigenschappen |
| `volgorde` | Posities in de juiste volgorde, deelpunten | Een gegeven oplossingsroute ordenen |
| `getal` | Getal met absolute `tol` of standaard circa 2% relatieve marge | Hoeken en rekenuitkomsten |
| `woord` | Tekstnormalisatie en typfoutmarge, optioneel exact | Namen en korte begrippen |
| `open` | Antwoordmodel plus zelfbeoordeling per criterium | Verklaringen en oplossingsredeneringen |
| `bereken` | Formuletegels, ingevulde waarden, uitkomst + gekozen eenheid | Standaardberekeningen met drie scoreonderdelen |

Actuele inventaris, geteld uit de geregistreerde banken:

| Bank | Unieke vragen | Beschikbaar per niveau |
|---|---:|---|
| Stoffen en deeltjes | 112 | TL: 112 |
| Stoffen en mengsels | 128 | TL: 107; havo/vwo: 128 |
| Voeding en vertering | 93 | basis: 63; kader/TL: 87; TL: 93; havo/vwo: 93 |

Er zijn **333 vaste vragen**. Geen huidige bank behandelt de drie gevraagde
uitbreidingen. De negen bestaande typen volstaan voor veel kennis-, keuze- en
rekenvragen; de volgende voorzieningen ontbreken:

- Gegenereerde vraaginstanties met vaste parameters tijdens de hele poging.
- Expliciete moeilijkheid en filtering op leerjaar binnen een brede bank.
- Exacte breukantwoorden en controle van algebraïsch equivalente tussenstappen.
- Tabellen invullen met beoordeling per cel; grafiekpunten/lijnen als antwoord.
- Een punt aanwijzen of een krachtpijl tekenen als beoordeelbaar toetsantwoord.
- Eenheden omrekenen als onderdeel van numerieke beoordeling.

Bij `getal` staat de eenheid naast het veld en wordt zij niet beoordeeld. Bij
`bereken` wordt de gekozen eenheid als tekst met de verwachte eenheid vergeleken;
er is geen automatische conversie. De huidige parser accepteert `0,5`, `0.5` en
`−2`, maar geen `1/2`, `+2` of `5 N`. De circa 2%-standaardmarge is voor exacte
hoek- of telvragen vaak te ruim. Nieuwe vragen krijgen expliciete marges.

`formuleGoed()` herkent omgedraaide leden en bepaalde verwisselde termen/factoren,
maar is geen algemene algebracontrole. De formule-invoer heeft bovendien evenveel
plaatsen als de eerste modelvorm. Die controle is niet geschikt voor vrije
vergelijkingen met haakjes en breuken. `woord` is evenmin geschikt om algebra te
beoordelen: normalisatie kan betekenisvolle tekens weghalen.

## 3. Hergebruikplan voor de bestaande apps

| App en actuele bron | Wat hergebruiken | Wat aanpassen of toevoegen binnen Toetslab |
|---|---|---|
| Vlakke figuren: `bronnen/vlakke-figuren/fig.js`, `shapes.js`, `vf1.js`–`vf4.js`, `tools.js` | Punt-/hoekmeetkunde, `analyse()`, `symAxes()`, figuurconstructie, SVG-markeringen, hoekopgaven en roosterideeën | DOM-afhankelijkheden isoleren; deterministische SVG; nieuwe inhoud voor omtrek, oppervlakte, samengestelde figuren, afmetingen en schaal |
| Vergelijkingen: `bronnen/vergelijkingen/lib.js`, `gen.js`, `graph.js`, `pg.js`, `pk.js`, `pl.js` | Rationale getallen, `parseNum()`, `parseSide()`, `evalSide()`, `G.l2/l3/l4`, haakjes- en contextgeneratoren, `genPair()`, tabel-, plot- en inklemideeën | Geen volledige oefenmotor importeren; modelgegevens losmaken van DOM/stapcallbacks; vrije geldige routes en antwoordbewaring toevoegen |
| Balansmethode: `site/wiskunde/vergelijkingen/balansmethode.html`, bron in `bronnen/vergelijkingen/` | Didactische bewerkingen aan beide leden en voorbeeldnotatie | Geen iframe als toetsvraag: eigen score- en sessiestaat ontbreekt daarin voor Toetslab; bestaande app als oefenlink gebruiken |
| Krachten tekenen: `site/natuurkunde/krachten/krachten-tekenen.html` | Twaalf situaties, schaalmodel, pijlgeometrie, geodriehoek, vergrootglas en nieuwste touch-/fijnregelingpatronen | Kleine Toetslab-renderer zonder eigen appscore, live oplossing of demonstratie; richting en zin afzonderlijk in rubric benoemen |
| Krachten samenstellen: `site/natuurkunde/krachten/krachten-samenstellen.html` | `maakLijn()`, `maak2D()`, `maakOntbind()`, vectorgeometrie en constructiemethoden | Geen directe oefenfeedback tijdens toetsmodus; nulresultante en evenwicht toevoegen; toetsenbordalternatief voor hulplijnen/kloon |
| Hefbomen/katrollen: `bronnen/hefbomen/hefbomen-work/model.js`, `app.js` | `arm()`, `moment()`, `balance()`, `pulley()`, `pulleyGeometry()`, zes geldige touwvoeringen en 40 oefenvarianten als inhoudelijke bron | Appspecifieke coördinaten losmaken; model in Toetslab-namespace opnemen; eigen onafhankelijke controle en nieuwe parameterkeuzes |
| Druk: `bronnen/druk/druk-work/app.js` | `pressure()`, 22 vaste varianten als inhoudsreferentie, totale contactoppervlakte en correcte conversiefactoren | Nieuwe parametrische vragen en specifieke afbeeldingen; schematische indrukking niet als kwantitatief model gebruiken |

De oefenapps blijven ongewijzigd. In deze opdracht betekent hergebruik: gerichte,
herleidbare overname of een adapter binnen de Toetslab-bronnen. Geen sitebrede
refactor of aanpassing van `site/gedeeld/`. Dezelfde generieke toetsvoorzieningen
worden door de drie nieuwe banken gedeeld.

### Inhoudelijke aandachtspunten bij hergebruik

1. Vlakke figuren gebruikt zowel een classificatie als een `SUPER`-hiërarchie.
   Die hiërarchie laat bijvoorbeeld een parallellogram onder trapezium vallen,
   terwijl sommige opdrachten ‘precies één paar evenwijdige zijden’ vragen.
   Neem dit niet ongewijzigd over. Definieer per opdracht precies/ten minste en
   vraag bij classificatie expliciet naar de meest specifieke naam. Een vierkant
   blijft ook een rechthoek en een ruit bij eigenschappenvragen.
2. De meetkundegenerator laat een vorm soms opnieuw proberen en kan uiteindelijk
   een fout werpen. Gebruik begrensde generatie en een gecontroleerd geldig
   reservevoorbeeld; geen vastlopende willekeurige lussen.
3. Haakjes staan in het huidige vergelijkingenleerpad alleen bij havo. Voor deze
   opdracht komen eenvoudige haakjes en breuken ook bij TL, met passende
   moeilijkheid. Bestaande niveauflags zijn dus geen directe leerstofgrens.
4. `parseSide()` ondersteunt lineaire uitdrukkingen met haakjes en numerieke
   breukcoëfficiënten, maar niet algemeen `(x+3)/2`. Breukvergelijkingen vragen
   een begrensde uitbreiding. Deling door nul, te lange invoer en niet-lineaire
   producten worden expliciet afgewezen; geen `eval`.
5. De bestaande stapcontrole vergelijkt vaak met één verwachte tussenstap. Een
   geldige andere route is niet wiskundig fout. Alleen bij een uitdrukkelijk
   gevraagde bewerking mag het procescriterium afzonderlijk verschillen.
6. `plotStep()` geeft bij een fout de juiste hoogte en zet geaccepteerde punten
   op de modelpositie. Dat oefengedrag mag niet in toetsmodus worden overgenomen.
   `klemStep()` kan slagen door meteen de oplossing te raden; dat bewijst nog
   geen inklemvaardigheid.
7. `maakLijn()` sluit momenteel een nulresultante uit. Voeg toetsvragen over
   evenwicht bewust toe. De bestaande tekencontrole gebruikt pixels/model-mm en
   een hoekmarge; kopieer die marges niet zonder schaalanalyse.
8. De huidige hefboom-/drukgetalparsers zijn niet uniform met Toetslab. Hergebruik
   hun natuurkundige modellen, niet hun invoerinterpretatie zonder controle.

## 4. Voorstel voor generatoren en antwoordcontroles

### Gemeenschappelijk contract

Voeg een optionele generator toe aan vraagtemplates. Selecteer eerst templates
met de bestaande selectieroute en maak daarna één gevalideerde vraaginstantie
per gekozen template. Vaste vragen doorlopen hun huidige route. Bestaande IDs,
bank-IDs en opslagsleutels blijven behouden.

Een nieuwe instantie bevat template-ID, generatorversie, seed, parameters,
leerdoel, leerjaarbereik, niveau, moeilijkheid 1–3, expliciet RTTI-label,
vaardigheid, fouttags, punten, volledig antwoordmodel en vaste figuurgegevens.
Reproductie = R; toepassing = T1/T2; inzicht = I. Moeilijkheid is een ander
kenmerk dan RTTI. Subvragen delen alleen dan parameters als dat expliciet in hun
groepmodel staat; weergave mag nooit nieuwe getallen trekken.

Gebruik `jaren` en `moeilijkheid` als optionele nieuwe vraagvelden, met veilig
standaardgedrag voor de oude banken. Voor nieuwe banken worden ze verplicht.
Laat het gekozen leerjaar bij openen/starten doorwerken in de vraagselectie; bied
bij rechtstreeks openen een leerjaarkeuze. Maak moeilijkheid voor de nieuwe
banken instelbaar zonder de oude standaardselectie te veranderen.

Elke generator wordt los van de weergave gebouwd en krijgt een **onafhankelijke
validator**: opnieuw uitrekenen uit de gegevens met een andere methode, niet het
modelantwoord van dezelfde generator teruglezen. Ongeldige uitkomsten worden
begrensd opnieuw gegenereerd of vervangen door een gevalideerd reservevoorbeeld.
Een inhoudsfout moet in tests zichtbaar falen, ook als een reservevoorbeeld de
leerlingervaring beschermt.

Voorgestelde extra typen zijn `getal-exact` (breuk/decimaal en optionele
eenhedenconversie), `vergelijking-stappen`, `tabel`, `grafiek`, `inklemmen`,
`punt` en `krachtpijl`. Namen zijn voorlopig. Iedere uitbreiding krijgt de hele
keten: renderen, verzamelen, score, goed antwoord, leerlingantwoord,
resultaatweergave en foutanalyse. Een losse renderer toevoegen is onvoldoende.
Herbruik bestaande typen waar zij al voldoen; geen dubbel meerkeuzesysteem.

### Fase 2 — vlakke figuren

Ontwerpbegroting: **minimaal 36 templates**, verdeeld als hieronder. Reken- en
tekenvarianten krijgen ten minste twintig gecontroleerde parametercombinaties
waar dat inhoudelijk zinvol is; begripsvragen krijgen verschillende figuren,
oriëntaties of contexten. Alleen andere getallen tellen niet als andere denktaak.

| Onderdeel | Templates | Vraagvoorbeelden en beoordeling |
|---|---:|---|
| Namen/eigenschappen | 6 | Meest specifieke naam, eigenschappen kiezen, tekens lezen; `mc/mm/koppel` |
| Hoeken/evenwijdigheid/symmetrie | 8 | Ontbrekende hoek, relatie tussen hoeken, aantal assen; exacte graden of keuze met onderbouwing |
| Omtrek/oppervlakte | 8 | Rechthoek, vierkant, driehoek, parallellogram, trapezium, ruit/vlieger en cirkel; formule/uitkomst met eenheid |
| Samengestelde figuren | 5 | L-vorm, uitsparing, rechthoek met driehoek; buitenrand versus deeloppervlakken |
| Ontbrekende afmetingen | 5 | Zijde uit omtrek, hoogte uit oppervlakte, ontbrekende maat in L-vorm |
| Schaal/vergroting | 4 | Schaal 1:n, verkleinen/vergroten, omtrekfactor k en oppervlaktefactor k² |

Zwaartepunt klas 2; samengestelde toepassingen en schaalverbanden ook klas 3–4.
Voorstel verdeling: R 8, T1 16, T2 8, I 4. Punten: kennis meestal 1, toepassingen
2–3, verklaringen of samengestelde vragen 3–4 volgens expliciete criteria.

SVG wordt uit modelcoördinaten gemaakt, met zijden, hoogten, letters en
rechthoek-/evenwijdigheidstekens waar nodig. Vermeld of een figuur op schaal is.
Vermijd kruisingen, nuloppervlakte, bijna samenvallende punten en overlappende
labels. Schuine zijden voor omtrek krijgen gegeven maten of eenvoudige
Pythagoreïsche verhoudingen; geen verborgen trigonometrie.

Onafhankelijke controles: oppervlakte via veelhoekcoördinaten tegenover
ontbinding in basisfiguren; omtrek via de buitenrand; hoeken via vectoren
tegenover hoekensom/eigenschappen; schaal via verhoudingen. Alle lengtes zijn
positief, driehoeken voldoen strikt aan de driehoeksongelijkheid, uitsparingen
passen binnen de buitenfiguur. Voor cirkels staat vast of π exact of afgerond
wordt gebruikt en hoeveel decimalen het antwoord vraagt.

Concreet voorbeeld: buitenrechthoek 8 × 6 cm met rechtsboven een uitsparing van
3 × 2 cm: oppervlakte 42 cm² en omtrek 28 cm. De validator controleert de
zeshoekige buitenrand afzonderlijk. Voor een vergrote rechthoek met k = 1,5
wordt de oppervlakte 2,25 keer zo groot; ‘1,5 keer’ is een gerichte afleider.

### Fase 3 — vergelijkingen

Ontwerpbegroting: **minimaal 40 templates**, met nadruk op TL klas 2–4 en
minstens twintig geldige parametercombinaties per parametrische familie.

| Onderdeel | Templates | Generator en antwoordcontrole |
|---|---:|---|
| Eenvoudige lineaire vergelijkingen | 5 | ax + b = c; opbouwen vanuit gekozen oplossing; exact rationaal nakijken |
| Variabele aan beide kanten | 5 | ax + b = cx + d met a ≠ c; substitutie in beide leden |
| Haakjes en breuken | 6 | k(ax+b)=cx+d, (ax+b)/n=c, eenvoudige breuken aan beide kanten; n ≠ 0 |
| Balans en tussenstappen | 6 | Bewerking kiezen, fout vinden, eigen equivalente route; proces- en eindantwoordpunten apart |
| Tabellen bij formules | 4 | Meerdere x-waarden, ook negatief/nul; exacte celcontrole en deelpunten |
| Grafieken tekenen | 4 | Minstens twee verschillende punten en de bedoelde rechte lijn; coordinaatinvoer als alternatief |
| Snijpunten | 4 | Twee lijnen met verschillend stijggetal; beide coördinaten controleren in beide formules |
| Inklemmen | 3 | Onder- en bovengrens met tekenwisseling en vereiste intervalbreedte; stijgend én dalend |
| Context | 3 | Kosten, voorraad of afstand; vergelijking, oplossing en betekenis/eenheid |

Voorstel RTTI: R 4, T1 20, T2 10, I 6. Opbouw van hele oplossingen naar negatieve
getallen, eenvoudige decimalen en kleine noemers (standaard 2–6). Genereren
vanuit een gekozen oplossing voorkomt toevallig onhandige uitkomsten. Geen
onmogelijke negatieve voorraden/tijden of gebroken aantallen losse voorwerpen.
Geen kwadratische of variabele noemers in de standaardscope.

Bijvoorbeeld `3(x + 2) = 21`: zowel `3x + 6 = 21 → 3x = 15 → x = 5` als
`x + 2 = 7 → x = 5` is geldig. Een opdracht ‘werk eerst de haakjes weg’ mag het
proces apart beoordelen, maar noemt de tweede route geen foutieve vergelijking.

Rationale antwoorden worden door kruislings vermenigvuldigen gecontroleerd;
`1/2`, `2/4` en `0,5` zijn gelijkwaardig tenzij vereenvoudigen expliciet een
apart criterium is. Exacte oplossing en afgeronde benadering worden in de vraag
onderscheiden. Geen chemische woordnormalisatie voor algebra gebruiken.

Voor lineaire tussenstappen normaliseert de controle beide leden tot ax+b en
vergelijkt de oplossingsverzamelingen, met afzonderlijke gevallen voor geen of
oneindig veel oplossingen. Nulmaal vermenigvuldigen mag de oorspronkelijke
oplossingsverzameling niet verliezen. De validator substitueert de oplossing
daarnaast onafhankelijk in de oorspronkelijke expressieboom.

Grafieken gebruiken modelcoördinaten, niet vaste schermpixels; controleer twee
verschillende punten en het lijnverband. Bewaar de werkelijk gekozen punten en
geef in toetsmodus geen corrigerende snap naar de oplossing. Bij inklemmen telt
alleen raden niet als bewijs van de methode: toon/bewaar evaluaties aan beide
kanten, of een exacte treffer met passende uitgevoerde controles. Een interval
rond een dalende formule wordt op tekenwisseling beoordeeld, niet op de regel
‘te veel betekent altijd kleiner’.

### Fase 4 — krachten

Ontwerpbegroting: **minimaal 56 templates**. Begrippen vooral klas 2,
krachtenschalen/resultanten klas 2–3, samengestelde berekeningen,
momenten/katrollen/druk vooral klas 3–4. Dit is een voorgestelde leerlijn, geen
claim dat bestaande bankfilters die al afdwingen.

| Onderdeel | Templates | Dekking en model |
|---|---:|---|
| Krachtbegrip en krachtsoorten | 6 | Vervormen/beweging veranderen; spier-, zwaarte-, veer-, span-, normaal-, wrijvings-, magnetische en elektrische kracht; opwaartse kracht in passende context |
| Krachten meten | 4 | Krachtmeter in N, nulstand, bereik, schaalverdeling en afleesnauwkeurigheid |
| Pijlkenmerken en aangrijpingspunt | 6 | Richting als werklijn, zin als kant langs die lijn, beginpunt en grootte; tekenen/aanwijzen |
| Krachtenschalen | 4 | F = lengte × schaal; lengte = F/schaal; expliciet N per model-cm |
| Resultante en evenwicht | 8 | Op één lijn, kop-staart/parallellogram, twee dimensies, compenserende kracht en nulresultante |
| Zwaartekracht en veerkracht | 6 | Fz = mg; massa/gewicht onderscheiden; Fv = C·u in het lineaire gebied, u = lengte − onbelaste lengte |
| Momenten en hefbomen | 8 | Loodrechte arm, M = F·l, draairichting, evenwicht en balkgewicht; kracht door draaipunt |
| Katrollen en takels | 6 | Vaste/losse, 1/2/3/4/6 dragende delen, F = mg/n, s = n·h, ideaal arbeidsbehoud |
| Druk | 5 | p = F/A, omvormingen, totale contactoppervlakte, Pa/N per cm² en toepassingen |
| Gecombineerde toepassingen | 3 | Last + takel + ondersteuningsdruk; hefboom + kracht; krachtenschaal + evenwicht |

Voorstel RTTI: R 12, T1 24, T2 12, I 8. Veerkracht en een echte krachtmeter
aflezen vereisen nieuw inhoudelijk model-/vraagwerk; bestaande
krachten-tekenplaten leveren daarvoor nog geen volwaardige beoordelingsbank.

Gebruik g = 10 N/kg tenzij anders gegeven. Bij veerconstanten staat de
lengte-eenheid expliciet: N/m of N/cm. Bij druk is A altijd de totale relevante
contactoppervlakte; 1 m² = 10.000 cm² en 1 N/cm² = 10.000 Pa. Bij katrollen
staan de ideale aannames erbij: massaloos, wrijvingsloos, gelijke touwspanning,
rust/langzaam hijsen. Tel werkelijk dragende touwdelen uit de getekende
touwvoering; niet alle zichtbare verticale stukken dragen de last.

Evenwicht vraagt netto kracht nul en, waar relevant, netto moment nul. Krachten
die elkaar op één voorwerp opheffen zijn geen actie-reactiepaar op verschillende
voorwerpen. Constante snelheid kan bij krachtenevenwicht; ‘nulresultante’ betekent
niet noodzakelijk ‘stilstaan’. Een nulvector heeft geen te beoordelen richting.

Onafhankelijke controles: vectoroptelling via componenten tegenover de
constructie; momenten via het kruisproduct tegenover kracht × loodrechte arm;
katrollen via steunspanningen én F·s = mg·h; druk in SI tegenover berekening in
N/cm²; veercontrole via meerdere punten op een rechte kracht-uitrekkingslijn.

Voorbeelden: 3 kg aan een ideale takel met drie dragende delen vraagt 10 N;
0,20 m hijsen vraagt 0,60 m touw. Een leerling van 60 kg op twee voeten van
150 cm² geeft 20.000 Pa. Een veer met C = 2 N/cm en 3 cm uitrekking oefent
6 N uit. Deze gegevens zijn onafhankelijk na te rekenen.

### Interactieve vragen en eerlijke beoordeling

Begin met een enkel aanwijsbaar punt en één krachtpijl; bouw daarna twee
krachten/resultante uit. De pijl heeft deelpunten voor aangrijpingspunt,
richting/zin en grootte. Gebruik een vooraf vastgelegde rubric van bijvoorbeeld
3 punten; bij een afzonderlijke kennisvraag kunnen richting en zin apart tellen.
De resultante mag in een vrije-vectoropdracht verschoven worden; bij krachten
op een voorwerp kan het aangrijpingspunt juist verplicht zijn.

Voorstel meetmarges: circa 1 model-mm voor een gemeten pijllengte en 4° voor
richting, pas definitief vaststellen na bedieningstests. Een schaal van
10 N per model-cm vertaalt 1 mm naar 1 N. Bij aanwijzen gebruikt de controle
een semantisch toegestane zone in het model; de grotere onzichtbare
aanraakhandvatten bepalen niet de inhoudelijke foutmarge. Houd de huidige
appconventie voor model-cm aan: een beeldschermcentimeter is niet op ieder
apparaat fysiek één centimeter.

Muis/touch/pen via Pointer Events, één actieve pointer, capture en opruimen bij
cancel, focusverlies en vraagwissel. Gebruik het nieuwste begin-/punthandvat en
fijnregelpatroon uit PR #30, bediening minstens 44 schermpixels, zichtbare focus,
undo/reset en pijltjestoetsen. Punt- en grafiekvragen krijgen ook gelabelde
coördinaatinvoer; hulplijnen krijgen een toetsenbordroute. Een intern verschuifbaar
werkvlak mag, zonder horizontale pagina-overloop. Zoom en scroll veranderen
geen antwoordcoördinaten of marges.

Bewaar alleen de antwoordstaat van de leerling. Nakijkweergave toont die naast
het model, zonder opnieuw te genereren. In toetsmodus verschijnen correcte
punten, constructies, cijfers en hints pas bij inleveren; de bestaande
oefenmodus blijft wel directe feedback geven. Een ontoegankelijke tekenvraag
wordt niet stilzwijgend als nul punten beoordeeld: bied de gelijkwaardige
invoermethode aan.

## 5. Benodigde codewijzigingen na goedkeuring

Voorgestelde indeling, definitieve bestandsnamen bij de implementatie vastleggen:

| Wijzigingsgroep | Betrokken bestanden | Reden/effect |
|---|---|---|
| Fase 2: optionele generatorroute en metadatafilters | `bronnen/toetslab/src/engine.js` | Eenmalige instantie, vaste oude route, leerjaar/moeilijkheid voor nieuwe vragen |
| Fase 2: meetkundebank en afgeschermde helpers | Nieuw `src/banken/vlakke-figuren.vragen.js`, nieuw `src/modellen/meetkunde.js` | Minstens 36 templates met eigen antwoordmodellen en SVG |
| Fase 2: bouwintegratie | `bronnen/toetslab/build.py` | Lokale helpers vóór de banken inbouwen in site- én losse versie; geen nieuwe serverbouw |
| Fase 3: algebra en nieuwe antwoordtypen | Nieuw `src/modellen/algebra.js`, nieuw `src/banken/vergelijkingen.vragen.js`, `src/engine.js` | Breuken, equivalente stappen, tabel/grafiek/inklemmen in dezelfde toetsketen |
| Fase 4: fysica en pijlinteractie | Nieuw `src/modellen/krachten.js`, nieuw `src/banken/krachten.vragen.js`, `src/engine.js` | Minstens 56 templates en punt-/pijlantwoorden |
| Appopmaak en zo nodig extra lokale invoerstructuur | `src/style.css`, indien nodig `src/shell.html` | Toegankelijke invoer, focus en bruikbaar werkvlak; bestaande Oefenlab-stijl |
| Formaat en werkwijze | `src/banken/LEESMIJ.txt`, `bronnen/toetslab/BOUWEN.md`, `overdracht/toetslab.md` | Nieuwe metadata, typen, generatie en tests documenteren |
| Gerichte tests | Nieuwe tests binnen `bronnen/toetslab/tests/`; bestaande tests alleen voor pad/browserinstellingen bijwerken | Reproduceerbare model-, selectie-, antwoord- en browsercontroles |
| Site-uitvoer | `site/toetslab/toetslab.html`, nieuwe bankkopieën, bijgewerkte `banken/LEESMIJ.txt` | Gebouwde app en inhoud opleveren; bron/uitvoer exact vergelijken |

Helpers worden in de build opgenomen en krijgen een eigen namespace. De oude
apps hebben globale namen zoals `$`, `num`, `CUR`, `score`, `figHTML` en
`analyse` die met Toetslab botsen; volledige scripts naast elkaar laden is geen
veilige hergebruikstrategie. Bestaande bankbestanden en `_beelden.js` hoeven
inhoudelijk niet te veranderen.

Noodzakelijk: generatorvalidatie, nieuwe banken, correcte controles, integratie
in selectie/feedback/resultaten, bruikbare invoer en regressietests. Optioneel en
buiten de eerste scope: PDF/Word/export, nieuwe dashboards, volledige
constructietools voor meetkunde, vrij takels bouwen, 3D, adaptieve toetsing,
referentielabs wijzigen en bestaande afbeeldingen vervangen. De huidige
oefenlinks kunnen naar de bestaande apps en hun ondersteunde ankers verwijzen.

## 6. Risico's voor bestaande functionaliteit

| Risico | Beperking en controle |
|---|---|
| Nieuwe types verstoren oude scores | Additieve route; oude negen types met dezelfde antwoorden en scores opnieuw doorlopen |
| Selectie verandert voor oude banken | Oude velden optioneel houden; alle niveaus, leerdoelen, aantallen en open/geslotenfilters testen |
| Twee berekenvragen zijn niet beschikbaar na filters | Werkelijke beschikbaarheid leidend; geen ongekozen leerdoelen injecteren; aantoonbare melding bij beperkte pool |
| Meerdere bijna gelijke templates in één toets | Templatefamilie meenemen bij nieuwe selectie; voldoende inhoudelijke variatie en geen duplicaat-ID's |
| Vraag verandert tijdens navigeren/nakijken | Eén vaste instantie per poging, diepe onafhankelijke antwoordstaat, deterministische figuren |
| Samengestelde vragen missen hun context | Elke geselecteerde vraag zelfstandig leesbaar; gedeelde parameterinstanties expliciet beheren |
| Correct alternatief wordt fout gerekend | Algebraïsche equivalentie en eenhedenconversie; geen letterlijke tekst- of oplossingsroutevergelijking |
| Te ruime of te strenge tolerantie | Expliciete afrondingsinstructie, onafhankelijke grensgevallen net binnen/op/buiten marge |
| Oude foutanalyse begrijpt nieuwe typen niet | `rtti/vaard/ftag`, deelcriteria en bronsoort expliciet; gericht oefenen en adviezen testen |
| Touch-/grafiekweergave lekt modelantwoord | Weergave gescheiden van score; foutinvoer, terugnavigatie en toetsmodus controleren |
| Voortgang of oude toetsen verdwijnen | Bestaande bank-/vraag-ID's en `toetslab-*` behouden; herladen en geblokkeerde opslag testen |
| Build mist helper of nieuwe bank | Site en losse uitvoer bouwen, relatieve paden controleren en reproduceerbaarheid vergelijken |

Uitkomsten van deze fase zijn geen vrijgave van alle bestaande inhoud. Vooral
de naamgevingsconventies, de precieze TL-verdeling en de gewenste afrondingsregels
vragen inhoudelijke review bij de bijbehorende implementatie-PR.

## 7. Implementatieplan en kwaliteitscontrole

### Afzonderlijke branches en beslismomenten

1. **Fase 1 — deze PR:** uitsluitend het rapport op
   `codex/toetslab-uitbreiding-fase1-analyse`. Status Voorstel klaar.
2. **Fase 2 — na expliciet akkoord:** nieuwe branch vanaf dan actuele `main`,
   eerst generatiecontract/meetkunde/metadata en 36 templates, daarna tests,
   sitebuild en overdracht. Eigen PR; geen automatische merge. Stop na oplevering.
3. **Fase 3 — na expliciet akkoord:** nieuwe branch vanaf actuele `main` met de
   geaccepteerde fase-2-basis; algebra/tabel/grafiek/inklemmen en 40 templates.
   Eigen PR met vergelijking van geldige oplossingsroutes. Stop na oplevering.
4. **Fase 4 — na expliciet akkoord:** nieuwe branch vanaf actuele `main` met de
   voorgaande geaccepteerde basis; 56 krachtentemplates, daarna punt/pijl en
   samenstelling. Eigen PR met natuurkundige controles en bedieningstests.

Voor iedere fase eerst opnieuw de GitHub-SHA en relevante wijzigingen bekijken.
Elke PR benoemt per bestand effect, tests en beperkingen. Statusverloop:
Voorstel klaar → Goedgekeurd → In uitvoering → Ter controle → Afgerond.
Scopeakkoord is geen releaseakkoord; samenvoegen/publiceren gebeurt pas na
afzonderlijke expliciete goedkeuring.

### Vereiste controles voor de implementatiefasen

- Per parametrische template en aangeboden niveau/leerjaar minstens **1.000
  reproduceerbare seeds**, plus alle begrensde randcombinaties. Bewaar bij
  falen seed, templateversie en parameters. Controleer dat fouten niet door
  onopgemerkte terugval naar hetzelfde reservevoorbeeld worden verborgen.
- Onafhankelijke orakels zoals hierboven beschreven; negatieve tests door
  modelantwoord, parameter, eenheid, richting of figuurlabel bewust te wijzigen.
  Alleen antwoorden uit de generator terugvoeren bewijst geen correctheid.
- Numeriek: nul, negatief waar toegestaan, komma/punt, gewone/Unicode-min,
  breuken en equivalente breuken; lege/ongeldige invoer, nulnoemer, NaN/Infinity,
  extreme invoerlengte; marges binnen/op/buiten grens en expliciete afronding.
- Meetkunde: driehoeksongelijkheid, gelijke/parallelle zijden, concave toegestane
  samengestelde figuren, geen zelfkruising, buitenrand, symmetrie en k/k².
- Algebra: variabele aan beide kanten, min voor haakjes, beide leden omwisselen,
  alternatieve routes, degeneratie a=c, exacte/benaderde oplossingen, dalend
  inklemmen, dubbele grafiekpunten en snijpunten aan/buiten het venster.
- Fysica: g en massa-eenheden, veeruitrekking tegenover totale lengte,
  nulresultante, verkeerde zin bij juiste werklijn, kracht door draaipunt,
  balkgewicht, 1/2/3/4/6 dragende delen, arbeidsbehoud, totale contactoppervlakte
  en kwadratische oppervlakteconversie.
- Selectie: 10/15/25/alle, alle leerdoelkeuzes, alleen open/gesloten/gemengd,
  beperkt beschikbare berekeningen, leerjaar/niveau/moeilijkheid, mini-toets en
  voldoende verschillende toetsen zonder dubbele instanties.
- De volledige bestaande bankset opnieuw renderen en beoordelen in beide modi;
  zelfbeoordeling, deelpunten, resultaat, adviezen, geschiedenis, herladen en
  geblokkeerde opslag controleren. Test juist/fout/leeg, niet uitsluitend maximaal
  ingevulde modelantwoorden.
- Browser op 390, 768, 1280 en 1920 px: geen horizontale pagina-overloop,
  leesbare labels, muis/touch/pen-emulatie, toetsenbord en zichtbare focus.
  Test slepen, afgebroken capture, scroll/zoom, vraagwissel, terug/vooruit en
  inleveren met behoud van echte antwoorden. Controleer console, 404 en externe
  verzoeken. Fysieke telefoon/tablet en Safari/Firefox apart laten controleren;
  emulatie niet als bewijs daarvan presenteren.
- Bron/site-vergelijking, `git diff --check`, `python3 tools/controleer.py` en
  waar uitvoerbaar `python3 tools/browsertest.py`; nieuwe tests draaien tegen de
  siteversie via lokale HTTP. Tests krijgen configureerbare URL/browserpaden.

### Werkelijk uitgevoerd in fase 1

Dit zijn nulmetingen op de ongewijzigde code, geen tests van nog te bouwen
uitbreidingen:

| Controle | Uitkomst |
|---|---|
| GitHub-main-SHA en schone checkout vergelijken | Gelijk: `8f998646…`; PR #29 en #30 aanwezig |
| Toetslab-bron/site reconstrueren en bankkopieën vergelijken, zonder schrijven | Bytegelijk |
| Tijdelijke Node/VM-inventarisatie | 333 vragen, negen types; IDs/leerdoelen/type-registratie en open-puntensommen gecontroleerd |
| Tijdelijke Node/VM-selectiecontrole | 8.400 selecties over zeven bank/niveaucombinaties, drie filters en vier aantallen; geen dubbele IDs of niveau/typefilterovertredingen |
| Gerichte parserproef | `1/2`, `+2` en `5 N` niet numeriek; decimale komma/punt en Unicode-min wel |
| `node bronnen/hefbomen/tests/model.cjs` | Geslaagd: armen, momenttekens, balkmassa, gewichten, zes touwvoeringen, constante touwlengte, arbeid en bouwvalidatie |
| Vergelijkingen `tests/zonder-browser.cjs` met bestaande jsdom-afhankelijkheid buiten de repo | Geslaagd: 888 opgaven, 100 onderdelen, 26 iframe-koppelingen; niveaus, navigatie, tabs, voortgang en geblokkeerde opslag |
| `python3 tools/controleer.py` | Geslaagd: 72 HTML-bestanden; alles in orde |
| Bestaande druktest starten | Niet uitvoerbaar zonder aanpassing: hardcoded jsdom-pad ontbreekt; ook het oude afleverpad is niet repo-relatief |
| Gerichte krachten-browsertest starten | Geblokkeerd: lokale HTTP-socket aanmaken geeft `PermissionError: Operation not permitted` |

De bestaande Toetslab-Playwright-tests hebben vaste oude browser- en
`/home/claude/…`-bestandspaden en zijn in deze fase niet als geslaagde browsertests
gepresenteerd. De brede browsertest is wegens dezelfde lokale serverbeperking
niet uitgevoerd. Layout, daadwerkelijke touch, schermlezer en nieuwe
interactieve vraagtypen zijn in fase 1 dus **niet bewezen**. De
vergelijkingentest gebruikt de bestaande oploshelper en gesimuleerde geometrie;
zij ondersteunt de herbruikbaarheidsanalyse, maar vervangt de onafhankelijke
generatorvalidatie niet.

## Voorgesteld besluit

Keur als volgende stap alleen **fase 2** goed: 36 meetkundetemplates met de
beschreven inhoud, optionele generatievoorziening, leerjaar/moeilijkheid,
expliciete antwoordmarges, lokale SVG, regressietests en bijgewerkte overdracht,
binnen het bestaande Toetslab. Fase 3 en fase 4 blijven geparkeerd totdat daarvoor
afzonderlijk expliciet akkoord is gegeven. Export en beeldredesign blijven buiten
deze drie eerste uitbreidingsrondes.
