# A4b.2 ronde 2 — Amazone en Sahara

31 oktober 2026 · Claude · branch `claude/weerlab-a4b2-amazone-sahara` (bouwt voort op #298).

## Bekijken

`python3 -m http.server 8000 --directory site`, dan:

- `http://localhost:8000/aardrijkskunde/weerlab/?proef=landschap&scene=amazone`
- `http://localhost:8000/aardrijkskunde/weerlab/?proef=landschap&scene=sahara`

`scene=` is bewust een nieuwe parameter. De bestaande A4a-link (`regio=`) toont nog steeds het gematigde voorbeeld met zijn afbakening; die koppeling volgt in ronde 4.

| Scène | 1280 | 768 | 390 |
|---|---|---|---|
| Amazone | ![](screenshots/amazone-1280.webp) | [768](screenshots/amazone-768.webp) | [390](screenshots/amazone-390.webp) |
| Sahara | ![](screenshots/sahara-1280.webp) | [768](screenshots/sahara-768.webp) | [390](screenshots/sahara-390.webp) |

## Hoe het gebouwd is

Geen nieuwe app en geen kopie van de scène. De generator kreeg vier nieuwe tekenaars, die voor elke regio gelden:

| Tekenaar | Laag | Wat |
|---|---|---|
| `hoogteveld` | reliëf | Terrein als hoogtefunctie over breedte en diepte. Belichting uit de helling, nevel op afstand, korrel. Wat achter een nabijere heuvel ligt, wordt niet getekend. Naar de voorrand loopt het terrein uit tot de bodemdoorsnede, zoals in het gematigde voorbeeld. |
| `hoogteveld` | water | Water op hetzelfde terrein: rivier, meer of droog bed. Luchtspiegeling bij lage kijkhoek, lange rimpels, donkere weerspiegeling van de verre oever. |
| `hoogteveld-planten` | vegetatie | Plantvormen als vooraf getekende sprites (kroon, reus, palm, acacia, struik, pol, steen; voor ronde 3 ook naald- en berkvorm). Alleen waar zichtbaar en niet in het water; ver weg kleiner en in de nevel. |
| `procedurele-lagen` | bodem | Bodemdoorsnede zonder asset: lagen, korrel, stenen, optioneel een grondwaterband. |

De regio levert alleen een profiel in `beeld/regioscenes.mjs`: hoogtefunctie, kleuren, waterplek, plantkeuze en teksten. Het hoogteveld zelf is pure rekenkunde en daardoor zonder browser te testen.

## Inhoudelijke keuzes

**Amazone (Af, midden-Amazonië langs de Solimões).** Vlak laagland (hoogste tekenwaarde < 40, getest). Een brede, lichtbruine rivier: *wit water* vol slib. Een meer in de uiterwaarden (*várzea*) met donker water (in ronde 3 aangepast; de eerste versie was een kronkelmeer dat achter het bos verdween). Zandbanken alleen in de binnenbocht. Gesloten kronendak van altijdgroene loofbomen, enkele uitstekende reuzen, palmen en lager oeverbos langs het water, zeldzaam een bloeiende boom. Geen naaldbomen (getest). Rode, verweerde tropische bodem. Weer: losse stapelwolken, *schematisch*.

**Sahara (BWh, Fezzan).** Zandsteenplateau met steile rand en horizontale lagen, donkere woestijnvernis bovenop, losse tafelbergen, kale grindvlakte (*reg*) en een zandzee met duinen (*erg*). Een droog, vlechtend rivierdal (*wadi*) komt uit een kloof in het plateau. Geen permanent water (getest: alle water is een droog bed). Planten alleen langs het wadi: enkele acacia's, struiken en grassen (getest). Geen wolken; zon hoog rechts.

Beide regio's: koppeling met de rekenkern `geen`. Er is geen schuif die niets doet; de stuwingsregenkern rekent niet voor deze plekken. Processen hebben een status: in de Sahara zijn verdamping, neerslag, afstroming en transpiratie *zeldzaam*.

## Tests

- Nieuw `tests/regio.mjs` (5 tests, ± 1,3 s): contract en eerlijkheid (geen modelinvoer, geen schuiven, afbakening noemt "niet berekend"), Amazone (laagland, rivier over de hele breedte en het laagst, meer, geen naaldbomen, geen bomen in de rivier, dicht bos), Sahara (plateau hoger dan vlakte, duinen in de zandzee, vlakke reg, alleen droog water, acacia's alleen bij het wadi), wezenlijk verschil tussen de regio's, en het hoogteveld (vlakke voorrand, verborgen terrein achter een rand).
- Alle bestaande snelle tests groen; `structure.py` en `tools/controleer.py` groen.
- Het gematigde landschap is opnieuw byte-gelijk (21 lagen) na alle wijzigingen aan de generator.
- In de browser: beide scènes op 1280, 768 en 390 px zonder fouten, zonder externe verzoeken en zonder horizontaal scrollen (alleen de bekende ontbrekende favicon).

## Wat nog niet goed is (eerlijk)

- **Beeldkwaliteit.** Duidelijk beter dan een vlakke tekening, maar minder schilderachtig dan het gematigde landschap. Het kronendak van dichtbij is goed; de rivier is herkenbaar maar vlak. Het wadi kan nog als zandpad worden gelezen. Een geschilderde asset kan elk van deze lagen later vervangen (zie ARCHITECTUUR.md §4.1).
- **Weer.** Alleen losse wolken met het bestaande wolkbeeld. Een middagbui in de Amazone (opbollende cumulonimbus met regenschacht) vraagt een eigen tekening; volgt in ronde 4.
- **Pagina rond de scène** (ronde 4): de vaste regel "Berekend: wolkpositie en neerslag…" van de A3-proef klopt niet voor regio's; procespijlen zijn voorlopig verborgen omdat ze gematigde ankers hebben; de telefoonuitsneden (kust, dal, berg, bodem) zijn gematigd; schuiven voor temperatuur en vocht staan er nog maar sturen deze scènes niet.
- Laadtijd: elke regioscène wordt in ± 1,2–2 s in de browser opgebouwd (desktop, zonder GPU). Op een oude tablet langer. Eén keer per scène; daarna uit de cache.
