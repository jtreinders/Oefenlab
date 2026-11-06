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

## Live hercontroles en certificaatvertrouwen

De brede live Chromium-route slaagde op drie breedtes. Een aanvullend live
Firefox-profiel vertrouwde de bestaande cloudproxy-CA niet
(`SEC_ERROR_UNKNOWN_ISSUER`); lokaal slaagden Firefox en WebKit volledig.
Voor een gerichte live hercontrole kan `--firefox-profile /tmp/a4e-firefox-profiel`
worden gebruikt. Dat tijdelijke profiel krijgt met `certutil` uitsluitend de
reeds door het besturingssysteem vertrouwde publieke CA-bestanden uit
`/usr/local/share/ca-certificates/`. TLS-verificatie blijft aan; geen
`ignore_https_errors` of certificaatuitzondering voor jtreinders.nl.
Zie [Mozilla's CA-instructies](https://support.mozilla.org/en-US/kb/setting-certificate-authorities-firefox).

Een aanvullende live WebKit-run kreeg eenmaal HTTP 503 voor `beeld/regiobeeld.js`,
`kern/sneeuw.js` en `klimaatnormalen.js`. De brede extra run is gestopt; een gerichte
HTTPS-hercontrole gaf voor alle drie HTTP 200. Zonder hosting-/proxylogs wordt
geen oorzaak aan de website of cloudproxy toegeschreven. Deze fout blijft in de
uiteindelijke resultaten staan; alleen werkelijk uitgevoerde hertests tellen als
nieuw bewijs.

Eerdere gelijktijdige eigen browserproeven bevatten navigatietime-outs. De
resterende proeven worden afzonderlijk herhaald; meetprestaties uitsluitend zonder
andere eigen browserproeven. Een herstart onderbrak ook een onvolledige matrix.
De nieuwe helper schrijft daarom na ieder regiogeval een checkpoint met
`complete:false`; uitsluitend een afgeronde reeks krijgt `complete:true`.

De afzonderlijke A4d-grafiekproef is daarna geslaagd op 390, 768 en 1280 px.
De volledige lokale Firefox/WebKit-matrix is afgerond met 40 geslaagde controles,
geen fouten en geen ontbrekende engines. Een gerichte live Firefox-hercontrole
met het tijdelijke CA-profiel slaagde: Groenland op 1280 px, historische routes
en twee opslagfoutpaden (vier controles). De drie eerder met 503 beantwoorde
bestanden zijn bij hercontrole ook bytegelijk aan de lokale bestanden.
De gerichte live WebKit-hercontrole van Griekenland op 390 px, historische routes
en twee opslagfoutpaden is eveneens geslaagd (vier controles). De eerdere
503-/TLS-fouten worden hierdoor niet uit de audit verwijderd.
