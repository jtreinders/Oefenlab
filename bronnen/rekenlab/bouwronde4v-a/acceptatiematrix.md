# Rekenlab 4V · bronpakket A

De vier bronnen zijn onderdeel van [#707](https://github.com/jtreinders/Oefenlab/issues/707).
De bronstatus staat los van de actuele registratie.

| Ontwerp | Eerste vorm | Tweede vorm | Zelfstandig bewijs |
| --- | --- | --- | --- |
| `rk.g.010` Vermenigvuldiging begrijpen | Bouw de rechthoek uit de 4M-opgave en geef het product. | Stel gelijke zakjes samen en geef het totaal. | De constructie reageert op de twee ingevoerde afmetingen. Het product alleen volstaat niet voor de gevraagde handeling. |
| `rk.v.023` Aanbiedingen vergelijken | Zet twee verpakkingen om naar prijzen per kilogram. | Controleer een aantalsvoorwaarde voor korting en reken de vergelijkbare prijzen uit. | Beide exacte prijzen en de keuze van het goedkoopste aanbod worden getoetst. Gelijke prijzen zijn mogelijk. |
| `rk.m.023` Betalen en teruggeven | Splits het bonbedrag in euro en cent. | Trek het te betalen bedrag af van wat gegeven is. | Exact betaal- of wisselgeld, op tier 5 met een apart veld voor de aangekondigde afronding. |
| `rk.b.028` Mediaan en modus | Lees de middelste waarde of waarden en bepaal de mediaan. | Lees één modus, twee modi of geen modus bij gelijke enkelvoudige frequenties. | De mediaan vereist de gevraagde bepalende waarden. Bij meerdere modi moeten beide kloppen. |

Alle vier hebben GO voor bronreview op basis van de inhoudelijke controle
en onafhankelijke orakels. De 40 modeltests draaien samen 1.160 voorbeelden.
De bronproef toetst de gekoppelde weergave en bediening in Chromium en
WebKit op 390 en 1280 px. De productie-integratie blijft afhankelijk van
de voorgaande rondes. Bij `rk.g.010` is een aanvulling op het bestaande
signaalcontract nodig.

```sh
node --test bronnen/rekenlab/bouwronde4v-a/tests/model.test.mjs
python3 -m http.server 8774 --bind 127.0.0.1
```

Met Playwright en axe draait de bronproef via
`node --test bronnen/rekenlab/bouwronde4v-a/tests/browser.cjs`.
