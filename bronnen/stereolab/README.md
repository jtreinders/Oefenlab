# Stereolab — bron en controle

Het Stereolab (`site/hoger-onderwijs/stereolab/`) is een lab voor stereochemie op het niveau van het eerste jaar hbo/wo. Issue: #568.

- **Kern:** `site/hoger-onderwijs/stereolab/kern.js`. Die bevat de moleculen (SMILES), de 3D-coördinaten, de prioriteitsregels (CIP regel 1 en 2), R/S, spiegelen, groepen wisselen en het verband tussen twee moleculen. Er is geen bouwstap.
- **Tests:** `node --test bronnen/tests/stereo.test.mjs` (minder dan 1 seconde).
- **Onafhankelijke controle:** `controleer-rdkit.py` laat RDKit de stereocentra benoemen. De uitvoer staat als `VERWACHT` in de test.
  - Voeg je een molecuul toe? Draai het script dan opnieuw (`pip install rdkit`) en neem de uitvoer over.
  - Controleer zelf of de uitkomst past bij de naam, bijvoorbeeld: L-alanine is S en L-cysteïne is R.
- **Grenzen:**
  - De prioriteitsregels in de kern gebruiken alleen regel 1 (atoomnummer) en regel 2 (massagetal). Moleculen die regel 3–5 nodig hebben (pseudo-asymmetrie, E/Z in een tak) horen niet in de databank. De test met RDKit vangt dat af.
  - SMILES alleen in Kekulé-vorm.
  - Ringen alleen als vlakke zesring (benzeen). Niet-aromatische ringen volgen in fase 2.
- **Leerlijn:** McMurry, *Organic Chemistry* (OpenStax, CC BY-NC-SA 4.0), H5 en §25.3. Het boek dient alleen als leerlijn; er is geen tekst of figuur overgenomen.
