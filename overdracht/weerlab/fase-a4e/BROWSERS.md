# A4e — browser- en toegankelijkheidscontrole

De definitieve resultaten staan centraal in `EINDRAPPORT.md` en de gekoppelde JSON.
Deze pagina legt de reproduceerbare werkwijze vast. Geen fysieke iPhone, echte
Safari-app of echte schermlezer gebruikt. WebKit is Playwright WebKit op Linux.

```sh
python3 -m playwright install chromium firefox webkit
python3 bronnen/weerlab/tests/a4e-browser.py
python3 bronnen/weerlab/tests/a4e-browser.py --base https://jtreinders.nl --out /tmp/a4e-live
# Alleen ontwikkelomgeving; axe wordt niet op de website geladen:
npm install --prefix /tmp/a4e-axe axe-core
python3 bronnen/weerlab/tests/a4e-toegankelijkheid.py --axe /tmp/a4e-axe/node_modules/axe-core/axe.min.js
```

Systeembrowser Chromium waar beschikbaar; echte geïnstalleerde Firefox en WebKit.
De matrix gebruikt 390/768/1280 × vijf regio's, drie werkvormen, invoer/herladen,
toetsenbord, reset, zeven grafieken/dagtabellen, opnieuw berekende UI/kernwaarden,
regiovergelijking, winter-dooi, een werkelijk afgeronde opdracht en historische
routes. Storage-read/write-fouten en beschadigde opslag krijgen aparte contexten.
`has_touch` emuleert browserinvoer, geen fysiek apparaat. De afzonderlijke
axe-controle gebruikt ook echte Playwright-touch-taps op knoppen en schuifregelaar.

## Installatiebeperking en oplossing in deze omgeving

De binaries zijn werkelijk gedownload. Chromium en Firefox starten rechtstreeks.
`playwright install-deps` faalt omdat root-authenticatie ontbreekt. De benodigde
Debian-bibliotheken zijn daarom met een eigen apt-lijst onder `/tmp` gedownload en
met `dpkg-deb -x` uitgepakt, zonder systeemwijziging of andere authenticatie.
Pakketten: libgtk-4-1, libgraphene-1.0-0, libharfbuzz-icu0, libmanette-0.2-0,
libhyphen0, libgles2, libcairo-script-interpreter2, libhidapi-hidraw0, libglvnd0,
liblzo2-2. De `.so`-bestanden zijn naar de lokale `minibrowser-{wpe,gtk}/sys/lib`
in de Playwright-cache gekopieerd; de WebKit-wrapper overschrijft LD_LIBRARY_PATH.

De hostvalidator zoekt libGLESv2 buiten die lokale bundle en geeft daardoor een
fout terwijl laden met ctypes lukt. Alleen voor deze lokaal aangevulde WebKit-run
is `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` gebruikt. Daarna is WebKit 26.5
werkelijk gestart en heeft tekst gerenderd; testresultaten worden niet uit dit
startbewijs afgeleid. Ontbrekende engines blijven als unavailable gerapporteerd.
Dit is geen manier om netwerk- of permissiebeperkingen te omzeilen.

## Gerichte correctie

De grafiek noemde de tabelwaarden “exact”, terwijl de tabel op twee decimalen
afrondt. De toegankelijke grafiekbeschrijving benoemt nu die afronding. De grafiek
zelf blijft rekenen met onafgeronde waarden. Bestaande grafiektests en bron/site-
structuurcontrole slagen. Geen rekenwaarden, opslagcontract of URL gewijzigd.

## Grenzen

Axe test geautomatiseerde regels, geen leesbaarheid, alle focusvolgordes of
werkelijk schermlezerbegrip. Gerichte toetsenbord-/focus-/label-/contrast- en
reduced-motioncontroles blijven nodig. Niet alle contrasten van getekende
landschapselementen zijn als WCAG-vakinhoud beoordeeld. HTTP-tijden in de live-
proxyomgeving zijn geen fysieke-telefoonbenchmark. Een timeout blijft vermeld,
ook als een gerichte herhaling slaagt. De historische favicon-404 wordt in matrices
uitsluitend als 204 testfixture afgehandeld; dit is geen hostingreparatie.
