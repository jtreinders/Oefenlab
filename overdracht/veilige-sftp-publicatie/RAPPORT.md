# Veilige SFTP-release — 10 november 2026

## Besluit: productie blijft geblokkeerd

Onderzocht vanaf main `a5f271755d80e557e02660f78d4ff1d0c269a49b` (inclusief de gemergede veiligheidsstop #436 en Bing-verificatie #437), op branch `fix/veilige-sftp-release`. Geen merge, productiepublicatie, hostingwijziging, secretwijziging, croninschakeling of wijziging aan de bestaande uploaders. Alleen de bestaande diagnoseworkflow is eenmaal handmatig gestart, uitsluitend lezen.

**De nieuwe releasebouw en verificatie zijn geïmplementeerd en geïsoleerd getest. Productiepromotie is bewust niet aangesloten.** Er is geen aangetoonde hostingvoorziening voor atomaire exchange, schrijverslock, volledig hostingsnapshot en onafhankelijke recovery. Die ontbrekende garanties kunnen niet met standaard-SFTP worden vervangen. Dit is dus geen vrijgave voor productie, ook niet na de groene diagnose of groene lokale tests.

Gelezen: `AGENTS.md`, `LABSTIJL.md`, `overdracht/ONTWERPSTANDAARD.md`, `overdracht/publicatie-diagnose/RAPPORT.md`, `overdracht/audit-publicatie-20261027/METHODE.md`, de huidige site-/LEESMIJ-uploaders, de oude uploader vóór #436, de diagnose en de handmatige/nachtworkflow. De openbare browsertest is expliciet gevraagd in deze opdracht. Open PR's zijn geïnventariseerd; geen andere kandidaatbranch is meegenomen.

## Actuele publicatieroute en probleem

`publiceer.yml` is handmatig. `publiceer-automatisch.yml` bevat geen actieve cron. Beide roepen voor schrijven de onvoorwaardelijk geblokkeerde site-uploader aan; LEESMIJ heeft dezelfde stop. De keuze `vergelijken` is een oudere, uitsluitend lezende routine. De nieuwere proefrun controleert echte bytes. Workflows, uploaders, publicatietag en releasezip zijn hier niet gewijzigd.

De voormalige uploader controleerde bestanden afzonderlijk en hernoemde ze één voor één. Verbindingsuitval kon een gemengde release opleveren. Alleen gewijzigde bestanden werden geback-upt, zonder volledige extra/providerinhoud. Gewone SFTP `rename` of `posix-rename@openssh.com` kan twee bestaande, niet-lege directories niet atomair uitwisselen. Eerst live wegzetten en daarna staging hernoemen heeft een gat en een onderbrekingsrisico. Een marker of manifest als laatste schrijven herstelt dit niet.

## Geïmplementeerde bouwstenen

- `.github/scripts/sftp_release.py`: inventarisatie van de volledige boom, inclusief verborgen bestanden, extra bestanden en lege directories; SHA-256 van werkelijk gelezen bytes, mode, uid/gid en mtime. Links en bijzondere bestanden stoppen het proces. Geen verwijderlijst en geen hergebruik van een bestaande stage.
- Back-up: nieuwe private lokale directory; inhoud onder hashadressen, aparte inventaris, herlezing van objecten en tweede inventarisatie van de bron. Bestanden en directoryvermeldingen worden geflusht met `fsync`. `COMPLETE` verschijnt pas na alle controles; laden controleert marker, paden, lengtes en hashes opnieuw. Een mislukte back-up is geen herstelpunt.
- Staging: herstel eerst alle back-upbestanden, leg daar uitsluitend de kandidaatbestanden overheen en herstel metadata. Extra bestanden blijven staan. Een nieuw manifest bevat de volledige kandidaat-SHA en uitsluitend repositoryhashes, geen namen of inhoud van providerbestanden. De kandidaat krijgt een expliciete manifestmode 0644, onafhankelijk van server-umask. Daarna wordt de volledige stage opnieuw via SFTP gelezen en vergeleken. Paden zijn beperkt tot een nieuwe directe submap van `/oefenlab-release-test`; `/httpdocs` en een symlink als testroot worden geweigerd.
- Omschakeling: `controlled_switch()` controleert de oude identiteit, vraagt één duurzame exchange aan, lost bij een verloren antwoord de werkelijke toestand op en controleert daarna HTTP via een callback. Bij afwijkingen wisselt hij terug en verifieert de oude release. Pas na geslaagde verificatie bevestigt `accept()` de release duurzaam. Onbekende toestand of mislukte rollback geeft nooit succes. De functie weigert productieproviders; er is geen productie-CLI of omgevingsvariabele voor vrijgave.
- `.github/scripts/verify_release_http.py`: leest echte HTTP-responsebytes, met TLS, timeout en `Cache-Control: no-cache`. Alle aangeleverde publieke paden moeten exact de verwachte hash en status 200 hebben, zonder redirect. Een leeg plan of een plan zonder homepage wordt geweigerd. Deze bouwsteen bepaalt niet zelfstandig welke volledige release-/routecontroles nodig zijn; die lijst blijft een expliciet vrijgaveonderdeel.
- `.github/scripts/sftp_diagnose.py`: extra uitsluitend lezende fase voor modebits van precies `versie.json` en `index.html`. Geen eigenaar, groep, geheim pad, hostadres of inhoud in het rapport. Een groene SSH-diagnose blijft nadrukkelijk geen groene HTTP- of publicatiecontrole.

De module opent zelf geen SSH-verbinding en is niet gekoppeld aan een workflow. De bestaande RejectPolicy/known_hosts-controle blijft behouden. Voor toekomstige aansluiting moeten dezelfde vertrouwde hostkey en begrensde timeouts worden gebruikt; geen automatische sleutelacceptatie of blinde schrijfherhaling.

## Onderzoek 403: aangetoonde afwijkende rechten

Alleen-lezen Actions-run [42896619448](https://github.com/jtreinders/Oefenlab/actions/runs/42896619448), branchcommit `dfaeb43dd3faf889ca45cbbf62192244ba68cac2`, 20:34 UTC, slaagde voor TCP, SSH-handshake, hostkey, authenticatie, SFTP, doelmap, JSON-read en rechtenmeting. DNS gaf één IPv4-bestemming en geen IPv6-bestemming. Het gesaneerde resultaat staat in `actions-diagnose.json`, overgenomen uit de joblog. Artifactdownload gaf vanuit deze omgeving 403; daarom wordt geen gedownloade artifact geclaimd.

| Bestand | Werkelijke mode via SFTP | Betekenis |
| --- | --- | --- |
| `/httpdocs/versie.json` | **0600** | Alleen de eigenaar kan lezen/schrijven; groep en overige gebruikers kunnen niet lezen |
| `/httpdocs/index.html` | **0644** | Ook groep en overige gebruikers kunnen lezen |

Chromium en nieuwe GET-metingen geven voor `/versie.json` HTTP 403; GET op beide domeinen toont de nginx-foutpagina. SFTP kan hetzelfde bestand wel lezen en als manifest parsen. Daarmee is een concreet bestandsrechtenprobleem aangetoond, naast werkende SSH/SFTP. Een nginx-worker die niet de bestandseigenaar is en geen aanvullende ACL heeft, kan mode 0600 niet lezen. Dit verklaart het waargenomen patroon sterk; de effectieve worker-identiteit, ACL en nginx-errorlog zijn hier niet toegankelijk, dus eventuele aanvullende vhost-/WAF-regels blijven onbevestigd.

De oude `schrijf_veilig()` maakte `.versie.json.upload` via SFTP aan en hernoemde dat bestand, zonder expliciete `chmod` of behoud van de oude mode. Een beperkende server-umask of een eerder bestaand tijdelijk bestand kon daardoor 0600 behouden. Dit is een aanwijsbaar implementatiehiaat; de historische umask en de precieze handeling die 0600 heeft veroorzaakt zijn zonder serverhistorie niet bewezen. Niet aannemen dat de lokale Actions-umask de server-umask instelt.

Geen live `chmod` uitgevoerd. Voor een latere goedgekeurde publicatie: het kandidaatmanifest expliciet 0644, bytecontrole via SFTP én HTTP. Voor een afzonderlijke live-reparatie eerst vaststellen of het manifest bewust privé moest blijven en nginx-worker/ACL/errorlog controleren. Bij bewust privé beleid moet de homepage een afzonderlijk openbaar bestand met minimale versie-informatie gebruiken; dat is een ontwerpbesluit, geen reden om de huidige 403 stil te negeren of alle JSON-bestanden openbaar te maken.

De geslaagde run bewijst bereikbaarheid op dat moment, niet dat de eerder gemeten intermitterende TCP-time-outs uit #436 verdwenen zijn.

## Onderzoek 404: exacte URL in echte Chromium

**De gereproduceerde onbekende 404 is `https://jtreinders.nl/favicon.ico`.**

Chromium **156.0.8078.79**, met venster onder een lokale Xorg-display en TLS-verificatie via de beheerde proxy:

1. Schone homepage openen, volledige pagina doorscrollen en alle tien vakfilters aanklikken: alleen de bekende 403, geen 404.
2. De 65 unieke lokale links uit de homepage openen, per route wachten op load en kort doorscrollen. Bij `https://jtreinders.nl/rekenen/start/index.html` meldt Chromium vanzelf de favicon-404; het testscript heeft dat icoon niet zelf opgevraagd.
3. De browser-NetLog koppelt dezelfde requestbron aan `GET /favicon.ico`, `Referer: https://jtreinders.nl/rekenen/start/index.html` en **HTTP 404**. Zie `chromium-favicon-netlog.json`.

Oorzaak: de homepage heeft een inline SVG-favicon. De genoemde rekenroute heeft geen eigen iconlink, waardoor Chromium terugvalt op het ontbrekende rootbestand `/favicon.ico`. Opvallend: dit browsergestuurde verzoek ontbrak in Playwright `page.on('response')`, maar stond wel met exacte URL in `console` en NetLog. Alleen response-events loggen was dus onvoldoende om deze 404 te vinden. De browserfallback is geen bewijs van een defecte lesroute.

`browser-homepage.json` bevat de homepage-/filtermeting; `browser-routes.json` de 65 routes met fouten. Er waren in die routewaarnemingen geen andere console-/pageerrors of HTTP-fouten. Dit is een beperkte laadcontrole, geen volledige interactie-, mobiel-, toegankelijkheids- of labregressiesuite. Afbeeldingen/scripts die pas bij andere handelingen laden vallen erbuiten.

Geen sitebestanden gewijzigd. Een mogelijk vervolg is een rootfavicon toevoegen of overal dezelfde inline favicon gebruiken. De ontbrekende favicon is vastgesteld; een live reparatie hoort bij een afzonderlijk goedgekeurde publicatie.

Herhalen met geïnstalleerde Node Playwright en Chromium:

```sh
HEADED=1 DISPLAY=:99 OUTPUT_DIR=/tmp/oefenlab-browser-evidence node overdracht/veilige-sftp-publicatie/browser-test.cjs
# Alleen indien opnieuw een volledige routewaarneming nodig is:
HEADED=1 DISPLAY=:99 OUTPUT_DIR=/tmp/oefenlab-browser-evidence node overdracht/veilige-sftp-publicatie/browser-test.cjs --routes
```

Gebruik een beschikbare X-display; de opdracht maakt die niet zelf. Zonder HEADED kan de test headless draaien, maar de vastgelegde faviconreproductie is met venster uitgevoerd. De volledige NetLog blijft buiten Git; alleen de relevante drie events zijn vastgelegd. Geen screenshots of omvangrijke logverzamelingen toegevoegd.

## Testresultaten

`bronnen/tests/sftp-release.py`: 20 tests geslaagd. Inclusief volledige back-up/herstel met verborgen bestanden en metadata, uploadonderbreking zonder live wijziging, bronmutatie, beschadigde back-up, corrupte stage, pad-/symlinkweigering, verloren exchangeantwoord, onbekende toestand, live-verificatiefout en rollback. Een echte Paramiko 3.5.1-client/server via lokale socketpair test de SFTP v3-pakketten en exclusieve bestandscreatie. Dit is geen bewijs van hostingrechten of ondersteuning op Mijndomein.

De lokale Linux-testfixture gebruikt daadwerkelijk `renameat2(RENAME_EXCHANGE)` met een geflusht journal. Een kindproces verdwijnt na de exchange met `os._exit(7)`; een nieuw providerobject in het ouderproces herstelt de oude release en herhaalde recovery blijft op oud. Een duurzaam geaccepteerde release blijft nieuw. Ook een verloren acceptantwoord schakelt gecontroleerd terug met een stabiel hersteldoel. Dit bewijst de lokale exchange/recoveryroute; **geen** server-watchdog, stroomuitvalbestendigheid, multiwriter-lock of hostingadapter. De simpele fixture staat alleen in het testbestand.

Daarnaast geslaagd: de 9 bestaande publicatie-diagnoseregressies met de nieuwe rechtencontrole; `python3 tools/controleer.py` (123 HTML-bestanden, alles in orde); audit-, SEO-, indexerings- en crawlerdiagnosecontroles; Python-compile. Lokale HTTP-test controleert juiste bytes, andere bytes, 403, redirect en ongeldige paden. De enige echte Actions-run gebruikte de ongewijzigde diagnoseworkflow; de nieuwe release-engine is niet naar de server uitgevoerd.

## Vrijgavevoorwaarden en resterende risico's

1. **Ondersteunde hostingpromotie:** beheerder bevestigt een atomaire directory-exchange/snapshotpromotie op dezelfde filesystemgrens, op de bestaande documentroot, met behoud van providerconfiguratie. Geen symlink/documentrootwijziging zonder afzonderlijk akkoord. Een productieadapter, integratietest en review ontbreken nog.
2. **Alle schrijvers uitsluiten:** serverbrede exclusieve lease over back-up, staging, promotie en verificatie, inclusief handmatige Plesk-/SFTP-wijzigingen. Twee inhoudsscans detecteren veel mutaties maar leveren op zichzelf geen consistente snapshot of lock.
3. **Werkelijk volledige back-up:** SFTP v3 dekt hier gewone inhoud, modes, uid/gid en mtime. ACL, xattrs, hardlinkrelaties, atime, vhostconfiguratie, certificaten en providerinstellingen worden niet volledig gedekt. Volledig onafhankelijk hosting-snapshot/export met duurzaam, versleuteld extern herstelpunt en geteste restore is vereist. De lokale back-up en zeven dagen Actions-artifactretentie vervangen dat niet. Back-ups kunnen privé/providerinhoud bevatten en mogen niet in Git of openbare artifacts.
4. **Onafhankelijke recovery:** een bewezen server-/providerproces moet vóór promotie bewaken en na clientverlies zelfstandig herstellen. Dezelfde weggevallen SSH-verbinding is geen rollbackgarantie. Het journal moet atomair bijgewerkt, duurzaam en idempotent zijn; herstel ook testen vóór exchange, na exchange, tijdens accept en tijdens rollback. De lokale fixture is geen productieoplossing voor deze crashvensters.
5. **Capaciteit/rechten:** ruimte voor origineel, volledige stage en herstelpunten; effectieve chown/chmod/utime-rechten, quota, filesystemgrens en privéscheiding van staging bevestigen. Nieuwe testroot wordt niet aangemaakt op hosting. Geen stage publiek bereikbaar maken met providerbestanden.
6. **HTTP en browsers:** volledige publieke hashlijst, sitemapbestemmingen, zes canonicals, vroege indexeringsscript, alle Rekenhuis-proefparameters en afgesproken host-/queryregels uit #436 controleren tegen de definitieve SHA. De algemene HTTP-bouwsteen vervangt die semantische controles niet. Cachelagen/CDN, bestaande browsertabs met oude HTML en opeenvolgende assetrequests kunnen ook bij een atomaire rootwissel versies mengen: versiegebonden assets of aangetoonde achterwaartse compatibiliteit zijn nodig.
7. **Stabiele verbinding en expliciete toestemming:** hostinglogs voor de eerdere TCP-time-outs onderzoeken. Geen heractivering van cron op basis van één groene diagnose. Pas na aantoonbaar geslaagde bovengenoemde controles en expliciete toestemming productie aansluiten/publiceren. Tag `gepubliceerd` en releasebericht pas na geverifieerde live inhoud. Deze PR wordt niet gemergd en publiceert niets.

## Reproduceerbare lokale controles

Met Paramiko 3.5.1 in een lokale virtualenv:

```sh
python3 bronnen/tests/sftp-release.py
python3 bronnen/tests/publicatie-diagnose.py
python3 tools/controleer.py
python3 bronnen/tests/audit-controles.py
python3 bronnen/tests/seo-controles.py
python3 bronnen/tests/indexerings-controles.py
python3 bronnen/tests/crawler-diagnose.py
```

De uiteindelijke `browser-test.cjs` is daarna eenmaal gericht herhaald, zonder `--routes`: dezelfde 403 en automatische favicon-404, zie `browser-herhaling.json` (20:40 UTC). Er is geen tweede volledige route- of labmatrix gedraaid.
