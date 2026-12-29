# Live verkeersdrukte – gecombineerde conceptintegratie

**Niet live.** Dit bouwt op bronproeven #2777 en #2780, oorspronkelijke runtime
beb7855601c1d04ccaf0e470aa57d92f7ad5e424. Herintegratie op main
651b621bc9cd5b0eddbf860fc66e413f1f4ecf17 (#2830).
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
  maximaal eens per 45s. Geen cookies, 10s begrensde timeout, abort bij verlaten Live.
  Controle iedere 15s; stale, null, onvoldoende data, onbekende kaart of PHP
  onbeschikbaar betekent vorige handmatige stand, nooit automatisch rustig.
- Server geeft per kaart SHA256 van de mapping; browser hasht de bestaande
  gecomprimeerde net.bin bytes uit de scenery-pin of dezelfde enkele net-download
  (geen tweede download; WebCrypto ontbreekt: Live niet beschikbaar). Alleen exacte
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
   met exact gepubliceerde net.bin hashes. De hermeting hieronder voltooit deze stap voor het huidige Groningen-net;
   consument weigert elke andere SHA. Bij elke latere netwijziging opnieuw genereren.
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

## Herintegratie en bronhermeting 29 december 2026 22:15 UTC (niet live)

- Nieuwste hoofdbranch 651b621 na gecombineerde scenery, fly-over en kaartkeuze;
  bestaande Utrecht-veilige autoroutes, stoeprand, B1 live OV en examens
  behouden. NDW-adapter wordt alleen bij keuze voor Live dynamisch geladen;
  een oude engine/HTML of ontbrekend WebCrypto verbergt de optie. Geen
  module-load van NDW in Varen, examen, rijles of proefkaarten. Bij een
  mislukte of HTML-response verdwijnt een eerdere lokale schatting direct;
  geen nieuwe motorweging bij een ongeldige, te oude of andere kaart-SHA.
- De officiële open [NDW meetdienst](https://docs.ndw.nu/producten/snelhedenenintensiteiten/)
  levert puntmetingen over één minuut, uitgedrukt in voertuigen per uur,
  onderscheiden naar rijstrook en richting. De gebruikte DATEX II v3 aparte
  feed en configuratie zijn gedocumenteerd; [CC0-gebruiksvoorwaarden](https://docs.ndw.nu/algemeen/data-gebruiksvoorwaarden/)
  opnieuw geraadpleegd. Geen individuele auto's, exacte verkeersdrukte per
  straat of filevoorspelling: de drie bands blijven verklarende
  simulatorheuristieken. Geen wijkdekking invullen op basis van ringmetingen.
- mapping.json en site/.../ndw-mapping.json zijn exact gelijk. De 1072
  koppelingen (G349, U189, A534) hebben dezelfde locatie-ID, versies,
  wegklassen/cellen als de vorige mapping; geen toegevoegd, verwijderd of
  gewijzigd meetpunt. Groningen-net na #2845, U/A onveranderd. De actuele
  SHA's en officiële downloadmetadata staan in hermeting-20261229-2215.json.
  De nieuwe config is gepubliceerd 22:13:00 UTC, meetfeed 22:14:00 UTC;
  oudste gebruikte metingen 22:11, verlopen op 22:16 UTC. Dit bestand is
  alleen historisch bronbewijs, geen publieke cache.
- Bruikbare metingen: Groningen ring199 (50 cellen), hoofdweg75 (38);
  Utrecht ring159 (46), hoofdweg12 (5); Amsterdam ring420 (92), hoofdweg10
  (6). Wijkwegen 4 (2), 3 (1), 0: onvoldoende. Bij deze late momentopname
  gaven zes voldoende categorieën rustig; niet verwarren met een normale
  spits of actuele toestand nu. PHP 882 geaccepteerde gematchte sites,
  geen versie- of stale-conflict in de opgeslagen meetminuut.
- Onafhankelijke Python en PHP-parsers kwamen overeen op 99 velden in
  9 categorieën (status, band, dekking, vertrouwen, medianen, meettijden,
  verdeling); geen verschil. PHP 8.4.29 lokaal uit officiële Debian-pakketten
  in geïsoleerde werkmap, 30 fixturetests en 5 lokale HTTP-endpointtests
  groen; Python 15, consumer 16, motor 7, exacte app-scope 4 en overige
  actuele runtime 72 tests groen. Geen hostingprobe, geen live metingen
  vanaf productie-PHP, geen browser opnieuw gestart in deze herintegratie.
- **HOLD**: actuele browser/WebGL-acceptatie op deze gecombineerde kandidaat
  en echte hostingacceptatie blijven vereist. Geen activeringsmarker,
  geen wijziging van workflow, PHP-configuratie, SFTP of productie. De
  vorige 5/5 native proeven gelden voor de oude kandidaat, niet voor deze.
