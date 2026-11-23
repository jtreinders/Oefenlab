# Rekenhuis: volledig onderzoeksrapport en visuele kwaliteitsproblemen

## Project en kwaliteitsdoel
Oefenlab (`jtreinders/Oefenlab`) bevat Rekenhuis: een spelomgeving waar leerlingen met rekenen munten verdienen, meubels kopen en kamers/tuin inrichten. Voorwerpen moeten selecteerbaar, plaatsbaar, verplaatsbaar, opbergbaar en idealiter in vier kwartslagen draaibaar zijn. Catalogus-ID's, prijzen, bezit, saves en spelregels mogen niet ongemerkt veranderen.

Het visuele doel is een **rijke, hoogwaardige, kleurrijke isometrische gamewereld** met overtuigende materialen, licht, textiel, houtnerf, decoratie en diepte. De AI-conceptillustraties zijn hiervoor de maatstaf. De gebruiker wijst simpele SVG-illustraties, scheefstaande uitgeknipte sprites en generieke 3D-renders af.

## De fundamentele blokkade
Een AI-afbeelding kan als zelfstandig object uitstekend zijn, maar horizontale constructielijnen van dat object lopen niet vanzelf parallel met de twee projectieassen van de spelvloer. Spiegelen is geen echte 90°-rotatie. AI-aanzichten van dezelfde kast, bank of bed veranderen soms geometrie, schaal, details en licht. Alpha-uitsnede en plaatsingsankers corrigeren de **interne projectie van een sprite** niet. Een correcte footprint garandeert geen geloofwaardige oriëntatie. De opgeleverde speelkamers waren technisch interactief maar visueel onvoldoende.

De vloerprojectie volgens de overdracht van PR #408: `(300 + 40(x-y), 100 + 20(x+y))`. De schermassen van de vloer zijn dus `(40,20)` en `(-40,20)`. De bestaande renderer gebruikt `project(x,y)-anchor`; controleer altijd de actuele code.

## Onderzochte strategieën

| Route | Concrete uitvoering | Wat werkte | Waarom geen schaalbare visuele oplossing |
|---|---|---|---|
| A. AI-referentiekamers | Gaming, Cozy, Tuin, Retro, Sport & Team | Vaak in 1–2 generaties prachtig materiaal en samenhang | Kamer is één afbeelding; meubels niet afzonderlijk bestuurbaar |
| B. Procedurele SVG | In code getekende meubels en decoratie | Technisch eenvoudig, reproduceerbaar, scherpe contouren | Te vlak, simpel, weinig textuur |
| C. AI-bron naar transparante sprites/WebP | Alpha-uitsnede, cropping, anchors, export | Bronpixels en materiaal behouden | Onjuiste camerahoek, zweven, scheefstand, onjuiste achteraanzichten |
| D. AI vier aanzichten en 3D-referenties | Gamingstoel, bureau, bed; PR #394 | Fraaie hoofdbeelden | Kussens, poten, afmetingen en constructie veranderen tussen richtingen |
| E. Blender met vaste camera | Stoel PR #393, bed PR #398 | Exacte geometrie en kwartslagrotaties | Stoffering, materialen en licht niet op AI-niveau; hoge arbeidskosten |
| F. Blender-verbeterlussen | Bed PR #399 | Technische correcties mogelijk | Zelfs na meerdere rondes visueel onvoldoende |
| G. Directe AI-beeldpipeline en speelkamers | Retro PR #407/#414, Gaming #410, Cozy #411, Urban #412, Tuin #413; pipeline #408 | Werkende plaatsing, rotatie, opslagisolatie, browsertests | Gebruiker ziet scheve objecten, matige composities en te eenvoudige beelden |
| H. Pragmatische acceptatie | Maximaal twee visuele correctierondes, kleine details toegestaan | Minder administratieve blokkades | Perspectieffouten zijn geen cosmetische kleinigheden |
| I. ChatGPT Sport & Team losse assets | Bed, locker, zitzak; V1, V2, V3 composities | Losse hoogwaardige pixels blijven behouden | Verschillende camera's, scheve plaatsing, kale kamer t.o.v. AI-concept |

## Feitelijke visuele feedback van de gebruiker
- Hardcore Gaming: kast scheef en eerdere objecten duidelijk minder mooi dan het concept.
- Retro Arcade: bureau, bank en pc lijken niet in dezelfde projectie als de vloer te staan.
- Urban & Street en Tuin & buiten: de speelkamers ogen extreem eenvoudig, lelijk en scheef.
- Tuin: de oorspronkelijke bronbestanden in `bronnen/rekenhuis/visueel/garden-4d/` zijn volgens gebruiker **aanzienlijk beter** dan de productiekamer. Die bronnen behouden.
- Sport & Team: drie losse hoogwaardige afbeeldingen werden in V1–V3 zonder hertekenen gecombineerd, maar perspectief en kwaliteit van de totale kamer bleven onvoldoende. Nieuwe generaties van losse objecten bleken telkens weer nodig. De gebruiker heeft deze werkwijze beëindigd.

## Technische resultaten: niet verwarren met visuele GO
De PR-rapporten melden succesvolle tests van plaatsing, selectie, slepen, draaien, opbergen, herladen, export/import en isolatie van normale saves op 390, 768 en 1280 pixels. De gecombineerde productiecontrole rapporteerde 116 geslaagde modeltests. Dit is **geen bewijs** van esthetische kwaliteit of perspectiefcorrectheid. Fysieke iPhone/Safari-test was niet afgerond.

## Herkomst van Tuin en Urban
Tuin #413: **8 bestaande hoogwaardige 4C/4D-beelden behouden** (boom, struik, bloemen, bank, parasol, ligstoel, vijver, hek); **8 nieuwe AI-artikelen** (tafel, schommel, trampoline, fontein, pad, tuinhuisje, lamp, moestuin). Niet alle tuinbeelden waren nieuw. Urban #412: 6 nieuwe AI-objecten (bureau, kast, bank, bed, stoel, lamp); kleed, skateboard en poster behouden uit eerdere ronde.

## Wat de volgende agent NIET moet doen
Niet automatisch doorgaan met dezelfde vier-aanzichten-pipeline, niet nog wekenlang Blender-stoffering optimaliseren, niet goede AI-bronbeelden vervangen door SVG's, niet PR's als visueel geslaagd beschouwen wegens groene tests, niet opnieuw drie meubels als eindeloze pilot behandelen. Geen merges of publicatie zonder akkoord.

## Nieuwe oplossingsrichtingen — nog NIET bewezen
1. Geometrie-geconditioneerde generatie (vaste 3D/depth/normal/silhouette en consistente camera) met hoogwaardige AI-texturen.
2. Een echte 3D-assetpipeline met aantoonbaar vergelijkbare materiaal- en lichtkwaliteit en geautomatiseerde productie.
3. Professionele, gelicentieerde isometrische assetbibliotheek met consistente geometrie.
4. Productbesluit: minder vrije rotatie of andere spelpresentatie, **uitsluitend na expliciete gebruikersgoedkeuring**.

Vergelijk minimaal twee haalbare routes op hetzelfde object en dezelfde echte spelvloer. Bereken de productiekosten voor 100–300 objecten. Geef na een korte afgebakende evaluatie een GO of STOP. Toon daadwerkelijk speelbare compositie, geen alleenstaande mooie illustratie.

## Acceptatiecriteria
Hoogwaardige details op werkelijke spelgrootte; zichtbare rechte meubelassen parallel aan vloerassen; vier geometrisch consistente richtingen of expliciet goedgekeurd alternatief; transparante exports zonder waas; correct vloercontact; behoud van spel- en savecontracten; reproduceerbare en aantoonbaar schaalbare pipeline; snelle visuele beoordeling op iPhone.

## Bestandenoverdracht en mobiele toegankelijkheid
Directe GitHub-links gaven de gebruiker herhaaldelijk 404. Sandbox-downloads vanuit de ChatGPT-iPhone-app faalden zelfs voor een Markdownbestand van 17 KB; acht kleine ZIP's losten dat niet op. Daarom staat deze overdracht als leesbare GitHub-tekst. Voor nieuwe bestanden: controleer exacte paden, toon branches en mapnavigatie, en verifieer mobiele toegang voordat grote binaire pakketten worden beloofd.
