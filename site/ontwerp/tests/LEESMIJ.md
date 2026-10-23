# Homepage B controleren

De bestaande test richt zich nu standaard op de voorgestelde productiehomepage `site/index.html`. Dezelfde test kan de geïsoleerde proef B controleren. Er zijn geen vaste aantallen voor de gehele catalogus: verwachte onderdelen en links komen uit de actuele `site/onderdelen.js`.

Benodigd: Node.js, Playwright en Chromium (of een bestaande Edge-browser). Gebruik een volledige checkout met originele kaartbeelden en lokale fonts. De test wordt niet door de website geladen. Start vanuit de repository:

```sh
python3 -m http.server 8000 --bind 127.0.0.1 --directory site
```

In een tweede terminal:

```sh
node site/ontwerp/tests/homepage-b.cjs
```

Optioneel: `BASE_URL` (standaard http://127.0.0.1:8000), `HOME_PATH` (standaard /index.html), `BROWSER_EXECUTABLE` (pad naar eigen Chromium), `BROWSER_CHANNEL` (bijvoorbeeld msedge) en `OUTPUT_DIR` (anders tijdelijke map). BROWSER_EXECUTABLE heeft voorrang op BROWSER_CHANNEL.

De geïsoleerde proef B apart controleren:

```sh
HOME_PATH=/ontwerp/homepage-b.html node site/ontwerp/tests/homepage-b.cjs
```

De test bewaart results.json en screenshots van de homepage op 320, 375, 390, 430, 768 en 1280px, plus de eerste desktop-kaartgroep. Exitcode 1 betekent dat een controlegroep niet slaagt. Een ontbrekend beeld wordt niet overgeslagen.

Dekking: catalogus en vakindeling, zoeken, exacte niveaulabels en types, gestructureerde school-/leerjaargroepen, ontbrekende niveaugegevens, onderwerpindeling en bronvermeldingen, alle hoofd-/variantlinks, originele beelden en 2:1-uitsnede, foutfallback, oude/nieuwe/ongeldige fragmenten, geschiedenis en filterherstel, reset, labels, statusmelding, focus en toetsenbord, werkelijk geladen fonts en tekstcontrast. Alle vakken worden op 11 breedtes van 320 tot 1920px gecontroleerd. De productiehomepage krijgt ook tests voor catalogusuitval, noscript, gedeelde teruglinkroutes, touch/landscape, geblokkeerde opslag en relatieve paden onder een submap. Proef A en de labdemo krijgen regressiecontrole.

De teruglinktest voert alleen het gedeelde script uit in een neutraal document met iedere catalogus-URL. Individuele labs worden daarmee niet inhoudelijk bediend. Hoofd-/variantbestemmingen worden met HTTP GET gecontroleerd.

Dit bewijst geen volledige WCAG-conformiteit. De touchtest gebruikt Chromium-emulatie en is geen fysieke iPhone/Safari- of Android-test. Schermlezeracceptatie, andere browserengines, echte zoom en docent-/leerlingacceptatie blijven aparte controles. Resultaten en beperkingen van deze ronde staan in `overdracht/homepage-b-releasekandidaat/LEESMIJ.md`.
