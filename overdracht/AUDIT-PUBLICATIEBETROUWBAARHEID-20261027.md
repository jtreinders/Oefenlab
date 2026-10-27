# Audit betrouwbaarheid publicatie Oefenlab

Peildatum: 27 oktober 2026. Onderzochte main: [`b13870e8aaf70ce49d56935455955116973d41ac`](https://github.com/jtreinders/Oefenlab/commit/b13870e8aaf70ce49d56935455955116973d41ac). Eigen branch: `audit/publicatiebetrouwbaarheid`, rechtstreeks vanaf die actuele main. Dit rapport en de bewijsbestanden vormen uitsluitend documentatie. Er is geen publicatie gestart, geen productiecode, workflow of hostinginstelling gewijzigd en niets gemerged.

## Oordeel

Een merge geeft **geen garantie op onmiddellijke of eerstvolgende-ochtendpublicatie**. Er bestaat een bruikbare publicatieroute met lokale controles, SSH-hostcontrole, reservekopieën en SHA-256-controle van geüploade bestanden. De keten eindigt echter bij SFTP en een versiemanifest; automatische verificatie van de publiek geserveerde website ontbreekt. Eén falende app-test blokkeert alle nachtelijke wijzigingen. Planning, annulering en verbindingsproblemen kunnen de achterstand verlengen.

De achterstand is bij deze audit aantoonbaar: het live manifest noemt `1ed812151fa3347e472d7f00a146edcfff4f9e32`, gepubliceerd op **26 oktober 19:55:32 UTC**. Main staat op `b13870e`. De homepagebestanden zijn op het meetmoment gelijk aan main, terwijl onder andere terugnavigatie, Rekenhuis, Rekenlab en Buffers nog de oudere bytes hebben. Dat onderscheid is essentieel: een zichtbare homepage kan actueel zijn terwijl recent gewijzigde labs dat niet zijn.

Er zijn bovendien drie verschillende versiesignalen: tag `gepubliceerd` wijst nog naar `833e5397f03c33b482d23561fc926a96672b2b44`; het live manifest noemt `1ed8121`; de notities bij release `laatste` noemen `b13870e` (zipasset bijgewerkt op 26 oktober 21:12:16 UTC). De release is geen hostingpublicatie en de handmatige upload werkt de nachtelijke tag niet bij. Deze signalen zijn dus niet onderling uitwisselbaar.

Dit is een tijdgebonden oordeel. De audit bewijst geen algehele onbeschikbaarheid, geen foutieve hostingroot en geen cacheprobleem. De vier hieronder genoemde 404's betreffen nieuwe bestanden op main; daarmee is niet bewezen dat de oudere live Buffers-pagina die bestanden al nodig heeft.

## 1. Bronnen en bewijsgrenzen

Gelezen: [AGENTS.md](../AGENTS.md), [README.md](../README.md), alle acht bestanden in [.github/workflows](../.github/workflows/), de vier [.github/scripts](../.github/scripts/), [controleer.py](../tools/controleer.py), [browsertest.py](../tools/browsertest.py), [maak-site-zip.py](../tools/maak-site-zip.py), de homepage-regressietest en relevante app-tests.

Relevante overdrachten: [historische homepage-afronding en Waterlab-meting](homepage-b-afronding/LEESMIJ.md), [B2-status en acceptatie](HOMEPAGE-B2-STATUS-EN-ACCEPTATIE-20261024.md), [B2-stap 9](HOMEPAGE-B2-STAP9-ACCEPTATIE-20261025.md), [historische Buffers-publicatiecontrole](buffers-6vwo-publicatiecontrole.md), [actuele Buffers-overdracht](buffers.md) en [elektrochemielab-navigatie](elektrochemielab-fase7b-navigatie.md). Historische teksten zijn geen bewijs van de huidige live toestand. Zo noemt de oude Buffers-controle nog een niet ingecheckte kandidaat, terwijl main inmiddels de app bevat.

Controleerbaar bewijs:

- [HTTP-metingen](audit-publicatie-20261027/http-metingen.json): URL, UTC-tijdstip, status, headers, lengte, werkelijk opgehaalde SHA-256 en vergelijking met main en live manifest. Geen vergelijking uitsluitend op basis van een versienummer.
- [Live manifest op meetmoment](audit-publicatie-20261027/versie-live.json): bewaarde response, te controleren tegen de manifesthash in de metingen.
- [Actions-bewijs](audit-publicatie-20261027/actions-bewijs.json): beperkte snapshots van runs/jobs en relevante logregels, met verwijzingen naar GitHub.
- [Live browsercontrole](audit-publicatie-20261027/browser-live.json), [meetmethode en reproduceerproeven](audit-publicatie-20261027/METHODE.md); de bevindingen en lokale controles staan in §5 en §9.

De repositoryconfiguratie en publieke HTTP-responses zijn onderzocht. Plesk-vhostconfiguratie, DNS-routing, daadwerkelijke secretwaarden en persoonlijke notificatievoorkeuren zijn niet ingezien. Er is geen SSH/SFTP-login vanuit de auditsessie uitgevoerd. Een publiek antwoord via deze netwerkroute bewijst niet wat iedere bezoeker met een bestaande browsercache ziet.

## 2. Welke workflows doen wat?

| Workflow | Start en voorwaarden | Tests/publicatie/release |
|---|---|---|
| [Controle en zip](../.github/workflows/controle-en-zip.yml) | PR-events; push naar main; handmatig; herbruikbaar. Concept-PR's slaan de controle over. | `controleer.py` en `audit-controles.py`. Browserjob alleen bij `inputs.browsertests == true`, dus niet automatisch op een gewone PR/push. Homepage B2 heeft een afzonderlijke job op niet-concept-PR's, zonder padfilter. |
| Dezelfde workflow, job `zip` | Alleen push naar main, na `controle`. | Maakt `oefenlab-site.zip` en vervangt het asset bij release/tag `laatste`. Geen hostingupload. De zipjob wacht niet op een browserjob; release-notities waarschuwen daarvoor. |
| [Nachtcontrole en publicatie](../.github/workflows/publiceer-automatisch.yml) | Cron 21:00 én 22:00 UTC; tijdstap kiest passend bij zomer-/wintertijd 23:00 Europe/Amsterdam. Ook handmatig met optioneel `forceren`. | Vergelijkt `GITHUB_SHA` met tag `gepubliceerd`. Bij verschil: herbruikbare volledige browsercontrole, leerinhoud, Rekenlab en Rekenhuis. Alleen na alle vier: SFTP-publicatie, backupartifact, tag bijwerken. |
| [Publicatie Mijndomein](../.github/workflows/publiceer.yml) | Uitsluitend handmatig en alleen `refs/heads/main`. | Acties: `proefrun-site`, `publiceer-site`, `vergelijken`, `publiceer-leesmij`. Schrijven vereist exact `PUBLICEREN`. Sitepublicatie draait de lichte afsprakencontrole, niet de volledige nachtelijke suites. Na succes volgt een SemVer-mijlpaalcontrole. |
| [Leerinhoud en laadherstel](../.github/workflows/kwaliteitscontrole.yml) | Niet-concept-PR bij specifieke bron-/site-/gedeelde paden; handmatig; herbruikbaar in de nacht. | NaSk-buildcheck, Stoffenonderzoekslab opnieuw bouwen en diffcontrole, model-/beeldcatalogustests, browser-/laadherstel-/animatie-/kooktrajecttests. Geen hostingupload. |
| [NaSk Startlab](../.github/workflows/nask-startlab.yml) | Niet-concept-PR bij NaSk-paden; push naar specifieke featurebranch. | Bouw-/leerdoelcheck en app-/2D-/3D-browsercontrole. Deze afzonderlijke workflow wordt niet als geheel door de nachtworkflow aangeroepen. |
| [Rekenlab](../.github/workflows/rekenlab.yml) | Niet-concept-PR bij app-/gedeelde paden; handmatig; herbruikbaar in de nacht. | Modellen, bron/distributie, modules, mobiele bediening en antwoordvormen; Chromium en deels WebKit. |
| [Rekenhuis](../.github/workflows/rekenhuis.yml) | Niet-concept-PR bij Rekenhuis-/Rekenlab-/gedeelde paden; handmatig; herbruikbaar in de nacht. | Modellen, bron/distributie en browser-/fase-5A-/5B-koppelingstests. |
| [Rekenhuis 4D beoordelingspakket](../.github/workflows/rekenhuis-4d-beoordeling.yml) | Niet-concept-PR bij het reviewscript of deze workflow. | Modellen, volledige Rekenhuis-browsercontrole en beoordelingsartifact. Geen publicatie en geen nachtelijke aanroep. |

Niet iedere test die in `bronnen/` bestaat draait dus iedere nacht. Een groene PR-check betekent evenmin dat alle apps zijn getest. De GitHub branchresponse op het peilmoment meldde `protected: false` en geen vereiste statuschecks; dit bewijst niet dat er geen andere afspraken of autorisatiebeperkingen zijn, maar de gelezen branchmetadata toont geen afgedwongen groene mergepoort.

## 3. Wat gaat vanuit site/ naar hosting?

`sftp_publiceer_site.py` verzamelt recursief **alle gewone bestanden onder `site/`**, inclusief verborgen bestanden, afbeeldingen, fonts, `.mjs`-/browserdistributies, ontwerpvarianten en `site/ontwerp/tests/homepage-b.cjs`. Er is geen filter dat alleen catalogusapps, HTML of gewijzigde PR-bestanden publiceert. Bestanden buiten `site/`, zoals `bronnen/`, `tools/` en deze overdracht, worden niet geüpload. `site/versie.json` wordt overgeslagen en als nieuw gegenereerd manifest als laatste geschreven. Symbolische links blokkeren de SFTP-publicatie; een ontbrekende `site/index.html` eveneens.

Paden blijven relatief aan `site/`: `site/img/waterlab.jpg` wordt `/httpdocs/img/waterlab.jpg`, niet `/httpdocs/site/img/waterlab.jpg`. `DEPLOY_PATH`, na verwijderen van een afsluitende slash, moet exact `/httpdocs` zijn. De werkelijke domeinkoppeling aan die map wordt niet via HTTP geverifieerd. `SSH_HOST`, `SSH_USER`, `SSH_PRIVATE_KEY`, `SSH_KNOWN_HOSTS` en `DEPLOY_PATH` komen uit Actions-secrets/vars. Er is strikte hostkeycontrole; geen automatische acceptatie van onbekende hosts.

De zipgenerator neemt eveneens alle sitebestanden op, direct in de ziproot, met een nieuw manifest met commit, werkmapstatus en hashes. Hij test zipintegriteit, aanwezigheid van `index.html` en de bytes van ieder ingepakt bestand. De ziproute heeft geen even expliciete symlinkafwijzing als de SFTP-route. Bronwijzigingen onder `bronnen/` worden niet algemeen tijdens deploy gebouwd: de bijbehorende distributie moet correct op main staan; enkele suites controleren dat specifiek.

**Er wordt nooit verwijderd op hosting.** Bestanden die main verwijdert of terugdraait kunnen bereikbaar blijven. In de meting zijn `rekenen/navigatie.css` en `rekenen/navigatie.js` nog HTTP 200, terwijl ze op main ontbreken. In deze situatie staan ze ook nog in het oudere live manifest. Na een latere succesvolle upload kunnen zulke extra bestanden blijven bestaan zonder nog in het nieuwe manifest te staan.

## 4. Beveiligingen en hiaten in de keten

| Onderwerp | Bestaande controle | Resterend risico |
|---|---|---|
| Ontbrekende lokale bestanden/verkeerde paden | `controleer.py` controleert onder meer relatieve HTML-`src`/`href`, redirectdoelen, terugscript, catalogusbestanden en beelden. | Geen volledige parser voor alle CSS-urls, module-imports, dynamische fetches of pas na interactie geladen assets. |
| Laadfouten in apps | `browsertest.py` opent HTML-pagina's op lokale HTTP, op 1280 en 390 px, verzamelt pageerrors, externe requests en HTTP ≥400. | Slaat kleine HTML-bestanden (<1000 bytes) over; beperkte wachttijd en geen algemene interactiedekking. `requestfailed` zonder HTTP-response wordt niet afzonderlijk verzameld. Overloop is een waarschuwing. Geen hostingcontrole. |
| Ontbrekende remote bestanden | SFTP-`lstat` vindt nieuwe/ontbrekende bestanden; verkeerde bestandstypen blokkeren. | Alleen lokale kandidaten worden bekeken, geen inventaris/verwijdering van extra hostingbestanden. |
| Verouderde remote inhoud | Grootte plus hash uit vorig `versie.json`; zonder bruikbaar manifest wordt remote inhoud gelezen. | Bij bruikbaar manifest en gelijke grootte wordt de feitelijke remote inhoud niet gehasht. Externe wijziging met dezelfde lengte kan onterecht als gelijk gelden. |
| Uploadintegriteit | Tijdelijk bestand uploaden, teruglezen en SHA-256 controleren, vervolgens `posix_rename`. Manifest als laatste. | Verificatie betreft het tijdelijke SFTP-bestand, niet een HTTP-response vanaf het domein. Atomair per bestand, niet voor de gehele site. |
| Fout/herstel | Tot vier pogingen bij SSH-/OS-/EOF-fouten; backups van te overschrijven bestanden; artifact 7 dagen. | Geen automatische rollback. Bij een fout halverwege kunnen eerdere bestanden al vervangen zijn. Een herpoging kan een eerdere backup overschrijven met inmiddels bijgewerkte inhoud. Nieuwe bestanden hebben geen oude backup; het gegenereerde manifest wordt niet op dezelfde manier geback-upt. |
| Versie | Manifest met commit/hashes; nachtelijke tag `gepubliceerd`. | Tag wordt alleen door de nachtroute bijgewerkt. Handmatige sitepublicatie en zipupload kunnen een andere versie opleveren. Tag of manifest alleen bewijst geen volledige actuele HTTP-inhoud. |
| Volgorde | Beide SFTP-routes gebruiken dezelfde concurrencygroep; geen gelijktijdige publicatiejobs. | De geteste snapshot kan verouderen tijdens wachten; geen controle op een nieuwere reeds gepubliceerde commit vóór schrijven. De concurrencygroep garandeert geen oplopende commitvolgorde of behoud van elke wachtende run. |
| Release `laatste` | Asset wordt na lichte controle vervangen. | Meerdere main-runs hebben afzonderlijke concurrencygroepen. Een trager oud zipproces kan later eindigen; er is geen controle op actuele main vóór `--clobber`. Release/tagnaam of oorspronkelijke releasedatum is geen betrouwbaar deploybewijs. |

De risico's rond gelijke lengte en gedeeltelijke publicatie zijn lokaal met het bestaande script en een in-memory SFTP-dubbel gereproduceerd, zonder verbinding met hosting: een passend manifest plus afwijkende bytes van dezelfde lengte geeft `gelijk`; een gesimuleerde fout bij het tweede bestand laat het eerste nieuwe bestand staan zonder nieuw manifest. Dit bewijst de foutmogelijkheid, niet dat die de gemeten live verschillen heeft veroorzaakt.

## 5. Objectieve vergelijking live versus main

De bijgevoegde meting rond **27 oktober 05:07 UTC** vergelijkt het manifest met alle **1073** bestanden op main en haalt **35** geselecteerde URL's daadwerkelijk op. Het live manifest bevat 1071 bestanden: 19 main-bestanden hebben een afwijkende of ontbrekende manifesthash, twee manifestpaden ontbreken op main. De 35 HTTP-metingen omvatten alle 19 verschillen, die twee oude paden en 14 andere bestanden. Van de opgehaalde bestanden zijn 14 gelijk aan main; 17 andere HTTP-200-responses zijn gelijk aan het oudere manifest; vier nieuwe modules geven 404. Dit is geen volledige HTTP-hashcontrole van alle 1073 bestanden.

| Selectie | Werkelijk resultaat op hermeetmoment |
|---|---|
| `index.html`, `homepage.css`, `homepage.js`, `homepage-niveaus.js`, `onderdelen.js`, gedeelde CSS | HTTP 200 en SHA-256 gelijk aan main én ouder manifest: deze bestanden veranderden tussen die versies niet. |
| Waterlab-app en `img/waterlab.jpg` | HTTP 200 en gelijk aan main. De historische Waterlab-404 uit de overdracht is daarmee op dit meetmoment niet meer aanwezig. |
| Geodriehoek, Meetlab, Ecosysteemlab, Weerlab, Toetslab, Engelse literatuur | De geselecteerde HTML-bestanden zijn HTTP 200 en gelijk aan main. Dit bewijst geen volledige didactische werking of alle dependencies. |
| `terug.js`, `rekenen/start/index.html`, bestaande gewijzigde Buffers-, Rekenhuis- en Rekenlab-bestanden | HTTP 200; hash wijkt af van main en komt overeen met het bewaarde oudere manifest. Alle individuele paden en hashes staan in het JSON-bewijs. |
| Buffers `indicator.js`, `indicator.mjs`, `leerlingweergave.js`, `leerlingweergave.mjs` | HTTP 404. Wel aanwezig op main; ontbreken in het oudere manifest. |
| `rekenen/navigatie.js`, `rekenen/navigatie.css` | HTTP 200, gelijk aan ouder manifest; verwijderd op main. |

De achterstand raakt concreet PR [#243](https://github.com/jtreinders/Oefenlab/pull/243) (terugdraaien Reken & Bouw-navigatie), [#239](https://github.com/jtreinders/Oefenlab/pull/239) (namen bij teruglinks) en [#245](https://github.com/jtreinders/Oefenlab/pull/245) (mobiele Buffers-weergave). PR #242 in hetzelfde main-traject is alleen documentatie. De volgorde is nagegaan met `git log --first-parent 1ed8121..b13870e` en de site-diff. Hiermee is de afwijking aan concrete gemergede inhoud gekoppeld, zonder de gehele site als verouderd te bestempelen.

Een aanvullende live Chromium-controle op 27 oktober **05:08:38–05:09:03 UTC**, op 1280 en 390 px, laadde zeven labs: Geodriehoek, Meetlab, Waterlab, Weerlab, Toetslab, Buffers en Rekenhuis. Vakselectie en browser-terug werkten op de homepage. De echte teruglink is vanuit Geodriehoek, Meetlab en Toetslab aangeklikt; bestemming en geselecteerd vak zijn vastgelegd. Bij de overige vier is de aanwezige teruglink geïnspecteerd. Er zijn in deze beperkte reizen geen pageerrors of HTTP-foutresponses waargenomen. Toetslab toont live nog **“Terug naar alle vakken”**, terwijl de bestemming `#vak-toetslab` wel werkt. Main voegt juist de naam Oefentoetsen toe. Dit is een zichtbaar en controleerbaar gevolg van de oudere `terug.js`, geen algemene navigatie-uitval. Deze smokecontrole test geen opgaven, alle modulepaden, `requestfailed` of volledige interacties en geeft geen volledige labvrijgave.

## 6. Aangetoonde oorzaken en historische verschillen

| Bewijs | Betekenis voor zichtbaarheid van merges |
|---|---|
| [Nacht 25 oktober, run 40239728915](https://github.com/jtreinders/Oefenlab/actions/runs/40239728915) | Rekenhuis-browserjob faalt; publiceren overgeslagen. Log wijst naar `browser-garden-quality.cjs:32`, vergelijking van opgeslagen toestand met verwacht `null`. Dit is bewijs van een blokkerende test, geen diagnose of die test dan wel de app moet veranderen. |
| [Handmatige nachtcontrole 26 oktober, run 40306336713](https://github.com/jtreinders/Oefenlab/actions/runs/40306336713) | Dezelfde assertion blokkeert opnieuw de hele publicatie. [Issue #219](https://github.com/jtreinders/Oefenlab/issues/219) meldt de fout en linkt de run. |
| [Handmatige sitepublicatie 40390663741](https://github.com/jtreinders/Oefenlab/actions/runs/40390663741) | Geslaagd vanaf `1ed8121`, log meldt 39 bestanden gepubliceerd. Het live manifest noemt dezelfde commit. Deze route vereist niet alle nachtelijke browsertests. Latere merges zijn geen onderdeel van die snapshot. |
| [Groene geplande run 40404069651](https://github.com/jtreinders/Oefenlab/actions/runs/40404069651) | Gestart 26 oktober 21:24 UTC; tijdstap meldt letterlijk dat dit niet de passende 23:00-run is. Alle tests/publicatie overgeslagen. Nederland heeft dan wintertijd; de 22:00-UTC-cron moet het werk doen. `success` is hier geen deploysucces. |
| [Handmatige run 40407946970](https://github.com/jtreinders/Oefenlab/actions/runs/40407946970), beide pogingen; [run 40410804693](https://github.com/jtreinders/Oefenlab/actions/runs/40410804693) | Publicatiestap faalt met herhaalde `TimeoutError: timed out`. Logs tonen verbindingsfouten. De audit stelt geen oorzaak zoals foutieve credentials, firewall of hostingstoring vast; daarvoor ontbreekt bewijs. Deze runs zijn niet door deze audit gestart. |
| [Geplande wintertijdrun 40413000487](https://github.com/jtreinders/Oefenlab/actions/runs/40413000487) | Start 26 oktober 22:30 UTC. Uitslag `cancelled`: Rekenlab-job geannuleerd, publiceren en melding overgeslagen. Rekenhuis is hier juist geslaagd. De eerdere testfout mag dus niet als aangetoonde blijvende blokkade van actuele main worden gepresenteerd. Wie/waarom annuleerde is niet vastgesteld. |

Planning is zichtbaar niet exact op het cronminuut uitgevoerd (21:24 en 22:30 bij nominale 21:00/22:00). De workflow gebruikt de lokale zomer-/wintertijd op uitvoeringstijd. Een merge na de geselecteerde nachtsnapshot wacht op een latere run. Bij een testfout, verbindingsfout of annulering bestaat geen gegarandeerde maximale publicatietijd.

Andere **mogelijke**, hier niet als live oorzaak bewezen verklaringen zijn: handmatig uitpakken van een oude of onvolledige zip, uitpakken in een submap, broncode wijzigen zonder bijgewerkte distributie, browser-/tussenliggende caches, resterende bestanden na een revert en een gedeeltelijk afgebroken upload. De huidige scripts bevatten geen uitsluiting die de onderzochte Buffers- of Waterlab-bestanden bewust uit het pakket houdt.

Documentatie vergroot de verwarring: README zegt nog dat een merge niet vanzelf publiceert en beschrijft handmatige upload als hoofdroute; AGENTS beschrijft de nachtroute. README suggereert bovendien dat een groen vinkje betekent dat alle pagina's openen, terwijl normale PR's alleen de lichte controle en homepagejob plus eventuele padgebonden suites krijgen. Voorstel: na apart akkoord README actualiseren; in deze PR blijft het bestaande bestand ongewijzigd.

## 7. Regressiedekking: homepage, teruglinks, vaklinks en labs

| Onderdeel | Aanwezige regressie | Beperking |
|---|---|---|
| Homepage/vakken | `site/ontwerp/tests/homepage-b.cjs`: actuele catalogus, alle vakken, zoeken/niveaus, oude/nieuwe fragmenten, toetsenbord/focus, browser terug/vooruit, links, beelden, mobiel/zoom, opslagblokkade en submap. | Afzonderlijke homepagejob draait alleen op niet-concept-PR's. Nachtelijke/push-/handmatige controle krijgt deze job niet. Algemene nachtelijke paginalaadtest is geen vervanging. |
| Gedeelde teruglink | Dezelfde test voert actuele lokale `terug.js` uit in een neutraal document met URL's uit de catalogus; controleert bestemming `index.html#vak-...` en terugtekst. `controleer.py` controleert scriptverwijzingen in echte HTML. | De terugscript-test leest het lokale bestand, ook als `BASE_URL` live is. Geen algemene echte kliktest vanuit ieder gehost lab of alle bijzondere plaatsingen. Alleen `BASE_URL` veranderen levert dus geen zuivere productieversietest op. |
| Representatieve labs | Algemene lokale laadtest plus audit-, bediening-, ruimte- en animatie/hersteltests. Gerichte suites voor onder meer NaSk, Stoffenonderzoekslab, Rekenlab en Rekenhuis; toetsing van echte sessies en beloningen in fase 5A/5B. | Niet alle losse app-tests zijn in Actions aangesloten. Beschikbaarheid van een testbestand is geen bewijs dat die bij de laatste release draaide. Geen generieke post-deploy-suite. |
| Inhoud versus distributie | Specifieke buildchecks voor NaSk, Rekenlab, Rekenhuis en Stoffenonderzoekslab. | Geen universele garantie dat ieder bestand onder `bronnen/` overeenkomt met de distributie onder `site/`. |

## 8. Wordt een publicatiefout zichtbaar gemeld?

**Deels.** De nachtworkflow heeft `melding` met `if: failure()` en maakt een issue met commit en runlink. Dat is daadwerkelijk gebeurd, onder meer in #219. Persoonlijke e-mail-/pushontvangst is afhankelijk van GitHub-notificatie-instellingen en is niet geverifieerd.

De tekst van dat issue beweert dat de online site niet veranderd is. Dat is bij falende pre-deploytests aannemelijk voor die run, maar bij een uploadfout halverwege niet gegarandeerd: het script heeft geen sitebrede transactie of rollback. De melding moet daarom voortaan spreken van **onbekende of mogelijk gedeeltelijke publicatiestand** als upload al begonnen was.

De handmatige workflow heeft geen vergelijkbare failure-issuejob. Haar fouten zijn zichtbaar in Actions, maar een actieve melding aan de eigenaar is niet aangetoond. De geannuleerde nachtrun hierboven laat ook de melding overslaan. Een nooit gestarte, langdurig wachtende of bewust overgeslagen run veroorzaakt geen `failure()`-melding. Een groene tijdstap kan zo een achterstand verhullen. De SemVer-mijlpaalcontrole in de handmatige workflow maakt eventueel een evaluatie-issue op basis van het hoogste gemergede PR-nummer; dat is geen HTTP- of versie-integriteitscontrole.

## 9. Uitgevoerde controles

- Actuele main via fetch en GitHub branchmetadata gecontroleerd; branch heeft die commit als uitgangspunt. `git status` was schoon vóór het maken van de documentatie.
- `python3 tools/controleer.py`: 44 onderdelen, 9 vakken, 113 HTML-bestanden, **Alles in orde**.
- `python3 bronnen/tests/audit-controles.py`: geslaagd.
- `python3 tools/maak-site-zip.py --uit <tijdelijke auditmap>/main-site.zip`: lokaal pakket gecontroleerd; de eerste uitvoering telde 1073 sitebestanden plus manifest, commit `b13870e`, werkmap ongewijzigd. Pakket niet geüpload.
- Publiek manifest en de beschreven HTTP-bestanden daadwerkelijk gedownload met TLS-verificatie en `Cache-Control: no-cache`; hashes tegen de lokale volledige main-checkout vergeleken. Dit verzoek voorkomt niet bewijsbaar iedere mogelijke cachelaag.
- Alle 1071 paden en hashes uit het bewaarde live manifest vergeleken met `git archive 1ed812151fa3347e472d7f00a146edcfff4f9e32 site/`: exact gelijk. Dat onderbouwt de historische versie-identificatie; de daadwerkelijke HTTP-bytes zijn alleen voor de beschreven selectie gemeten.
- Live Chromium 151.0.7922.34: de beschreven beperkte browserreizen op 1280/390 px uitgevoerd; [ruw resultaat](audit-publicatie-20261027/browser-live.json).
- Bestaande lokale homepage-suite: **44/44 groepen geslaagd**, inclusief teruglinks, vaklinks en browsergeschiedenis; [ruw resultaat](audit-publicatie-20261027/homepage-lokaal.json). Uitgevoerd met tijdelijk Node Playwright 1.56.0 en Chromium 151.0.7922.34; dit wijkt af van de in deze workflow vastgepinde Playwright 1.47.0. De eerste startpoging vóór aanpassing van de tijdelijke testomgeving kwam niet aan tests toe; zie de meetmethode.
- Twee geïsoleerde reproducties van de bestaande publicatiescriptlogica uitgevoerd (§4). Geen productiewijziging of hostingverbinding.
- Volledige nachtelijke appsuites zijn in deze audit niet opnieuw uitgevoerd; hun runresultaten zijn afzonderlijk gelezen. Handmatige apparaat-/schermlezeracceptatie is niet uitgevoerd.

## 10. Voorstel voor automatische post-deploycontroles

Dit is een **ontwerpvoorstel, niet geïmplementeerd**. Workflow-, hosting- en productieaanpassingen vereisen afzonderlijk akkoord.

### P0 — één controleerbare publicatie-uitkomst

1. Leg vóór upload de exacte kandidaatcommit en een uit die checkout berekende lijst van paden, lengtes en SHA-256 vast als artifact. Gebruik die vastgepinde verwachting in alle controles; niet een later verschoven `main` en niet uitsluitend het live manifest.
2. Voer na iedere volledige sitepublicatie, zowel automatisch als handmatig, dezelfde HTTP-verificatie uit vanaf `https://jtreinders.nl/`. Controleer eerst dat `/versie.json` HTTP 200, JSON en de verwachte commit bevat, en exact de verwachte bestandslijst/hashes vermeldt.
3. Download de bestanden onafhankelijk via HTTPS en vergelijk de werkelijke, gedecodeerde responsebytes met de kandidaat. Minimaal alle nieuwe/gewijzigde bestanden en kritieke homepage-/catalogus-/terug-/gedeelde bestanden; streef voor een definitieve vrijgave naar alle manifestbestanden. Rapporteer expliciet of de dekking volledig of een steekproef was. Geen vaste aantallen als norm.
4. Eis HTTP 200, verwachte inhoud en passend MIME-type voor scripts/modules, CSS en beelden. Een HTTP-200-foutpagina mag niet slagen. Leg redirects vast en blokkeer onverwachte domeinen/prefixen. Test normale URL's én een unieke auditquery om een eventuele cache-afwijking te onderscheiden; keur normale gebruikers-URL's niet goed alleen omdat cache-busting slaagt.
5. Gebruik begrensde herpogingen bij tijdelijke HTTP-problemen (bijvoorbeeld 3 pogingen binnen 2 minuten, maximaal 4 downloads parallel). Na de limiet: expliciet fout, geen groene publicatieverklaring. Bewaar per pad status, verwachte/werkelijke hash, tijd en relevante cacheheaders.
6. Markeer `gepubliceerd` pas na geslaagde HTTP- én browsersmokecontrole. Hanteer dezelfde betekenis voor handmatige en automatische publicatie. Houd kandidaat, laatste upload en laatste **geverifieerde** publicatie apart. Een melding moet deze fasen onderscheiden.

### P0 — kleine browsercontrole op de echte website

Gebruik een aparte, productiegeschikte Playwright-suite die de daadwerkelijk geserveerde scripts laadt. Hergebruik geen lokale `fs.readFileSync('terug.js')` als bewijs voor productie.

| Reis | Slagingscriterium |
|---|---|
| Homepage op 390 en 1280 px | Catalogus geladen, passende resultaatgroepen, geen onverwachte pageerror/requestfailed/HTTP ≥400 of externe geladen bron. |
| Vakselectie, oud/nieuw fragment, browser terug/vooruit | URL, actieve vaktegel en zichtbare resultaten komen overeen met de kandidaatcatalogus. Toetsenbordbediening inbegrepen. |
| Homepage → lab → echte teruglink | Klik naar onder meer Geodriehoek, Meetlab, Waterlab, Weerlab, Ecosysteemlab en Toetslab; keer terug met juiste vakselectie. Neem mapapps, losse HTML, multi-file app en bijzondere teruglinkplaatsing mee. Respecteer beschermde Straling-toegang en bekende uitzonderingen. |
| Reken & Bouw en Buffers | Controleer de op dat moment bedoelde navigatie en mobiele startweergave; laad modules werkelijk. Test een betekenisvolle eerste interactie zonder gegevens te versturen. |
| Nieuw/gewijzigd lab | Voeg op basis van de diff een beperkte, specifieke start-/interactietest toe. Volledige didactische suites blijven vóór publicatie. |

Genereer verwachtingen vanuit de kandidaatcatalogus, met expliciete uitzonderingen voor bijzondere routes. Bewaar JSON/JUnit, console-/netwerkdiagnostiek en bij fouten een screenshot/trace als Actions-artifact. Een test mag niet slagen door een mislukte pagina simpelweg over te slaan.

### P1 — alarmering en herstel

- Maak één melding voor testfout, uploadfout en post-deployfout, ook in de handmatige route; dedupliceer per kandidaat/run. Meld fase, kandidaatcommit, laatste geverifieerde commit en runlink. Beweer na een begonnen upload nooit zonder controle dat er niets veranderd is.
- Voeg een onafhankelijke periodieke bewaker toe voor ontbrekende of geannuleerde runs en een te oude geverifieerde versie. Bijvoorbeeld: na 09:00 Europe/Amsterdam waarschuwen wanneer wijzigingen die vóór het bedoelde nachtvenster op main stonden nog niet geverifieerd online zijn. Dit is een voorgestelde servicenorm; eigenaar kiest het venster en de meldingsontvanger.
- Controleer vóór schrijven of een nieuwere goedgekeurde snapshot al geverifieerd is gepubliceerd; voorkom onbedoeld terugpubliceren vanuit een oude wachtende run. Ook het vervangbare releaseasset moet de bedoelde kandidaat blijven vertegenwoordigen.
- Houd bij mislukte HTTP-/browsercontrole de status rood en inventariseer gemengde bestanden. Onderzoek pas na afzonderlijk akkoord een complete, onveranderlijke backup en atomische omschakeling van een siteversie indien Plesk dat ondersteunt. Geen automatische verwijdering of rollback invoeren zonder afspraken over bestaande bestanden en leerlingcompatibiliteit.

### P1 — betrouwbare detectie vóór upload

Voeg na akkoord gerichte tests toe voor de uploader: ontbrekend remote bestand, same-size-drift ondanks passend manifest, corrupt/onvolledig manifest, onderbreking na N bestanden, herpoging/backupbehoud, verkeerde doelmap en symlinks. Laat een volledige vergelijking periodiek echte remote bytes of publieke bytes controleren, onafhankelijk van het oude manifest. Maak expliciet welke extra hostingbestanden bewust mogen blijven.

Acceptatie voor een latere implementatie: een bewust ontbrekend bestand, verkeerde uploadprefix, oud script met dezelfde lengte, foutieve manifestcommit, HTTP-200-foutpagina, afgebroken upload en geannuleerde run moeten elk aantoonbaar tot een rode controle of tijdige waarschuwing leiden. Een schone deploy moet alle verwachte hashes en de browserreizen halen. Pas daarna kan een groene publicatie-uitkomst betekenen: **deze commit is op dit tijdstip via dit domein geverifieerd**.
