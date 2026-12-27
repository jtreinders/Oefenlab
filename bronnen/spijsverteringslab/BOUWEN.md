# Spijsverteringslab opnieuw bouwen

## De pagina
De app is één html-bestand, aan elkaar geplakt uit de bronbestanden in `src/`:

    sh build.sh            # maakt uit/spijsverteringslab.html
    sh build.sh ../map     # of naar een andere map

Volgorde: kop (doctype, meta) + `a_head.html` (titel en alle CSS) + `b_body.html` (html) + de scripts
`c_core.js`, `d_head.js`, `d_det.js`, `d_trip.js`, `d_svs.js`, `e_enzym_quiz.js`, `f_3d.js`.
Let op: `d_head.js` opent een `<script>`-blok dat pas aan het eind van `d_trip.js` sluit (`d_det.js` zit ertussen).
De andere .js-bestanden zijn elk een eigen `<script>…</script>`-blok. Geen bundler of npm nodig.

Controle na bouwen (optioneel): haal de scripts eruit en draai `node --check` erop.

| Bestand | Inhoud |
|---|---|
| a_head.html | `<title>` en alle CSS (lokale @font-face naar `fonts/`) |
| a_hulp.html | laadt de hulpknoppen bij Uitleg; de teksten en animaties staan los in `site/biologie/spijsvertering/uitleghulp.js` en `hulpbeelden.js` |
| b_body.html | kop met niveauknop en tabbladen, de 2D-plaat als SVG met klikgebieden (`#body`), Vrij proberen, Enzymlab, Oefenen, navigatie onderaan, voettekst |
| c_core.js | hulpfuncties, afspeelknop (`makePP`), pauzeerbare klok, `PNAV` (navigatie onderaan), niveau onderbouw/bovenbouw (`ENZN`, `tx()`), tabbladen, orgaangegevens `ORG`, labels `LAB` |
| d_head.js | uitlegkaart naast het lichaam, inzoomen in 2D, detailkaart met mini-animatie |
| d_det.js | de 2D-mini-animaties per orgaan (`DET`) |
| d_trip.js | hapjesreis (met voorspelvraag, pauze, opnieuw), 2D/3D-wissel, Uitleg-tab (`renderUitleg`) |
| d_svs.js | Uitleg: Stap voor stap (8 stappen) |
| e_enzym_quiz.js | Enzymlab (slot en sleutel, temperatuur en pH) en Oefenen (quiz) |
| f_3d.js | 3D: laden van het torso, spiegelen, toegevoegde organen en mond, inzoomen, 3D-detailmodellen (`DET3`), opstart van de pagina |

## De bestanden naast de pagina
- `spijsvertering-plaat.jpg`: 1410 × 2000 px. Gemaakt uit `bronbeelden/wikimedia-zonder-labels.png`, verkleind (JPEG-kwaliteit 88).
  `wikimedia-zonder-labels.png` is het Wikimedia-origineel waarin de Engelse labels, wijslijnen en kaders met OpenCV-inpainting
  zijn verwijderd, en de rechter lichaamslijn is aangevuld door de linker te spiegelen. Dat script is niet bewaard,
  maar het resultaat wel.
- Klikgebieden: `hulpscripts/seg.py` sneed de organen uit `wikimedia-zonder-labels.png` op kleur plus zoekgebied (coördinaten in
  705 × 1000-schaal). Daarna zijn ze afgerond (Chaikin) en zijn mond en speekselklieren met de hand nagetekend; resultaat in
  `assets/hotpaths.json`. Die paden staan al in `b_body.html`, dus je hebt dit alleen nodig als de plaat verandert.
- `spijsvertering-torso.js`: het 3D-model als base64 in `window.TORSO_GLB`. Opnieuw maken uit `assets/spijsvertering-torso.glb`:

      python3 -c "import base64;b=open('assets/spijsvertering-torso.glb','rb').read();open('spijsvertering-torso.js','w').write('window.TORSO_GLB=\"'+base64.b64encode(b).decode()+'\";')"

  Waarom geen losse .glb: het artifact-platform serveert geen .glb, en zo werkt het overal. Op de eigen site mag het ook
  een .glb zijn; pas dan in `f_3d.js` de laadcode aan (`GLTFLoader().load` in plaats van `parse`).
- `assets/spijsvertering-torso.glb` (2,2 MB): het torso van JT ("torso with removable organs", 20 MB), verkleind met
  glTF-Transform `resize` naar texturen van 1024 px en daarna met `hulpscripts/tojpg.py` (PNG-texturen naar JPEG, kwaliteit 80):

      npx @gltf-transform/cli resize torso.glb t1.glb --width 1024 --height 1024
      python3 hulpscripts/tojpg.py t1.glb spijsvertering-torso.glb 80 1024

  Het origineel van 20 MB zit niet in dit pakket (JT heeft het zelf).
- `js/three.min.js` en `js/GLTFLoader.js`: three.js r128 (npm three@0.128.0).
- `fonts/`: Atkinson Hyperlegible 400/700 en Kalam 700 (npm @fontsource, latin).

De kaartafbeelding `site/img/spijsvertering.jpg` toont twee uitsneden uit de publiekdomeinplaat van Mariana Ruiz (Wikimedia Commons): het spijsverteringsstelsel en een close-up van de buikorganen.
