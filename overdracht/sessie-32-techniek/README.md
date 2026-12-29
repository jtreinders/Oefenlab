# Techniek 32 · kwaliteitscontrole

Uitgangspunt is main `333e964d48ca6f0464180b4a7f8a115870ed8055`. De [C5-matrix](../claude-c5-techniek/dekkingsmatrix.md) telt 276 unieke onderwerpen. `python3 overdracht/claude-c5-techniek/controleer.py` bevestigt 222 volledig, 49 gedeeltelijk, 1 in ontwikkeling en 4 niet gestart. De [overdracht van sessie 31](../sessie-31-techniek/README.md) beschrijft de eerdere beoordeling. De telling is gecontroleerd tegen de registers, zonder alle didactische beoordelingen opnieuw toe te kennen.

## Twee herstellingen

- **Oefentoetsen (#2669).** Open Auto op hbo, start en keer via de homepage terug. Kies vmbo kader/TL. De eerdere voorkeur mocht de keuze niet overschrijven. Een keuze op de startpagina gaat nu voor. Bij een ander niveau wordt de oude selectie van leerdoelen losgelaten. Zonder filter blijft de eigen voorkeur bruikbaar. Voor 23 gemengde techniekbanken gebruikt kader de gedeelde onderbouwvragen, zoals in [Zo leer je dit](../../site/leren/leren.js). Een eigen kaderreeks gaat voor. De zeven overige C6-banken hebben geen onderbouwreeks. TL, mbo of hbo invullen voor kader zou de verkeerde vragen geven. De benaming in de bank is daarom nog steeds vmbo onderbouw. De afzonderlijke TL-knop kiest de bovenbouwreeks. Vraaginhoud en bankbestanden zijn ongewijzigd.
- **Schakelingen bouwen (#1187).** Via Techniek → Schakelingen bouwen → Meettabel viel Meters aflezen op 390 px buiten beeld (linkerrand −182 px). De balk schuift nu afzonderlijk en de tabel past in beeld (85 px). Op 320, 390 en 1280 px zijn de beginwaarden van de gesimuleerde meters overgenomen, 4 V en circa 0,4 A. De tabel is weer gesloten. De practicumroute heeft een eigen opdrachtpaneel. Een opdracht openen, een hint vragen en een antwoord laten controleren werken. Geen ombouw van het lab.

## Bewijs per route

De [homepagecatalogus](../../site/onderdelen.js) levert via de tegel Techniek 43 unieke bestemmingen. Uitgelichte dubbelen zijn één keer geteld. Gebouwinstallaties loopt via Installaties in huis. Elektronica en Stroomnet lopen via Natuurkunde. Daarmee zijn 46 leerlingroutes gecontroleerd, waarvan 38 onder `site/techniek`. De twee werkbladen van Schakelingen hebben een eigen bediening. De overige 44 routes zijn via Vrij proberen, Uitleg en Oefenen doorlopen met Enter, met controle op paginafouten, ontbrekende bestanden, overloop en ongeldige getaltekst. De kolom Bediening geeft de steekproef in Vrij proberen. De links wijzen naar de leerlingbron en de relevante test.

**Feedback** vermeldt op welke breedte na een antwoord ook echt terugkoppeling is gelezen. Een streep betekent dat dit in deze steekproef niet is aangetoond, bijvoorbeeld doordat de eerste vraag een eigen invoervorm had. Opgaven en antwoordvolgorde kunnen wisselen. De gezamenlijke slotronde slaagde op 92 van 92 combinaties. Bij 37 routes gaf die ronde op beide breedtes antwoordfeedback. Voor Gereedschap komt het feedbackbewijs uit de afzonderlijke herhaling op beide breedtes. De modeltests en de aanvullende rondes hieronder zijn apart uitgevoerd. De kolom Zo leer je dit vermeldt een koppeling in [labs.js](../../site/leren/labs.js). Een ontbrekende directe koppeling bewijst geen ontbrekende vragenbank (#2089, #1545).

| Leerlingbron | Bediening | Feedback (px) | Zo leer je dit | Test en reikwijdte |
|---|---|---|---|---|
| [constructielab](../../site/natuurkunde/constructielab/) | Rij over de brug | 390, 1280 | ja | [Brugbelasting](../../bronnen/constructielab/tests/model.test.mjs) |
| [elektriciteitsnetlab](../../site/natuurkunde/elektriciteitsnetlab/) | Pauzeer beweging | 390, 1280 | ja | [Transportverliezen en transformator](../../bronnen/elektriciteitsnetlab/tests/model.test.mjs) |
| [hefbomen-katrollen.html](../../site/natuurkunde/hefbomen-katrollen.html) | 3D | 390, 1280 | ja | [Krachtschaal en 3D, geen ijking](../../bronnen/tests/krachtenschaal-natuurkunde.test.mjs) |
| [materialenlab.html](../../site/natuurkunde/materialenlab.html) | Pauzeren | 390, 1280 | ja | [Materiaalbeeld en hulp, geen onafhankelijke stofwaarden](../../bronnen/tests/uitleghulp-natuurkunde.test.mjs) |
| [elektronica.html](../../site/natuurkunde/schakelingenlab/elektronica.html) | Pauzeren | – | ja | [Diode en geleiding](../../bronnen/schakelingenlab/tests/elektronica.test.mjs) |
| [practicum.html](../../site/natuurkunde/schakelingenlab/practicum.html) | Opdracht + Hint + Controleer | 390, 1280 | ja | [Eerste opdracht, hint en reactie op controle](../../bronnen/tests/schakelhulp.test.mjs) |
| [schakelingenlab.html](../../site/natuurkunde/schakelingenlab/schakelingenlab.html) | Meettabel + Meters aflezen | – | ja | [Mobiele meettabel hersteld, U en I uit het model](../../bronnen/tests/schakelhulp.test.mjs) |
| [veilig-werken](../../site/natuurkunde/veilig-werken/index.html) | Toon de plekken | 390, 1280 | – | [Materiaalkeuze en oplosbaarheid](../../bronnen/tests/veilig-werken.test.mjs) |
| [autotechnieklab](../../site/techniek/autotechnieklab/) | Hard remmen | 390, 1280 | ja | [Remdruk, kracht en moment](../../bronnen/autotechnieklab/tests/model.test.mjs) |
| [bouwtechnieklab](../../site/techniek/bouwtechnieklab/) | Bouw de last op | – | ja | [Belasting en uitvoerbare oplossingen](../../bronnen/bouwtechnieklab/tests/model.test.mjs) |
| [duurzame-energielab](../../site/techniek/duurzame-energielab/) | Heet dak | 390, 1280 | ja | [Zonnepaneel en instraling](../../bronnen/duurzame-energielab/tests/model.test.mjs) |
| [elektrische-voertuigenlab](../../site/techniek/elektrische-voertuigenlab/) | Bewaar huidige meting | – | ja | [Accubalans en actieradius](../../bronnen/elektrische-voertuigenlab/tests/model.test.mjs) |
| [elektromotorlab](../../site/techniek/elektromotorlab/) | Ompolen (+ en −) | 390, 1280 | ja | [Ompolen en motorwerking](../../bronnen/elektromotorlab/tests/model.test.mjs) |
| [fabricagelab](../../site/techniek/fabricagelab/) | Pauzeren | 390, 1280 | ja | [Gieten en warmtecycli](../../bronnen/tests/productietechniek.test.mjs) |
| [fietstechnieklab](../../site/techniek/fietstechnieklab/) | Pauzeren | 390, 1280 | ja | [Ketting en schakelen](../../bronnen/tests/derailleur-schakelen.test.mjs) |
| [gebouwinstallatielab](../../site/techniek/gebouwinstallatielab/) | Pauzeren | 390, 1280 | ja | [Lucht, rook en waterbalans](../../bronnen/tests/techniek-extra-proeven.test.mjs) |
| [gereedschap](../../site/techniek/gereedschap/index.html) | Rolmaat | 390, 1280 | ja | [Herkennen en aflezen](../../bronnen/tests/gereedschap.test.mjs) |
| [hijstechnieklab](../../site/techniek/hijstechnieklab/) | Verplaats naar doelhoogte | – | ja | [Kraan en energie van de lift](../../bronnen/hijstechnieklab/tests/model.test.mjs) |
| [hydraulieklab](../../site/techniek/hydraulieklab/) | Pompen | 390, 1280 | ja | [Druk en zuigerbeweging](../../bronnen/tests/hydraulieklab.test.mjs) |
| [industriele-meettechniek](../../site/techniek/industriele-meettechniek/) | Leg meetpunt vast | – | ja | [Instrument en meetwaarden](../../bronnen/industriele-meettechniek/model.test.mjs) |
| [installatietechnieklab](../../site/techniek/installatietechnieklab/) | Grafiek | 390, 1280 | ja | [Warmtebalans en richting](../../bronnen/installatietechnieklab/wisselaars.test.mjs) |
| [instap-elektriciteit](../../site/techniek/instap-elektriciteit/index.html) | Uit | 390, 1280 | – | [Stroomkring en schakelen](../../bronnen/techniek-onderbouw/tests/instap-elektriciteit.test.mjs) |
| [laslab](../../site/techniek/laslab/) | Pauzeren | 390, 1280 | ja | [Lasbeeld en lesmodel](../../bronnen/tests/laslab.test.mjs) |
| [logische-schakelingen](../../site/techniek/logische-schakelingen/) | ANSI (vormen) | 390, 1280 | ja | [Symbolen en logische functies](../../bronnen/tests/logische-schakelingen.test.mjs) |
| [luchtvaarttechnieklab](../../site/techniek/luchtvaarttechnieklab/) | Zweven bij kleine hoek | 390, 1280 | ja | [Krachten en stroomlijnen bij vleugel](../../bronnen/tests/animatie-mechanismen-techniek.test.mjs) |
| [materialen-verbinden](../../site/techniek/materialen-verbinden/index.html) | Pauzeren | 390, 1280 | – | [Verbindingsproef en vragen](../../bronnen/techniek-onderbouw/tests/materialen-verbinden.test.mjs) |
| [mechanismenlab](../../site/techniek/mechanismenlab/) | Pauzeren | 390, 1280 | ja | [Overdracht en beweging](../../bronnen/sessie-22-techniek/model.test.mjs) |
| [motorenlab](../../site/techniek/motorenlab/) | Volgende slag → | 390, 1280 | ja | [Zuigerweg, kleppen en slagen](../../bronnen/tests/motorenlab.test.mjs) |
| [papieren-brug](../../site/techniek/papieren-brug/index.html) | 2 vellen op elkaar | 390, 1280 | – | [Modelbelasting, geen klasmeting (#2675)](../../bronnen/techniek-onderbouw/tests/papieren-brug.test.mjs) |
| [plclab](../../site/techniek/plclab/) | Nieuw pakket | 390, 1280 | ja | [Ingangen en programma](../../bronnen/tests/plclab.test.mjs) |
| [pneumatieklab](../../site/techniek/pneumatieklab/) | Pauzeren | 390, 1280 | ja | [Luchtroutes en ventielen](../../bronnen/tests/pneumatiek-routes.test.mjs) |
| [pompenlab](../../site/techniek/pompenlab/) | Pauzeren | 390, 1280 | ja | [Druk, debiet en verliezen](../../bronnen/tests/machines.test.mjs) |
| [procesindustrielab](../../site/techniek/procesindustrielab/) | Pauzeren | – | ja | [Modelbalans en terugkoppeling](../../bronnen/tests/techniek-extra-proeven.test.mjs) |
| [productielab](../../site/techniek/productielab/) | Pauzeren | 390, 1280 | ja | [Lijn en productiecapaciteit](../../bronnen/tests/productietechniek.test.mjs) |
| [regeltechnieklab](../../site/techniek/regeltechnieklab/) | Stap +1 s | 390, 1280 | ja | [Terugkoppeling en tijdstap](../../bronnen/tests/mechatronica.test.mjs) |
| [roboticalab](../../site/techniek/roboticalab/) | Toon werkbereik | 390, 1280 | ja | [Armlengte en beweging](../../bronnen/tests/animatie-mechanismen-techniek.test.mjs) |
| [scheepvaarttechnieklab](../../site/techniek/scheepvaarttechnieklab/) | Zout water | 390, 1280 | ja | [Ballast, debiet en trim](../../bronnen/scheepvaart-luchtvaarttechniek/ballastbeeld.test.mjs) |
| [spoorwegtechnieklab](../../site/techniek/spoorwegtechnieklab/) | Pauzeren | 390, 1280 | ja | [Tractie, remmen en energiebalans](../../bronnen/fiets-spoorwegtechniek/model.test.mjs) |
| [stoomlab](../../site/techniek/stoomlab/) | Kwart omwenteling → | 390, 1280 | ja | [Slagen en kringloop](../../bronnen/tests/stoomlab.test.mjs) |
| [storingsdiagnoselab](../../site/techniek/storingsdiagnoselab/) | Testcyclus | 390, 1280 | ja | [Metingen en diagnose](../../bronnen/tests/mechatronica.test.mjs) |
| [technisch-tekenen](../../site/techniek/technisch-tekenen/index.html) | ⟳ | 390, 1280 | – | [Aanzichten en maatvoering](../../bronnen/techniek-onderbouw/tests/technisch-tekenen.test.mjs) |
| [transmissielab](../../site/techniek/transmissielab/) | Tussenwiel | 390, 1280 | ja | [Overbrenging en draairichting](../../bronnen/tests/transmissielab.test.mjs) |
| [turbinelab](../../site/techniek/turbinelab/) | Pauzeren | 390, 1280 | ja | [Civiele energieomzetting, in- en uitlaat](../../bronnen/tests/turbine-doorstroming.test.mjs) |
| [vermogenselektronicalab](../../site/techniek/vermogenselektronicalab/) | Pauzeren | – | ja | [Schakelen en gelijkrichten](../../bronnen/vermogenselektronicalab/tests/model.test.mjs) |
| [verspaningslab](../../site/techniek/verspaningslab/) | Pauzeren | 390, 1280 | ja | [Beweging en modelberekening](../../bronnen/tests/productietechniek.test.mjs) |
| [warmtepomplab](../../site/techniek/warmtepomplab/) | Volg het koudemiddel → | 390, 1280 | ja | [Compressor en koudemiddel](../../bronnen/tests/warmtepomp-compressor.test.mjs) |

## Reproduceren

Start vanuit de projectmap `python3 -m http.server 3000 -d site`. Gebruik Chromium en Python Playwright. Bij een andere Chromiumlocatie kan voor de twee sessiescripts de variabele CHROMIUM worden gezet. De scripts bewaren geen leerlinggegevens in de repository.

```bash
python3 tools/controleer.py
python3 bronnen/toetslab/build.py --check
bash overdracht/sessie-32-techniek/modellen.sh
node --test bronnen/toetslab/tests/{techniek-banken,leren-banken}.cjs
node bronnen/toetslab/tests/acceptatie.cjs
python3 bronnen/toetslab/tests/acceptatie-browser.py
python3 overdracht/sessie-32-techniek/filter.py
BEWIJS=/tmp/techniek32 python3 overdracht/sessie-32-techniek/routes.py
KIES='schakelingenlab/schakelingenlab.html|gebouwinstallatielab' BREEDTES=320 python3 overdracht/sessie-32-techniek/routes.py
```

- Basiscontrole van 649 HTML-bestanden zonder fouten, met de bestaande waarschuwing bij Topografie. De Toetslab-uitvoer is bytegelijk. Ook de drie bestanden uit `sh bronnen/schakelingenlab/build.sh` zijn vergeleken met de site. Het practicum en de opdrachten bleven gelijk.
- 1.554 geslaagde tests in de selectie van model-, vraag-, hulp- en beeldtests. Daaronder vallen remkracht uit druk en oppervlak, richting en energiebalans van de trein, warmtestromen in de wisselaar, aansluitingen bij pneumatiek, klepstanden en druk, ballaststromen en het verband tussen kwantitatieve antwoorden, eenheden en afronding. Daarnaast 761 geslaagde bank- en leerdoeltests en 3.294 beoordelingsgevallen in 96 families. Auto is via de startpagina op alle zeven filters gestart. Op beide breedtes is na hbo expliciet kader gekozen en is het niveau van iedere aangeboden vraag gecontroleerd.
- Ook de [niveauproef van sessie 31](../sessie-31-techniek/niveaus.py) is lokaal uitgebreid doorlopen via de homepage, inclusief kader met uitsluitend gedeelde basisvragen. Kaarten waar beschikbaar, oefenen, toets en lege toestand bij Vermogenselektronica zijn gecontroleerd. De vijf routes zonder directe vermelding in labs.js staan in de tabel. #2089 en #1545 gaan ook over andere vakken.
- De drie aanvullende suites in [bronnen/tests](../../bronnen/tests/) heten `techniek-werkbank-oefenen-browser.py`, `installaties-oefenen-browser.py` en `techniek-oefenen-browser.py`. Voer ze uit met `CHROMIUM=/usr/bin/chromium`. Ze behandelen respectievelijk 38, 23 en 66 onderdelen, inclusief meerstapsvragen en complete rondes. Ook de bedieningsproef met `--browser /usr/bin/chromium --url http://127.0.0.1:3000` slaagt.
- Aanvullende Chromiumproeven met opgaven en feedback slaagden voor [Beton en bruggen](../../bronnen/bouwtechnieklab/tests/browser.py), [Hijsen](../../bronnen/hijstechnieklab/tests/browser.py), [Elektrische voertuigen](../../bronnen/elektrische-voertuigenlab/tests/browser.py), [Vermogenselektronica](../../bronnen/vermogenselektronicalab/tests/browser.py), [Procestechniek](../../bronnen/procesindustrielab/tests/browser.py) en [Industriële meettechniek](../../bronnen/industriele-meettechniek/browser.py), inclusief 320 px. Gebruik CHROMIUM_BIN=/usr/bin/chromium voor Procestechniek. [Elektronica](../../bronnen/schakelingenlab/tests/elektronica-browser.py) doorliep alle 13 proeven met uitleg en oefenrondes op 390 en 1280 px.
- Vijf verouderde browserverwachtingen zijn aangepast. De gedeelde [afspeelknop](../../site/gedeeld/afspeelknop.js) zet het symbool naast de tekst Afspelen. De proeven blijven stilstand en hervatting controleren. Elektrische voertuigen bewaart het resultaat per moeilijkheid. Meettechniek controleert specifiek de tabel in Vastgelegde meetreeks en de CSV. Bij vier halfgeleiders staat de doorsnede direct open, als canvas. Sluiten, heropenen, toelichting en toestandsverandering zijn gecontroleerd. De andere doorsneden houden de SVG-controle.

## Grenzen en issues

- #2758, #2759 en #2668 blijven gesloten. Geen blijvende nulstand na het laden van de zes menu’s. [Extra proeven](../../bronnen/tests/techniek-extra-proeven.test.mjs) toetst de nieuwe routes, tekeningen en beantwoording. [Modelvragen](../../bronnen/tests/oefenen-techniek.test.mjs) controleert de ondergrens en hints, inclusief Vacuümtechniek en Leidingnet.
- #2650 blijft open. De techniektests slagen. Een afzonderlijke controle met `node --test bronnen/tests/{terugkoppeling,verbranding-audit}.test.mjs` levert op de uitgangsversie drie fouten buiten Techniek. Bij Hormonen verwacht regel 58 twee gevallen en vindt er drie. Bij Verbranding vinden regels 14 en 26 de stapkop niet via de tekstzoeker. Deze vakbestanden zijn niet gewijzigd.
- De beelden zijn steekproefsgewijs bekeken in overzicht en na bediening. Geen herkeuring van alle detailanimaties, elke dynamische overgang, alle leidingen of alle numerieke parameters. De tabel benoemt het specifieke bewijs. Nergens is een schematische lijn op zichzelf als bewijs voor interne werking geteld. Er zijn geen simulatiemodellen, foto's, bronvermeldingen of leerlijnen vervangen. Voor inhoudelijke grenzen per onderwerp blijven C5 en de overdrachten per lab leidend, ook voor T-224 en T-228. De papieren brug blijft een simulatie tot echte klasgegevens beschikbaar zijn (#2675).
- #2669 blijft open voor toetsing na publicatie. Er is geen livecontrole van deze branch. Voor sessie 33 ligt een gerichte controle van de vijf ontbrekende directe leerkoppelingen (#2089) voor de hand, te beginnen met de vraag welke bestaande leerdoelen en banken al bruikbaar zijn.
