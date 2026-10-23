# Waterlab bouwen en controleren

Geen npm, framework of bouwstap op de hosting. Node is alleen nodig voor modeltests; Python kopieert de eigen bestanden en vertaalt `.mjs` naar `.js` voor de bestaande Plesk-hosting.

```sh
node bronnen/waterlab/tests/model.mjs
python3 bronnen/waterlab/build.py
python3 bronnen/waterlab/tests/structure.py
python3 tools/controleer.py
python3 bronnen/waterlab/tests/run-browser.py
python3 tools/browsertest.py
```

Voor browsercontroles: Python met Playwright en Chromium. `browser.py` gebruikt systeem-Chromium wanneer aanwezig, anders het door Playwright geïnstalleerde Chromium. `run-browser.py` start zelf een tijdelijke lokale HTTP-server op 127.0.0.1:8770. De screenshots en machineleesbare resultaten staan in `overdracht/waterlab-beelden/`.

De automatische testprogramma’s testen modellen, bron/site-overeenstemming, methode-onafhankelijkheid, goedgekeurde herkenningsbeelden en echte browserbediening. Volgens de actuele afspraken is geen nieuwe GitHub-workflow toegevoegd. De bestaande sitecontroles blijven van toepassing; deze scripts kunnen lokaal worden uitgevoerd en publiceren niets.

De centrale toestand staat in `app.mjs`. `model.mjs` definieert star H₂O, faseposities, botsingen, ijking, drijfvolume en zelfstandig oefenbewijs. De renderer wijzigt geen modelgegevens. `thermometer.mjs` bezit één thermometerobject. `view3d.mjs` gebruikt uitsluitend lokale gedeelde bouwstenen. Oude labs worden niet geladen of gewijzigd.
