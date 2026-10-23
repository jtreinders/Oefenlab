# Homepage B controleren

Dit script test de geïsoleerde homepage tegen de actuele `site/onderdelen.js`. Het gebruikt geen vaste aantallen onderdelen. Het opent geen individuele labs; hun hoofd- en variantbestemmingen worden met HTTP GET gecontroleerd. De gedeelde proefpagina A en de labnavigatiedemo krijgen een beperkte regressiecontrole.

Benodigd: Node.js, Playwright en Chromium of de bestaande Microsoft Edge-browser. Gebruik een volledige checkout, inclusief de bestaande beelden en lokale fonts. Het script is ontwikkelgereedschap en wordt niet door de webpagina geladen.

Start vanuit de repository een server:

```text
python -m http.server 8000 --bind 127.0.0.1 --directory site
```

Voer in een tweede terminal de tests uit:

```text
node site/ontwerp/tests/homepage-b.cjs
```

Optionele omgevingsvariabelen: `BASE_URL` (standaard `http://127.0.0.1:8000`), `BROWSER_CHANNEL` (bijvoorbeeld `msedge`) en `OUTPUT_DIR`. Zonder uitvoermap schrijft het script naar een tijdelijke map buiten de site. Het maakt `results.json` en screenshots op 390 en 1280 px. Exitcode 1 betekent dat minstens één controle niet slaagt. Een ontbrekend beeld blijft een fout; die wordt niet overgeslagen of als geslaagd gemeld.

De tests controleren catalogusindeling, zoeken, alle letterlijke niveaulabels en types, combinaties, reset en focus, oude en nieuwe vakfragmenten, ongeldige fragmenten, terug/vooruit, alle hoofd- en variantlinks, afbeeldingladen en 2:1-uitsnedes, een geforceerde afbeeldingsfout, negen schermbreedtes, geladen fonts, toegankelijke namen, toetsenbordroute, focusranden en tekstcontrast van de gebruikte kleuren.

Dit bewijst geen volledige WCAG-conformiteit. Handmatige controles met een schermlezer, iPhone/Safari en Android blijven nodig. De 640px-controle is een reflowcontrole; er wordt geen echte browserzoom bediend. Resultaten en beperkingen van de uitvoering op 23 oktober 2026 staan in `overdracht/ONTWERP-WERKREGISTER.md`, onderdeel I.
