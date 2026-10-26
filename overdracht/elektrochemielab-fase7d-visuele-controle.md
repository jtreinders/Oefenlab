# Daniellcel — controle en correcties na fase 7c

## Geconstateerd en opgelost
- De SVG-draad werd altijd volledig getekend, ook wanneer de bedieningsknop aangaf dat de draad los was. De lijn wordt nu afgezwakt zolang de draad niet is aangesloten; bij aansluiten is de lijn volledig zichtbaar. Dit is een schematische weergave en nog geen letterlijk loshangende stekker.
- De playknop kon na herstel/pauze bij `prefers-reduced-motion` een misleidend standaardlabel krijgen. Het label blijft nu 'Animatie uitgeschakeld'.
- Een zelfstandige `daniellcel-ui.test.mjs` controleert statische integratiecontracten: selectoren, animatiepaden, vrijgavevoorwaarde, draadweergave en reset.

## Wel en niet getest
- Na aanpassing is het inline JavaScript syntactisch gecontroleerd zonder ESM-importregels.
- De broncode van het Oefenlab-animatiehulpmiddel is geraadpleegd; de huidige Daniellcel blijft afhankelijkheidsvrij.
- **Niet uitgevoerd**: daadwerkelijke browsertest van deze GitHub-branch (Chromium/Safari); geen screenshot van de nieuw bewegende deeltjes of touchtest. De Node-tests zijn toegevoegd maar niet door Node op deze branch uitgevoerd. De bovenstaande statische tests zijn daarom nog geen groene CI.

## Kwaliteitsgebreken die daarna aandacht vragen
1. Elektronen volgen een schematisch pad door het midden van de voltmeter en moeten visueel correct via een instrumenttraject worden geleid.
2. De twee soorten ionen hebben eigen paden en kleuren, maar er moet getest worden dat ze niet als abrupte 'sprong' op de volgende iteratie overkomen.
3. De ionenanimatie toont geen werkelijke concentratieveranderingen en moet als schema herkenbaar blijven.
4. Op een smalle telefoon kunnen SVG-labels en de reactiekeuzelijsten nog onvoldoende leesbaar zijn.
5. Foutgekozen halfreacties worden nu terecht tegengehouden, maar bij examenopgaven moet de feedback gevarieerder worden.
6. Toegankelijkheid toetsenbord, screenreader en reduced-motion in echte browsers zijn openstaande acceptatiecriteria.

Er is niets in `site/` veranderd; PR #201 blijft concept.
