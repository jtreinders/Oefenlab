# Illustratieonderzoek en isometrische presentatie

Onderzoeksbasis: main `b13870e`. Dit is een ontwerpbeoordeling van broncode,
nieuwe browserscreenshots en de goedgekeurde beeldreferentie. Geen nieuwe
illustraties gegenereerd en geen assets vervangen. Technische tests bewijzen
geen artistieke kwaliteit.

## Wat de huidige SVG's goed doen

De twintig kamerobjecten worden door
[`generate-assets.mjs`](../../bronnen/rekenhuis/assets/generate-assets.mjs)
opgebouwd uit eigen vectorprimitieven in vier aanzichten. Het broncontract
staat in [de asset-LEESMIJ](../../bronnen/rekenhuis/assets/LEESMIJ.md): 320 × 320,
viewBox `-160 -180 320 320`, anker `(160,180)`. Buitenbeelden hebben een andere
bronmaat en anker; niet alle beelden zijn dus universele 320-pixelsprites.

- Vorm, vloeranker en kwartslagaanzicht zijn expliciet. Een gedraaid object is
  geen in CSS gedraaide platte kaart; oneven rotaties verwisselen footprintmaten.
- Houtnerf, planken, bekleding, boeken, vensters, apparatuur, schaduwvlakken en
  kleurverlopen bestaan al. Het is onjuist deze assets louter lege blokken te noemen.
- `renderer.mjs` gebruikt afbeeldingmetadata via `resolveVisual`, los van
  `world.mjs`-fits/footprint. SVG en lokaal raster kunnen naast elkaar bestaan.
- `orderedInstances` gebruikt gedeeltelijke diepteordening op logische
  rechthoeken; vloer- en wandlagen worden afzonderlijk behandeld. Buiten gebruikt
  de renderer eigen drawable-ordering, inclusief het huis als geheel.
- De huidige camera, roving tegelcursor, plaatsingspreview, selectierand en
  invoeralternatieven vormen een bruikbare technische basis.

## Waarom de kwaliteit toch achterblijft

| Onderdeel / bron | Huidige observatie | Concrete vervolgstap |
| --- | --- | --- |
| `room-shell.mjs` | Twee achterwanden met hoogte 145, vloer, raam/deur/plint, eenvoudige wandgradient. Veel dunne vlakken; weinig zichtbare muurdoorsnede of raamdiepte | Wandkap, binnen-/buitenvlak, raamneg/vensterbank en contactschaduw apart tekenen binnen dezelfde geometrie |
| Cozy-meubels | Bed, kast en bureau herkenbaar; fijne lijnen geven detail, volumes en stof blijven strak/geometrisch | Betere silhouetten, kussenvolume, kopshout, doordachte lichte rand en donker vloercontact |
| Gaming-meubels | Sterke functionele silhouetten; donkere massa's lopen bij verkleining samen | Licht staal/mat zwart/glanzend scherm scheiden; geen ongevraagde Neon & Cyber-stijl |
| `estate-renderer.mjs` | Standaardgras is `#b7c999` met 79 × 53-patroon; tuin blijft groot egaal vlak | Lokale frisse basiskleur plus rustige grondvariatie, kavelranden en echt gevelcontact; geen druk herhaalpatroon |
| `house-renderer.mjs` | Elke kamer als complete groep na elkaar, daarna labels/hitvlakken | Labels alleen op verzoek; onderzoek globale dieptevolgorde over kamergrenzen; oppervlakken splitsen als overlap anders niet klopt |
| Buiten-huisrelatie | `floorContent` tekent in landgoed de begane grond; geen volledig gestapeld meerverdiepingenmodel | Actieve-verdiepingdoorsnede als eerste release; puur visuele buitenschil alleen waar geometrie het toelaat |
| Water/sportfasen | Herkenbare faciliteiten met vaste stagebeelden, maar vlakke bodem/watermaterialen | Randdikte, diepteverloop, geregelde reflectie en fundering/contact; iedere bestaande fase behouden |
| 4B/4C/4D | Proeven bestaan apart. Standaard `resolveVisual` valt terug op huidige assets; `garden-4d` heeft rijkere lokale WebP-views | Geen proef stil activeren als goedgekeurde eindstijl; werk vanuit manifest en visuele beoordeling |

In de bekeken nieuwe screenshots blijft zelfs een groot ingericht huis relatief
klein door veel transparante scèneruimte en omliggende UI. Een grotere scène is
daarom de eerste winst. Grotere weergave maakt ook de resterende illustratiehiaten
zichtbaarder; alleen opschalen of verzadiging toevoegen haalt de referentie niet.

### Grenzen van de huidige diepteordening

Een sorteersleutel als alleen `x+y` is onvoldoende voor lange muren/hoge bomen.
De meubelrenderer heeft al een uitgebreidere gedeeltelijke ordening; vervang die
niet door een eenvoudiger afstandssorteertruc. `floorContent` groepeert complete
kamers, en buiten wordt het huis één drawable. Bij diepe overlap kunnen achter-
en voorstukken zo niet onafhankelijk worden verweven. Test eerst concrete
tegenvoorbeelden met aangrenzende kamers en bomen bij een gevel. Als het fout
blijkt: splits grond, achterwand, object, voorrand en schaduw in presentatielagen,
met stabiele ID's en een deterministische volgorde. De fits-/eigendomslogica
blijft onaangeroerd. Geen claim dat alle huidige scènes aantoonbaar verkeerd zijn.

## Projectie en camerabeleid

Behoud `project(x,y)` met `sx=300+(x-y)*40`, `sy=100+(x+y)*20-z`.
Dit is de bekende **2:1-spelprojectie**, geometrisch dimetrisch (circa 26,565°),
geen exacte 30°-isometrie. Een professionele uitstraling vereist geen overstap
naar 30°: dat zou bestaande aanzichten, vloerankers, unproject/input en hitvlakken
uit elkaar trekken. Onder “isometrisch” bedoelt dit ontwerp die bestaande spelstijl.

De camera blijft pannen/zoomen binnen de bestaande grenzen. Object Draai 90°
blijft een objectrotatie. Geen vrije 3D-orbit of wereldrotatie toevoegen: daar
zijn geen volledige architectuuraanzichten of inputcontracten voor. Framing kan
op de beschikbare pixelrechthoek reageren; de opgeslagen zoom/pan mag daardoor
niet bij iedere paneelklik of resize muteren. Bewaar de kaartcoördinaat onder het
scènemidden bij layoutwissel en keer exact terug bij sluiten. Test dit met dezelfde
selectie en kamer, niet alleen met een lege nieuwe save.

## Drie realistische renderopties

| Optie | Visuele mogelijkheden | Technische kosten en risico | Advies |
| --- | --- | --- | --- |
| A. Uitgewerkte SVG-wereld | Scherpe architectuur, materiaalvlakken, consistente lichtlagen; veel organische paden nodig voor schilderachtig groen | Bestaande hit-/renderroute behouden; complexe filters en veel DOM kosten meten | Gebruik voor kamers, vloeren, constructies en sterke grafische volumes |
| B. Hybride 2,5D: SVG-wereld met lokale transparante sprites | Schilderachtige planten/meubels, rijkere textuur; bestaande 4C/4D bewijst technische aansluiting | Vier coherente views, resolutie/DPR, alpha, decode/geheugen, licht en ankerkwaliteit bewaken | **Voorkeur in combinatie met A**, per objectfamilie na proef |
| C. Orthografisch WebGL/3D | Echt licht, perspectiefvrije dieptebuffer en modelrotatie; zeer rijke volumes mogelijk | Nieuwe modellen/materialen, hitprojectie, camera, fallback, toegankelijk DOM en mobiel GPU-budget; grote migratie | Alleen apart toekomstonderzoek; buiten eerste 5D-implementatie |

Een enkel achtergrondschilderij is ongeschikt als vervanging van de wereld:
plaatsingen, eigendom, kamers en bouwfasen moeten onafhankelijk zichtbaar en
bedienbaar blijven. Een nieuw canvas bovenop alles lost kunstkwaliteit evenmin
vanzelf op. Export uit een 3D-bron naar vier sprites kan later een assetworkflow
zijn zonder een nieuwe runtime; modelherkomst en coherentie vragen dan beoordeling.

## Materiaal-, licht- en dieptecontract voor de proef

1. Licht boven/links; bovenkant licht, zijvlakken onderscheidbaar; schaduw naar
   rechtsonder. Contactschaduw stevig onder poten, muren en zware objecten;
   zachte slagschaduw verder weg. Geen enkele zweefellips als complete oplossing.
2. Hout: plankrichting volgt het vlak, nerven rustig op overzichtschaal,
   kopshout donkerder. Steen: grotere voegen, dikte en contact; stof: afgerond
   volume/naden; metaal: smalle lichte kant; glas: beperkte reflectie zonder
   zichtbaarheid door een muur te suggereren. Water: rand, ondiep/diep en reflectie.
3. Gebruik de reeds vastgelegde materiaalstalen in de visuele standaard;
   geen nieuwe globale CSS-kleuren. Rijk groen en warm eiken in de wereld,
   lichte Oefenlab-panelen met contrastrijke tekst. Selectie wit/donker halo,
   ✓/× en tekst naast groen/rood. Geen donkere website uit het concept kopiëren.
4. Rustige ondergrond en uitgesproken silhouet vóór microdetail. Aanvaard dat
   nerf bij uitgezoomd perceel verdwijnt; hoofdvorm blijft op 96–140 px winkelbeeld
   herkenbaar. Voor groen geldt de goedgekeurde 4C-eis van meerdere doelbewuste
   tinten/organische bladgroepen, geen enkel verloop als schijnrijkdom.
5. Doorsnede toont actieve verdieping zonder dak; andere verdiepingen via kiezer.
   Een later goedgekeurde gevelrand ondersteunt ruimtelijkheid, maar creëert
   geen nieuwe kamer, trap, dakterras, auto of bouwrecht uit de conceptfoto.
6. Geen constante zon-/dagcyclus, zwaaiende planten of nieuwe animaties nodig.
   Bestaande lampbediening en pauze/reduced-motion behouden.

### Assetlevering zonder mechanische verandering

Per aanzicht: stabiel catalogus-ID, rotatie, lokaal pad, bronmaat, logische
weergavemaat, vloeranker, zichtbare alpha-bounds, hoogte en schaduwmarge.
Footprint, laag, prijs, rotaties, kamers en fase-ID's blijven in de bestaande
catalogus/modellen. Illustratiehoogte mag niet stiekem de selectie-hitbox wijzigen.
Geef een rasterbron genoeg echte getekende pixels voor maximale toegestane
zoom en DPR; extra resolutie alleen is geen extra detail. Vier views moeten
hetzelfde object tonen; geen spiegeltruc met verkeerd licht.

Verschillende formaten mogen via `resolveVisual` naast elkaar, zonder groeiende
keten van DOM-nabewerkingen per item. Nieuwe productieprofielen pas na akkoord;
proefmetadata niet ongemerkt globale standaard maken. Perfasebeelden krijgen
hetzelfde contract. Bewaar bron, herkomst/licentie en bewerkbare master buiten
`site/`; alleen lokaal benodigde spelbestanden onder app-assets. SVG's zonder
scripts/externe refs; raster met schone transparante randen, geen witte halo.

## Visuele acceptatie vóór uitrol

Lever één proefkamer met gevelrand en tuinaansluiting met exact dezelfde save,
footprints en camera als de nulmeting. Toon standaard en voorstel naast elkaar
op 1280/768/390 en DPR1/2. Toon een los representatief meubel in alle vier views,
in de kamer en als winkelminiatuur. Neem bestaande gaming- en tuinobjecten mee
als stijlcontrole. Dit voorstel levert alleen schermcompositie; deze nieuwe
artistieke proef hoort bij een volgende expliciet vrijgegeven uitvoering.

Beoordeel: silhouet, materiaalonderscheid, vloeraansluiting, belichting,
leesbaarheid achter muren, kleurkracht en samenhang met de goedgekeurde referentie.
Noteer concrete afgekeurde plekken. Geen acceptatie op bestandsgrootte,
aantal kleuren/paden of automatisch groen testresultaat alleen.

Meet daarna bytes/alpha-bounds/decodegeheugen, cold-load en warme pan/zoom op
1/16/32 bomen en een gevulde geldige wereld. Browser, versie, hardware, viewport,
DPR, opwarming, herhalingen, mediaan en p95 erbij. Voor raster is ongecomprimeerd
geheugen ongeveer `breedte × hoogte × 4` per gedecodeerd beeld; netwerkbytes zijn
geen geheugenbudget. Bij hertekenen via `innerHTML` ook DOM-/GC-kosten meten.
Eventuele optimalisatie naar stabiele DOM-lagen is een afzonderlijke, meetbaar
onderbouwde stap. Eerst aantonen dat dat nodig is; geen preventieve engineherbouw.
