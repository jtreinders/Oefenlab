# Publicatieonderzoek — 10 november 2026

> **Later besluit eigenaar (10 november 2026):** de onvoorwaardelijke publicatiestop en zware vrijgavevoorwaarden in dit historische rapport zijn voor de eenvoudige route vervangen door [de actuele publicatieafspraak](../eenvoudige-sftp-publicatie/README.md). Eerste ingebruikname vereist nog expliciete goedkeuring.

Basis: actuele main `35744fb1bbc4ab72bcea7da78d551840107dba0c`, inclusief #434 en #435. Geen sitebestanden, publicatiebestemming, hostinginstellingen, secrets of cron gewijzigd. Er is uitsluitend gelezen op de productieserver. Deze PR blijft afzonderlijk open; geen productiepublicatie uitgevoerd.

## Uitkomst en bewijs

De fout is niet permanent: een echte SFTP-proefrun vanaf GitHub Actions slaagt, terwijl een andere runner kort daarna al bij TCP stopt. Een geslaagde verbinding op één runner is onvoldoende voor vrijgave van nachtpublicatie. De exacte oorzaak van de eerdere netwerkuitval is zonder hosting/firewalllogs niet bewezen.

| Mogelijke oorzaak | Meting | Conclusie en resterende controle |
| --- | --- | --- |
| Cron ontbreekt of start niet | `publiceer-automatisch.yml` heeft alleen `workflow_dispatch`; PR #272 schakelde op 27 oktober beide cronregels uit vanwege herhaalde poort-22-time-outs en kosten | Bewuste uitschakeling; ook de gekoppelde browsercontroles en releasezip draaien daardoor niet vanzelf. Merge publiceert niets |
| DNS van ingestelde SSH-host faalt | Diagnose 42886905251: `getaddrinfo` slaagt, één IPv4-bestemming, nul IPv6-bestemmingen | DNS-resolutie is op die runner niet de blokkade. Het juiste hostingdoel kan alleen worden bevestigd met de door Mijndomein opgegeven SSH-configuratie |
| IPv6 heeft voorrang en loopt vast | Dezelfde diagnose probeert expliciet AF_INET/AF_INET6 per gevonden adres; uitsluitend IPv4 gevonden | IPv6 is niet de oorzaak van deze gemeten TCP-time-out. De website heeft wél A/AAAA volgens #434; de SSH-host is een afzonderlijke configuratie. Geen DNS-records verwijderd en geen IPv4 geforceerd als onbewezen oplossing |
| TCP/poort 22 geblokkeerd of tijdelijk onbereikbaar | Diagnose 42886905251 (Azure centralus): IPv4 TCP TimeoutError na 8 s; SSH/auth niet bereikt. Historische proefrun 42379441238 (7 november) faalde na vier pogingen | Netwerkfout vóór SSH bevestigd. Firewall, IP-filter, fail2ban, regionale route of tijdelijke uitval blijven mogelijke oorzaken; timeout bewijst niet welk apparaat pakketten laat vallen |
| SSH-poort of host permanent onjuist | Main-proefrun 42886390507 (Azure eastus2) slaagt op de bestaande host en standaardpoort 22 | Permanent fout doel/poort of universele GitHub-blokkade uitgesloten voor die geslaagde verbinding. Geen alternatieve poorten of hosts geraden |
| SSH-server of banner/handshake kapot | Main-proefrun opent echte SSH/SFTP en vergelijkt 1353 bestanden | Werkt op dat moment. Bij TCP-fout is de handshake **niet getest**, niet mislukt. Diagnose meet die apart |
| Hostkey of authenticatie permanent fout | De geslaagde main-run gebruikt bestaande known_hosts, RejectPolicy, Ed25519-private key, geen agent/automatisch sleutelzoeken | Hostkeycontrole en sleuteltoegang werken op die runner. Geen reden voor keyrotatie, AutoAddPolicy of uitschakelen van hostkeycontrole. Geen bewijs dat andere accounts/hosts ook werken |
| SFTP/doelmaprechten fout | Main-proefrun leest `/httpdocs`: 1345 gelijk, 1 nieuw, 7 gewijzigd; uploadstappen overgeslagen | Lezen en vergelijken werken; schrijfrechten en atomaire promotie zijn bewust niet getest |
| Time-outs te kort of onbegrensde operaties | Bestaand: 30 s connect/banner/auth, 4 pogingen plus 20/40/60 s wacht; SFTP-operaties zonder kanaaltime-out. Nieuwe diagnose: 30 s TCP, 8 s volgende netwerkfasen, job maximaal 4 min | Niet blind ophogen. Eerste diagnose had 8 s TCP; tweede run gebruikt dezelfde 30 s als bestaande uploader. Nieuwe proefrun heeft één poging en 30 s kanaaltime-out; fouten stoppen, zonder herhaling van auth/hostkey/permissiefouten |
| Manifest-403 veroorzaakt SSH-time-outs | HTTP GET op beide hosts geeft 403, naast een geslaagde SFTP-proefrun | Geen noodzakelijke koppeling: HTTP(S)/nginx op 443 en SSH/SFTP op 22 zijn gescheiden toegangspaden. Een gedeelde firewall/WAF-achtergrond is niet bewezen of volledig uitgesloten |
| Alles staat al online ondanks de fout | Nieuwe HTTP-meting: sitemap 56 URL’s; Geodriehoek mist nieuwe canonical; Rekenhuis mist proefscript | #434/#435 zijn niet volledig live. Lokale sitemap bevat 75 URL’s. Een groene workflow is geen HTTP-inhoudscontrole |

Runlinks:

- [Historische mislukte proefrun, 7 november](https://github.com/jtreinders/Oefenlab/actions/runs/42379441238).
- [Geslaagde main-proefrun, uitsluitend lezen](https://github.com/jtreinders/Oefenlab/actions/runs/42886390507), 10 november 19:33 UTC, main inclusief #434/#435. Geen retries gemeld; de gehele vergelijking duurde circa twee minuten.
- [Diagnose 1, IPv4 TCP-time-out na 8 seconden](https://github.com/jtreinders/Oefenlab/actions/runs/42886905251), 19:36 UTC, commit `5546a13f`. Exact gesaneerd resultaat: `actions-diagnose-1.json`.
- [Diagnose 2, TCP-budget van 30 seconden](https://github.com/jtreinders/Oefenlab/actions/runs/42887203397), 19:37 UTC, commit `0c6dc49a`. Azure eastus2: ook na 30,02 s een IPv4-TCP-time-out; DNS één IPv4, nul IPv6; handshake/hostkey/auth/SFTP niet bereikt. Exact resultaat: `actions-diagnose-2.json`. Dezelfde regio als de geslaagde main-run: een louter regionale blokkade verklaart het verschil dus niet.

De geslaagde oude proefrun vertrouwt bij gelijke grootte op de vorige manifesthash. Zijn 1345 “gelijk”-meldingen zijn daarom **geen onafhankelijke bytecontrole** van alle bestanden. De nieuwe proefrun leest ook dan de echte inhoud. Ongewijzigde bestanden kunnen anders ongemerkt afwijken bij handmatige hostingwijzigingen. Het bestaande `remote_manifest` slikte onder meer permissie-/I/O-fouten in; de nieuwe vergelijking gebruikt het manifest niet en laat leesfouten door.

## Architectuur en veilige wijzigingen

De statische `site/` wordt zonder serverbuild in bestaande `/httpdocs` geplaatst. Handmatige workflow `publiceer.yml` biedt proefrun, vergelijking, sitepublicatie en LEESMIJ-publicatie. De uitgeschakelde nachtworkflow combineert tests, publicatie, tag `gepubliceerd` en releasezip. `controle-en-zip.yml` kan afzonderlijk een zip maken; die zip bewijst geen publicatie.

De oude site-uploader maakte lokale back-ups, schreef per bestand een tijdelijke upload, controleerde de hash en deed `posix_rename`. Hij verwijderde geen oude sitebestanden, maar kon na een onderbreking een **gedeeltelijk nieuwe site** achterlaten. Een manifest als laatste schrijven maakt de voorgaande bestandsreeks niet atomair. Een rollback via dezelfde weggevallen verbinding is evenmin betrouwbaar. Dit hiaat is ook al gereproduceerd in `overdracht/audit-publicatie-20261027/METHODE.md`. LEESMIJ schreef zelfs rechtstreeks naar het bestaande bestand.

Daarom zijn beide schrijfroutines nu expliciet geblokkeerd vóór enige serveroperatie; er is geen omgevingsvariabele om deze beveiliging te omzeilen. De onveilige schrijfcode is verwijderd. Proefrun en vergelijking blijven beschikbaar. De live site en `/httpdocs` blijven intact. **Ook na een geslaagde diagnose kan deze PR nog niet publiceren.** Dit is een bewuste veiligheidsstop, geen afgeronde vervangende publicatiemethode.

Een SFTP-only verbinding met per-bestand-renames kan de gevraagde garantie tegen gedeeltelijke sitepublicatie niet leveren. Eerst moet de host aantoonbaar een atomaire promotie van een volledige, gecontroleerde kandidaat ondersteunen, met behoud van de bestaande bestemming. Bijvoorbeeld een hostingvoorziening voor snapshot/promotie of een expliciet ondersteunde atomaire directory-exchange op hetzelfde bestandssysteem. Twee gewone directory-renames zijn geen atomaire exchange. Een documentroot-/symlinkwijziging is een hostingwijziging en valt buiten deze PR. Zonder bewezen voorziening: niet publiceren, ook niet door de zip over de bestaande site uit te pakken.

Voor een latere kandidaat moet de **volledige bestaande hostinginhoud**, inclusief verborgen/providerbestanden en alle extra bestanden buiten de repository, veilig worden meegenomen en geback-upt. Alleen repositorybestanden worden daaroverheen bijgewerkt; geen verwijderlijst. Alle uploads en inhoudshashes worden buiten de actieve site gecontroleerd vóór promotie. Bij een mislukte upload blijft de actieve site onaangeraakt. Bewaar de vorige volledige release voor rollback; publicatiemarkering en releasebericht volgen pas na geslaagde live verificatie. Dit ontwerp is nog geen bewijs dat het huidige hostingpakket deze functies biedt.

Overige verbeteringen:

- Nieuwe zelfstandige `diagnose-publicatie.yml`: uitsluitend handmatig, ook aanroepbaar via `workflow_call`, leesrechten op repository, geen deployment of publicatiemarker. Bekende hostkey verplicht; geen `ssh-keyscan` als vertrouwensbron.
- Per geresolveerd adres een expliciete IPv4/IPv6-socket; geen impliciete fallback die een familiefout verbergt. Geen AAAA betekent “geen IPv6-bestemming gevonden”, niet “IPv6 werkt”.
- Afzonderlijk DNS, TCP, SSH-handshake, hostkey, authenticatie, SFTP, doelmap en manifest lezen; niet bereikte fasen heten `niet_getest`. Na een hostkeyfout wordt geen authenticatie geprobeerd.
- JSON bevat aantallen per familie, poort, status, duur en foutklasse/vaste OS-code; geen host/IP, gebruiker, sleutel, manifestinhoud of ruwe fouttekst. De SSH-host is een repositorysecret, daarom worden zijn adreswaarden niet gepubliceerd. Volledige IP’s zijn voor hostinglogcorrelatie alleen via de geautoriseerde beheerder te verzamelen.
- Resultaat in Actions-samenvatting en artifact (7 dagen), ook bij een mislukte connectie; sleutelopruiming altijd. Een groene diagnose vereist TCP t/m SFTP en juiste doelmap op minstens één adres. Manifestproblemen staan apart. Groen betekent geen garantie voor de andere familie of een latere runner.
- `publiceer.yml` krijgt keuze `diagnose`, zodat de aparte workflow vóór merge veilig vanaf de branch getest kon worden. Bij die keuze wordt de gehele oude publicatiejob overgeslagen. Na merge is de aparte workflow rechtstreeks via Actions te starten.
- `SSH_PORT` is optioneel uit repositoryvariabele, standaard blijft 22; geen variabele of secret gewijzigd. Proefrun en siteworkflow gebruiken dezelfde poortselectie. Known_hosts moet bij afwijkende poort de vertrouwde `[host]:poort`-notatie bevatten. De historische keuze `vergelijken` gebruikt nog het oude alleen-lezen script op 22; gebruik voor deze diagnose de nieuwe workflow en voor inhoud `proefrun-site`.

## versie.json en benodigde hostingtoegang

`http-meting.json` bevat acht nieuwe GET-metingen met TLS-verificatie via de beheerde HTTP-proxy. Beide hosts: manifest 403 met nginx-foutbody; sitemap en onderzochte HTML 200. De proxy is zichtbaar in de headers. Dit bewijst niet welk nginx/Plesk-regelbestand of welke WAF de 403 veroorzaakt. Geen directe lokale TCP-/IPv6-conclusie uit deze proxymeting trekken.

De geslaagde main-proefrun gaf niet de melding “Geen bruikbare versie.json”, dus de bestaande uploader kon daar een manifest met hashwoordenboek via SFTP lezen. De tweede diagnose heeft daarvoor een aparte leesfase zonder inhoud te loggen, maar kwam door TCP-uitval niet aan die fase toe. Een publieke 403 kan bovendien bedoeld toegangsbeleid voor het manifest zijn; maak het bestand niet zomaar openbaar. De onafhankelijke HTML-/sitemaphashes blijven geschikt voor live verificatie.

Benodigd van hostingbeheerder: bevestiging van SSH-host/poort, SSH ingeschakeld voor het betreffende account, SFTP-subsystem en rechten op `/httpdocs`; firewall/IP-allowlist/fail2ban- en SSH-logs rond bovenstaande UTC-tijden en bron-IP’s van de betreffende runners. Vergelijk de geslaagde eastus2-run met de mislukte centralus- én eastus2-run; alleen een regioverschil verklaart dit niet. Vraag of tijdelijke of geografische filtering speelt. GitHub-hosted runner-IP’s wisselen: geen brede Azure-allowlist of uitschakeling van beveiliging als snelle oplossing. Verifieer eventuele andere poort uitsluitend aan de hand van hostingconfiguratie.

Voor manifest-403: controleer bestandseigenaar/mode/ACL, directoryrechten, specifieke `location`/Files-regels, JSON-beleid, WAF en access/error-log. Vergelijk een toegestane SFTP-read met GET op exact hetzelfde documentrootbestand. Onderzoek of voor www en non-www dezelfde vhost, documentroot en regels gelden. Alleen beheerderstoegang kan dit bevestigen; repositoryvariabelen/secrets uitlezen geeft hier 403 en er is geen Plesk- of serverlogtoegang vastgesteld.

## www-redirect en X-Robots-Tag: voorstel, niet toegepast

Controleer eerst effectieve Plesk-webstack (nginx-front, Apache-backend, caching), voorkeursdomein en TLS-certificaat voor **beide** hosts. Gebruik de hostingvoorziening voor voorkeursdomein non-www als die beschikbaar is. Gewenst: iedere www-request permanent 301/308 naar `https://jtreinders.nl` met hetzelfde pad en dezelfde query, één stap waar mogelijk, geen lus; ook fouten blijven fouten op dezelfde route. Een TLS-fout op www is niet met een latere redirect op te lossen. DNS aanpassen of een CNAME instellen veroorzaakt op zichzelf geen HTTP-redirect.

Voor X-Robots-Tag is deze precieze servervoorwaarde nodig:

```text
pad is exact /wiskunde/rekenhuis/ of /wiskunde/rekenhuis/index.html
EN een URL-gedecodeerde, hoofdlettergevoelige queryparameternaam is één van:
  tuinproef, cozyproef, urbanproef, urbanvoorbeeld,
  boomkandidaat, boomproef, ontwerpproef
=> X-Robots-Tag: noindex, follow
```

Dit sluit aan bij `URLSearchParams.has` in `indexering.js`: ook een lege waarde, `=0`, dubbele parameters of een URL-gecodeerde naam tellen als aanwezig; een onbekende parameter of `Tuinproef` telt niet. Selecteer een hostingregel/module die deze semantiek ondersteunt. Een simpele regex op de onbewerkte QUERY_STRING is voor gecodeerde namen onvoldoende en wordt hier niet als kant-en-klare productieregel geleverd. Geen query’s strippen, geen algemene noindex op Rekenhuis, geen blokkade via robots.txt. HTML-canonical blijft queryloos. De header moet ook gelden voor crawlers zonder JavaScript en bij relevante cachehits; controleer of de cache op volledige query varieert en of headers na interne redirects behouden blijven.

Wijzigingen pas met bevestigde beheerderstoegang en rollback: exporteer huidige vhost-/Plesk-/cacheregels en certificaatinstellingen, noteer werkende baseline, valideer syntax met de hostvoorziening, pas één instelling tegelijk toe en test meteen. Herstel direct de opgeslagen instellingen bij redirectlus, verkeerd pad/query, TLS-fout of onbedoelde noindex. Gebruik de geautoriseerde hostinginterface; schrijf geen speculatieve `.htaccess` in `site/`, want nginx kan die negeren. Deze opdracht heeft geen hostingwijziging uitgevoerd.

## Stappenplan voor gecontroleerde publicatie

1. **Verbinding stabiliseren:** draai de nieuwe diagnose handmatig, vergelijk succesvolle én mislukte run met hostinglogs. Vereist: een verse geslaagde TCP-, handshake-, hostkey-, authenticatie-, SFTP- en doelmapcontrole vanaf de beoogde runner; meet IPv4 en eventuele IPv6 afzonderlijk. Bij een intermitterende TCP-fout stopzetten en oorzaak laten bevestigen. Nachtcron blijft uit.
2. **Veilige promotie bevestigen:** leg met hostingbeheerder de ondersteunde atomaire promotie op de bestaande bestemming en volledige rollback vast. Toets onderbreking tijdens upload, verificatie en promotie op een geïsoleerde testbestemming. Geen productie-experiment. Zonder dit bewijs blijft de schrijfblokkade staan; een aparte gereviewde implementatie is nodig.
3. **Kandidaat vastleggen:** kies volledige main-SHA inclusief #434/#435 en deze verbeteringen; controleer open PR’s en voorkom gelijktijdige handmatige uploads. Draai de lokale controles hieronder. Start alleen de toepasselijke bestaande browsercontroles met bewuste goedkeuring/budget; de nachtroute voert die momenteel niet uit. Maak een exacte bestandslijst en SHA256-lijst van de kandidaat.
4. **Inventaris en back-up:** maak via bevestigde hostingtoegang een volledige onafhankelijke back-up van huidige `/httpdocs`, extra/verborgen bestanden, rechten en configuratie. Bewaar deze buiten de tijdelijke Actions-run, verifieer herstel op testbestemming. Proefrun leest echte bytes en mag niets wijzigen. Onverwachte verschillen eerst beoordelen.
5. **Volledige kandidaat voorbereiden:** behoud extra hostingbestanden, werk uitsluitend de gereviewde sitebestanden bij buiten de actieve webroot en controleer alle bytes, routes en metadata. Uploadfout betekent stoppen; actieve site blijft oud. Plan pas daarna de bewezen atomaire promotie, met vooraf beschikbare rollback. Geen gewone zip-extractie over live of reeks per-bestand-renames.
6. **Live controleren vóór vrijgave:** haal sitemap en alle zes HTML-pagina’s zonder cache op, verifieer responsebytes tegen de kandidaat en controleer elke sitemapbestemming. De sitemap moet **75 unieke URL’s** bevatten voor deze vastgelegde kandidaat, met behoud van alle 19 aanvullingen uit #434/#435. Geen www-, query- of proef-URL’s. Dit aantal is een releasecriterium voor deze kandidaat, geen permanent vast siteaantal.
7. **Zes canonicals verifiëren:** op Boerenlab Sahel, Krachten-overzicht, Reflections kleur, Geodriehoek, Rekenhuis/index.html en Vergelijkingen/lijnen.html moet exact één absolute `https://jtreinders.nl/...`-canonical staan zoals lokaal. Beide Rekenhuis-aliases wijzen naar `https://jtreinders.nl/wiskunde/rekenhuis/index.html`. Het vroege `indexering.js` moet 200 geven en bytegelijk zijn. `python3 bronnen/tests/indexerings-controles.py --live` geeft observaties; een groene lokale test alleen bewijst geen live publicatie.
8. **Proefroutes en hostingregels verifiëren:** test op beide hosts en beide Rekenhuis-routes alle zeven proefparameters, lege en niet-lege waarden, parameter achter een andere parameter, dubbele en gecodeerde namen. Gewenst: behoud spel/deeplink, queryloze canonical, `noindex,follow` na JS-rendering; na afzonderlijke hostingwijziging ook dezelfde X-Robots-Tag op de uiteindelijke HTTP-response. Gewone route, onbekende parameter, gewone spelparameters en `Tuinproef` mogen geen proef-noindex krijgen. Test proef → gewone route en omgekeerd om cachevervuiling uit te sluiten. Gebruik daarna renderende Google-URL-inspectie in Search Console.
9. **Redirects en fouten:** na apart vrijgegeven hostingwerk www→non-www met behoud van pad/query controleren voor homepage, Geodriehoek en Rekenhuis-proeflink; browserfragment behoud controleren. De bekende ongeldige routes `/%3E` en `/;$1stroke=` moeten 404 blijven. Controleer TLS, 200 op gewone inhoud, robots.txt, en geen onverwachte noindex op de gewone site, op IPv4/IPv6 vanaf geschikte externe netwerken.
10. **Vrijgave of rollback:** bij elke afwijking promotie terugdraaien via de vooraf bewezen voorziening en HTTP-hashes herhalen. Pas na alle controles publicatietag en releasebericht op de werkelijk geverifieerde SHA zetten, bewijs en back-up bewaren, sitemap indienen. Nachtpublicatie alleen na afzonderlijk besluit hervatten, zodra zowel connectie als veilige publicatieprocedure aantoonbaar werken.

## Uitgevoerde controles

- `python3 tools/controleer.py`: 123 HTML-bestanden, alles in orde.
- `python3 bronnen/tests/audit-controles.py`, `seo-controles.py`, `indexerings-controles.py`, `crawler-diagnose.py`: geslaagd; sitemap lokaal 75 URL’s, canonicals en proefparameterregressies behouden.
- `bronnen/tests/publicatie-diagnose.py` met Paramiko 3.5.1: 9 tests geslaagd; schrijfblokkade, afwijkende bytes bij gelijke grootte, leesfouten, hostkey/poort, fasen, stop vóór authenticatie bij hostkeyfout, beide families en geheimhouding.
- `actionlint` 1.7.7 op de drie gewijzigde workflows: geslaagd; YAML-parse en Python-compile ook geslaagd. De echte Actions-run bevestigt bovendien geldige workflow_call, secret-overdracht, artifact en foutstatus.
- Geen sitebestanden gewijzigd; geen browserreeksen gestart conform AGENTS.md. Geen hostingtoegang, schrijfrechten, promotie/rollback of echte Google-rendering geclaimd.
