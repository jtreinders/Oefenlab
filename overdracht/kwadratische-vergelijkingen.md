# Overdracht — Kwadratische vergelijkingenlab

Status: prototype uitgebreid met kwadraat afsplitsen en abc-formule; nog niet getest of vrijgegeven. Branch: `feat/kwadratische-vergelijkingen-fase1`.

## Doel en doelgroep
Zelfstandig oefenlab kwadratische vergelijkingen voor 3 vwo. Het lesboek is uitsluitend gebruikt als didactische achtergrond. **In de leerlinginterface nooit methodenamen, hoofdstuknummers, paragraafnummers of boekopgaven vermelden.**

## Fase 1
- `site/wiskunde/kwadratische-vergelijkingen/index.html`: zelfstandig HTML-prototype.
- Uitleg: nulproductregel met voorbeeld.
- Oefenen: drie onderwerpen (ontbinden in factoren, kwadraat afsplitsen, abc-formule), generatoren met twee verschillende gehele nulpunten, volgorde-onafhankelijke controle, drie hints en score voor zelfstandig goede antwoorden.
- Vrij proberen: instelbare a, b, c, grafiek, discriminant en nulpunten.
- Werkvormen: Uitleg → Oefenen → Vrij proberen.
- Geen wijzigingen aan bestaande apps, gedeelde componenten of catalogus.

## Bekende beperkingen en te controleren
- Geen automatische browser- of CI-test uitgevoerd in deze connectoromgeving.
- Score is alleen in de huidige sessie aanwezig en registreert per opgave de eerste controle; dit gedrag moet nog didactisch worden gevalideerd.
- De grafiek gebruikt een vast venster en SVG-clipping; visueel testen op mobiel, digibord en Safari.
- De nieuwe uitleg en oefengeneratoren voor kwadraat afsplitsen en abc-formule zijn nog niet met browsertests gevalideerd. Methodekeuze en toepassingsopgaven ontbreken nog.
- Catalogusregistratie en kaartafbeelding ontbreken bewust: pas toevoegen na beoordeling van het prototype.
- Wiskundige validatie en toegankelijkheidstest zijn vereist vóór release.

## Vervolg na akkoord
1. Wiskundige tests voor generator, oplossingen en discriminant.
2. Uitbreiding met kwadraat afsplitsen en abc-formule: eerste versie geïmplementeerd, controle vereist.
3. Adaptieve oefenreeksen met onderscheid zelfstandig/met hulp.
4. Methodekeuze en toepassingen.
5. Catalogusregistratie en publicatie na afzonderlijk release-akkoord.

## Ontwerpafspraken
Volg `AGENTS.md`, `overdracht/ONTWERPSTANDAARD.md` en `overdracht/ONTWIKKELAFSPRAKEN.md`. Geen merge zonder expliciete goedkeuring.
