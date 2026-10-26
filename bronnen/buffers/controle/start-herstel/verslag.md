# Buffers: herstel van opstartdiagnostiek en bouwketen

26 oktober 2026. Uitgangspunt: main `c8b4c5c`.

## Vastgestelde oorzaak en live status

De fout heeft twee afzonderlijk gereproduceerde mechanismen:

1. Plesk serveert de MJS-bestanden niet als JavaScript (onder meer
   `application/octet-stream` en `text/plain`). Chromium weigert een directe
   `import('./app.mjs')`. De bestaande hotfix #212 gebruikt daarom uitsluitend
   JS-bestanden met herschreven imports. Deze route geeft nu HTTP 200 en
   `application/javascript` voor de volledige moduleketen.
2. De rode generieke melding controleert `window.__labStarted`. Zonder die
   markering verschijnt exact de gemelde tekst, ook als de app al werkt.
   Reproductie op de live pagina met uitsluitend browserinterceptie: verwijder
   de markering uit app.js; de stappeninterface initialiseert, geen JS-exceptie,
   maar de rode melding verschijnt. Geen hostingbestand gewijzigd.

Bij aanvang initialiseert de huidige live pagina in een schone Chromium-sessie
al correct. De eerdere distributiehotfix bevat de succesmarkering inmiddels.
Een eventuele oude browsercache van de gebruiker is niet onderzocht en wordt
niet als bewezen oorzaak aangemerkt. Het oorspronkelijke screenshot was in
het huidige uitvoeringscontext niet beschikbaar; de fouttekst is wel gereproduceerd.

Er resteerde een aantoonbaar defect op actuele main: de diagnostiek in index.html
én de succesmarkering in app.js ontbraken in de bronnen. `build.py --check`
faalde op index.html. Een nieuwe build overschreef beide distributiehotfixes.
Dit herstel bewaart de bestaande diagnostiek en markering in de bron en bouwt
app.mjs opnieuw. De actieve app.js en gepubliceerde index.html wijzigen niet.

## Gewijzigde bestanden

- `bronnen/buffers/index.html`: bestaande distributiediagnostiek overgenomen.
- `bronnen/buffers/app.mjs`: succesmarkering na daadwerkelijke initialisatie.
- `site/scheikunde/buffers/app.mjs`: opnieuw opgebouwd uit dezelfde bron.
- `bronnen/buffers/browser.py`: 1365×850, 768×1024 en 390×844; expliciete
  opstart-/bannercontrole, negatieve test met geblokkeerde hoofdmodule; imports
  gebruiken dezelfde JS-modules als de gepubliceerde app.
- `bronnen/buffers/browser-regressie.py`: examenmodule via JS, zoals productie.

Geen berekeningen, buffersystemen, oefeningen, grafieken, adaptiviteit,
gedeelde bestanden, hostinginstellingen of workflows gewijzigd.

## Publicatie en samenwerking

PR #218 is al gemerged op 26 oktober om 07:07:45 UTC. De bloedbuffer maakt dus
al deel uit van main en de live site; er is geen nog te mergen ontwikkelbranch
waarop deze reparatie afzonderlijk moet worden aangebracht. De oorspronkelijke
boek-/fysiologische modelgrenzen blijven gelden.
Open PR's geïnventariseerd: #217 (titreren) overlapt met Buffers en moet bij
latere integratie de bron-/distributiesynchronisatie en beide practicumlinks
behouden. Zijn branch is niet gewijzigd. Andere open PR's betreffen andere labs
of ontwerpen en zijn niet overgenomen.

Alle 34 live runtimebestanden zijn opgehaald en vergeleken. Alleen app.mjs
verschilt ten opzichte van deze bugfix; alle bestanden waren bereikbaar.
Er ontbreekt dus geen actieve JS-module die handmatig opnieuw geüpload moet
worden. De bestaande nachtworkflow kan de bijgewerkte app.mjs publiceren.
Geen versnelde publicatie of workflowwijziging uitgevoerd.

## Uitgevoerde controles

Zie de ruwe uitvoer in deze map. Browserruns gebruiken systeem-Chromium
154.0.8037.57 via Playwright en HTTP. Live runs gebruiken de omgevingsproxy;
de testinhoud is identiek, alleen proxy en uitvoermap zijn tijdelijk ingesteld.
De algemene browsertest gebruikt een tijdelijke runner om het geïnstalleerde
Chromium te kiezen; tools/browsertest.py is ongewijzigd.

Aanvankelijk mislukte de lokale browserstart door een server in een andere
netwerksandbox (ERR_CONNECTION_REFUSED). Server en browser daarna in dezelfde
uitvoeringsomgeving gestart; dit was geen applicatiefout. Die onbruikbare
poging telt niet als geslaagde regressie. De definitieve uitvoer is bewaard.

- Bouwcontrole: 34/34 runtimebestanden gelijk; geslaagd.
- Gewone Node-opdracht: 16/16 testbestanden; 0 mislukt, 0 skips.
- Aanvullend Node `--test-isolation=none`: 119/119 individuele resultaten;
  0 mislukt, 0 skips. Deze twee tellingen tellen dezelfde suite niet dubbel.
- Algemene repositorycontrole: 110 HTML-bestanden, 43 onderdelen, alles in orde.
- Bestaande Buffersbrowser: lokaal én live 25/25 groepen; alle drie formaten,
  Uitleg/Oefenen/Vrij proberen, acht bufferparen, concentraties/pH, zuur/base/
  verdunnen/reset/uitputting, grafieken, alle rekenvaardigheden, contexten,
  adaptieve hulp, opslag/herladen, toetsenbord en geen horizontale overloop.
- Nieuwe negatieve browsertest afzonderlijk uitgevoerd op lokaal én live:
  hoofdmodule blokkeren geeft de rode melding en geen succesmarkering.
  Deze test is tevens opgenomen in browser.py; de overige 25 groepen zijn
  vóór die laatste toevoeging als volledige suite uitgevoerd.
- Aanvullende examen-/websitekoppeling: lokaal én live 5/5 groepen.
- Bloedbuffer: lokaal én live 108/108 controles; per schermformaat 36/36.
- Geen onverwachte JS-/consolefouten, ontbrekende bestanden of externe
  runtimeverzoeken in de volledige Buffers-/bloedbufferregressies.
  De bewust geblokkeerde module in de negatieve test is hiervan uitgezonderd.
- Alle 62 relatieve module-importpaden in de scheikundebestanden bestaan.
- Live desktop- en mobiele screenshots van Vrij proberen visueel bekeken;
  geen rode melding, afgebroken interface, overlap of horizontale overloop.

Niet getest: de bestaande browsercache van de gebruiker, fysieke apparaten,
schermlezer, Firefox/WebKit of nieuwe chemische docent-/boekacceptatie.

De bestaande websiteworkflows zijn eveneens lokaal uitgevoerd:
`audit-controles.py`, `audit-browser.py`, `bediening-browser.py`,
`ruimte-browser.py` en `animatie-herstel-browser.py`: alle exitcode 0.
Ook de aanvullende live scan van 14 andere scheikundepagina's, inclusief 86
JavaScript-moduleresponses, geeft geen console-/JS-fout, mislukte aanvraag of
vertraagde rode startmelding. Aan deze labs is niets gewijzigd.

`tools/browsertest.py` is volledig voltooid met exitcode 0: **93 pagina's in
orde**, geen fouten. Alleen de twee in AGENTS.md bekende mobiele
Schakelingenlab-breedtewaarschuwingen (567/615 px). De Bufferspagina's geven
geen waarschuwing. De definitieve volledige diff is gecontroleerd.

### Aanvullende navigatie-/cachecontrole

De teruglink, browser-terug en herladen zijn aanvullend echt bediend op alle
drie lokale schermformaten; geslaagd. De eerste live desktopherhaling slaagt
ook. Twee aanvullende live navigatieruns lopen echter vast bij het ophalen
van het HTML-document (30 en 60 seconden), nog vóór enige modulecode.
Diagnostische Chromiumrun: URL blijft `about:blank`, alleen de documentaanvraag
staat open. Gelijktijdig geven curl-verzoeken voor HTML en app.js HTTP 200
in circa 0,3–1 seconde. Geen app-/hostingwijziging gedaan om deze test te omzeilen.
De eerder volledig geslaagde live suites blijven bewaard; deze latere
navigatieproblemen worden niet als geslaagde controles geteld.

Mergevoorwaarde: de extra live navigatieproblemen moeten verklaard of voldoende
uitgesloten zijn. Zolang die controle onzeker blijft, blijft de bugfix-PR concept
volgens AGENTS.md: “Een ontbrekende test, onduidelijke scope of onbekend risico
betekent: niet mergen, eerst melden.” De noodzakelijke codecorrectie, bestaande
regressies en het volledige eerdere live bewijs zijn wel gereed.


### Definitieve PR-status

Bugfix-PR: [#224](https://github.com/jtreinders/Oefenlab/pull/224), branch
`fix/buffers-startdiagnose-bron`. **Concept, niet gemerged, niets gepubliceerd.**
Er is daarom geen GitHub-CI als geslaagd geclaimd; concepten starten volgens
de bestaande repositoryafspraak geen controles.

Derde extra live navigatieronde met verse browser per formaat: desktop slaagt;
tablet laadt Buffers, maar de vervolgcontrole loopt bij `wait_for_url` naar de
startpagina vast op de load-status (DOMContentLoaded was al afgevuurd).
Mobiel wordt in die extra ronde niet meer bereikt. De eerder volledige
bestaande live suite heeft mobiel/tablet/desktop wel geheel getest en slaagt.
Telling van deze aanvullende pogingen: **3 mislukte navigatieruns**, naast
de eerder genoemde **2 mislukte lokale starts** door gescheiden serversandboxen.
Deze resultaten worden niet verborgen achter de groene modelsuite of de
succesvolle oorspronkelijke live regressies. De bronreparatie is reviewbaar;
volledige betrouwbare live navigatie is nog niet opnieuw vrijgegeven.

De diagnostische documentherhaling zonder applicatiewijziging slaagt weer
(`document-herhaling.json`); de mislukte run bleef op about:blank met alleen de
HTML-aanvraag open (`document-timeout.json`). Hiermee is geen resterende
JavaScript-bug of specifiek cachedefect vastgesteld. De precieze oorzaak van de
latere document-/load-time-outs blijft onbekend. Geen speculatieve hosting-,
cache-, workflow- of inhoudswijziging toegepast.

PR #218 was reeds gemerged en het bloedbufferpracticum is op alle drie
schermformaten lokaal en live technisch getest. Er is geen afzonderlijke
ontwikkelbranchfix of nieuwe merge van #218 nodig. De algemene live
verbindingsbeperking blijft wel van toepassing op verdere publicatievrijgave.

Laatste main-hercontrole vóór aanmaken van de PR: nog `c8b4c5c`.
De definitieve diff bevat uitsluitend de vijf beschreven Buffersbestanden en
het nieuwe controledossier. `git diff origin/main --check` is geslaagd.
