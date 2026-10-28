# Weerlab A2 — integratie ter beoordeling, 28 oktober 2026

**Vervolg:** [A2.1: bijgewerkte illustratie, compacte proefroute en nieuwe controles](../fase-a2.1/LEESMIJ.md). Hieronder blijft de oorspronkelijke A2-overdracht als historische stand behouden.

Gebaseerd op actuele main `612d67d` (merge PR #262). Geen merge of publicatie uitgevoerd.

## Bekijken

Start vanuit de repository `python3 -m http.server 8000 --directory site`.
- Gewoon: `http://localhost:8000/aardrijkskunde/weerlab/`
- Proef: `http://localhost:8000/aardrijkskunde/weerlab/?proef=landschap`

De gewone versie blijft standaard. De proef start met lage berg/droog, heeft vier modelscenario's en gebruikt dezelfde berekening voor illustratie, doorsnede, tekst en didactisch paneel. Proefkeuzes overschrijven `weerlab_v1` niet. De bestaande tabbladen, zeven uitlegstappen, onderdelen, laagkeuzes, pauzeren, schuif en windbediening blijven werken. Oefenen, Gevorderd en Verdieping bestonden nog niet in productie en zijn niet toegevoegd.

## Oud en nieuw

| Onderdeel | Gewone versie | Landschapsproef |
| --- | --- | --- |
| Landschap | Toegankelijke interactieve SVG-doorsnede | A1.3 schilderwerk boven dezelfde interactieve doorsnede |
| Berekening | Bestaande thermodynamica | Exact dezelfde `simuleer`-uitkomst; kern ongewijzigd |
| Hoogte | 0–3000 m, stappen 100 m | Alle bestaande instellingen behouden; passende illustratie alleen bij 500/3000 m |
| Tussenhoogte/Uitleg | Modeldoorsnede | Zichtbare melding en modeldoorsnede; geen verkeerd hoogtebeeld |
| Weer | Modelgestuurde SVG | Losse wolk-, regen- en sneeuwassets op modelpunten |
| Bediening | Bestaande functies | Vier scenario's, acht illustratielagen, mobiele focus erbij |
| Opslag | Bestaand `weerlab_v1` | Leest gewone instellingen, schrijft proefkeuzes niet terug |

De weerlaag gebruikt uitsluitend `c > 0 || regen > 0` voor wolken en `regen > 0` plus pakkettemperatuur voor regen/sneeuw. Wolkomvang en grafische offsets zijn schematisch. Geen sneeuwvoorraad, omgevingstemperatuur of hydrologische uitkomst verzonnen. De illustratie wijzigt de kern niet. Aflandige wind blijft mogelijk en wordt opnieuw berekend; regen/wolken blijven aan de berekende kant.

## Bestanden en herkomst

- `bronnen/weerlab/beeld/assets/`: de twaalf ongewijzigde WebP-exports uit A1.3, samen circa 728 KiB. De oorspronkelijke bronnen, masters en herkomstmanifesten blijven in `../fase-a1/assets/`; geen referentiebeelden of externe voorbeelden naar de website gekopieerd.
- `beeld/assets.mjs` en `beeld/modeladapter.mjs`: A1.3-contract en adapter overgenomen, alleen import-/assetpaden aangepast.
- `beeld/illustratie.mjs`: integratierenderer, laagkeuzes, modelankers, mobiele focus en zichtbare foutafhandeling.
- `app.mjs`, `index.html`, `style.css`: expliciete URL-proefmodus, aansluiting op bestaande toestand en gedeelde Oefenlab-vormgeving. Geen wijziging aan gedeelde bestanden, homepage, workflows of hosting.
- `build.py`, `tests/structure.py`: lokale assets meenemen en bron/publicatiekopie inclusief binaire assets controleren.
- `tests/illustratie.mjs`, `tests/proef-browser.py`: adapterregressie en browsermatrix.

## Technische controle

- 1.241 kerncontroles / 216 rastergevallen geslaagd (`model.txt`).
- Acht adaptertests geslaagd (`adapter.txt`), inclusief aflandig, efficiëntie nul en niet muteren van modelwaarden.
- Structuur, module-syntax, bron/site-pariteit en repositorycontrole geslaagd.
- Bestaande browserregressie: alle appcontroles geslaagd met de eerder gebruikte fixture die alleen `/favicon.ico` met 204 beantwoordt (`regressie.json`, `regressie-fixture.txt`). De ongewijzigde standaardserver blijft op de al bekende ontbrekende site-favicon falen (`regressie-standaard.txt`). Dit is geen nieuwe appfout.
- Nieuwe Chromium-matrix: 1280, 768 en 390 px; vier scenario's, modelankers exact vergeleken met kern, hoogtevarianten, vochtwissel zonder landschapwissel, acht lagen, weerlaagbediening, windomkering, tussenhoogte, toetsenbord, zeven uitlegstappen, geen horizontale overloop, behoud gewone opslag, geblokkeerde opslag, reduced motion en ontbrekende sneeuwasset. Geen externe verzoeken, onverwachte ontbrekende bestanden of console-/scriptfouten in de normale matrix. Favicon gebruikt dezelfde fixture. Resultaat: `browser-resultaten.json`.
- Geen hele-site browserronde uitgevoerd; alle gewijzigde Weerlab-routes en relevante appregressies zijn lokaal gecontroleerd. Geen fysieke apparaten, Safari of echte schermlezer getest.

## Visuele controle en resterende verbeteringen

De primaire referentie is inmiddels aanwezig in `../referenties/wide_high_resolution_illustrated_landscape_scene.png`. De melding 'ontbreekt' in A1.3 is achterhaald. Referentie, A1.3-scène en alle vier A2-scènes zijn visueel bekeken; desktop-/mobiele pagina's en mobiele bergfocus eveneens.

De integratie bewaart A1.3-illustratiekwaliteit en registratie. De lichte Oefenlab-interface gebruikt bestaande fonts, variabelen en knoppen. Waarden en beperkingen staan als leesbare HTML buiten de afbeelding; de bestaande onderdelenlijst blijft de toegankelijke ingang. Illustratie is stilstaand, modelpijlen blijven pauzeerbaar en respecteren reduced motion. Op mobiel is er een overzicht plus kust/dal/berg/bodemfocus.

**Nog geen volledige visuele acceptatie:** het brede rivierdal en de natuurlijke dieptewerking uit de referentie zijn nog niet bereikt. De scherpe overgang van de rechthoekige zee/kustlaag, het water op de steile helling, de relatief grote bodemstrook en kleine regen-/sneeuwsymbolen blijven zichtbaar uit A1.3. Ook één wolk op de hoogste condensatiepositie toont geen volledige wolkenzone; de modeldoorsnede laat die wel zien. Een besneeuwde berg als permanente decoratie is bewust niet toegevoegd: er is geen berekende sneeuwvoorraad.

Vervolgpunten vóór een standaardvervanging:
1. Kustmonding en rivierdal natuurlijker schilderen zonder registratie of dalende talweg te verliezen.
2. Leesbaarheid neerslag op digibordafstand verbeteren; wolkenzone op modelintervallen uitwerken.
3. Extra echte hoogtevarianten of een gevalideerde continue landschapsrenderer ontwikkelen. Nu geen schijnnauwkeurige vervorming van 500/3000 m.
4. Didactische hotspots/pijlen rechtstreeks in de illustratie integreren. Nu bewust de bestaande interactieve doorsnede eronder behouden; dit maakt de pagina langer.
5. Verdere mobiele compositie, fysieke tablet/telefoon, Safari en schermlezer beoordelen.
6. Opdrachtgever beoordeelt onderstaande beelden en bepaalt welke illustratieverbeteringen nodig zijn. A2 blijft een afzonderlijke proef, geen automatische publicatie.

## Screenshots

Volledige pagina's en afzonderlijke scènes van laag-droog, hoog-droog, laag-vochtig, hoog-vochtig op **1280 en 390 px** staan in deze map. `oud-1280.png` en `oud-390.png` tonen de bestaande versie. `focus-*-390.png` toont de vier mobiele uitsneden.

| Situatie | Desktop | Mobiel |
| --- | --- | --- |
| Laag/droog | [1280](laag-droog-1280.png) | [390](laag-droog-390.png) |
| Hoog/droog | [1280](hoog-droog-1280.png) | [390](hoog-droog-390.png) |
| Laag/vochtig | [1280](laag-vochtig-1280.png) | [390](laag-vochtig-390.png) |
| Hoog/vochtig | [1280](hoog-vochtig-1280.png) | [390](hoog-vochtig-390.png) |
