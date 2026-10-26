# Grafiekenmodule — kwadratische vergelijkingen (3 vwo)

Afzonderlijke bronmodule, nog niet aangesloten op de leerlinginterface.

## Functies
- `analyze(a,b,c,level)`: top, symmetrieas, richting, discriminant van `f(x)=level`, 0/1/2 snijpunten en coördinaten.
- `plot(a,b,c,level)`: SVG-grafiek met assen, parabool, horizontale lijn, top en snijpunten; geen externe bibliotheken.
- `generate(rng)`: opgaven met 0, 1 of 2 snijpunten, met injecteerbare toevalsbron. De categorieën zijn gecontroleerd voor zowel omhoog als omlaag gerichte parabolen.
- `bounds`: automatisch assenbereik.

## Didactische vervolgopdrachten
1. Laat leerlingen voorspellen hoeveel snijpunten de lijn `y=k` heeft voordat ze de grafiek zien.
2. Toon het verband tussen `f(x)=k`, de horizontale lijn en de discriminant.
3. Laat de hoogte van de lijn en de parameters `a,b,c` interactief veranderen.
4. Voeg controle van ingevoerde snijpuntcoördinaten toe, met exacte en afgeronde antwoorden via de afzonderlijke exacte antwoordmodule.
5. Maak gerichte feedback bij verwarring tussen nulpunten (`k=0`) en snijpunten met `y=k`.

## Grenzen
- Geen bediening of interactief scherm in deze PR.
- SVG is voorbereid voor gebruik, maar nog niet visueel op mobiel getest.
- Nog geen integratie met PR #144 of PR #145.
- Test met `node bronnen/kwadratische-grafieken/grafieken.test.js`.
- Geen studentgerichte verwijzingen naar lesmethodes of uitgevers.

**Niet mergen of publiceren vóór integratie en testgoedkeuring.**

## Controlepunt voor integratie
Bij een opgave moet de leerling eerst een voorspelling kunnen invoeren voordat de snijpunten zichtbaar worden. De huidige `plot` tekent die snijpunten standaard; verberg de markeringen dus in de leerlinginterface totdat op Controleer is gedrukt. De berekening van het juiste antwoord gebeurt onafhankelijk van de SVG.
