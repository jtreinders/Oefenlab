# Integrale herstelronde — 26 oktober 2026

Basis: actuele main `c73e1ba5a199466b771c2b07cb9963a78db7d755`.
Eigen branch `codex/integrale-herstelronde-20261026`. Geen productiebestanden,
historische fixtures, workflows, hostinginstellingen, secrets of sleutels gewijzigd.
Geen handmatige of versnelde publicatie.

Bewijs: [tests en grenzen](integrale-herstelronde-20261026/tests.md),
[testuitvoer](integrale-herstelronde-20261026/testresultaten.txt),
[workflowlogfragmenten](integrale-herstelronde-20261026/workflowdiagnose.txt) en
[live HTTP-meting](integrale-herstelronde-20261026/live-vergelijking.json).

## Vooronderzoek en reeds uitgevoerde wijzigingen

AGENTS.md, actuele runtime, overdrachten 4A/4B, fase 3A, Rekenhuis 5G-2,
test-ingangen en bestaande workflows gelezen. #187 en #190 bevatten de
voorbereiding/zelfstandige 4B-makers; #216 integreert uitsluitend .005/.007.
De permanente bonus en opslagbeveiliging van #181 zijn behouden. Geen van
deze implementaties opnieuw gebouwd.

Open PR's geïnventariseerd: #191 is de enige open Rekenlab-acceptatiebranch.
De overige open branches betreffen Buffers (#217/#196), Elektrochemielab
(#214/#204/#201/#200/#198/#197/#195), Enzymen (#207), Weerlab (#183) en homepage
(#162). Ze worden niet bijgewerkt. Voor een merge opnieuw inventariseren.

Tijdens deze ronde verscheen ook [PR #220](https://github.com/jtreinders/Oefenlab/pull/220),
head `4b6cd2d5ac7cf70a7ffaecc652881b1bfe67fb20`: uitsluitend hercontrolebewijs
voor 4B op actuele main. Read-only geïnspecteerd; geen nieuwe appimplementatie.
Die PR corrigeert eveneens het Rekenhuis-aantal naar 82. Deze ronde wijzigt
geen van zijn twee overdrachtsbestanden; de nieuwe bijdrage betreft de extra
test-races, deterministische opslagproef, bredere browsercontrole, publicatieanalyse
en het aparte 42-doelenvoorstel. Geen afhankelijkheid van een merge van #220.

## Rekenlab 2.5.0

42 actieve vaardigheden: de oorspronkelijke 40 plus `rk.v.005` en `rk.v.007`.
`rk.v.008` is niet actief en wordt niet vanuit de runtime geïmporteerd.
`rk.v.006` blijft gekoppeld aan `b.quantity`, zonder dubbele bewijscredit.
Nieuwe sessies gebruiken 2.5.0; historische versies 1.0.0 t/m 2.4.0 blijven
beschikbaar. G1/G2/G3, drie hints, zelfstandig eerste-antwoordbewijs,
beheersingsbewijs en resultaatcontract 1.0 worden door de bestaande tests bewaakt.

De onafhankelijke orakels en bestaande fixtures zijn opnieuw uitgevoerd.
255/255 runtime-/regressietests slagen, waaronder 247.500 volledige historische
2.4.0-vragen met dezelfde SHA-256 en 40 opgeslagen sessies. De 4B-runtimeproef
controleert 40.000 vragen onafhankelijk. De zelfstandige ontwerpsuite slaagt
105/105 en controleert 200.000 vragen; de daar aanwezige .008 is daarmee niet
geactiveerd. Geen fixture aangepast.

## Rekenhuis: precieze fout en herstel

[Nachtcontrole 40306336713](https://github.com/jtreinders/Oefenlab/actions/runs/40306336713)
draaide op `6ce7399`, dus vóór de merge van #216. Job
[121516306732](https://github.com/jtreinders/Oefenlab/actions/runs/40306336713/job/121516306732)
faalt in `browser-garden-quality.cjs:32`: de exacte vergelijking verwacht `null`,
maar vindt een geldige gewone save. De test legde zijn beginsave vast zodra
het muntentekstje zichtbaar was; de eerste asynchrone transactie was nog bezig.
De latere save is geen verlies of onbedoelde wijziging door de tuinproef.

**Dit was al gerepareerd in commit `9df3102` van #216**: wachten op de melding
‘bewaard’ en expliciet een niet-lege beginsave eisen. De actuele main bevat dit.
De CI van #216 is groen voor Rekenhuis, Rekenlab en controle:
[Rekenhuis](https://github.com/jtreinders/Oefenlab/actions/runs/40276527884),
[Rekenlab](https://github.com/jtreinders/Oefenlab/actions/runs/40276527856).

Deze ronde voegt een deterministische regressieproef toe: houd de eerste echte
Web Lock vast, controleer zichtbare 25 munten maar nog geen save/bevestiging,
geef de lock vrij, wacht op bevestiging en controleer bytegelijk herstel na
herladen. Geen vaste wachttijd. De volledige tuinproef krijgt ook 375/430 px,
naast de bestaande 390/768/1280 px. Alle exacte isolatie-, aankoop-, inventaris-,
tuin-, import/export- en herstelassertions blijven behouden.

De brede lokale run vond twee aanvullende test-races:

- `browser-phase3.cjs:24`: de test sleepte de camera direct na een asynchrone
  overgang naar huisoverzicht. Nu gebruikt hij de bestaande transactie-wacht
  en controleert de opgeslagen overzichtstoestand voordat de sleep begint.
- `browser-phase5a.cjs:48`: na een hintklik kon de test al Enter sturen terwijl
  de worker nog met de hint bezig was. De app bewaakt lopende acties; daardoor
  kon de testactie worden genegeerd. Nu wacht de test op de zichtbare hint en
  eist `pending.helped === true` voordat hij het antwoord indient.

Dit zijn correcties van testvolgorde, geen gewijzigde productiecontracten.
Geen assertions verwijderd, tests overgeslagen, retries toegevoegd of toleranties
verruimd. Opgeslagen voortgang, muntformules en de permanente bonus blijven
ongewijzigd. Zie het afzonderlijke testverslag voor de definitieve hertests.

## PR #191: read-only samenloop

Head `9760bbd2252859538d3cf75bab6da63d2d8a15b0`, branch
`codex/rekenlab-fase3a-40-acceptatie`. Alleen fetch, diff en lezen; niet gewijzigd
of gepusht. `git merge-tree --write-tree` met de gecontroleerde main geeft geen
tekstconflict. Er blijft een semantische blokkade: het script eist terecht 2.4.0
en precies de historische 40 doelen, terwijl de huidige runtime 2.5.0 is.
Niet samenvoegen alsof hiermee 42 doelen zijn geaccepteerd.

Behoud versiegebonden pakket en historie. Bij latere samenvoeging moeten zowel
de XP-assertions uit #191 als de actuele versie-/modulecontroles in
`browser-ratios.cjs` behouden blijven. Het
[afzonderlijke 42-vaardighedenvoorstel](rekenlab-42-acceptatievoorstel.md)
beschrijft nieuwe artefacten en concrete beoordelingspoorten. D01–D07 blijven open;
er zijn geen nieuwe leerlingobservaties of fysieke apparaattests verricht.

## Publicatie: feiten en scheiding van oorzaken

De opgegeven runs zijn van **Publicatie Mijndomein**, niet van de automatische
nachtpublicatiestap:

| Run | Actie | Fout |
| --- | --- | --- |
| [40291920490](https://github.com/jtreinders/Oefenlab/actions/runs/40291920490) | publiceer-site | Vier verbindingspogingen eindigen in `TimeoutError: timed out` bij `sock.connect(addr)`. |
| [40308891508](https://github.com/jtreinders/Oefenlab/actions/runs/40308891508) | proefrun-site | Dezelfde TCP-timeout, ook vóór vergelijken/uploaden. |
| [40306336713](https://github.com/jtreinders/Oefenlab/actions/runs/40306336713) | nachtcontrole | Publiceren terecht overgeslagen wegens rode Rekenhuis-test. |

Beide SFTP-runs gebruiken `6ce7399`. De TCP-verbinding komt niet tot stand;
authenticatie, hostkeycontrole, padcontrole, vergelijking en upload zijn niet
bereikt. Dit bewijst geen onjuiste sleutel, geen fout in de ZIP en ook geen
specifieke firewalloorzaak. DNS faalt niet met een naamresolutiefout, maar een
hostnaam kan nog steeds naar een onjuist of onbereikbaar adres verwijzen.

De ZIP-job op de gecontroleerde mergecommit `c73e1ba` is geslaagd in
[run 40315691874](https://github.com/jtreinders/Oefenlab/actions/runs/40315691874).
Een geslaagde ZIP-generatie staat los van SFTP-bereikbaarheid en live acceptatie.

**Configuratie:** `.github/scripts/sftp_publiceer_site.py` leest `SSH_HOST` en
`SSH_USER` uit secrets. Er wordt geen poort doorgegeven aan Paramiko: dus poort
22. `DEPLOY_PATH` is een repositoryvariabele; de publicatiefunctie begrenst het
doel tot `/httpdocs`. De echte geheime hostwaarde is niet ingezien. Niet bewezen
dat de provider voor dit account juist die host/poort voorschrijft.

**Hosting/netwerk:** timeouts passen bij een onbereikbare/verkeerde bestemming,
uitgevallen SSH-dienst, netwerkfilter of bron-IP-beperking. GitHub-hosted runners
gebruiken wisselende adressen. Alleen provider-/firewalllogs en een gecontroleerde
verbinding vanaf de relevante bron kunnen dit onderscheid maken. Deze cloudruntime
heeft geen geconfigureerde SFTP-identiteit of directe TCP-grant; een lokale
verbindingstest zou bovendien de route vanaf GitHub Actions niet bewijzen.

**Code/foutafhandeling:** bestaande timeouts zijn 30 seconden voor TCP, banner
en authenticatie. Vier pogingen met 20/40/60 seconden pauze geven ongeveer vier
minuten; de vierde fout laat de job falen. Geen fout wordt als succes behandeld.
Meer retries of langere timeouts lossen de aangetoonde onbereikbaarheid niet op.
De retries omvatten ook publicatie; verander dit niet zonder afzonderlijke review.

**Proefrun:** de handmatige workflow biedt een afzonderlijke read-only proefrun.
Die is geen verplichte voorganger van publiceer-site. De nachtworkflow publiceert
na groene regressies zonder afzonderlijke proefrunstap. De opgegeven proefrun
is mislukt; er is dus geen geslaagde verbindings-/vergelijkingsproef aangetoond.

**Versieverificatie:** de upload schrijft `versie.json` als laatste met commit en
bestands-hashes. De automatische workflow zet daarna tag `gepubliceerd`, maar
controleert niet via publiek HTTPS dat die commit daadwerkelijk wordt geserveerd.
De handmatige workflow controleert een versiemijlpaal; dat vervangt geen live
bestandscontrole. Een mislukte upload kan gedeeltelijk gewijzigde bestanden
achterlaten: de algemene melding dat de site onveranderd is, bewijst geen rollback.
De twee onderzochte timeouts vonden vóór upload plaats.

Op 26 oktober is `https://jtreinders.nl/versie.json` read-only opgehaald: commit
`cdc1f4c35a7747be7821f52646ec9d4b734cedd3`, datum `2026-10-25T21:33:06+00:00`.
Het manifest wijkt voor 11 van 53 uitvoerbare Rekenlab-bestanden af van de huidige
checkout; voor Rekenhuis komen alle 48 manifesthashes overeen. Een afzonderlijk
opgehaalde live `browser/generators.js` wijkt werkelijk af. Dit is **geen bewijs
van publicatie van 2.5.0**. Manifestvergelijking alleen bewijst niet alle live bytes;
de afzonderlijke HTTP-vergelijking legt de werkelijk gelezen appbestanden vast.
Die [HTTP-meting](integrale-herstelronde-20261026/live-vergelijking.json) bevat
101 bestanden: 68 bytegelijk, vier met HTTP 200 maar afwijkende bytes, 25
leestimeouts, twee HTTP 404 en twee HTTP 503. Het is een gedateerde meting,
geen volledige verklaring van hostinggedrag of bewijs dat ieder bestand beschikbaar
is. De eerdere afzonderlijke download van `generators.js` staat los van deze
parallelle meting. De bestaande historische productiecontrole is niet overschreven.

## Externe handelingen en voorstellen waarvoor apart akkoord nodig is

1. Laat MijnDomein de bij dit account behorende SSH/SFTP-host, poort en status
   bevestigen. Laat de beheerder dit vertrouwelijk met `SSH_HOST` vergelijken;
   geen secretwaarden of sleutels in issues/logs opnemen.
2. Laat hostingbeheer firewall-, blokkade- en SSH-logs rond 08:23–08:28 UTC en
   10:37–10:42 UTC op 26 oktober onderzoeken. Vraag expliciet naar beperkingen
   voor GitHub-hosted runner-adressen. Niet op voorhand een firewall openzetten.
3. Pas bij bewezen configuratieverschil en apart akkoord host/poort of beleid aan.
   Een stabiele toegestane runnerroute kan een apart infrastructuurvoorstel zijn.
4. Na herstel en afzonderlijke autorisatie: eerst read-only proefrun, daarna de
   bestaande geplande nachtketen. Deze opdracht start geen workflow-dispatch.
5. Voorstel, niet uitgevoerd: expliciete poortconfiguratie, verplichte proefrun
   op dezelfde commit, en na upload live HTTPS-controle van commit plus relevante
   hashes voordat de gepubliceerde tag/succesmelding wordt gezet. Een verschil
   moet hard falen; browserwerking afzonderlijk controleren.

## Besluitvorming

| Onderdeel | Besluit en grens |
| --- | --- |
| Technische betrouwbaarheid Rekenlab 2.5.0 | **GO** op de gecontroleerde code: 42 doelen, oude cohorten, onafhankelijke orakels en volledige lokale regressies groen. Geen claim dat 2.5.0 al live staat. |
| Technische betrouwbaarheid Rekenhuis | **GO** op de gecontroleerde code: modellen, volledige Chromium-ingangen, WebKit-koppeling en vijf tuinbreedtes groen. De aangetoonde problemen betreffen testvolgorde; voortgangs-/beloningscode blijft behouden. |
| Didactische leerlingacceptatie 42 | **NO-GO** voor brede acceptatie: D01–D07, fysieke apparaten en leerlingobservaties nog open; apart voorstel aanwezig. |
| Automatische publicatie MijnDomein | **NO-GO**: verbinding niet hersteld en actuele commit niet live geverifieerd. Configuratie/provideronderzoek en latere live controle nodig. |

Technische GO geldt voor de onderzochte routes en ondersteunde opslagcontracten,
niet voor formele normering, fysieke apparaten of volledige Safari-acceptatie.
De [testmatrix](integrale-herstelronde-20261026/tests.md) en definitieve uitvoer
vermelden alle aantallen, eerste fouten en hertests. Externe blokkades worden niet
met een codewijziging of ongefundeerde succesclaim afgesloten.

## GitHub-oplevering

[PR #221](https://github.com/jtreinders/Oefenlab/pull/221), eigen branch
`codex/integrale-herstelronde-20261026`, basis main `c73e1ba`. Eerst concept,
gereedmelding na alle lokale suites. Geen force-push of wijziging van een andere
branch. De drie testbestanden zijn het enige gewijzigde uitvoerbare gedrag;
de overige bestanden zijn nieuwe overdracht en bewijs. Historische beelden,
fixtures, #191 en #220 blijven intact.

De [actuele PR-controles](https://github.com/jtreinders/Oefenlab/pull/221/checks)
en de tijdlijn leggen CI en eventuele merge vast. Merge blijft uitsluitend
toegestaan na groene relevante checks, hercontrole van actuele main/diff en
afwezigheid van conflicten of onbekende regressies. Publicatie-infrastructuur en
didactische besluiten vallen buiten deze merge; hun NO-GO blijft staan.
