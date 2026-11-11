# Eenvoudige SFTP-publicatie

Besluit eigenaar, 10 november 2026: voor deze statische educatieve site zonder gebruikersgegevens is een korte onderbreking of tijdelijk gemengde versie tijdens publicatie acceptabel. Er zijn meerdere externe back-ups. Atomaire directory-exchange, serverbrede locks, volledige hostingsnapshots en onafhankelijke recovery zijn geen vrijgavevoorwaarden meer. Dit besluit vervangt voor deze route de onvoorwaardelijke publicatiestop uit #436 en de vrijgavevoorwaarden uit concept-PR #438. Die PR hoeft hiervoor niet gemergd te worden; de geïsoleerde exchange-engine wordt niet gebruikt.

## Eerste ingebruikname: eigenaar beslist

Deze wijziging wordt als PR opgeleverd, zonder merge of publicatie. Na review en expliciete toestemming van de eigenaar:

1. Merge deze PR naar `main`. Laat repositoryvariabele **SFTP_PUBLICATIE_ACTIEF** tot de goedkeuring ontbreken of op `false` staan. Dan wordt de publicatiejob overgeslagen, ook bij handmatig starten. Er is geen standaardactivering in code.
2. Zet na de eerste goedkeuring de Actions-repositoryvariabele **SFTP_PUBLICATIE_ACTIEF** op exact `true` en start **Site publiceren via SFTP → Run workflow → main**. Secrets en hostkey blijven de bestaande instellingen.
3. Controleer de run, inclusief upload en HTTP-rooktest. Vanaf deze activering publiceert iedere geslaagde merge naar `main` automatisch na de controles. Er is geen bevestigingsvraag of afzonderlijke toestemming per volgende publicatie.

Noodstop: variabele op `false`; een al gestarte run stopt daarmee niet. Annuleer zo nodig de actieve run; herpubliceer daarna om een gedeeltelijke update te herstellen. Directe pushes naar main blijven volgens de repositoryafspraken verboden.

## Werking en grenzen

`publiceer-automatisch.yml` start op push naar main en handmatig. Vóór upload draaien de herbruikbare basiscontrole en de relevante appworkflows. PR's hebben alleen snelle appgerichte checks; na merge draaien browsers waar relevant. De uploadjob herhaalt deze controles niet. De tien workflows, hun aanroepen, selectie en foutmelding staan in [de korte workflowinventaris](WORKFLOWS.md).

De uploader loopt alle gewone bestanden onder `site/` langs, ook verborgen bestanden. `versie.json` wordt gegenereerd met commit en sitehashes. Bij gelijke grootte worden echte serverbytes gehasht; het oude manifest is geen bewijs. Alleen afwijkende of ontbrekende bestanden worden overgedragen. Ieder bestand krijgt een exclusief aangemaakte willekeurige `.oefenlab-<uuid>.upload` in dezelfde directory. Na sluiten en SHA256-herlezing volgt chmod 0644 en SFTP `posix_rename`; er is geen delete/rename-fallback. De host moet deze gebruikelijke OpenSSH-extensie ondersteunen; bij ontbreken stopt de run. Geen directorywisseling of serverbuild.

Alle actuele sitebestanden, ook ongewijzigde, krijgen 0644; benodigde directories inclusief `/httpdocs` krijgen 0755. Dit herstelt ook de aangetoonde 0600 van versie.json. Symlinks en bijzondere remote doelen worden geweigerd. Bestemming blijft strikt `/httpdocs`. Het manifest wordt als laatste vervangen, maar is geen atomaire releasemarkering: bij een onderbreking kan de site deels nieuw zijn. Opnieuw uitvoeren vergelijkt de werkelijke bytes opnieuw en voltooit de publicatie, ook bij een verloren renameantwoord. De HTTP-rooktest vergelijkt echte bytes op homepage, sitemap, favicon en drie labs, en controleert de manifestcommit/hashes. Maximaal drie HTTP-pogingen met 20 seconden per request en 3/6 seconden tussenpauze; fouten maken de run rood, zonder automatische rollback.

SSH/SFTP krijgt maximaal vier verse verbindingspogingen met 5/15/30 seconden tussenpauze bij tijdelijke netwerk-/transportfouten. Connect, banner, auth en SFTP-kanaal hebben elk 30 seconden timeout; de job maximaal 30 minuten. Authenticatie, afwijkende hostkey, permissies en inhoudsfouten worden niet als netwerkherstel behandeld. `known_hosts`, RejectPolicy en de bestaande Ed25519-secret blijven verplicht; geen keyscan of automatische sleutelacceptatie. SSH-bestanden worden altijd opgeruimd.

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
- `site/021e8979cf8911e1fc578ea769d02519.txt` is de openbare IndexNow-sleutel. Niet hernoemen of verwijderen; een nieuwe sleutel vraagt een nieuw bestand en geen tweede.
