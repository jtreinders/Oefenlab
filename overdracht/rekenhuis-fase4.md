# Rekenhuis v1.0 — fase 4: landgoed, tuin en sport

Datum: 21 oktober 2026. De implementatie is geleverd via [PR #59](https://github.com/jtreinders/Oefenlab/pull/59). GitHub registreert dat deze PR tijdens de afronding buiten deze Codex-sessie is samengevoegd. Codex heeft geen merge- of publicatiehandeling uitgevoerd. Dit definitieve testrapport wordt als documentatievervolg afzonderlijk ter controle aangeboden. Branch: `feature/rekenhuis-fase4`; doelbranch: `main`. Fase 5 is niet gestart.

## Vooronderzoek en afbakening

De actuele `AGENTS.md`, `overdracht/ONTWIKKELAFSPRAKEN.md`, Rekenhuis-modules, bronbestanden, fase-3-overdracht en tests zijn gelezen. Fase 3 is via PR #55 opgenomen in `main`. Het aanvankelijke uitgangspunt was `c54c934` (Rekenlab G2 en Bloedsomlooplab). Tijdens de eindcontrole is de branch zonder conflicten bijgewerkt naar de toen nieuwste `main`, `7ff1b98`, met Rekenlab G3 (PR #57). Daarna is de inmiddels goedgekeurde algemene auditcorrectie uit PR #58 meegenomen; de laatste basis is `0b48d45`. De G3-overdracht is gelezen en de gecombineerde modelproef is opnieuw uitgevoerd. Bestaande remote branches en open PR's zijn gecontroleerd; bij aanvang waren er geen open PR's. Claude-PR #58 voor de algemene niveaulabeltest is tijdens de eindcontrole door de eigenaar samengevoegd en daarna vanuit main overgenomen. Er is in deze PR geen eigen wijziging aan die algemene test. Er waren geen nieuwe wijzigingen in de Rekenhuis-code of ontwikkelafspraken tussen de fase-3-oplevering en deze basis.

Vóór implementatie is de voorgestelde structuur beschreven: afzonderlijke landgoedconfiguratie, model, renderer en bediening, met behoud van de bestaande binnenengine. De expliciete fase-4-opdracht geeft de scope; release blijft afzonderlijk ter goedkeuring. Er zijn geen gedeelde sitebestanden, referentielabs, algemene controlegereedschappen of andere apps aangepast.

## Wat is gebouwd

- Eén wereldcoördinatenstelsel voor het bestaande huis, tuin en sportkavels. Het huis blijft echt opgebouwd uit de bewaarde kamers, afwerkingen en meubels; tikken of toetsenbordselectie op een kamer opent de bestaande binnenbediening. Bovenverdiepingen blijven via die bediening bereikbaar; het landgoed toont de begane grond.
- Een gratis starttuin van 24 × 24 tegels rond het huis en betaalde aansluitende tuin-/sportkavels in vier richtingen. Maximaal zestien buitenkavels en veertig projecten zijn expliciete technische grenzen. Compleet perceel en gekozen werkzone, verplaatsen en zoomen zijn beschikbaar.
- Zestien koopbare, plaatsbare tuinartikelen: boom, struik, bloemenperk, tuinbank, tuintafel, schommel, trampoline, vijver, fontein, tuinpad, hek, parasol, ligstoel, tuinhuisje, buitenverlichting en moestuin. Elk artikel heeft vier echte aanzichten. Kopen, inventaris, draaien, verplaatsen en opbergen gebruiken de bestaande bediening.
- Zes grote projecten: basketbalveld, voetbalveld, tennisbaan, zwembad, skatepark en kleine tribune. Elke fase heeft een eigen afbeelding en afzonderlijke betaling. Het zwembad toont grondwerk → aanleg → terras → ligstoelen/decoratie. De volledige eindmaat blijft vanaf de eerste fase gereserveerd.
- Strikte binnen-/buitenlocaties, kaveltype, grenzen en botsingscontrole. Tuinpaden hebben een grondlaag en mogen onder gewone tuinmeubels liggen; projecten reserveren alle lagen. Een strook van één tegel rond kamers blijft vrij. Huisuitbreiding en buitenobjecten controleren elkaar wederzijds vóór betaling.
- Muis, echte gesimuleerde touchinput met slepen/pinch, grote knoppen, toetsenbord en rij-/kolomplaatsing binnen de gekozen kavel. De cameramodus voorkomt dat het verschuiven van de wereld een object verplaatst. Het plaatsingsraster verschijnt bij selectie en verdwijnt bij wissen/cameramodus.
- Verliesvrije versie-uitbreiding naar schema 4, automatische migratie, lokale opslag en JSON-export/import. Geen externe afhankelijkheden in de leerlingapp, backend, account of analytics.

De ingerichte wereld op de screenshots is een reproduceerbare testfixture; alle testmunten komen via de bestaande beloningsengine en alle uitbreidingen/artikelen zijn echt gekocht. Nieuwe leerlingen krijgen hun bestaande profiel of 25 startmunten, geen gratis ingerichte sportwereld. De twee bewerkbare interieurvoorbeelden blijven beschikbaar.

## Architectuur en gegevensmodel

| Bestand(en) | Functie / wijziging |
| --- | --- |
| `site/wiskunde/rekenhuis/estate-config.mjs` (nieuw) | Centrale buitenprijzen, zones, technische grenzen, zestien tuinartikelen, zes projecten en fase-afbeeldingen |
| `estate.mjs` (nieuw) | Kavelplanning, plaatsing, geometrische botsingen, gefaseerde betalingen, cameragrenzen en validatie |
| `estate-renderer.mjs` (nieuw) | Gras, grenzen, werkzoneraster, echte huisweergave, dieptevolgorde, grondlagen, selectie en fasebeelden |
| `estate-ui.mjs` (nieuw) | Kavel-/projectbediening, voortgang, eenmalige bouwplannen en terugkeer naar huis |
| `config.mjs`, `world.mjs`, `shop.mjs` | Nieuwe catalogus en locatiecontrole; sportprojecten lopen via het bouwpaneel en niet via meubelaankopen |
| `house.mjs`, `house-renderer.mjs` | Wederzijdse ruimtereservering, buiteninventaris slaat de binnendeurcontrole over, bestaande huisinhoud herbruikbaar in de buitenrenderer |
| `storage.mjs`, `presets.mjs` | Schema 4, gecontroleerde migratie, binnenvoorbeelden blijven eigen 6 × 6-werelden met de oorspronkelijke twintig interieuritems |
| `app.mjs`, `gestures.mjs`, `index.html`, `style.css` | Geïntegreerde lichte interface, contextafhankelijke camera, tuinwinkel, selectie, bediening en toegankelijke hulp |
| `site/wiskunde/rekenhuis/assets/outdoor/` (nieuw) | 140 zelfstandige SVG-aanzichten en één manifest; bestaande binnenassets ongewijzigd |
| `bronnen/rekenhuis/assets/generate-outdoor.mjs`, `LEESMIJ.md` | Eigen reproduceerbare vectorbron en afbeeldingscontract, zonder vereiste hostingbouwstap |
| `bronnen/rekenhuis/tests/phase4.test.mjs`, `browser-phase4.cjs` (nieuw) | Dertien modelgroepen plus browserroutes voor fase 4 |
| `bronnen/rekenhuis/tests/fixtures/phase3.json`, `estate-example.mjs` (nieuw) | Vóór de codewijziging vastgelegde fase-3-export en reproduceerbaar ingericht landgoed |
| Bestaande `model.test.mjs`, `browser.cjs`, `phase2.test.mjs`, `phase3.test.mjs` | Nieuwe suite gekoppeld, schema-verwachtingen naar 4, interieurproeven blijven expliciet op de twintig binnenitems gericht |
| `.github/workflows/rekenhuis.yml` | Bestaande PR-workflow benoemt en draait nu fase 1 tot en met 4 |
| Deze overdracht, testuitvoer en `rekenhuis-fase4-beelden/` | Controleerbare oplevering en screenshots |

De volledige bestandslijst staat in [rekenhuis-fase4-bestanden.txt](rekenhuis-fase4-bestanden.txt).

Opslagsleutel blijft `rekenhuis_v1`. Oude item-ID's, muntregels en historische gegevens behouden hun betekenis.

```text
schemaVersion: 4
estate.parcels[]: {id, x, y, width, depth, kind, name}
estate.projects[]: {id, type, phase, placement}
estate.receipts[]: {actionId, kind, targetId, phase?, amount}
design.estate: {view, zoneId, focus, camera:{x,y,zoom}}
inventory[].placement: null | {roomId, x, y, rotation}
```

Binnenposities blijven lokale kamercoördinaten met hun oorspronkelijke `roomId`. Buitenposities gebruiken `roomId: "outdoors"` en globale tegelcoördinaten. Bouwprojecten staan bewust buiten de inventaris. De bestaande `world`- en `construction`-structuren blijven gelijk. Alle buitenkavels sluiten aan op de initiële tuin; eigendom wordt per bedekte tegel gecontroleerd. Een project mag over een gedeelde rand lopen als beide kavels geschikte sportgrond zijn.

Afbeeldingen zijn verwisselbaar via catalogus-ID, locatie, stijl, maat, laag, rotaties, variant, vloeranker en afbeelding-/fasepaden. De buitenrenderer deelt de bestaande projectie en voetafdrukfuncties. Een geometrische volgorde tekent achterliggende objecten vóór voorliggende objecten; paden liggen onder de objecten. Het huis wordt als bestaande samenhangende groep ingetekend. Een later nieuw animatietype vraagt een rendereruitbreiding, geen herschrijving van de plaatsingslogica. De gereserveerde gebiedstypen dierentuin, stadion, villa, helipad, kasteel en ruimtevaart zijn nog niet koopbaar of gebouwd.

### Betalingen en migratie

Een handeling valideert eerst een kopie van de spelstaat. Pas na een geldige geometrie, voldoende saldo en een uniek actienummer worden munten afgeschreven. Elk project vereist precies de volgende fase; iedere fase heeft exact één bewijs. Een kavelplan wordt na succes geblokkeerd en behoudt zijn ID totdat de leerling bewust een nieuw plan maakt. De importvalidator controleert onder andere unieke ID's, aaneengesloten kavels, grenzen, projectfasebewijzen en het verband met totale uitgaven. Historisch betaalde bedragen blijven bewaard bij latere prijswijzigingen.

Fase 1 en 2 volgen hun bestaande migratie naar schema 3. Gevalideerde schema-3-gegevens krijgen uitsluitend de nieuwe tuin-/ontwerpvelden en schema 4. Munten, verdiende/uitgegeven bedragen, actieve boosters, inventaris, huis, kamers, verdiepingen, afwerking, voorbeelden en eerdere bonnen blijven behouden. Een beschadigde import vervangt het huidige spel niet. Geblokkeerde opslag en gelijktijdige tabbladen behouden het bestaande beschermende gedrag. Lokale JSON is niet cryptografisch beschermd; er is geen servervalidatie.

## Prijzen en verhouding tot rekenbeloningen

De beloningsengine en regels zijn **ongewijzigd**: 1/2/3 munten per goed antwoord onder/passend/boven niveau; fout 0; tien afgeronde sommen +5; alles goed +5; eerste beheersing +20. ×2/×3 vermenigvuldigen uitsluitend goede passende/hogere antwoorden. Startmunten tellen niet mee voor het bouwlevel.

| Product | Prijs / fasen |
| --- | --- |
| Kleine tuinartikelen | Pad 10; bloemen 20; struik 25; hek 30; verlichting 50; bank 60; moestuin 65; boom 80; tafel 90 |
| Grote tuinartikelen | Parasol 150; ligstoel 180; schommel 250; trampoline 300; vijver 450; fontein 600; tuinhuisje 750 |
| Extra buitenkavel | 1.500 |
| Basketbalveld | 250 + 700 + 250 = 1.200 |
| Voetbalveld | 600 + 1.800 + 600 = 3.000 |
| Tennisbaan | 500 + 1.500 + 500 = 2.500 |
| Zwembad | 400 + 2.600 + 1.400 + 600 = 5.000 |
| Skatepark | 300 + 1.100 + 400 = 1.800 |
| Kleine tribune | 150 + 450 + 150 = 750 |

Een foutloze passende reeks zonder booster levert 30 munten; met ×2 50 en met ×3 70, vóór eventuele eenmalige beheersingsbonus en zonder aankoopkosten van boosters af te trekken. Dat betekent ongeveer 50 zulke reeksen voor een kavel en 167 voor een compleet zwembad, exclusief de grond. Kavel plus zwembad vraagt ongeveer 217 reeksen. De eerste zwembadfase kost circa 14 reeksen na de grondaankoop. Dit zijn langdurige spaardoelen; tijdens de klassentest beoordelen of dat motiveert. Er zijn geen muntregels aangepast. Basketbal-/tribuneprijzen en verdeling over fasen zijn voorlopige, centraal aanpasbare invulling waar de opdracht geen exacte verdeling gaf.

## Tests

De volledige uitvoer staat in [rekenhuis-fase4-tests.txt](rekenhuis-fase4-tests.txt).

| Controle | Resultaat |
| --- | --- |
| Gecombineerde modelproef na actualiseren naar G3 | **111/111**: 41 Rekenhuis-groepen (28 bestaande + 13 nieuwe) en 70 Rekenlab-groepen; inclusief 99 muntcombinaties, 20.000 oude en 43.000 nieuwe rekenopgaven |
| Buitenmodel | Zestien artikelen, zes projecten, vier rotaties, grondlagen, huisbuffer, verkeerde locatie, volledige eindvoetafdruk, kavelgrenzen, vier aansluitrichtingen en gereserveerde toekomstige zones: geslaagd |
| Financieel | Geen dubbele sessie-, kavel- of fasebetaling, geen betaling bij ongeldige plaatsing/onvoldoende saldo, totaalprijzen van alle zes projecten, herstel van historische betalingen: geslaagd |
| Migratie | Fase-1-, fase-2- en vóór implementatie vastgelegde fase-3-bestanden; munten, actieve ×3, kamers, verdiepingen, meubels en ontwerp behouden; beschadigde imports afgewezen |
| Browser 390/768/1280 px | Bestaande fase-1/2/3-routes plus tuin kopen/plaatsen/draaien/verplaatsen/opbergen, echte touch-/muisinput, pinch/pan zonder meubelverplaatsing, toetsenbord, kavelbetaling, vier zwembadfasen met verschillende afbeeldingen, huis-/tuinwissel, herladen en echte exportdownload/import: geslaagd |
| Netwerk, console en mobiele layout | Geen JavaScript-fouten, ontbrekende bronnen, externe verzoeken of horizontale pagina-overloop in de gerichte Rekenhuis-proef |
| Prestatie | Lokale proef met 168 inventarisartikelen, zes afgebouwde sportprojecten, vier kamers en twee buitenkavels: tien overzichtsrenders **241 ms** in de laatste volledige proef (eerdere proef 106 ms), onder de grens van 3.000 ms; exacte meting in de testuitvoer |
| `python tools/controleer.py` | **76 HTML-bestanden, 36 onderdelen in acht vakken: Alles in orde** |
| `python bronnen/tests/audit-controles.py` | Geslaagd |
| `python tools/browsertest.py` | **61 pagina's in orde**; alleen de twee in AGENTS.md bekende Schakelingenlab-scrollwaarschuwingen |
| Bestaande `audit-browser.py`, `bediening-browser.py`, `animatie-herstel-browser.py` | Geslaagd |
| Bestaande `ruimte-browser.py` | **Geslaagd**, inclusief alle 3D-/2D-families, animatieklok, bronpauze en WebGL-terugval. De aanvankelijk aangetroffen vaste telling van 22 niveaulabels is door de eigenaar afzonderlijk opgelost via [PR #58](https://github.com/jtreinders/Oefenlab/pull/58); die nieuwe main is meegenomen en de volledige proef is herhaald. |
| `git diff --check` | Geslaagd |

Browsercontroles gebruiken de lokaal geïnstalleerde Edge/Chromium. De algemene repositorytool draait via een lokale runner die uitsluitend de browserbinary kiest; controlegereedschappen in de repository zijn niet gewijzigd. Tests blijven ontwikkelgereedschap. Fysieke tabletbediening is niet getest. GitHub voert de PR-controles opnieuw uit. De eerder aangetroffen algemene testfout is in de laatste basis opgelost; de volledige lokale herhaling slaagt.

## Visuele richting, grenzen en vervolg

JT heeft een conceptbeeld aangeleverd met een rijk ingericht huis, natuurlijke tuin, sportvelden en een visuele winkel. Dit is als richting voor de samenhang en verdere illustratieverfijning meegenomen. Het is geen achtergrondplaat die de plaatsbare wereld vervangt. Het schilderachtige detailniveau van het concept is nog niet bereikt; deze fase gebruikt eigen, plaatsbare vectorillustraties met een consistent vloeranker. De lichte Oefenlab-interface blijft behouden.

Nog te controleren op echte apparaten: iPad/Android, Safari/Firefox, schermlezergebruik en bediening in de klas. De prestatiegetallen zijn lokale DOM-renderproeven, geen garantie op ieder tablet. Er is geen vrije landschaps-/hoogte-editor, geen perceelslooproute of automatische beplanting, geen projectslopen/terugbetaling en geen verplaatsing van complete kavels. Projecten zijn wel verplaatsbaar en draaibaar met behoud van hun voortgang; ze kunnen niet in de inventaris worden opgeborgen. De tuin is statisch, afgezien van de bestaande optionele lichtanimatie.

Fase 5, dierentuin, stadion, luxe villa, helikopterplatform, fantasiekasteel en ruimtevaartvoorzieningen zijn niet gebouwd. Volgende stap is beoordeling van deze PR, visuele richting en muntbalans, gevolgd door een echte tablet-/klassentest. Geen automatische merge of publicatie.

## Beelden

![Compleet ingericht huis, tuin en sport](rekenhuis-fase4-beelden/landgoed-overzicht.png)

![Tuinwinkel en plaatsbare tuinartikelen](rekenhuis-fase4-beelden/tuinwinkel.png)

![Sportkavel met alle zes voorzieningen](rekenhuis-fase4-beelden/sportkavel.png)

De vier zwembadstappen staan afzonderlijk in `rekenhuis-fase4-beelden/zwembad-fase-1.png` tot en met `zwembad-fase-4.png`. Telefoon- en tabletbeelden zijn eveneens toegevoegd.
