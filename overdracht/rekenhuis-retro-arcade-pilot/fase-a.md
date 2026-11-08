# Fase A — echte referenties, ter visuele beoordeling

**Gebruikersbijsturing tijdens uitvoering:** de retro-meubels worden mooi gevonden; arcade moet duidelijker aansluiten op de twee aangeleverde speelhalbeelden. Daarom is een vijfde generatie gemaakt. Deze behoudt de meubels en voegt donkere wanden, warm verlichte randen, CRT-lichtbakken en twee echte speelhalvormen toe als sfeerreferentie. De speelautomaten krijgen geen catalogus-ID. De oorspronkelijke stijlplaat en alle drie hoofdbeelden blijven ongewijzigd. Geen definitief visueel akkoord op vier spelrichtingen afgeleid uit deze reactie.

![Aanvullende arcade-richting](../../bronnen/rekenhuis/retro-arcade-pilot/references/style-arcade-revision.png)

De twee gebruikersbijlagen zijn direct als gesprekbeelden aan de generator aangeboden, samen met de drie eerdere hoofdbeelden (`num_last_images_to_include: 5`). Zij zijn niet als lokale bestanden beschikbaar gesteld; oorspronkelijke bestanden en hashes ontbreken. Geen bronlicentie of rechten op afgebeelde merken vastgesteld. De nieuwe prompt vraagt eigen abstracte graphics zonder herkenbare personages of merken. De nieuwe kamer heeft extra monitor/decoratie op het bureau; dat is geen wijziging van de afzonderlijke catalogusartikelen of hun bezit.

Gemaakt op 8 november 2026 met vier afzonderlijke `image_gen.imagegen`-aanroepen. Eén kamerplaat, daarna drie losse hoofdbeelden met die kamerplaat als beeldreferentie. Geen Blender-kamer, geen externe stock of meshes. Exacte prompts en gemeten toolwachttijden staan bij de bronnen; modelversie, seed en interne instellingen worden niet blootgelegd. Alle eerste pogingen zijn bewaard, geen retouche of verborgen afkeur. De tool levert geen afzonderlijke licentieverklaring; geen exclusiviteit of aanvullende rechten geclaimd.

![Stijlplaat](../../bronnen/rekenhuis/retro-arcade-pilot/references/style-room.png)

| Zacht: bank | Hard: bureau | Elektronica: pc |
|---|---|---|
| ![Bank](../../bronnen/rekenhuis/retro-arcade-pilot/references/sofa-main.png) | ![Bureau](../../bronnen/rekenhuis/retro-arcade-pilot/references/desk-main.png) | ![Pc](../../bronnen/rekenhuis/retro-arcade-pilot/references/pc-main.png) |

[Echt contactblad](../../bronnen/rekenhuis/retro-arcade-pilot/references/phase-a-contact.png) · [Machineleesbare catalogusinventaris](../../bronnen/rekenhuis/retro-arcade-pilot/inventory.json)

## Cataloguscontrole

Branchbron `9bc10407d3e98f04e6cab889645e3002caf4bec4`, basis-main `e96a45734490043abd4d588e81e7e31f28b74bd5`. Tijdens uitvoering actuele main opnieuw opgehaald: `af2f2b0d451036d966c46ea1164487367f541a8f`. Bij oplevering nogmaals gecontroleerd op main `68ea0e0c2450a38287a382d91d00943531fc9df9`. Catalogus, projectie, renderer en resolver zijn inhoudelijk gelijk aan de branchbron. Gelezen: root-AGENTS, LABSTIJL, overdracht/ONTWIKKELAFSPRAKEN, ONTWERPSTANDAARD, REKENHUIS-ONTWERPKOMPAS, REKENHUIS-VISUELE-STANDAARD, fase5d/catalogus, visueel/LEESMIJ, AI-assetworkflow-resultaten/productiespecificatie en PR-beschrijvingen #394/#398/#399. Het goedgekeurde oorspronkelijke concept is daadwerkelijk bekeken.

`site/wiskunde/rekenhuis/config.mjs` bevat twaalf stijlregistersleutels, waaronder `retro`, maar Retro Arcade ontbreekt. Actieve interieurartikelen behoren tot Cozy & Nature, Hardcore Gaming en Urban & Street. Retro heeft geen eigen catalogusartikelen. Onderzoekssleutel `retro-arcade` wordt nergens in productie toegevoegd. Overlap: Urban gebruikt ook petrol; deze variant onderscheidt zich door afgeronde jaren-80-vormen, warm email, horizontale groeven, crème en messing in plaats van industrieel staal. Geen arcadekast in de catalogus: daarom pc, geen verzonnen kast-ID.

| Bestaand ID | Categorie | Footprint | Hoogte | Bronasset |
|---|---|---|---|---|
| sofa | seating | 2 × 1 | 65 | cozy-sofa |
| desk | tables | 2 × 1 | 57 | cozy-desk |
| gaming-pc | equipment | 1 × 1 | 70 | gaming-pc |

Alle drie: vier rotaties, laag furniture, binnen, broncanvas 320 × 320, anker (160,180). `visual-resolver.mjs` kiest de afbeeldingsmetadata; `renderer.mjs` plaatst op `origin − anchor`. `world.mjs`: project(x,y) = (300 + 40(x−y),100 + 20(x+y)); oneven rotaties wisselen footprintmaten. Bronpaden: `assets/cozy-sofa-{0..3}.svg`, `assets/cozy-desk-{0..3}.svg`, `assets/gaming-pc-{0..3}.svg`. Geen bestaande ID, asset of save aangepast.

## Stijlkaart en voorlopige beoordeling

Petrol #153c47, turkoois #2b8c88, koraal #e76a54, crème #f4dfb4, messing #b18a4e zijn kleurrollen, geen claim op exacte gegenereerde RGB-pixels. Donker gelakt hout met langsnerf en afgeronde kanten; mat petrol email met horizontale ribbels; zachte volle ribfluwelen kussens met crème bies; geborsteld messing met beperkte highlights; getint acryl met zichtbare elektronica. Licht warm van linksboven, zachte eigen- en contactschaduwen. Geen RGB/neon of rood-antraciet e-sports-vormtaal.

Auteursbeoordeling op bronformaat: samenhang 4/5, silhouet 4/5, materiaal 4/5, licht 4/5, detail 4/5 voor alle drie. Dit is voorlopig, geen gebruikersgoedkeuring. Bank en bureau behouden de materiaalfamilie overtuigend. Pc is herkenbaar door zichtbare componenten, maar de twee knoppen geven ook een radioassociatie. De pc heeft zes ventilatiesleuven in plaats van de gevraagde vijf. De kamer bevat aanvullende decoratie zonder catalogusmapping: uitsluitend sfeerreferentie, geen extra te produceren artikelen.

De generator heeft de gevraagde 2:1-camera niet aantoonbaar exact gevolgd; vooral het bureau oogt vlakker. Transparante randen tonen lokaal gekleurde fringe. Geen van deze hoofdbeelden is een geregistreerd spelasset. Beoordeling op echte catalogusschaal volgt in de geïsoleerde browservergelijking; fijne vezels en nerf kunnen daar verdwijnen. Rotatieconsistentie en ankers zijn voor AI-hoofdbeelden niet bewezen.

## Vervolg: één bureau

Bureau gekozen voor de beschikbare 3D-route: hout, email, messing, ronde geometrie en ribbels toetsen de gedeelde stijl zonder de afgekeurde bed-/stofferingsprocedure te herhalen. Nieuw objectmodel; geen gamingbed-script of model hergebruikt. Blender 4.3.2 beschikbaar. De beeldgenerator accepteert tekst/RGB-referenties, maar geen expliciete depth/normal/geometry-conditioning. Route B blijft daarom geblokkeerd: geen vier losse prompts als vervangend bewijs. Fase B moet de werkelijke 3D-uitvoer naast het ongewijzigde bureauhoofdbeeld leggen.
