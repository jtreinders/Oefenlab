# Outlabrun

Verborgen racespel in de Speelhal (`site/speelhal/outlabrun/`). Het is een eigen spel in de stijl van de arcaderacers uit de jaren 80. Naam, auto (merk Fermi), tekeningen, etappes, eindes en muziek zijn zelf gemaakt. Er is niets overgenomen uit bestaande spellen.

## Bestanden

- `site/speelhal/outlabrun/index.html`: de pagina met het menu, de radio, de pauze, de herkansing en het eindscherm.
- `site/speelhal/outlabrun/data.js`: de 15 etappes (kleuren, decor, verkeer, bochten, heuvels), de 5 doelen en de radiozenders.
- `site/speelhal/outlabrun/spel.js`: de spelmotor (pseudo-3D-weg), de zelfgetekende sprites, de muziek (Web Audio) en de bediening.
- `site/speelhal/outlabrun/vragen.js`: wordt gemaakt met het script hieronder. Pas dit bestand niet met de hand aan.

## Vragen opnieuw maken

```
node bronnen/outlabrun/vragen-maken.js site/toetslab/banken site/speelhal/outlabrun/vragen.js
```

Het script haalt meerkeuzevragen zonder afbeelding uit de Oefentoetsen-banken. Welke bank bij welke etappe hoort, staat bovenin het script.

## Spelregels in het kort

- Een etappe duurt ongeveer 80 tot 95 seconden. Een hele rit van vijf etappes duurt zo'n 7 minuten.
- Bij een splitsing is links makkelijker en rechts moeilijker.
- Er zijn drie niveaus. **Makkelijk** geeft meer tijd per etappe, **Moeilijk** zet meer verkeer op de weg.
- Met **Leervragen** aan staan er vraagpoorten over de weg. Een goed antwoord geeft +3 seconden, een fout antwoord kost 2 seconden. Met Leervragen uit race je zonder vragen.
- **Sturen met je vinger**: houd je vinger op het scherm voor gas en schuif om te sturen. Met de knop HI/LO (of de spatiebalk) schakel je.
- Je opties en records worden alleen in `localStorage` bewaard.
