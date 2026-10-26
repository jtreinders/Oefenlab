# Rekenlab bouwronde 4B — integratie van twee vaardigheden

Basis: main `cdc1f4c35a7747be7821f52646ec9d4b734cedd3`, inclusief #187, #190 en Rekenhuis #181. Eigen branch `codex/rekenlab-bouwronde4b-integratie`, zelfstandige [PR #216](https://github.com/jtreinders/Oefenlab/pull/216). Geen handmatige publicatie en geen wijzigingen aan Rekenhuis-productcode, hosting of workflows.

## Gedrag en bestanden

Alle 40 bestaande vaardigheden blijven aanwezig. Alleen `rk.v.005` (evenredigheid) en `rk.v.007` (het geheel uit een breukdeel) worden toegevoegd: 42 actief. `rk.v.006` blijft documentair gekoppeld aan `b.quantity`; `rk.v.008` blijft uitsluitend onder bronnen, zonder runtimeimport of bewijscredit, in afwachting van didactische beoordeling.

`bronnen/rekenlab/bouwronde4b/runtime.mjs` past de twee zelfstandige makers aan de bestaande engine aan. De bestaande bronbouw kopieert uitsluitend deze makers en hun hulpfuncties naar `verhoudingen4b/`; de browserbouw maakt de overeenkomstige .js-modules. Geen tweede sessie-engine. Drie hints blijven intern totdat ze worden opgevraagd. Het geheel en de aanvulling krijgen afzonderlijk gelabelde invoervelden; de bestaande opslag-, toetsenbord- en herstelroute blijft in gebruik.

`skills.mjs` bewaart een gesloten 2.4.0-cohort van 40 doelen. `generators.mjs` en `session.mjs` gebruiken dat cohort bij historische vragen en sessies. Het resultaatcontract blijft 1.0. Nieuwe sessies gebruiken 2.5.0, pas gekozen nadat de compatibiliteitscontrole slaagde. De oude versies 1.0.0 t/m 2.4.0 blijven ondersteund.

G1: bestaande ondersteuning, concrete feedback, drie hints en verbeterpogingen. G2: voor evenredigheid zijn beide handelingen maal drie relaties vereist, dus zes structuren. Voor het geheel uit een breukdeel tellen uitsluitend de twee handelingen `geheel` en `aanvullen`; aantallen, geld en maten zijn contexten en leveren geen extra structuurcredit. Beide doelen vragen minstens zes verschillende inhoudelijke opgaven. De planner spreidt ontbrekende relaties bij evenredigheid zonder bewijs te verzinnen. Op alle vijf tiers zijn de vereiste structuren bereikbaar; hoge tiers kunnen ook een discrete ankeropgave bevatten naast rationale geld-/maatopgaven. G3: zelfstandige herhaling en het eerste beheersingsfeit blijven ongewijzigd. Geen credit voor `b.quantity` of andere vaardigheden.

## Historische compatibiliteit

Vóór de implementatie is op ongewijzigde main de volledige 2.4.0-vraag geserialiseerd voor 247.500 parametercombinaties, alle 40 vaardigheden, vijf tiers en alle varianten. SHA-256: `4b6cbc9bba6852d15d77b841656de2807e7414d239cc31ace2317df368351eea`. Daarnaast zijn 40 actieve sessies met gebruikte hint vastgelegd. De compatibiliteitstest controleert alle bytes opnieuw, herstelt iedere sessie, rondt tien antwoorden af en valideert contract 1.0. Oudere fixtures worden niet vernieuwd. Het vastlegscript weigert een ander vaardigheidsaantal; nooit gebruiken om een regressie weg te schrijven.

## Samenloop met PR #191

Read-only geïnspecteerd op head `9760bbd2252859538d3cf75bab6da63d2d8a15b0`: concept-acceptatiepakket voor **40 vaardigheden / 2.4.0**. Deze integratie is er niet van afhankelijk en wijzigt of overschrijft de branch niet. Het pakket moet versiegebonden blijven; de aantallen en voorbeelden mogen niet stilzwijgend naar 42 worden omgeschreven. Voor een leerlingproef met 42 is een afzonderlijke acceptatie nodig. De open didactische punten D01–D07 blijven open.

Een read-only `git merge-tree --write-tree` op de lokale integratiecommit en bovenstaande head van #191 eindigt zonder tekstconflict. De huidige #191-acceptatiecode eist expliciet generator 2.4.0 en zal op een 2.5.0-engine terecht weigeren: dit is een semantische versiegrens, geen geslaagde 42-doelenacceptatie. Bij latere verwerking moet het 40-doelenpakket op zijn eigen versie kunnen blijven draaien of apart worden opgevolgd.

Er is gedeelde wijzigingsruimte in `bronnen/rekenlab/tests/browser-ratios.cjs`: #191 voegt XP-asserties toe, deze integratie werkt versie en modulekeuze bij. Behoud bij latere samenvoeging beide controles. De nieuwe 4B-browsermatrix heeft bovendien eigen XP-controles en wordt door de bestaande mobiele CI-ingang aangeroepen; er is geen workflow gewijzigd. Geen noodzaak om #191 eerst te mergen; vóór een eventuele merge opnieuw actuele main en samenloop controleren.

## Tests en advies

Zie [testverslag](rekenlab-bouwronde4b-integratie/testresultaten.txt) en de synthetische [beelden](rekenlab-bouwronde4b-integratie/beelden/). Onafhankelijke BigInt-orakels reconstrueren antwoorden uit zichtbare tekst en keuzelabels; geen import van maker, corrector of rationale kern in het 4B-orakel.

De lokale WebKit-download is beschikbaar, maar benodigde systeembibliotheken ontbreken. Automatische goedkeuringscontrole heeft installatie geweigerd omdat die brede, blijvende systeempakketwijzigingen veroorzaakt. Geen omweg gebruikt. Chromium wordt wel werkelijk uitgevoerd. Geen fysieke apparaten, schermlezer, formele normering of leerlingobservaties.

Lokale eindcontrole: **255/255 Rekenlab-runtime-/historietests, 105/105 zelfstandige ontwerptests (200.000 opgaven), 92/92 Rekenhuis-tests**. De nieuwe runtime is onafhankelijk over 40.000 vragen gecontroleerd; 247.500 volledige historische 2.4.0-vragen en 40 saves zijn behouden. De eerdere fixtures blijven exact gelijk. Bronbouw 32/32, browserbouw 50/50 en lichte controle van 109 HTML-bestanden slagen.

Chromium: mobiele basisroutes op 375/390/430/1280; 4B 80 UI-gevallen en acht reeksen, daarna definitieve hertest op 390/1280 (40 gevallen, vier reeksen) na afbakening van context en structuur. Brede regressies 407 + 60 gevallen; 4A 160 gevallen en acht reeksen; decimalen 352 gevallen en acht reeksen. Geen consolefouten, 404 of externe verzoeken. Rekenhuis controleert saves 1–5, permanente bonus, import/export, tabs, quota en tabsluiting vóór/na JSON-write. Algemene browsertest: 92 pagina's in orde, alleen de twee bekende Schakelingenlab-scrollwaarschuwingen. De [dekkingsmatrix](rekenlab-bouwronde4b-integratie/dekking.md) en [visuele controle](rekenlab-bouwronde4b-integratie/visuele-controle.md) maken de grenzen inzichtelijk.

**Advies: GO voor technische integratie van uitsluitend .005/.007 zodra de GitHub-controles op deze PR groen zijn, inclusief de bestaande mobiele ingang met Chromium en WebKit. NO-GO voor merge zolang een van die controles ontbreekt of faalt. NO-GO voor activering van .008.** Het 40-doelenpakket uit #191 is geen 42-doelenacceptatie; een brede leerlingproef met 42 vereist passende afzonderlijke didactische acceptatie. De lokale testuitslagen zijn geen bewijs van onderwijseffect of formele niveaunormering.

Deze opdracht levert de PR ter beoordeling op; geen automatische merge of handmatige publicatie.

## Hercontrole op actuele main, 26 oktober 2026

De bestaande zelfstandige PR #216 is voortgezet om een dubbele integratie-PR te voorkomen. Main `6ce7399` is zonder conflicten in de eigen integratiebranch opgenomen. Sinds de vorige basis `cdc1f4c` is alleen Buffers (#218) veranderd. Rekenlab- en Rekenhuis-productcode, bronnen en tests zijn bytegelijk aan de eerder groen gecontroleerde integratiecommit `9df3102`. De zelfstandige makers .005/.007 zijn eveneens ongewijzigd ten opzichte van main.

De voorgangers #187 en #190 zijn opnieuw als gemergd bevestigd. PR #191 staat nog op `9760bbd2252859538d3cf75bab6da63d2d8a15b0`; een nieuwe read-only samenvoegsimulatie met de bijgewerkte integratiebranch slaagt zonder tekstconflict. De branch van #191 is niet gewijzigd. De hierboven beschreven versiegrens en open didactische punten blijven gelden.

De herhaalde lokale controle slaagt: 255/255 Rekenlab-modeltests (inclusief de historische vergelijking en 40 hervatte saves), 105/105 makersuite en 82/82 Rekenhuis-modeltests. Dit zijn de daadwerkelijk gerapporteerde aantallen van deze hercontrole; voor Rekenhuis vervangt 82 het eerder handmatig vermelde aantal 92. Chromium slaagt voor 80 gevallen op 375/390/430/1280 px en acht volledige reeksen, zonder console-/netwerkfouten. Bronbouw 32/32, browserbouw 50/50, algemene controle van 110 HTML-bestanden en git diff --check slagen. Zie [hercontrolelog](rekenlab-bouwronde4b-integratie/hercontrole-actuele-main.txt). De eerdere brede browserregressies en WebKit-CI blijven als afzonderlijk bewijs op commit 9df3102 behouden; de verplichte PR-checks worden na deze update opnieuw uitgevoerd. Tot die checks groen zijn, blijft het mergeadvies NO-GO. Er is geen nieuwe generatorversie gekozen, geen merge naar main uitgevoerd en niet handmatig gepubliceerd.

## Correctie van een bestaande Rekenhuis-browsertest

De eerste GitHub-Rekenhuis-run op `5fb8dad` faalde bij de 4D-tuinproef op 768 px: de normale save werd als `null` vastgelegd terwijl het muntentekstje al zichtbaar was. De asynchrone eerste opslag was toen nog niet klaar. Het oorspronkelijke testbestand was bytegelijk aan main (blob `fc8b46df993b8c51f4f0a02e038357e430838155`); geen Rekenhuis-productcode of tuinproef was door deze integratie veranderd. Zie [eerste run](https://github.com/jtreinders/Oefenlab/actions/runs/40275313605).

`bronnen/rekenhuis/tests/browser-garden-quality.cjs` wacht nu op de melding dat opslag wordt bewaard, die pas na de eerste opslagtransactie verschijnt. Een extra assertie eist een niet-lege uitgangssave. De bestaande exacte vergelijking na spelen/import/terugkeer blijft staan. Geen ruimere tolerantie of verwijderde controle. De race is lokaal expliciet opgewekt met een eerste lock die 1000 ms wacht: het muntentekstje verschijnt vóór de save, de opslagmelding erna. Daarna slagen de volledige 4D-proeven op 390/768/1280 en de geblokkeerde opslagroute. Deze uitsluitend testmatige correctie ondersteunt de gevraagde regressiecontrole van de Rekenhuis-koppeling.
