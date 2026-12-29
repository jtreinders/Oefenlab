# Magnusstraat V3 — onafhankelijke, read-only bronreproductie
Dit is de echte source-only bouwroute voor de eerder beoordeelde / geteste V3 scenery van #2800 (V1 #2793 afgekeurd; V2 #2797 als tussenstap). Deze bron-PR verandert geen runtime, workflow, profiel, marker of kaartdata. Geen Library-bestand, privé-bewijs, afgeleide game-mesh, atlas of mapbinary in Git. De runtime #2814 en aparte scenery-publicatieworkflow binden hun eigen exact beoordeelde runtime/basis/profile hashes. Dit bronbouwbestand is geen publicatieopdracht.

## Productie-interface (GitHub Actions read-only builder)
Gebruik linux x86_64, CPython 3.12 en Node 24, de officiële repo-decoder en -bouwdoos (beide SHA-256 vastgepind). Installeer de exact gelockte publieke wheels:
```bash
python -m pip install --require-hashes --only-binary=:all: -r requirements-v3.lock
python test_bronbouw_v3.py
python bronbouw-v3.py \
  --basis-gebouwen "$RUNNER_TEMP/legacy/gebouwen.bin" \
  --kaartmap "$RUNNER_TEMP/legacy/kaart" \
  --out "$RUNNER_TEMP/magnus-v3" \
  --report "$RUNNER_TEMP/magnus-v3-proof.json"
```
De vier vereiste originele kaartbundels heten -2_2.bin, -2_3.bin, -3_2.bin, -3_3.bin. Originele gebouwen.bin en alle vier bestanden worden vóór en na bouw op bytes/hash gecontroleerd. De bronbouwer leest geen andere kaartbundel en schrijft nooit aan inputs; geen credentials, SFTP of websitewijziging. Uitvoermap en rapport moeten nieuw zijn; rapport buiten uitvoermap. Bij succes exact twee uitvoerbestanden, geen aanvullende payload:
- `gebouwen.bin`: 1.214.158 bytes, SHA-256 `59bf37260b5f8d5a6b72e83a5c809a304fd3c80f881cba02e8cc24355c19efe4`
- `gebouwen/magnusstraat-dakatlas.webp`: 38.544 bytes, SHA-256 `a07bb5716dc3bdf251d75e3560ca13616b0a4beb024f2be7627775cb140e8ba9`

Rapport schema `magnusstraat-v3-source-build-proof-v1`, status PASS, output_files en alle broninput-/decode-/QA-hashes. Bouw bronrapport en output eerst volledig in tijdelijke map; geen payload bij afwijking. De publicatie-agent controleert opnieuw de exact goedgekeurde kandidaatbestanden, basis-net/wegdek/runtime, profiel, artifact en marker, en behoudt rollback. Geen handmatige ZIP naar httpdocs en niet via de eerdere Parkweg/randblok patchguard.

## Bronnen en licenties
De index `brondata.json` bevat originele openbare bron-URL's, herkomsthashes, licenties, beperkte bronbestanden en hun hashes. `open-geometry/` is enkel gelicenseerde **brongeometrie in tekst** (11 kleine categorie-/versiebestanden, samen 1,31 MB). Geen voor/na gebouwen.bin, geen driehoekexport van de game, geen afbeeldingen, adresnamen, bewoners, kentekens, eigendom of kadastrale grenzen. BGT-polygonen die atlasbox + 5m raken zijn in oorspronkelijke volgorde en precisie gehouden en niet versimpeld of verder afgesneden; dat voorkomt gewijzigde GEOS-ringvolgorde/triangulatie. Een enkele bronpolygoon kan hierdoor buiten de marge doorlopen. Alleen noodzakelijke bronattributen voor deze geometrie, gelimiteerde BAG-selectie, openbare NWB wegvak-ID.

- **3DBAG**, archief v20250903 en huidige v20261215 LoD2.2, © 3DBAG by tudelft3d and 3DGI, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). [Bron/licentie](https://docs.3dbag.nl/nl/copyright/). 25 geselecteerde BAG geometrieën, quantization transform, vertices en bestaande LoD2.2 polygonen; alleen hoogte/daktype/bouwjaar die de analyse nodig heeft. Brondata aangepast door selectie, niet vereenvoudigde of gefingeerde geometrie.
- **BGT / NWB**, PDOK/Kadaster/Rijkswaterstaat, CC0, exact geselecteerde openbare bronvlakken en één NWB hoofdas, zonder persoons-/eigendomsinformatie. O17's bronverschil is bewust gehandhaafd; geen niet-onderbouwde aanbouw verzonnen. De BGT erfgrens is geen perceelgrens.
- **PDOK 2026_orthoHR**, © Samenwerkingsverband Beeldmateriaal / PDOK 2026, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Exact kleine WMS bronuitsnede (145 × 120 m, 1450 × 1200 px, 10cm), URL en raw-byte SHA in `bronbouw-lock-v3.json`. Niet in Git of bronartifact. Download tijdens de read-only bronbouw, gebruik uitsluitend gemaskeerde dakatlas in uitvoer; erf-/groentinten en vormen zijn bronondersteunde grove benaderingen, geen privé-indelingen of echte gevel-/tuindetails.
- **AHN / PDOK**, CC0, 0,5 m DSM/DTM raster uit openbare WCS service, exact afgebakende bronhashes. De service heet latest; precieze opnamedatum niet vastgesteld. De vastgepinde inhoud is tweemaal exact opgehaald. Latere bronwijziging geeft expliciet FAIL, geen stilzwijgende versie-upgrade.

De wrapper vraagt uitsluitend deze drie openbare PDOK raster-URL's op met HTTPS, begrensde exacte bytes, SHA-256 en geen redirects. De oorspronkelijke rasters worden nooit gecommit of in de uitvoer opgenomen. Geen Google-afleidingen. De oorspronkelijk door Jan gewenste voortuinen blijven bron B/C benaderingen, geverifieerde geometry niveau A.

## Verificatie
Geautomatiseerd:
1. exact base gebouwen.bin, vier bronpacks, officiële decoder/bouwdoos en open geometry lock + dependency wheels;
2. drie officiële raster SHA's exact; drie Node-exporten (basisdak-/gevel-/grondmesh) **herberekend uit de geverifieerde originele bundels**, alle exacte originele exporthashes;
3. 25 BAG bronanalyses opnieuw berekend met huidige en historische LoD2.2; exact eerder geanalyseerde JSON-hash, alle oorspronkelijke dakpunten matchen, actuele archiefgeometrie IoU >0,97 en maximaal werkelijk 0,2119003 m dakhoogteverschil; geen aangetroffen legacy custom overlap;
4. V2 bronbouw exact SHA en structurele verificatie, daarna V3 bronbouw exact twee frozen kandidaatbestanden en structurele verificatie. V3 behouden 25 originele custom records, 550 bestaande daktriangles, 377 gevel-/714 muurtriangles, 25 indicatieve tuinmodules, 10.566 scene triangles, 3.495 V3 tuintriangles. Alle nieuwe scenevakken buiten BGT verkeersruimte/pand/water (minimale afstand 0,2732886 m); sierpaden geen overlap met randen/beplanting (0,0808783 m en 0,9027181 m minimaal).
5. de exacte bronbouw is tweemaal uitgevoerd met vers opgehaalde publieke rasters en dezelfde frozen source geometry; definitieve gesplitste bronindex geeft exact bytegelijke output met de eerder beoordeelde V3. `bronbouw-v3-proef.json` legt de laatste run vast. 16 fail-closed guardtests geslaagd. De afzonderlijke #2814 runtime native QA betrof **dezelfde** V3 outputhashes, geen nieuwe ongeteste dataversie.

Bij gewijzigde rasterbron, base kaart, brongeometrie, decoder, toolchain of kandidaat-sha: **stop zonder payload** (geen private bronfallback, geen hash-update om te forceren). Herontwerp bronversie en doe onafhankelijke volledige QA + rustige gebruikersreview voordat profiel/verwachte kandidaat-hash wijzigt. De wrapper biedt geen netwerk of bestandspad om buiten deze bronset te bouwen.
