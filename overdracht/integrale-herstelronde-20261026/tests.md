# Regressiecontrole herstelronde

Basis main `c73e1ba`, 26 oktober 2026. Productcode en historische fixtures blijven
bytegelijk. Zie [werkelijke uitvoer](testresultaten.txt) en het
[eindrapport](../integrale-herstelronde-20261026.md).

## Reproduceerbare ingangen

```sh
node --test bronnen/rekenlab/tests/model.test.mjs
node --test bronnen/rekenlab/bouwronde4b/tests/generatoren.test.mjs
node --test bronnen/rekenhuis/tests/model.test.mjs
python3 bronnen/rekenlab/bouwronde1a/bouw.py --check
python3 bronnen/rekenlab/bouw-browser.py --check
python3 bronnen/rekenhuis/bouw-browser.py --check
python3 tools/controleer.py
python3 tools/browsertest.py
node bronnen/rekenlab/tests/browser.cjs
node bronnen/rekenlab/tests/browser-mobile.cjs
node bronnen/rekenlab/tests/browser-language.cjs
node bronnen/rekenlab/tests/browser-decimals.cjs
python3 bronnen/rekenlab/tests/browser-feedback.py
node bronnen/rekenhuis/tests/browser.cjs
node bronnen/rekenhuis/tests/browser-phase5a.cjs
node bronnen/rekenhuis/tests/browser-phase5b.cjs
node bronnen/rekenhuis/tests/browser-phase5c.cjs
node bronnen/rekenhuis/tests/browser-phase5g.cjs
```

De gewone Rekenlab-browseringang roept ook de lees-/getallenlijnproeven aan.
De mobiele ingang roept 4B aan; de taal-ingang roept 4A aan. De gewone
Rekenhuis-ingang omvat permanente bonus, fase 3/4, visuele objecten, bomen en tuin.
Helpermodules zijn via deze ingangen uitgevoerd, niet als lege standalone scripts.

Lokaal is Chromium gestart via `/usr/bin/chromium` met de bestaande variabelen
`REKENLAB_BROWSER`/`REKENHUIS_BROWSER`. Voor de aanvullende decimale suite is
`REKENLAB_PORT=8114` gebruikt om gelijktijdige servers gescheiden te houden.
WebKit is echt gestart, geen mock: Playwright 1.62.1, revisie 2336, browsers en
Debian-bibliotheken uitsluitend onder `/workspace` uitgepakt. De meegeleverde
browserwrapper heeft lokale bibliotheekverwijzingen gekregen. De systeemgerichte
voorcontrole is met `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` gepasseerd,
omdat de bibliotheken bewust niet in systeempaden zijn geïnstalleerd. De echte
loader, browserstart, paginaweergave en alle testassertions blijven verplicht;
er zijn geen tests overgeslagen. Geen systeem-, repositoryafhankelijkheid of
workflow gewijzigd. `PLAYWRIGHT_BROWSERS_PATH` wijst naar de lokale download.

De WebKit-tuinmatrix is met een tijdelijke launcher buiten de repository uitgevoerd:
een lokale Python-server, `webkit.launch()` en rechtstreeks de ongewijzigde export
van `browser-garden-quality.cjs`. Dit omvat dezelfde nieuwe opstartproef en
375/390/430/768/1280-matrix. De koppelingssuite gebruikt de bestaande
`REKENHUIS_WEBKIT=1`-ingang. Chromium en WebKit zijn geen fysieke iOS-/Android-
apparaten en vervangen geen leerling- of volledige Safari-acceptatie.

## Eerlijke registratie van eerste fouten

De eerste lokale brede Rekenhuis-run faalde in fase 3 bij de cameraverwachting
(`x` was nog 0); fase 5A wachtte vergeefs op Volgende na een te vroeg verstuurd
antwoord tijdens de hintactie. Beide oorspronkelijke fouten en de gerichte
wijzigingen staan in het eindrapport. De volledige suites worden na reparatie
opnieuw uitgevoerd; geen automatische retry verhult de eerste fouten.

De eerste poging tot algemene browsertest kon binnen de netwerksandbox geen
lokale socket openen. De normale test is daarna buiten die sandbox werkelijk
uitgevoerd. WebKit ontbrak aanvankelijk; browserbestanden en bibliotheken zijn
vervolgens lokaal beschikbaar gemaakt. Dit zijn omgevingsproblemen en geen
geslaagde testuitslagen. Historische beelden die bestaande scripts opnieuw
schrijven, worden hersteld; geen fixture of eerder rapport wordt overschreven.

## Lokale resultaten

| Controle | Uitkomst |
| --- | --- |
| Rekenlab-model en historie | 255/255 geslaagd, 0 mislukt/overgeslagen |
| Zelfstandige 4B-ontwerpmakers | 105/105 geslaagd; 200.000 vragen |
| Rekenhuis-model | 82/82 geslaagd, 0 mislukt/overgeslagen |
| Historische 2.4.0-vragen/sessies | 247.500 vragen bytegelijk, 40 saves hervat/afgerond; contract 1.0 |
| Actieve registry | 42; historische 40 behouden; uitsluitend .005/.007 toegevoegd; .008 uit |
| Bron-/browserdistributies | 32 / 50 / 39 bestanden in orde |
| Algemene sitecontrole | 110 HTML-bestanden, alles in orde |
| Algemene browsertest | 93 pagina's in orde; alleen twee bekende Schakelingenlab-scrollwaarschuwingen |
| Brede Rekenlab-browserproef | 407 + 60 gevallen geslaagd in Chromium |
| Mobiele basis en 4B | Chromium en WebKit: 375/390/430/1280; per engine 80 extra 4B-gevallen en acht volledige reeksen |
| Taal/antwoordvormen en 4A | 80 invoerproeven; 320 verhoudingsgevallen en 16 volledige reeksen over beide engines en vier breedtes geslaagd |
| Rekenhuis-basisbrowserproef | Volledige Chromium-ingang geslaagd, inclusief vijf tuinbreedtes en deterministische eerste opslag |
| Rekenhuis WebKit | Volledige 5A-koppelingssuite en dezelfde tuin-/opstartproef op vijf breedtes geslaagd |
| Rekenhuis extra | 5B-opslagfouten/readback, 5C-leerlinghulp/docentexport en 5G-album/migratie/tabs geslaagd |
| Rekenlab-feedback | 390/1280, zeven antwoordcategorieën en zeven moduleproeven geslaagd |
| Decimalen | 704 browsergevallen en 16 volledige reeksen geslaagd in Chromium en WebKit op vier breedtes |

Deze tabel claimt geen echte leerlingacceptatie en geen publicatiesucces.
De read-only [live vergelijking](live-vergelijking.json) faalt als gelijkheidscontrole:
68/101 gelijk, vier inhoudelijk anders, 25 leestimeouts, twee 404 en twee 503.
Dat wordt niet als een groene repository-regressietest geteld.

## GO/NO-GO

Het technische advies volgt de volledig afgeronde relevante suites en CI op de
definitieve PR. Vóór een merge moeten die groen zijn en actuele main/diff opnieuw
zijn bekeken. Geen toestemming om rode/ontbrekende checks te passeren.
Didactische acceptatie 42 en automatische MijnDomein-publicatie blijven **NO-GO**;
zie het eindrapport en het afzonderlijke acceptatievoorstel.
