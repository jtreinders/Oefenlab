# Voorrang in de stad: kaarten bouwen en spel testen

Dit zijn de scripts waarmee de kaarten van het verkeersspel zijn gemaakt (Verkeersles en Varen op jtreinders.nl).
Ze halen open gegevens op en maken er wegen, kruisingen, hoogtes, gebouwen en bomen van.

**Alleen scripts, geen kaartgegevens.** De kaarten zijn honderden MB groot en gaan niet via GitHub. JT zet ze zelf op de server,
in `httpdocs/voorrang-in-de-stad/`. Zet dus nooit een werkmap, `.bin`, `.tif` of zip uit deze stappen in de repository.

De code van het spel staat in `site/voorrang-in-de-stad/`; zie [runtime/README.md](runtime/README.md). Die gaat bij een merge vanzelf online.
De serverkant van de live bussen en trams (`live.php`) en de lijnenlijst (`lijnen.json`) staan ter inzage in `server/`.
Die twee worden **niet** automatisch gepubliceerd: JT zet ze met de hand op de server. De uitzondering voor PHP geldt alleen voor deze live-stand.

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

## Het spel testen met de echte kaart

`proefritten/` bevat automatische ritten. Een piloot rijdt netjes een route; elke fout of botsing wijst dus meestal op een fout in het spel of de kaart.
Zet eerst een spelmap klaar **buiten** de repository, met de code uit `site/` en de kaartgegevens van de site:

```sh
mkdir -p /tmp/spel && cp -r site/voorrang-in-de-stad /tmp/spel/ && cd /tmp/spel/voorrang-in-de-stad
for f in net water wegdek gebouwen; do curl -fsSO https://jtreinders.nl/voorrang-in-de-stad/$f.bin; sleep 2; done
cd /tmp/spel && python3 -m http.server 8000 &
export SPELMAP=/tmp/spel/voorrang-in-de-stad SPEL=http://localhost:8000/voorrang-in-de-stad/
```

| Opdracht (in `proefritten/`) | Wat het test |
|---|---|
| `node verkeer.mjs g auto 1 4` | Ritten zonder beeld, in seconden klaar; `g`, `u` of `a` voor de stad |
| `node rijles.mjs g 1` | De rijlessen met instructeur |
| `node zeilles.mjs g` | De zeillessen |
| `node examen.mjs 1 3` | Het verkeersexamen op de fiets |
| `node rijd.cjs groningen 0 11 fiets,auto,sloep` | Een route in het echte spel, met Playwright |
| `node ingangen.cjs` | De drie ingangen, toetsen, een fout maken en opnieuw proberen |
| `node snelheid.cjs` | Laadtijd en rekentijd per beeld |

De eerste vier hebben alleen de `.bin`-bestanden nodig. De andere drie halen ook `kaart/`-bestanden op: download die uit dezelfde map op de site,
alleen voor het stuk waar je rijdt. Haal bestanden rustig op, want bij veel verzoeken geeft de server een wachtpagina in plaats van het bestand.
Voor Utrecht en Amsterdam zet je de bestanden in de mappen `utrecht/` en `amsterdam/`.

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

## Gerichte kaartreparaties zonder volledige herbouw

De nacontrole van 29 december na 12:45 CET omvatte alle toegestane auto- en fietsrijrichtingen: 10.156.984 rijlijnpunten en 7.900.725 kruispuntbochtpunten in de drie steden. 5.568 rijlijnpunten liepen buiten `D.blok`, verdeeld over 27 wegvakken (3 Groningen, 23 Utrecht, 1 Amsterdam) en 20 werkelijk ontbrekende 500m-blokken; geen bochtpunt liep buiten kaart. Dit zijn puntmetingen, **geen** 5.568 onafhankelijke gaten. De nieuwe broncontrole `kaart/gebied/dekking.py` controleert elk NWB-lijnsegment inclusief een veilige marge tegen het volledige blokmasker, niet slechts de eindpunten. De losse historische stadsbouwers verwachten daarom ook `dekking.py` in hun werkmap. Als een weg door de kaartgrens gaat, wordt dit bij de bronselectie gemeld; voeg de benodigde blokken toe als de route behouden moet blijven. `kaart/steden/gedeeld/randblokken_20261229.json` is de exacte lijst van te bouwen blokken, nadrukkelijk **niet** een lijst reeds aanwezige blokken.

### Eén ontbrekend renderblok

Met de originele kleine gebiedsbouwer kun je nu exact één ontbrekend blok opnieuw opbouwen rond de bestaande weggeometrie, zonder het landnet te vervangen. Kies een nieuwe werkmap buiten de repository en gebruik een geverifieerde kopie van het bestaande net. De nieuwe lidbytes komen in `uit/pak/<i>_<j>.bin`. De builder gebruikt het RD-nulpunt en de lokale gridhoek uit het bronnet; het tussentijdse net is **alleen** voor terreinberekening, geen speelbare kaart. Er verandert niets aan de bestaande bestanden.

```sh
python3 bronnen/voorrang-in-de-stad/kaart/gebied/bouw_randblok.py /tmp/waterschapsweg /tmp/live/net.bin -5 -18
```

Voor de drie steden geeft `randblokken_20261229.json` coördinaten en getroffen wegvakken. Bouw blokken één voor één of beperkt parallel met de bestaande open-data-bronnen. Een gerenderd blok is nog geen vrijgave: controleer visuele hoogtes, laagkeuze en aansluiting op de bestaande buren.

Voeg een daadwerkelijk gebouwd lid toe aan een aparte kandidaat. De overlay controleert de lokale subtegelcoördinaten, foto- en geometrieheader, bewaart alle oude leden byte-identiek en weigert een bestaand lid te overschrijven. De bestaande pakketmap hoeft voor deze gerichte stap alleen de pakketten met de toe te voegen leden en hun geregistreerde oude buren te bevatten; voor een volledige pakketcontrole is de hele kaartset nodig.

```sh
python3 bronnen/voorrang-in-de-stad/kaart/gebied/voeg_randblokken_toe.py \
  /tmp/live/net.bin /tmp/live/kaart /tmp/voorstel \
  --lid -5 -18 /tmp/waterschapsweg/uit/pak/-5_-18.bin
```

Uit de overlay komt een nieuwe `net.bin` en alleen de gewijzigde kaartpakketten. Zet in de uiteindelijke publicatie **eerst** de nieuwe kaartpakketten klaar, pas na verificatie het bijbehorende `net.bin`. Vergelijk bronhash en publicatiehash, houd terugzetmateriaal beschikbaar. Geen `.bin`-bestanden in GitHub; gebruik een gecontroleerde artifact/SFTP-route als beschikbaar, Plesk ZIP alleen als noodoplossing.

### Runtime-dekkingscontrole

Gebruik een lokaal gekopieerde, actuele `verkeer.js` en bijbehorende imports. De tool gebruikt de werkelijke `Net.lijn`, `Net.vb` en toegestane richtingen. De optionele pakketcontrole verifieert de geregistreerde blokleden in de lokale pakketten (niet de volledige visuele rendering). De tool weigert een groen resultaat als rijlijnen buiten de kaart of pakketleden ontbreken; uitkomst 1 is een bevinding, geen crash. Voor verwerking van een legacy kaart kan dit bestaande afwijkingen geven: vergelijk met de oude meting en los ze op vóór vrijgave van een nieuwe kaart.

```sh
node bronnen/voorrang-in-de-stad/kaart/steden/gedeeld/controleer-netdekking.mjs \
  /tmp/voorstel/net.bin /tmp/runtime/verkeer.js --rapport /tmp/dekking.json \
  --pakketten /tmp/volledige-kaart/kaart
```

### Controleer werkelijk gerenderde wegdekmesh na elke nieuwe artifact-bouw

Een geldige `D.blok`-catalogus bewijst nog **geen** echte wegdriehoek. Gebruik daarom `controleer-nieuwe-wegmesh.mjs` met de actuele `verkeer.js` en `uitpak.js`: hij controleert alle werkelijk nieuw gedekte auto-/fietsrijlijnpunten tegen de echte uitgepakte mesh in de nieuwe pakketten. Bij viaducten kiest hij de dichtstbijzijnde weglaag, niet automatisch het hoogste dek. Andere vlakken (bijvoorbeeld stoep) tellen niet als bewezen wegdriehoek; ontbrekende leden, ontbrekend wegdek en hoogteafwijking >0,35 m zijn blokkerende bevindingen. Dit is een technische meshcontrole, geen bewijs van verkeersrechtelijke toestemming. Voeg een gerichte `--probe` toe voor een gewijzigde bestaande rijrichting; hij meet ook alle toegestane aangrenzende bochten van die rijrichting. De oude kaartmap is optioneel voor probes in bestaande tegels. Bij een verwachte deelupdate worden alleen nieuw gedekte routepunten gemeten; resterende ongedekte, bewust nog niet uitgegeven blokken zijn apart zichtbaar in `controleer-netdekking.mjs`.

Groningen kandidaat (drie randblokken + Parkweg):

```sh
node bronnen/voorrang-in-de-stad/kaart/steden/gedeeld/controleer-nieuwe-wegmesh.mjs \
  /tmp/live/net.bin /tmp/kandidaat/net.bin /tmp/runtime/verkeer.js /tmp/runtime/uitpak.js /tmp/kandidaat/kaart \
  --oud-kaartmap /tmp/live/kaart --probe 1069:fiets:0 --verwacht-punten 616 --verwacht-probepunten 136 --rapport /tmp/mesh-groningen.json
```

Utrecht twaalf-blokken-deelkandidaat inclusief bouwplaats-uitsluiting: dezelfde commandoregel zonder Parkweg-probe/oud-kaartmap en `--verwacht-punten 3499`. De twee genoemde stagingkandidaten zijn via deze exacte tool groen. Voor een nieuw gebouwde artifact moet de tool opnieuw groen zijn; gebruik geen oude teststatus als bewijs voor nieuwe bytes.

### Parkweg, specifieke fietsrichting (Groningen)

Actuele BGT-wegdeeldata tonen dat de uitgaande fietsrijlijn op Parkweg onder het viaduct op het voetpad lag. De echte rijbaan op niveau 0 ligt iets verder links in deze rijrichting; brugdek niveau 1 blijft op 5,24 m. Voor de exacte brongeometrie wordt de rijlijnafstand van 6,15 naar 4,15 m teruggebracht, uitsluitend fietsrichting 0. Het BGT-voetpad is `G0014.5fb9dfaf3c554a6b8f143c787a273b38`, aangrenzende rijbaan niveau 0 `G0014.404f9259e4140015e053660013ac6945` en viaduct `G0014.404f925ad1da0015e053660013ac6945`. Lokale echte meshcontrole: 136 punten op één rijlijn en vijf aansluitende bochten, 19 hoogteafwijkingen >0,35 m en één zonder wegdriehoek worden nul; andere 44.260 van 44.261 toegestane Groningen-rijrichtingen zijn identiek. Geen Google- of Street View-data gebruikt. Gezichtscontrole in het spel blijft nodig.

Eerst de achterwaarts-compatibele optionele runtime-ondersteuning voor `fietsAfstand` publiceren (als veld ontbreekt is de bestaande rijlijn ongewijzigd). Pas daarna, op de actuele Groningen-bronversie, deze afzonderlijke datakandidaat genereren:

```sh
python3 bronnen/voorrang-in-de-stad/kaart/steden/gedeeld/parkweg_fietsafstand.py /tmp/live/net.bin /tmp/parkweg-net.bin
```

Het script matcht exacte geometriehash, nulpunt, naam en knopen; bij een andere bouw weigert het automatisch. Hermeet dan vóór correctie. Geen hoogteprofiel of weg-ID wordt aangepast. Voor bronherschrijving, voer deze datacorrectie na de laatste net-export (bijvoorbeeld na ring `afmaak.py` en overige netnabewerkingen) uit in aparte staging. Voor een gecombineerde randblok- en Parkweg-kandidaat kan de uitvoer van deze stap de invoer van de pakketoverlay zijn, nadat beide correcties afzonderlijk zijn getest.

### Utrecht: tijdelijke uitsluiting Hannie Schaftsingel

In de actuele 29-december-snapshot heeft het spel de NWB-lijn 601651540 (bronjaar 2025, type RB) als berijdbare weg opgenomen. De volledige 198-puntshartlijn van wegvak 6420 ligt echter buiten alle actuele BGT-wegdelen; de open luchtfoto van voorjaar 2026 toont zandig bouwterrein. Alle 1.556 rijlijnpunten van auto/fiets ontberen in het oude/nieuwe kaartbeeld een wegdriehoek. De weg is een doodlopende tak, geen noodzakelijke doorgaande verbinding. Daarom sluiten we specifiek deze tak tijdelijk uit van het auto-/fietsrouteaanbod totdat actueel wegdek en verkeersfunctie zijn aangetoond. Het landschapblok blijft echt bronmateriaal, geen fictief asfalt. `Net.bereik` vóór/na: per voertuig één begin- en één eindrichting van dit vak verwijderd, nul andere richtingen en nul via-richtingen gewijzigd. De runtime hoeft hiervoor geen nieuw veld te leren.

```sh
python3 bronnen/voorrang-in-de-stad/kaart/steden/gedeeld/bouwplaats_hannie.py /tmp/live-utrecht/net.bin /tmp/hannie-net.bin
```

Het script vereist de exacte bekende bronnet-SHA, identiteit, geometrie en doodlopende knoop; toepassing op een nieuwe publicatie is expres verboden. Controleer nieuw BGT-wegdek vóór heropenen. De twaalf-blokken-deelkandidaat (elf volledig correcte nieuwe wegdekblokken, plus echt landschapblok van de bouwplaats) heeft nu 1.078 resterende ongedekte routepunten op vier andere blokken in plaats van 4.868. Die vier zijn niet vrijgegeven: Rijksweg 2, Oudenrijn, Nieuwegein 16 en Lunetten hebben nieuwe mesh-/hoogtemismatches en vragen een breder herbouwgebied. Niet oplossen door bestaande routes blind af te vlakken of de ontbrekende blokken ongecontroleerd toe te voegen.

### Kleine offline regressies

```sh
python3 -m unittest discover -s bronnen/voorrang-in-de-stad/tests -p test_dekking.py -v
node --test bronnen/voorrang-in-de-stad/tests/test_dekking.mjs
```

De tests voeren geen downloads en geen publicaties uit; code en testbewijs horen wél in GitHub. Een nieuwe kaart moet daarnaast daadwerkelijk met de actuele spelmotor en echte kaartpakketten worden gecontroleerd.
