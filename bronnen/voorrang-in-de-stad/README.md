# Voorrang in de stad: kaarten bouwen

Dit zijn de scripts waarmee de kaarten van het verkeersspel zijn gemaakt (Verkeersles en Varen op jtreinders.nl).
Ze halen open gegevens op en maken er wegen, kruisingen, hoogtes, gebouwen en bomen van.

**Alleen scripts, geen kaartgegevens.** De kaarten zijn honderden MB groot en gaan niet via GitHub. JT zet ze zelf op de server,
in `httpdocs/voorrang-in-de-stad/`. Zet dus nooit een werkmap, `.bin`, `.tif` of zip uit deze stappen in de repository.

De code van het spel zelf staat ook niet in deze repository. Die is wel te lezen op de site:
`https://jtreinders.nl/voorrang-in-de-stad/` met `app.js`, `verkeer.js`, `beeld.js` en `uitpak.js`.

## Snel beginnen: een klein gebied

`kaart/gebied/` bouwt een klein gebied in een keer. Getest op 29-12-2026 in een lege omgeving: zes blokken in Zuidhorn
in ongeveer 80 seconden (4 kernen). Daarna is er in het spel mee gereden.

```sh
pip install numpy opencv-python-headless shapely mapbox_earcut pyproj scipy
python3 bronnen/voorrang-in-de-stad/kaart/gebied/bouw.py /tmp/werk                      # Zuidhorn
python3 bronnen/voorrang-in-de-stad/kaart/gebied/bouw.py /tmp/ander 136000 455000 2 2   # RD-hoek linksonder, 2 x 2 blokken
```

- Gebruikt: Python 3.13, numpy 2.5, OpenCV 5.1, shapely 2.2, mapbox_earcut 2.1. Er is internet nodig.
- Kies een werkmap **buiten** de repository. Reken op ongeveer 30 MB per blok van 500 x 500 m.
- Stopt het halverwege, start dan dezelfde opdracht opnieuw. Wat klaar is, wordt overgeslagen. Per stap staat er een `.log` in de werkmap.
- De bordenlijst van NDW geeft soms een paar minuten foutcode 502. Later opnieuw proberen helpt.

De uitkomst staat in `<werkmap>/uit`: `net.bin`, `wegdek.bin`, `gebouwen.bin` en `kaart/`.
Bekijk hem door die vier in de map `proef/` van een lokale kopie van het spel te zetten en `index.html#proef` te openen.
De rondes van `#proef` staan vast in `app.js` (`STEDEN.proef`) en horen bij Zuidhorn. Voor een ander gebied pas je die aan,
anders vindt het spel geen route en start het niet.

**Wat deze korte route niet maakt:** vaarwater, belijning en wegwijzers van rijkswegen, verkeersdrukte, trams, buurtnamen en
herkenbare gebouwen. Lantaarns zijn deels geschat. Verkeerslichten blijven leeg, omdat elke gemeente die anders aanbiedt;
zet ze zelf als GeoJSON in `osm/g_Verkeerslichten.json` (uitleg in `lagen.py`).

### De stappen

| Script | Wat het doet |
|---|---|
| `haal.py`, `veg.py` | Per blok: BGT, hoogtes (AHN), gebouwen (3DBAG), luchtfoto, bomen |
| `lagen.py` | Wegen (NWB), verkeersborden (NDW), maximumsnelheden (Rijkswaterstaat) |
| `net.py`, `bordcode.py` | Wegennet, kruisingen, voorrang en borden |
| `lamp.py`, `snelheid.py`, `limiet.py` | Lantaarns en maximumsnelheden; schrijft `net.bin` |
| `hoogte.py`, `z.py` | Terrein op 1 m en de hoogte van elke weg, met bruggen en tunnels |
| `blok3.py` | Tekent elk blok: vlakken, gebouwen, bomen, foto |
| `pak.py`, `bundel.py` | Maakt de blokken klein en zet er vier in een bestand van 1 x 1 km |

## De steden

`kaart/steden/` bevat de scripts waarmee Groningen, Utrecht en Amsterdam echt zijn gebouwd. **Zie ze als werkarchief:**
ze zijn stap voor stap gedraaid en als geheel niet opnieuw getest. Er zitten vaste paden in, zoals `/home/claude/gr` en `/tmp/kijk`,
en sommige stappen gebruiken tussenbestanden van een eerdere stap. Neem over wat je nodig hebt en test dat eerst op een klein gebied.

| Map | Inhoud | Stond in |
|---|---|---|
| `groningen/`, `utrecht/`, `amsterdam/` | Eigen gebied, bronnen en uitzonderingen per stad. `groningen/maken.sh` geeft de volgorde | `/home/claude/gr`, `ut2`, `ams` |
| `groningen-ring/` | 5 km rondom Groningen (1200 blokken), in delen zodat het in 15 GB geheugen past | `/home/claude/ring` |
| `hoogtes/` | Betere hoogtes bij viaducten en knooppunten; `hoogtest.py` zoekt sprongen en steile wegen | `/tmp/kijk` en de stadsmap |
| `gedeeld/` | Rijkswegen en wegwijzers, drukte, scholen, rijstroken, bruggen, bomen uit het water | `/tmp/kijk` |
| `gebouwen/` | Herkenbare gebouwen: `bouwsel.py` en `pandbouw.py` zijn de bouwdoos | `/tmp/kijk` en `/tmp/kijk/geb` |

De volgorde bij de ring van Groningen:

1. Ophalen: `haalring.py` (gebruikt `haal_basis.py`, daar `haal.py` genoemd), `haalhoogte2.py`, `extra.py`, `snelh.py`, `signaal.py`, `plaats_osm.py`, `osmlaag.py`, `vaarhaal.py`.
2. Net en hoogte: `net.py`, `snelheid.py`, `lamp.py`, `hoogte.py`, `zr.py`, `water.py groningen`.
3. Blokken: `bouw.py` (roept `deel.py` en `blok3.py` aan), dan `pak.py`, `bundel.py` en `gedeeld/droog.py <kaart> schrijf`.
4. Afmaken: `afmaak.py` (schrijft `net.bin`), `drukte_r.py schrijf`, `wegdek_r.py`, `stationsweg.py`, `banen_r.py schrijf`, `bordweg.py` en `gedeeld/brug.py`.

Na elke nieuwe `net.bin` draai je stap 4 opnieuw.

## Wat je moet weten over de bestanden

- Coordinaten zijn RD (EPSG:28992) ten opzichte van een nulpunt per stad. Groningen: 233500, 582500. Utrecht: 136500, 455500. Amsterdam: 121500, 487000.
- `net.bin` en `wegdek.bin` zijn JSON met gzip. In `net.bin` staan `knopen`, `wegen`, `borden`, `blok` (welke kaartblokken er zijn), `buurt` en `school`.
- Bij een weg: `a` en `b` zijn de knopen, `n` de naam, `t` de soort, `w` de breedte in meters, `p` de lijn in decimeters, `sn` de maximumsnelheid. De rest staat in `net.py`.
- `kaart/<i>_<j>.bin` bevat hoogstens vier blokken; `bundel.py` laat de indeling zien.

## Afspraken

- Alleen open gegevens. Geen Google Maps of Street View, geen kentekens, geen namen van bewoners en geen woonhuizen van personen namaken.
- Houd de bronvermelding in het spel bij als je een bron toevoegt.
- Maak je een zip voor JT, geef elk bestand dan leesrechten `0644`. Met Pythons `writestr(naam, ...)` wordt het `0600` en dan weigert de server het bestand (fout 403).
- Verdeel ophalen over een paar verzoeken tegelijk en gebruik een algemene User-Agent, zonder naam of e-mailadres.

## Bronnen

| Gegevens | Bron | Licentie |
|---|---|---|
| Wegdelen, water, groen, palen (BGT); wegen en vaarwegen (NWB); hoogtes (AHN) | PDOK | CC0 1.0 |
| Gebouwen | 3DBAG, 3D geoinformation (TU Delft) en 3DGI | CC BY 4.0 |
| Luchtfoto | Beeldmateriaal.nl, via PDOK | CC BY 4.0 |
| Verkeersborden | NDW | open data |
| Maximumsnelheden, oversteekplaatsen, wegwijzers | Rijkswaterstaat | publiek domein |
| Belijning en portalen van rijkswegen, vaarborden | Rijkswaterstaat, Geografische Areaalregistratie | CC0 1.0 |
| Verkeersdrukte | Rijkswaterstaat, INWEVA 2025 | open data |
| Rijstroken, bruglagen, scholen, plaatsnamen | OpenStreetMap-bijdragers | ODbL 1.0 |
| Bomen, lichtmasten, verkeerslichten | gemeenten Groningen, Utrecht en Amsterdam, provincie Utrecht | CC BY 4.0, publiek domein of open data |
