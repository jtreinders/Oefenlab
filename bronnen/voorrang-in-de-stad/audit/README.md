# Routeaudit Verkeersles — echte engine, gecontroleerde waarnemingen

Doel: een herhaalbare kleine werkronde voor #2771. Een daadwerkelijke route van vijf tot tien bestaande wegdelen met foto-/bronvergelijking, zonder positioneren op losse punten als "gereden" te tellen. De harness verandert geen gameplay, referentielab, live site of publicatieworkflow.

## Wat de harness doet
1. Open de echte index.html/app.js van een **lokale, onveranderde** runtime-snapshot in Chromium/WebGL. Alleen bestanden in de aangewezen lokale runtime- en datamappen mogen worden geladen. Ontbrekende bestanden of uitgaande netwerkverzoeken stoppen de audit als onvolledig; geen netwerkfallback of bulk-download. Leg de app/net-hashes en de gebruikte snapshotdatum/release vooraf vast. Gebruik geen mix van oude/nieuwe tegelbestanden.
2. Selecteer een bestaande kaart via de echte bediening (of bestaande verborgen #proef), voertuig en vaste route. De originele Net genereert een route met vaste seed of gebruikt de opgegeven bestaande wegvak/richting-ID's. Iedere richting en overgang wordt geverifieerd; er worden geen verbindingen verzonnen. Gebruik 5–10 unieke wegdelen. Sluit toets-/vaarmodus uit. Respecteer voor fietsgerichte eilandproeven het gekozen voertuig; geef een geslaagde technische route niet uit als wettelijk toegangsadvies.
3. Start via de oorspronkelijke Start route-knop. Gebruik de ingebouwde test-freeze en de originele Wereld.piloot (voorbeeldbestuurder) en Wereld.stap (1/60s physics) om echt over de vaste route te bewegen, inclusief aanwezige modelverkeerssituaties. Batches versnellen alleen de wall-clock; er wordt niet geschreven naar spelerpositie, snelheid, afgelegde afstand of knooppunten en er wordt niet automatisch hersteld na botsing of fout. De run stopt aantoonbaar bij incident, ontbrekende kaart, ongeldige sprong of eindpunt/tijdgrens. Dit is een **automatische modelrit met echte physics en WebGL-frames op checkpoints**, geen continue realtime video en geen menselijke testrit.
4. Houd per werkelijk bereikt wegdeel de door de engine ingeplande route-intervalgrens, gemeten afstand en dekkingsfractie bij. Een gekozen/zichtbaar maar niet bereikt wegdeel telt niet mee. Eerste en laatste wegvak zijn normaal deels bereden; een route-interval kan afwijken van de gehele bronweglengte (bijv. stopstreep/kruispunt). Kruispuntmeters tellen in de totale gemeten routeafstand maar niet bij de afzonderlijke wegvakintervallen.
5. Maak een echt WebGL-frame bij begin, overgang naar een volgend wegdeel en einde; wissel af tussen camera 1 (eerste persoon) en 0 (overzicht). Bestandsnaam bevat weg-ID, straatnaam en RD-locatie; CSV bevat ook de echte kijkrichting (azimut in graden, noord = 0), tijd en hash. Render alleen als de nabijgelegen tegels werkelijk beschikbaar zijn. De camera interpoleert in tijdelijk gepauzeerde auditfase met dt=.25 (geen fysicaverplaatsing); de checker eist unieke beelden en cameracoördinaten binnen 30 m horizontaal van het voertuig.
6. Schrijf JSON/CSV en 3–5 lege gebouwreferentie-viewpoints (geen automatische gebouwherkenning of oordeel). Zo kan een volgende agent gericht foto en officiële kaart op dezelfde plaats vergelijken.

De harness heeft geen live publicatie, geen externe aanmeldingen en geen API-sleutel nodig. De code is compatibel met de test-hook `window.__test` van de gecontroleerde runtime (Net, Wereld, beeld, stap, scherm); bij een incompatible runtime wordt de audit onvolledig, niet omheen gemockt.

## Gebruik
Python 3 en Playwright met lokaal beschikbare Chromium:
```sh
python3 -m pip install playwright
# Gebruik een bekende Chromium of installeer Playwright Chromium op eigen computer:
python3 -m playwright install chromium

# Originele lokale Zuidhornproef (data-directory bevat net.bin/wegdek.bin/gebouwen.bin/kaart/)
python3 routeaudit.py --runtime /pad/naar/runtime-snapshot \
  --data /pad/naar/zuidhorn/uit --output /tmp/routeaudit-zuidhorn \
  --chromium /pad/naar/chromium --origin-rd 233500 582500 \
  --entry proef --roads 7 --area -11700 2100 700 --length 600 --seed 53 --traffic 0

python3 controleer_rapport.py /tmp/routeaudit-zuidhorn --require-pass
```
Zonder --chromium wordt de geïnstalleerde Playwright Chromium gebruikt. De korte kaartbouwer heeft Groningen als vast RD-nulpunt [233500,582500]; voor andere kaarten moet het juiste nulpunt uit het geladen net.bin worden opgegeven. De harness controleert dit tegen de werkelijk geladen bestanden.

Voor een bestaande stad met lokale runtime en meerdere kaartmappen:
```sh
python3 routeaudit.py --runtime /pad/runtime-snapshot --data /pad/data-snapshot \
  --map-root --entry verkeer --city utrecht --mode fiets --roads 8 \
  --origin-rd 136500 455500 --seed 53 --output /tmp/routeaudit-utrecht
```
De runtime moet eerst zijn standaardkaart kunnen laden; met --defer-preview kan een ongerelateerde willekeurige eerste kaartpreview worden overgeslagen, voordat de werkelijke route gekozen en gestart wordt. Voeg alleen werkelijk benodigde snapshotbestanden toe. Selectie gebeurt via bestaande stadsbutton of kaartkeuzedropdown. Nieuwe kaarten die nog geen actieve runtimekeuze hebben, mogen niet door deze optie worden geforceerd; test ze uitsluitend met een afzonderlijk gecontroleerde lokale proefruntime. De stabiele huidige landroute is de enige browsergeteste ingang van deze bron-PR; andere stadselecties zijn ondersteunde gebruiksmogelijkheden, nog niet afzonderlijk uitgevoerd.

Herhaal de exakt vastgelegde Zuidhorn-route uit audit.json via `--route-q '[134,99,29,33,37,35,31]'` en dezelfde seed/map/net-hash. Deze integers zijn weg-ID*2+richting en zijn snapshotgebonden, geen vaste geografische straat-ID tussen updates. Vergelijk twee rapporten met:
```sh
python3 controleer_rapport.py /tmp/routeaudit-zuidhorn --require-pass --compare /tmp/herhaling
```

## Wat je NIET downloadt
Neem geen volledige bestaande stadskaart opnieuw op als je één route controleert. Gebruik de gecontroleerde lokale kopie van de runtime en kaart. Indien lokale tegels ontbreken, bekijk de exacte missende bestandsnamen in audit.json; haal alleen die publiek bedoelde kaartbestanden uit de officiële projectversie op binnen een expliciet klein budget (bijv. maximaal 12 bundels en 30 MB), controleer dat de versie gelijk bleef en herhaal. Geen blind itereren over alle bestandsnamen, geen omzeiling van sitebeperkingen, geen externe Street View-download.

## Uitvoer en vervolgopdracht bronvergelijking
- audit.json: bronhashes, route en werkelijke intervallen, richting, tijd, begin/eind, voortgang, requests en fouten; status PASS alleen bij werkelijk bereikte bestemming, minimaal vijf bereden wegdelen, alle geselecteerde intervallen meer dan 1 m bereden en geen opgetreden fouten.
- wegdelen.csv: modelweg-ID/richting/straat, modelbreedte/stroken/snelheid (indien opgeslagen), gemeten route-intervalmeters. De kolom covered_fraction is fractie van de geplande **spelinterval**, niet volledige fysieke wegvakdekking; bronvergelijking moet afzonderlijk.
- trajectory.csv/json: tijd / longitudinale voortgang op echte Lijn, x/y/z, RD, snelheid, actuele richtinginterval en gasstatus, iedere 0,5 s en bij overgang.
- frames.csv + echte JPG's: bestandsnaam, weg-ID via interval, camera/azimut, tijd, positie, SHA-256. De RD-locatie is het **kijkpunt/voertuig**, niet automatisch het gebouwadres.
- bronvergelijking.csv: per bereden weg-ID handmatig invullen. Zoek op RD/straat de actuele officiële BGT, NWB, gemeentelijke wegdata/NDW of Rijkswaterstaat; leg rijbanen (gescheiden rijbaan vs. rijstroken), aantal rijstroken per richting, afwezige markering of doorgetrokken/onderbroken streep, overgangen richting kruising, fiets- en busstrook, hoogte-/wegdekgaatjes vast. Gebruik bij twijfel "onbekend"; beslis niet op naam of beeld alleen. Bronlink, bron-/opnamedatum, waarneming en afwijking zijn verplicht voor een bevestigde bevinding. Het spel-model zelf is geen externe bron.
- gebouwreferenties.csv: 3–5 **kandidaatkijkpunten** over de rit, geen vooraf ingevulde BAG-ID of gebouw. Kies op basis van het echte frame maximaal één representatief zichtbaar gebouw per kijkpunt (bijv. winkelhoek, appartementenblok, station, opvallende gevel of kruispuntgebouw). Vind daadwerkelijke BAG-identificatie en RD van dat gebouw via open kaart/3DBAG; controleer gevelvorm, daklijn/daktype, bouwlaagverdeling, hoogte en positie. Leg feitelijke afwijking plus concrete wijziging vast; voeg een rechtenheldere bronlink toe (bijv. open foto met CC-licentie of eigen foto van gebruiker; datum/licentie vermelden). Google Maps/Street View, indien de gebruiker die zelf raadpleegt, alleen als handmatige visuele referentie op die plek, geen geautomatiseerd screenshotten of herdistributie. Geen namen van bewoners, kentekens, onnodige privéwoningen of gezichtsdetails. Foto's alleen bewaren als gebruiksrecht bekend is; bij twijfel bronlink/afwijking noteren.

## Bewezen proef en grenzen
Zuidhorn stabiele lokale runtime #proef (29-12-2026), zeven echte unieke wegdelen [67,49,14,16,18,17,15], op Watermunt en Leverkruid. Werkelijk afgelegd 323,581 m, 49,1166667 s simulatietijd (~17–19 s wall-clock op dit testapparaat); 8 echte WebGL-framebeelden, 105 trajectsamples, 5 gebouwreferentie-viewpoints. Twee identieke herhalingen vanaf s=2 m met dezelfde seed/route/net-hash leverden exact dezelfde afstand, tijd, intervaldekking en overgangsevents op. Nul JS-errors, missende requests of incidenten. Deze meting is een modelrit, geen bevestiging van verkeersregels/belijning of gebouwgelijkenis. Twee negatieve tests: verkeerd nulpunt en ongeldige wegvakrichting worden geweigerd vóór beweging (0m). De onafhankelijke rapportvalidator controleert deze bewijsketen, framechecksum, positiecontinuïteit en replay.
