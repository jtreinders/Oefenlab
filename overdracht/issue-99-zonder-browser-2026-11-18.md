# Issue #99 — controle zonder browsersteekproef (18 november 2026)

## Uitgevoerd in deze wijziging

- Privacytekst benoemt aantoonbaar gebruikte browseropslag: localStorage, sessionStorage en IndexedDB.
- Niet langer suggereren dat alle opslag tijdelijk is: localStorage en IndexedDB kunnen browserherstarts overleven.
- Beperkingen van de audit expliciet: **geen browsersteekproef**, geen conclusies over feitelijk cookie- of netwerkgedrag.
- Disclaimerfooter in lijn met homepage: Over Oefenlab, Voor docenten, Disclaimer & privacy, Contact.
- Statische regressietest voor deze links en privacytekst toegevoegd aan de privacy-workflow.

## Vastgestelde versieblokkade

De actuele publicatiescriptcode `.github/scripts/sftp_publiceer_site.py` maakt na upload een `versie.json` met de velden `commit` en `sha256`. De homepage leest daarentegen `siteversie` uit `versie.json`. De huidige combinatie kan daarom **geen** zichtbare `v0.xxx` tonen. Het manifest wordt pas na de upload geschreven; dat is een bruikbaar startpunt voor correct versiebeheer, maar het hoogste werkelijk gemergede PR-nummer bij de gepubliceerde commit is nog niet in de publicatieketen bepaald. Geen versienummer verzonnen en geen deploy gestart. Zie ook issue #100.

## Openstaande verificaties (niet vervangen door aannames)

- Hostingbeheerder: welke access-/errorlogs, bewaartermijnen, verwerkers, analytics of cookies op serverniveau bestaan.
- Live publicatie: bevestig manifest, werkelijke deploycommit en publicatiestatus via hosting en Actions.
- Footer: visuele mobiele/desktopweergave en schermvullende labs zijn **niet** gecontroleerd; geen sitebrede footer ingevoegd die simulaties kan verstoren.
- Straling: huidige toegang is client-side; serverzijdige afscherming is niet bewezen. Toegangscode en werking niet gewijzigd.
- Browsergedrag: op expliciet verzoek niet getest; claim dus geen cookievrijheid of volledig geverifieerde gegevensstromen.

## Afsluitadvies

Sluit #99 niet als 'volledig technisch geverifieerd'. Zodra codechecks groen zijn, zijn de zonder browser uitvoerbare inhoudelijke verbeteringen in deze PR klaar. De hosting- en publicatiefeiten blijven als expliciete externe verificaties staan.
