# Elektrochemielab – fase 5b interactief prototype (25 oktober 2026)

## Toegevoegd
`bronnen/elektrochemielab/energiebronnen-prototype.html` is een zelfstandige browserpagina in `bronnen/` (nog niet in `site/`). De pagina importeert rechtstreeks `energiebronnen.mjs` uit dezelfde map.

### Inhoud
- Werkvormen **Uitleg**, **Oefenen**, **Vrij proberen**.
- Zeven stappen van soorten elektrochemische bronnen tot PEM-halfreacties en totaalreactie.
- Vijf diagnostische begripstoetsvragen met hints.
- Schets van oxidatie aan de anode en reductie aan de kathode.
- Vergelijking van **stroom leveren** en **opladen**: bij een accu veranderen de pooltekens terwijl anode=oxidatie en kathode=reductie blijven.
- PEM-model: H₂ aan de anode, O₂ aan de kathode, protonen via membraan, elektronen via buitenkring.

### Uitgevoerde controle
- Script uit het HTML-bestand syntactisch geparseerd als JavaScript (zonder zijn ESM-importregel).
- Verwijzing naar het modelbestand geverifieerd.
- Kerncontrole op polariteit bij opladen en classificatie van brandstofcel geslaagd.

### Beperkingen voor leerlingen
- Het is nog een **prototype zonder publicatie**, niet geïntegreerd met de gedeelde websitevormgeving.
- De schema-illustratie is geen nauwkeurige simulatie van deeltjesstromen, celspanning of een volledige elektrolytische laadreactie.
- De toetsvragen zijn diagnostische meerkeuzevragen. Leerlingen schrijven nog geen halfreacties of argumentatie zelfstandig uit.
- Volledige browser-, mobiele toegankelijkheids- en Node-testcontroles ontbreken.
- De brandstofcel is uitdrukkelijk een **PEM-model**; halfreacties gelden niet één-op-één voor alkaline systemen.
- Opladen is in deze interface uitsluitend beschikbaar bij het algemene accumodel, niet voor de primaire cel of de PEM-brandstofcel.

## Acceptatievolgorde
1. Node-tests voor `energiebronnen.test.mjs` en relevante sitecontroles draaien.
2. Vakinhoudelijke review van alle zeven uitlegstappen en de reactievergelijkingen.
3. Visuele test op desktop en mobiel, inclusief toetsenbordnavigatie.
4. Oefenen uitbreiden met open reactievergelijkingen en stapvoorstap-feedback op vwo 6-niveau.
5. Pas daarna bepalen of deze pagina naar `site/scheikunde/` gaat.

PR #197 blijft in concept. PR #195 is een onafhankelijk Daniellcelprototype en blijft eveneens in concept tot kwaliteitscontrole.
