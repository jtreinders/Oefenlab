# Homepage B — implementatie en controlebewijs

23 oktober 2026. Branch `design/homepage-b-productie`. Homepage B is op de branch als vervanger van `site/index.html` geïmplementeerd; geen merge of publicatie.

## Basis en overname

Start-main was `689fd74c8fdbc2519ff2326ec8a9a7698aabad33`. De consolidatie uit open PR #106 (`3aad452`) is bewust meegenomen als voorouder. Homepagebestanden en tests uit open PR #105 (`c71f999`) zijn gericht hergebruikt en uitgebreid; de andere branches blijven intact. Tijdens de eindcontrole schoof main naar `e89018dac6b50f69bd62f54cfab874fff3d9aaec` door PR #97. Alleen het nieuwe Rekenlab-overdrachtsdocument is toegevoegd; dat is ongewijzigd meegenomen. Er zijn geen latere websitewijzigingen om opnieuw in te bouwen.

## Bestanden en uitgevoerde controles

- `controlerapport.json`: `python3 tools/controleer.py --rapport controlerapport.json`, geslaagd: 84 HTML, 37 onderdelen in 9 catalogusvakken.
- `homepage-resultaten.json`: bestaande, uitgebreide `site/ontwerp/tests/homepage-b.cjs` op `/index.html`: **24/24 controlegroepen geslaagd**.
- `proef-resultaten.json`: dezelfde test met `HOME_PATH=/ontwerp/homepage-b.html`: **18/18 geslaagd**.
- `browsertest.txt`: volledige `tools/browsertest.py`, **68 pagina’s in orde**, twee bekende mobiele overloopwaarschuwingen: Schakelingenlab 615px, practicum 567px bij 390px schermbreedte. Geen JS-fouten, externe verzoeken of ontbrekende bestanden.
- `catalogusregressie.json`: vergelijking met de oorspronkelijke catalogus op start-main; alle bestaande velden identiek, behalve het vak van precies de twee Wiskunde/rekenen-onderdelen. Titel, footer, bestaande vakkleuren, URL’s, varianten, niveaulabels, kaartteksten en beelden behouden. Geen individueel labbestand gewijzigd.
- `python3 bronnen/tests/audit-controles.py`, `node --check` voor nieuwe scripts, catalogus, terugscript en browsertest, en `git diff --check`: geslaagd.

Browser: aanwezige systeem-Chromium 154.0.8037.57, lokale HTTP-server. De omgeving heeft Playwright via de Python-driver maar geen los Node-pakket; een tijdelijke launcher buiten de repository maakt dat pakket beschikbaar. `BROWSER_EXECUTABLE=/usr/bin/chromium` selecteert de browser. De volledige Python-test kreeg eveneens alleen tijdelijk een executable-path-adapter; geen wijziging aan tools of browserworkflow.

## Dekking

Alle 37 geregistreerde onderdelen en 40 unieke hoofd-/variantbestemmingen gecontroleerd. Alle originele kaartbeelden laden, ook Waterlab. Lokale fonts werkelijk geladen: Bricolage op koppen, Atkinson op tekst en bediening. Exacte labels, brede schoolgroepen, leerjaarfilters en alle typecombinaties gecontroleerd. De tests leggen onafhankelijk verwachte labelgroepen vast; ze leiden de verwachting niet af uit dezelfde filterfunctie.

Elf breedtes: 320, 375, 390, 414, 430, 640, 768, 940, 1024, 1280 en 1920px, inclusief alle vakselecties. Geen homepage-overloop; bedieningsdoelen minstens 44×44px. Labels, één statusmelding, toetsenbordroute, focusrand, Enter op vaktegel, spatie op reset, springlink, oude/nieuwe/ongeldige fragmenten, terug/vooruit en filterherstel gecontroleerd. Tekstcontrast van de gebruikte combinaties voldoet aan 4,5:1. De gedeelde teruglink is voor alle cataloguspaden in een neutraal document getest; beschermde apps zijn niet inhoudelijk bediend door die test.

Touch en landscape zijn met Chromium-emulatie getest. De homepage werkt met geblokkeerde localStorage en onder een virtuele submap met relatieve apppaden. Uitval van de catalogus geeft een zichtbare melding; zonder JavaScript blijft de noscript-uitleg zichtbaar. Een geforceerde beeldfout toont een leesbare fallback met werkende applicatielink. Proef A en labdemo blijven werken. Screenshots op 320/390/1280px en de desktop-kaartgroep zijn lokaal bekeken; binaire screenshots worden niet onnodig in de repository toegevoegd.

## Niveaubeleid

`homepage-niveaus.js` bevat alleen een expliciete vertaling van bestaande cataloguslabels. Geen niveau afgeleid uit vak, appnaam, kaarttekst of vermoedelijke doelgroep. `3/4 vmbo` heeft leerjaren 3 en 4; gemengde labels houden hun school/leerjaarcombinaties. `Havo-vwo` heeft geen ingevuld leerjaar. Ontbrekende school-/leerjaargegevens blijven onbekend en sluiten een onderdeel niet uit bij een breed filter. Exacte labelfilters blijven exact. De kaart vermeldt het oorspronkelijke label of “Niveau niet vermeld”. Dertien registraties zonder label hebben geen verzonnen niveau gekregen.

## Niet uitgevoerd / vrijgavegrenzen

Geen fysieke iPhone/Safari-, Android-, Firefox/WebKit-, schermlezer-, echte browserzoom- of docent-/leerlingacceptatie. Chromium-emulatie bewijst geen echte Safari-weergave of volledig WCAG 2.2 AA. Geen live hosting-, SEO-indexerings- of publicatiecontrole voor deze branch. Geen individuele inhoudelijke labtests uitgebreid; de bestaande sitebrowsertest opent ze alleen volgens zijn vaste procedure.

De implementatie is gereed voor controle, geen vrijgave. Beoordeel de samenhang met #105 en #106 vóór merge; merge geen concurrerende homepagevariant daarnaast. De bestaande website blijft online tot afzonderlijke toestemming voor merge/publicatie.
