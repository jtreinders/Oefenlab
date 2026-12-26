> **Gearchiveerd (8-11-2026).** Het Stoffenonderzoekslab is opgegaan in het Stoffenlab (niveau onderbouw,
> `bronnen/stoffenlab/`). `site/natuurkunde/stoffenonderzoekslab/index.html` stuurt door naar
> `scheikunde/stoffenlab.html?niveau=onder`. Draai `build.py` hier niet meer: dat zet de oude app terug. Het script stopt daarom met een melding, tenzij je `--forceer` meegeeft.
> De workflows bouwen en testen dit lab niet meer (akkoord JT, 8-11-2026). De oude bestanden blijven staan.

# Stoffenonderzoekslab bouwen

Dit is een zelfstandige aanvulling voor vmbo-KGT leerjaar 1/2. Er wordt niets in bestaande labs gewijzigd.

## Bouwen

Voer vanuit de repository uit:

```sh
python bronnen/stoffenonderzoekslab/build.py
```

Het script kopieert de bronbestanden naar `site/natuurkunde/stoffenonderzoekslab/` (de drie GHS-pictogrammen in `ghs.js` en `ghs.mjs` komen van `bronnen/pictogrammen/bouw.py`). Er zijn geen externe bouwpakketten nodig. Upload de gepubliceerde map en de gewijzigde `site/onderdelen.js` en `site/img/stoffenonderzoekslab.jpg`. Bouwen gebeurt niet op de webserver.

De `.mjs`-bronnen worden ook als `.js` gepubliceerd, met aangepaste onderlinge imports.
De app start via `start.js`, dat laadfouten opvangt. Dit is nodig omdat de openbare
Plesk-hosting op 17 oktober 2026 `.mjs` zonder JavaScript Content-Type leverde.
De bestaande `.mjs`-URL's blijven behouden; nieuwe runtimeverzoeken gebruiken `.js`.
Publiceer alle gegenereerde bestanden samen. Test `tests/loading.cjs` naast de
bestaande tests: die simuleert de verkeerde MIME-map en ontbrekende modules.

## Bronstructuur

- `engine.mjs`: toestand, dichtheden, eenheden, onderdompeling, uitzetting en filtratie.
- `data.mjs`: oorspronkelijke leerdoelcodes, uitleg, controlevragen en variabele opgaven.
- `app.mjs`: leerpad, experimenten, feedback, opslag en afspeelbediening.
- `practice.mjs`: getalinvoer, antwoordmarges en bewijs van zelfstandig oefenen per vraagvariant.
- `view2d.mjs`: eigen SVG-tekeningen.
- `view3d.mjs`: 3D-opstellingen met de bestaande lokale Three.js r160 en OrbitControls.
- `index.html`, `style.css`: shell en aanvullende opmaak bij de gedeelde Oefenlab-stijl.
- `tests/`: model-, browser- en animatietests.
- `DEKKING.md`: dekking van 18 leerdoelen en zeven practicathema’s.

## Testen

```sh
node bronnen/stoffenonderzoekslab/tests/model.mjs
node bronnen/stoffenonderzoekslab/tests/research.mjs
node bronnen/stoffenonderzoekslab/tests/h2.mjs
python -m http.server 8765 --directory site
# In een tweede terminal, met Playwright beschikbaar:
node bronnen/stoffenonderzoekslab/tests/browser.cjs
node bronnen/stoffenonderzoekslab/tests/animation.cjs
node bronnen/stoffenonderzoekslab/tests/loading.cjs
node bronnen/stoffenonderzoekslab/tests/research-browser.cjs
node bronnen/stoffenonderzoekslab/tests/h2-browser.cjs
python tools/controleer.py
```

Browsertests gebruiken standaard Chromium van Playwright. Optioneel: `BROWSER_PATH` (executable), `LAB_URL` (serveradres), `SHOTS_DIR` (schermafbeeldingen). Bij gebundelde Node-pakketten kan `NODE_PATH` nodig zijn. Browsertests gebruiken software-WebGL; er worden geen accounts of gebruikersbrowserprofielen gebruikt.

`browser.cjs` test beide resoluties, alle modules/tabs/experimenten, alle 18 leerdoelen in volledige oefenrondes, fysieke meetgegevens, blokkeren van opslag, WebGL-fallback en externe/ontbrekende runtimeverzoeken. De voorspelbare toevalsstroom is alleen een testinstelling. `animation.cjs` controleert echte beweging zonder de instelling voor minder beweging.
