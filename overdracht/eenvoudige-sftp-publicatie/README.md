# Eenvoudige SFTP-publicatie

Besluit eigenaar, 10 november 2026: voor deze statische educatieve site zonder gebruikersgegevens is een korte onderbreking of tijdelijk gemengde versie tijdens publicatie acceptabel. Er zijn meerdere externe back-ups. Atomaire directory-exchange, serverbrede locks, volledige hostingsnapshots en onafhankelijke recovery zijn geen vrijgavevoorwaarden meer. Dit besluit vervangt voor deze route de onvoorwaardelijke publicatiestop uit #436 en de vrijgavevoorwaarden uit concept-PR #438. Die PR hoeft hiervoor niet gemergd te worden; de geïsoleerde exchange-engine wordt niet gebruikt.

## Automatisch publiceren (besluit JT 6 december 2026)

De repository is openbaar, dus Actions-minuten kosten niets meer. Een alleen-lezen diagnose en proefrun op 5 december 2026 lieten zien dat de verbinding met Mijndomein het houdt, maar dat de oude vergelijking (alle bestanden één voor één teruglezen) langer duurde dan de 30 minuten van de job. Daarom zijn er nu twee manieren van vergelijken.

| Moment | Controles | Vergelijking |
|---|---|---|
| Na elke merge naar `main` | relevante controles, browsers alleen voor geraakte onderdelen | **snel**: vergelijkt met `versie.json` online, stuurt alleen afwijkende bestanden |
| Elke nacht om 23:00 (Nederlandse tijd) | alle controles, met browsers | **grondig**: bestaan en grootte van álle bestanden, plus 15 minuten echte bytes van willekeurige bestanden (6 SFTP-kanalen tegelijk) |
| Handmatig (*Run workflow*) | naar keuze | naar keuze, standaard snel |

1. Publiceren werkt alleen als de repositoryvariabele **SFTP_PUBLICATIE_ACTIEF** exact `true` is. Zet hem op `false` om alles te stoppen.
2. Snel ziet geen wijzigingen die buiten de uploader om in Plesk zijn gemaakt; de grondige nachtrun herstelt die. Ontbreekt `versie.json` online of klopt hij niet, dan schakelt snel vanzelf over op grondig.
3. Een uitgepakte ZIP zet dezelfde `versie.json` neer. Na een handmatige ZIP-publicatie werkt snel dus gewoon verder.
4. De nachtrun staat twee keer in het schema (21:00 en 22:00 UTC). Alleen de run die bij de huidige zomer- of wintertijd hoort, gaat door; de andere stopt direct.
5. Waarom niet elke nacht alles teruglezen? De site is ca. 500 MB en 13.400 bestanden (vooral de Examentrainer). Een volledige terugleesronde paste op 6 december 2026 ook met 6 kanalen niet in 30 minuten. Elke nacht een andere willekeurige greep: na een paar nachten is vrijwel alles echt gecontroleerd. Het online manifest telt ook mee: wijkt een vingerafdruk daarin af, dan gaat het bestand opnieuw.
6. Om eerst te meten zonder te schrijven: *Actions → SFTP-proefrun en diagnose → proefrun-site*, met snel of grondig.

## Werking en grenzen

`publiceer-automatisch.yml` start na een push naar `main`, elke nacht en handmatig. Vóór upload draaien de herbruikbare basiscontrole en de relevante appworkflows. Browsers zijn optioneel bij het handmatig starten van de publicatieworkflow. De uploadjob herhaalt de controles niet. Zie ook de [workflowinventaris](WORKFLOWS.md).

De uploader loopt alle gewone bestanden onder `site/` langs, ook verborgen bestanden. `versie.json` wordt gegenereerd met commit en sitehashes. Grondig: één listdir per map geeft van elk bestand bestaan, soort en grootte; afwijkingen gaan opnieuw. Van bestanden met gelijke grootte worden binnen een budget van 15 minuten willekeurig gekozen bestanden echt gehasht. Snel: het online manifest geldt als uitgangspunt; alleen geraakte mappen worden vooraf gevalideerd en per map opgevraagd. Als een afwijkend bestand al op de server staat met dezelfde grootte, wordt het volledig gehasht: uitsluitend exact overeenkomende bytes worden overgeslagen. Daardoor hervat de uploader veilig na een afgebroken upload. Elk geschreven bestand wordt direct teruggelezen en gecontroleerd. De snelle overdracht gebruikt maximaal zes zelfstandige SFTP-kanalen (één per worker); bij minder toegestane kanalen werkt hij met minder. Afhankelijkheden worden vóór pagina-ingangen geplaatst; het manifest blijft als laatste. De grondige nachtrun schrijft zoals voorheen serieel. Alleen afwijkende of ontbrekende bestanden worden overgedragen. Ieder bestand krijgt een exclusief aangemaakte willekeurige `.oefenlab-<uuid>.upload` in dezelfde directory. Na sluiten en SHA256-herlezing volgt chmod 0644 en SFTP `posix_rename`; er is geen delete/rename-fallback. De host moet deze gebruikelijke OpenSSH-extensie ondersteunen; bij ontbreken stopt de run. Geen directorywisseling of serverbuild.

Geschreven sitebestanden krijgen 0644; bij de grondige vergelijking ook ongewijzigde bestanden met afwijkende rechten; benodigde directories inclusief `/httpdocs` krijgen 0755. Dit herstelt ook de aangetoonde 0600 van versie.json. Symlinks en bijzondere remote doelen worden geweigerd. Bestemming blijft strikt `/httpdocs`. Het manifest wordt als laatste vervangen, maar is geen atomaire releasemarkering: bij een onderbreking kan de site deels nieuw zijn. Opnieuw uitvoeren vergelijkt de werkelijke bytes opnieuw en voltooit de publicatie, ook bij een verloren renameantwoord. De HTTP-rooktest controleert apex en www: echte bytes op homepage, robots, sitemap, favicon en drie labs; daarnaast Content-Type, robotsregels, sitemap-XML, herkenbare homepage-HTML en JSON met de verwachte manifestcommit en alle lokale sitehashes. HTTP 200 met verkeerde inhoud geldt als fout. De gedeelde inhoudsvalidator wordt ook door de handmatige HTTP-diagnose gebruikt; HEAD bewijst daar nooit bodyinhoud. Maximaal drie HTTP-pogingen met 20 seconden per request en 3/6 seconden tussenpauze; fouten maken de run rood, zonder automatische rollback.

SSH/SFTP krijgt maximaal drie verse verbindingspogingen met 10/30 seconden tussenpauze bij tijdelijke netwerk-/transportfouten. Connect, banner, auth en SFTP-kanaal hebben elk 30 seconden timeout; de job maximaal 30 minuten. Bij de snelle overdracht stopt een worker vóór het starten van een volgend bestand als het veilige tijdbudget van 25 minuten verstreken is; het manifest blijft oud en de workflow kan eenmaal gecontroleerd hervatten op een nieuwe runner. Er wordt vóór het hervatten niets op grond van alleen bestandsgrootte overgeslagen. Authenticatie, afwijkende hostkey, permissies en inhoudsfouten worden niet als netwerkherstel behandeld. `known_hosts`, RejectPolicy en de bestaande Ed25519-secret blijven verplicht; geen keyscan of automatische sleutelacceptatie. SSH-bestanden worden altijd opgeruimd.

De workflow gebruikt concurrencygroep `mijndomein-handmatig`, `cancel-in-progress: false`. **SFTP-proefrun en diagnose** biedt alleen lezen; alle schrijvende Actions-publicaties lopen via de nieuwe route. GitHub kan bij meerdere snelle pushes een wachtende run vervangen door de nieuwste. Dit serialiseert Actions, geen handmatige Plesk-/SFTP-sessies: voer zulke writes niet tegelijk uit.

**Er wordt niets verwijderd.** Ook oude sitebestanden blijven staan; een bestandsnaam in het oude publieke manifest is onvoldoende bewijs om hostinginhoud automatisch te verwijderen. Er is geen betrouwbare eigendomsadministratie nodig en geen risicovolle opruimfase. Een afgebroken overdracht kan een tijdelijke `.upload` achterlaten; volgende runs gebruiken nieuwe exclusieve namen en herstellen de definitieve site. Eventueel opruimen gebeurt afzonderlijk, alleen na vaststellen van herkomst. Onbekende/providerbestanden worden niet geïnventariseerd, gekopieerd of verwijderd. Er wordt geen nieuwe volledige back-up of schijnbaar gegarandeerd herstelpunt gemaakt; de eigenaar heeft externe back-ups.

De rootfavicon is een echt 32×32 ICO-bestand en verhelpt de browserfallback naar `/favicon.ico`. Geen lab-HTML hoeft daarvoor aangepast te worden. De nieuwe route schrijft geen publicatietag of releasezip; een oude releasezip bewijst niet wat nu online staat. **Basiscontrole en downloadpakket** kan handmatig een ZIP-artifact maken zonder te publiceren.

## Rollback door herpublicatie

1. Pauzeer nieuwe merges en wacht tot de actieve publicatierun klaar is (of annuleer hem).
2. Open **Actions → Site publiceren via SFTP** en kies de eerdere geslaagde run van de gewenste commit, uit deze nieuwe route. Noteer de volledige commit-SHA en kies **Re-run all jobs**. GitHub gebruikt de oorspronkelijke SHA/ref, dus ook de oorspronkelijke site. De activeringsvariabele moet `true` blijven. Alle controles, vergelijking, modes en rooktest lopen opnieuw.
3. Controleer groen en de commit in `https://jtreinders.nl/versie.json`. Onbekende en later toegevoegde bestanden blijven staan; rollback herstelt de bestanden van de eerdere site, geen volledige hostingsnapshot.
4. Maak vervolgens zo nodig een Revert-PR voor de foutieve wijziging op main, zodat de volgende merge de fout niet terugbrengt.

Voor een commit van vóór deze route (of een verlopen/verwijderde Actions-run): maak een herstelbranch vanaf main, herstel `site/` én bijbehorende bouwbronnen uit de gewenste commit, laat de huidige uploader/workflow staan, controleer dit in een PR en merge de herstel-PR. Dat publiceert dezelfde eerdere site-inhoud onder een nieuwe commit. Geen oude onveilige uploader starten.

## Validatie bij oplevering

- Eerste PR-versie: lokale bestaande snelle controleketen geslaagd; 123 HTML-bestanden, audit/SEO/indexering/crawler, NaSk/afbeeldingen en distributiebouw; snelle Rekenlab-set 216 tests en Rekenhuis 101 tests geslaagd.
- `bronnen/tests/sftp-publicatie.py`: 13 tests geslaagd, waaronder echte lokale Paramiko-client/server, uploadfout, verloren renameantwoord, corrupte tijdelijke bytes, herhalen/rechten, symlinks, onbekende/verdwenen bestanden, retrygrens en lokale HTTP-rooktest met ontbrekend favicon.
- `bronnen/tests/publicatie-diagnose.py`: 9 tests geslaagd. De historische schrijfstoptest controleert nu ongeldige modi; LEESMIJ-overschrijving blijft geblokkeerd. De site wordt volledig via de nieuwe route gepubliceerd.
- Alleen-lezen productiediagnose [42899706450](https://github.com/jtreinders/Oefenlab/actions/runs/42899706450): geslaagd op main a5f2717; DNS, IPv4 TCP, SSH, vertrouwde hostkey, authenticatie, SFTP, doelmap en manifest lezen. Geen uploads, chmod of andere hostingwrites. Dit bewijst geen schrijfrechten, permanente netwerkstabiliteit of live herstel van favicon/versie.json.
- `actionlint` 1.7.7 op beide gewijzigde workflows, Python-compile, Bash-syntax en `git diff --check`: geslaagd.
- Geen browsermatrix uitgevoerd (repositoryafspraak); de HTTP-test is lokaal getest, nog niet na een productiepublicatie. Hostingsecrets zijn niet lokaal beschikbaar. Repositoryvariabelen uitlezen geeft 403 via de integratie; geen instellingen of secrets gewijzigd.

Opschoning in dezelfde PR: tien configuratie-/selectietests controleren alle workflowaanroepen, één schrijver, concurrency, apptriggers, browserkeuze, dubbele bouwchecks en selectie voor documentatie, apps, gedeelde bestanden en herstel. `actionlint` controleert alle tien workflows. De drie uitsluitend handmatige diagnose-/beoordelings-/Weerlab-hulpmiddelen zijn inhoudelijk behouden.

Na de opschoning opnieuw geslaagd: bestaande basis-/bouwcontroles, 216 snelle Rekenlab-tests, 101 Rekenhuis-tests, 13 publicatietests en 9 diagnosetests. De configuratietests voeren de selectiestap uit met geslaagde, mislukte en ontbrekende vorige publicatiemetadata en controleren de werkelijke Bash-resultaatmelding. Geen productiepublicatie of lokale browsermatrix uitgevoerd.

## Vindbaarheid: lastmod en IndexNow

- Vóór de upload zet `.github/scripts/vindbaarheid.py lastmod` bij elke sitemap-URL de datum van de laatste commit die die pagina raakte (map-apps: elk bestand in de map; homepage: ook `onderdelen.js` en `homepage*`). Daarvoor checkt de publicatiejob de geschiedenis uit zonder bestandsinhoud. De online `sitemap.xml` wijkt dus alleen in deze datums af van `site/sitemap.xml`; een proefrun meldt hem daarom als gewijzigd.
- Na de HTTP-rooktest meldt dezelfde job de sitemap-URL's waarvan deze run bestanden heeft vervangen bij IndexNow (Bing en anderen). Een fout daar maakt de run niet rood.
- Stel **INDEXNOW_KEY** in als Actions-repositorysecret of -variabele (secret heeft voorrang): 8–128 letters, cijfers of koppeltekens; gebruik bijvoorbeeld een willekeurige hexsleutel. Geen waarde in Git vastleggen. Deze configuratie is alleen voor IndexNow; `SFTP_PUBLICATIE_ACTIEF` blijft de afzonderlijke publicatieschakelaar.
- Vóór SFTP genereert `vindbaarheid.py sleutel` lokaal `site/<INDEXNOW_KEY>.txt` met de sleutel als inhoud. De gewone uploader neemt dit verificatiebestand mee. IndexNow vereist dat de sleutel publiek bereikbaar is; een GitHub Secret houdt de waarde uit Git/logs, niet uit dit openbare bestand. Het oude vaste sleutelbestand is uit de bron verwijderd; de uploader verwijdert het niet van de hosting, maar gebruikt het ook niet meer.
- Zonder sleutel slaat de workflow IndexNow over. Een ongeldige sleutel of fout bij voorbereiding blokkeert SFTP niet en voorkomt de melding. Na upload én geslaagde HTTP-rooktest controleert het meldscript ook de online sleutelinhoud vóór het POST-verzoek. Alleen HTTP 200/202 geldt als acceptatie; timeout, HTTP 429/5xx of een verkeerd verificatiebestand geeft een waarschuwing. Script en workflow houden de publicatie geslaagd. Aanmelding garandeert geen indexering.
- Selectie blijft beperkt tot actuele canonieke sitemap-URL’s waarvan deze run een pagina-/mapbestand verving. Geen willekeurige URL’s of verwijderde routes melden: de uploader verwijdert immers geen hostingbestanden. Herhalen is toegestaan; een onderbroken melding kan bij een latere echte wijziging opnieuw volgen. Dit is geen gegarandeerde afleverwachtrij.
- `lastmod` wordt niet gebaseerd op de publicatiedag. Een ondiepe checkout krijgt géén datums: Git kent daar de echte wijzigingshistorie niet. De publicatieworkflow gebruikt volledige geschiedenis. Controleer lokaal met `python3 .github/scripts/vindbaarheid.py lastmod` (wijzigt alleen de lokale sitemap); commit de gegenereerde datums niet als handwerk.
- Regressies zonder externe meldingen: `python3 bronnen/tests/vindbaarheid.py` en `python3 bronnen/tests/workflow-configuratie.py` (PyYAML). De bestaande `site/ontwerp/tests/homepage-b.cjs` blijft de relevante browsercontrole voor zoeken, filters, geschiedenis, mobiele indeling en het vervangen van de statische navigatie.

### Controle huidige publicatie — 11 november 2026

De automatische run na #441 ([43086678340](https://github.com/jtreinders/Oefenlab/actions/runs/43086678340)) is overgeslagen bij de activeringsvoorwaarde op main. Variabelen lezen geeft via deze integratie HTTP 403; de exacte waarde is niet vastgesteld of gewijzigd. De laatste werkelijk uitgevoerde upload ([42907185399](https://github.com/jtreinders/Oefenlab/actions/runs/42907185399)) faalde na vier verbindingspogingen met `TimeoutError`; de HTTP-rooktest werd overgeslagen.

Een verse alleen-lezen diagnose ([43087158592](https://github.com/jtreinders/Oefenlab/actions/runs/43087158592)) slaagt nu voor DNS, IPv4 TCP, SSH, vertrouwde hostkey, authenticatie, SFTP, doelmap en manifest lezen. Dit bewijst geen upload/rechtenherstel of succesvolle HTTP-rooktest. HTTP-GET via de beheerde proxy: homepage 200 zonder statische vaklinks uit #441; sitemap 200 met 75 URL’s zonder lastmod; favicon 200; versie.json 403. De nieuwe vindbaarheidswijzigingen waren bij deze meting niet gepubliceerd. Bingbot-429 blijft het afzonderlijke hostingonderzoek; geen DNS-, firewall- of hostinginstelling aangepast.

### HTTP-inhoud en publicatieherkomst — 13 november 2026

Zie [onderzoek en technisch overzicht voor ticket #243898](../publicatie-http-2026-11-13/README.md). De live commit is nog niet vastgesteld; homepage/sitemap wijken af van main en versie.json geeft 403/429. Geen nieuwe productiepublicatie uitgevoerd of vrijgegeven.

## Gerichte browsertests bij merges (besluit JT 14 december 2026)

De algemene paginaopening was voorheen sitebreed zodra één gewone pagina veranderde. De snelle publicatie kiest voortaan de diff vanaf de recentste aantoonbaar geslaagde automatische publicatierun op `main` (echte upload én afsluitende HTTP-rooktest). Een geannuleerde, mislukte of overgeslagen tussenrun kan zo geen wijzigingen laten verdwijnen uit de selectie. Als die basis niet betrouwbaar kan worden vastgesteld of opgehaald, draait de volledige test. Een handmatige publicatie, herhaalde run (ook rollback), en de nachtrun van 23:00 veranderen niet: volledige browsercontrole wanneer browsers gevraagd/vereist zijn.

De algemene test opent de homepage en de nieuwe/gewijzigde HTML-routes; voor scripts, CSS, data en beelden selecteert hij ook verwijzende routes transitief en de dichtstbijzijnde app/sectie (voor dynamisch samengestelde paden). Tegels krijgen daarnaast de afbeeldingenbibliotheek. Gedeelde code, onbekende paden of gewijzigde testinfrastructuur leiden tot de volledige sitecontrole. De selectie is conservatief; de volledige nachtrun blijft essentieel voor niet-statisch herleidbare afhankelijkheden. Voor een wijziging die uitsluitend Rekenlab, Rekenhuis of NaSk met eigen browserregressies raakt, komt er alleen de kleine algemene pagina-/homepagecontrole bij, niet opeens de zware algemene gedragsregressies. Inhoudelijke appregressies, SEO, statische controle, upload, manifest en HTTP-rooktest blijven ongewijzigd. De browser rapporteert vóór uitvoering hoeveel routes worden getest. `--toon-selectie --gewijzigd <git-diff-bestand>` geeft dezelfde routekeuze zonder browser te starten.

### Manifestgroei — 15 december 2026

Het live manifest was gegroeid tot 2.218.817 bytes, boven de algemene HTTP-bodylimiet van 2 MiB. Daardoor eindigde de upload ten onrechte rood en bleef de selectieve browsertest op een oudere geslaagde publicatie gebaseerd. Alleen voor `/versie.json` geldt nu 5 MiB, gelijk aan de bestaande SFTP-manifestlimiet; de rooktest, diagnose en inhoudsvalidator gebruiken dezelfde limiet. Volledige commit-, JSON-, hash- en bytecontroles blijven verplicht, andere HTTP-responses behouden 2 MiB.

De www-host retourneert op 15 december voor alle acht rooktestpaden een HTTP 301 naar exact hetzelfde HTTPS-pad op `jtreinders.nl`. Alleen die ene canonieke doorverwijzing wordt gevolgd, waarna de volledige bestaande inhoudscontrole op de HTTP 200-respons plaatsvindt. Alle andere doorverwijzingen (ook ketens, andere paden, domeinen of HTTP) blijven fouten; er zijn geen hostingwijzigingen.


### Manifestgroei — 24 december 2026

`versie.json` groeide naar 5.248.518 bytes, boven de grens van 5 MiB. De rooktest eindigde rood en de uploader las het online manifest niet meer, zodat elke publicatie terugviel op de trage grondige vergelijking. De grens is nu 20 MiB en staat op één plek: `MAX_MANIFEST_BYTES` in `http_inhoud.py`. De controles op commit, JSON, hashes en bytes zijn ongewijzigd.

## 15 december 2026: grote batches kleine bestanden

De vergelijking van de laatste volledige live-versie met main toonde 6.428 afwijkende sitebestanden (waarvan 6.308 nieuw, grotendeels taal-audio), samen circa 57,6 MB. Een seriële upload overschreed de 30 minuten; het online manifest bleef daarom oud. De gerichte reparatie beperkt de snelle vergelijking tot één listing per geraakte map, gebruikt begrensde parallelle kanalen en controleert reeds ontvangen bestanden volledig voordat ze worden overgeslagen. Bij een onderbreking stopt nieuw werk, wacht het programma actieve overdrachten af, en schrijft het geen nieuw manifest. Testbewijs: 32 regressies inclusief 6.500 nieuwe audiobestanden in 25 mappen op een tijdelijk filesystem, hashverschil bij gelijke grootte, fout/onderbreking, symlinkweigering en lokaal SFTP-protocol: 32 bestanden met daadwerkelijke gelijktijdige overdracht over twee kanalen, alle bytes gelijk. Dit is geen meting van de productiesnelheid; de live-publicatiecontrole blijft vereist.
