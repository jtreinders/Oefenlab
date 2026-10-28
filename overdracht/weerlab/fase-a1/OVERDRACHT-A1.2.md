# Weerlab A1.2 — 28 oktober 2026

## Resultaat en beoordeling

**GO voor technische voortzetting en gerichte beeldproductie. NO-GO voor visuele acceptatie, productie-integratie en merge.** Twee echte losse illustratiebestanden zijn gemaakt en geïntegreerd: wolkenloze lucht en een transparante geschilderde wolk. De vereiste hoogwaardige panoramaillustratie is niet gerealiseerd. Zee/kust, beide reliëflagen, rivier, vegetatie, bodem en geïllustreerde regen/sneeuw ontbreken. De bestaande technische weertekens blijven herkenbaar als plaatsingscontrole. Geen eenvoudige bergen of rechthoekige zee toegevoegd.

## Actuele uitgangssituatie

PR #262 is open concept, niet gemergd; werkbranch `weerlab/fase-a1-landschap`, uitgangs-head `11d0984451bbc04aa30c1ee81e8002c78a761737`. Actuele main gecontroleerd via GitHub: `18ba9d52ff5e3463000830886081e977c548b090`. Volledige, niet afgeknotte Git-bomen vergeleken: alle bestanden in `bronnen/weerlab/`, `site/aardrijkskunde/weerlab/`, bestaande Weerlab-overdracht en projectinstructies zijn op main gelijk aan de PR-uitgangssituatie; de A1.1-toevoegingen bestaan alleen op de branch. Geen noodzaak om onafhankelijke wijzigingen van andere labs in deze taak te verwerken.

Gelezen: AGENTS.md, ONTWIKKELAFSPRAKEN.md, volledige A1.1-overdracht, ASSETCONTRACT.md, VISUELE-REFERENTIE-2026-10-27.md, assets.mjs, modeladapter.mjs, Weerlab OVERDRACHT.md, fase-a-laagarchitectuur.md, 09-visuele-route.md, stijlgids.md en BOUWEN.md. De actuele opdracht autoriseert dit vervolg en de browsercontroles. Oude Canvas-/goedkeuringsroutes zijn niet opnieuw als blokkade toegepast.

De lokale checkout was `befe8cd` zonder A1.1. Git-fetch faalde doordat de shell de netwerkproxy niet kon bereiken. De actuele GitHub-koppeling werkte wel: daarmee branchbestanden opgehaald en wijzigingen op dezelfde PR aangeleverd. De lokale tests gebruiken de met actuele main/PR overeenkomende Weerlab-bestanden. Geen force-push, merge of livepublicatie.

## Originele referentie: blokkade

`wide_high_resolution_illustrated_landscape_scene.png` ontbreekt in zowel de actuele main-boom als de volledige PR-boom, de beschikbare bestanden onder `/workspace` en `/tmp`, en de bestandslijsten van 21 toegankelijke ZIP-archieven. Geen afmetingen, hash of archiefbestand van dit ontbrekende origineel verzonnen. De oudere `referentie/chatgpt-visueel-ontwerp-2.jpg` is een ander beeld. De chatgeneratie-ID uit A1.1 geeft hier geen toegang tot het oorspronkelijke bestand.

De twee nieuwe generaties zijn nadrukkelijk geen vervangend goedgekeurd panorama. Hun eigen ongewijzigde PNG-originelen staan in `assets/originelen/`; herkomst, afmetingen en SHA-256 staan in `assets/herkomst.json`. Voor de oorspronkelijke referentie blijft de status ontbreekt.

## Werkende integratie

- `assets.mjs`: echte lokale WebP-paden voor lucht en wolk. Lucht 1600 × 900; transparante wolkexport 480 × 240, illustratieve plaatsingsgrootte 160 × 80. De achtergrond bevat geen wolken of neerslag.
- `demo.mjs`: alleen-lezen bestaande adapter behouden. Wolk verschijnt uitsluitend bij modelcondensatie; regen/sneeuw blijft afzonderlijk uit de bestaande modelpunten komen. Alle acht lagen en vier scenario’s blijven bestaan. Een fout van een inmiddels verwijderde afbeelding kan niet meer de status van een nieuwe scène overschrijven. Condensatielabel naast de wolk geplaatst zodat het niet over sneeuwtekens valt.
- `index.html` en `demo.css`: mobiele focus voor Zee en kust, Rivierdal, Bergen en neerslag, plus apart Bodemdoorsnede. Native select, leesbare bediening, zichtbare toetsenbordfocus en geen horizontale overflow. Alle uitsneden blijven binnen het 1600 × 900-canvas; de oude bodemuitsnede liep daaronder door. De bodemlaag blijft zelfstandig schakelbaar; bodemillustratie zelf ontbreekt nog.
- `assets/profielen.json`: 201 exacte punten per profiel op 500/3000 meter, naast de scènecoördinaten. Geen contourillustratie gegenereerd of visueel goedgekeurd.
- `BEELDPRODUCTIE-A1.2.md`: concrete bestandsnamen, schilderopdrachten, registratie, contourtolerantie, wateraansluiting, variantstrategie en acceptatiecriteria.

De opdracht om vaste rivier/vegetatie met wisselend reliëf te combineren vergt extra zorg: op de helling hebben die illustraties ook hoogtevarianten nodig, met dezelfde kust-/mondingsankers. Dat is gespecificeerd; er zijn geen fictieve exports gekoppeld. Droog/vochtig mag bij gelijke berghoogte de landschapgeometrie niet veranderen. De schaal geeft een kam op (832,570) voor 500 m en (832,170) voor 3000 m. Zonder echte reliëfexports is een inhoudelijke contourcontrole nog onmogelijk.

## Controles en screenshots

Ruwe resultaten: `testresultaten-a1.2/`. Nieuwe beelden: `screenshots-a1.2/`: acht scenario-screenshots (vier × 1280/390) en vier mobiele focusbeelden. A1.1-bewijs blijft historisch behouden op de remote branch.

- Acht adapter-/assettests geslaagd, rechtstreeks uitgevoerd met `node overdracht/weerlab/fase-a1/test-modeladapter.mjs`. Vergelijking met de ongewijzigde kern, alle scenario’s, profielpunten, niet-muteren, neerslagfase, aflandige wind en efficiëntie nul. De `node --test`-wrapper rapporteerde hier slechts één bestandstest; daarom daarnaast de directe uitvoering gebruikt, die acht afzonderlijke tests rapporteert.
- Bestaande modeltests: 1.241 controles, 216 rastergevallen, geslaagd. Structuurcontrole, module-syntax en repositorycontrole geslaagd (114 HTML-bestanden).
- A1.2-browsermatrix geslaagd: vier scenario’s op 1280/390, touch/Enter/Space, acht lagen, identieke modelwaarden bij laag- en focuswissel, scenario heen-en-terug, echte luchtdecode op 1600 × 900, juiste wolkaanwezigheid en neerslagmarkeringen. Geen onbedoelde ontbrekende of externe verzoeken en geen paginafouten in normale scenario’s.
- Expliciete foutinjecties geslaagd: beschadigde lucht, HTTP-404 voor lucht, beschadigde wolk. Afbeelding verdwijnt met foutstatus; waarden/scenario’s blijven werken en bij wolkfout blijven neerslagmarkeringen behouden.
- Bestaande standaard-browserregressie gereproduceerd: eindigt op dezelfde favicon-404, na de interacties. Met uitsluitend de bestaande lokale 204-favicon-fixture slagen alle 20 controles, inclusief geblokkeerde opslag en verminderde beweging. Dit is geen foutloze standaardrun. Geen productiecode, gedeelde bestanden, tools of workflows aangepast voor deze testomgevingsafwijking.
- Screenshots van desktop en mobiel visueel bekeken. Bediening is leesbaar; de lege landschaponderdelen zijn zichtbaar en worden benoemd. Wolk en lucht zijn losse bruikbare componenten, maar vormen geen landschap. Geen claim dat de ontbrekende referentiekwaliteit is gehaald.

De browser vereiste uitvoering buiten de shell-sandbox omdat Chromium daar geen lokale sockets kon openen. Geen productiewijziging hiervoor. Oude fase2-testbeelden die de regressie overschreef zijn hersteld.

Niet gecontroleerd: echte toekomstige reliëf-/water-/vegetatie-exports, overeenstemming met het ontbrekende bronpanorama, fysieke telefoon, Safari en schermlezer. De rekenkern, modeladapter en productieapp zijn inhoudelijk ongewijzigd.

## Vervolg

Voer de opdrachten in `BEELDPRODUCTIE-A1.2.md` uit met een bewerkbare gelaagde master en het alsnog beschikbare originele referentiebeeld. Een beeldgenerator kan losse componenten leveren, maar heeft hier geen samenhangende, exact geregistreerde master met twee controleerbare bergcontouren geleverd. Dat resterende grafische werk is de blokkade voor visuele acceptatie; extra technische tests lossen het niet op.
