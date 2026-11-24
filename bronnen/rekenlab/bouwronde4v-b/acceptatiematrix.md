# Rekenlab 4V · bronpakket B

De vier bronnen komen uit [#707](https://github.com/jtreinders/Oefenlab/issues/707).
Voor één doel vult dit pakket een al actieve maker aan. De andere doelen
krijgen afzonderlijke bronkandidaten.

| Ontwerp | Vorm 1 | Vorm 2 | Zelfstandig bewijs |
| --- | --- | --- | --- |
| `rk.g.014` Exact delen | Kies één van twee geldige splitsingen en reken beide deelstappen uit. | Kies het grootste passende veelvoud en werk de positieve resterende deelstap uit. | Het grootste veelvoud of de gekozen geldige indeling en het resultaat zijn aparte antwoorden. De getallen komen uit de bestaande 4J-maker. |
| `rk.v.020` Gelijkvormigheid | Kies de overeenkomstige zijde en bepaal de lengte. | Bepaal de factor en de ontbrekende lengte, ook in omgekeerde richting. | Gedraaide of gespiegelde driehoeken behouden dezelfde vorm. De factor en de gevraagde lengte kloppen exact. |
| `rk.m.033` Routes en plaatsbepaling | Volg de route en bepaal de bestemming en afstand. | Kies de kortste getoonde route die de bestemming bereikt. | De route bereikt de bestemming en gebruikt de aangegeven kaartoriëntatie, ook wanneer noord niet boven ligt. |
| `rk.b.006` Coördinaten aflezen | Geef x en y afzonderlijk. | Kies het geordende paar bij P en lees Q zelfstandig af. | Stappen en tekens zijn afgeleid uit de assen. De tiers gaan van positieve gehele waarden via kwadranten naar halve coördinaten. |

Alle vier hebben GO voor bronreview. De 40 modeltests rekenen 1.160
opgaven na vanuit de openbare gegevens. De bronproef controleert de
SVG-projecties, toetsenbord en touch, mobiele breedte en axe op 390 en
1280 px in Chromium en WebKit. Productie vraagt integratie na 4U, met
afzonderlijk bewijs en behoud van historische varianten bij `rk.g.014`.

```sh
node --test bronnen/rekenlab/bouwronde4v-b/tests/model.test.mjs
python3 -m http.server 8775 --bind 127.0.0.1
```

Draai de browserproef met Playwright en axe beschikbaar via
`node --test bronnen/rekenlab/bouwronde4v-b/tests/browser.cjs`.
