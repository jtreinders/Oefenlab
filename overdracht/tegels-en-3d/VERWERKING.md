# Tegellabels en 3D-kijkstanden

Uitgangspunt: actuele `main` op 92db13b (inclusief de eerder samengevoegde auditwijzigingen). Geen bestand hernoemd en niets op de hosting gepubliceerd.

## Eerst de kleine wijziging: startpagina

De kaarten hebben een apart, optioneel veld `niveau`. De startpagina toont bijvoorbeeld `Leerpad · 3vmbo`. De bestaande activiteit blijft zichtbaar. De volgende niveaus zijn overgenomen van de docent, zonder aanvullende leerjaren te verzinnen:

| Kaart | Label |
| --- | --- |
| Stoffenlab, Scheidingslab, Reactielab | 3vmbo |
| Deeltjeslab, Formulelab | 4vmbo |
| Meetlab, Massalab, Titreerlab | 3/4vmbo |
| Alle vijf wiskundekaarten | 2vmbo |
| Spijsverteringslab | 2vmbo/2HV |
| Krachten tekenen, Krachten samenstellen, Hefbomen en katrollen, Druk | 3/4vmbo |
| Animatie Straling | 4vmbo |
| Gaslab, Materialenlab | HV |

Ecosysteemlab stond al als **Simulatie** geregistreerd. De twee Boerenlabs en beide Reflections-kaarten stonden al als **Spel** geregistreerd. Deze labels zijn behouden en in de browser gecontroleerd. Voor Verkeerslab, elektriciteit, Toetslab en Engels is geen nieuw onderwijsniveau opgegeven; die kaarten krijgen geen verzonnen niveau.

## Daarna alle ontbrekende 3D-opties

Twintig pagina’s krijgen dezelfde lokale viewer, met 2D/3D-keuze, draaien, zoomen, beginstand, labels en pauze. Muis, aanraking en toetsenbord worden ondersteund. Cameratoetsen worden binnen de kijkstand afgehandeld en veranderen het achterliggende spel niet. De spatiebalk om te remmen blijft bij het 3D-beeld van Verkeerslab werken. De camera draait niet automatisch. Bij verminderde beweging blijven zelfstandige animaties stil. Zonder WebGL blijven de oorspronkelijke apps beschikbaar.

**3D is een aanvullende kijkstand.** Tekenen, opgaven beantwoorden, schakelingen bouwen en het Reflections-spel bedienen blijven in het oorspronkelijke 2D-werkblad mogelijk. De kijkstand leest de bestaande proef uit; er wordt geen tweede, afwijkend rekenmodel geïntroduceerd. Pauze zet het 3D-beeld stil, niet automatisch de oorspronkelijke proef; dat staat ook bij de knop.

| Pagina’s | Inhoud van de 3D-weergave |
| --- | --- |
| Druk | Blokken, fundering, snijvlak of punt met een contactvlak; bij een punt is dit rond. De verhouding van hun oppervlakken volgt A, niet alleen een lijnbreedte. Kracht en schematische indrukking volgen de proef. Getallen blijven verborgen wanneer de oefening dat vraagt. |
| Hefbomen en katrollen | Balk en steunpunt, kracht en loodrechte arm; vier volumetrische katrolopstellingen met touw, last en trekkracht. Verplaatsingen volgen dezelfde verhouding 1:1, 1:2 of 1:4 als het oorspronkelijke model. De kracht begint aan het vrije touwuiteinde. Voor de voorbeelden met gereedschappen wordt de oorspronkelijke geometrie als ruimtelijk schema gebruikt. |
| Krachten tekenen en samenstellen | De actuele vectorfiguur als ruimtelijk schema, met behoud van pijlpunten. De vectoren blijven in het oorspronkelijke vlak; camera draaien voegt geen krachtcomponent toe. Meten en tekenen blijft in 2D. |
| Verkeerslab | Auto, trein, fiets en hardloper. Wegmarkeringen elke 10 m volgen de werkelijk berekende afstand; de stopgrens volgt dezelfde proef. Geen onafhankelijke beeldsnelheid. De ingestelde 300 km/u blijft beschikbaar. |
| Schakelingenlab en practicum | De werkelijk gebouwde componenten, aansluitingen en draden. Waarden komen uit dezelfde solver; lamphelderheid volgt vermogen. Bewegende elektronen zijn schematisch. Lege practica vragen eerst een schakeling te bouwen. |
| Reflections, Reflections Kleur, beide taalvarianten | Ruimtelijke geometrie van het actuele lichtschema. Spiegels, vormen, stralen en teksten komen uit dezelfde SVG; reflectie en kleurlogica worden niet opnieuw uitgerekend. Het spel blijft in 2D bedienbaar. |
| Straling, achter de bestaande vraagpagina | Vier aanvullende 3D-modellen: alfa (Po-210 → Pb-206 + heliumkern), bèta-min (C-14 → N-14 + elektron en antineutrino), gamma en afscherming. Dit vervangt de oorspronkelijke zestien animaties niet. De toegangsvraag is ongewijzigd. |
| Stoffenlab, Scheidingslab, Meetlab, Deeltjeslab, Gaslab, Materialenlab | Gedeelde viewer met hergebruik van de bestaande 3D-atoom-, molecuul- en roostermodellen. Deeltjesbakken volgen aantallen, soorten en beweging van de oorspronkelijke bak; toegevoegde diepte is schematisch. Daarnaast volumetrische trechter/filter, bezinken, centrifuge, extractie, indampschaal, destillatie, maatcilinder, capillair en trekdraad waar de bestaande afbeelding die brongegevens levert. Overige vectoruitleg blijft een ruimtelijk schema. Bij meerdere opstellingen kiest de leerling Beeld 1, 2 enzovoort; verborgen antwoordnamen worden niet als nieuwe labels toegevoegd. |
| Massalab | De bestaande molecuulgeometrie en verhoudingsformules, met dezelfde atoomaantallen en kleuren. Een reactie kan de atomen ook in 3D herschikken, met hetzelfde aantal atomen als in de oorspronkelijke animatie. |
| Titreerlab | Ruimtelijke reageerbuizen met dezelfde indicatorkleuren bij de gekozen pH, of buret/erlenmeyer bij een titratie. Kleur en buretniveau volgen de oorspronkelijke toestand. Lopende druppelanimaties stoppen veilig wanneer de leerling naar indicatoren wisselt. Nauwkeurig aflezen gebeurt in de bestaande meniscusvergroting; de 3D-kijkstand geeft geen verborgen begin- of eindstand prijs. |

**Formulelab en Reactielab hadden al 3D** en behouden hun bestaande viewer. Beide zijn opnieuw in de browser geopend en op werkende 3D gecontroleerd. Overzichtspagina’s en de vraagpagina van Straling zijn navigatie/toegang, geen ontbrekende simulaties; daar is geen kunstmatige 3D-scène toegevoegd.

## Referentie Formulelab en grenzen

De nieuwe modellen gebruiken dezelfde lokale three.js-versie r160 en OrbitControls, met belichting, gladde bolgeometrie, verbindingen, camerabesturing en leesbare labels. Bij moleculen wordt de bestaande geometrie hergebruikt; apparatuur heeft eigen volumetrische vormen. De kijkstand gebruikt ruimtelijke geometrie.

Waar een onderwerp zelf een vlak schema is (krachtvectoren, lichtpuzzels, eenhedenoverzichten), blijft dat vlak inhoudelijk behouden. Dit is geen uitbreiding naar ruimtelijke krachtenrekening of een nieuw 3D-spel. De extra diepte in deeltjesbakken is evenmin een nieuwe moleculaire-dynamicasimulatie. Deze grenzen en schematische afmetingen staan bij de beelden. Visuele kwaliteit blijft een beoordeling door de docent; technische tests alleen kunnen niet bewijzen dat iedere afbeelding didactisch even sterk is als Formulelab.

## Bronnen en onderhoud

- `site/gedeeld/ruimte-*.js` en `ruimte.css` zijn de canonieke bron van de nieuwe lokale viewer en modellen.
- Druk, Hefbomen, Verkeerslab, de zes verwante labs en Schakelingenlab zijn vanuit de gewijzigde bronnen opnieuw gebouwd.
- Massalab, Titreerlab, de krachtentekenapps, Reflections en Straling hebben canonieke HTML; de uitbreiding staat daarin als lokale moduleverwijzing en, waar nodig, een kleine uitleesfunctie.
- `SVGLoader.js` is toegevoegd uit three.js r160: `https://raw.githubusercontent.com/mrdoob/three.js/r160/examples/jsm/loaders/SVGLoader.js`. MIT-licentie staat in `site/gedeeld/three/LICENSE`. De import is lokaal gemaakt en één commentaarregel heeft genormaliseerde inspringing. OrbitControls gebruikt voortaan dezelfde relatieve lokale import, zodat ook apps zonder eigen importmap werken.
- Er zijn geen nieuwe externe bronnen, trackers, accounts of leerlinggegevens toegevoegd. De camera en 3D-keuze worden niet op een server opgeslagen.

## Controles

- Startpagina: alle 31 kaarten; exact de opgegeven labels, spel-/simulatie-aanduidingen en geen pagina-overloop op 1280 en 390 px.
- Statische controle: 69 HTML-bestanden en 31 onderdelen, geen fouten.
- Volledige paginacontrole: 54 paginadoelen op 1280 en 390 px, geen JavaScript-fouten, ontbrekende bronnen of externe verzoeken. Alleen de twee al bekende mobiele overloopwaarschuwingen van Schakelingenlab (615 px) en practicum (567 px).
- Nieuwe 3D-regressies: alle twintig pagina’s tonen werkelijk een gerenderd WebGL-beeld; toetsenbord, labels, pauze, terug naar 2D en de breedte van het 3D-paneel op 390 px gecontroleerd.
- Inhoudelijk: vier katrolopstellingen op drie touwstanden met identiek aangrijpingspunt en correcte hijsverhouding; correcte oppervlakteratio in alle vijf voorbeelden van Druk; geen zichtbare F-getallen tijdens oefenmaskering; een gevraagd zwaartepunt en verborgen apparatuurnamen worden niet vooraf gelabeld; CH₄ heeft vijf atomen; tijdens de herschikking bij methaanverbranding blijven negen atomen behouden; Titreerlab gebruikt dezelfde indicatorkleur en schakelt correct terug naar de gekozen pH; de vier stralingsmodellen zijn gecontroleerd op hun aantallen nucleonen en elektron.
- Zonder WebGL blijft de gewone Druk-proef bedienbaar. Minder beweging en geblokkeerde lokale opslag zijn gecontroleerd. Bestaande 3D in Formulelab en Reactielab werkt met de lokale OrbitControls-import.
- Bestaande bediening-/auditregressies slagen. Bestaande Druk-, Hefbomen- en Verkeerslab-tests slagen, inclusief de 22 en 28 oefenvarianten en 300 km/u bij auto en trein.
- Bronnen en gebouwde sitebestanden zijn op overeenstemming gecontroleerd. Python-/JavaScript-syntax en `git diff --check` zijn gecontroleerd. Het uiteindelijke ZIP-pakket wordt met bestandscontroles en commitidentificatie gebouwd.

De SVG-weergave normaliseert ook de oude exportattributen en verwijzingen van Reflections. De regressie controleert daadwerkelijke mesh-geometrie, zodat alleen tekst in een leeg 3D-venster niet als geslaagd wordt beschouwd.

De nieuwe regressies staan in `bronnen/tests/ruimte-browser.py` en lopen ook in GitHub CI. Dit is een functionele en gerichte inhoudelijke controle; geen volledige didactische beoordeling van alle bestaande opgaven.
