# Spelruntime in versiebeheer

Statische bestanden uit de bestaande, door JT beheerde installatie van 29 december 2026 (`https://jtreinders.nl/voorrang-in-de-stad/`) staan nu in `site/voorrang-in-de-stad/`. Zie `baseline.json` voor oorspronkelijke SHA-256 per bestand. De aanwezige kaarten, wegwijzers, lijnenlijst en live.php blijven op dezelfde serverlocatie. Geen servercode, persoonsgegevens, data- of kaartbundels toegevoegd. Programmeerwijzigingen in deze map kunnen na de gewone review en SFTP-publicatie online. De bestaande uploader verwijdert geen extra serverbestanden; check vóór merge dat de live installatie nog dezelfde basisversie heeft en na publicatie dat de werkelijke pagina en benodigde netwerkbestanden correct zijn. De app is bewust een zelfstandige 3D-spelpagina met eigen bedieningsindeling en teruglink, buiten de sitemap (zoals de bestaande game). Three.js r170 en Overpass hebben hun oorspronkelijke licentie.

## Fly-over, eerste stap #2755

De gewone verkeersles houdt dezelfde routes, bediening en score. Vanuit Alleen kijken / fly-over is er een onafhankelijke vliegcamera, met bewegend gesimuleerd verkeer. Pijltjes/WASD of ingedrukte aanraakknoppen sturen en draaien; Q/E of schuifregelaar verandert de hoogte. Automatisch vliegen, stoppen en terug naar start zitten in het paneel. Kaartgrenzen begrenzen de vlucht; het gewone tegel- en verkeersmechanisme blijft actief. Varen behoudt de oorspronkelijke Alleen kijken; het fietsexamen heeft geen fly-over. De vliegcamera is geen fysieke drone- of vliegtuigsimulatie. Offroad, wandelen en kaartkeuze met nieuwe gebieden zijn aparte volgende stappen.

## Schema-afspraak fietsAfstand

Optioneel bij een wegobject in net.bin: `fietsAfstand:[afstand_richting_0, afstand_richting_1]` in meters. Alleen eindige numerieke waarden gelden, begrensd tussen 0,55 en de oorspronkelijke berekende afstand. Ontbrekend veld of null behoudt exact het oude gedrag. De bijbehorende geometrisch getoetste correcties/data komen onafhankelijk uit de kaartbouw-PR en mogen pas worden gepubliceerd als deze runtimeversie online staat.

## Datapublicatie

Kaartdata blijven momenteel buiten GitHub. Een toekomstige reguliere artifact-SFTP-route moet alleen een getekend/controleerbaar manifest toelaten met relatieve paden onder `voorrang-in-de-stad/`, hashes en omvang per bestand, een gecontroleerde bronversie en dezelfde SFTP-authenticatie en atomaire bestandsvervanging als de bestaande uploader. Geen extra writes of workflowwijzigingen zonder expliciet JT-akkoord; geen verwijderingen. Publiceer afhankelijkheden/nieuwe kaartbundels vóór een nieuwe menukeuze en controleer de hashes live. Gebruik geen brondata, testfixtures of volledige ZIP als docroot-inhoud.

## Lokale controles

`node --test bronnen/voorrang-in-de-stad/runtime/vlucht.test.mjs` test de geïsoleerde vliegbeweging en dekking. Voor echte browserproeven is lokale of bestaande live kaartdata vereist; test dezelfde webingang bij 390 en 1280 px, doorrijdend verkeer tijdens fly-over, stoppen/hoogte/reset, terug naar menu en gewone rit, de `#examen`- en `#varen`-ingangen. Geen kaartdownload door een gewone CI-run.

De algemene lokale browsertest heeft uitsluitend voor het exacte bestand `voorrang-in-de-stad/net.bin` een verwachte 404 wanneer dit bestand aantoonbaar ontbreekt uit deze checkout. In dat geval moet de echte pagina expliciet melden dat de kaart niet geladen kon worden; iedere andere 4xx/5xx, JS-fout en externe aanvraag blijft een fout. Met beschikbare lokale kaartdata geldt deze uitzondering niet. Dit is geen vervanging van de hierboven beschreven WebGL-proef met echte data.

## Verstelbare fly-over-kijkhoek

De gewone startkijkhoek blijft exact de eerdere `atan(1/.35)` (~70,71° omlaag). In de fly-over kan de kijkhoek nu onafhankelijk van de vlieghoogte van **5° bijna horizontaal tot 90° recht omlaag**. De twee duidelijke knoppen Horizon/Omlaag werken meteen; de schuifregelaar kiest ook tussenstanden, toetsen Page Up/Down in stappen van 5° en verticaal slepen kantelt het bestaande 3D-beeld. Horizontaal slepen blijft draaien, Q/E/hoger/lager blijft hoogte, pijlen/WASD/joystick blijft vliegen. Bij recht omlaag blijft de gekozen voorwaartse richting boven in beeld; geen singulariteit/ongewenste cameraflip. Kaartdekking en fysica veranderen niet. De nabij geladen kaartgrenzen en bestaande mist begrenzen natuurlijk het zicht richting de horizon; er is geen oneindig landschap toegevoegd.

Beeld vrij verbergt het bedieningspaneel zodat ook op een kleine telefoon de horizon of de weg onderin het scherm zichtbaar is. De altijd zichtbare toegankelijke knop Bediening tonen brengt het paneel onmiddellijk terug, zonder positie, richting, hoogte, kijkhoek of auto-vlucht te resetten. Een actieve handmatige joystick wordt veilig vrijgegeven wanneer hij verborgen wordt; toetsen en auto-vlucht blijven onafhankelijk. Terug naar start is de expliciete resetknop zoals voorheen. Wandeltocht, terrein, gewone verkeersrit, examen en varen krijgen geen fly-over-kijkhoekpaneel. De aanvullende waarnemingen boven wegen staan in [audit/README](../audit/README.md), nooit als gereden wegdeel tellen.

Modeltest: `node --test bronnen/voorrang-in-de-stad/runtime/vlucht.test.mjs`. Native controle (vereist geverifieerde lokale runtime/kaartdata, geen CI-download):

```sh
python3 bronnen/voorrang-in-de-stad/runtime/proef-flyover-kijkhoek.py \
  --runtime site/voorrang-in-de-stad --data /pad/naar/gecontroleerde/data-snapshot \
  --city zuidhorn --output /tmp/kijkhoek-qa --chromium /pad/chromium --layout all
```

Deze proef gebruikt echte Chromium/WebGL en 1280×720 desktop, 390×844 en 844×390 coarse-pointer touch via CDP. De echte kaartkeuze moet beschikbaar zijn. Onvolledige overige kaartmarkers worden expliciet geregistreerd zonder kaarten af te dwingen. Bewijs: werkelijk gemeten camerahoek, positie, bediening, joystick-release, hoogte, auto-vlucht bij compact paneel, terug naar bediening en expliciete reset. Geen fysieke-telefoon/FPS-claim. Gebruik uitsluitend dezelfde betrouwbare lokale gegevens; ontbrekende bestanden zijn een blocker, geen downloadfallback in CI.

## Startmenu in stappen en cruisecontrol (2 januari 2027)

Het menu begint met de keuze *Vaste route* of *Vrij rijden* (`S.keus` in `app.js`). Elk blok in `#menu` heeft `data-stap` met de stappen waarin het zichtbaar is: `kies`, `route`, `vrij` of `proef` (kaartproeven, die geen routes hebben). Zet nieuwe menuonderdelen dus in zo'n blok.

Cruisecontrol werkt bij zelf sturen met fiets, e-bike, fatbike en auto: twee keer kort op Gas, twee keer pijl omhoog, toets V of de knop *Houd vast* naast de snelheid. Remmen, achteruit, een fout of een nieuwe rit zet het uit. Het spel remt dan niet zelf voor ander verkeer.

**Vaste snelheid** is een keuze vooraf bij zelf sturen, per voertuig (`VAST` en `S.vast` in `app.js`). Het voertuig rijdt of vaart dan vanzelf; na het remmen gaat het weer door. Auto en sloep gaan niet harder dan de bekende limiet. Niet bij rijles, examen en zeilen.

## Mooi en Eenvoudig beeld (2 januari 2027)

- **Mooi** is de gewone keuze. `app.js` laadt dan `stijl.js`, dat de tekenstijl over `beeld.js` heen zet, en de modellen uit `autos.js` en `mensen.js`. `beeld.js` zelf blijft de eenvoudige tekenaar.
- **Eenvoudig** laadt die bestanden niet. De keuze staat in het menu bij *Beeld* en wordt bewaard in `localStorage` (`voorrang_beeld`). Met `?beeld=eenvoudig` of `?beeld=mooi` achter het adres kies je rechtstreeks.
- Lukt het laden van `stijl.js` niet, dan start het spel met het eenvoudige beeld. Komen alleen de modellen niet binnen, dan blijven de gewone auto's en mensen staan.
- **Te traag?** Onder ongeveer 33 beelden per seconde gaan eerst de details dichtbij omlaag, daarna de scherpte. Helpt dat niet, dan verwijst een tip naar *Eenvoudig*. Op telefoons begint het mooie beeld met hoogstens 1,6 beeldpunt per schermpunt.
- Daken en tuinen worden na het kaartvak gebouwd, een per beeld. Hooguit 16 geparkeerde auto's tegelijk hebben het gedetailleerde model.
- Wie in `beeld.js` iets verandert aan `bouw`, `werk`, `teken`, `rond`, `zetUur`, `autos` of `maakTerreinActor`, controleert ook `stijl.js`.
- `proefstraat.html` is alleen nog een vaste route met een meter voor de beelden per seconde.
