# Rekenhuis fase 4D — voorstel hoogwaardige voorbeeldtuin

Datum: 22 oktober 2026. Werkkaart: **Ter controle — uitvoering expliciet goedgekeurd en als afzonderlijke proef gebouwd**.

Actuele uitvoering en bewijs: [REKENHUIS-4D-OPLEVERING.md](REKENHUIS-4D-OPLEVERING.md). De onderstaande tekst bewaart het samengevoegde voorstel uit PR #75 als uitgangspunt; uitvoeringsakkoord is daarna expliciet gegeven. Geen releaseakkoord.
Branch: `docs/rekenhuis-fase4d-voorbeeldtuin`. Deze oplevering verandert uitsluitend overdrachtsdocumentatie. De bestaande 4C-boom is op verzoek de voorlopige kwaliteitsreferentie; dit betekent geen definitieve goedkeuring van alle boomdetails. Geen objectvervanging, merge of publicatie uitgevoerd.

## 1. Onderzochte actuele basis

GitHub-main gecontroleerd op **`0d756bcf71a0e11a12e02b913ac99eba097ab2e6`**. De lokale `origin/main` bleek historisch en de shell kon de netwerkproxy niet bereiken. Daarom actuele bestanden en commitvergelijking via de GitHub-koppeling gelezen; de PR-branch wordt rechtstreeks vanaf deze actuele main gemaakt, niet vanaf de verouderde lokale verwijzing.

Gelezen: `AGENTS.md`, [ontwikkelafspraken](ONTWIKKELAFSPRAKEN.md), [visuele standaard](REKENHUIS-VISUELE-STANDAARD.md), [4C-boomproef](REKENHUIS-4C-BOOMPROEF.md), [referentieregister](../bronnen/rekenhuis/visueel/REFERENTIES-4C.md), catalogus/configuratie, wereld-/landgoedplaatsing, renderers, opslag, boommetadata, bronbouwstap, voorbeeldscènes en model-/browsertests. De opgeslagen aanvullende referentiekaarten zijn visueel bekeken, inclusief het samengestelde tuinoverzicht. De kaarten bevatten winkelachtergronden, tekst en soms afwijkende prijzen; ze zijn ontwerpinvoer, geen direct bruikbare sprites.

Recente main-wijzigingen:

- PR #68 (`ac2496c`): 4C-boom samengevoegd. De 4C-rapportage noemt haar eerdere startbasis; die is geen actuele main-aanduiding.
- Claude: #65 getalbegrip (`7f024e2`) en #67 optellen/aftrekken (`05407ae`) bevatten aanvankelijk niet-geactiveerde ontwerpgeneratoren. Daarna integreren #69/#70 getallenvaardigheden en toegankelijke getallenlijn; #71 herstelt de Rekenlab-start. De historische kwalificatie ‘niet geactiveerd’ mag niet voor de huidige hele Rekenlab-app worden herhaald.
- Claude: #72 (`d4d0ad7`) presentatie Stoffen en mengsels en #73 (`994f9bb`) Krachten, hefbomen en katrollen. #74 past Reactielab aan. Deze wijzigingen blijven behouden.
- Vergelijking `ac2496c...0d756bc`: geen wijzigingen onder `site/wiskunde/rekenhuis/`; wel onder andere het kaartbeeld `site/img/rekenhuis.jpg`, Rekenlab en Presentatielab. Geen daarvan hoort bij deze grafische vervanging. De actuele kernbestanden zijn bovendien via GitHub gelezen.

De engine gebruikt isometrie met tegelassen `(40,20)` en `(-40,20)`. Buitenbeelden hebben nu standaard canvas 1024 × 768 en oorsprongsanker `(512,240)`. `fitsOutdoor` bewaakt gehele tegelcoördinaten, rotaties, kavelgrenzen, huisbuffer en botsingen. De illustratie mag daar niets aan veranderen. Alle acht artikelen zijn nu `furniture`; ook vijver en hek worden geen vloer- of randlaag.

## 2. Vaste objectgegevens en vloerankers

Dit zijn de **bestaande** waarden uit `estate-config.mjs`; prijzen op referentiefoto's zijn niet leidend. Hoogte blijft ook voor selectie/hitgeometrie gelijk. Alle acht behouden rotaties **0, 1, 2, 3**; bij oneven rotatie wisselen breedte en diepte.

| Object / bestaande catalogus-ID | Munten | Voetafdruk r0/r2 → r1/r3 | Hoogte | Referentie voor grondcontact |
| --- | ---: | --- | ---: | --- |
| Boom `garden-tree` | 80 | 2×2 → 2×2 | 160 | Bestaand wortelcontact `(0,40)` behouden |
| Struik `garden-shrub` | 25 | 1×1 → 1×1 | 42 | Midden wortelbasis, lokaal `(0,20)` |
| Bloemenperk `garden-flowers` | 20 | 2×1 → 1×2 | 20 | Midden onder houten bak; lokaal `(20,30)` / `(-20,30)` |
| Tuinbank `garden-bench` | 60 | 2×1 → 1×2 | 55 | Midden tussen grondcontacten poten; `(20,30)` / `(-20,30)` |
| Parasol `garden-umbrella` | 150 | 2×2 → 2×2 | 130 | Midden voet `(0,40)`, geen gedeelde tegel met ligstoel |
| Ligstoel `garden-lounger` | 180 | 1×2 → 2×1 | 65 | Midden grondcontact onderstel; `(-20,30)` / `(20,30)` |
| Vijver `garden-pond` | 450 | 3×3 → 3×3 | 12 | Midden water-/bodemvlak `(0,60)`; rand blijft binnen maat |
| Hek `garden-fence` | 30 | 1×1 → 1×1 | 55 | Midden tussen paalvoeten, binnen tegel; expliciet per aanzicht registreren |

De genoemde lokale centra zijn ontwerpdoelen voor de nieuwe bronnen, geen verzonnen pixelankers. Ze zijn relatief aan `project(p.x,p.y)`, dus zonder schermoffset `(300,100)`. Bestaande boommetadata heeft al vier verschillende beeldankers en blijft bytegelijk. Het hek loopt in de huidige bron van ongeveer `(.1,.2)` tot `(.88,.2)`; het midden is bij r0 ongeveer `(11.6,13.8)` in lokale projectie. Niet automatisch centreren of tot een meertegels hek verlengen. De bestaande rotatietransformatie uit `generate-outdoor.mjs` bepaalt de andere paalcontacten; die per aanzicht meten, vastleggen en vergelijken.

Registratie voor ieder nieuw beeld: bronpixel-grondpunt `(cx,cy)`, uniforme schaal `s`, doelcontact `(gx,gy)`. Dan `anchor={x:s*cx-gx,y:s*cy-gy}` en `size={width:s*pixelWidth,height:s*pixelHeight}`. De renderer zet het beeld op `project(p)-anchor`. Transparante schaduwmarge hoort in het beeld, niet in de voetafdruk. Dit voorkomt zwevende meubels en verschuiving door bijsnijden. Een schaduw mag de logische rand overschrijden; de vaste vormdelen mogen geen misleidend groot extra gebruiksoppervlak suggereren.

## 3. Analyse en illustratieopdracht per object

Alle kaarten hieronder staan in [aanvullende-referenties](../bronnen/rekenhuis/visueel/aanvullende-referenties/); de oorspronkelijke namen en volledige hashes staan in `hardcore-gaming-bronregister.json`. Verder blijven de oorspronkelijke conceptfoto en `referenties-4c/foto-1.jpg` beschikbaar. In alle nieuwe beelden: dezelfde camera als de boom, licht linksboven, slagschaduw rechtsonder, fris verzadigd groen, warme houttinten en herkenbare materialen. Schaduw wordt met transparantie in het individuele beeld opgenomen. Geen witte kaartachtergrond, labels, prijs, buurvoorwerpen of volledige tuin meeleveren. Geen eenvoudige geometrische SVG als eindillustratie en geen oud SVG alleen vergroten/filteren.

| Object | Opgeslagen kaart | Benodigde echte vorm- en materiaalverbetering | Technisch aandachtspunt / vier aanzichten |
| --- | --- | --- | --- |
| Boom | `referentie-f2f3477d3df5.jpg`; bestaande `boom-4c-bron.png` | Bestaande bladeren, doorkijkjes, vertakkingen, bast en wortelschaduw behouden. Geen hergeneratie. | Vier bestaande WebP's, schaal en ankers ongewijzigd overnemen in gedeeld profiel; 4C-vergelijking blijft werken. |
| Struik | `referentie-04495c69e4bb.jpg` | Huidige zeven ellipsen vervangen door onregelmatig compact loof met kleine bladeren, jonge lichte scheuten, donkere holtes, takjes en wortelcontact. Zelfde botanische rijkdom als boom op kleinere schaal. | Vier samenhangende silhouetten; geen gekopieerde bol of gedraaide 2D-afbeelding. Bladpunten en halftransparante schaduw op gras controleren. |
| Bloemenperk | `referentie-9ee2cf1e4333.jpg` | Houten bak met planken/verbindingen/nerf, donkere aarde, gevarieerd blad en losse roze/lichte bloemkoppen met bloemblaadjes en hartjes. | Referentiebak terugbrengen naar bestaande lage hoogte 20 en 2×1-verhouding. Alle zijden en hoeken uitwerken; geen hoge struik of extra grondvlak. |
| Tuinbank | `referentie-cc69f56d05af.jpg` | Warm hout, afgeronde latten, naden, nerf, armleuningen en bevestigingen. Materiaalaccenten op onderstel; licht op randen, diepe spleetschaduw en vier contactpunten. | Voor-, achter- en zijconstructie moeten bij draaien dezelfde bank blijven; rug en poten niet laten verdwijnen. Maat 2×1, hoogte 55 bewaren. |
| Parasol | `referentie-70b2d0f4b3f4.jpg` | Crème doek met panelen, naden, plooien, subtiele stofstructuur; donkere onderzijde, baleinen, kapje, houten/metalen stok en verzwaarde voet. | Vier echte perspectiefbeelden, vaste wereldlichtrichting; schaduw niet met de afbeelding meedraaien. Doek/voet blijven binnen 2×2-interpretatie. Geen tafel of ligstoel in dezelfde sprite. |
| Ligstoel | `referentie-27c441887fa8.jpg` | Warm houten frame met dwarsverbindingen, scharnieren en wielen waar zichtbaar; dik licht kussen met biezen, naden, zachte indrukking en donkere onderzijde. | Lange as volgt 1×2 en wordt 2×1; rugkant en voeteneinde blijven consistent. Geen zelfstandig verstelmechanisme toevoegen. |
| Vijver | `referentie-c353a8307f6a.jpg` | Onregelmatige natuursteenrand met verschillende steenkleuren, vochtige randen, diepte in blauwgroen water, reflecties, rimpels, enkele lage waterplanten/lelies. | Referentie toont hoge coniferen: niet vastbakken, want hoogte is slechts 12 en planten zijn losse objecten. Vier coherent geroteerde randen/lelies, licht blijft linksboven. Ondoorzichtig water, transparant erbuiten. Geen gat in onderliggend gras of nieuwe waterfysica. |
| Hek | `referentie-e0bac08ab141.jpg` | Warme houten palen met nerf/paalkop, donker metaal met stijlen/spijlen, verbindingen, randglans en schaduw door de openingen; eventueel bescheiden klimblad als onderdeel. | Eén kort segment op 1×1, geen automatische aansluiting/poort of grensregel. Openingen echt transparant; vier zijden, paalafstand en rotatiecontacten controleren. |

Het tuinoverzicht `referentie-37693d9edf0b.jpg` ondersteunt samenhang, materiaalverdeling en zichtlijnen. Zwembad, paden, coniferen en overige decoratie daarin zijn geen uitbreiding van de scope.

## 4. Bron, uitvoer en kosten per object

Voorstel: per nieuw artikel een bewerkbare schilderbron met lagen waar beschikbaar, plus vastgelegde originele **RGBA-PNG** en exacte prompt/bewerknotities. Vier losse perspectiefcellen exporteren als **transparant lossless WebP** met alpha. Bron buiten `site/`, alleen afgeleide spelbeelden en compact manifest in `site/`. Complex eigen vectorwerk kan later een bron zijn, maar niet als snelle geometrische vervanging in deze ronde. Geen AVIF-/PNG-dubbelpakket standaard downloaden; PNG dient als lokale pixelvergelijking. Geen sprite-sheet van alle artikelen die alles tegelijk laat decoderen.

Onderstaande nieuwe waarden zijn **ramingen/budgetten, niet gemeten uitkomsten**. kB/MB zijn decimaal; geheugen in MiB is `breedte × hoogte × 4 / 1048576`, exclusief browser-/GPU-kopieën. Afmetingen zijn maximale doelcellen inclusief schaduwmarge; bijsnijden mag ze verkleinen. Detailkwaliteit krijgt eerst een proef op werkelijk gebruiksformaat.

| Object | Uitvoercel per aanzicht | WebP per aanzicht → vier totaal | RGBA-geheugen één → vier | Bron-PNG voor vier aanzichten, raming |
| --- | --- | --- | --- | --- |
| Boom, gemeten 4C | 631×623 | 389–409 kB → **1.601.990 bytes** | 1,50 → 6,00 MiB | Bestaand 1262×1246, 2.190.149 bytes |
| Struik | tot 384×320 | 70–160 kB → 0,28–0,64 MB | 0,47 → 1,88 MiB | 1–3 MB |
| Bloemenperk | tot 512×320 | 90–180 kB → 0,36–0,72 MB | 0,63 → 2,50 MiB | 1–4 MB |
| Tuinbank | tot 512×384 | 90–200 kB → 0,36–0,80 MB | 0,75 → 3,00 MiB | 1–4 MB |
| Parasol | tot 640×640 | 130–280 kB → 0,52–1,12 MB | 1,56 → 6,25 MiB | 2–6 MB |
| Ligstoel | tot 512×448 | 100–220 kB → 0,40–0,88 MB | 0,88 → 3,50 MiB | 1–4 MB |
| Vijver | tot 768×448 | 180–350 kB → 0,72–1,40 MB | 1,31 → 5,25 MiB | 2–6 MB |
| Hek | tot 384×384 | 60–140 kB → 0,24–0,56 MB | 0,56 → 2,25 MiB | 1–3 MB |

Raming acht artikelen: circa **4,5–7,7 MB** voor alle 32 aanzichten; één gelijktijdig gebruikt aanzicht van elk circa **1,1–1,94 MB**, exclusief bestaande app/UI/materialen. Bij alle rotaties maximaal circa **31 MiB** ruwe RGBA; GPU en browser kunnen meerdere kopieën hebben. Nieuwe bron-PNG's circa 9–30 MB samen, werkbestanden met lagen mogelijk aanzienlijk groter. Geen bronnen in het sitepakket stoppen. Na productie werkelijke bytes, beeldmaten, hashes en decodekosten publiceren; overschrijding vraagt gerichte optimalisatie/herbeoordeling, geen stil kwaliteitsverlies.

Gedeelde URL's laten meerdere instanties hetzelfde gedecodeerde beeld hergebruiken; niet elke bank heeft een uniek bestand nodig. Toch groeit DOM-/schilderwerk met aantallen. Water/loof heeft veel detail en schaduw grote overtekening; parasol heeft de grootste lege marge en kans op visueel afdekken. Geen zware SVG-filters, bewegend water of animaties toevoegen. Aanvankelijk alleen gebruikte rotaties laden; winkel niet alle vier richtingen vooruit laten laden. Cache hergebruik meten, niet aannemen.

Normale werkzoom 100–200% bij DPR 2 is de primaire kwaliteitstoets. De bestaande zoom tot 400% blijft bruikbaar, maar raster mag daar zachter zijn; anker, bediening en schaal blijven correct. Eerst per object schermpixels tegenover bronpixels meten. Als hoge-DPR-zoom meer resolutie vraagt, expliciete afweging met geheugenbudget; geen onbegrensde 4K-export.

## 5. Voorbeeldtuin en concrete volgorde na akkoord

Eén samenhangende tuin op de bestaande `garden-1` van 24×24, geen extra kavel. Het huis blijft vrij inclusief de bestaande ééntegelbuffer. Achterin boom en struik; een laag bloemenperk langs de zitplek; bank kijkt richting vijver; parasol en ligstoel vormen een tweede zitplek; een kort hek markeert de rand. Voldoende vrije cellen houden om alle acht te verplaatsen en draaien. Geen afbeelding van een complete tuin als achtergrond.

Voorstel startindeling, coördinaten relatief aan bestaande wereld, rotatie 0:

| Artikel | x,y | Gebruik |
| --- | --- | --- |
| Boom | -3,-3 | Hogere groene achtergrond |
| Struik | 0,-3 | Lage overgang naar open tuin |
| Bloemenperk | 3,-3 | Kleuraccent zonder boom/struik te overschilderen |
| Tuinbank | 9,2 | Zitplek buiten huisbuffer |
| Parasol | 13,2 | Eigen 2×2-plek |
| Ligstoel | 16,2 | Zelfstandig naast parasol, vrije strook ertussen |
| Vijver | 10,7 | Los zichtbaar wateraccent |
| Hek | 7,13 | Kort randsegment, zelfstandig selecteerbaar |

Dit is een technisch nagekeken startopstelling, geen al gebouwde tuin. Kosten één van elk: **995 munten**. In een aparte beoordelingscontext testmunten uitsluitend met bestaande gesimuleerde belonings-/koopfuncties verkrijgen, vervolgens `placeOutdoor` en `validateGame`; nooit het echte leerlingbudget aanvullen of de normale starttuin overschrijven. Een aparte speelbare proef gebruikt eigen opslag/context en dezelfde koop-, plaats-, draai- en opbergacties. Een statische vergelijking mag aanvullend, maar bewijst geen speelbaarheid. Na akkoord hoort expliciete keuze voor invoering in het gewone spel bij de beoordeling; openen van een proef migreert geen leerlingopslag.

Uitvoeringsvolgorde:

1. **Contract en nulmeting:** huidige acht catalogusrecords, saves, renderbeelden en prestaties vastleggen. Boom als ongewijzigde referentie aansluiten op het generieke beeldprofiel. Test het profiel met de bestaande boom vóór nieuwe illustraties.
2. **Struik en bloemenperk:** bewijzen dat klein loof/bloemdetail op tablet herkenbaar blijft en dezelfde licht-/kleurfamilie vormt als de boom. Vier aanzichten uitwerken en beoordelen.
3. **Tuinbank en hek:** één hout-/metaalpalet vastleggen; openingen, poten, achteraanzicht en de korte hekmaat registreren.
4. **Parasol en ligstoel:** stof en hout afstemmen; schaduwrichting, hoge kap, lange as en zicht op selectieranden controleren.
5. **Vijver:** steen/water afwerken, lage hoogte respecteren en samenhang met beplanting beoordelen. Geen hoge vaste buurplanten.
6. **Integratie:** alle acht in één speelbare tuin, winkel/inventaris/plaatsingsvoorbeeld met hetzelfde beeldprofiel; volledige functionele en visuele matrix uitvoeren. Screenshots en meetgegevens leveren met afzonderlijke implementatie-PR; geen automatische merge/publicatie.

Na elke groep kan beeldwerk worden bijgesteld vóór de volgende groep; technische tests verlenen geen esthetisch akkoord. Een snelle noodillustratie mag geen definitieve levering worden.

## 6. Schaalbare beeldarchitectuur

Eén metadataregister op `catalogId`, met presentatieprofiel en `views[rotation] = {href,size,anchor}`; bronmanifest houdt bronmaten, grondcontact, schaal, bytes, hash en herkomst bij. Catalogusprijs/voetafdruk/hoogte/rotaties blijven de waarheid voor spelregels. Geen nieuwe ID's, schemawijziging of beeldpaden in saves. Variantselectie is presentatieconfiguratie.

Eén gedeelde pure resolver, bijvoorbeeld `resolveVisual(item, rotation, profile)`, verzorgt wereldbeeld, winkelthumbnail, inventaris en plaatsingsvoorbeeld. Oude catalogusrecords met één gezamenlijke `size/anchor` blijven geldig als standaard. Ontbrekend profiel gebruikt bestaand beeld; een gebroken URL wordt door exportvalidatie en browsertest gevangen. Bestaande projectfasen blijven via `phaseView` werken. Geen objectnamen/padregexen of DOM-nabewerking per nieuw artikel toevoegen. 4B-/4C-beoordelingslinks behouden hun huidige betekenis; de nieuwe proef mag niet onbedoeld de 4C-vergelijking veranderen.

Eén generieke exportstap leest het register, valideert vier aanzichten/ankers/alpha en maakt beelden en runtimegegevens. De bestaande boombron en WebP-bytes niet opnieuw comprimeren: haar metadata kan als bestaand profiel worden ingelezen. Een nieuw artikel vergt daarna alleen bronwerk plus registratie, geen aparte rendererfunctie. Paden relatief en lokaal; geen framework, CDN, serverbouw of nieuwe runtimebibliotheek. Oude generatoren mogen de nieuwe uitvoermap niet overschrijven.

## 7. Betrokken bestanden

**Deze PR wijzigt uitsluitend dit nieuwe overdrachtsdocument.** Historische 4C-rapporten blijven als bewijs ongewijzigd. Hieronder staat voorgestelde scope voor een latere implementatie, niet wat nu gebouwd is.

| Bestand(groep) | Voorgestelde latere wijziging |
| --- | --- |
| `site/wiskunde/rekenhuis/estate-config.mjs`, `config.mjs` | Presentatieprofiel bij catalogus koppelen; acht economische/logische records behouden |
| Nieuwe `site/wiskunde/rekenhuis/visual-assets.mjs`, `visual-resolver.mjs` | Register en gedeelde resolver met compatibele standaard |
| `renderer.mjs`, `estate-renderer.mjs`, `house-renderer.mjs` | Alle relevante afbeeldingspaden langs resolver; huiscode alleen indien die dezelfde thumbnails gebruikt |
| `app.mjs`, `index.html` en eventueel `style.css` | Afgebakende ingang naar speelbare voorbeeldtuin, dezelfde bedieningscomponenten |
| `tree-assets.mjs`, `tree-quality.mjs`, `visual-quality.mjs` | Compatibiliteit van bestaande proeflinks; geen nieuwe objectregexen stapelen |
| Nieuwe `site/wiskunde/rekenhuis/assets/garden-quality/` | 28 nieuwe WebP-aanzichten en compact manifest; vier boombeelden blijven op bestaande paden |
| `bronnen/rekenhuis/visueel/` | Nieuwe bronbeelden/prompts, bronregister, generieke export, scènefixture en capture/benchmark; bestaande referenties intact |
| `bronnen/rekenhuis/tests/` | Metadata-/savecontract, plaatsingsmatrix en browserdekking; aansluiten op bestaande model/browser-ingangen |
| `overdracht/REKENHUIS-4D-VOORBEELDTUIN.md`, later `rekenhuis-4d-beelden/` | Status, resultaten, echte screenshots en prestatiemetingen |

`storage.mjs`, `estate.mjs`, `world.mjs`, `shop.mjs`, `rewards.mjs`, `boosters.mjs`, Rekenlab en algemene sitebestanden zijn controlepunten, geen voorgenomen spelregelwijzigingen. Geen hernoemen/verplaatsen van bestaande bestanden of wijziging van de gamingcollecties.

## 8. Acceptatie en testplan voor de implementatie

| Gebied | Aantoonbaar acceptatiecriterium |
| --- | --- |
| Visueel | Alle acht tegelijk bekeken op dezelfde schaal; zeven nieuwe beelden hebben echte vormdetails, meerdere materiaalnuances, eigen schaduw en slagschaduw van hetzelfde licht. Geen kaartachtergrond, prijs, tekst of meegeknipte buurvoorwerpen. Op 768 px bij 100/200% zoom herkenbaar als de bedoelde objecten en vergelijkbaar rijk als de 4C-boom; opdrachtgever beoordeelt dit expliciet. |
| Boom | Hashes van vier 4C-WebP's gelijk; dezelfde schaal en grondcontacten in oude 4C-proef. |
| Aanzichten | 8×4 combinaties aanwezig en lokaal laadbaar; geen CSS-rotatie/spiegeling als vervanging van een perspectiefaanzicht. Silhouet, latten/panelen en constructie blijven samenhangend; schaduwlicht draait niet mee. |
| Ankers | Gemeten grondcontact per broncel; geprojecteerd contact wijkt maximaal 1 wereldpixel af van registratiedoel. Geen zichtbare sprong of zweven bij vier rotaties; geen afgeknipte kap/steenrand/schaduw in kaarten of preview. |
| Plaatsing | Elk object koopbaar, selecteerbaar, draaibaar, verplaatsbaar en opbergbaar. Alle vier rotaties legaal op vrije grond; botsingen, huisbuffer en kavelrand worden even streng geweigerd als voorheen. Vier aangrenzende heksegmenten blijven afzonderlijke 1×1-instanties. Parasol/ligstoel mogen geen gedeelde footprint krijgen. |
| Voortgang | `rekenhuis_v1`, schema 4, acht ID's/prijzen/voeten/hoogtes en bestaande rotaties blijven gelijk. Export/import en fixtures fase 1–4; munten, voorraad, plaatsingen, boosters, beloningen en sessieontdubbeling blijven identiek bij presentatie aan/uit. Geen profielvelden in save. Herladen en geblokkeerde `localStorage` blijven werken. |
| Proefisolatie | Speelbare beoordeling overschrijft geen bestaande leerlingvoortgang; openen/sluiten en oude proeflinks getest. Andere objecten, kavels, kamers en projecten behouden hun bestaande presentatie buiten gekozen scope. |
| Bronkwaliteit | Alle 28 nieuwe exports hebben alpha, juiste hash/maat en geldige ankers. Alpha en RGB van zichtbare pixels na lossless WebP-decode gelijk aan PNG-export, zoals bij 4C. Achtergronden wit én gras gebruiken om halo's te vinden. |
| Toegankelijkheid | Touch, muis en toetsenbord leveren dezelfde acties; focus zichtbaar, bediening minstens 44 px, geen afhankelijkheid van hover; selectie en ongeldig plaatsen blijven ook zonder kleur herkenbaar. Geen nieuwe animaties. |
| Webkwaliteit | Geen consolefout, 404 of externe aanvraag; relatieve paden ook bij hosting in submap. Op 390 px geen horizontale paginaoverloop. `controleer.py`, relevante model-/browserreeksen en algemene browsercontrole uitvoeren. |

Apparaten: telefoon **390×844 DPR 2/3**, tablet **768×1024 DPR 2** plus landschap, desktop **1280×800** en **1920×1080 DPR 1/2**. Chrome/Chromium voor geautomatiseerde matrix; aanvullend Safari op fysieke iPhone/iPad en Firefox/Chrome op desktop voor alpha, SVG-image/WebP, touch/pinch en opslag. Viewportemulatie afzonderlijk rapporteren en niet ‘fysiek tablet getest’ noemen. Als fysieke apparaten ontbreken, die controles open laten en expliciet vermelden vóór releasebeoordeling.

Per formaat screenshots van totaal, details op 200%, winkel, inventaris, geldig/ongeldig plaatsingsvoorbeeld en alle vier richtingen. Acties: kopen met voldoende/onvoldoende saldo, selecteren door voorgrond heen volgens bestaande hitregels, draaien, naast vijver/hek verplaatsen, opbergen/terugplaatsen, pan/pinch/zoom (inclusief 400%), herladen, echte export/import en gesloten opslag. Ook proef uit en andere kavel/collectie controleren.

Prestaties: identieke engine/scène op dezelfde browser en hardware vergelijken met oude beelden; 8, 16 en 32 gemengde instanties en bestaande 32-boomscenario. Ten minste drie runs met opwarming, daarna 120 meetframes bij pan/zoom. Rapporteer mediaan/p95 JS-/DOM-tekenwerk en rAF-interval afzonderlijk, cold/warm cache, bytes, decode- en laadtijd, browser/hardware/DPR. Reken 4C-cijfers van een Windows-laptop niet om naar een belofte voor iPad.

Voorstel vrijgavegrenzen: nieuwe 32-aanzichten samen maximaal **8 MB**, één-van-elk zichtbare richting maximaal **2 MB** aan nieuwe/4C-objectbeelden, RGBA-som maximaal **32 MiB** exclusief overhead. Op referentieapparaat warm p95 frame-interval maximaal **33,4 ms** bij 32 gemengde instanties; JS-/DOM-p95 niet meer dan 20% slechter dan dezelfde scène met oude beelden. Bij koude cache op ingestelde 10 Mbit/s en 100 ms latency is de volledige achtobjectscène uiterlijk binnen 4 s zichtbaar en bedienbaar; apart meten, geen oud cache-resultaat hergebruiken. Als basis of apparaat dit niet haalt: oorzaak en feitelijke grens voorleggen vóór vrijgave, geen spelregels aanpassen om de benchmark te halen.

## 9. Risico's en beheersing

- **Netwerk/geheugen:** gedetailleerde water-/bladbeelden kunnen ramingen overschrijden; laad per benodigde richting, deel URL's en snijd lege marges bij. Meet decoded geheugen en GPU-overhead; bronbestanden niet publiceren. Voor toekomstige honderden artikelen budget per artikelgroep en laden per zichtbare scène, geen integrale cataloguspreload.
- **Opslag:** bronnen en screenshots vergroten Git, uitvoer vergroot downloadzip. Dit kost geen extra `localStorage` zolang alleen ID/plaatsing wordt opgeslagen. Geen base64-plaatjes of brondata in saves. Grote laagbestanden apart begroten voordat ze worden toegevoegd.
- **Schaal/consistentie:** gegenereerde aanzichten kunnen verschillende latten, bloemen of baleinen tonen. Gezamenlijk modelblad, vaste materiaalkleuren, registratiemetingen en handmatige correctie vóór export; geen automatische esthetische goedkeuring.
- **Diepte/selectie:** kap/loof kan andere objecten visueel afdekken, terwijl selectie nog logische polygonen gebruikt. Tuin zo schikken dat knoppen/selectie bereikbaar blijven, expliciet nabijheidsproeven doen; geen hitpolygonen of sorteerregels stil aanpassen.
- **Compatibiliteit:** losse boomadapter en 4B-adapter kunnen dubbel schalen of profielkeuze overschrijven. Eén resolutiestap, idempotentie-/scopeproeven en bestaande proef-URL's bewaren; rollback door profielkeuze, niet door saveconversie.
- **Referentieverschillen:** kaartprijzen, vijverconiferen en langere heklook conflicteren met echte spelwaarden. Cataloguswaarden en bovenstaande objectafbakening volgen. Referenties behouden zonder nieuwe licentieclaims.

## 10. Controle van deze documentatieoplevering

`python3 tools/controleer.py`: **Alles in orde**, 77 HTML-bestanden en 36 onderdelen in acht vakken op de lokale checkout. `node --test bronnen/rekenhuis/tests/model.test.mjs`: exitcode 0; de lokale runner rapporteert één geslaagd bestandsresultaat, geen nieuwe claim van 49 afzonderlijke testresultaten. Deze lokale controles zijn geen volledige uitvoering op de actuele remote-main-snapshot; de PR-controles moeten de actuele branch valideren.

De zeven kernbestanden `config.mjs`, `estate-config.mjs`, `estate-renderer.mjs`, `renderer.mjs`, `tree-assets.mjs`, `tree-quality.mjs` en `storage.mjs` hebben lokaal dezelfde Git-blobhash als op de onderzochte actuele main. Een tijdelijke controle met bestaande `newGame`, `reward`, `buy`, `placeOutdoor` en `validateGame` bevestigt dat de acht voorgestelde posities geldig zijn en samen 995 munten kosten. Geen fixture of spelcode daarvoor toegevoegd. `git diff --check` uitgevoerd; alleen dit document staat in de wijziging.

`python3 tools/browsertest.py` geprobeerd: niet uitgevoerd tot browsercontrole, omdat deze sandbox het openen van de lokale HTTP-server weigert (`PermissionError: Operation not permitted`). Geen wijziging in de repositorytool aangebracht. Geen fysieke apparaten, nieuwe beelden of nieuwe speelbare voorbeeldtuin getest: die bestaan pas na uitvoeringsakkoord. De 4C-prestatiegegevens blijven historische metingen uit het gekoppelde rapport, niet nieuwe 4D-resultaten.

**Beslispunt:** expliciet akkoord voor uitsluitend de zeven nieuwe illustraties, behoud/aansluiting van de 4C-boom, gedeeld beeldprofiel en afgebakende speelbare voorbeeldtuin volgens dit voorstel. Daarna implementeren op een afzonderlijke branch en opnieuw ter beoordeling aanbieden. Goedkeuring van deze documentatie-PR alleen geldt niet automatisch als uitvoerings- of publicatieakkoord.
