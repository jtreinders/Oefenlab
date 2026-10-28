# Hercontrole 28 oktober 2026

Actuele main: e4c6416, PR #248 gemergd als zelfstandige 4D-bronnen, zonder
productieactivering. Productie op main: 42 actieve doelen, generator 2.5.0.
De open concept-PR #246 stelt 47 doelen/2.6.0 voor; .008 blijft inactief.

Main is op de bestaande 4C-branch samengevoegd met een normale mergecommit,
geen force-push. Eén tekstconflict in browser-mobile.cjs: beide zijden zijn
behouden. De gedeelde Reken & Bouw-navigatie én de 4B/4C-matrices draaien via
dezelfde ingang. Geen oude browserregressie verwijderd. Geen workflowwijziging.

PR #261 krijgt afzonderlijk antwoordtoestandtests; de succesvolle integratie
daarvan wordt vóór vrijgave van deze PR nogmaals meegenomen. #276 blijft een
zelfstandige bronronde; #277 is een Rekenhuis-boomkandidaat. De andere open
PR's (#278/#274/#275/#273 scheikunde, #262 Weerlab, #272 publicatievoorstel)
zijn geen rekeninhoudelijke voorgangers en worden hier niet aangepast.

De historische melding over Actions-betalingen is geen bewijs voor de actuele
status. De huidige head van #246 had uitsluitend skipped-runs omdat zij
concept is. De nieuwe #261-head start daadwerkelijk CI. Geen billing-/limit-/
workflowaanpassing, geforceerde groene status of omzeiling uitgevoerd.
Alle werkelijk vereiste checks op de definitieve #246-head moeten slagen.

Oude fixtures zijn niet vernieuwd. Het herkomstscript heeft onafhankelijk
257.500 volledige 2.5.0-vraagmodellen en 42 saves opnieuw uit baseline b13870e
opgebouwd en exact gelijk bevonden (zie baseline.txt). De eerste lokale poging
kreeg spawnSync git EPERM in de beperkte processandbox; met de normale
netwerktoestemming slaagde dezelfde read-only controle. Geen assertion gewijzigd.

AGENTS.md en de actuele publicatieworkflow laten de nachtpublicatie nog actief.
PR #272 om die uit te zetten is niet gemergd. Liveversie is apart read-only
gelezen als 2.5.0. Geen handmatige publicatie of hostingwijziging.
