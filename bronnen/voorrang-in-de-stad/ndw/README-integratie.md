# Live verkeersdrukte – gecombineerde conceptintegratie

**Niet live.** Dit bouwt op bronproeven #2777 en #2780, actuele runtime
beb7855601c1d04ccaf0e470aa57d92f7ad5e424, met main na #2783.
Geen workflowwijziging en geen activeringsmarker. Geen merge vóór expliciete
kaart-/runtime-regie en hostingacceptatie.

## UI en motor

- Vier keuzes **Rustig / Normaal / Druk / Live**. Live is optioneel en alleen
  zichtbaar in gewone verkeersingang Groningen/Utrecht/Amsterdam (niet examen,
  pilotkaarten, varen, rijles). Live bussen/trams blijft afzonderlijk.
- Bestaande factoren .4 / 1 / 1.8 voor alleen motor-spawnweging en -limiet per
  wegtype. Geen bestaande voertuigen verwijderen, geen gewijzigd fiets-, voet-,
  vaarverkeer, voorrang, remweg, rijstroken, verkeerslichten, examen of leslogica.
  De simulatie volgt geen echte individuele auto's.
- Actuele dag/tijd bij keuze (Europe/Amsterdam, bestaand halfuursmodel);
  UI meldt echte meettijd, geschatte drukte, aantal meetlocaties en vertrouwen,
  expliciet welke wegtypen gesimuleerd blijven.
- Eén same-origin JSON-call wanneer Live gekozen wordt, daarna indien nodig
  maximaal eens per 45s. Geen cookies, 3s timeout, abort bij verlaten Live.
  Controle iedere 15s; stale, null, onvoldoende data, onbekende kaart of PHP
  onbeschikbaar betekent vorige handmatige stand, nooit automatisch rustig.
- Server geeft per kaart SHA256 van de mapping; browser hasht de bestaande
  al opgehaalde net.bin Response-clone (geen tweede download, tijdelijk alleen
  gecomprimeerde bytes; geen WebCrypto betekent fallback). Alleen exacte
  SHA-match mag live beïnvloeden. Oude mapping blijft veilig uit bij nieuwe
  Groningen-netpublicatie.

## Hosting: patroon uit de eigen serverbron

De eigen bronnen/voorrang-in-de-stad/server/live.php gebruikt site-specifieke
temp-cache, nonblocking flock en centrale max-minuut verversing met cURL of
PHP HTTPS-stream. Onze variant voegt strikte grootte/tijd/ownership/symlink/
DTD/versheidsgrenzen toe. Alleen vaste NDW HTTPS URL, geen redirects, TLS
verificatie, geen bezoekersparameters/persoonsgegevens. Bij ontbrekende cURL
kan de bounded HTTPS-stream gebruikt worden (niet twee pogingen per refresh).
De bestaande live-bus-endpoint blijft ongewijzigd.

Concept-sitebestanden drukte.php, ndw_lib.php, ndw-mapping.json en
drukte-consumer.js zijn bytegelijke kopieën van bronbestanden. Geen raw feed,
cache, executable, installer of marker. **Standaard geen activering**:
endpoint geeft read-only fallback. Later kan een expliciet goedgekeurde
ndw-ondemand.enabled in dezelfde httpdocs-map de beveiligde site-specifieke
system-temp-cache en FPM post-response refresh activeren. Geen upload buiten
de huidige SFTP-scope. Temp cache owner-only 0700, geen symlink, uid/docroot-hash,
shared parent sticky bit. Geen publieke ruwe data. Zonder veilige temp of
fastcgi_finish_request geen blokkerende webfetch. Bestaande CLI scheduler
blijft optioneel. Zie README-endpoint.md.

Hostingcompatibiliteit **niet bewezen** door bron alleen: PHP >=8.1,
XMLReader, DOM, zlib, cURL of allow_url_fopen, daadwerkelijke FPM
post-response ondersteuning, outbound NDW HTTPS en veilige temp/open_basedir
moeten op bestaande goedgekeurde staging/hostingcontrole worden getoetst.
PHP cloud-cURL gaf eerder connect-timeout (shell-curl werkt), geen TLS bypass.
Geen live debug/phpinfo of production probe. Marker blijft weg tot bewijs.

## Vrijgavevolgorde

1. Zuidhorn- en Groningen-kaartpublicatie afgerond/gecontroleerd; combineer alleen
   actuele conflictvrije runtime. Geen overlap busconcept #2785 zonder afstemming.
2. **Mapping opnieuw genereren na Groningen-patch** (en bij elke netwijziging)
   met exact gepubliceerde net.bin hashes. Momenteel ligt de bewezen oude
   prepatch mapping (1072 sites, G349/U189/A534); consument weigert andere SHA.
   Leg nieuwe config- en net-hashes vast; herhaal geografie, verse meetfeed en
   PHP/Python overeenstemming.
3. Bevestig hostingacceptatie en echte PHP-cache/read-only tests op geautoriseerde
   staging; daarna alleen goedgekeurde marker/sitebestanden via reguliere GitHub/
   SFTP. Verifieer hashes op beide domeinen, twee klanten met dezelfde cache (geen
   tweede download), actuele meettijd, stale/no data/map mismatch.
4. NDW-label alleen daadwerkelijk geschat bij actueel en exact matching. Buiten
   drie kaarten en bij lessen blijft bestaande simulatie actief.

## Gecontroleerde tests

30 PHP fixtures (mapping-SHA, DTD, kwaliteit, TTL, cache-lock/throttle/mode/
ownership), 5 HTTP entry-point tests, 12 consumer-tests, 7 Wereld-modeltests
groen. Drie handmatige standen direct tegen exacte oude motor vergeleken.
Werkelijke WebGL game met eigen lokale kaartassets en volledig geïntercepteerde
NDW-fixtures: 390px geldige data, 1280px geen data, 390px verkeerde kaart-SHA,
verlopen data en aparte exameningang. **5/5 groen**, nul JS fouten/ontbrekende
fixture-assets. Elk normaal scenario exact één same-origin request, examen nul.
390px scherm visueel geïnspecteerd: vier knoppen en duidelijke statustekst.
Geen productie- of externe netwerkrequests vanuit deze browserproef.
Parserproef #2780: echte 14:39 CET feed 1,25s / 6 MiB, 898 valide sites, nul
verschillen Python; kaart-SHA als metadata toegevoegd.

Reproduceer (PHP modules, Node en lokale Playwright/Chromium, eigen lokale
kaartbestanden): php test-ndw.php, sh test-http.sh, node test-consumer.mjs,
node --test test-ndw-runtime.mjs vanuit deze bronmap. Browserproef staat in
test-webgl.py; geef NDW_WEB_DATA en NDW_WEB_ALT eigen lokale assets.
Cloud-reset direct na de geslaagde testreeks; deze broncommit is uit exact
dezelfde gecontroleerde wijzigingen gereconstrueerd. Bij nieuwe kandidaat
alle tests opnieuw draaien vóór vrijgave.
