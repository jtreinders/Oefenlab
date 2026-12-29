# Magnusstraat Gravenburg — scenery-proef, niet gepubliceerd

25 daadwerkelijke bestaande BAG-panden opnieuw gemodelleerd (24 oorspronkelijke
selectie plus aangrenzende 0014100010924718 om de gedeelde wand volledig te
behouden); niet 25 ontbrekende of voorheen foutieve gebouwen. 4 gezamenlijke
LOD-clusters, 2.257 driehoeken, 92 **illustratieve** gevel-elementen. Bouwjaar
en woningtypologie bepalen een rustige benadering. Geen gelicenseerd straatbeeld
beschikbaar, raamposities/gevelmateriaal/-kleur zijn nadrukkelijk geen gemeten
werkelijkheid. Geen kentekens, huisnummers of private tuinobjecten toegevoegd.

## Bron-evidence en meting

- Actueel 3DBAG v20261215 LoD2.2 (AHN6/2025) versus 3DBAG archive v20250903
  gebruikt door oude kaart, behoud oude lokale maaiveld-offset. Alle 25 oude
  bronroofdakvertices matchen het echte oude kaartmesh binnen 2cm; offset
  blijft <0,004m. Werkelijke bronhoogtes veranderen grotendeels 0–0,21m,
  binnen/beneden de onzekerheid van de bron; geen claim van fysieke verbouwing.
  24/25 nieuwe geometrieën hebben BGT footprint IoU .997–1; O17 .69.
- O17: actuele 3DBAG footprint 76,23m² vs BGT 110,48m². 34,26m² aanvullende
  BGT-vlak heeft in AHN 0,5m raster binnen 0,5m ingekorte kern 86 DSM-pixels:
  median 0,667m NAP; 77 valide DTM-pixels median 0,656m NAP.
  Luchtfoto toont lichtgrijs oppervlak, geen bewezen hoogtevolume, dus **geen**
  nieuw bijgebouw gefantaseerd.
- Geselecteerde 25 bronvolumes opnieuw gebouwd met actuele dakvlakken,
  gevels en bouwlagen. 25/25 gecodeerde roofmesh IoU met actuele bron >=0,99860;
  max dakhoogte-quantisatieafwijking 0,00490m. Werkelijke runtime footprintfilter
  verwijdert exact 1.641 oude geselecteerde driehoeken, nul gemist en nul
  extra andere driehoeken. Oorspronkelijke 25 andere custom-gebouwrecords
  volledig structureel byte-equivalent na decompressie; 4 nieuwe groepsrecords.
- 6 aparte publieke onderdelen (rijbaan, klinkers, fiets, stoep, groen, water)
  onafhankelijk gemeten al 99,37–99,99% correcte klasse/ligging. Gecontroleerd
  intact, geen nieuwe bouwclaim. Geen wijziging aan net.bin, wegdek.bin,
  kaartpakketten, markering, verkeer/hoogtes of water.
- Roof-only kaartatlas 1450×1200 (~6,6 MiB RGBA / ~9 MiB inclusief mipmaps),
  38.578 bytes WebP; uitsluitend echte gelicenseerde PDOK dakpixels binnen
  LoD2.2 dakvlakken, andere pixels neutraal gemaskeerd. Geen Google-beelden,
  tracing, screenshots of gevelopbouw uit Google gebruikt. © 3DBAG by
  tudelft3d and 3DGI, CC BY 4.0, [license](https://docs.3dbag.nl/en/copyright/);
  Samenwerkingsverband Beeldmateriaal / PDOK 2026_orthoHR, CC BY 4.0,
  [bron](https://service.pdok.nl/hwh/luchtfotorgb/wms/v1_0?request=GetCapabilities&service=WMS).
  BGT CC0. Bestaande spelbronvermelding bevat 3DBAG en Beeldmateriaal; update
  bij vrijgave met expliciete atlas/crop/mask credit.
- Optionele renderer ondersteunt één gedeeld atlas-material/texture voor
  clusters, LOD-referentietelling en dispose; bij ontbrekende texture blijft
  per dakvlak bron-ortho-median kleurfallback. Geen app/beeld/verkeer-wijziging.
  Oude gebouwen hebben geen foto metadata en gebruiken bestaande materialen.

## Gefaseerde publicatie — geen handmatige Plesk upload

**Dit is een kandidaatpakket, niet de release.** De bestaande #2770
Groningen kaartpatch bewaakt specifiek Parkweg + 3 randblokken; gebruik
die route niet voor scenery. Hou de huidige gecombineerde runtime fingerprint
ongemoeid totdat Zuidhorn/Groningen patch klaar en gecontroleerd zijn.
Daarna aparte reviewed scenery-only route/workflow en root-toestemming:
- verwacht exacte oude gebouwen.bin SHA256 d78daed82e9fb9d6fd57bf4c054b8490f2ae04617f8c6607c889acdf7600c36c;
  de exacte huidige renderer SHA en alle bron/hashcontrole staan in MANIFEST.
- nieuwe atlas als nieuw pad eerst klaarzetten en hash/HTTP testen; compatible
  renderer optioneel daarna (oude data blijft functioneren); pas dan exact
  gevalideerde nieuwe gebouwen.bin nadat alle voorgaande bytes kloppen.
  Nooit net.bin / kaartbundels / wegdek / water / andere gebouwen overschrijven.
- Controleer twee domeinen, asset hash, broncredit, echte WebGL-route
  voor/na en fallback bij onbeschikbare texture, LOD/unload, bestaande gebouwen.
  Bij onverwachte oude hashes blokkeren, niet achteraf manifest aanpassen.
- Rollback alleen bij gecontroleerde identieke huidige kandidaat-hashes,
  eerst oude gebouwen.bin, renderer terug indien nodig; atlas kan ongebruikt
  blijven. Rollbackbestanden staan apart, nooit onbewust publiceren.
- Geen binaire data in GitHub; broncode, tests en selectie in eigen branche.
  Kandidaatdata via gecontroleerd artifact/SFTP zodra aparte releaseguard af is.

Bouwmeting: van opdrachtstart circa 16:16 CET tot eerste complete 25-volume
staging circa 16:27 CET ~11 minuten; dit is één geautomatiseerde cohortproef,
geen bewijs dat 25 handmatig gedetailleerde/gevelgeverifieerde panden of
volledige omgevingen per uur duurzaam haalbaar zijn. Native voor/na-rit
en visuele/LOD/fallback controle volgen apart; daadwerkelijke totale tijd
registreren na volledige QA. Volledige bron- en hashinformatie in MANIFEST.

## Reproduceerbaar bronpakket / volgende wijk

Bronbestanden blijven buiten GitHub (Library bronbewijs en versiegebonden
open API's). Gebruik enkel geselecteerde/pas noodzakelijke gegevens, geen
volledige landelijke bestanden. Maak een eigen work-directory met
`pand-selectie-25.json`, `NWB-wegvakken.geojson`, de actuele en historische
tight API responses onder `source/3dbag-tight-current.json` en
`source/3dbag-tight-archive.json`, `source/roof-ortho-2026.jpg` (1450×1200),
en `source/base-mesh.json` uit de werkelijke vier bestaande kaartbundels.
De versiegebonden bron-URLs en SHA256's staan in proefmanifest.json. Voor
partijwandcontrole zijn de tight responses inclusief aangrenzende panden
nodig; het Library bronbewijs archiveert alleen de 25 gekozen features (geen
volledige bronrespons). Herhaal bronfetch in de exacte bbox; géén Google
afgeleide modellen/teksturen. Python requirements in requirements.txt
(gecontroleerde versies in deze proef).

```sh
SRC=bronnen/voorrang-in-de-stad/omgeving/magnusstraat
WORK=/pad/naar/werkmap
BASE=/pad/naar/geverifieerde-live/gebouwen.bin
BEFORE=/pad/naar/geverifieerde-live
python -m venv .venv
. .venv/bin/activate
pip install -r "$SRC/requirements.txt"
node "$SRC/export-mesh.mjs" "$BEFORE/kaart" "$WORK/source/base-mesh.json"
python "$SRC/analyse_panden.py" --work "$WORK" --base-gebouwen "$BASE"
python "$SRC/mask_test.py" --work "$WORK"
python "$SRC/bouw_magnusstraat.py" --work "$WORK" --base-gebouwen "$BASE"
python "$SRC/verify_stage.py" --work "$WORK" --base-gebouwen "$BASE" \
  --before-map-dir "$BEFORE" --renderer-before /pad/naar/oude/gebouwen.js \
  --renderer-after site/voorrang-in-de-stad/gebouwen.js
```

Herhaal alle QA op de werkelijke kandidaat; bepaal per nieuwe wijk exact
RD-origin, bbox, route/NWB-ID, eerste bronhash, BAG-ID selectie en huidige/
historische 3DBAG-source. De eerste proof is bewust strikt aan één snapshot/
gebied gebonden; verander guard niet stilzwijgend. Behandel geveltypologie
per nieuw gebied apart; claim zonder gelicenseerd straatbeeld geen exacte
geveldetails. PAS GEEN productiekaarten direct aan.

De lokale geparametriseerde bronkopie is opnieuw getest en levert exact dezelfde
SHA256 voor gebouwen.bin (426f8340dab208a059dfa4b009637fd6ebae187f5a65a1b0547ca9c14a67f9ba)
en atlas (3250df1dfa808ac08e029e5b9e399e7e0b592e008421f96112a3217b3227dc2e)
als het apart gecontroleerde kandidaatbestand. Native 25 after en 404
fallback zijn beide geslaagd (734,583m /106,3167s /8 wegvakken/220 samples,
13 unieke frames, nul JS-errors; 404 alleen expliciet geïnjecteerde atlas).
Bij de gewone after exact één atlasrequest; 28 andere bestanden hash-identiek.

## Afzonderlijke QA en artefact

Definitieve native voor/na: identieke route (5 Magnusstraat-vakken plus 3
verbindingsvakken), 734,583 m, 106,3167 gesimuleerde s, 220 steekproeven, 13
gelijke cameramomenten, geen JS-errors of ontbrekende assets. 6/13 beelden
gewijzigd, andere checkpoints identiek. Werkelijke runtime proef wandtijd
16,73s vóór, 17,97s na, 18,09s met expliciete atlas-404 fallback. Dit is batch
physics met sampled WebGL, **geen** echte realtime FPS-/telefoontest.
De 404 proef behield exact fysieke route en vaste daktoon, één bewust
geïnjecteerde ontbrekende atlas, geen overige fouten.
Gecontroleerde artefact ZIP SHA256
08468c709c695b70cabb85575dcf1288148cf1a74671d96022fad6341a650380
(kandidaat + rollback afzonderlijk, niet voor handmatig uitpakken).
Bronbewijs ZIP SHA256
ad755bc68666f172581e52a0c2ad6375238bb18ba5e294ea6d8be5a5f8ddacce.
De ZIPs staan buiten GitHub. Deze draft bevat uitsluitend broncode, openbare
selectie en compacte bewijscijfers; geen kaartbinair bestand of atlas.

Native LOD-diagnose geslaagd: bij naderen 4/4 groepen geladen, één gedeelde materiaal- en texture-UUID, één atlasrequest. Diagnostisch ver weg 4/4 unloaded en exact één materiaal- en één texture-dispose-event; terug 4/4 geladen met nieuw gedeeld materiaal/texture, browsercache hergebruikt de atlas (totaal één request), nul JS/missing. Zie lod-diagnose.json. Dit is geen physics/FPS-meting.
