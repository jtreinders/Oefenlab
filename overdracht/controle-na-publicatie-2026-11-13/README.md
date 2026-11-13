# Controle na gemelde herpublicatie — 13 november 2026

**NO-GO: De gepubliceerde versie is niet aantoonbaar correct of belangrijke URL’s blijven onbereikbaar.** De homepage werkt voor de gewone testagent, maar `/versie.json` blijft 403/429 geven. Een gepubliceerde commit en volledig afgeronde upload zijn niet vastgesteld. Live homepage en sitemap verschillen bovendien van main. De bevestiging van de gebruiker dat opnieuw is gepubliceerd is het uitgangspunt; het beschikbare technische bewijs bevestigt die publicatie niet.

## Basis en actieve controles

Controle op 2026-11-13, circa 21:09–21:15 UTC. Nieuwste main: `7b3d155821d5fe93741b4b25adfb54e686dbb827`; aan het einde opnieuw via `git ls-remote` gecontroleerd. Gelezen: AGENTS.md, rapportage en wijzigingen uit PR #465/#466, `overdracht/eenvoudige-sftp-publicatie/README.md`, `overdracht/publicatie-http-2026-11-13/README.md`, publicatieworkflow en bijbehorende scripts. Beide PR’s zijn gemerged; #466 als `551a2969092975838fa8b39fd19eea3e49c9d25c`.

De verbeterde controles staan daadwerkelijk op main: rooktest gebruikt `http_inhoud.valideer`, controleert apex én www, MIME/HTML/robots/XML/JSON, verwachte commit, volledig manifest en bytes van acht paden. HTTP 200 met verkeerde inhoud faalt. Diagnose gebruikt dezelfde structuurvalidator, bewaart bodyhash en noemt HEAD expliciet geen bodybewijs. De nieuwe diagnoserun heeft deze code uitgevoerd. De rooktest is in de nieuwste publicatierun **niet uitgevoerd**.

Actuele workflow `publiceer-automatisch.yml` start uitsluitend handmatig; `wijzigingen` vereist main en `SFTP_PUBLICATIE_ACTIEF == 'true'`. De nieuwste run is handmatig gestart en toch volledig overgeslagen bij deze eerste voorwaarde. De exacte actuele variabelewaarde is niet uitgelezen of gewijzigd. Oudere overdrachtsdocumentatie noemt nog automatisch publiceren na merges; dat is achterhaald door het besluit van 11 november, AGENTS.md en de huidige workflow.

## Publicatiebewijs

| Run | Commit / uitkomst | Upload en rooktest |
|---|---|---|
| [43506263738](https://github.com/jtreinders/Oefenlab/actions/runs/43506263738), 20:57:19 UTC, nieuwste | `7b3d155821d5fe93741b4b25adfb54e686dbb827`, skipped | Alle acht jobs overgeslagen; publiceren heeft nul stappen. Geen upload, geen geslaagde publicatie- of rooktest. |
| [42907185399](https://github.com/jtreinders/Oefenlab/actions/runs/42907185399), 10 november, laatste uitgevoerde uploadpoging | `9dfd9f680d3a71aa701a2f9686c9876bff0ea8f1`, failure | Joblog opnieuw gelezen: vier verbindingspogingen, `SFTP mislukt: TimeoutError`; geen voltooide upload, rooktest overgeslagen. |
| [42900278612](https://github.com/jtreinders/Oefenlab/actions/runs/42900278612) | success op runniveau | Jobs gecontroleerd: publicatiejob overgeslagen; groen is hier geen publicatiebewijs. |
| [40595659330](https://github.com/jtreinders/Oefenlab/actions/runs/40595659330), 27 oktober, historische succesvolle publiceren-job | `e4c6416e058fae0b54fc7db55e71974ebadfdbe3` | Log opnieuw gelezen: 1078 ongewijzigd, 0 nieuw, 0 gewijzigd, 0 gepubliceerd. Oude implementatie; geen bewijs van huidige live bytes of aangescherpte rooktest. |

De workflowhistorie (eerste 100 runs van deze publicatieworkflow) is gecontroleerd; geen recentere geslaagde upload aangetroffen. Runs 43097448315 en 43098345692 zijn nog queued zonder conclusie; ongemoeid gelaten. Publicaties buiten Actions zijn niet uitgesloten, maar hun commit en manifest ontbreken.

De uploader selecteert alle gewone bestanden onder site/, inclusief verborgen bestanden, behalve versie.json dat hij opnieuw genereert. Ongewijzigde bestanden worden alleen overgeslagen na vergelijking met echte remote SHA256; actuele bestanden krijgen 0644, directories 0755. Het manifest wordt als laatste geschreven. Geen selectiecategorie gevonden die robots/sitemap of JSON wegfiltert. **Niet aangetoond welke bestanden bij de gemelde herpublicatie ontbreken of zijn overgeslagen**: deze run heeft geen uploadinventaris en het publieke manifest is onbereikbaar. Het oude historische aantal ongewijzigd is geen actuele inventaris.

## Nieuwe HTTP-diagnose

Bestaande alleen-lezen Action [43508382086](https://github.com/jtreinders/Oefenlab/actions/runs/43508382086), main-commit hierboven, success. Meting start 21:11:32 UTC; job 21:11:08–21:12:08 UTC. Regressietests en artifactupload geslaagd. Artifact `http-diagnose`, ID `14076238048`, vervalt 20 november; SHA256 ZIP `9fa1032912d3286b211808ef7e60a6dcfb1fe99534791d861e1a35b8a475aa01`. CLI-download werd geweigerd door de downloadroute; via de GitHub-connector is het artifact wel gedownload en gelezen.

80 native IPv4-verzoeken, geen curlfouten of redirects. 29 GET’s hebben geldige structuur; 29 HEAD’s hebben passend type maar geen bodybewijs; 22 verzoeken geweigerd/beperkt. Een groene diagnose betekent alleen dat de meting is uitgevoerd.

Getallen per cel: GET / HEAD. Gewoon = `Mozilla/5.0 (compatible; Oefenlab-diagnose/1.0)`. Alle botnamen hieronder zijn nagebootst.

| Host/pad | Gewoon | ChatGPT-User | OAI-SearchBot | PerplexityBot | bingbot |
|---|---|---|---|---|---|
| jtreinders.nl/ | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 |
| jtreinders.nl/robots.txt | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 |
| jtreinders.nl/sitemap.xml | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 |
| jtreinders.nl/versie.json | 403 / 403 | 403 / 403 | 403 / 403 | 403 / 403 | 429 / 429 |
| www.jtreinders.nl/ | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 | 429 / 429 |
| www.jtreinders.nl/robots.txt | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 |
| www.jtreinders.nl/sitemap.xml | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 | 200 / 200 |
| www.jtreinders.nl/versie.json | 403 / 403 | 403 / 403 | 403 / 403 | 403 / 403 | 429 / 429 |

| Antwoord | Content-Type | Inhoud / vergelijking |
|---|---|---|
| Homepage 200, beide hosts | text/html | Herkenbare Oefenlab-HTML, 4492 bytes; verschilt van main (4358 bytes). |
| robots.txt 200, beide hosts | text/plain | Geldige regels, 295 bytes; bytegelijk aan main; User-agent: * met lege Disallow. |
| sitemap.xml 200, beide hosts | text/xml | Geldige sitemapstructuur, 12193 bytes; hash verschilt van main (6528 bytes). Eerdere inventaris: live 137 URL’s, main 75; workflow-lastmod verklaart extra URL’s niet. |
| versie.json 403 | text/html | 146 bytes, HTML “403 Forbidden”; geen JSON-manifest. |
| versie.json / www-homepage 429 met bingbot | text/html; charset=iso-8859-1 | 227 bytes, HTML “429 Too Many Requests”; geen gevraagde inhoud. |

HEAD valideert nooit bodyinhoud. Bij versie.json is ook het HEAD-type fout. Alle individuele statuscodes, types, inhoudsoordelen, redirects, UTC-tijden en GET-SHA256’s staan in [verzoeken.csv](verzoeken.csv), inclusief de aanvullende meting. SHA256’s voor HEAD zijn bewust leeg.

### Manifest en bestandsvergelijking

Gepubliceerde commit: **onbekend**. `/versie.json` is de blokkade; geen claim dat live overeenkomt met main. Lokaal inventariseert main 1419 bestanden voor het gegenereerde manifest. Er is geen live hashkaart om die volledige verzameling mee te vergelijken. Alleen de onderstaande ontvangen bytes zijn vergeleken; een bestandshash bewijst op zichzelf geen commit. Sitemapbytes worden in de pipeline verrijkt met lastmod en mogen daardoor afwijken, maar het aanwezige URL-verschil blijft onverklaard.

| Bestand / antwoord | SHA256 |
|---|---|
| Live / (200) | `2b3cd804be85ba2834744d6a6c5990218f13d3cad2489bae5104522b9efa2196` |
| Main / | `282fed3b4b3af87514c5f53f0a871040c4a0478c5629a69bf6cef7608cf0eb2d` |
| Live /robots.txt (200) | `eceb8e6761a38baa1014d8abedb2aba63429c3d5477f2fc566727e587d6b0ac2` |
| Main /robots.txt | `eceb8e6761a38baa1014d8abedb2aba63429c3d5477f2fc566727e587d6b0ac2` |
| Live /sitemap.xml (200) | `420fdadbec7dcba26e624e6c36643768c2f8c22803395d1cf63461b1a1db6753` |
| Main /sitemap.xml | `825d86818e252d263edc518eeafc32f06cfddef7be5dba189b52b17e05fed223` |
| Live /versie.json (403) | `32f2fa940d4b4fe19aca1e53a24e5aac29c57b7c5ee78588325b87f1b649c864` |

IPv4: beide hosts A 213.249.67.30; alle native antwoorden van dit doeladres. AAAA 2a01:448:2001::30 bestaat voor beide hosts. Actions heeft geen lokale IPv6-route (errno 101), dus IPv6 niet testbaar; geen hosting-IPv6-fout bewezen. De Codex-proxy bepaalt de originverbinding; curl -4/-6 zou hier geen betrouwbare originvergelijking geven.

## Vergelijking met eerdere diagnoses

| Meting | 200 | 403 | 429 |
|---|---:|---:|---:|
| Eerste | 58 | 17 | 5 |
| Tweede | 80 | 0 | 0 |
| Laatste vóór gemelde publicatie | 58 | 16 | 6 |
| Nieuw, 21:11 UTC | 58 | 16 | 6 |

De nieuwe uitkomsten en de GET-hashes voor homepage/robots/sitemap/403 zijn gelijk aan het eerdere rapport. Geen meetbare verbetering na de gemelde publicatie. Tegenover de eerste diagnose is één 403 vervangen door een 429; dit bewijst geen herstel. De tweede diagnose leverde ook voor machinebestanden text/html en gooide bodies weg: de 80 status-200’s bewijzen geen correcte inhoud. Challenge/tussenpagina blijft een hypothese voor die historische run; de body ontbreekt. De nieuwe validator zou HTML bij robots/XML/JSON afkeuren; in deze nieuwe run is geen ongeldige 200 aangetroffen.

## Zoekmachinebereikbaarheid

Aanvullend 32 verzoeken via de beheerde Codex-proxy, Googlebot en GPTBot, beide hosts, alle vier paden, GET én HEAD. Geen redirects of curlfouten. Dit is een andere bronroute dan native Actions en telt niet mee in de vergelijkbare 80-verzoekenmatrix.

| Nagebootste agent | Homepage, robots, sitemap | versie.json | Route |
|---|---|---|---|
| Googlebot | Beide hosts GET/HEAD 200; GET geldig en gelijke hashes aan Actions | Beide hosts GET/HEAD 403 | Codex-proxy |
| GPTBot | Beide hosts GET/HEAD **403** | Beide hosts GET/HEAD 403 | Codex-proxy |
| Bingbot | Apex-homepage, robots en sitemap 200; www-homepage GET/HEAD **429** | Beide hosts GET/HEAD **429** | Actions IPv4 |
| OAI-SearchBot | Beide hosts GET/HEAD 200; GET geldig | Beide hosts GET/HEAD 403 | Actions IPv4 |
| PerplexityBot | Beide hosts GET/HEAD 200; GET geldig | Beide hosts GET/HEAD 403 | Actions IPv4 |

GPTBot-403: dezelfde 146-byte HTML-hash als de versie.json-403; proxyheader server: envoy, geen identificerende WAF-header. De UA-afhankelijkheid is een aanwijzing voor filtering, geen bewezen verantwoordelijke regel of laag. Nagebootste Googlebot-toegang bewijst geen toegang voor Google.

**Geverifieerde crawlers:** geen accesslogs of geverifieerde crawler-IP’s beschikbaar; geen bewezen echte crawlerbereikbaarheid. **Google Search Console / Bing Webmaster Tools:** geen actuele URL-inspecties, exports of accounttoegang beschikbaar in deze taak. Eerdere Bing-meldingen zijn geen actuele bereikbaarheidstest. robots.txt laat crawlen toe, maar dat heft HTTP-weigeringen niet op.

## Aanvulling voor Mijndomein-ticket #243898

Voorbereid voor de eigenaar; niet verstuurd.

Na gemelde herpublicatie blijven dezelfde problemen bestaan. Correleer access-/WAF-/proxylogs voor beide hosts en doel-IP 213.249.67.30 met de exacte UTC-tijden en nagebootste UA’s in verzoeken.csv (Actions verzoekstarts 21:11:35.705–21:12:04.910 UTC; extra proxyroute verzoekstarts 21:12:00.095–21:12:18.002 UTC). Doel-IP is geen bron-IP. Vraag per match bron-IP, vhost/documentroot, status, upstreamstatus, regel-ID en rate-limitvenster op.

1. `/versie.json`: gewone agent, ChatGPT-User, OAI-SearchBot en PerplexityBot krijgen 403; bingbot krijgt 429, beide hosts en methoden. Googlebot krijgt via de proxy 403. Lees `/httpdocs/versie.json` alleen-lezen uit: commit, hashkaart, eigenaar/groep, mode, ACL’s en directoryrechten. Historisch is 0600 gemeld, huidige uploader zet 0644; huidige hostingrechten zijn niet vastgesteld. Bepaal of weigering uit rechten, padregels, WAF of upstream komt.
2. Bingbot-429 op www-homepage en beide versie-URL’s: vraag de matchende rate-limitregel en teller op. In geselecteerde Actions-headers geen Retry-After of identificerende WAF-header; status 429 past bij limiting, maar bewijst niet de oorzaak of echte botidentiteit.
3. GPTBot-403 op alle vier paden, beide hosts, beide methoden via de proxy: vergelijk met gelijktijdige Googlebot-200 op homepage/robots/sitemap. Vraag of UA-, bronroute- of reputatieregels matchen; geen algemene beveiligingsuitschakeling.
4. Verifieer de gemelde publicatiebron: nieuwste Actions-publicatie is volledig skipped. Welke procedure, commit en uploadinventaris zijn werkelijk gebruikt? Verklaar de afwijkende homepage en sitemap; vergelijk serverbytes en het manifest met de bedoelde commit. Controleer of apex en www naar dezelfde bedoelde documentroot wijzen.
5. Laat vanaf aantoonbaar werkende native IPv6-egress dezelfde GET/HEAD-inhoudscontrole uitvoeren op beide hosts. Onze runner heeft geen IPv6-route.

Eerstvolgende actie: eigenaar laat hostingbeheer het manifest en bovengenoemde logmatches alleen-lezen vaststellen en verheldert de werkelijk gebruikte publicatieroute. Daarna opnieuw deze diagnose en manifestvergelijking uitvoeren. Een eventuele nieuwe publicatie vergt een afzonderlijke opdracht; in dit onderzoek is die niet uitgevoerd.

## Vastlegging en validatie

Alleen dit nieuwe rapport en de compacte verzoekentabel toegevoegd. Geen educatieve apps, SEO-inhoud, vormgeving, workflows, hostingbeveiliging, sleutels, credentials of instellingen gewijzigd. Geen merge of publicatie gestart. Lokaal `python3 tools/controleer.py`: 125 HTML-bestanden, alles in orde; `python3 bronnen/tests/http-diagnose.py`: 7/7 geslaagd. Nieuwe Actions-diagnose en artifactupload geslaagd. Geen browsertests nodig voor deze rapportage. `git diff --check` gecontroleerd vóór oplevering.
