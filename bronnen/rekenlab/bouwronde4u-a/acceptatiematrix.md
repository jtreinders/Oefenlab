# Rekenlab 4U · bronpakket A

De vier bronkandidaten vallen onder [#703](https://github.com/jtreinders/Oefenlab/issues/703).
De bestaande doelen en makers blijven de grondslag. De bronproef vraagt
zelfstandig bewijs voor handelingen die in de bestaande eindantwoorden
niet afzonderlijk zichtbaar zijn.

| Ontwerp | Eerste vorm | Tweede vorm | Bronbeoordeling |
| --- | --- | --- | --- |
| `rk.g.019` Bewerkingsvolgorde | Kies de eerste bewerking en reken de tussenstap en hele uitkomst uit. De generator werkt van productprioriteit naar haakjes, gelijke prioriteit en delen. | Reken twee haakjesstructuren uit en vergelijk de resultaten. | GO voor bronreview. Een onafhankelijke evaluator rekent haakjes en prioriteit opnieuw uit. |
| `rk.g.020` Bewerking bij een situatie | Kies de berekening bij een kort verhaal en reken die uit. Variatie in som, verschil, product en twee betekenissen van delen. | Kies een verhaal bij een bewerking. De uitkomst en de eenheid hebben eigen velden. | GO voor bronreview. De orakelproef vertaalt de openbare verhalen in beide richtingen. |
| `rk.v.022` Recepten en mengverhoudingen | Schaal twee hoeveelheden bij een ander aantal personen. | Bereken de hoeveelheden vanuit een deel-deelverhouding en de gewenste totale hoeveelheid. | GO voor bronreview. De orakels controleren per persoon en vanuit de gezamenlijke delensom. |
| `rk.b.001` Tabelwaarde lezen | Kruis rij en kolom bij een onregelmatig meetmoment en geef de eenheid uit de kolomkop. | Zoek vanuit een waarde het bijbehorende tijdstip terug. | GO voor bronreview. Verwisselde grootheden en tijdstippen worden afgewezen. |

De modelproef omvat 1.160 deterministische opgaven in 40 tier-vormcombinaties.
De browserproef controleert toetsenbord, touch, mobiele breedte, semantische
tabelkoppen, tekst van de situatiekeuzes en axe op 390 en 1280 px.
De kandidaat gebruikt de 4S-broncorrector en wordt afzonderlijk geïntegreerd
na de 4T-leerlingroute.

```sh
node --test bronnen/rekenlab/bouwronde4u-a/tests/model.test.mjs
python3 -m http.server 8770 --bind 127.0.0.1
```

Draai de browserproef met Playwright en axe beschikbaar via
`node --test bronnen/rekenlab/bouwronde4u-a/tests/browser.cjs`.
