# Reken & Bouw 6A-5D — huisomgeving

26–27 oktober 2026 · **Voorstel klaar, visueel akkoord en uitvoering nog nodig**.
Branch `ontwerp/reken-bouw-6a-5d-huisomgeving`, onderzoeksbasis nieuwste opgehaalde
main `b13870e8aaf70ce49d56935455955116973d41ac`. Alleen nieuwe bestanden in deze
map. Geen applicatiebestanden gewijzigd, geen merge of publicatie.

## 1. Advies en leesroute

Maak het huis de hoofdinhoud van het scherm. Behoud de bestaande 2:1-SVG-wereld,
maar geef haar een grotere kijkruimte, drie duidelijke werkstanden en een
gezamenlijke materiaal- en lichtregie. Werk eerst één representatieve kamer met
gevel en tuinaansluiting uit ter visuele beoordeling. Rol daarna pas uit.

- [Schermschetsen](schermschetsen.md): vijf concrete schermen, inclusief mobiel.
- [Illustratieonderzoek](illustraties.md): bronkwaliteit, renderopties en assetcontract.
- [Controleverslag](verificatie.md): uitgevoerde nulmeting en grenzen van het bewijs.
- [Nulmeting](nulmeting.json): gemeten positie van de huidige scène.

De schetsen zijn compositievoorstellen, geen definitieve illustraties en geen
werkende spelimplementatie. De goedgekeurde beeldreferentie blijft
[het oorspronkelijke concept](../../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg).
De getoonde bedragen in de schetsen zijn voorbeelden, geen nieuwe prijzen.

## 2. Gelezen bronnen en actuele afhankelijkheden

Volledige [AGENTS](../../AGENTS.md), [ontwikkelafspraken](../ONTWIKKELAFSPRAKEN.md),
Rekenhuis-overdrachten [fase 3](../rekenhuis-fase3.md), [fase 4](../rekenhuis-fase4.md),
[5G-2](../rekenhuis-fase5g-2.md), de opslag-/ontvangstbevindingen van
[6A-5B](../reken-bouw-6a-5b/ontwerp.md), de
[visuele standaard inclusief goedgekeurde 4C-aanvulling](../REKENHUIS-VISUELE-STANDAARD.md),
4C/4D-beeldproeven en de startoverdracht 6A-5A zijn geraadpleegd. Onderzocht zijn
HTML/CSS, `app`, `renderer`, `room-shell`, `house-renderer`, `estate-renderer`,
`gestures`, `house-ui`, `visual-resolver`, catalogus, generatoren en
opslag/transacties onder `site/wiskunde/rekenhuis/` en bijbehorende bronnen/tests.

**6A-5B is ontwikkeld, maar staat niet actief in deze main.**
[#235](https://github.com/jtreinders/Oefenlab/pull/235) werd gemergd en daarna
teruggedraaid door `9e93c7ad31bd464adfbfded89fc6edfbcb2c33f5`: de commit noemt rode
Rekenlab-/Rekenhuis-controles als reden. De ontwikkelde versie staat in
`bd7c1c5` met `site/rekenen/navigatie.js`, `.css`, de UI-adapter
`window.RekenBouwNavigatie.configure` en `index.html#winkel`.
[#238](https://github.com/jtreinders/Oefenlab/pull/238) is nog concept, head
`8385594ec77fc56c66dfb86a08f4d049cf402ba8`, en bij inventarisatie niet mergeable.
Die herstelbranch wordt niet overgenomen of gewijzigd in dit voorstel.

Navigatiecontract voor 5D: **Start · Rekenen · Huis · Winkel · Album**, desktop
boven, mobiel onder bij de door 5B gekozen grens van 760 px. Uitleg via
**Hoe werkt het?** in dezelfde pagina. Huis blijft `wiskunde/rekenhuis/index.html`;
Winkel wordt `index.html#winkel`, met dezelfde controller. Inventaris is een
lokaal paneel, geen zesde hoofdbestemming. De algemene Oefenlab-teruglink blijft
apart via ongewijzigd `terug.js`. Geen nieuwe sitebrede navigatie of CSS.

Open PR's bij onderzoek: #238 (direct relevant), #246 (procentintegratie), #248
(nieuwe procentmakers), #247 (niveau/status), #241 (sitebreed vervolg), #240
(enzymen), #237/#244 (Weerlab). Geen daarvan hoeft voor deze documenten te mergen.
Voor 5D-implementatie eerst actuele main en de definitieve 5B-herstelroute
controleren; deze schetsen zijn geen goedkeuring om de teruggedraaide code te
heractiveren. Test navigatie ook met een nog actieve rekenreeks en ontvangst.

## 3. Waarom de huidige omgeving weinig als bouwspel voelt

Nieuwe Chromium-nulmeting met bestaande synthetische `houseExample()` en dezelfde
save op drie breedtes. Geen persoonlijke speldata gebruikt.

| Viewport | Begin SVG vanaf paginatop | SVG-maat | Huis zichtbaar zonder scrollen |
| --- | ---: | --- | --- |
| 1280 × 900 | 1038 px | 1246 × 610 | Nee |
| 768 × 1024 | 1253 px | 734 × 540 | Nee |
| 390 × 844 | 1574 px | 364 × 370 | Nee |

De actuele header, introductie, album, kamermodus, winkelknoppen, stijlen,
locatie, verdieping, kamer, bouwinformatie en afwerking staan boven de scène.
Onder het beeld staan ook bij lege selectie uitgeschakelde gereedschappen.
Kamerlabels liggen permanent over meubels; kavellabels en projectfasen leggen
nog meer tekst over buitenruimte. De nulmeting kent geen horizontale overflow
of JavaScript-paginafouten. Dat maakt de huidige app bruikbaar, maar geeft het
huis nog geen visuele prioriteit. Historische 4B-scores zijn geen nieuwe scores.

## 4. Schermindeling en informatiehiërarchie

**Desktop 1280 × 900:** compacte merk-/statusregel van circa 52 px, 5B-balk 48 px,
lokale werkbalk 56 px, scène tot onderaan boven een eventuele actiebalk. Richtdoel:
minstens 65% van de eerste viewport is scène, huis/actieve verdieping beslaat
ongeveer 60–80% van de bruikbare scènebreedte. Links geen permanent dashboard.
Rechts opent maximaal één paneel van circa 320 px. Camera past de uitsnede aan
de resterende zichtbare ruimte aan zonder de opgeslagen camera te overschrijven.

Boven de scène: **Kamers · Tuin · Sport** als lokale keuzeknoppen, daarnaast
**Bekijken · Inrichten · Bouwen**. Dit zijn werkstanden, geen vervanging van de
Oefenen/Vrij proberen/Uitleg-tabbladen van Rekenlab. Status blijft compact:
munten plus level. Volledige XP-/bonus-/boosteruitleg via Album en huisopties;
actieve booster blijft zichtbaar als compacte status met bereikbare details.
Opslagproblemen blijven een zichtbare melding boven de scène met exportactie.

**Mobiel 390 × 844:** compacte titel/status 48 px, lokale locatiekeuze 48 px,
werkstand 48 px, onderaan 5B-navigatie circa 64 px + safe area. De scène gebruikt
de rest: circa 560 px (66% vóór extra meldingen). Gereedschap opent als paneel
vanaf onder, standaard maximaal 35% van de viewport. Bij 200/400% zoom of klein
landscape-scherm vervalt die begrenzing: gewone paginascroll, alle tekst en
knoppen bereikbaar. Gebruik `100dvh` met fallback; browserbalk/toetsenbord mogen
geen acties bedekken. Geen verplicht fullscreen of landscape.

De camera krijgt plus/min, herstellen en vier richtingsknoppen in een
uitklapbaar cluster van 44 px-doelen. Dezelfde scene blijft bruikbaar bij
slepen/pinch én bij uitsluitend tikken. Het huis vult de breedte; op mobiel
focust Inrichten op één kamer. Het hele landgoed blijft met Overzicht bereikbaar.
Geen belofte dat een maximaal huis van acht verdiepingen tegelijk leesbaar is.

## 5. Standen, selectie en contextueel gereedschap

| Stand / toestand | Zichtbaar | Gedrag |
| --- | --- | --- |
| Bekijken, geen selectie | Locatie, werkstand, camera, Huisopties | Huis/werkzone bekijken; geen raster, koopformulier of meubelacties |
| Bekijken, kamer/project gekozen | Compacte naam, Kamer openen of projectgegevens | Keuze geeft alleen informatie; verslepen verplaatst geen eigendom |
| Inrichten, geen selectie | Inventaris, Afwerking, Voorbeeldkamers | Object kiezen via beeld of lijst; meubels pas in deze stand verplaatsbaar |
| Inrichten, meubel gekozen | Naam, Verplaatsen, Draai 90°, Opbergen, Keuze wissen; Licht alleen indien ondersteund | Raster/plaatsingspreview alleen bij verplaatsen of nieuwe plaatsing; bestaande toegestane rotaties |
| Bouwen, niets gepland | Kamer, verdieping, kavel of sportproject kiezen; rechten en prijs | Beschikbare en vergrendelde opties met reden; geen nieuwe unlocks |
| Bouwen, plan actief | Geldige contour, afmetingen, verbinding, prijs, Bouwen, Annuleren | Eerst geldigheid tonen; expliciete betaalactie voor kamer/kavel; sport behoudt bestaande betaling bij bevestigde eerste plaatsing |
| Bouwen, bestaand project | Fasen, actuele fase, kosten volgende fase, Bouw volgende fase | Eén stap via bestaande transactie; project niet opbergen |
| Opslag-/transactiefout | Zichtbare fout en export/hersteladvies | Niet melden dat iets betaald/geplaatst/bewaard is zonder bevestiging |

**Moduswisseling mag geen spelregel worden.** `design.mode` betekent nu eigen
versus voorbeeldkamer; voeg daar geen waarden zoals `build` aan toe. Nieuwe
werkstand is vluchtige UI-toestand. Voorbeeldkamers blijven bewerkbaar met
geleende meubels, met permanent badge **Voorbeeld · geleend**. Ze staan onder
Voorbeeldkamers; geen automatische aankoop, kopie of eigendomsclaim.

Bij bestaande plaatsing behouden draaien en slepen hun huidige transacties.
Een aparte Verplaatsen-actie kan slechts preview activeren; geen nieuwe algemene
undo of commitmodel. De schets met Plaatsen betreft een opgeborgen object.
Annuleren wist alleen het nog onbetaalde plan/preview. Het draait geen bevestigde
verplaatsing of betaling terug. Bij verlaten van een actief bouwplan: 5B-risicoadapter.
Bij lopende transactie wachten; geen dubbele klik/commit of onbedoelde modewissel.

## 6. Kamers, tuin, sport en terugkeer

**Kamers** opent een compacte navigator: verdieping, kamers met naam en maat,
Huisoverzicht en Trapverbindingen. Selectie op de kaart en in de lijst werken
hetzelfde. Labels op de wereld alleen bij hover/focus/selectie, terwijl de
benoemde DOM-lijst altijd bereikbaar blijft. Voor touch geen hover vereisen.
Huisoverzicht blijft de actieve verdieping tonen; een transparante buitenschil
mag als decoratieve presentatielaag, geen verzonnen kamers, dak of bouwfase.

**Tuin** filtert bestaande `estate.parcels` op tuinkavels; **Sport** op projectkavels.
Beide gebruiken dezelfde wereld, bestaande coördinaten en geselecteerde werkzone.
Een lokale kavelkiezer toont iedere gekochte kavel en een optie Complete perceel.
Lege sportzone toont “Nog geen sportproject” en een Bouw-actie. Onvoldoende
rechten/saldo geeft de bestaande reden. Sport is geen nieuwe eigendomssoort.
Geen kavel wordt aangekocht door alleen naar Tuin of Sport te gaan.

Een locatieklik roept bewust de bestaande selectRoom/selectZone/changeLocation-
route aan. De huidige handlers wissen selectie/plannen en sommige camera's.
Die huidige reset niet verbergen achter de belofte “alles blijft exact gelijk”.
Voor paneel openen/sluiten, uitleg en winkelterugkeer moet juist geen
`clearNavigation()` of `openRoom()` worden aangeroepen: bewaar daar de bestaande
kamer/kavel, camera, filters en selectie-ID in geheugen. Alleen noodzakelijke
spelcontext blijft via de bestaande velden opgeslagen; geen nieuw saveschema.

**Huis → Inventaris:** zijpaneel/onderpaneel met binnen/buitenfilter op actuele
locatie. Toon Opgeborgen en Geplaatst met aantallen en kamer/kavel. Item aanklikken
kiest één bestaand instance-ID. Een object naar andere kamer verplaatsen blijft
via Opbergen → kamer kiezen → plaatsen. Geen nieuwe cross-room-sleepmechanica.

**Huis → Winkel:** dezelfde route als 5B, met context (kamer/tuin en filters).
Een onbetaald plan eerst afhandelen via 5B-vertrekbeleid. Koop behoudt `buy` en
transacties; bevestiging noemt “In je inventaris”. Daarna **Plaats in mijn huis**
keert terug naar dezelfde context, opent Inrichten/Inventaris en laat de speler
eerst een eigen instance kiezen. Koop plaatst nooit automatisch. Een project
wordt in Bouwen gekozen, geen tweede kooproute in de meubelwinkel.

Direct `#winkel` zonder context gebruikt bestaande geldige opgeslagen selectie.
Terug/vooruit wisselt route, geen herlaadlus, herhaalde koop of nieuwe save.
Huisopties bevat Bewaren & meenemen, import/export, resultaatbestand ontvangen,
animaties pauzeren, muntregels/boosters en docenttest/proeflinks. Hergebruik de
bestaande controls en eerlijke importtekst; foutmelding/export blijft ook buiten
dit paneel bereikbaar. De proefomgeving behoudt eigen badge/sleutel en query's.

## 7. Technisch componentvoorstel

Gewone HTML/CSS/JS; geen framework, server of externe runtime. Namen hieronder
zijn voorstellen voor latere implementatie, geen bestaande exports.

| Component | Verantwoordelijkheid | Aansluiting |
| --- | --- | --- |
| `HouseWorkspace` | Schermlayout; lokale werkstand, paneel en focusdoel | `index.html`, lokale `style.css`, `app.mjs`; 5B-navigatie blijft eigenaar hoofdroutes |
| `LocationNavigator` | Kamers/verdieping en gefilterde kavelkeuze | `house-ui.mjs`, `estate-ui.mjs`; bestaande IDs/rechten |
| `ContextTools` | Alleen acties bij gekozen object/plan | Bestaande select/choose/rotate/store/power/transact; capabilitycontrole vóór tonen en uitvoeren |
| `InventoryDrawer` | Eén exemplaar van bestaande inventaris, focus terug | Huidige renderLists/filtering; geen tweede voorraadmodel |
| `BuildInspector` | Kamer/kavelplan en projectfasen | Huidige houseUI/estateUI/formulieren; bestaande prijzen en validatie |
| `SceneViewport` | Beschikbare rechthoek, camera, input en scene | Renderers, gestures en camera bounds; ResizeObserver zonder save bij elke resize |
| `SceneMaterials` | Gedeelde lokale materiaal-/lichtmetadata | `room-shell`, assetgenerators, visual-resolver; geen logische voetafdrukwijziging |
| `HouseOptions` | Bestaande beheerfuncties en opslagstatus | Import/export/booster-/pause-handlers, docentlinks |

Toestandsscheiding:

```
5B route → UI {werkstand, paneel, focusId, preview, filters, terugkeercontext}
                         ↓ opdrachten, nooit een tweede save
app.transact → updateGame → bestaand model/validatie → save/fence/readback
                         ↓ bevestigde state
                   renderers + toegankelijke DOM
```

Geen UI-cache van munten/claims, geen eigen migratie, geen direct schrijven vanuit
een component. `rekenhuis_v1` schema 6, Web Lock `rekenhuis:save:v1`, expected-raw,
Web Crypto en IndexedDB-fence blijven leidend. Import behoudt bonnen, XP,
permanente bonusketen/rest en latere bezittingen volgens huidige mergebeleid.
Presenteer een fout niet als een lege nieuwstart. Camera wordt alleen via
bestaande begrensde cameravelden opgeslagen bij expliciete camerabediening.

Het UI-model mapt locaties op bestaande house/estate-selecties, werkstand blijft
lokaal. Bij herladen geldt een veilige Bekijken-stand, met de bestaande eigen/
voorbeeldcontext intact. Geen nieuwe opslagkey om tijdelijke werkstanden te
bewaren. Oude directe URLs en geïsoleerde 4B/4C/4D-proeven blijven bestaan.

## 8. Toegankelijke bediening

- Native knoppen/links/selects; minimaal 44 × 44 px; 17 px bedieningstekst,
  bestaande Atkinson/`--ol-*` en licht Oefenlab-blauw. Geen tekst op druk gras.
  Tekst 4,5:1; bediening/focus 3:1; 3 px zichtbare focus met lichte halo.
- Werkstanden als benoemde groep met `aria-pressed`; hoofdnavigatie gebruikt
  precies één `aria-current`. Vergrendeling heeft tekstreden, niet alleen slot/kleur.
- Tab: navigatie → locatie → stand → scène/objectlijst → relevante acties.
  Eén tabstop voor tegelcursor, pijlen wijzigen bestaande rij/kolom, Enter/spatie
  plaatst. Geen wijziging van de huidige logische pijlbetekenis zonder uitleg.
- Alle zichtbare objecten ook via benoemde lijst bereikbaar; coördinatenformulier
  blijft in Inrichten/Bouwen. Voor Bekijken ook namen, maten en projectfase
  uitleesbaar. Geen duizenden losse tabstops toevoegen bij een groot landgoed.
- In-page zijpaneel is niet modaal; focus naar kop/gekozen item en Sluiten geeft
  focus terug. Mobiel modaal onderpaneel, als het de rest blokkeert: focus binnen,
  achtergrond inert, Escape/Sluiten herstelt focus; geen verborgen focusbare controls.
- Escape sluit eerst paneel, dan preview/keuze. Het bestaande globale Escape-
  gedrag moet daarvoor op één eigenaar worden afgestemd; geen dubbele handlers.
- Aanraken: tik object → actie → tik vrije tegel; geen verplicht slepen/pinch,
  lange druk of dubbelklik. Camera heeft knoppen als alternatief voor twee vingers.
  Aanraking/slepen mag niet een tweede koop/plaatsklik veroorzaken.
- `role=status` meldt keuze, ongeldige plek en bevestigde betaling kort; niet ieder
  pointermove. Fouten blijven staan tot herstel. Reduced motion en bestaande
  Animaties pauzeren gelden ook voor nieuwe lichteffecten; geen decoratieve beweging.

## 9. Behoudmatrix en implementatiefasen

| Bestaande mechanica | Bindende grens |
| --- | --- |
| Plaatsen/overlap/rotatie/lagen/aan-uit | Zelfde fits/place, rij/kolom, footprint, instances en toegestane rotaties |
| Eigendom/voorbeelden | Zelfde aankopen; geleend blijft apart; geplaatste exemplaren niet dupliceren |
| Huis/verbindingen/verdiepingen | Zelfde room/floor/door/stair-ID's, maten, levelrechten, bouwbewijzen en afwerking |
| Tuin/kavels/projecten | Zelfde zones, huisvrije strook, zes typen, faseprijs en fasevoortgang; geen projectopslag |
| Camera | Zelfde saved camera's en grenzen; geen automatische reset bij paneel/winkelterugkeer |
| Opslag/import/export | Schema 6/migraties 1–5, locks, fence, readback, importgrens en mergebeleid |
| Economie/album/ontvangst | Munten/XP/boosters/claims/bonusrest/bonnen en één betaling per reeks ongewijzigd |

Na inhoudelijk akkoord steeds vanaf actuele main, met concept-PR en controles:

1. **Afhankelijkheden vastzetten.** Definitieve 5B-herstelroute, vertrekadapter,
   routes, toetsenbord en scripts/buildingangen aantoonbaar groen. Baseline-save-
   en screenshotmatrix bevriezen. Geen 5B-reparatie verstoppen in 5D.
2. **Layout en standen.** HouseWorkspace/navigator/panelen rond bestaande handlers.
   Eigen/voorbeeld scheiden; lege, volle en vergrendelde toestand. Nog bestaande
   illustraties gebruiken. Stop bij regressie in transacties/focus/vertrek.
3. **Visuele proef.** Eén Cozy-kamer, dezelfde maat/plaatsingen, met wanddikte,
   raamneggen, materiaallicht en tuinaansluiting; één gaming-object plus één
   tuinobject als stijlcontrole. Gelijke camera voor vóór/na en vier objectrotaties.
   Apart visueel akkoord vóór catalogusuitrol; geen automatisch 5/5 door tests.
4. **Illustraties en diepte.** Goedgekeurde werkwijze uitrollen per assetfamilie,
   manifest/ankers, doorsnede en occlusie verifiëren. Moeilijke aangrenzende kamers,
   hoge kast achter lage bank en boom naast gevel expliciet beoordelen.
5. **Integratie/acceptatie.** Browserdistributies via bestaande bouwscripts;
   volledige relevante regressies, fysieke touch/schermlezer en docent-/leerlingproef.
   Oudere fixtures niet herschrijven om groen te halen. Pas daarna reviewvrijgave.

## 10. Risico's en testplan

| Risico | Vereiste proef / slaagcriterium |
| --- | --- |
| UI-stand en voorbeeldmodus door elkaar | Eigen/voorbeeld/tuinproef wisselen: geen verlies of toevoeging van eigendom, geen proefkoop in gewone save |
| Contextueel verbergen haalt functies weg | Traceer ieder huidig control-ID naar nieuwe locatie; import/resultaatimport/export/boosters/testlab/pause bereikbaar met Tab en touch |
| UI en 5B hebben beide routebeheer | Huis↔Winkel, Start/Rekenen/Album, directe hash, refresh, history, submap; één actieve bestemming, geen herlaadlus; actieve reeks niet aborten |
| Draft of async betaling raakt kwijt | Tijdens preview/koop/ontvangst/faseklik vertrekken; wachten/fout/blijven volgens 5B, nul dubbele bonnen of betalingen |
| Afbeelding wijkt af van footprint | Vier rotaties, randtegels, tapijt onder meubel, wanddecoratie, boom tegen buur, project iedere fase; dezelfde fits-uitkomst en beeldcontact |
| Kamer-/buitenocclusie | Twee aansluitende kamers met deur/doorgang, trap, hoge objecten en lange gevel; achter/voor klopt, hitdoel blijft juist |
| Grote wereld wordt traag of onleesbaar | 1/16/32 bomen en gevulde geldige wereld, verdieping/grenzen uit config; meet cold load, decode, warm pan/zoom, mediaan/p95 en geheugen |
| Mobiel paneel/focus bedekt acties | 320/375/390/430/768/1280/1920, portrait/landscape, DPR1/2, 200/400% zoom, safe area; geen horizontale paginascroll; laatste actie bereikbaar |
| Opslagstatus wordt verborgen | blocked/quota/silent/readback/stale-tab/fencefout; oorspronkelijke save intact en export zichtbaar, geen succesmelding vóór bevestiging |
| Import verandert bezit of economie | Schema1–5-fixtures en schema6 roundtrip; saldo, inventaris, plaatsingen, projectfasen, claims, bonnen, bonusrest vergelijken volgens bestaand importbeleid |

Testlagen na implementatie (dit is een plan, geen claim van reeds geslaagde 5D):

1. `python3 tools/controleer.py`; beide `bouw-browser.py --check`; Rekenlab-
   bouwcheck; `node --test bronnen/rekenhuis/tests/model.test.mjs` en Rekenlab-
   modelsuite. Registry/historische fixtures/economieconfig zonder scopewijziging.
2. Bestaande Rekenhuis-browseringangen `browser.cjs`, `browser-phase3.cjs`,
   `browser-phase4.cjs`, `browser-phase5a.cjs`, `browser-phase5b.cjs`,
   `browser-phase5g.cjs`, `browser-permanent-bonus.cjs` en visuele/tuin/boomproeven.
   Rekenlab `browser.cjs`/`browser-mobile.cjs`; definitieve 5B-route-/vertrektests,
   start- en homepageproef. Brede `tools/browsertest.py` vóór vrijgave waar mogelijk.
3. Nieuwe gedragstests testen gebruikersuitkomsten: Bekijken verplaatst niets;
   kiezen/plaatsen/roteren/opbergen met eigen instance; bouw/fase één betaling;
   winkel retour zelfde camera/context; mislukt opslaan geen succes; twee tabs.
   Geen test die uitsluitend het aantal UI-componenten natelt.
4. Chromium en WebKit, axe plus handmatige focus, toetsenbord, schermlezer en
   fysiek touchapparaat. Netwerk geen externe requests/404 en console geen fouten.
5. Screenshotmatrix: lege start, gevulde drie kamers, gaming, meerdere verdiepingen,
   tuin, sport alle fasen, preview geldig/ongeldig, beide panelen, opslagfout en
   voorbeeldmodus; dezelfde save, camera en zoom voor visuele vergelijking.
6. Met docent en enkele leerlingen: huis/tuin/sport vinden, gekocht object plaatsen,
   project vervolgen en export vinden zonder uitleg van onderzoeker. Noteer
   taakresultaten/misverstanden en herkenning; browseremulatie vervangt dit niet.

Prestatiegrenzen voor de proef eerst tegen dezelfde hardware/baseline afspreken.
Werkdoel warm pan/zoom p95 ≤ 33 ms op afgesproken tablet, geen >20% regressie in
cold load of p95 zonder expliciete afweging. Dit zijn voorgestelde budgetten,
geen gemeten prestaties of bewezen fysiek-tabletresultaat.

## 11. Ontwerpkeuzes die goedkeuring vereisen

| Besluit | Aanbeveling | Effect / alternatief |
| --- | --- | --- |
| A — schermhiërarchie | Scène eerst, uitleg/album/beheer in bereikbare panelen; drie werkstanden | Veel meer huisruimte; huidige continue formulierindeling vervalt |
| B — locatiekeuze | Kamers/Tuin/Sport lokaal, 5B-hoofdbalk ongewijzigd | Sport filtert huidige kavels; geen nieuw gebied of hoofdroute |
| C — standaardgedrag | Bekijken zonder meubelmutatie, Inrichten expliciet; bestaande voorbeeldcontext behouden | Minder onbedoeld slepen; kost een expliciete standwissel |
| D — mobiel | Grote scène, onderpaneel, 5B-balk onder; bij zoom scrollfallback | Meer kijkruimte; panelen bedekken tijdelijk deel van de scène |
| E — visuele productie | 2:1 SVG-architectuur + hoogwaardige lokale assets via bestaande resolver | Eerst proefkamer; rijk SVG of transparant raster per materiaal, geen volledige WebGL-migratie |
| F — doorsnede/labels | Actieve verdieping, selectieve labels, optionele puur visuele buitenschil | Meer rust/diepte; geen gelijktijdige stapel van alle verdiepingen in eerste uitvoering |
| G — uitvoering | Fase 1–3 apart vrijgeven, daarna expliciet beeldakkoord voor uitrol | Begrensde investering en controle op daadwerkelijke kwaliteit |

Goedkeuring van het oorspronkelijke concept is al gegeven voor de **richting**.
De keuzes hierboven, een nieuwe proefkamer en catalogusbrede vervanging volgen
daar niet automatisch uit. Dit ontwerp voert de gevraagde onderzoeksopdracht uit;
het is geen implementatievrijgave. Geen wijzigingen aan economie, spelregels,
opslagschema, hosting of algemene sitevormgeving voorgesteld.
