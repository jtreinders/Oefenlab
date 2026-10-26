# Elektrochemielab – kwaliteitscontrole fase 3/4 (25 oktober 2026)

## Uitgevoerd
- Actuele `redoxkern.mjs` en `daniellcel-prototype.html` uit de fase-4-branch opnieuw opgehaald.
- Redoxkern in een geïsoleerde JavaScript-uitvoering doorgerekend: **10 controles geslaagd**: celpolen, E°cel, totaalreactie, alle vier halfreacties, gesloten/open stroomkring.
- Inline JavaScript uit het HTML-prototype op **syntaxis** gecontroleerd: geen syntaxisfout nadat de ESM-import voor de syntaxiscontrole werd weggenomen.
- **Gecorrigeerd:** de elektronenanimatie gebruikte voorheen een horizontale positie en verliet het getekende draadtraject. Nu worden posities bepaald met `SVGPathElement.getPointAtLength` langs een vast elektronentraject vanaf Zn omhoog, via de uitwendige draad, naar Cu omlaag.
- **Gecorrigeerd:** reduced-motion schakelt de afspeelknop ook na het openen/sluiten van de cel niet opnieuw in.
- Animatiesnelheid nu afhankelijk van tijdverschil tussen frames, niet van framesnelheid.

## Wat uitdrukkelijk niet is getest
- De officiële `node --test bronnen/elektrochemielab/redoxkern.test.mjs` is **niet** uitgevoerd.
- Er is **geen echte browser-/Safari-test, schermopname of toegankelijkheidstest** uitgevoerd.
- De elektrische aansluiting bij de voltmeter en het fysisch correcte elektronenpad moeten nog visueel gecontroleerd worden; de route is een schematische weergave.
- Het prototype is nog niet op de gedeelde stylesheets aangesloten.
- De meerkeuzevragen zijn nog niet op examen-/vwo6-diepte; met name het zelf formuleren en balanceren van halfreacties ontbreekt.
- De beginsituatie zonder zoutbrug is in werkelijkheid niet exact ‘geen elektronenoverdracht ooit’, maar de stroom valt zeer snel weg door ladingsscheiding; de schematische simulatie toont daarom geen **doorgaande** stroom.

## Mergebeleid
PR #195 blijft concept en is afhankelijk van #194 (kern) en #193 (ontwerp). **Geen merge en geen publicatie.**

## Volgende technische en didactische acceptatie
1. Draai alle Node-tests en `tools/controleer.py` in een werkende checkout.
2. Visueel testen in Chromium, Firefox en iOS Safari; controleer alle SVG-posities op klein scherm.
3. Leerling laat zelf reactievergelijkingen en E°-tussenstappen invullen, met antwoordcontrole vanuit de redoxkern.
4. Pas na geslaagde controles integreren in `site/` met de centrale CSS en site-onderdelenregistratie.
