# Magnusstraat Gravenburg — V2 proef, niet publiceren

> Historische stijlproef; voor volledig onafhankelijke productiebronreproductie zonder private inputs: [BRONBOUW-V3.md](BRONBOUW-V3.md).
Vervolg na de afgekeurde eerste proef #2793. Volg de afzonderlijke Omgevingsstandaard #2796 en uitvoeringsissue #2791. De eerste versie verving goede raam-/deurdetails door te kale gevels en mag niet live.

## Voorstel
- Behoud de oorspronkelijk gerenderde gevel- (377) en muurtriangles (714), materialen, kleuren, UV, deuren/vensters en 25 bestaande custom records. 25 BAG-volumes gecontroleerd met 3DBAG v20250903 en v20261215 LoD2.2 (CC BY 4.0, © 3DBAG by tudelft3d and 3DGI); maximaal 0,21 m dakhoogteverschil, geen reden om de passende originele gebouwgeometrie te vervangen.
- 550 **exacte originele** daktriangles opnieuw getextureerd met een bron-gemaskerde PDOK/Beeldmateriaal 2026_orthoHR dakatlas (CC BY 4.0, © Samenwerkingsverband Beeldmateriaal 2026). Bestaande dakranden blijven exact aansluiten op gevels. Originele roof triangles blijven ook in de ground-ray test aanwezig, alleen onzichtbaar. Normale, bestaande eigen-gebouwmaskering ongewijzigd. Vier roof-only LOD-groepen, één gedeelde atlas/material, kleurfallback bij 404.
- Voeg 486 m² gras, 829 m² gedempte bestratingskleur en 889 m² neutrale erfondergrond buiten de BGT pand-, weg-, voet-/fietspad-, water- en brugpolygoon toe. PDOK 2026 kleur plus BGT erfgrens ondersteunen grove oppervlakcategorieën, geen garantie van exact tegelmateriaal. Onbekend/shaduw wordt een neutrale illustratieve erfondergrond; geen nieuwe weg of privé-objecten. Aaneengesloten gebieden, geen checkerboard. Plaats 37 lage illustratieve groenclusters uitsluitend op waargenomen groen + AHN DSM-DTM (0,5 m, latest service; precieze opnamedatum niet vastgesteld; CC0) lage vegetatiehoogteproxy .30–1.6 m, buiten bestaande bomen. 12/13 gemeentebomen binnen atlasbox reeds exact aanwezig; één registerboom niet toegevoegd wegens tegenstrijdige bronhoogte en nabij fietspad. Geen Google-beelden of afleidingen, geen gezichten/kentekens.
- Geen wijziging in net.bin, wegdek.bin, tegelpakketten, verkeersfysica, examen, OV, of publiek raster. Overlay mag geen echte rij-/looproute blokkeren. 7071 scene triangles, extra gebouwen.bin 118768 B + atlas 38544 B. Geen nieuw decor in andere kaart.
- Bewijsniveaus A/B/C in het manifest; labels onderscheiden feitelijke geometry/positie van indicatieve bronkleur/illustratieve plantvorm.

## Reproduceerbaar (niet live)
Python requirements in dit pakket; originele bouwdoos uit kaart/steden/gebouwen/bouwsel.py. Gebruik de exact beoordeelde oude gebouwen.bin (SHA d78daed82e9fb9d6fd57bf4c054b8490f2ae04617f8c6607c889acdf7600c36c) en het private bronbewijs met inputhashes. De oude kaartpakketten blijven buiten Git.
```bash
node export-mesh.mjs /pad/kaart /work/source/base-mesh.json
node export-ground.mjs /pad/kaart /work/source/ground-mesh.json
python bouw-v2.py --work /work --base-gebouwen /pad/gebouwen.bin --out /work/staged-v2
python verify-v2.py --work /work --base-gebouwen /pad/gebouwen.bin --out /work/staged-v2
```
De onafhankelijke structurele controle vindt 550 exact oorspronkelijke roof triangles, alle 25 oorspronkelijke custom records, buffers geldig, alle nieuwe scenery buiten bronpanden/water/wegen, minimaal 0,273 m afstand, gevel-/muurtriangles onaangetast. Native street-camera QA in aparte testbijlage (zie proefstatus hieronder).
 
## Vrijgave
Nog niet visueel goedgekeurd noch gepubliceerd. Gebruik **niet** de specifieke oudere Parkweg/randblok workflow #2770. Wacht op expliciete review, aparte bewaakte scenery-only artifactpublicatie; atlas eerst, backwards-compatible runtime (uitsluitend na andere kaartrelease), dan gebouwen.bin als laatste, elk met SHA guards en rollback. Bij gewijzigde basis stop/herbouw. Exacte kandidaat runtime hashes en manifest moeten overeenkomen; geen mapbinaries/atlas in Git. Publieke credits blijven gehandhaafd; voeg expliciet 2026 atlascredits aan publicatie toe. Bij terugrol oude gebouwen.bin als eerste, renderer volgend (alleen als live nieuwe hashes exact kloppen).
