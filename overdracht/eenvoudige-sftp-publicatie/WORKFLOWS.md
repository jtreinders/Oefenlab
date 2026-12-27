# Workflows: inventaris en nieuw proces

> **Bijgewerkt 27-12-2026:** `rekenhuis-4d-beoordeling.yml` en `weerlab-referentiearchief.yml` zijn verwijderd (besluit JT); ze werden niet gebruikt. De tabel hieronder is historisch.

Geïnventariseerd vóór opschoning: alle tien workflows op main `a5f2717` en de eerste versie van PR #439 (`957f7b1`). Op main had de handmatige oude publicatieworkflow nog vijf herbruikbare controleaanroepen; in de eerste PR-versie waren die vervangen door één script dat alle snelle appchecks herhaalde. Alleen `publiceer.yml → diagnose-publicatie.yml` werd in die PR-versie nog als workflowaanroep gebruikt. Onderstaande opschoning verbindt de bestaande appworkflows opnieuw met de ene publicatieroute.

| Bestand | Main vóór deze PR: triggers en aanroepen | Nieuw proces |
| --- | --- | --- |
| `publiceer-automatisch.yml` | Alleen handmatig; riep controle-en-zip, kwaliteitscontrole, Rekenlab, Rekenhuis en NaSk aan; daarna oude geblokkeerde uploader | Enige sitepublicatie: push op main of handmatig/herhaal oude run. Roept dezelfde vijf controleworkflows aan, appgericht geselecteerd; één SFTP-uploadjob en resultaatmelding |
| `publiceer.yml` | Handmatig: diagnose, proefrun, vergelijking en geblokkeerde schrijfkeuzes; roept diagnose aan | Handmatige SFTP-proefrun of diagnose; roept alleen diagnose aan; geen schrijvende job en geen tweede vergelijkingsimplementatie |
| `controle-en-zip.yml` | PR, handmatig en herbruikbaar; basiscontrole, optionele browsers, handmatige releasezip | Dezelfde triggers; basis/audit/SEO/indexering/crawler één keer. Publicatie-/configuratietests alleen op relevante PR's. Optioneel browserpakket of ZIP-artifact, geen hosting- of releasewrites |
| `rekenlab.yml` | Appgerichte snelle PR-check; handmatig/herbruikbaar volledig model en browsers | Zelfde PR-filters en bouwchecks; herbruikbaar via expliciete browserkeuze. Snel zonder browsers, volledig model met browsers. Rekenlab-bouw één keer |
| `rekenhuis.yml` | Appgerichte PR-check; handmatig/herbruikbaar model en browsers | Zelfde PR-filters, modellen en browsers behouden. Alleen eigen distributiebouw; geen dubbele Rekenlab-bouw |
| `nask-startlab.yml` | Appgerichte PR-check; handmatig/herbruikbaar bouw en browsers | Dezelfde mogelijkheden, met expliciete browserkeuze; enige plaats voor NaSk-bouwcheck |
| `kwaliteitscontrole.yml` | Appgerichte PR-check; handmatig/herbruikbaar afbeeldingen, NaSk-bouw en laadherstelbrowsers | PR-filters en unieke browserchecks behouden; catalogus/selectie behouden. Algemene controle en NaSk-bouw zijn elders eenmaal afgedekt |
| `diagnose-publicatie.yml` | Handmatig/herbruikbaar, uitsluitend lezen | Ongewijzigd; geen vrijgavevoorwaarde of automatische extra verbindingsronde |
| `rekenhuis-4d-beoordeling.yml` | Alleen handmatig: zware modellen, browsers en beeldpakket | Ongewijzigd; niet automatisch bij iedere merge of PR gestart |
| `weerlab-referentiearchief.yml` | Alleen handmatig: originele referentie-ZIP controleren en als aparte GitHub Release bewaren | Ongewijzigd; archieftaak, geen websitepublicatie. Geen bestaande Weerlab-appworkflow uitgeschakeld |

Alle lokale aanroepen worden door `bronnen/tests/workflow-configuratie.py` gecontroleerd op bestaand doel, toegestane inputs en afwezigheid van cycli. Er is geen geplande publicatie en geen tweede automatische schrijver.

## Van PR naar publicatie

1. Codex, Claude en ChatGPT werken op een branch en leveren een PR op. Op niet-concept-PR's draaien de basiscontrole en de bestaande snelle appchecks volgens hun `paths`. Geen browsers op PR's.
2. Na een toegestane merge start één run van **Site publiceren via SFTP** op de mergecommit. De al afgesproken eerste activering blijft vereist; daarna geen losse publicatietoestemming.
3. De selectie vergelijkt de volledige push-diff (`event.before` tot de huidige commit), ook bij meerdere commits en verplaatsingen. Dit beperkt de controles alleen als de vorige push aantoonbaar een geslaagde uploadjob had. Na een eerdere fout, overgeslagen publicatie of ontbrekende metadata worden alle groepen gecontroleerd, zodat ongepubliceerde appwijzigingen niet worden overgeslagen. Algemene basischecks draaien eenmaal. Rekenlab-wijzigingen selecteren ook Rekenhuis vanwege de koppeling. NaSk selecteert NaSk en de unieke leerinhoud-/laadherstelchecks. Gedeelde CSS/terug.js of de orchestratieworkflow selecteert alle groepen. Een app met een eigen browsersuite start niet ook de algemene browsermatrix; overige sitepagina's vallen onder de algemene browsercontrole. Documentatie of alleen uploadercode start geen ongerelateerde browsers.
4. Alleen de geselecteerde appworkflows draaien, op main met hun relevante browsers. Een ongewijzigde app wordt overgeslagen. Bij ontbrekende diff en bij handmatig herstel worden alle snelle groepen gekozen; browsers staan handmatig standaard uit en zijn optioneel aan te zetten. Ongewijzigde PR-tests worden niet vanuit de uploadjob nogmaals gestart. De mergecommit wordt vóór upload wel opnieuw gecontroleerd: de PR kan main sinds de review hebben ingehaald.
5. Upload begint uitsluitend na geslaagde geselecteerde controles. De workflow en alle handmatige herhalingen delen `mijndomein-handmatig` met `cancel-in-progress: false`. GitHub kan een wachtende run vervangen door de nieuwste, maar onderbreekt geen lopende upload.
6. Na SFTP volgt de beperkte HTTP-rooktest. De resultaatjob meldt succes of een fout met runlink, commit en **Re-run all jobs**. Bij een fout kan de site gedeeltelijk bijgewerkt zijn; er wordt niet beweerd dat alles ongewijzigd bleef. Actions toont de foutstatus en gebruikt de normale GitHub-notificatie-instellingen; er wordt geen los bericht of issue aangemaakt.

## Herstellen

**Zelfde commit opnieuw:** open de mislukte publicatierun en kies **Re-run all jobs**. Alle controles en de uploader gebruiken de oorspronkelijke commit. Herhaal alle jobs zodat voorafgaande controles opnieuw meetellen.

**Eerdere commit herpubliceren:** pauzeer nieuwe merges, kies een eerdere geslaagde run van deze publicatieroute en kies **Re-run all jobs**. Dit gebruikt de oorspronkelijke SHA/ref en dezelfde concurrency-groep. Controleer de rooktest en `versie.json`; herstel daarna zo nodig main met een Revert-PR. Een eerdere commit zonder zo'n run herstel je via een nieuwe PR met de vroegere site en bijbehorende bouwbronnen, met behoud van de huidige publicatieworkflow.

Er zijn geen extra veiligheidspoorten toegevoegd: de bestaande eenmalige activering, bouw/tests, hostkeycontrole en beperkte rooktest blijven de pragmatische controles. Er wordt in deze PR niet gemergd of gepubliceerd.
