# A4e — acceptatiepoorten

Vastgelegd vóór model-/interfacewijzigingen, 6 november 2026. Startcommit
`7554cfc750b6012c180f74caa01724ca1ca87ec7` (A4d en latere Rekenhuis-PR's).
Geen hostingwijziging of publicatie. Open #308–#310 betreffen beeldwerk;
#348–#350 Rekenlab. Geen noodzakelijke voorgangers; opnieuw controleren vóór merges.

| Poort | Voorwaarde voor reguliere ingebruikname |
| --- | --- |
| Wetenschap | Per regio bronvergelijking voor P/T/seizoenen en verantwoording ET, vegetatie, bodem, afvoer en sneeuw; geen ongefundeerde kalibratie. Afwijkingen met didactische gevolgen opgelost of expliciet begrensd. |
| Model | Alle bestaande suites en onafhankelijke jaar-/maand-/dageigenschappen groen; massa binnen 1e-8 mm, aanbodbegrensde ET, geen negatieve voorraden, determinisme. |
| Browser | Bestaande Chromium-routes groen; Firefox/WebKit daadwerkelijk geprobeerd; blokkerende fouten hersteld. UI-getallen gelijk aan kern binnen zichtbare afronding. |
| Gebruik | 390/768/1280, toetsenbord, labels, focus, contrast, reduced motion, opslagfouten en touch-emulatie gecontroleerd; beperkingen expliciet. |
| Didactiek | Alle 27 definities/45 regionale plaatsingen beoordeeld; verklaren onderscheiden van aflezen; zelfstandige instructie en modelgrenzen zichtbaar. |
| Integratie | Voorstel met URL-/opslagcompatibiliteit; gewone atlas en vijf regio's blijven; Vrij proberen standaard, hervatten gaat vóór; geen voortgangverlies. |
| Prestaties | Vergelijking met A4d in dezelfde omgeving: geen reproduceerbare toename >20% én >200 ms eerste landschap, >16 ms invoer/beeldframe, of onbegrensde groei bij herhalen. Bij overschrijding onderzoeken, geen kleine meetruis als regressie presenteren. |
| Praktijk | Leerlingmateriaal gereed; praktijkvalidatie blijft open tot echte uitvoering. Geen gefingeerde gebruiksresultaten. |

Promotie naar gewone route uitsluitend wanneer alle toepasselijke poorten slagen.
Bij onvoldoende wetenschappelijke of technische onderbouwing blijft de proefroute;
een volledig integratievoorstel is dan de oplevering van fase F.
