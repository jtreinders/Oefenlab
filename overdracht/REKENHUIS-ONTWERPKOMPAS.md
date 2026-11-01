# Rekenhuis — ontwerpkompas

Status: **geconsolideerde bronkaart, 1 november 2026**. Dit document beschrijft bestaande besluiten en scheidt die van aanbevelingen. Het vervangt geen bronbestanden en geeft geen toestemming om de volledige catalogus grafisch te vervangen.

## 1. Primaire visuele referentie

De door de opdrachtgever goedgekeurde conceptafbeelding is [rekenhuis-goedgekeurd-concept.jpg](../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg). De ongewijzigde referentie en herkomst zijn beschreven in [REKENHUIS-VISUELE-STANDAARD.md](REKENHUIS-VISUELE-STANDAARD.md) en [visueel/LEESMIJ.md](../bronnen/rekenhuis/visueel/LEESMIJ.md). Beoordeel nieuwe ontwerpen steeds naast dit beeld. De referentie is geen direct te gebruiken spelachtergrond.

**Vastgelegd:** een kleurrijke, gedetailleerde isometrische wereld voor huis, tuin en sport. Krachtige, verzadigde kleuren; herkenbare materialen (hout, steen, stof, metaal, glas en water); gerichte lichtval, contactschaduwen, organische beplanting en leesbare objecten op tabletformaat. Geen algemene verzadigingsfilter als vervanging voor echte illustratiekwaliteit. Bediening blijft leesbaar op rustige lichte vlakken.

## 2. Kleur en materiaal

De bindende historische onderbouwing is de [visuele standaard](REKENHUIS-VISUELE-STANDAARD.md), inclusief [palet.svg](../bronnen/rekenhuis/visueel/palet.svg). Materiaalrollen (licht / basis / schaduw):

| Materiaal | Licht | Basis | Schaduw |
|---|---|---|---|
| Gras | `#83cc45` | `#58ad32` | `#337c29` |
| Bladeren | `#82bd42` | `#308937` | `#155e2c` |
| Eikenhout | `#edbd70` | `#b86e2c` | `#74411e` |
| Water | `#71e1eb` | `#129ec9` | `#096d99` |
| Terracotta | `#f2a365` | `#c35d32` | `#883c23` |

Hardcore Gaming: antraciet `#252b31`, dieprood `#bc2830`, koud wit `#eef7f5`. Neon & Cyber is **een andere collectie** en mag niet op basis van verlichte monitoren of bestandsnamen met Hardcore Gaming worden samengevoegd. De precieze Neon-paletuitwerking moet apart uit de actuele collectieconfiguratie worden bevestigd.

## 3. Stijlen, artikelen en projecten niet verwarren

**Stijlcollecties** bepalen het uiterlijk; **artikelcategorieën** bepalen het type koop-/plaatsbaar object; **projecten** zijn grotere bouwuitbreidingen. De historische ontwerpbesprekingen noemen onder meer Cozy & Nature, Hardcore Gaming, Neon & Cyber, Cute & Pastel, Urban & Street, Luxury & Modern, Fantasy & Magic, Tropical & Beach, Space & Future, Sport & Stadion en een groen-witte voetbalstijl. **Deze opsomming is een te verifiëren historisch ontwerpregister, geen bevestiging dat alle elf als actuele spelcollecties bestaan.** Controleer definitieve IDs en feitelijke beschikbaarheid in de catalogus en configuratie vóór implementatie.

De fase-4-overdracht bevestigt zestien tuinartikelen (boom, struik, bloemenperk, tuinbank, tuintafel, schommel, trampoline, vijver, fontein, tuinpad, hek, parasol, ligstoel, tuinhuisje, buitenverlichting, moestuin) en zes sportprojecten (basketbalveld, voetbalveld, tennisbaan, zwembad, skatepark, tribune). Zie [rekenhuis-fase4.md](rekenhuis-fase4.md). Nieuwe prijzen, items of spelregels volgen niet uit dit document.

## 4. Referentieregister — bestaande bestanden

| Referentie | Bron en rol | Status |
|---|---|---|
| Oorspronkelijke goedgekeurde conceptafbeelding | [rekenhuis-goedgekeurd-concept.jpg](../bronnen/rekenhuis/visueel/rekenhuis-goedgekeurd-concept.jpg) | Goedgekeurd visueel doel; geen spelasset |
| Kleur-/materiaalpalet | [palet.svg](../bronnen/rekenhuis/visueel/palet.svg) en [visuele standaard](REKENHUIS-VISUELE-STANDAARD.md) | Vastgelegde ontwerpstandaard |
| Eerste 4B-beeldproeven | [visueel/LEESMIJ.md](../bronnen/rekenhuis/visueel/LEESMIJ.md) en [4B-audit](REKENHUIS-VISUELE-STANDAARD.md) | Beperkte proef, geen volledige uitrol |
| Aangeleverde 4C-referenties | [REFERENTIES-4C.md](../bronnen/rekenhuis/visueel/REFERENTIES-4C.md) | Ongewijzigde referenties, geregistreerde hashes |
| Hardcore Gaming-bronpakket | [REFERENTIES-4C.md](../bronnen/rekenhuis/visueel/REFERENTIES-4C.md) | 38 PNG-uitsneden en zes JPG's; niet direct plaatsbare assets |
| Gedetailleerde boom, vier aanzichten | [4C-boomproef](REKENHUIS-4C-BOOMPROEF.md) en [visueel/LEESMIJ.md](../bronnen/rekenhuis/visueel/LEESMIJ.md) | Uitgewerkte proef; zie ook PR #277 |
| Winkelontwerp | [6A-5C](reken-bouw-6a-5c/ontwerp.md), PR #263 | Interface geïmplementeerd; productillustraties niet allemaal hertekend |
| Huisontwerp | [6A-5D](reken-bouw-6a-5d/ontwerp.md) | Ontwerp; eerst representatieve kamer uitwerken |
| Albumontwerp | [6A-5E](reken-bouw-6a-5e/ontwerp.md) | Ontwerp en los prototype; status live apart controleren |

## 5. Kwaliteitsachterstand en volgorde

De [4B-audit](REKENHUIS-VISUELE-STANDAARD.md) beoordeelde huis/kamers, gras, bomen, water en sport als visueel duidelijk achterblijvend bij het goedgekeurde concept. Dit zijn **historische nulmetingen**, geen nieuwe actuele scores. De 4C-boom heeft de boomkwaliteit gericht verbeterd, maar maakt de andere materialen niet automatisch gelijkwaardig. De vernieuwde winkel lost presentatie en aankoopstatus op, niet de volledige illustratiekwaliteit van alle producten.

**Aanbevolen volgende visuele ronde (nieuw voorstel, nog niet goedgekeurd als implementatie):**

1. Werk één representatieve **volledige proefkamer** uit: gevel, muur, vloer, raam, deur, meubels, licht, contactschaduwen en overgang naar tuin. Gebruik het goedgekeurde concept als meetlat.
2. Maak desktop- en mobiele screenshots naast de oorspronkelijke referentie en de bestaande versie; vraag expliciet visueel akkoord.
3. Leg herbruikbare materiaal-/assetregels vast; pas daarna andere kamers en inventaris toe.
4. Harmoniseer tuin/gras/beplanting, zwembad/water en sportobjecten op dezelfde kwaliteitslat.
5. Werk overige stijlcollecties pas uit nadat hun historische status, IDs en bronmateriaal zijn geverifieerd.

## 6. Openstaande verificaties

- Welke van de elf historisch genoemde stijlcollecties zijn formeel vastgesteld en welke hebben werkelijk actieve catalogusitems? Controleer in actuele broncode, niet op basis van de naam in een chat.
- Welke aanvullende oorspronkelijke referentiebeelden buiten het 4C-register zijn nog elders in de repository vastgelegd?
- Zijn de 4C-boomartefacten slechts kandidaat via `?boomkandidaat=1` of inmiddels standaard? Controleer de actuele runtime vóór volgende wijziging.
- Zijn latere huis-/albumimplementaties op main gekomen? De documenten uit oktober beschrijven de status ten tijde van hun opstelling, niet noodzakelijk die van vandaag.

**Wijzigingsregel:** geen prijzen, opslag, economie, aankopen, artikel-IDs, plaatsingsankers, Rekenlab-generatoren of actieve leerlinggegevens aanpassen bij uitsluitend grafische werkzaamheden. Werk met afzonderlijke PR's en controleer samenloop met andere ontwikkelaars.
