# Beeldproef v3 — technische QA

Controle uitgevoerd op de ZIP met de Amazone- en Sahara-conceptbeelden uit de ontwerpchat.

- 10 beeldbestanden gecontroleerd (2 bron-PNG's en 8 WebP's).
- Alle 10 bestanden zijn leesbaar; grootste breedte 1672 px.
- **Alle 10 bestanden hebben RGB zonder alfakanaal.**
- Resultaat met `--productie`: **NO-GO** (10 ontbrekende alfakanalen).
- De vaste wolken/neerslag, rivier en vegetatie maken deze panorama's ook inhoudelijk ongeschikt als één dynamische productielaag.
- Dit is geen afkeuring van de illustratieve stijl; de afbeeldingen zijn referentieconcepten.

## Controle

```sh
python -m pip install Pillow
python bronnen/weerlab/tests/beeldassets.py weerlab-beeldproef-v3.zip --productie
```

De test is optioneel en wordt niet aan de standaard CI toegevoegd: Pillow is geen bestaande vereiste voor de website. De ZIP zelf staat alleen in de ontwerpchat, niet in de repository.

## Vervolg

Maak per regio daadwerkelijk transparante, onafhankelijke reliëf-, vegetatie-, voorgrond- en waterlagen. Koppel atmosfeer aan modeluitvoer. Vergelijk daarna met A3.1 op 390/768/1280 px en voer de bestaande regressies uit. Zie #304 en #306.
