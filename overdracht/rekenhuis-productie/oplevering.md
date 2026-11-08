# Productieoplevering alle vastgestelde Rekenhuis-stijlen

Alle vijf daadwerkelijke stijlkandidaten hebben een eigen speelbare proef en een afzonderlijke PR. Er is niets gemergd of gepubliceerd. De gebruiker beoordeelt de kamers; technische tests zijn geen vervanging voor visuele goedkeuring.

| Onderdeel | PR | Branch | Proef na lokale start |
|---|---|---|---|
| Pipeline en volledige inventaris | [#408](https://github.com/jtreinders/Oefenlab/pull/408) | production/rekenhuis-pipeline-inventaris-20261108 | [Werkwijze](werkwijze.md) en [inventaris](inventaris.md) |
| Hardcore Gaming, twaalf artikelen | [#410](https://github.com/jtreinders/Oefenlab/pull/410) | production/rekenhuis-gaming-compleet-20261108 | `wiskunde/rekenhuis/gaming-atelier.html` |
| Cozy & Nature, tien artikelen | [#411](https://github.com/jtreinders/Oefenlab/pull/411) | production/rekenhuis-cozy-compleet-20261108 | `wiskunde/rekenhuis/cozy-room.html` |
| Urban & Street, negen artikelen | [#412](https://github.com/jtreinders/Oefenlab/pull/412) | production/rekenhuis-urban-compleet-20261108 | `wiskunde/rekenhuis/urban-room.html` |
| Tuin & buiten, zestien artikelen | [#413](https://github.com/jtreinders/Oefenlab/pull/413) | production/rekenhuis-tuin-compleet-20261108 | `wiskunde/rekenhuis/garden-room.html` |
| Retro Arcade, drie hergebruikte IDs | [#414](https://github.com/jtreinders/Oefenlab/pull/414) | production/rekenhuis-retro-kandidaat-20261108 | `wiskunde/rekenhuis/retro-room.html` |

Na checkout van de gewenste branch: `python3 -m http.server 8000 --directory site`, open de genoemde route onder `http://localhost:8000/`. Iedere stijl kan afzonderlijk worden getest; geen andere stijl-PR hoeft eerst gemergd te zijn. Elke PR bevat een volledig artikeloverzicht, voor/na op 390/768/1280, bewaarde bronbestanden, testresultaten en beperkingen in `overdracht/rekenhuis-<stijl>-productie/resultaat.md`.

## Productie en hergebruik

De actuele catalogus is volledig geïnventariseerd: 45 meubels en zes sportprojecten, plus twee al bestaande Gaming-proefartikelen uit #390. Vier actieve collecties (Cozy, Gaming, Urban en Tuin) zijn uitgewerkt. Retro gebruikt uitsluitend de drie bestaande IDs uit #407; geen arcadekast, nieuwe prijs of actieve nieuwe Retro-winkel verzonnen. Andere geregistreerde stijlnamen en historische collecties zonder vastgestelde artikelen blijven afzonderlijke voorstellen. Sport & Stadion is geen actieve stijlcollectie; de zes gewone bouwprojecten behouden hun bestaande fasen en beelden.

Gaming behoudt de hybride stoel en bank uit #390; het bed hergebruikt bestaande AI-beelden uit #394. Zeven Gaming-objecten gebruiken de generieke directe-pixelroute, waarvan zes nieuw gegenereerd. Cozy vervangt acht schematische meubelbeelden en behoudt goede rustige decoratie. Urban vervangt zes meubelbeelden en behoudt ronde-5-decoratie en architectuur. Tuin behoudt alle acht goede 4C/4D-artikelen en verbetert de andere acht. Retro behoudt alle zestien exports uit #407 bytegelijk. Nergens opnieuw een Blender-reconstructie gestart.

De generieke pipeline leest echte catalogus-ID’s, footprints, vloer-/wandlagen en rotaties; exporteert WebP, bronhashes, materiaalaanduiding en vloerankers. Alle nieuwe exports zijn bytegelijk herhaalbaar vanuit de bewaarde bronnen. De AI-generatie zelf is niet seed-reproduceerbaar. Geen nieuwe runtimeafhankelijkheid, externe afbeeldingsdienst of netwerkverzoek tijdens spelen.

Correctierondes: Gaming één (kadering), Cozy één (contactschaduwen), Urban één (echte alpha na afgewezen witte achtergrond), Tuin twee (kadering/contact en volledige mobiele moestuin), Retro nul nieuwe rondes op de behouden beelden. Functionele fouten zijn afzonderlijk hersteld, waaronder de wandrotatie in het bestaande Gaming-atelier en pointerselectie na een korte klik.

## Spelwerking en gegevens

De proefkamers gebruiken echte aankopen, rekenbeloningen, plaatsings-/botsingsregels, inventaris en export/importvalidatie. Iedere proef heeft een eigen sleutel, geblokkeerde/beschadigde opslag wordt niet overschreven, en gewone saves blijven bytegelijk. Gaming houdt monitoren en headset afzonderlijk bezit; het bestaande geïsoleerde drageromhulsel is apart technisch getest. Geen migratie van dragers naar gewone saves of versoepeling van savevalidatie.

De oorspronkelijke #407 blijft ongewijzigd bronbewijs. Voor deze productieronde is #414 de zelfstandige Retro-publicatiekandidaat; merge niet daarnaast dezelfde #407-integratie. #390/#391 blijven bron-/ontwerpreferenties; #410 neemt de benodigde bestanden mee, zonder voorwaardelijke merge van die PR’s.

## Samenloopcontrole

Startbasis `de62d956`. Tijdens productie veranderde main naar `21595e06` via #409, uitsluitend buiten Rekenhuis. Alle stijlkandidaten, de pipeline en deze nieuwe main zijn met tijdelijke Git-bomen gecombineerd zonder branchmerge of wijziging aan main. Geen conflicten. De gedeelde renderer is op Gaming/Cozy/Urban/Retro identiek gemaakt; gewone aanroepen behouden hun bestaande resolver. Alleen expliciete proeven kiezen andere beelden of architectuur. De tuin heeft een eigen optionele presentatie-uitbreiding in de buitenrenderer.

Gecombineerde modelcontrole: **116/116 geslaagd** (101 bestaande, zes Gaming, twee gedeelde kamerfixtures, twee tuinfixtures, vijf dragercontracten). Browserdistributie: **60 modules actueel**. Algemene sitecontrole: Alles in orde. Elke stijl is daarnaast afzonderlijk met zijn eigen model-/export-/bouw-/sitecontroles getest. Alle vijf proeven zijn op 390/768/1280 met echte Chromium-bediening getest, inclusief selectie, toegestane rotaties, opbergen, terugplaatsen en herladen; de gedeelde kamerproeven testen ook echte bestandsexport/import. De vijf definitieve browserresultaten staan per stijl bij de bronbestanden.

De aanvullende muisklikcontrole ontdekte dat pointercapture bij een korte klik de selectie kon wissen; dat is in alle proefpagina’s gecorrigeerd en aan de acceptatieroutes toegevoegd. De definitieve browserherhaling is geslaagd: muis-/aanraakselectie per artikel, naast toetsenbordselectie. Gaming heeft aanvullend alle twaalf artikelen met echte touchscreen-taps doorlopen; de tuin alle zestien. [Geconsolideerd machinebewijs](acceptatie.json) bevat exacte kandidaat-heads, alle browserresultaten en de conflictvrije tijdelijke boom. Geen nieuwe modelrun na uitsluitend deze DOM-bedieningscorrectie; de gerichte browseracceptatie dekt de wijziging.

## Grenzen en acceptatie

Kleine AI-/spiegelverschillen blijven in naden, geometrie, licht en textuur. Wanddecoratie houdt twee toegestane richtingen; overige meubels vier. Kamerschillen en contactschaduwen zijn spelpresentatie, geen fysiek lichtmodel. Geen fysieke telefoons, Safari of Firefox geclaimd voor deze productieronde; Chromium gebruikt touch-emulatie op 390 px. Gaming-dragers blijven binnen de geïsoleerde proef. Alle PR’s blijven concept voor visuele gebruikersbeoordeling; er is geen CI-vrijgave of hostingpublicatie geclaimd.

Er is geen vastgestelde stijl achtergelaten als los conceptbeeld of onderzoeksvoorstel. De niet-actieve stijlnamen hebben geen cataloguscontract; daarvoor zijn bewust geen artikelen, prijzen of collecties bedacht. Bij afwijzing van een kandidaat kan een volgende agent direct de bestaande branch, het resultaatdocument, spec, originele bronnen en acceptatierunner overnemen; er is geen nieuwe algemene onderzoeksronde nodig.
