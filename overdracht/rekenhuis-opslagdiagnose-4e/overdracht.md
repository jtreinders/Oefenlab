# Rekenhuis: opslagdiagnose en gerichte browsersynchronisatie

Onderzocht op main `c280fa2f911a851e1d9ecf6257afc8ade0d75ec0`.
Bijgewerkt naar main 8e16b86 (#282), een uitsluitend documentaire Weerlab-wijziging. De onderzochte productiebestanden zijn identiek.
Productiecode, opslag, economie en alle bestaande assertions blijven ongewijzigd.
Deze branch staat los van de 4E-generatoren en PR #277.

## Aantoonbare oorzaak en begrenzing

De oude wachtstap in browser-garden-quality.cjs gebruikt Playwrights
`waitForLoadState('networkidle')` als voorwaarde voor een bruikbare tuin.
Dat signaal blijkt onbetrouwbaar in deze browsercombinatie. De uitgebreide
diagnose reproduceert de timeout op de ongewijzigde applicatie met geblokkeerde
opslag op 768 px. Ook beschadigde opslag op 430 px geeft dezelfde afwijking.

`bewijs-geblokkeerd-768.json` legt op het timeoutmoment vast:

- Geen open Playwright-verzoeken en geen console-, pagina- of netwerkfouten.
- Eén afgewezen synchrone toegang tot localStorage; geen schrijftaak gestart.
- Chromium meldt zelf `networkIdle` ongeveer 1,864 seconden na `load`.
- Playwright geeft pas 30 seconden na `load` een timeout.
- Daarna slagen beelddecodering, echte exports, één aankoop voor 80 munten,
  juiste inventaris/saldo, en correct herstel zonder opslag.

Dit is een fout in de test-synchronisatie, geen aangetoonde applicatielus.
De precieze interne Playwright-/Chromium-protocolfout is hiermee niet verklaard.
Er wordt dus geen onderliggende browserfix geclaimd.

## Gerichte wijziging

Alleen de geblokkeerde-opslagstap wacht voortaan op de zichtbare tuinproef,
de juiste opslagmelding, een niet-bezige applicatie, acht SVG-beelden en
daadwerkelijk gedecodeerde beeldbestanden. Hiervoor dient
`bronnen/rekenhuis/tests/wait-garden-ready.cjs`.

Alle bestaande assertions en de echte download blijven staan. Geen vaste
wachttijd toegevoegd. Andere networkidle-wachtstappen zijn niet gewijzigd.
Geen productiebestand of browserdistributie hoeft opnieuw gebouwd te worden.

## Aanvullende diagnose

`diagnose-storage-idle.cjs` toetst dezelfde gereedheidsfunctie in Chromium en
WebKit op 375, 390, 430, 768 en 1280 px, met normale, geblokkeerde en beschadigde
opslag. Per geval: verzoeken, lifecycle, opslagtaken, beelden, aankoop, export,
behoud van beschadigde opslag en herladen. Het oude networkidle-signaal blijft
als diagnose zichtbaar; applicatiecorrectheid wordt apart beoordeeld.

Zonder opslag wordt de proef opnieuw gegenereerd met verse resultaat-UUID's.
De eerste eigen diagnose maakte ten onrechte een volledige bytevergelijking
tussen twee opnieuw gegenereerde proeven. Die poging is niet groen: logs en
de afbreekreden staan in `eerste-poging.tar.gz`. De herstelde vergelijking behoudt
alle spelvelden en onderlinge ID-relaties en normaliseert uitsluitend UUID's.
Gewone opgeslagen voortgang blijft volledig bytegelijk vergeleken.

## Werkelijke omgeving

Debian 13, Node 24.19.0, Python 3.12, Playwright 1.62.1,
systeem-Chromium 154.0.8037.57 (`/usr/bin/chromium`),
WebKit 26.5/v2336 onder `/workspace/.oefenlab-browsers`.
Ontbrekende Debian-bibliotheken zijn uitsluitend lokaal uitgepakt en in de
lokale browsercache opgenomen. De wrappers negeren LD_LIBRARY_PATH, vandaar
de lokale cacheplaatsing. Geen systeempakketten of workflows aangepast.
PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 slaat alleen de systeemindexcontrole
over; WebKit is werkelijk gestart en geen browserassertion is overgeslagen.

Een afzonderlijke vergelijking met Playwright 1.47.0 uit CI en dezelfde lokale
Chromium slaagt voor de drie opslagmodi op 390 px. Dat bewijst geen afwezigheid
van de intermitterende timingfout. Geen fysieke iPhone/Safari/schermlezer getest.

## Uitgevoerde controles en vrijgave

De ongewijzigde volledige Rekenhuis-ingang op main is eenmaal volledig groen
(`eerste-poging.tar.gz`, volledige-main.txt, exit 0). Drie exacte losse herhalingen van
de oude geblokkeerde stap slagen ook. De fout is dus intermitterend.
De latere uitgebreide diagnose bevat het hierboven beschreven concrete bewijs.
Repository- en browserbouwcontrole slagen. De 371 gezamenlijke Rekenlab-/Rekenhuis-
modeltests zijn op dezelfde ongewijzigde productiebestanden groen in de 4E-worktree.

De definitieve matrix met dezelfde gereedheidsfunctie slaagt werkelijk in
alle 30 cellen (definitieve-matrix.exit = 0); alle normale saves blijven
bytegelijk en geblokkeerde/beschadigde opslag blijft speelbaar en exporteerbaar.
Alle 90 Rekenhuis-modeltests slagen (resultaten/modellen.exit = 0). De 31
bestaande assertions en overige uitvoerbare code van de bestaande tuinproef
zijn geautomatiseerd bytegewijs gecontroleerd na uitsluitend vervanging van de
wachtstap (resultaten/assertiebehoud.txt).

De volledige bestaande ingang na herstel is daadwerkelijk exit 0:
fase 1–4D, oude saves, geblokkeerde opslag, koop-/plaatsroutes, camera,
export/import, meerdere tabs en alle bestaande assertions. Zie
resultaten/volledige-na-herstel.txt en de bijbehorende procesuitgang.

De tweede diagnose vóór de gedeelde gereedheidsfunctie reproduceert de
networkidle-afwijking met verder correcte applicatietoestand. Die onderzoeksmatrix
is als tweede-diagnose.tar.gz bewaard; zijn exit 1 is geen groene regressie.
De definitieve matrix gebruikt de echte gereedheidsfunctie en eindigt exit 0.

Lokaal technisch GO voor deze gerichte testwijziging. Merge pas na werkelijk
groene vereiste CI op de definitieve head, hercontrole van actuele main/diff en
open PR-afhankelijkheden. Geen skipped jobs als success tellen. Geen ontbrekende of overgeslagen CI als groen
tellen; merge uitsluitend volgens AGENTS.md. Geen handmatige publicatie.

Reproducer:

```sh
PYTHON=python3 REKENHUIS_BROWSER=/usr/bin/chromium \
PLAYWRIGHT_BROWSERS_PATH=/workspace/.oefenlab-browsers \
PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 \
node bronnen/rekenhuis/tests/diagnose-storage-idle.cjs
```
