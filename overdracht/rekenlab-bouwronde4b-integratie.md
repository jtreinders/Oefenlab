# Rekenlab bouwronde 4B — integratie van twee vaardigheden

Basis: main `cdc1f4c35a7747be7821f52646ec9d4b734cedd3`, inclusief #187, #190 en Rekenhuis #181. Eigen branch `codex/rekenlab-bouwronde4b-integratie`. Geen handmatige publicatie en geen wijzigingen aan Rekenhuis, hosting of workflows.

## Gedrag en bestanden

Alle 40 bestaande vaardigheden blijven aanwezig. Alleen `rk.v.005` (evenredigheid) en `rk.v.007` (het geheel uit een breukdeel) worden toegevoegd: 42 actief. `rk.v.006` blijft documentair gekoppeld aan `b.quantity`; `rk.v.008` blijft uitsluitend onder bronnen, zonder runtimeimport of bewijscredit, in afwachting van didactische beoordeling.

`bronnen/rekenlab/bouwronde4b/runtime.mjs` past de twee zelfstandige makers aan de bestaande engine aan. De bestaande bronbouw kopieert uitsluitend deze makers en hun hulpfuncties naar `verhoudingen4b/`; de browserbouw maakt de overeenkomstige .js-modules. Geen tweede sessie-engine. Drie hints blijven intern totdat ze worden opgevraagd. Het geheel en de aanvulling krijgen afzonderlijk gelabelde invoervelden; de bestaande opslag-, toetsenbord- en herstelroute blijft in gebruik.

`skills.mjs` bewaart een gesloten 2.4.0-cohort van 40 doelen. `generators.mjs` en `session.mjs` gebruiken dat cohort bij historische vragen en sessies. Het resultaatcontract blijft 1.0. Nieuwe sessies gebruiken 2.5.0, pas gekozen nadat de compatibiliteitscontrole slaagde. De oude versies 1.0.0 t/m 2.4.0 blijven ondersteund.

G1: bestaande ondersteuning, concrete feedback, drie hints en verbeterpogingen. G2: zes vereiste structuren per nieuwe vaardigheid: beide handelingen maal drie relaties respectievelijk hoeveelheidsoorten. Minstens zes verschillende inhoudelijke opgaven; contextwisseling alleen levert geen structuur op. De planner spreidt ontbrekende structuren zonder bewijs te verzinnen. Op alle vijf tiers blijven alle zes bereikbaar; hoge tiers kunnen ook een discrete ankeropgave bevatten naast rationale geld-/maatopgaven. G3: zelfstandige herhaling en het eerste beheersingsfeit blijven ongewijzigd. Geen credit voor `b.quantity` of andere vaardigheden.

## Historische compatibiliteit

Vóór de implementatie is op ongewijzigde main de volledige 2.4.0-vraag geserialiseerd voor 247.500 parametercombinaties, alle 40 vaardigheden, vijf tiers en alle varianten. SHA-256: `4b6cbc9bba6852d15d77b841656de2807e7414d239cc31ace2317df368351eea`. Daarnaast zijn 40 actieve sessies met gebruikte hint vastgelegd. De compatibiliteitstest controleert alle bytes opnieuw, herstelt iedere sessie, rondt tien antwoorden af en valideert contract 1.0. Oudere fixtures worden niet vernieuwd. Het vastlegscript weigert een ander vaardigheidsaantal; nooit gebruiken om een regressie weg te schrijven.

## Samenloop met PR #191

Read-only geïnspecteerd op head `9760bbd2252859538d3cf75bab6da63d2d8a15b0`: concept-acceptatiepakket voor **40 vaardigheden / 2.4.0**. Deze integratie is er niet van afhankelijk en wijzigt of overschrijft de branch niet. Het pakket moet versiegebonden blijven; de aantallen en voorbeelden mogen niet stilzwijgend naar 42 worden omgeschreven. Voor een leerlingproef met 42 is een afzonderlijke acceptatie nodig. De open didactische punten D01–D07 blijven open.

Een read-only `git merge-tree --write-tree` op de lokale integratiecommit en bovenstaande head van #191 eindigt zonder tekstconflict. De huidige #191-acceptatiecode eist expliciet generator 2.4.0 en zal op een 2.5.0-engine terecht weigeren: dit is een semantische versiegrens, geen geslaagde 42-doelenacceptatie. Bij latere verwerking moet het 40-doelenpakket op zijn eigen versie kunnen blijven draaien of apart worden opgevolgd.

Er is gedeelde wijzigingsruimte in `bronnen/rekenlab/tests/browser-ratios.cjs`: #191 voegt XP-asserties toe, deze integratie werkt versie en modulekeuze bij. Behoud bij latere samenvoeging beide controles. De nieuwe 4B-browsermatrix heeft bovendien eigen XP-controles en wordt door de bestaande mobiele CI-ingang aangeroepen; er is geen workflow gewijzigd. Geen noodzaak om #191 eerst te mergen; vóór een eventuele merge opnieuw actuele main en samenloop controleren.

## Tests en advies

Zie [testverslag](rekenlab-bouwronde4b-integratie/testresultaten.txt) en de synthetische [beelden](rekenlab-bouwronde4b-integratie/beelden/). Onafhankelijke BigInt-orakels reconstrueren antwoorden uit zichtbare tekst en keuzelabels; geen import van maker, corrector of rationale kern in het 4B-orakel.

De lokale WebKit-download is beschikbaar, maar benodigde systeembibliotheken ontbreken. Automatische goedkeuringscontrole heeft installatie geweigerd omdat die brede, blijvende systeempakketwijzigingen veroorzaakt. Geen omweg gebruikt. Chromium wordt wel werkelijk uitgevoerd. Geen fysieke apparaten, schermlezer, formele normering of leerlingobservaties.

Het definitieve GO/NO-GO en de concrete testuitslagen worden na afronding hieronder vastgelegd. PR blijft zelfstandig en wordt niet automatisch gemergd vanuit deze opdracht.
