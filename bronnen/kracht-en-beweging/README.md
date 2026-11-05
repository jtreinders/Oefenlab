# Kracht-en-bewegingslab — bronnen

Geen bouwstap: de bron is de pagina zelf.

- `site/natuurkunde/kracht-en-beweging/index.html` — pagina (labstijl: Oefenen · Vrij proberen · Uitleg).
- `site/natuurkunde/kracht-en-beweging/model.js` — rekenmodel zonder beeld (rijden met lucht- en rolwrijving,
  vallen met en zonder luchtwrijving, de halfpipe, energieformules).
- `site/natuurkunde/kracht-en-beweging/app.js` — beeld, leerpad en uitleg. Tekeningen uit `site/gedeeld/voertuigen.js`.

Tests:

- `node --test bronnen/kracht-en-beweging/tests/model.test.mjs` (snel, zonder browser).
- `tests/browser.cjs` — browsercontrole (alleen op verzoek of vóór een merge): start in `site/`
  `python3 -m http.server 8765` en draai `node bronnen/kracht-en-beweging/tests/browser.cjs`.

Toetslab: bank `kracht-en-beweging`, leerdoelen `voortstuwen`, `fma`, `arbeid` en `energie`
(`veiligheid` hoort bij het Verkeerslab).
