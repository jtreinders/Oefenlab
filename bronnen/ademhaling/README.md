# Ademhalingslab – bronbestanden

Het lab staat in `site/biologie/ademhaling/`. Twee onderdelen komen van buiten. Hier staat hoe ze gemaakt zijn.

## Anatomietekening (`ademhaling-anatomie.jpg`)

- **Bron:** *Respiratory system complete numbered.svg* van Mariana Ruiz Villarreal (LadyofHats) op Wikimedia Commons. Het bestand is **publiek domein**.
- **Bewerking:**
  - de nummers, verwijslijnen en kaders zijn weggehaald;
  - de tekening is uitgesneden en opgeslagen als jpg van 1070 × 1322 pixels.
- **Namen:** die staan niet in de jpg. Ze worden er in `ademhaling-tekeningen.js` (`F.anatomie`) als klikbare punten overheen gezet.

## 3D-luchtwegen (`ademhaling-luchtwegen-model.js`)

- **Bron:** NIH 3D, *Respiratory System (Lungs) – Visible Human Male* (3DPX-013408). Het model is gemaakt door Kristen Browne voor het NLM3D-project.
- **Licentie:** CC BY 4.0. De naamsvermelding staat in de voettekst van het lab en in de kop van het modelbestand.
- **Opnieuw bouwen:** download het glb-bestand *VHM_Respiratory_Viewer_0_0* en draai:

```
python3 bronnen/ademhaling/maak-luchtwegen3d.py pad/naar/vhm_respiratory_viewer_0_0-nih3d.glb
```

Het script maakt van het model losse delen:

- strottenhoofd;
- kraakbeenringen;
- de binnenwand van de luchtpijp;
- de luchtwegboom;
- vijf longkwabben.

Daarna vereenvoudigt het de delen tot samen ongeveer 34.000 driehoekjes. Het resultaat is een js-bestand van ongeveer 430 kB.
