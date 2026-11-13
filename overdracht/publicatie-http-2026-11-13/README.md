# Publicatie en HTTP-inhoud — 13 november 2026

## Oordeel

**Publicatie nog niet vrijgeven.** De huidige live commit is onbekend; homepage en sitemap zijn aantoonbaar anders dan main. `versie.json` levert HTML met 403/429. De eerdere 80 HTML-200’s zijn met de nieuwe meting niet gereproduceerd. De verantwoordelijke hosting-/tussenlaagregel is zonder serverlogs niet bewezen. Er is geen bewezen repository-rewrite of uploadselectiefout gevonden; geen websitecode als hostingworkaround aangepast.

Basis: actuele main **fc619760ec3d47e4094348e814d625ff17c81006** (aan einde opnieuw gecontroleerd). [PR #465](https://github.com/jtreinders/Oefenlab/pull/465) staat open, is niet gemerged. Alleen de rapportage daaruit gelezen; deze reparatie is rechtstreeks van main afgesplitst. [PR #462](https://github.com/jtreinders/Oefenlab/pull/462) is gemerged als `0a27afdf2067f2c738edcea066f6027b0715737d`.

## Metingen en inhoud

Dezelfde begrensde matrix: beide HTTPS-hosts, `/`, `/robots.txt`, `/sitemap.xml`, `/versie.json`; GET en HEAD; gewone UA `Mozilla/5.0 (compatible; Oefenlab-diagnose/1.0)`, `ChatGPT-User`, `OAI-SearchBot`, `PerplexityBot`, `bingbot`. Geen retries of gewijzigde beveiliging. Nagebootste UA’s bewijzen geen toegang voor echte crawlers.

| Route en tijd UTC | Statussen | Betekenis |
| --- | --- | --- |
| Oud Actions #462, 06:28 | 58×200, 17×403, 5×429 | Geen bodies bewaard |
| Actions uit #465, 19:28 | 80×200, alle `text/html` | Body weggegooid; challenge/rewrite dus onbewezen |
| Beheerde proxy, 20:15:44–20:15:57 | 59×200, 18×403, 3×429 | 30 GET’s met geldige structuur; homepage/sitemap verschillen van main |
| [Nieuwe Actions-run 43500104553](https://github.com/jtreinders/Oefenlab/actions/runs/43500104553), 20:17:33–20:18:13 | 58×200, 16×403, 6×429 | 29 GET’s met geldige structuur, 29 HEAD’s zonder bodybewijs, 22 weigeringen/limieten |

Nieuwe Actions-meetcode: `debd7564fda5f00560844e3df5379da8e459b625`, uitsluitend diagnose gestart, geen publicatieworkflow. Artifact `http-diagnose` (ID `14074395069`, bewaartermijn 7 dagen) bevat per verzoek UTC, type, eerste 256 bytes, bodytitel, byteaantal, SHA256, validatie, redirects en geselecteerde headers. De blijvende Actions-summary bevat de volledige status-/uitkomstenmatrix. Een groene diagnoserun betekent dat de meting is uitgevoerd, geen publicatiegoedkeuring.

### Nieuwe native IPv4-matrix (GET / HEAD)

| Host/pad | Gewoon | ChatGPT-User | OAI-SearchBot | PerplexityBot | bingbot |
| --- | --- | --- | --- | --- | --- |
| apex / | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 |
| apex /robots.txt | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 |
| apex /sitemap.xml | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 |
| apex /versie.json | 403 / 403 | 403 / 403 | 403 / 403 | 403 / 403 | 429 / 429 |
| www / | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 | 429 / 429 |
| www /robots.txt | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 |
| www /sitemap.xml | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 |
| www /versie.json | 403 / 403 | 403 / 403 | 403 / 403 | 403 / 403 | 429 / 429 |

Alle HTTPS-verzoeken in deze twee nieuwe metingen: **geen redirects, geen curlfouten**. GET/HEAD verschillen alleen door de ontbrekende HEAD-body en bij de proxy één www/bingbot-homepageantwoord (GET 200, HEAD 429). Andere proxy-429’s: www/versie.json met bingbot GET/HEAD; overige versie-antwoorden 403. Er is hiermee geen bewezen verklaring op uitsluitend UA: bronroute, tijd, IP en providerregels kunnen meespelen.

| Bestand, beide hosts | Live GET-inhoud | Verwachting op main |
| --- | --- | --- |
| Homepage | 4492 bytes, `text/html`, begint `<!doctype html>`, titel “Oefenlab – oefeningen en simulaties voor het voortgezet onderwijs”; scripts homepage.js/onderdelen.js aanwezig | 4358 bytes; HTML geldig, maar live niet bytegelijk |
| robots.txt | 295 bytes, `text/plain`; begint `# Openbare inhoud mag worden gecrawld.`; `User-agent: *`, lege `Disallow:`, sitemapverwijzing | Bytegelijk aan main |
| sitemap.xml | 12193 bytes, `text/xml`; XML-declaratie gevolgd door `urlset` met sitemapnamespace; 137 URL’s volgens #465 | Main 6528 bytes, 75 URL’s. Verschil groter dan de lastmod-verrijking door de workflow |
| versie.json | 403: 146 bytes, `text/html`, titel en body “403 Forbidden”, footer nginx. 429: 227 bytes, `text/html; charset=iso-8859-1`, begint `<!DOCTYPE HTML PUBLIC`, titel “429 Too Many Requests” | JSON-object met volledige `commit` en `sha256`-map van alle geüploade sitebestanden |

Volledige SHA256 (proxy en native Actions leveren dezelfde gewone GET-bytes):

```text
live index.html   2b3cd804be85ba2834744d6a6c5990218f13d3cad2489bae5104522b9efa2196
main index.html   282fed3b4b3af87514c5f53f0a871040c4a0478c5629a69bf6cef7608cf0eb2d
robots beide      eceb8e6761a38baa1014d8abedb2aba63429c3d5477f2fc566727e587d6b0ac2
live sitemap.xml  420fdadbec7dcba26e624e6c36643768c2f8c22803395d1cf63461b1a1db6753
main sitemap.xml  825d86818e252d263edc518eeafc32f06cfddef7be5dba189b52b17e05fed223
403 HTML          32f2fa940d4b4fe19aca1e53a24e5aac29c57b7c5ee78588325b87f1b649c864
```

DNS native Actions: beide hosts A `213.249.67.30`, AAAA `2a01:448:2001::30`, NOERROR, geen CNAME-antwoord. Alle native remote-IP’s `213.249.67.30`; serverheader nginx. Geen Retry-After in de geselecteerde headers. IPv6 op Actions ontbreekt lokaal (errno 101), dus **niet getest**; geen bewezen IPv6-hostingfout. De proxy bepaalt zelf originverbindingen: daar geen IPv4/IPv6-originclaim, ook niet op grond van `curl -4/-6`. Het bestaande script gebruikt native IP-familiekeuze uitsluitend op Actions.

## Publicatiepipeline en herkomst

- Enige schrijver: `publiceer-automatisch.yml`, push naar main of handmatig, begrensd door `SFTP_PUBLICATIE_ACTIEF == 'true'` en succesvolle voorafgaande controles. `publiceer.yml` is uitsluitend proefrun/diagnose; `diagnose-publicatie.yml` en `diagnose-http.yml` lezen alleen. Geen tweede uploadroute toegevoegd.
- Laatste run op huidige main: [43412882121](https://github.com/jtreinders/Oefenlab/actions/runs/43412882121), overgeslagen. De activeringsvariabele is niet gewijzigd; overslaan bewijst niet welke configuratiewaarde nu is ingesteld.
- Laatste uploadpoging [42907185399](https://github.com/jtreinders/Oefenlab/actions/runs/42907185399), SHA `9dfd9f680d3a71aa701a2f9686c9876bff0ea8f1`: log van job `130149318630` meldt `SFTP mislukt: TimeoutError` na vier pogingen; HTTP-rooktest overgeslagen. Geen succesvolle publicatie van deze SHA bewezen.
- Laatste historische succesvolle **publiceren-job** in deze workflow: [40595659330](https://github.com/jtreinders/Oefenlab/actions/runs/40595659330), 27 oktober, commit `e4c6416e058fae0b54fc7db55e71974ebadfdbe3`. Log job `122517924795`: 1078 ongewijzigd, 0 nieuw/gewijzigd, “0 bestand(en) gepubliceerd”; het toenmalige proces zette tag `gepubliceerd` op die SHA. Tag staat daar nog. Historische manifestclaims zijn geen bewijs van de huidige HTTP-inhoud. De groene run `42900278612` is geen publicatiebewijs: alleen publicatietests slaagden, job publiceren was overgeslagen.
- Runs `43097448315` en `43098345692` staan nog `queued` zonder conclusie; niet gestart, geannuleerd of herhaald. Geen wijzigingen aan lopende/wachtende publicaties gedaan.
- Huidige uploader selecteert **alle 1413 gewone bestanden** uit site/, inclusief robots/sitemap/verborgen bestanden. Alleen het oude lokale versie.json wordt uitgesloten en opnieuw gegenereerd. Symlinks worden geweigerd, onbekende hostingbestanden blijven staan. Gelijke bestanden worden op echte remote bytes gecontroleerd; gewijzigde bestanden worden geüpload en herlezen. Geen bewezen ontbrekende uploadcategorie.
- Sitemap krijgt vóór SFTP lastmod-datums; eventueel IndexNow-verificatiebestand wordt lokaal aangemaakt en meegenomen. Manifest bevat de commit en SHA256’s van de resulterende lokale publicatie en wordt als laatste op `/httpdocs/versie.json` gezet. Huidige implementatie stelt 0644 in vóór/na rename. Dit is bestaand gedrag; in deze PR niet gewijzigd. De documentatie vermeldt historisch 0600 op versie.json; **actuele** eigenaar/rechten/ACL’s zijn niet gemeten. Zonder uitgevoerde upload zijn rechtenherstel en plaatsing dus niet opnieuw bewezen.
- Geen `.htaccess` of server-rewriteconfig in de repository. De afleverende vhost, WAF en eventuele onbekende bestanden op hosting zijn niet uit Git af te leiden. Tijd-/routeafhankelijke HTML-200’s en huidige 403/429’s bewijzen geen specifieke fallback. De juiste regel-ID, vhostconfig en actuele bestandsrechten ontbreken.

Live is dus aantoonbaar **niet bytegelijk aan de bedoelde main-publicatie**. Een huidige live commit kan niet uit HTTP worden afgeleid zolang versie.json geen manifest levert. Handmatige/provideruploads buiten deze pipeline zijn niet vanuit Actions uitgesloten.

## Gerichte reparatie en voor/na

1. Nieuw gedeeld `http_inhoud.py`: valideert MIME, robotsregels, sitemap-XML met namespace/locaties, JSON-manifest met commit/hashes en herkenbare homepage-HTML. Publicatierooktest vergelijkt verwachte commit, **volledige** lokale manifestinhoud en echte bytes. Diagnose meldt alleen structuur en vermeldt dat herkomst daarmee niet bewezen is.
2. Bestaande rooktest behouden, robots.txt en www toegevoegd. HTTP 200 met verkeerde inhoud/type faalt; foutmelding noemt URL en reden. Redirects blijven geweigerd bij publicatie. Bestaande retrygrens behouden. Body begrensd op 2 MiB.
3. Bestaande handmatige diagnose bewaart nu bodybewijs (256 bytes, titel, lengte, hash), inhoudsresultaat en UTC per verzoek. HEAD wordt nooit inhoudelijk goedgekeurd. De workflow blijft alleen-lezen en diagnostisch; geen nieuwe publicatiepoort of publicatierun gestart.
4. Homepage-test: sinds commit `f0cdc682141e43cf9fd4299f6f044011a6e2434c` is Nederlands actief met Grammaticalab. De eis “Nederlands ontbreekt” was achterhaald. Nu vergelijkt de test alle filteropties met de actuele catalogus, zodat zowel ontbrekende als onbedoelde extra vakken worden gevonden. Geen homepage-, SEO-, afbeelding- of appcode gewijzigd.

| Onderdeel | Voor | Na |
| --- | --- | --- |
| Diagnose | 2xx alleen “HTTP bereikbaar”, bodies weggegooid | GET structuur/content-type gecontroleerd, begrensd bewijs; HEAD expliciet onbewezen |
| Rooktest | Bytes op apex, manifestcommit/subsethashes; geen robots/typecontrole | Beide hosts; robots/XML/JSON/HTML, type, bytes en volledig manifest |
| Homepage-suite | #465 rapporteert 43/44; eis dat Nederlands ontbreekt | 44/44 op dezelfde main-site met alleen aangepaste testverwachting |
| Productie | Huidige live versie onbekend, onjuiste machineantwoord(en) | **Ongewijzigd**: alleen leesmetingen, geen publicatie of hostingwijziging |

## Validatie

Lokaal geslaagd: `tools/controleer.py` (125 HTML-bestanden); audit-, SEO-, indexerings- en crawlercontroles; 7 HTTP-tests, 14 SFTP-publicatietests, 9 publicatiediagnosetests, 12 workflowtests, 8 vindbaarheidstests. Fixtures testen ook HTML-200, verkeerd MIME bij bytegelijke inhoud, misvormde XML/JSON, afwijkende commit/onvolledig manifest, HEAD, ontbrekend bestand, echte lokale HTTP- en SFTP-overdracht. Vindbaarheid gebruikt mocks: geen echte IndexNow-melding verstuurd.

De expliciet onderzochte homepage-browsersuite is lokaal uitgevoerd met Chromium via `BASE_URL=http://127.0.0.1:8766 BROWSER_EXECUTABLE=/usr/bin/chromium node site/ontwerp/tests/homepage-b.cjs`: 44/44, geen JS-fouten/externe verzoeken. Geen brede appbrowser- of modelmatrix herhaald. `git diff --check` geslaagd. Geen upload, merge, herpublicatie, SSH-credential-, rechten- of beveiligingswijziging uitgevoerd.

## Technisch overzicht voor Mijndomein-ticket #243898

Dit overzicht is voorbereid, **niet naar de hostingprovider verstuurd**.

1. Correlatie gevraagd voor beide hosts en doel-IP `213.249.67.30` op **13-11-2026 19:28:23–19:29:07 UTC** (oude Actions: 80 HTML-200’s/openresty, circa 12 kB, `private, no-cache, no-store, must-revalidate, max-age=0`) en **20:17:33–20:18:13 UTC** (nieuwe native Actions: nginx, matrix hierboven). Het oude script bewaarde geen body: challenge en fallback kunnen voor dat tijdvenster nog niet bewezen worden. Laat access-/WAF-/proxylogs bron-IP, vhost, regel-ID, upstreamstatus en eventueel challengebody/rewritebestemming aanwijzen. Doel-IP is geen client-IP.
2. Controleer `/httpdocs/versie.json` alleen-lezen: bestaat het, is het een regulier bestand, welke commit/hashinhoud, owner/group, mode, ACL’s en bovenliggende directoryrechten? Historisch was 0600 gemeld; huidige repository-uploader gebruikt 0644 maar heeft geen bewezen recente succesvolle run. Bepaal of 403 uit bestandsrechten, vhost-/padregels of een tussenlaag komt. Vraag geen generieke beveiligingsuitschakeling.
3. Verklaar de zes native bingbot-429’s: apex versie GET/HEAD (20:17:50.481/52.796), www homepage GET/HEAD (20:17:55.178/57.552), www versie GET/HEAD (20:18:10.102/12.624). Exacte clienttijden en server-Date staan in het artifact; geen Retry-After. Een UA-naam alleen bewijst geen echte bot of botblokkade. Geef ook de regel-ID en betrokken bron-IP’s voor de route via de beheerde proxy, 20:15:44–20:15:57.
4. Bevestig documentroot/vhost voor apex en www, eventuele interne fallback naar HTML, en herkomst van live homepage/sitemap met bovenstaande hashes. Welke publicatie heeft de 137-URL-sitemap en afwijkende homepage geplaatst? Geen website-rewrite toevoegen om dit te maskeren.
5. Test beide hostnamen/SNI via native IPv6 naar `2a01:448:2001::30` vanaf werkende IPv6-egress: GET/HEAD, juiste Content-Type én echte bestandsinhoud. Onze runner heeft geen IPv6-route; daarmee is hosting-IPv6 niet beoordeeld.

Vervolg na serverbewijs: bepaal de bedoelde commit samen met de eigenaar; verifieer bytes/manifest op server en via HTTP. Eventueel publiceren pas na afzonderlijk besluit en een geslaagde bestaande publicatieroute met de aangescherpte rooktest. Deze PR geeft geen publicatietoestemming en verandert de activeringsschakelaar niet. Open #447/#438 raken publicatiebeleid; #461/#454/#459 veranderen site/sitemap op andere branches en zijn hier niet meegenomen.
