# NDW drukte-cache: serverprototype voor Oefenlab

**Niet live.** Dit bouwt voort op de Python-bronproef in #2777. Alle bestanden
blijven in bronnen, zonder runtime-/site- of workflowwijziging. In de volgende
combinatiestap pas het echte spel aansluiten.

## Uitgevoerde proeven

- DATEX II v3 afzonderlijke configuratie (14:35 CET, 29 dec 2026) met de drie
  **exacte huidige** spelnetten opnieuw gekoppeld: 1072 locaties:
  Groningen 349, Utrecht 189, Amsterdam 534. De 155.525-byte mapping bevat
  alleen openbare NDW locatie-ID, versie, indices, rijstrookaantal, spelwegklasse
  en 500m-cel; geen individuele auto's en geen persoonlijke gegevens.
  Hashes van de bijbehorende netten en config staan in `mapping.json`.
- NDW meetfeed 14:39 CET, 1,2 MB gzip, 68 MB XML. PHP 8.4.27 in geïsoleerde
  scratch-CLI met cURL, XMLReader, DOM en zlib: **1,25 seconde** voor
  gecontroleerd uitpakken en parsen, PHP piekgeheugen 6 MiB (limiet 96 MiB).
  20.770 landelijke metingen, 1072 mapped, 898 valide, 174 onvolledig/ongeldig,
  0 versieverschillen. PHP kwam op elk aggregaatveld en TTL exact overeen met
  de Python-referentie op dezelfde feed/config/netten: **0 verschillen**.
  De bijgewerkte momentopname is ~3,6 kB, geldig tot 14:41 CET;
  `php-momentopname.json` is historische testdata.
- 29 PHP fixture/beveiliging/cachetests, 5 lokale HTTP-tests, 10 JS
  consumertests geslaagd. PHP CLI en bibliotheken zijn uitsluitend lokaal
  uit SHA-geverifieerde Debian packages gebruikt; niet op Plesk geïnstalleerd.
- De PHP-cURL verbinding vanuit de geïsoleerde cloudomgeving gaf een
  connect-timeout (5s); de normale shell-curl kon de NDW feed ophalen. Geen
  TLS-verificatie uitgeschakeld. PHP host-egress is dus niet bewezen.
- Publieke HEAD op de bestaande live.php gaf HTTP 400/application/json en
  no-store; bewijst alleen dat die endpoint bestaat, niet de PHP versie, modules,
  FPM of CLI-scheduler op de hosting. Geen productiecode/testprobe daar uitgevoerd.

## Werking en opties

**Voorkeur: CLI scheduler** indien bestaande hostingvoorziening dit ondersteunt.
De CLI refresh haalt de vaste NDW HTTPS URL op, geen bezoekersparameters, en
ververst slechts indien de cache binnen 45s verloopt. Bij mislukking vorige
cache intact, vervalt automatisch. Voorbeeld:

```sh
php refresh.php --cache-dir /reeds-goedgekeurde/private/cache --mapping /pad/mapping.json
```

Cache dient owner-only 0700, niet publiek, dezelfde serviceaccount moet de
cache kunnen lezen; script niet in de publieke directory nodig. Cron elke minuut
indien al beschikbaar. Eén globaal nonblocking flock en een persistent minimum
60s tussen pogingen, ook bij fouten. Ruim tijdelijke bestanden op in finally.

**Alternatief voor eenvoudige Plesk publicatie zonder cron**: optionele
PHP-FPM on-demand na `fastcgi_finish_request()`. De HTTP-reader stuurt eerst
zijn JSON-response, daarna probeert een worker zo nodig dezelfde lock. Nooit
een netwerkcall in de browser, nooit een blocking download als
`fastcgi_finish_request()` ontbreekt. Eerste aanvraag zonder cache levert null/
fallback, volgende poll kan al data krijgen. Max één poging per minuut, 30s
totale wall-clock-limiet, maximaal 25s netwerk, 5s connect, geen redirects,
HTTPS TLS verificatie en vaste NDW URL. Gzip maximaal 8 MiB en uitgepakte XML
maximaal 256 MiB, streaming naar tijdelijk bestand; DTD/entity/NUL geweigerd,
XMLReader NONET en geen entity expansion, parser deadline. Een vastlopende
server kan toch een worker langer vasthouden; controleer werkelijke FPM pool,
request_terminate_timeout, beschikbare workers/geheugen/schijf en outbound HTTPS.
Geen webfetch wanneer FPM finish ontbreekt. Cli is daarom betrouwbaarder.

**Deployment blijft binnen bestaande `/httpdocs` SFTP scope:** later na
goedkeuring mogen alleen de endpoint/library, compacte openbare mapping (als
`ndw-mapping.json` naast de endpoint) en een expliciet markerbestand
`ndw-ondemand.enabled` worden geplaatst. Geen cache, ruwe feed, PHP executable,
testbestanden of installer uploaden. Marker staat **niet** in dit concept;
standaard is alles uit. Optioneel een reeds goedgekeurde private cache via
serverconfig `OEFENLAB_NDW_CACHE_DIR`, maar niet stiekem aanmaken of SFTP buiten
httpdocs. Zonder private pad gebruikt de geactiveerde variant een unieke
site-prefix in PHP system temp, afgeleid van canonieke docroot + effectieve
filesystem UID, niet Host header; alleen eigenaar-0700, lstat/geen symlink,
sticky gedeelde parent of private parent. Bij onveilige of niet bereikbare
temp/open_basedir: geen cache/geen refresh. Tijdelijke openbare NDW aggregaten,
geen secrets; cache purge of restart levert tijdelijk fallback. Dit is
getest op PHP CLI, niet op daadwerkelijke Plesk FPM of productiehosting.

## Kaartmapping onderhouden

```sh
python maak_mapping.py --config configuratie.xml.gz \
  --kaart Groningen=/pad/net.bin --kaart Utrecht=/pad/utrecht/net.bin \
  --kaart Amsterdam=/pad/amsterdam/net.bin --output mapping.json
```

Gebruik dezelfde `ndw_drukte.py` en dependencies uit #2777. Verifieer iedere
nieuwe kaartrelease tegen de hashes in mapping; bij gewijzigde kaartnetten
mapping opnieuw bouwen/valideren; NDW configversiemismatch sluit locatie uit.
Bij grote configwijziging of onvoldoende dekking mapping opnieuw genereren
in een geplande build; geen live locatieconfig download in iedere request.
Meetdata wordt periodiek geactualiseerd, vaste mapping is een bronartifact.

## Runtime consumercontract

`drukte-consumer.mjs` en test zijn losse module, **niet** in app.js opgenomen.
Koppeling met gecombineerde runtime door verkenmodus-agent. Schema 1 en bron
NDW, huidige publicatie- en meetdatums en `vervaltOp` checken; drie bekende
wegtypen en drie bekende labels; minimaal 3 meetlocaties over 3 cellen,
beperkte/redelijke betrouwbaarheid. Fetch alleen same-origin
`./drukte.php`, zonder credentials, met 3s timeout; geen NDW-file bij leerling.
Handmatige rustig/normaal/druk blijft altijd beschikbaar. Null, no data, stale,
netwerkfout => bestaande handmatige/normale simulatie. Geen nul verkeer.
Toon bron, lokale meettijd en aantal meetlocaties; **geschat verkeer, geen
individuele echte voertuigen**. Wijkdekking in alle steden onvoldoende.
UI mag uitsluitend geleidelijk spawnfrequentie regelen, nooit voorrang of
veilig verkeersgedrag. Geen browseridentiteit of route uploaden.

## Lokale controles

PHP >=8.1 met cURL/DOM/XMLReader/zlib/JSON, Python >=3.10, Shapely>=2, PyProj>=3,
Node recente LTS. In PHP CLI: `php test-ndw.php`, `sh test-http.sh` (optioneel
PHP_BINARY pad) en `node test-consumer.mjs`. De lokaal geïsoleerde PHP 8.4 CLI
met modules heeft alle checks doorlopen. Het echte FPM post-response traject
is niet beschikbaar in de lokale PHP CLI; wel zijn gedeelde refreshlogic,
nonblocking lock, throttle, timeout/sizebeperking, symlink/mode checks,
cache-stale fallback, HTTP-route en vergelijking getest. **Nog geen live
deployment voordat hostingcompatibiliteit incl. PHP egress/FPM/temp bewezen
is**. Nooit debug/phpinfo op productie publiceren; gebruik bestaande geautoriseerde
hostingcontrole/CLI of een apart goedgekeurde staging. Bron: NDW open data CC0
[voorwaarden](https://docs.ndw.nu/algemeen/data-gebruiksvoorwaarden/).
