# Beslisproef gamingstoel — resultaten

**Advies: NO-GO voor uitrol van een algemene 3D-assetfabriek naar de overige stijlen.** De technische route werkt; de stoel heeft een echte bewerkbare scène en vier consistente renders. De nieuwe stoel is veel rijker dan de huidige SVG, maar de meerwaarde tegenover de bestaande WebP is nog niet op alle visuele criteria overtuigend. Eén stoel bewijst bovendien geen voorspelbare productiekosten voor andere objectfamilies. Dit is een afgeronde beslisproef, geen productierelease of visuele goedkeuring.

[Vergelijkingspagina](../../bronnen/rekenhuis/assetpipeline-pilot/comparison.html) · [Contactblad](../../bronnen/rekenhuis/assetpipeline-pilot/renders/contact-sheet.jpg) · [Scène](../../bronnen/rekenhuis/assetpipeline-pilot/renders/gaming-chair.blend) · [Uitvoercommando's](../../bronnen/rekenhuis/assetpipeline-pilot/README.md) · [Manifest](../../bronnen/rekenhuis/assetpipeline-pilot/renders/manifest.json)

De HTML werkt via de lokale HTTP-server uit de README; GitHub toont de bron, geen uitgevoerde webpagina. Screenshots hieronder zijn rechtstreeks uit Chromium bewaard.

## Nulmeting en afbakening

Onderzoeksbasis: `17b672328d96157b93d44b0de0b1df414119fad7`, branch `research/rekenhuis-assetpipeline-pilot-20261107`. De drie varianten zijn:

1. De gewone huidige SVG-stoel op deze onderzoeksbranch: vier bestanden, samen **50.873 B**. Dit is niet de later verrijkte vectorreserve van #390.
2. De gekozen WebP-stoel op #390-head `9a92313ee218d577274145fc396ac883da37624e`: vier 640×640-bestanden, samen **45.042 B**. Rechtstreeks uit Git gekopieerd; bronpaden en SHA-256 staan in `reference/sources.json`. De overdracht, ankerregistratie, alpha-/extractieherstel en kwaliteitsbeoordeling van #390 zijn gelezen. Geen nieuwe image_gen-generatie gebruikt voor de vergelijking.
3. De nieuwe Cycles-stoel, uit één eigen parametrisch model. Geen externe stoelmesh of texture pack. Het ontwerpkompas en het goedgekeurde conceptbeeld zijn als visuele richting gebruikt: antraciet, dieprood, leesbare materialen, volume en contactschaduw. Het concept is geen te hergebruiken kamerachtergrond; licentie/maker zijn niet aangeleverd.

Catalogus: `gaming-chair`, 14 munten, 1×1, logische hoogte 88. Die gegevens zijn alleen gelezen. Bestaande bronruimte 320×320; anker (160,180) is de hoek van de logische tegel, **niet** het middelpunt van de wielvoet. Het tegelcentrum ligt op (160,200). `world.project` gebruikt (x−y)×40 en (x+y)×20. De hybride WebP gebruikt een 640×640-doek met dezelfde logische presentatie. Het 3D-model is visueel bemaat; er bestonden geen metrische CAD-stoelmaten.

Geen spelassets, catalogus, renderer, saves, prijzen, item-ID's, migraties, andere apps of workflows gewijzigd. Alle nieuwe bestanden staan in de twee opgedragen onderzoeksmappen. De proef importeert de bestaande renderer en bouwt drie eigen DOM-scènes met dezelfde stoelpositie. Alleen de beeldverwijzing van dat tijdelijke proef-DOM wisselt. Er is geen integratie in het gewone spel of bewijs voor volledige productie-integratie geclaimd.

## Model, materiaal en schaduw

De scène bevat een gevormde rugkuip met schouder-/tailleprofiel, afzonderlijke rode rug- en zitbolsters, matte gewelfde middenpanelen, een afgerond watervalkussen, losse hoofd- en lendenkussens, biezen en kleine afzonderlijke stikselstrepen. Daarnaast PU-armleggers, stalen verstelstelen/ringen, zijscharnieren, verstelmechaniek/-hendel, gasveer, gebogen vijfster met inleg en dubbele zwenkwielen. Dit is geen stoel uit eenvoudige blokken. De onderdelen en materialen zijn benoemd en afzonderlijk bewerkbaar in de `.blend`.

Drie vaste area lights geven een warme hoofdbron, koele invulling en zacht randlicht. Donker kunstleer, mattere middenpanelen, roder kunstleer, metaal en rubber hebben verschillende ruwheid en reflectie. Fijne procedurele nerf beïnvloedt normaal en ruwheid; er is geen gescande leertextuur. De opgeblazen kussenvormen leveren echte highlights, maar natuurlijke spanningsplooien en gebruikssporen blijven achter bij de geschilderde WebP.

De eerste versie had een te grote stoel, vrij glanzend rood en een te brede, korrelige shadow-catcher-waas. [Afgewezen eerste beeld](../../bronnen/rekenhuis/assetpipeline-pilot/iterations/first-preview.png). Eén uniforme schaalcorrectie (0,9) geldt nu voor alle aanzichten; geen afzonderlijke rotatie wordt passend getrokken. Rood is donkerder/matter. De definitieve contactschaduw komt van een transparante raytraced AO-ontvanger met afstand 0,18 en sterkte 0,65. Dat houdt wielcontact schoon zonder alpha achteraf weg te poetsen. **Het is geen volledige richtinggebonden slagschaduw of wederzijdse kamerbelichting.** Een latere gemeenschappelijke kamerlichtoplossing blijft nodig; per asset ingebakken lange schaduwen zouden anders botsen.

## Reproduceerbaarheid en validator

De camera staat vast op azimut 45°, elevatie 30°, orthografische schaal 4. De hele stoel draait om zijn vloercentrum met stappen van −90°. Camera, middelpunt, schaal en drie lampen blijven gelijk. Dit is de 2:1-dimetrie van het spel; “isometrisch” wordt hier gebruikt in de gebruikelijke spelbetekenis.

Cycles CPU, seed 117, maximaal 96 samples, adaptief 0,03/minimaal 8, AgX Medium High Contrast, exposure +0,5, transparant RGBA. OpenImageDenoise ontbreekt in de geïnstalleerde Blender-build; de eerste poging is daarom afgebroken en het script rendert expliciet zonder denoiser. Dat is opgelost, geen resterende technische blokkade.

Er zijn vier 1280×1280-bronrenders, en voor elk aanzicht PNG/WebP op 640×640 en 320×320: **20 beeldbestanden**. Vaste Lanczos-export; geen uitsnede, rekking of handmatig anker per aanzicht. Het manifest bewaart bron-/pixelhashes, alpha-contouren, vloercentrum, camera, rotatie, footprint, formaten, instellingen, versies en bestandsgroottes. De `.blend` heeft een controlehash; tijdmetadata en het Blender-containerbestand zelf zijn geen belofte van bytegelijke herbouw.

De validator controleert volledige transparante randstroken, ook tussen de hoeken; niet-lege/onafgekapte contouren; exacte maten en hashes; vier verschillende aanzichten; cameragelijkheid; de werkelijk geprojecteerde wereldbasis en het vloercentrum. De 30%-alphagrens dient alleen voor contourmeting; zachte schaduw-alpha wordt bewaard. Een echte eerdere projectiefout is door de validator gevonden en vóór de eindmeting hersteld: het camerarichtpunt liep achter op de gewijzigde hoogte. De uiteindelijke vloerprojectie wijkt minder dan **0,001 logische pixel** af van (160,200).

De positieve basisproef en vijf negatieve proeven controleren verkeerde ankers, cameradrift, kapotte bytes, een ondoorzichtige hoek en een gedupliceerd aanzicht. Bij de laatste twee worden hashes opnieuw geldig gemaakt zodat juist de inhoudelijke controles moeten falen.

## Browserbewijs en kwaliteit

Beoordeling volgt op de definitieve, werkelijk bekeken browserbeelden. Dit is een auteursbeoordeling; geen onafhankelijke docent-/leerlingproef of formeel blinde acceptatie. De bronlabels kunnen worden verborgen, maar de beoordelaar kent de gemaakte beelden. Een herkenningspercentage uit echte deelnemers is niet beschikbaar.


De vaste schaal is: 1 schematisch, 2 onvoldoende, 3 verzorgd prototype, 4 benadert het concept, 5 doel voor dit specifieke criterium bereikt. Een exact model kan 5 krijgen voor rotatiesamenhang en tegelijk 3 voor stoffering. Technische scores compenseren de materiaalpoort niet.

| Criterium | Huidige SVG | Bestaande WebP | Blender | Zichtbaar bewijs en beperking |
|---|---:|---:|---:|---|
| Silhouet | 2 | 4 | 4 | De 0°-/270°-details tonen een smalle taille, brede schouders, losse armleggers, gevormde zitbolsters en vijfster. De SVG heeft vooral een rechte rug en rechte zitranden. |
| Bekleding | 1 | 4 | 3 | Blender heeft echte gewelfde kussens, bies en stiksel. De losse middenpanelen blijven regelmatiger en harder dan de zachte plooien en spanning in de WebP. Geen 4 voor alleen meer geometrie. |
| Vormvolume | 2 | 4 | 4 | Hooglichten lopen over bolle zitting, hoofd-/lendenkussen en zijpanelen; de rugdikte blijft in beide achteraanzichten zichtbaar. Geen vlakke kleurvlakken als vervanging voor volume. |
| Materiaal | 1 | 4 | 3 | Rood/donker kunstleer, mat middenpaneel, PU, rubber en reflecterend metaal zijn gescheiden. De rode bolsters blijven wat kunststofachtig; leernerf en gebruikssporen halen de WebP nog niet. |
| Belichting en schaduw | 2 | 4 | 3 | Zacht key/fill/rim-licht, leesbare metaalrand en lokaal wielcontact. De schaduw waast niet meer over het doek. Geen geïntegreerde kamerlichtval of schilderachtige reflecties zoals het concept. |
| Isometrie/projectie | 4 | 3 | 5 | Eén echte orthografische 30°-camera; de wereldbasis is numeriek 2:1 en beide achteraanzichten houden hun perspectief. WebP blijft een getekende interpretatie. |
| Samenhang vier aanzichten | 4 | 3 | 5 | Dezelfde kuip, scharnieren, armsteunen, vijf spaken en dubbele wielen roteren als één geometrie. Het contactblad en de drie rotatiescreenshots laten dit zien; alleen lichtrespons verandert. |
| Herkenbaarheid op mobiel | 3 | 4 | 4 | In de 390px-kamer blijven hoge rug, rode flanken, armleggers en wielvoet herkenbaar; in detail blijven kussens leesbaar. Kleine stikselstrepen verdwijnen op spelschaal. Dit is zelfbeoordeling, geen gemeten deelnemerpercentage. |

De sterkste winst is structureel: een wijziging aan één kuip of armsteun geldt vanzelf voor vier richtingen. De WebP behoudt de voorkeur als materiaalreferentie. Het nieuwe model is een bruikbare vervolgbasis, maar is nog geen aantoonbare algemene vervanger voor geschilderde zachte meubels. De achterzijde van Blender is consistent maar visueel sober.


Echte beelden: [390 px](../../bronnen/rekenhuis/assetpipeline-pilot/screenshots/chromium-390.png), [768 px](../../bronnen/rekenhuis/assetpipeline-pilot/screenshots/chromium-768.png), [1280 px](../../bronnen/rekenhuis/assetpipeline-pilot/screenshots/chromium-1280.png); alle varianten naast elkaar bij [90°](../../bronnen/rekenhuis/assetpipeline-pilot/screenshots/chromium-rotatie-1.png), [180°](../../bronnen/rekenhuis/assetpipeline-pilot/screenshots/chromium-rotatie-2.png) en [270°](../../bronnen/rekenhuis/assetpipeline-pilot/screenshots/chromium-rotatie-3.png). Alle zes beelden zijn bekeken. De 390px-pagina stapelt de varianten; op 768/1280 staan ze naast elkaar. De lange mobiele vergelijkingspagina mag verticaal scrollen.

## Technische metingen

[Ruwe browsermetingen](../../bronnen/rekenhuis/assetpipeline-pilot/measurements/browser.json) · [Twee rendergangen](../../bronnen/rekenhuis/assetpipeline-pilot/measurements/render-runs.json) · [Omgeving](../../bronnen/rekenhuis/assetpipeline-pilot/measurements/environment.json) · [Herbouwvalidatie](../../bronnen/rekenhuis/assetpipeline-pilot/measurements/rebuild-validation.json)

Linux x86_64, AMD EPYC 9V74-host met drie zichtbare CPU-threads; Blender 4.3.2 CPU, Chromium 156.0.8078.79, DPR 1. Geen GPU, fysieke telefoon of mobiele throttling. De browsermetingen draaiden nadat render- en modelwerk klaar waren. De onafhankelijke herbouw leverde vier bronrenders in **20,43 / 19,91 / 19,64 / 20,69 s**; samen **80,67 s**. Dit is de concrete computeprijs voor deze kleine scène, geen voorspelling voor een volledige kamer of een ingewikkelder object.

| Vier aanzichten | Bytes | Tegenover bestaande WebP |
|---|---:|---:|
| Huidige gewone SVG | 50.873 | +12,9% |
| Bestaande WebP 640 | 45.042 | basis |
| Blender WebP 640 — gekozen in vergelijking | 51.126 | **+13,5%** |
| Blender WebP 320 — exportoptie | 20.594 | −54,3%, minder detailreserve |
| Blender PNG 640 | 191.569 | +325,3% |
| Blender PNG 320 | 58.456 | +29,8% |

Het bewerkbare Blender-bestand is circa 4,94 MB. Bronrenders, PNG-reserves en screenshots blijven buiten `site/`. Een kleinere runtime is hier **niet** aangetoond op de gekozen 640px-resolutie. De 320px-optie is geleverd, maar niet als visueel gelijkwaardige vervanging gekozen; de vergelijking houdt dezelfde 640px-reserve aan als #390.

Per viewport zijn negen monsters genomen. “Eerste decode” is vier beelden met nieuwe query-URL's over lokale HTTP; de pagina en server zijn al opgewarmd. Het is dus geen echt koude mobiele netwerkmeting. “Warm” is de mediaan van de volgende acht decode-monsters. Canvas: vier beelden per herhaling, 100 herhalingen per monster, negen monsters; een pixel-readback dwingt afhandeling af. DOM: alle drie kamers samen, vijf opwarmingen en negen reeksen van dertig renders. Alle ruwe waarden blijven bewaard.

| Breedte | Pagina gereed incl. beelddecode | Drie kamers DOM/mediaan | Eerste decode SVG / WebP / Blender | Warme decode SVG / WebP / Blender |
|---|---:|---:|---|---|
| 390 | 412,99 ms | 1,65 ms | 13,6 / 28,7 / 31,3 ms | 0,25 / 0,80 / 0,80 ms |
| 768 | 290,50 ms | 1,68 ms | 18,4 / 27,6 / 30,3 ms | 0,20 / 0,55 / 0,55 ms |
| 1280 | 271,81 ms | 1,76 ms | 21,4 / 35,4 / 47,6 ms | 0,30 / 1,00 / 0,80 ms |

Canvas inclusief readback/mediaan voor vier beelden: SVG **0,80–0,93 ms**, bestaande WebP **0,094–0,110 ms**, Blender **0,100–0,108 ms** per herhaling. Dit bewijst hoogstens dat de twee rasters in deze microbenchmark vergelijkbaar tekenen; het is geen gemeten versnelling van het volledige spel.

Bij 390 px beslaat het aanzicht-0-silhouet in de kamer respectievelijk ongeveer **34 / 36 / 37 px** in de breedte (SVG/WebP/Blender). De werkelijke alpha-contouren van alle rotaties staan in de browserdata. De grotere detailvensters zijn voor materiaalbeoordeling, geen heimelijke vergroting van alleen de nieuwe stoel. Op spelschaal blijven stoeltype en rood/donkere vlakken herkenbaar; losse steken zijn daar geen zinvol detaildoel.

De eerste bytevergelijking van de vier 1280-PNG's faalde door uitsluitend wisselende Blender-tekstmetadata (`Date`, `File`, `RenderTime`); **alle gedecodeerde RGBA-pixels en alle 16 doelbestanden waren toen al gelijk**. De export normaliseert die metadata nu verliesloos. Daarna zijn **alle 20 opnieuw gebouwde/geëxporteerde beeldbestanden bytegelijk** gecontroleerd. Er wordt geen gelijkheid geclaimd tussen verschillende Blender-, CPU- of codecversies.

## Uitgevoerde controles en grenzen

- 20 assets gevalideerd; onafhankelijke nieuwe scène/her-render: 20 bytegelijke beeldbestanden. Positieve basis + vijf foutinjecties geslaagd.
- Chromium: 390/768/1280, vier richtingen via echte selectbediening, draaien via Enter, bronlabels via spatie, herladen, geen horizontale overloop, geen console-/paginafouten, geen HTTP-fouten en geen externe verzoeken.
- Een echte `newGame()`-fixture in `rekenhuis_v1` plus een tweede sentinel blijven bytegelijk. De pagina werkt ook met volledig geweigerde `localStorage`-toegang. Dit is een geïsoleerde proef; geen persoonlijke browser- of leerlingopslag aangeraakt.
- Canonieke Rekenhuis-modelsuite: **101/101 geslaagd**, 0 mislukt, 75,93 s. Rekenhuis-browserbouw **43** en Rekenlab-browserbouw **75** modules in orde. Websitecontrole **121 HTML-bestanden**, geen fouten; bestaande Meetlab-leerhulpwaarschuwing buiten scope.
- Geen gewone spelcode gewijzigd; daarom geen nieuwe volledige spel-/5A-/5B-browsermatrix gedraaid. Firefox, WebKit/Safari, schermlezer, fysieke apparaten, DPR 2/3 en onafhankelijke leerlingherkenning zijn niet getest. Er is geen geslaagde test daarvan geclaimd.
- Geen betrouwbare browser-/GPU-geheugenprofilering, volledige spel-laadmeting of externe netwerkmeting uitgevoerd. De lokale meetwaarden onderbouwen geen algemene FPS- of mobiele-snelheidsclaim.


## Productietijd en herwerk

[Getimed werklog](../../bronnen/rekenhuis/assetpipeline-pilot/measurements/production-time.json). Het gemeten lokale onderzoekstraject vanaf Git-initialisatie duurt ongeveer **24 minuten**, inclusief circa 5 minuten ophalen van de bestaande beeldrijke repository, renderwachttijd, brononderzoek, programmeren, herwerk, browsercontrole en rapportage. De korte omgevingsaanloop vóór Git en latere push/CI vallen buiten dit meetvenster. Dit zijn verstreken agent-/machineminuten in deze sessie, **geen gemeten menselijke modelleeruren** en geen generieke productieofferte.

| Fase (UTC) | Gemeten interval | Werk |
|---|---|---|
| 21:46:18–21:51:18 | 5m00 | Repository en vastgelegde bronheads ophalen |
| 21:51:18–21:53:40 | 2m22 | Werkelijke conventies, referenties, overdracht en nulmeting |
| 21:53:40–22:03:12 | 9m32 | Parametrisch model, materialen, previews en correcties aan schaal, schaduw en camera |
| Vanaf 22:03:12 tot lokaal eindcheckpoint | circa 7 min | Onafhankelijke herbouw, exportnormalisatie, browsermatrix, metingen en verslag |

De intervallen zijn uit de werk-/bestands- en renderlogtijden gereconstrueerd; de ruwe begin-/eindtijd staat in JSON. Ondertussen liepen enkele automatische controles. De fasegrenzen zijn geen aparte stopwatches voor uitsluitend handwerk. Vier concrete correctielussen zijn bewaard: denoiser uitschakelen; schaal/materiaal/contactschaduw verbeteren; cameradrift herstellen; vluchtige PNG-metadata verwijderen. De visuele/modelmatige herwerklus ligt binnen het 9m32-modelinterval, de verpakkingscorrectie in het laatste interval. Een aparte betrouwbare meting van menselijke herwerkuren bestaat niet.

Een nieuwe berekening van dezelfde afgewerkte stoel kost ongeveer **81 s render + 24 s export = 105 s** op deze host, exclusief review. De 24 s omvatten het deterministisch verpakken van de vier grote PNG's en de 16 doelbestanden. Dit is de marginale **herbouwtijd van hetzelfde model**, niet de tijd om een volgend meubel te ontwerpen. Materiaalkwaliteit vergde hier al gerichte correcties; een bank, gebogen bedtextiel, plant of andere stijl heeft een eigen model-/materiaal-/lichtprobleem. Uit n=1 volgt geen betrouwbare gemiddelde prijs of doorlooptijd per volgend object.

## Beslispoort en advies voor andere stijlen

| Voorwaarde uit de opdracht | Oordeel |
|---|---|
| Vier consistente reproduceerbare renders | **GO technisch**: echte Cycles-renders; nieuwe scène/her-render; 20 bytegelijke beelden na deterministische PNG-verpakking. |
| Zichtbaar beter of minstens gelijkwaardig aan WebP | **Nog onvoldoende voor algemene vervanging**: beter in projectie en samenhang, maar bekleding, materiaal en conceptbelichting blijven bij de bestaande WebP achter. |
| Integratie en mobiel functioneren | **GO voor deze geïsoleerde proefpagina**: drie breedtes, vaste ankers, dezelfde kamerschil, bediening en opslagafscherming. Geen volledige spelintegratie geclaimd. |
| Acceptabele kosten/doorlooptijd volgende objecten | **Niet aangetoond**: herbouw is goedkoop, maar één agentmatig gemaakte stoel voorspelt geen artistieke productiekosten per objectfamilie of stijl. |

Daarom **NO-GO voor brede uitrol nu**. Geen automatisering die de overige catalogus blind omzet, en geen productie-integratie van deze stoel op basis van alleen technische slaagcijfers. De bestaande WebP blijft de kwaliteitsdrempel voor zacht meubilair. De technische render-/export-/validatieketen kan als onderzoeksbasis worden behouden.

Een volgende afgebakende beslissing vraagt eerst een kwalitatief rijkere modelleerbron of gerichte stoffeer-/sculptuurpass op deze stoel, daarna een tweede organisch meubel én een constructief meubel met gemeten ontwerptijd. Beoordeel met dezelfde detail-/kamerschaal en onafhankelijke geblindeerde keuze, en stel vooraf een kostenplafond vast. Dit is een aanbevolen vervolg, **geen uitgevoerde of geautoriseerde uitrol**.

Voor Cozy & Nature zijn textiel, houtnerf en planten de kritische extra onderdelen; één rood-zwarte stoel levert daarvoor geen materiaalbewijs. Voor Urban & Street kunnen constructie en metaal baat hebben bij vaste geometrie, maar slijtage, beton/baksteen en textiel vragen aparte artistieke validatie. Neon & Cyber blijft een andere collectie dan Hardcore Gaming; emissie/glow en gedeelde kamerbelichting zijn hier niet onderzocht. De overige historische stijlnamen uit het ontwerpkompas zijn geen geverifieerde productiecollecties en krijgen geen stilzwijgend GO.

PR #393 is het enige te actualiseren onderzoeksvoorstel. #390 en #391 blijven ongewijzigd. Geen merge, hostingwijziging, activering of publicatie uitgevoerd.
