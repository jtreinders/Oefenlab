# Amfolyten – proefversie 6 vwo

`bronnen/amfolyten/` bevat de volledige appbron. `build.py` kopieert uitsluitend de tien appbronnen plus negen .js-varianten voor hosting naar `site/scheikunde/amfolyten/`. Bewerk de bron en bouw opnieuw; `--check` schrijft niets.

```sh
python3 bronnen/amfolyten/build.py
python3 bronnen/amfolyten/build.py --check
python3 bronnen/amfolyten/controleer.py
python3 bronnen/amfolyten/test_build.py
node --test bronnen/amfolyten/*.test.mjs
python3 tools/controleer.py
python3 tools/browsertest.py
python3 bronnen/amfolyten/browser-regressie.py
python3 bronnen/amfolyten/visuele-controle.py
```

De browserscripts starten zelf een lokale HTTP-server. Vereist: Python Playwright en Chromium. Gebruik desgewenst `CHROMIUM_EXECUTABLE=/usr/bin/chromium` om een reeds geïnstalleerde browser te kiezen. De visuele controle vernieuwt de negen tabbladscreenshots; alleen met `--kaart` maakt zij ook het kaartplaatje van 480 × 240 pixels opnieuw.

De browseracceptatie biedt `.mjs` bewust met een verkeerd MIME-type aan; de app moet via `.js` blijven werken. Bestaande `.mjs`-URL’s blijven behouden.

`onafhankelijk.test.mjs` gebruikt een aparte polynoomoplossing in [H₃O⁺] en controleert atomen, ladingen, evenwichten, verdelingsgrafieken en invoer. Resultaten en 45 appbeelden staan in `controle/`; interpretatie en beperkingen staan in `overdracht/amfolyten.md`.
