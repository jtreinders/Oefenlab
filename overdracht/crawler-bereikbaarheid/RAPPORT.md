# Onderzoek bereikbaarheid voor crawlers — 10 november 2026

Onderzocht vanaf actuele `main` **1f2dc0b2c7619107af083eac6f3e98677bd6f09a**. Branch `onderzoek/crawler-bereikbaarheid`. Geen publicatie, merge, DNS-, hosting- of workflowwijziging uitgevoerd.

## Conclusie en bewijskracht

**Een reproduceerbare HTTP-afwijking voor Bingbot is aangetoond op het gemeten netwerkpad. De oorzaak van algemene onbetrouwbare externe bereikbaarheid is daarmee nog niet vastgesteld.** Alle 91 URL-metingen met de naam `bingbot` geven 429. Googlebot en OAI-SearchBot geven ieder 89 keer 200, één verwachte 404 op een verzonnen URL en één 403 op `versie.json`. Een afzonderlijke seriële herhaling op de homepage geeft ook met de volledige Bingbot-string 429, terwijl volledige Googlebot-, OAI-SearchBot- en browserstrings 200 geven. De foutbody zegt `Too Many Requests`.

Dit zijn echte HTTP-GET-verzoeken naar de publieke site vanuit een externe beheerde cloudomgeving, **via de verplichte uitgaande proxy**. Geen localhostresultaat, maar ook geen test vanaf echte Google-, Bing- of OpenAI-crawler-IP's. De proxy kan DNS, adresfamilie, certificaat en response beïnvloeden. `server: envoy` identificeert niet zelfstandig de originserver. Er is **geen geslaagde directe IPv4/IPv6-test**, geen onafhankelijk tweede meetnetwerk en geen inzage in hostinglogs of Search Console. Er wordt geen universele of blijvende bereikbaarheid geclaimd.

Het compacte [meetbestand](meting.json) bevat tijdstip, basiscommit, DNS-antwoorden, alle 273 URL/bot/statusmetingen, lokale metadata en representatieve ruwe headers/foutbody van de herhaling. De volledige uitvoer is opnieuw te maken met het script. De tweede volledige ronde gebruikte maximaal twee gelijktijdige verzoeken; de eerste vier. De gerichte herhaling was serieel. De definitieve scriptstandaard is serieel.

## Eerst gelezen

`AGENTS.md` volledig; `README.md`; `LABSTIJL.md`; `overdracht/ONTWERPSTANDAARD.md`; ontwikkelafspraken; `overdracht/SEO-PLAN.md`; `overdracht/seo-fase3a/LEESMIJ.md`; publicatieaudit van 27 oktober; actuele publicatie-/zipworkflows, zipgenerator, SFTP-publicatiescript en bestaande SEO-controle. Oudere overdrachtsclaims over online versies zijn historische metingen.

## Vastgestelde feiten

| Onderdeel | Bewijs en betekenis |
|---|---|
| DNS A | Apex én www: `213.249.67.30`, TTL bij opvragen circa 600 s |
| DNS AAAA | Apex én www: `2a01:448:2001::30`; dus IPv6 wordt aangeboden, werking nog niet rechtstreeks bewezen |
| CNAME | Google Public DNS geeft voor beide namen NOERROR zonder CNAME-answer; er zijn directe A/AAAA-antwoorden |
| Nameservers | `nsn1.mijndomein.nl`, `nsn2.mijndomein.nl`; geen CAA-answer aangetroffen (geen bewijs van TLS-fout) |
| HTTPS | GET werkt via de vertrouwde proxy zonder uitgeschakelde certificaatcontrole. Origincertificaat/SNI/keten moet rechtstreeks per familie worden getest |
| Redirects | HTTP-apex → 301 naar HTTPS-apex; HTTP-www → 301 naar HTTPS-www. HTTPS-www blijft 200, geen consolidatie naar non-www. `/index.html` blijft 200; homepagecanonical wijst naar `/` |
| Time-outs | Geen curl-time-out in de 273 metingen; hoogste totale gemeten tijd circa 1,894 s. Dit sluit incidentele uitval op andere tijdstippen/netwerken niet uit |
| Googlebot | Alle geteste bestaande HTML-/robots-/sitemaproutes 200; geen algemene user-agentblokkade aangetoond op dit pad |
| Bingbot | Alle 91 routes 429, inclusief robots.txt. Als dit ook de echte crawler treft, kan die de permissieve robotsregels niet betrouwbaar ophalen. Volledige user-agent bevestigt afwijking |
| OAI-SearchBot | Zelfde statuspatroon als Googlebot; geen algemene user-agentblokkade aangetoond op dit pad |
| `versie.json` | 403 met Googlebot, OAI-SearchBot en gewone curl; live commit en manifesthashes dus niet onafhankelijk vast te stellen. Dit bewijst geen achterstand en blokkeert niet op zichzelf HTML-indexering |
| `robots.txt` | Live 200 met Googlebot/OAI; inhoud laat iedereen toe, verwijst naar sitemap. Geen botgerichte Disallow in repository. Geen reden om onnodige uitzonderingsregels toe te voegen |
| Ontbrekende URL | 404 met Googlebot/OAI: geen algemene soft-404 op die proefroute. Bingbot krijgt ook daar 429 |
| Publicatie | Nachtelijke cronregels staan uit met toelichting SSH-time-outs vanaf GitHub. `workflow_dispatch` bestaat nog. PR/merge publiceert niet automatisch. SSH-poort 22 is een ander protocol dan HTTPS-poort 443 |
| Hostingbestanden | SFTP en zip nemen `site/` over; geen serverbuild. SFTP verwijdert niets, schrijft versie.json als laatste. Een groene upload is geen externe HTTP-controle. Niet door dit onderzoek opnieuw via SSH getest |

## Alle labs: metadata, inhoud en links

De catalogus telt 52 onderdelen met 51 unieke HTML-hoofdbestanden (een queryvariant deelt hetzelfde bestand). Ook catalogusvarianten en alle sitemapdoelen zijn via HTTP getest. De lokale scan omvat **alle 123 HTML-bestanden**, hun canonicals, robotsmetadata, meta-refresh en HTML-links; geen ontbrekende lokale HTML-linkbestemming gevonden. De tabel `local` in het bewijs maakt de uitkomst per pagina controleerbaar. Niet alle assets en JavaScriptgegenereerde URL's zijn daarmee live getest.

- De bestaande sitemap telt 56 URL's en ontbreekt voor 17 openbare hoofdbestanden uit de actuele catalogus. Waterlab was historisch uitgesloten wegens 404, maar geeft nu 200. Alle 17 nieuw gekozen expliciete `index.html`-/bestandsroutes zijn in de tweede meting met Googlebot/OAI HTTP 200. De sitemap op hosting is hiermee nog niet gewijzigd.
- 47 van de 51 unieke catalogushoofdbestanden hebben lokaal geen canonical. Ontbreken is geen crawlverbod. De aanwezige canonicals volgen de bestaande voorkeurs-URL; de bestaande SEO-contractcontrole slaagt. Geen massale metadatawijziging in gegenereerde labbestanden: dat vergt bijwerken van de juiste bronnen en afzonderlijke beoordeling van directory-/queryvarianten.
- Straling heeft bewust `noindex`; vraag-/licentiebeleid en bestanden blijven intact. Verder staan noindex-signalen op de afbeeldingenbibliotheek en drie ontwerpvarianten, en op de Straling-animatie. Geen algemene noindex in alle labs aangetroffen. De live robots/meta/canonical-signalen staan per geteste URL in het bewijs. Ruwe HTTP-headers zijn via het script te bewaren; X-Robots-Tag wordt in de definitieve scriptversie ook afzonderlijk uitgelezen.
- De homepage heeft lege vak-/resultaatcontainers die `homepage.js` met `onderdelen.js` vult. `<noscript>` bevat alleen een melding, geen labcatalogus. De vaste footer bevat wel links naar informatiepagina's; sitemap en bestaande vakinformatie bieden andere ontdekkingroutes. Dit is een bewezen afhankelijkheid van JavaScript voor de homepagenavigatie, geen bewijs dat Google de site niet kan renderen.
- 24 unieke catalogushoofdbestanden hebben geen vaste `<a href>` in de initiële HTML. Terugnavigatie en veel interactieve inhoud worden met scripts opgebouwd. Andere labs bevatten wel vaste tekst/uitleg/links. HTML-tekst hebben betekent niet dat alle leerinhoud zonder JavaScript bruikbaar is. Er is geen browserrenderingtest of meting van werkelijk geïndexeerde inhoud uitgevoerd; volgens AGENTS horen browserreeksen niet bij deze opdracht zonder expliciete vraag daarnaar.

## Veilige wijzigingen

1. `site/sitemap.xml`: 17 bewezen via HTTP bereikbare openbare hoofdbestanden toegevoegd, totaal 73 URL's. Geen query-/fragmentvarianten, Straling, ontwerpvarianten of oude meta-refreshroutes toegevoegd. Geen fictieve lastmod.
2. `tools/test-crawler-bereikbaarheid.py`: zelfstandig extern auditscript met DNS via DoH, alle catalogus-/variant-/sitemapdoelen, drie botnamen, HTTP→HTTPS/www-varianten, ontbrekende pagina, robots, headers, redirectketens, timing, TLS-resultaat, lokale metadata en interne links. Foutdiagnoses scheiden DNS, proxy-DNS, verbinding, TLS, time-out, redirectlus, HTTP-toegang/limiet en server/proxyfouten. HTTP 429 wordt uitdrukkelijk geen bewezen botblokkade genoemd.
3. `bronnen/tests/crawler-diagnose.py`: kleine lokale fixture controleert echte curl-GET, redirect, foutstatus en diagnostiek.
4. Dit rapport en compact meetbewijs.

Geen labcode, bron/distributiebouw, homepage, styling, robotsbeleid of publicatieworkflow gewijzigd. De opdracht geeft scope voor dit hulpmiddel onder `tools/` en de sitemap; bestaande scopebeperkingen uit AGENTS zijn gerespecteerd. Publicatie blijft een afzonderlijke handeling.

## Nog onbewezen vermoedens en hostingacties

1. **Bingbot-limiet/botfilter:** hostingbeheerder moet access-/error-/WAF-/mod_security-/rate-limitlogs op de meettijdstippen vergelijken met user-agent en bron-IP. Laat controleren of er een bestaande Bingbotregel, gedeelde IP-limiet of upstreamfilter actief is. Ook de cloudtussenlaag is nog niet uitgesloten. Laat echte Bing Webmaster Tools URL-inspectie uitvoeren. Schakel geen beveiliging breed uit en behandel een nagebootste user-agent niet als geverifieerde botidentiteit.
2. **IPv6-route of vhost:** een gepubliceerde AAAA kan externe clients via een andere route sturen. Er is nog geen bewijs dat deze route kapot is. Test poort 443/80 en TLS/SNI rechtstreeks over IPv4 én IPv6 vanaf twee externe netwerken. Alleen bij aangetoonde IPv6-storing de route/vhost laten repareren; AAAA niet op vermoeden verwijderen.
3. **Certificaat/redirects:** verifieer publiek certificaat, SAN's voor apex/www, volledige keten en expiratie. Stel na hostingbeoordeling een permanente www→non-www-redirect in met behoud van pad/query en geldig HTTPS op www. Dit is URL-consolidatie, geen bewezen oplossing voor 429.
4. **Publicatieversie:** onderzoek de 403 op versie.json en controleer actuele publicatie via toegestane hostingtoegang of bestands-/hashcontrole. Hervat nachtpublicatie pas wanneer SSH-toegang en de gewenste publicatieprocedure expliciet zijn geregeld. Geen SSH- of domeinsecrets nodig in dit rapport.
5. **Ontdekbaarheid zonder JavaScript:** voorstel voor een volgende scope: vaste vak-/lablinks in de homepage, of een statisch openbaar overzicht uit de catalogus. Laat ontwerp en actualisering daarbij expliciet beoordelen. Sitemaptoevoegingen verbeteren ontdekking maar herstellen geen HTTP 429 of ontbrekende gerenderde inhoud.

## Reproductie en verificatie na publicatie

Benodigd: Python 3, `curl` met `%{json}` (7.70+), Node voor uitlezen van de bestaande catalogus. Vanuit de repositoryroot:

```sh
python3 tools/test-crawler-bereikbaarheid.py --output /tmp/oefenlab-proxy.json
python3 tools/test-crawler-bereikbaarheid.py --url https://jtreinders.nl/ --output /tmp/oefenlab-home.json
```

Op een **externe machine met directe publieke IPv4 én IPv6**, buiten deze verplichte cloudproxy:

```sh
python3 tools/test-crawler-bereikbaarheid.py --direct --output /tmp/oefenlab-direct.json
```

`--direct` test elk doel expliciet met curl `-4` en `-6`, zonder proxy. Een machine zonder IPv6 levert geen bewijs tegen de hosting: vergelijk met een bekende werkende IPv6-host en netwerkroute. Default is serieel; `--workers 2` is optioneel. Exit 1 betekent HTTP-/netwerkafwijking, robotsblokkade of lokale kapotte link, niet automatisch een sitefout: lees de diagnoses en headers. De verwachte 404-proef hoort 404 te geven. Expliciete noindex is als aandachtspunt opgenomen; bij Straling is die opzettelijk. Metadata en toegankelijkheid voor echte bots vereisen interpretatie, ook bij exit 0.

Na afzonderlijke publicatie:

1. Haal robots.txt en sitemap.xml opnieuw op; vergelijk de sitemap met de branch (73 unieke URL's) en controleer alle nieuwe URL's met bovenstaande audit. Een merge alleen is onvoldoende.
2. Herhaal direct IPv4/IPv6 vanaf twee netwerken, op meerdere tijdstippen en met de volledige botstrings uit `samples`. Bewaar JSON-tijdstippen en controleer responses, TLS, redirects, X-Robots-Tag, canonical en noindex. Verwacht publiek 200; respecteer Retry-After bij 429.
3. Laat hostinglogs de betreffende verzoeken bevestigen. Gebruik Google Search Console live URL-test, Bing Webmaster Tools en, waar beschikbaar, echte OAI-SearchBot-verzoeken met geverifieerde herkomst. Gespoofte botnamen alleen bewijzen geen crawlerbereikbaarheid.
4. Dien de sitemap in bij Google/Bing en controleer daarna indexdekking en gekozen canonicals. Indexering of AI-opname is niet gegarandeerd door HTTP 200.

## Lokale validatie

`python3 tools/controleer.py`: alles in orde (123 HTML, 52 onderdelen). `python3 bronnen/tests/seo-controles.py`: 73 sitemapdoelen, robots/canonical/noindex/interne links en negatieve bronregressies geslaagd. `python3 bronnen/tests/audit-controles.py`: geslaagd. `python3 bronnen/tests/crawler-diagnose.py`: geslaagd. Python-compilatie geslaagd. De externe audit geeft terecht een niet-nul exit wegens 429 en 403. Browserreeksen en labmodeltests zijn niet gedraaid; labcode en vormgeving wijzigen niet.
