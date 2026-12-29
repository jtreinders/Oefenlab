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
De runtime moet eerst zijn standaardkaart kunnen laden; met --defer-preview kan een ongerelateerde willekeurige eerste kaartpreview worden overgeslagen, voordat de werkelijke route gekozen en gestart wordt. Voeg alleen werkelijk benodigde snapshotbestanden toe. Selectie gebeurt via bestaande stadsbutton of kaartkeuzedropdown. Nieuwe kaarten die nog geen actieve runtimekeuze hebben, mogen niet door deze optie worden geforceerd; test ze uitsluitend met een afzonderlijk gecontroleerde lokale proefruntime. De stadskeuze werkt met de oude stadsbuttons én de nieuwe #kaartstad-dropdown. Getest op Groningen en Utrecht. Gebruik bij een geïsoleerde snapshot uitsluitend als de andere kaartmarkers bewust niet zijn opgeslagen de expliciete vlag --omit-unrelated-catalog-markers; dit geeft de niet-geselecteerde markers een 404, registreert ze apart in audit.json en laadt geen verzonnen kaart. Geselecteerde kaartbestanden blijven verplicht. Ook met --defer-preview kan een andere stad via de oorspronkelijke selector geladen worden; er is geen willekeurige tegelpreview vooraf nodig.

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
Zuidhorn stabiele lokale runtime #proef (29-12-2026), zeven echte unieke wegdelen [67,49,14,16,18,17,15], op Watermunt en Leverkruid. Werkelijk afgelegd 323,581 m, 49,1166667 s simulatietijd (~17–19 s wall-clock op dit testapparaat); 8 opgenomen checkpoints bij eerste test, 105 trajectsamples, 5 gebouwreferentie-viewpoints. Twee identieke herhalingen vanaf s=2 m met dezelfde seed/route/net-hash leverden exact dezelfde afstand, tijd, intervaldekking en overgangsevents op. Nul JS-errors, missende requests of incidenten. Deze meting is een modelrit, geen bevestiging van verkeersregels/belijning of gebouwgelijkenis. Twee negatieve tests: verkeerd nulpunt en ongeldige wegvakrichting worden geweigerd vóór beweging (0m). De onafhankelijke rapportvalidator controleert deze bewijsketen, framechecksum, positiecontinuïteit en replay. De eerste Zuidhornmeting dateert van vóór de aangescherpte cameracheck; de ritcontinuïteit en replay waren goed, de latere echte camera-follow is op Groningen en Utrecht bewezen.


### Uitgevoerde stedelijke routes
- Groningen publieke snapshot 29-12-2026 11:45 GMT, app SHA256 begint 640a19d52531951c7: route [11912,4496,4456,4434,4048,4304,4260,4264] via Stationsweg, Emmabrug, Emmaplein. 750,039m / 110,183s, 8 wegsegmenten, 9 unieke meebewegende WebGL-camera's, 228 samples. Geen missings of JS-fouten.
- Utrecht publieke snapshot dezelfde app, Utrecht net SHA256 begint ef59739c2d06b665: route [17644,15432,15246,17654,11899,11784,11794,11689] op **fiets**, Croeselaan–Jaarbeursplein–Westplein–Mineurslaan. 725,014m / 160s, 8 wegsegmenten, 9 unieke camera's, 327 samples. Als technisch toegestane modelroute, niet als werkelijk fiets- of lesadvies (NDW/toegangscontrole loopt). 30/30 daadwerkelijk gevraagde bestanden hash-identiek aan publiek bij nacontrole. Een tweede identieke route (diagnose-opname) herhaalde afstand en tijd.
- Dezelfde Utrecht route op gecombineerde lokale kandidaat met nieuwe dropdown en terrein/touch/OV-wijzigingen (app SHA256 begint 8eee37662ce67477): opnieuw 725,014m / 160s, 8 wegsegmenten, 9 frames, 327 samples, geen fouten/missings. Zeven ongerelateerde beschikbaarheidsmarkers werden expliciet als buiten de snapshot geregistreerd; deze proef zegt niets over de publieke beschikbaarheid van nieuwe kaarten.

```sh
python3 routeaudit.py --runtime /pad/runtime-snapshot --data /pad/data-snapshot \
  --map-root --entry verkeer --city utrecht --mode fiets --roads 8 \
  --origin-rd 136500 455500 --seed 53 --defer-preview \
  --route-q '[17644,15432,15246,17654,11899,11784,11794,11689]' \
  --area -800 250 500 --length 700 --output /tmp/routeaudit-utrecht
# Bij een catalogus-runtime, indien de niet-geselecteerde markers bewust niet zijn opgenomen:
# voeg --omit-unrelated-catalog-markers toe.
python3 controleer_rapport.py /tmp/routeaudit-utrecht --require-pass
```
Data-snapshot: noodzakelijke Groningen-menubron net.bin/wegdek.bin/gebouwen.bin, Utrecht net.bin/wegdek.bin/gebouwen.bin en alleen Utrecht kaartpakketten 1_2, 1_3, 2_2, 2_3. Geen Groningen-preview-tegels.

## Aanvullende vliegcamerawaarneming: belijning en kruisingen

Gebruik een fly-over als **aanvullende visuele controle** wanneer een kruising, rijstrookverdeling, gescheiden rijbaan of belijningspatroon vanuit de bestuurderscamera niet goed te overzien is. Horizontaal (5° naar beneden) toont de omgeving; recht omlaag (90°) toont het wegpatroon, met de gekozen kijkrichting boven in beeld. De gewone 5–10 daadwerkelijk gereden wegdelen blijven de afzonderlijke routeaudit; een stilstaande fly-over-camera telt **nul gereden meters en nul gereden wegdelen**, ook als de camera een hele straat ziet.

De nieuwe `flyoveraudit.py` gebruikt dezelfde lokale, hash-gecontroleerde openbare spelruntime en echte kaartkeuzemenu. Een vooraf gekozen RD-kijkpunt wordt **alleen als diagnostische previewcamera vóór de fly-over ingesteld**, op basis van een in de geladen kaart aanwezige nabije weg/modelhoogte. Daarna de bestaande knop Vrij rondkijken / fly-over, native camera met `zetHoogte` en `zetKijkhoek`, echte WebGL-frame(s) en werkelijke cameravector. De camera verplaatst geen speler; er wordt geen route gecreëerd. Geen kaartdekking buiten de geladen blokken of fictieve markeringen. Ontbrekende verplichte bestanden of onbekende/eindige hoogte geven een onvolledige audit, geen netwerkfallback.

```sh
python3 flyoveraudit.py --runtime /pad/runtime-snapshot --data /pad/data-snapshot \
  --output /tmp/flyover-zuidhorn-schipsloot --city zuidhorn --origin-rd 233500 582500 \
  --rd 221857 584502 --bearing 145 --altitude 100 --pitches 5 71 90 \
  --omit-unrelated-catalog-markers --chromium /pad/chromium \
  --source-note 'Hoendiep Oostzijde / Schipsloot; kaartproef, echte belijning nog niet volledig gecontroleerd.'
```

`--data` bevat de hele benodigde map-root (ook het standaard net.bin voor initialisatie, en voor pilots de werkelijke marker plus immutable releasebestanden). Voor een bestaande stad moeten de beperkte geselecteerde tegelbundels aanwezig zijn. `flyoveraudit.json` bevat request-hashes, RD en lokaal nulpunt, modelgrond, kijkhoogte boven het modelmaaiveld, kijkrichting azimut (noord=0°, met klok mee), opgegeven en gemeten pitch omlaag, FOV, cameravector, beeldhash, datum/release uit het bijbehorende snapshotmanifest, fouten en expliciete nulwegdekking. Bij exact 90° wordt azimut uit de gewenste camerabearing gehaald: de horizontale component van de kijkvector is dan nul, maar de voorwaartse richting ligt boven in beeld.

Vergelijk de gamebeelden **altijd apart** met gedateerde officiële BGT/NWB/RWS/NDW/PDOK of gelicenseerde actuele wegbeelden. Noteer wegvak-ID, datum bron, aantal bekende rijstroken per rijrichting, doorgetrokken/onderbroken/afwezige lijn, onzekerheid en concrete kandidaat-afwijking. Een luchtfoto bepaalt niet automatisch de juridische rijrichting of voorrang. Een lietbare/stilstaande vliegcameraview is geen nieuwe gereden route. Zeker bij kaartproeven ontbreken gedetailleerde echte belijning en lokale regels bewust; geen afwezige lijn automatisch als fout rapporteren. Gebruik deze output als extra referentie om een gerichte native rit of broncheck te kiezen, niet als dubbele dekking in #2771.
