# Rekenlab 4S · bronpakket B

De opgaven volgen [issue #653](https://github.com/jtreinders/Oefenlab/issues/653).
De voorkennis voor alle vier kandidaten is al aanwezig in generator 2.16.0.
Specifiek is vlakke figuren classificeren via [#692](https://github.com/jtreinders/Oefenlab/pull/692)
geregistreerd nadat [#631](https://github.com/jtreinders/Oefenlab/issues/631) is afgehandeld.

| Ontwerp en voorkennis | Eerste vorm, tier 1 tot en met 5 | Tweede vorm, tier 1 tot en met 5 | Zelfstandig bewijs |
| --- | --- | --- | --- |
| `rk.m.017` Inhoud van balk en kubus · `rk.m.007`, `rk.m.012` | Eenheidsblokjes tellen in kubussen en balken met oplopende afmetingen. De laagknoppen maken overdekte rijen zichtbaar. | Product van drie maten, grotere kubieke maten, omzetten naar liter, dimensie afleiden uit liters, dimensie afleiden uit milliliters. | De drie richtingen en het totale aantal zijn eigen velden. Berekenen vereist een kubieke eenheid. Terugrekenen vereist de ontbrekende maat én het bijbehorende volume in dm³. |
| `rk.v.019` Schaalafstanden · `rk.v.003`, `rk.m.003` | Kaart naar werkelijkheid. Schaal 1 : n in cm, omrekenen naar m, schaalbalk, km en ten slotte de lengtefactor tegenover de oppervlaktefactor. | Werkelijkheid naar kaart. Dezelfde opbouw met de omgekeerde bewerking en een open lengteveld in cm. | Exacte afstand en juiste eenheid voor beide richtingen. Vanaf tier 3 blijkt of de leerling de schaalbalk kan gebruiken. In tier 5 wordt het onderscheid tussen lengte- en oppervlaktefactor afzonderlijk gevraagd. |
| `rk.m.030` Ruimtelijke vormen · `rk.m.025` | Herkennen van bekende vormen, minder bekende vormen, alle afleiders, wisselende standen en tenslotte inclusieve classificatie. | Vlakke en gebogen oppervlakken tellen, daarna ook rechte ribben en hoekpunten van veelvlakken. | Precieze naam, eigenschappen en inclusieve categorieën hebben eigen velden en signalen. Een alternatieve tekst met meeteigenschappen telt als hulp. Draaien en kantelen gelden als normale bediening. |
| `rk.b.030` Waarschijnlijkheid · `rk.v.010` | Onmogelijk en zeker, vergelijken met de helft, gevarieerde kansen, daarnaast een kans als breuk opschrijven. | Breuk, kommagetal, percentage, fijnere kansstappen en gelijkwaardige notaties beoordelen. | Bewijs voor betekenis en notatie komt uit afzonderlijke opgaven. Alle notaties worden exact beoordeeld. Elk fiche heeft expliciet evenveel kans. |

| Ontwerp | Inhoudelijke bronbeoordeling door de bouwer en toets aan onafhankelijk orakel | Productie |
| --- | --- | --- |
| `rk.m.017` | GO voor bronreview. Het orakel telt een driedimensionaal rooster, controleert alle richtingen en rekent in dm³. | Integratie en regressies vereist. |
| `rk.v.019` | GO voor bronreview. Het orakel rekent beide richtingen exact vanuit de openbare maten. | Integratie en regressies vereist. |
| `rk.m.030` | GO voor bronreview. Het orakel telt vlakken, ribben en punten vanuit de geometrie en toetst de inclusieve categorieën. | Tekstbediening met helpregistratie vereist. |
| `rk.b.030` | GO voor bronreview. Het orakel telt de fiches en toetst grensgevallen en equivalentie. | Integratie en regressies vereist. |

De modelproef draait 1.160 deterministische voorbeelden over 40 tier-vormcombinaties
en drie aanvullende grens- en contracttests. De bronproef gebruikt toetsenbord
en touch, meet de breedte, controleert de SVG-schaal, draait lichamen en
doorloopt de toegankelijke bediening in Chromium en WebKit.

```sh
node --test bronnen/rekenlab/bouwronde4s-b/tests/model.test.mjs
python3 -m http.server 8766 --bind 127.0.0.1
```

Open `/bronnen/rekenlab/bouwronde4s-b/`. Draai met Playwright en
`@axe-core/playwright` beschikbaar
`node --test bronnen/rekenlab/bouwronde4s-b/tests/browser.cjs`.
