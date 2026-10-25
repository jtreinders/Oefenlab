# Elektrochemielab – fase 4b: vwo 6-oefeningen (25 oktober 2026)

## Nieuwe modules
- `bronnen/elektrochemielab/oefenkern.mjs`: vijf toetsbare tussenstappen voor standaardbronspanning, twee structuurgecontroleerde halfreactieopgaven, labels anode/kathode en getalparser met decimale komma.
- `bronnen/elektrochemielab/oefenkern.test.mjs`: Node-testgevallen voor juiste en onjuiste reactiestappen, verkeerde voortekens en invoercontrole.

## Didactiek
Oefenreeks 1: stel de oxidatiehalfreactie van Zn en reductiehalfreactie van Cu samen; controleer elektronen- en ladingsbalans afzonderlijk. Oefenreeks 2: herken oxidator/reductor, noteer E° van beide *reductie*koppels (ook het negatieve teken), bereken vervolgens E°cel = E°oxidator − E°reductor. Gekoppeld aan §18.1 van het leerboek (Daniellcel). Feedback per stap voorkomt dat de leerling alleen het eindantwoord van 1,10 V kan raden.

## Werkstatus / beperking
De oefenkern is nog **niet** aangesloten op de HTML-oefenpagina. Die bevat voorlopig zeven meerkeuzevragen. Eerst wordt de structuurgecontroleerde antwoordinteractie ontworpen. De testmodules moeten nog met Node en browsers worden uitgevoerd; een beperkte directe JavaScript-controle (6 assertions op kernfunctionaliteit) is wel geslaagd. De functies geven voorbeeldoplossingen terug, maar de uiteindelijke UI mag deze pas na de ingestelde hulpstappen tonen. De formuleparser accepteert bij getallen de decimale komma.

## Pull requests en mergebesluit
- #193 ontwerp: uit draft gehaald en CI gestart. Niet mergen zolang CI niet groen is.
- #194 redoxkern: draft, volledige Node/CI-tests nog niet uitgevoerd.
- #195 Daniellcel: draft, afhankelijk van #194; animatie-/browser-/regressietests en UI-koppeling nog open.
- Geen productiecode of gedeelde siteonderdelen veranderd.
