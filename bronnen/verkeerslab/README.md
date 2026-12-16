# Verkeerslab — bronnen

Sinds november 2026 is het Verkeerslab herschreven in labstijl. Er is **geen bouwstap** meer:
de bron is de pagina zelf.

- `site/natuurkunde/verkeerslab.html` — pagina (labstijl: Vrij proberen · Uitleg · Oefenen).
- `site/natuurkunde/verkeerslab-app.js` — alle logica (ES-module). Gebruikt `site/gedeeld/voertuigen.js` voor de tekeningen.
- `site/natuurkunde/verkeerslab-beeld.js` — 2D-beeldlaag: lokaal gegenereerde WebP-sprites en landschappen,
  vier lokaal gemaakte wegdektexturen, metrisch verankerde SVG-overlays en een geanimeerde botsproefdoorsnede.
  Als beelden niet laden blijft de oorspronkelijke schematische weergave werken. Tegel: `site/img/verkeerslab.jpg`.
- `tests/beeldronde.cjs` — gerichte regressietest van de beeldlaag, met zichtbare wegdekwissel vóór de rit, botsing,
  vier voertuigen, alle vijf onderdelen, meetmodel en afgevangen beeldfout; dezelfde lokale server als hieronder.
- `tests/browser.cjs` — browsercontrole (alleen op verzoek of vóór een merge):
  start in `site/` `python3 -m http.server 8765` en draai `node bronnen/verkeerslab/tests/browser.cjs`.

Onderdelen in Vrij proberen: reageren en remmen (met reactietest), de tweesecondenregel, de APK-remtest
met banden en wegdek, een botsing met kreukelzone, gordel en airbag, en een veilige snelheid kiezen.
Het leerpad heeft 8 niveaus. Toetslab: bank `bewegingen` (leerdoel `stopafstand`) en bank `kracht-en-beweging` (leerdoel `veiligheid`).

## Historisch

`verkeerslab-work/` bevat de oude bouwbron (shell.html + style.css + app.js, met `build.py` en `test.cjs`).
Die hoort bij de versie van vóór november 2026 en bouwt níet meer de huidige pagina. Niet opnieuw draaien:
het zou de nieuwe pagina overschrijven. De oorspronkelijke wijzigingenlijst staat in `WIJZIGINGEN-oorspronkelijk.md`.
