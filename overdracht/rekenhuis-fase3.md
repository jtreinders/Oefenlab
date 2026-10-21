# Rekenhuis v1.0 — fase 3: uitbreidbaar huis

Status: **Ter controle**. Branch `feature/rekenhuis-fase3`, PR naar `main`. Niet automatisch samenvoegen of publiceren. Tuin, dierentuin, sportparken en landgoed zijn niet gestart.

## Vooronderzoek en afbakening

Actuele GitHub-main bij aanvang én bij de laatste controle: `6b44bdf` (inclusief Presentatielab #53). Fase 2 is afgerond en samengevoegd via #52 (`dc671ce`); alle vier controles op fase-2-commit `caab9a8` waren groen. Er zijn geen open reviewopmerkingen of onopgenomen Rekenhuis-wijzigingen gevonden. De open Rekenlab G2-PR #54 heeft een eigen branch en wijzigt Rekenhuis niet; die is niet ongevraagd meegenomen.

`AGENTS.md`, `ONTWIKKELAFSPRAKEN.md`, de actuele appmodules, illustratiebron, tests en fase-1-/fase-2-overdracht zijn gelezen. De expliciete gebruikersopdracht geeft de scope voor deze uitvoering. Voor codewijzigingen is de voorgestelde structuur beschreven: aparte huislogica en huisrenderer naast de bestaande plaatsingsengine, plus schema 3. De voorbeeldkamers en alle andere apps blijven behouden. De checkout is gestart vanaf actuele main op de gevraagde afzonderlijke branch.

## Gebouwd

- Een eigen huis met een startkamer van 6 × 6 tegels. Kleine uitbreidingen zijn 4 × 4, grote uitbreidingen 6 × 8. Ze worden in een van vier richtingen direct tegen de gekozen kamer gebouwd. Geen zwevende kamers of overlappende plattegronden.
- Een deur van één tegel breed of een open doorgang van twee tegels tussen de nieuwe kamer en de bestaande kamer. De engine zoekt een vrije aansluiting; meubels en wanddecoratie mogen de doorgang niet blokkeren. Een vloerkleed mag er wel onder liggen. Een onuitvoerbaar plan wordt niet betaald.
- Een overzicht van alle kamers op de gekozen verdieping, met dezelfde houten vloeren, afgewerkte wanden en meubelafbeeldingen als de fase-2-stijl. Alleen die verdieping wordt getekend en bediend. Een tik, Enter/spatie of de kamerkeuzelijst opent de detailweergave.
- Extra verdiepingen met elk een lege start-/overloopkamer van 6 × 6 en een opgeslagen trapverbinding naar de vorige verdieping. Daar kunnen vervolgens ook kamers naast worden gebouwd. De verdiepingkiezer en kamerkeuzelijst tonen de indeling.
- Per kamer een eigen interieurstijl, vloerafwerking en wandafwerking. Stijlen Cozy & Nature en Hardcore Gaming blijven te combineren met meubels uit beide collecties. De site-interface blijft licht. Ramen worden niet over deuropeningen of een aansluitende binnenwand getekend.
- Een bouwpaneel met duidelijke afmetingen, richting, verbinding, prijs en geldigheid. Digitale aankopen gebruiken dezelfde `buy`-ingang en dezelfde saldo-/uitgavenvelden als de bestaande winkel. Het huis groeit zichtbaar in het overzicht.
- Opgeslagen kamer-ID's voor meubels op alle verdiepingen. Meubels in andere kamers worden niet in de actieve kamer getekend en botsen daar niet mee. Overplaatsen kan via opbergen → andere kamer kiezen → opnieuw plaatsen. Selectie van een al geplaatst meubel in de inventaris opent de bijbehorende kamer.
- Touch- en muisslepen, camera verschuiven en pinch/zoom blijven werken. Raster, coördinaten en pijltjes passen zich aan de kamermaat aan. Toetsenbordfocus blijft ook na een uitgesteld renderframe op dezelfde tegel.
- De cameraruimte in het overzicht groeit met de maat van de verdieping en de zoomfactor. Daardoor blijven ook de uiteinden van een breed huis bereikbaar; de oude cameragrens blijft behouden voor de losse kamers en voorbeelden.
- Migratie van fase 1 en 2 naar schema 3, plus opslag, export/import, bestaande boosters en beloningsbewijzen.

## Centrale bouwconfiguratie

`config.mjs` bevat `building`, `houseRules`, `floorFinishes` en `wallFinishes`.

| Product | Afmetingen | Prijs |
| --- | --- | --- |
| Kleine kamer | 4 × 4 | 800 munten |
| Grote kamer | 6 × 8 | 1.500 munten |
| Extra verdieping, inclusief overloop | 6 × 6 | 2.000 munten |

Het bouwlevel is voorlopig informatief: `1 + floor(earnedCoins / 800)`. Startmunten en aankopen beïnvloeden dit niet; alleen werkelijk verdiende munten tellen mee. Er zijn geen extra levelblokkades of gewijzigde muntregels ingevoerd. De bestaande ×2/×3-boosters en sessie-/beheersingsbonussen blijven ongewijzigd.

Technische grenzen zijn eveneens configureerbaar: maximaal acht verdiepingen, twaalf kamers per verdieping en kamerherkomsten binnen ±64 tegels. Ze begrenzen browserbelasting; ze zijn geen landgoed- of monetisatieontwerp. Grotere grenzen en nieuwe vormen vragen later opnieuw prestatie- en gebruikstests.

## Architectuur en gewijzigde bestanden

| Bestand(en) | Verantwoordelijkheid / wijziging |
| --- | --- |
| `house.mjs` (nieuw) | Bouwplan, aansluitende rechthoeken, verdieping-/trapmodel, bouwbewijzen, huisvalidatie en bouwlevel |
| `house-ui.mjs` (nieuw) | Kamer-/verdiepingkeuze, afwerking en bouwformulier met stabiel project-ID |
| `house-renderer.mjs` (nieuw) | Alleen de gekozen verdieping, passend beeldkader, echte kamers en aanwezige meubels, selecteerbare kameroppervlakken |
| `room-shell.mjs` (nieuw) | Isometrische kamerafwerking op variabele afmetingen, houtnerf, plinten, raam en deuruitsparingen |
| `config.mjs` | Centrale bouwprijzen, afwerkingen en grenzen |
| `world.mjs` | De bestaande plaatsingslogica; enige uitbreiding is vrije toegang tot doorgangen via logische deurcellen |
| `renderer.mjs` | Variabele kamermaat, kamerfilter en focusherstel; bestaande SVG-assets en meubeldieptevolgorde blijven leidend |
| `gestures.mjs` | Een tik op een kamer in het overzicht opent die kamer; slepen op hetzelfde oppervlak verschuift de camera |
| `presets.mjs` | De twee fase-2-voorbeelden hebben expliciet hun eigen 6 × 6-wereld zonder betaalde uitbreidingen/deuren |
| `shop.mjs` | Bestaande `buy`-functie kan ook een bouwproduct kopen; meubel- en boosteraankopen behouden hun gedrag |
| `storage.mjs` | Versie 3, oude formaten eerst valideren en verliesvrij uitbreiden, nieuwe huisgegevens valideren |
| `app.mjs`, `index.html`, `style.css` | Integratie in de lichte bouwinterface, toegankelijke navigatie en grotere/kleinere rasters |
| `bronnen/rekenhuis/tests/phase3.test.mjs` (nieuw) | Negen groepen voor bouwmodel, betalingen, doorgangen, verdiepingen en migratie |
| `bronnen/rekenhuis/tests/browser-phase3.cjs` (nieuw) | Werkelijke browserroutes voor bouwen en kamer-/verdiepingbediening op drie breedtes |
| `bronnen/rekenhuis/tests/fixtures/phase2.json` (nieuw) | Vastgelegd met de ongewijzigde fase-2-code vóór implementatie, inclusief actieve ×3 en bewerkte voorbeeldstatus |
| `bronnen/rekenhuis/tests/house-example.mjs` (nieuw) | Reproduceerbaar ingericht huis voor screenshots; testmunten worden via de bestaande engine verdiend en meubels/projecten echt gekocht |
| Bestaande model-/browserproeven | Nieuwe suite gekoppeld, migratieverwachtingen naar schema 3 bijgewerkt; oorspronkelijke velden blijven expliciet vergeleken |
| `.github/workflows/rekenhuis.yml` | Bestaande workflow voert ook de nieuwe fase-3-proeven uit |
| Deze overdracht en `rekenhuis-fase3-beelden/` | Resultaten en controleerbare screenshots |

Geen wijziging van de muntberekening, rekengenerator, bestaande illustraties, gedeelde websitebestanden, algemene controlegereedschappen of andere apps.

### Gegevensmodel

De sleutel blijft `rekenhuis_v1`; alleen `schemaVersion` wordt 3. Bestaande velden behouden hun betekenis.

- `world.floors[]`: `{id,plotId,level,name}`. Niveau 0 is de begane grond; verdere niveaus volgen aaneengesloten.
- `world.rooms[]`: `{id,floorId,name,x,y,width,depth,style,floorFinish,wallFinish}`. `x/y` zijn huiscoördinaten op de verdieping. Meubelposities blijven lokale tegelcoördinaten binnen hun kamer.
- `world.doors[]`: `{id,from,to,axis,line,at,width,kind}`. De gedeelde rand en lokale vrije toegang worden geometrisch afgeleid. `kind` is `door` of `passage`.
- `world.stairs[]`: `{id,fromFloorId,toFloorId,fromRoomId,toRoomId}`. Dit is een navigatie-/huisverbinding, geen nieuw meubel of volledig getekend trapobject.
- `construction.receipts[]`: `{projectId,type,price,roomId,floorId}`. De betaalde historische prijs blijft bewaard, zodat een latere prijswijziging bestaande saves niet ongeldig maakt.
- `design.house`: `{floorId,roomId,view}`. De keuze en weergave overleven herladen en export/import. Bestaande cameravelden blijven bewaard; een kamer-/verdiepingwissel herstelt het beeld, daarna kan weer worden gepand/gezoomd.

De plaatsingsengine rekent nog steeds met voetafdruk, laag, rotatie en `roomId`. De afbeeldingsvorm blijft onafhankelijk. Bouwlogica roept deze engine aan om te controleren of een nieuwe doorgang past. De engine importeert geen aankoop- of huisinterfacecode.

### Eenmalig betalen en validatie

Een plan wordt vóór betaling gecontroleerd op bekend product, saldo, veilig project-ID, grenzen, overlap en vrije aansluiting. Daarna volgen precies één saldoafschrijving, één nieuw bouwelement en één bouwbewijs. Het apptransactiepad valideert de volledige kopie vóór vervanging van de huidige staat. Een fout bewaart het oude spel.

Een herhaald project-ID wordt geweigerd, ook na export/import. Het formulier houdt hetzelfde ID vast en blokkeert na succes. Pas een gewijzigd plan of de knop `Nieuw bouwplan` maakt een nieuw ID. De validator controleert unieke projecten, unieke kamers/verdiepingen, een verbonden kamerplattegrond, geldige doorgangen, vrije toegang, één trap per nieuwe verdieping en bouwbewijzen die bij de uitgaven passen. Lokale JSON-bestanden zijn niet cryptografisch beschermd; er is bewust geen backend.

### Migratie

Fase 1 wordt eerst volgens het oorspronkelijke formaat gevalideerd en krijgt het fase-2-ontwerpmodel. Daarna worden fase-1-/fase-2-gegevens aangevuld met startkamerherkomst, namen, afwerking en begane-grondniveau, lege bouwbewijzen en verbindingen, en een geldige kamerselectie. Alle oorspronkelijke financiële velden, item-ID's, plaatsingen, boosterstatus, bonnen, eerste beheersingsfeiten, voorbeelden en camera's blijven gelijk. De oorspronkelijke wereldrecords blijven als records bestaan en krijgen extra velden. Oude exports kunnen direct via de bestandskiezer worden geïmporteerd.

## Testresultaten

| Controle | Resultaat |
| --- | --- |
| Gecombineerde modelproef | **52/52 groepen**: 28 Rekenhuis (12 fase 1 + 7 fase 2 + 9 fase 3) en 24 Rekenlab/G1; inclusief 99 muntcombinaties en 20.000 rekenopgaven |
| Bouwmodel | Kleine/grote kamer, alle vier richtingen, onvoldoende munten, overlap, geblokkeerde deur, brede doorgang, unieke betaling en onveranderde staat bij weigering: geslaagd |
| Verdiepingen | Meerdere gekochte niveaus, aansluitende kamers boven, opgeslagen meubels en herhaalde betaling na import: geslaagd |
| Migratie/import | Statische fase-1- en fase-2-JSON via model, localStorage én echte bestandsimport; alle oorspronkelijke gegevens behouden |
| Browser 390/768/1280 px | Volledige oude regressies plus bouwen, 4 × 4/6 × 8-rasters, tikken/slepen/roteren/opbergen, ongeldige drop, camera, toetsenbord, stijlen/afwerking, verdiepingisolatie, herladen en exportdownload/import: geslaagd |
| Focusregressie | Pijltje → uitgesteld renderframe → Enter blijft op de gekozen tegel; gelijke inventarisitems houden hun eigen focus |
| Netwerk/console/layout | Geen JavaScript-fouten, ontbrekende/mislukte bestanden of externe verzoeken; geen horizontale pagina-overloop op de geteste breedtes |
| Lokale prestatieproef | Twaalf kamers en 24 meubels, tien volledige overzichtsrenders: **47 ms** in de laatste volledige proef (eerdere proef 59 ms); indicatief DOM-rendergetal, geen fysieke-tabletbenchmark |
| `python tools/controleer.py` | 75 HTML-bestanden, 35 onderdelen in acht vakken: Alles in orde |
| `python bronnen/tests/audit-controles.py` | Geslaagd |
| Bestaande `tools/browsertest.py` | **60 pagina's in orde**; uitsluitend bekende horizontale overloop van Schakelingenlab/practicum |
| `git diff --check` | Geslaagd |

Browserproeven gebruiken geïnstalleerde Edge/Chromium en daadwerkelijke muis-/touchinput. De ongewijzigde algemene repositoryproef is via de bestaande lokale runner uitgevoerd. Modeltests zijn gewone Node-tests; Playwright blijft uitsluitend ontwikkelgereedschap. Geen runtime-afhankelijkheid, buildstap, account, backend of analytics toegevoegd.

Tijdens de uitbreiding vond de tabletproef een render-/focusrace. De focuscorrectie en de expliciete wachttest voor het uitgestelde frame zijn toegevoegd. Een latere lokale herhaling doorliep alle interacties maar meldde twee geweigerde bronverbindingen. De gerichte testserver heeft daarom een grotere verbindingswachtrij en wacht bij openen ook op volledig geladen bronnen. Mislukte verzoeken blijven fouten. De laatste volledige herhaling is geslaagd, inclusief de ingerichte screenshotfixture en een touchproef voor camerabeweging buiten de oude kamergrens in een huis met twaalf kamers, met herstel na herladen. De exacte eerdere oorzaak van de geweigerde verbindingen is niet bewezen; de eindproef toont geen bronfouten.

De vastgelegde uitvoer staat in [rekenhuis-fase3-tests.txt](rekenhuis-fase3-tests.txt). GitHub voert de repository- en gerichte controles bovendien opnieuw uit op de PR.

## Grenzen en vervolg

Niet getest: fysieke iPad/Android-tablets, Safari/Firefox, schermlezers en klassengebruik. Hiervoor is nog een apparaat-/gebruikersproef nodig. Onbeperkte aantallen kamers of verdiepingen worden niet geclaimd.

Deuren en doorgangen worden bij de bouw automatisch gemaakt; er is nog geen vrije deur-/wandeditor. Een bouwproject is direct voltooid, zonder timer of tussenfasen. Bestaande kamers verplaatsen, slopen of hun maat wijzigen is niet toegevoegd. De trap is een opgeslagen verbinding met duidelijke navigatie; geen gedetailleerd trapmeubel met eigen voetafdruk. Voorbeelden blijven demonstratieruimten en krijgen geen betaalde uitbreidingen. Een complete tuin, dierentuin, sportparken of landgoed valt buiten fase 3.

Volgende stap is beoordeling van dit huis en een klassentest van bouwprijzen, navigatie en touch. Fase 4 vraagt een nieuwe expliciete opdracht.

## Beelden

![Ingericht huis met drie aangrenzende kamers](rekenhuis-fase3-beelden/ingericht-huis.png)

![Afzonderlijke ingerichte verdieping](rekenhuis-fase3-beelden/ingerichte-verdieping.png)

![Gamingkamer met eigen afwerking](rekenhuis-fase3-beelden/gamingkamer.png)
